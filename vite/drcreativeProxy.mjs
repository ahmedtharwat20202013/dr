const CLINIC_CODE = 'THARWAT01';
const API_BASE = `https://api.drcreative.net/api/public/clinics/${CLINIC_CODE}`;
const ALLOWED_RESOURCE_IDS = Object.freeze({ doctor: new Set(['2']), branch: new Set(['2']), service: new Set(['3']) });
const requestBuckets = new Map();

function getClientKey(req) {
  return String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();
}

function checkRateLimit(req, kind) {
  const now = Date.now();
  if (requestBuckets.size > 2000) {
    for (const [bucketKey, bucket] of requestBuckets) {
      if (now - bucket.start > 60 * 60 * 1000) requestBuckets.delete(bucketKey);
    }
  }
  const key = `${kind}:${getClientKey(req)}`;
  const limits = kind === 'booking' ? { count: 5, windowMs: 10 * 60 * 1000 } : { count: 30, windowMs: 60 * 1000 };
  const bucket = requestBuckets.get(key) || { start: now, count: 0 };

  if (now - bucket.start >= limits.windowMs) {
    bucket.start = now;
    bucket.count = 0;
  }

  bucket.count += 1;
  requestBuckets.set(key, bucket);
  if (bucket.count > limits.count) return false;
  return true;
}

function setProxyHeaders(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Cache-Control', 'no-store');
}

function validateOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;

  const configured = String(process.env.ALLOWED_ORIGINS || '').split(',').map((value) => value.trim()).filter(Boolean);
  const host = req.headers.host;
  const sameOrigin = host ? [`http://${host}`, `https://${host}`].includes(origin) : false;

  return sameOrigin || configured.includes(origin);
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function isValidIsoDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day, 12);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

function isPastIsoDate(value) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Africa/Cairo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date()).reduce((result, part) => {
    if (part.type !== 'literal') result[part.type] = part.value;
    return result;
  }, {});
  const today = `${parts.year}-${parts.month}-${parts.day}`;
  return value < today;
}

function sendJson(res, status, data) {
  setProxyHeaders(res);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify(data));
}

function readJsonBody(req, limitBytes = 32 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > limitBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {});
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function normalizeEgyptPhone(raw) {
  const digits = String(raw || '').replace(/\D+/g, '');
  if (!digits) return '';
  if (digits.startsWith('20') && digits.length === 12) return `+${digits}`;
  if (digits.startsWith('0020') && digits.length === 14) return `+${digits.slice(2)}`;
  if (digits.startsWith('01') && digits.length === 11) return `+2${digits}`;
  if (digits.startsWith('1') && digits.length === 10) return `+20${digits}`;
  return digits.startsWith('0') ? `+20${digits.slice(1)}` : `+${digits}`;
}

function isValidEgyptPhone(normalized) {
  return /^\+20(1[0125]\d{8}|[2-9]\d{7,8})$/.test(normalized);
}

// Strip sensitive internal clinic.settings (costing, ai_assistant, etc.) before sending to browser
function sanitizeBookingContext(raw) {
  const clinic = raw?.clinic || {};
  const showPrices = Boolean(raw?.display_options?.show_service_prices);
  return {
    clinic: {
      name: clinic.name || 'Dr Mohamed Tharwat',
      clinic_code: clinic.clinic_code || CLINIC_CODE,
      specialty: clinic.specialty || 'dental',
      timezone: clinic.timezone || 'Africa/Cairo',
      logo_url: clinic.logo_url || '',
    },
    time_format: raw?.time_format || '12',
    doctors: Array.isArray(raw?.doctors)
      ? raw.doctors.map((d) => ({
          id: String(d.id),
          name: String(d.name || ''),
          specialty: String(d.specialty || ''),
          image_url: String(d.image_url || ''),
        }))
      : [],
    branches: Array.isArray(raw?.branches)
      ? raw.branches.map((b) => ({
          id: String(b.id),
          name: String(b.name || ''),
          address: String(b.address || ''),
        }))
      : [],
    services: Array.isArray(raw?.services)
      ? raw.services.map((s) => ({
          id: String(s.id),
          name: String(s.name || ''),
          name_ar: String(s.name_ar || ''),
          price: showPrices ? s.price ?? null : null,
          duration_minutes: s.duration_minutes ?? null,
        }))
      : [],
  };
}

export async function handleBookingRequest(req, res, next) {
  setProxyHeaders(res);
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

  if (!validateOrigin(req)) {
    return sendJson(res, 403, { message: 'طلب غير مصرح به.' });
  }

  if (req.method === 'GET' && url.pathname === '/api/booking/context') {
    try {
      if (!checkRateLimit(req, 'read')) {
        return sendJson(res, 429, { message: 'تم تجاوز عدد الطلبات المسموح به. يرجى المحاولة لاحقًا.' });
      }
      const upstream = await fetchWithTimeout(`${API_BASE}/booking-context?source=public_form`);
      if (!upstream.ok) {
        return sendJson(res, upstream.status, {
          message: 'تعذر تحميل بيانات العيادة من الخادم.',
        });
      }
      const data = await upstream.json();
      return sendJson(res, 200, sanitizeBookingContext(data));
    } catch {
      return sendJson(res, 502, {
        message: 'تعذر الاتصال بخادم DrCreative حاليًا.',
      });
    }
  }

  if (req.method === 'GET' && url.pathname === '/api/booking/availability') {
    const doctorId = url.searchParams.get('doctor_id') || '';
    const branchId = url.searchParams.get('branch_id') || '';
    const serviceId = url.searchParams.get('service_id') || '';
    const date = url.searchParams.get('date') || '';

    if (!doctorId || !date) {
      return sendJson(res, 400, { message: 'يرجى اختيار الطبيب والتاريخ.' });
    }

    const qs = new URLSearchParams({
      doctor_id: doctorId,
      branch_id: branchId,
      service_id: serviceId,
      date,
    });

    try {
      if (!checkRateLimit(req, 'read')) {
        return sendJson(res, 429, { message: 'تم تجاوز عدد الطلبات المسموح به. يرجى المحاولة لاحقًا.' });
      }
      if (!ALLOWED_RESOURCE_IDS.doctor.has(doctorId) || !ALLOWED_RESOURCE_IDS.branch.has(branchId) || !ALLOWED_RESOURCE_IDS.service.has(serviceId)) {
        return sendJson(res, 400, { message: 'يرجى اختيار طبيب وفرع وخدمة صالحة.' });
      }
      if (!isValidIsoDate(date) || isPastIsoDate(date)) {
        return sendJson(res, 400, { message: 'يرجى اختيار تاريخ صحيح وغير ماضٍ.' });
      }
      const upstream = await fetchWithTimeout(`${API_BASE}/availability?${qs.toString()}`);
      const payload = await upstream.json().catch(() => ({}));
      if (!upstream.ok) {
        return sendJson(res, upstream.status, {
          message: payload?.message || 'تعذر جلب المواعيد المتاحة.',
        });
      }
      return sendJson(res, 200, {
        availability_status: payload.availability_status || 'available',
        time_format: payload.time_format || '12',
        effective_schedule: payload.effective_schedule || null,
        slots: Array.isArray(payload.slots) ? payload.slots : [],
      });
    } catch {
      return sendJson(res, 502, {
        message: 'تعذر الاتصال بخادم المواعيد حاليًا.',
      });
    }
  }

  if (req.method === 'POST' && url.pathname === '/api/booking/request') {
    if (!checkRateLimit(req, 'booking')) {
      return sendJson(res, 429, { message: 'تم تجاوز عدد محاولات الحجز المسموح بها. يرجى المحاولة لاحقًا.' });
    }
    let body;
    try {
      body = await readJsonBody(req);
    } catch (err) {
      return sendJson(res, 400, {
        message: err instanceof Error ? err.message : 'Invalid JSON',
      });
    }

    // Simple honeypot spam trap
    if (String(body.website || '').trim() !== '') {
      return sendJson(res, 400, { message: 'طلب غير صالح.' });
    }

    const patient_name = String(body.patient_name || '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim();
    const phone = normalizeEgyptPhone(body.phone);
    const doctor_id = Number(body.doctor_id);
    const branch_id = body.branch_id ? Number(body.branch_id) : null;
    const service_id = body.service_id ? Number(body.service_id) : null;
    const preferred_date = String(body.preferred_date || '').trim();
    const preferred_time = String(body.preferred_time || '').trim();
    const requested_start = String(body.requested_start || '').trim();
    const requested_end = String(body.requested_end || '').trim();
    const gender = body.gender === 'male' || body.gender === 'female' ? body.gender : '';
    const rawAge = body.age;
    const age = rawAge !== '' && rawAge != null ? Number(rawAge) : null;
    const notes = String(body.notes || '').trim();

    if (!patient_name || patient_name.length < 3 || patient_name.length > 120) {
      return sendJson(res, 400, { message: 'يرجى إدخال الاسم بالكامل (3 أحرف على الأقل).' });
    }
    if (!isValidEgyptPhone(phone)) {
      return sendJson(res, 400, { message: 'يرجى إدخال رقم هاتف مصري صحيح.' });
    }
    if (!ALLOWED_RESOURCE_IDS.doctor.has(String(doctor_id)) || (branch_id && !ALLOWED_RESOURCE_IDS.branch.has(String(branch_id))) || (service_id && !ALLOWED_RESOURCE_IDS.service.has(String(service_id)))) {
      return sendJson(res, 400, { message: 'يرجى اختيار طبيب وفرع وخدمة صالحة.' });
    }
    if (!isValidIsoDate(preferred_date) || isPastIsoDate(preferred_date) || !/^\d{2}:\d{2}$/.test(preferred_time)) {
      return sendJson(res, 400, { message: 'يرجى اختيار تاريخ ووقت حجز صحيحين.' });
    }
    if (gender && gender !== 'male' && gender !== 'female') {
      return sendJson(res, 400, { message: 'قيمة النوع غير صالحة.' });
    }
    if (rawAge !== '' && rawAge != null && (!Number.isFinite(age) || age < 0 || age > 120)) {
      return sendJson(res, 400, { message: 'يرجى إدخال عمر صحيح.' });
    }
    if (notes.length > 2000) {
      return sendJson(res, 400, { message: 'الملاحظات طويلة جدًا.' });
    }
    if (!doctor_id || !preferred_date || !preferred_time) {
      return sendJson(res, 400, { message: 'يرجى اختيار الطبيب والتاريخ والوقت المناسب.' });
    }

    let liveAvailability;
    try {
      const availabilityUrl = new URL(`${API_BASE}/availability`);
      availabilityUrl.searchParams.set('doctor_id', String(doctor_id));
      availabilityUrl.searchParams.set('branch_id', branch_id ? String(branch_id) : '');
      availabilityUrl.searchParams.set('service_id', service_id ? String(service_id) : '');
      availabilityUrl.searchParams.set('date', preferred_date);

      const availabilityResponse = await fetchWithTimeout(availabilityUrl.toString());
      liveAvailability = await availabilityResponse.json().catch(() => ({}));
      if (!availabilityResponse.ok) {
        return sendJson(res, availabilityResponse.status, {
          message: liveAvailability?.message || 'تعذر التحقق من الموعد المتاح.'
        });
      }
    } catch {
      return sendJson(res, 502, { message: 'تعذر التحقق من الموعد حاليًا.' });
    }

    const liveSlot = Array.isArray(liveAvailability.slots)
      ? liveAvailability.slots.find((slot) =>
          slot?.label === preferred_time
          && slot?.is_available === true
          && slot?.is_booked !== true
        )
      : null;

    if (!liveSlot) {
      return sendJson(res, 409, { message: 'هذا الموعد غير متاح الآن. يرجى اختيار وقت آخر.' });
    }

    const forwardPayload = {
      patient_name,
      phone,
      email: '',
      address: '',
      gender,
      age: Number.isFinite(age) && age !== null && age >= 0 ? age : null,
      birth_date: '',
      notes,
      doctor_id,
      branch_id,
      service_id,
      preferred_date,
      preferred_time,
      requested_start: liveSlot.start,
      requested_end: liveSlot.end,
      custom_answers: {},
      source: 'public_form',
    };

    try {
      const upstream = await fetchWithTimeout(`${API_BASE}/appointment-request`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(forwardPayload),
      });
      const result = await upstream.json().catch(() => ({}));
      const upstreamSuccess = upstream.ok && result?.success !== false;
      const safeResult = {
        success: upstreamSuccess,
        status: typeof result?.status === 'string' ? result.status : undefined,
        booking_id: result?.booking_id ?? result?.appointment_id ?? result?.id ?? null,
        message: upstreamSuccess
          ? (typeof result?.message === 'string' ? result.message : 'تم استلام طلب الحجز بنجاح.')
          : (typeof result?.message === 'string' ? result.message : 'تعذر إرسال طلب الحجز، يرجى المحاولة مرة أخرى.'),
      };
      const responseStatus = upstreamSuccess ? upstream.status : (upstream.status >= 400 ? upstream.status : 422);
      return sendJson(res, responseStatus, safeResult);
    } catch {
      return sendJson(res, 502, {
        message: 'تعذر إرسال طلب الحجز إلى DrCreative حاليًا.',
      });
    }
  }

  return next();
}

export function drcreativeBookingProxy() {
  return {
    name: 'drcreative-booking-proxy',
    configureServer(server) {
      server.middlewares.use(handleBookingRequest);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handleBookingRequest);
    },
  };
}

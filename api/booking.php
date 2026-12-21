<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('Referrer-Policy: strict-origin-when-cross-origin');

$clinicCode = 'THARWAT01';
$apiBase = 'https://api.drcreative.net/api/public/clinics/' . $clinicCode;

function jsonResponse(int $status, array $payload): void {
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function upstreamRequest(string $url, string $method = 'GET', ?array $body = null): array {
    $headers = ['Accept: application/json'];
    if ($body !== null) {
        $headers[] = 'Content-Type: application/json';
    }

    $curl = curl_init($url);
    curl_setopt_array($curl, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CUSTOMREQUEST => $method,
        CURLOPT_HTTPHEADER => $headers,
        CURLOPT_TIMEOUT => 10,
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_FOLLOWLOCATION => true,
    ]);
    if ($body !== null) {
        curl_setopt($curl, CURLOPT_POSTFIELDS, json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
    }

    $response = curl_exec($curl);
    $status = (int) curl_getinfo($curl, CURLINFO_HTTP_CODE);
    if ($response === false) {
        curl_close($curl);
        throw new RuntimeException('Upstream connection failed');
    }
    curl_close($curl);

    $decoded = json_decode($response, true);
    return [$status, is_array($decoded) ? $decoded : []];
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$host = $_SERVER['HTTP_HOST'] ?? '';
if ($origin !== '') {
    $sameOrigin = in_array($origin, ['http://' . $host, 'https://' . $host], true);
    if (!$sameOrigin) {
        jsonResponse(403, ['message' => 'طلب غير مصرح به.']);
    }
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$requestUri = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
if (preg_match('#^/api/booking/([^/?]+)#', $requestUri, $matches) !== 1) {
    jsonResponse(404, ['message' => 'API endpoint not found.']);
}
$route = $matches[1];
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET' && $route === 'context') {
    try {
        [$status, $raw] = upstreamRequest($apiBase . '/booking-context?source=public_form');
        if ($status < 200 || $status >= 300) {
            jsonResponse($status, ['message' => 'تعذر تحميل بيانات العيادة من الخادم.']);
        }
        $clinic = is_array($raw['clinic'] ?? null) ? $raw['clinic'] : [];
        $context = [
            'clinic' => [
                'name' => $clinic['name'] ?? 'Dr Mohamed Tharwat',
                'clinic_code' => $clinic['clinic_code'] ?? $clinicCode,
                'specialty' => $clinic['specialty'] ?? 'dental',
                'timezone' => $clinic['timezone'] ?? 'Africa/Cairo',
                'logo_url' => $clinic['logo_url'] ?? '',
            ],
            'time_format' => $raw['time_format'] ?? '12',
            'doctors' => [],
            'branches' => [],
            'services' => [],
        ];
        foreach (($raw['doctors'] ?? []) as $doctor) {
            $context['doctors'][] = ['id' => (string) ($doctor['id'] ?? ''), 'name' => (string) ($doctor['name'] ?? ''), 'specialty' => (string) ($doctor['specialty'] ?? '')];
        }
        foreach (($raw['branches'] ?? []) as $branch) {
            $context['branches'][] = ['id' => (string) ($branch['id'] ?? ''), 'name' => (string) ($branch['name'] ?? ''), 'address' => (string) ($branch['address'] ?? '')];
        }
        foreach (($raw['services'] ?? []) as $service) {
            $context['services'][] = ['id' => (string) ($service['id'] ?? ''), 'name' => (string) ($service['name'] ?? ''), 'name_ar' => (string) ($service['name_ar'] ?? '')];
        }
        jsonResponse(200, $context);
    } catch (Throwable $error) {
        jsonResponse(502, ['message' => 'تعذر الاتصال بخادم DrCreative حاليًا.']);
    }
}

if ($method === 'GET' && $route === 'availability') {
    $doctorId = trim((string) ($_GET['doctor_id'] ?? ''));
    $branchId = trim((string) ($_GET['branch_id'] ?? ''));
    $serviceId = trim((string) ($_GET['service_id'] ?? ''));
    $date = trim((string) ($_GET['date'] ?? ''));
    if ($doctorId === '' || $date === '') {
        jsonResponse(400, ['message' => 'يرجى اختيار الطبيب والتاريخ.']);
    }
    if (!in_array($doctorId, ['2'], true) || ($branchId !== '' && !in_array($branchId, ['2'], true)) || ($serviceId !== '' && !in_array($serviceId, ['3'], true))) {
        jsonResponse(400, ['message' => 'يرجى اختيار طبيب وفرع وخدمة صالحة.']);
    }
    if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $date)) {
        jsonResponse(400, ['message' => 'يرجى اختيار تاريخ صحيح وغير ماضٍ.']);
    }

    $query = http_build_query(['doctor_id' => $doctorId, 'branch_id' => $branchId, 'service_id' => $serviceId, 'date' => $date]);
    try {
        [$status, $payload] = upstreamRequest($apiBase . '/availability?' . $query);
        if ($status < 200 || $status >= 300) {
            jsonResponse($status, ['message' => is_string($payload['message'] ?? null) ? $payload['message'] : 'تعذر جلب المواعيد المتاحة.']);
        }
        jsonResponse(200, [
            'availability_status' => $payload['availability_status'] ?? 'available',
            'time_format' => $payload['time_format'] ?? '12',
            'effective_schedule' => $payload['effective_schedule'] ?? null,
            'slots' => is_array($payload['slots'] ?? null) ? $payload['slots'] : [],
        ]);
    } catch (Throwable $error) {
        jsonResponse(502, ['message' => 'تعذر الاتصال بخادم المواعيد حاليًا.']);
    }
}

if ($method === 'POST' && $route === 'request') {
    $body = json_decode((string) file_get_contents('php://input'), true);
    if (!is_array($body)) {
        jsonResponse(400, ['message' => 'بيانات الحجز غير صالحة.']);
    }
    if (trim((string) ($body['website'] ?? '')) !== '') {
        jsonResponse(400, ['message' => 'طلب غير صالح.']);
    }

    $name = trim(preg_replace('/\s+/', ' ', (string) ($body['patient_name'] ?? '')));
    $phoneRaw = preg_replace('/\D+/', '', (string) ($body['phone'] ?? ''));
    $phone = '';
    if (preg_match('/^01\d{9}$/', $phoneRaw)) $phone = '+2' . $phoneRaw;
    elseif (preg_match('/^20(1\d{9}|[2-9]\d{7,8})$/', $phoneRaw)) $phone = '+' . $phoneRaw;

    $doctorId = (int) ($body['doctor_id'] ?? 0);
    $branchId = ($body['branch_id'] ?? null) !== null ? (int) $body['branch_id'] : null;
    $serviceId = ($body['service_id'] ?? null) !== null ? (int) $body['service_id'] : null;
    $date = trim((string) ($body['preferred_date'] ?? ''));
    $time = trim((string) ($body['preferred_time'] ?? ''));

    if (strlen($name) < 3 || strlen($name) > 120) jsonResponse(400, ['message' => 'يرجى إدخال الاسم بالكامل (3 أحرف على الأقل).']);
    if ($phone === '') jsonResponse(400, ['message' => 'يرجى إدخال رقم هاتف مصري صحيح.']);
    if (!in_array((string) $doctorId, ['2'], true) || ($branchId !== null && !in_array((string) $branchId, ['2'], true)) || ($serviceId !== null && !in_array((string) $serviceId, ['3'], true))) {
        jsonResponse(400, ['message' => 'يرجى اختيار طبيب وفرع وخدمة صالحة.']);
    }
    if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $date) || !preg_match('/^\d{2}:\d{2}$/', $time)) {
        jsonResponse(400, ['message' => 'يرجى اختيار تاريخ ووقت حجز صحيحين.']);
    }

    $query = http_build_query(['doctor_id' => $doctorId, 'branch_id' => $branchId ?? '', 'service_id' => $serviceId ?? '', 'date' => $date]);
    try {
        [$availabilityStatus, $availability] = upstreamRequest($apiBase . '/availability?' . $query);
        if ($availabilityStatus < 200 || $availabilityStatus >= 300) {
            jsonResponse($availabilityStatus, ['message' => $availability['message'] ?? 'تعذر التحقق من الموعد المتاح.']);
        }
        $liveSlot = null;
        foreach (($availability['slots'] ?? []) as $slot) {
            if (($slot['label'] ?? '') === $time && ($slot['is_available'] ?? false) === true && ($slot['is_booked'] ?? false) !== true) {
                $liveSlot = $slot;
                break;
            }
        }
        if ($liveSlot === null) jsonResponse(409, ['message' => 'هذا الموعد غير متاح الآن. يرجى اختيار وقت آخر.']);

        $forward = [
            'patient_name' => $name,
            'phone' => $phone,
            'email' => '', 'address' => '',
            'gender' => in_array($body['gender'] ?? '', ['male', 'female'], true) ? $body['gender'] : '',
            'age' => isset($body['age']) && is_numeric($body['age']) ? (int) $body['age'] : null,
            'birth_date' => '',
            'notes' => trim((string) ($body['notes'] ?? '')),
            'doctor_id' => $doctorId,
            'branch_id' => $branchId,
            'service_id' => $serviceId,
            'preferred_date' => $date,
            'preferred_time' => $time,
            'requested_start' => $liveSlot['start'] ?? '',
            'requested_end' => $liveSlot['end'] ?? '',
            'custom_answers' => [],
            'source' => 'public_form',
        ];
        [$status, $result] = upstreamRequest($apiBase . '/appointment-request', 'POST', $forward);
        $success = $status >= 200 && $status < 300 && ($result['success'] ?? true) !== false;
        jsonResponse($success ? $status : ($status >= 400 ? $status : 422), [
            'success' => $success,
            'status' => is_string($result['status'] ?? null) ? $result['status'] : null,
            'booking_id' => $result['booking_id'] ?? $result['appointment_id'] ?? $result['id'] ?? null,
            'message' => is_string($result['message'] ?? null) ? $result['message'] : ($success ? 'تم استلام طلب الحجز بنجاح.' : 'تعذر إرسال طلب الحجز، يرجى المحاولة مرة أخرى.'),
        ]);
    } catch (Throwable $error) {
        jsonResponse(502, ['message' => 'تعذر إرسال طلب الحجز إلى DrCreative حاليًا.']);
    }
}

jsonResponse(404, ['message' => 'API endpoint not found.']);

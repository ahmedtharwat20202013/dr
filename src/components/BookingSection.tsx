import {
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import { type FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { useApp } from '../context/AppContext';
import { CLINIC_INFO, SERVICES } from '../data/clinicData';
import { HoldButton } from './HoldButton';

interface BookingDoctor {
  id: string;
  name: string;
  specialty?: string;
}

interface BookingBranch {
  id: string;
  name: string;
  address?: string;
}

interface BookingService {
  id: string;
  name: string;
  name_ar?: string;
}

interface BookingContextData {
  doctors: BookingDoctor[];
  branches: BookingBranch[];
  services: BookingService[];
}

interface AvailabilitySlot {
  start: string;
  end: string;
  label: string;
  is_available: boolean;
  is_booked: boolean;
}

const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';

function todayISO(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function formatSlotTime(hhmm: string, isAr: boolean): string {
  if (!hhmm || !hhmm.includes(':')) return hhmm;
  const [rawH, m] = hhmm.split(':').map(Number);
  const period = isAr ? (rawH >= 12 ? 'م' : 'ص') : rawH >= 12 ? 'PM' : 'AM';
  const h = rawH % 12 || 12;
  return `${h}:${String(m).padStart(2, '0')} ${period}`;
}

function formatReadableDate(iso: string, isAr: boolean): string {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return new Intl.DateTimeFormat(isAr ? 'ar-EG' : 'en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date(y, m - 1, d, 12));
}

function isValidEgyptPhoneClient(raw: string): boolean {
  const digits = raw.replace(/\D+/g, '');
  if (!digits) return false;
  if (digits.startsWith('01') && digits.length === 11) return true;
  if (digits.startsWith('201') && digits.length === 12) return true;
  if (digits.startsWith('00201') && digits.length === 14) return true;
  if (digits.startsWith('1') && digits.length === 10) return true;
  return /^0?[2-9]\d{7,8}$/.test(digits);
}

const ARABIC_MONTHS = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
];

const ENGLISH_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

// Week starting Saturday (clinic working week: Sat -> Thu, Fri closed)
const ARABIC_WEEKDAYS = ['س', 'ح', 'ن', 'ث', 'أرب', 'خ', 'ج'];
const ENGLISH_WEEKDAYS = ['Sa', 'Su', 'Mo', 'Tu', 'We', 'Th', 'Fr'];

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function isoFromYMD(year: number, monthIndex: number, day: number): string {
  return `${year}-${pad2(monthIndex + 1)}-${pad2(day)}`;
}

interface DarkDatePickerProps {
  id: string;
  value: string;
  minIso: string;
  isAr: boolean;
  onChange: (nextIso: string) => void;
  inputClass: string;
}

function DarkDatePicker({ id, value, minIso, isAr, onChange, inputClass }: DarkDatePickerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  const initialParts = useMemo(() => {
    const [y, m] = (value || minIso).split('-').map(Number);
    return {
      year: y || new Date().getFullYear(),
      month: (m || new Date().getMonth() + 1) - 1,
    };
  }, [value, minIso]);

  const [viewYear, setViewYear] = useState(initialParts.year);
  const [viewMonth, setViewMonth] = useState(initialParts.month);

  useEffect(() => {
    if (!open) return;
    setViewYear(initialParts.year);
    setViewMonth(initialParts.month);
  }, [open, initialParts]);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  const currentYear = new Date().getFullYear();
  const years = useMemo(() => [currentYear, currentYear + 1, currentYear + 2], [currentYear]);
  const months = isAr ? ARABIC_MONTHS : ENGLISH_MONTHS;
  const weekdays = isAr ? ARABIC_WEEKDAYS : ENGLISH_WEEKDAYS;

  const calendarCells = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1).getDay(); // 0=Sun..6=Sat
    const startOffset = (firstDay + 1) % 7; // Convert so 0=Sat
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: (number | null)[] = [];
    for (let i = 0; i < startOffset; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);
    return cells;
  }, [viewYear, viewMonth]);

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      if (viewYear <= currentYear) return;
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      if (viewYear >= currentYear + 2) return;
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const PrevIcon = isAr ? ChevronRight : ChevronLeft;
  const NextIcon = isAr ? ChevronLeft : ChevronRight;

  return (
    <div ref={containerRef} className="relative">
      <button
        id={id}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className={`${inputClass} flex cursor-pointer items-center justify-between gap-2 text-start tabular-nums-data ${
          open ? 'border-[#AEBBA3] bg-[#202523]' : ''
        }`}
      >
        <span className={value ? 'text-[#F2F0E8]' : 'text-[#A3AAA3]'}>
          {value ? formatReadableDate(value, isAr) : isAr ? 'اختر التاريخ' : 'Select date'}
        </span>
        <Calendar className="h-4 w-4 shrink-0 text-[#AEBBA3]" aria-hidden="true" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={isAr ? 'اختر التاريخ المفضل' : 'Select preferred date'}
          className="absolute start-0 top-[calc(100%+8px)] z-40 w-[310px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-[#303936] bg-[#141816] shadow-[0_24px_64px_-16px_rgba(0,0,0,0.85)]"
        >
          {/* Top Navigation Bar: Arrows + Month/Year dropdowns */}
          <div className="flex items-center justify-between gap-2 border-b border-[#303936] bg-[#171B19] p-3">
            <button
              type="button"
              onClick={goPrevMonth}
              aria-label={isAr ? 'الشهر السابق' : 'Previous month'}
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#303936] bg-[#1A1F1D] text-[#AEBBA3] transition-colors hover:border-[#AEBBA3] hover:text-[#F2F0E8]"
            >
              <PrevIcon className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="flex flex-1 items-center gap-1.5">
              <select
                value={viewMonth}
                onChange={(e) => setViewMonth(Number(e.target.value))}
                aria-label={isAr ? 'الشهر' : 'Month'}
                className="w-full cursor-pointer rounded-lg border border-[#303936] bg-[#1A1F1D] px-2 py-1.5 text-xs font-semibold text-[#F2F0E8] focus:border-[#AEBBA3] focus:outline-none"
              >
                {months.map((label, idx) => (
                  <option key={label} value={idx}>
                    {label}
                  </option>
                ))}
              </select>

              <select
                value={viewYear}
                onChange={(e) => setViewYear(Number(e.target.value))}
                aria-label={isAr ? 'السنة' : 'Year'}
                className="w-[74px] shrink-0 cursor-pointer rounded-lg border border-[#303936] bg-[#1A1F1D] px-1.5 py-1.5 text-xs font-semibold text-[#F2F0E8] tabular-nums-data focus:border-[#AEBBA3] focus:outline-none"
              >
                {years.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={goNextMonth}
              aria-label={isAr ? 'الشهر التالي' : 'Next month'}
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#303936] bg-[#1A1F1D] text-[#AEBBA3] transition-colors hover:border-[#AEBBA3] hover:text-[#F2F0E8]"
            >
              <NextIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Weekday Strip */}
          <div className="grid grid-cols-7 border-b border-[#303936]/80 bg-[#AEBBA3]/16 px-2 py-2 text-center">
            {weekdays.map((wd) => (
              <span key={wd} className="text-[11px] font-bold text-[#F2F0E8]">
                {wd}
              </span>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1.5 p-2.5">
            {calendarCells.map((day, idx) => {
              if (day === null) return <span key={`empty-${idx}`} />;
              const cellIso = isoFromYMD(viewYear, viewMonth, day);
              const isPast = cellIso < minIso;
              const isSelected = cellIso === value;
              const isToday = cellIso === minIso;
              return (
                <button
                  key={cellIso}
                  type="button"
                  disabled={isPast}
                  onClick={() => {
                    onChange(cellIso);
                    setOpen(false);
                  }}
                  className={`flex h-9 cursor-pointer items-center justify-center rounded-lg border text-xs font-semibold tabular-nums-data transition-[transform,background-color,border-color,color] duration-150 active:scale-[0.94] ${
                    isSelected
                      ? 'border-[#AEBBA3] bg-[#AEBBA3] text-[#111313] shadow-sm'
                      : isPast
                        ? 'cursor-not-allowed border-transparent bg-transparent text-[#A3AAA3]/30'
                        : isToday
                          ? 'border-[#AEBBA3]/60 bg-[#1A1F1D] text-[#AEBBA3] hover:bg-[#252D2A]'
                          : 'border-[#303936]/70 bg-[#1A1F1D] text-[#F2F0E8] hover:border-[#AEBBA3]/70 hover:bg-[#252D2A]'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

interface DarkTimePickerProps {
  id: string;
  value: string;
  slots: AvailabilitySlot[];
  loading: boolean;
  isAr: boolean;
  onChange: (label: string) => void;
  onRefresh: () => void;
  inputClass: string;
}

function DarkTimePicker({
  id,
  value,
  slots,
  loading,
  isAr,
  onChange,
  onRefresh,
  inputClass,
}: DarkTimePickerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  const availableCount = useMemo(
    () => slots.filter((s) => s.is_available !== false && !s.is_booked).length,
    [slots]
  );

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  const triggerText = loading
    ? isAr
      ? 'جاري تحميل المواعيد...'
      : 'Loading available times...'
    : value
      ? formatSlotTime(value, isAr)
      : availableCount === 0
        ? isAr
          ? 'لا توجد مواعيد متاحة لهذا اليوم'
          : 'No times available'
        : isAr
          ? `اختر الوقت المناسب (${availableCount} موعد متاح)`
          : `Select time (${availableCount} available)`;

  return (
    <div ref={containerRef} className="relative">
      <button
        id={id}
        type="button"
        disabled={loading || slots.length === 0}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className={`${inputClass} flex cursor-pointer items-center justify-between gap-2 text-start tabular-nums-data ${
          open ? 'border-[#AEBBA3] bg-[#202523]' : ''
        }`}
      >
        <span className={value ? 'text-[#F2F0E8]' : 'text-[#A3AAA3]'}>{triggerText}</span>
        <Clock className="h-4 w-4 shrink-0 text-[#AEBBA3]" aria-hidden="true" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={isAr ? 'اختر الموعد المتاح' : 'Select available time'}
          className="absolute start-0 top-[calc(100%+8px)] z-40 w-full min-w-[290px] overflow-hidden rounded-2xl border border-[#303936] bg-[#141816] shadow-[0_24px_64px_-16px_rgba(0,0,0,0.85)]"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between gap-2 border-b border-[#303936] bg-[#171B19] px-3.5 py-2.5">
            <span className="text-xs font-bold text-[#F2F0E8]">
              {isAr ? 'الأوقات المتاحة لهذا اليوم' : 'Available Times'}
            </span>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold text-[#AEBBA3] tabular-nums-data">
                {isAr ? `${availableCount} متاح` : `${availableCount} open`}
              </span>
              <button
                type="button"
                onClick={onRefresh}
                disabled={loading}
                aria-label={isAr ? 'تحديث الأوقات' : 'Refresh times'}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[#303936] bg-[#1A1F1D] text-[#AEBBA3] transition-colors hover:border-[#AEBBA3] hover:text-[#F2F0E8] disabled:opacity-50"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          {/* Subtle Sage Info Strip */}
          <div className="border-b border-[#303936]/80 bg-[#AEBBA3]/16 px-3.5 py-1.5 text-center text-[11px] font-semibold text-[#F2F0E8]">
            {isAr ? 'اختر الساعة المناسبة لحجز موعدك' : 'Tap a slot to select your appointment time'}
          </div>

          {/* Time Tiles Grid */}
          <div className="grid max-h-[248px] grid-cols-3 gap-1.5 overflow-y-auto p-2.5 sm:grid-cols-4">
            {slots.map((slot) => {
              const disabled = slot.is_available === false || slot.is_booked;
              const isSelected = slot.label === value;
              return (
                <button
                  key={slot.start || slot.label}
                  type="button"
                  disabled={disabled}
                  onClick={() => {
                    onChange(slot.label);
                    setOpen(false);
                  }}
                  className={`flex h-9 cursor-pointer items-center justify-center rounded-lg border px-2 text-xs font-semibold tabular-nums-data transition-[transform,background-color,border-color,color] duration-150 active:scale-[0.94] ${
                    isSelected
                      ? 'border-[#AEBBA3] bg-[#AEBBA3] text-[#111313] shadow-sm'
                      : disabled
                        ? 'cursor-not-allowed border-transparent bg-transparent text-[#A3AAA3]/30 line-through'
                        : 'border-[#303936]/70 bg-[#1A1F1D] text-[#F2F0E8] hover:border-[#AEBBA3]/70 hover:bg-[#252D2A]'
                  }`}
                >
                  {formatSlotTime(slot.label, isAr)}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function BookingSection() {
  const { lang, selectedServiceId, setSelectedServiceId } = useApp();
  const isAr = lang === 'ar';

  const [contextLoading, setContextLoading] = useState(true);
  const [contextError, setContextError] = useState('');
  const [context, setContext] = useState<BookingContextData | null>(null);

  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState('');
  const [age, setAge] = useState('');
  const [branchId, setBranchId] = useState('');
  const [doctorId, setDoctorId] = useState('');
  const [serviceId, setServiceId] = useState('');
  const [preferredDate, setPreferredDate] = useState(todayISO);
  const [selectedTimeLabel, setSelectedTimeLabel] = useState('');
  const [notes, setNotes] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot

  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsError, setSlotsError] = useState('');
  const [slots, setSlots] = useState<AvailabilitySlot[]>([]);

  const [formError, setFormError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [confirmationMessage, setConfirmationMessage] = useState('');
  const bookingFormRef = useRef<HTMLFormElement>(null);
  const [bookingStatus, setBookingStatus] = useState('');
  const [bookingId, setBookingId] = useState<string | number | null>(null);

  const selectedSiteService = useMemo(
    () => SERVICES.find((s) => s.id === selectedServiceId) ?? null,
    [selectedServiceId]
  );

  const fullPageUrl = useMemo(() => {
    const url = new URL(CLINIC_INFO.bookingSystemUrl);
    url.searchParams.set('lang', lang);
    return url.toString();
  }, [lang]);

  useEffect(() => {
    if (selectedSiteService && !notes.trim()) {
      setNotes(selectedSiteService.title[lang]);
    }
  }, [selectedSiteService, lang, notes]);

  const loadContext = useCallback(async () => {
    setContextLoading(true);
    setContextError('');
    try {
      const res = await fetch('/api/booking/context');
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(
          data?.message ||
            (isAr
              ? 'تعذر تحميل بيانات الحجز من نظام العيادة.'
              : 'Unable to load clinic booking data.')
        );
      }
      const typed = data as BookingContextData;
      setContext(typed);
      setBranchId(typed.branches.length === 1 ? typed.branches[0].id : '');
      setDoctorId(typed.doctors.length === 1 ? typed.doctors[0].id : '');
      setServiceId(typed.services.length === 1 ? typed.services[0].id : '');
    } catch (err) {
      setContextError(
        err instanceof Error
          ? err.message
          : isAr
            ? 'تعذر الاتصال بخادم الحجز حاليًا.'
            : 'Unable to reach booking server.'
      );
    } finally {
      setContextLoading(false);
    }
  }, [isAr]);

  useEffect(() => {
    loadContext();
  }, [loadContext]);

  const loadAvailability = useCallback(async () => {
    if (!doctorId || !branchId || !serviceId || !preferredDate) {
      setSlots([]);
      setSelectedTimeLabel('');
      setSlotsError(
        context && context.services.length > 1 && !serviceId
          ? isAr
            ? 'يرجى اختيار الخدمة لعرض المواعيد المتاحة.'
            : 'Select a service to see available times.'
          : ''
      );
      return;
    }

    setSlotsLoading(true);
    setSlotsError('');
    setSelectedTimeLabel('');

    try {
      const qs = new URLSearchParams({
        doctor_id: doctorId,
        branch_id: branchId,
        service_id: serviceId,
        date: preferredDate,
      });
      const res = await fetch(`/api/booking/availability?${qs.toString()}`);
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(
          data?.message ||
            (isAr ? 'تعذر جلب المواعيد المتاحة.' : 'Unable to fetch available slots.')
        );
      }
      setSlots(Array.isArray(data.slots) ? data.slots : []);
    } catch (err) {
      setSlots([]);
      setSlotsError(
        err instanceof Error
          ? err.message
          : isAr
            ? 'تعذر جلب المواعيد المتاحة.'
            : 'Unable to fetch available slots.'
      );
    } finally {
      setSlotsLoading(false);
    }
  }, [doctorId, branchId, serviceId, preferredDate, context, isAr]);

  useEffect(() => {
    if (doctorId && branchId && serviceId && preferredDate) {
      loadAvailability();
    } else {
      setSlots([]);
      setSelectedTimeLabel('');
      setSlotsError(
        context && context.services.length > 1 && !serviceId
          ? isAr
            ? 'يرجى اختيار الخدمة لعرض المواعيد المتاحة.'
            : 'Select a service to see available times.'
          : ''
      );
    }
  }, [doctorId, branchId, serviceId, preferredDate, context, isAr, loadAvailability]);

  const availableSlots = useMemo(
    () => slots.filter((s) => s.is_available !== false && !s.is_booked),
    [slots]
  );

  const selectedSlot = useMemo(
    () => availableSlots.find((s) => s.label === selectedTimeLabel) ?? null,
    [availableSlots, selectedTimeLabel]
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    const requiredMessage = isAr ? 'مطلوب' : 'Required';
    const errors: Record<string, string> = {};

    if (patientName.trim().length < 3) {
      errors.name = patientName.trim()
        ? isAr
          ? 'يرجى إدخال الاسم بالكامل (3 أحرف على الأقل).'
          : 'Please enter your full name (at least 3 characters).'
        : requiredMessage;
    }
    if (!isValidEgyptPhoneClient(phone)) {
      errors.phone = phone.trim()
        ? isAr
          ? 'يرجى إدخال رقم هاتف مصري صحيح (مثال: 010xxxxxxxx).'
          : 'Please enter a valid Egyptian mobile number.'
        : requiredMessage;
    }
    if (!doctorId || !preferredDate) {
      errors.date = requiredMessage;
    }
    if (!selectedSlot) {
      errors.time = requiredMessage;
    }

    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      const firstField = errors.name
        ? 'bk-name'
        : errors.phone
          ? 'bk-phone'
          : errors.date
            ? 'bk-date'
            : 'bk-time';
      document.getElementById(firstField)?.focus();
      setFormError(
        isAr
          ? 'يرجى استكمال الحقول المطلوبة قبل تأكيد الحجز.'
          : 'Please complete the required fields before confirming.'
      );
      return;
    }

    if (!selectedSlot) {
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/booking/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patient_name: patientName.trim(),
          phone: phone.trim(),
          gender,
          age,
          notes: notes.trim(),
          doctor_id: doctorId,
          branch_id: branchId || null,
          service_id: serviceId || null,
          preferred_date: preferredDate,
          preferred_time: selectedSlot.label,
          requested_start: selectedSlot.start || '',
          requested_end: selectedSlot.end || '',
          website,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.success === false) {
        throw new Error(
          data?.message ||
            (isAr ? 'تعذر إرسال طلب الحجز، يرجى المحاولة مرة أخرى.' : 'Booking request failed.')
        );
      }
      setConfirmationMessage(
        data?.message ||
          (isAr
            ? 'تم استلام طلب الحجز وسيتواصل معك فريق الاستقبال لتأكيد الموعد.'
            : 'Your booking request was received. Our reception team will confirm shortly.')
      );
      setBookingStatus(typeof data?.status === 'string' ? data.status : 'pending');
      setBookingId(data?.booking_id ?? null);
      setSubmitted(true);
      setSelectedServiceId('');
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : isAr
            ? 'تعذر إرسال طلب الحجز حاليًا.'
            : 'Unable to submit booking request.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setConfirmationMessage('');
    setBookingStatus('');
    setBookingId(null);
    setFormError('');
    setSelectedTimeLabel('');
    loadAvailability();
  };

  const fieldLabelClass = 'mb-2 block text-sm font-semibold text-[#C9CEC5]';
  const inputClass =
    'w-full rounded-xl border border-[#303936] bg-[#1A1F1D] px-4 py-3.5 text-sm text-[#F2F0E8] placeholder:text-[#A3AAA3] transition-[border-color,box-shadow,background-color] duration-150 focus:border-[#AEBBA3] focus:bg-[#202523] focus:shadow-[0_0_0_3px_rgba(174,187,163,0.16)] focus:outline-none disabled:cursor-not-allowed disabled:opacity-55';

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="scroll-mt-24 border-y border-[#F2F0E8]/10 bg-[#171B19]/45 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Heading harmonized with site typography and palette */}
        <div className="mb-10 text-center sm:mb-12">
          <h2
            id="booking-heading"
            className="mx-auto max-w-xl text-2xl font-bold leading-snug tracking-tight text-[#F2F0E8] sm:text-4xl sm:leading-[1.3]"
          >
            {isAr
              ? 'لا يستغرق الأمر سوى بضع دقائق لحجز زيارتك أونلاين'
              : 'It Only Takes a Minute to Book Your Visit Online'}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#C9CEC5]/85">
            {isAr
              ? 'اختر اليوم والوقت المتاح مباشرةً من جدول عيادة د. محمد ثروت عمارة.'
              : 'Choose an available time directly from Dr. Mohamed Tharwat’s live schedule.'}
          </p>
        </div>

        {/* Context Loading */}
        {contextLoading && (
          <div
            role="status"
            className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#303936] bg-[#111313] py-16 text-center"
          >
            <Loader2 className="h-7 w-7 animate-spin text-[#AEBBA3]" aria-hidden="true" />
            <p className="text-sm text-[#C9CEC5]">
              {isAr ? 'جاري تحميل المواعيد المتاحة...' : 'Loading live schedule...'}
            </p>
          </div>
        )}

        {/* Context Error */}
        {!contextLoading && contextError && (
          <div
            role="alert"
            className="rounded-2xl border border-[#E47D7D]/40 bg-[#E47D7D]/10 p-7 text-center"
          >
            <p className="text-sm font-semibold text-[#F2F0E8]">{contextError}</p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={loadContext}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#AEBBA3] px-5 py-2.5 text-xs font-bold text-[#111313] hover:bg-[#9DAA9D]"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                {isAr ? 'إعادة المحاولة' : 'Retry'}
              </button>
              <a
                href={fullPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#303936] px-4 py-2.5 text-xs font-semibold text-[#F2F0E8] hover:border-[#AEBBA3]"
              >
                <span>{isAr ? 'فتح صفحة الحجز المباشرة' : 'Open Direct Page'}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}

        {/* Confirmation Screen */}
        {!contextLoading && !contextError && submitted && (
          <div className="rounded-3xl border border-[#AEBBA3]/35 bg-[#111313] px-6 py-12 text-center shadow-[0_28px_70px_-34px_rgba(0,0,0,0.75)] sm:px-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#AEBBA3]/40 bg-[#AEBBA3]/12 text-[#AEBBA3]">
              <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-2xl font-bold text-[#F2F0E8]">
              {isAr ? 'تم استلام طلب الحجز' : 'Booking Request Received'}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#C9CEC5]">
              {confirmationMessage}
            </p>
            <p className="mt-3 text-xs font-bold text-[#AEBBA3]">
              {isAr ? 'حالة الطلب: بانتظار تأكيد الاستقبال' : 'Status: Awaiting reception confirmation'}
              {bookingId !== null ? ` • ${isAr ? 'رقم الطلب' : 'Request'} #${bookingId}` : ''}
              {bookingStatus && bookingStatus !== 'pending' ? ` • ${bookingStatus}` : ''}
            </p>

            <div className="mx-auto mt-7 grid max-w-md gap-3 rounded-2xl border border-[#303936] bg-[#171B19] p-5 text-start sm:grid-cols-2">
              <div>
                <span className="block text-[11px] text-[#A3AAA3]">
                  {isAr ? 'الاسم' : 'Patient'}
                </span>
                <strong className="mt-0.5 block text-sm font-bold text-[#F2F0E8]">
                  {patientName}
                </strong>
              </div>
              <div>
                <span className="block text-[11px] text-[#A3AAA3]">
                  {isAr ? 'الموعد' : 'Appointment'}
                </span>
                <strong className="mt-0.5 block text-sm font-bold text-[#AEBBA3] tabular-nums-data">
                  {formatReadableDate(preferredDate, isAr)} •{' '}
                  {formatSlotTime(selectedSlot?.label || '', isAr)}
                </strong>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleReset}
                style={{ transitionTimingFunction: EASE_OUT }}
                className="cursor-pointer rounded-xl bg-[#AEBBA3] px-7 py-3 text-sm font-bold text-[#111313] transition-[transform,background-color] duration-150 hover:bg-[#9DAA9D] active:scale-[0.97]"
              >
                {isAr ? 'حجز موعد آخر' : 'Book Another Visit'}
              </button>
              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#303936] bg-[#171B19] px-5 py-3 text-sm font-semibold text-[#F2F0E8] transition-colors hover:border-[#AEBBA3]"
              >
                <FaWhatsapp className="h-4 w-4 text-[#AEBBA3]" aria-hidden="true" />
                <span>{isAr ? 'واتساب العيادة' : 'WhatsApp'}</span>
              </a>
            </div>
          </div>
        )}

        {/* Single-Page Booking Form */}
        {!contextLoading && !contextError && !submitted && (
          <form
            ref={bookingFormRef}
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5 rounded-3xl border border-[#303936] bg-[#111313] p-6 shadow-[0_28px_75px_-36px_rgba(0,0,0,0.75)] sm:p-9"
          >
            {/* Honeypot anti-spam field */}
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            {/* Row 1: Full Name + Phone */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="bk-name" className={fieldLabelClass}>
                  {isAr ? 'الاسم بالكامل' : 'Full Name'}{' '}
                  <span className="text-[#E47D7D]">*</span>
                </label>
                <input
                  id="bk-name"
                  type="text"
                  autoComplete="name"
                  value={patientName}
                  onChange={(e) => {
                    setPatientName(e.target.value);
                    setFieldErrors((current) => ({ ...current, name: '' }));
                  }}
                  aria-invalid={Boolean(fieldErrors.name)}
                  placeholder={isAr ? 'اكتب اسمك' : 'Your full name'}
                  className={`${inputClass} ${fieldErrors.name ? 'border-[#E47D7D]' : ''}`}
                  required
                />
                {fieldErrors.name && (
                  <p className="mt-1.5 text-xs font-medium text-[#E47D7D]">{fieldErrors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="bk-phone" className={fieldLabelClass}>
                  {isAr ? 'رقم الموبايل' : 'Mobile Number'}{' '}
                  <span className="text-[#E47D7D]">*</span>
                </label>
                <input
                  id="bk-phone"
                  type="tel"
                  dir="ltr"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setFieldErrors((current) => ({ ...current, phone: '' }));
                  }}
                  aria-invalid={Boolean(fieldErrors.phone)}
                  placeholder="010xxxxxxxx"
                  className={`${inputClass} tabular-nums-data text-start ${fieldErrors.phone ? 'border-[#E47D7D]' : ''}`}
                  required
                />
                {fieldErrors.phone && (
                  <p className="mt-1.5 text-xs font-medium text-[#E47D7D]">{fieldErrors.phone}</p>
                )}
              </div>
            </div>

            {/* Row 2: Gender + Age */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="bk-gender" className={fieldLabelClass}>
                  {isAr ? 'النوع' : 'Gender'}
                </label>
                <select
                  id="bk-gender"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className={inputClass}
                >
                  <option value="">{isAr ? 'اختر النوع' : 'Select gender'}</option>
                  <option value="male">{isAr ? 'ذكر' : 'Male'}</option>
                  <option value="female">{isAr ? 'أنثى' : 'Female'}</option>
                </select>
              </div>

              <div>
                <label htmlFor="bk-age" className={fieldLabelClass}>
                  {isAr ? 'العمر' : 'Age'}
                </label>
                <input
                  id="bk-age"
                  type="number"
                  min={0}
                  max={120}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder={isAr ? 'مثال: 30' : 'e.g. 30'}
                  className={`${inputClass} tabular-nums-data`}
                />
              </div>
            </div>

            {/* Row 3: Service + Preferred Date */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="bk-service" className={fieldLabelClass}>
                  {isAr ? 'الخدمة' : 'Service'}
                </label>
                <select
                  id="bk-service"
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className={inputClass}
                >
                  <option value="">{isAr ? 'اختر الخدمة' : 'Select service'}</option>
                  {context?.services.map((s) => (
                    <option key={s.id} value={s.id}>
                      {isAr ? s.name_ar || s.name : s.name || s.name_ar}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="bk-date" className={fieldLabelClass}>
                  {isAr ? 'التاريخ المفضل' : 'Preferred Date'}{' '}
                  <span className="text-[#E47D7D]">*</span>
                </label>
                <DarkDatePicker
                  id="bk-date"
                  value={preferredDate}
                  minIso={todayISO()}
                  isAr={isAr}
                  onChange={(nextIso) => {
                    setPreferredDate(nextIso);
                    setFieldErrors((current) => ({ ...current, date: '' }));
                  }}
                  inputClass={`${inputClass} ${fieldErrors.date ? 'border-[#E47D7D]' : ''}`}
                />
                {fieldErrors.date && (
                  <p className="mt-1.5 text-xs font-medium text-[#E47D7D]">{fieldErrors.date}</p>
                )}
              </div>
            </div>

            {/* Row 5: Available Time Custom Dark Picker */}
            <div>
              <label htmlFor="bk-time" className={fieldLabelClass}>
                {isAr ? 'الموعد المتاح' : 'Available Time'}{' '}
                <span className="text-[#E47D7D]">*</span>
              </label>
              <DarkTimePicker
                id="bk-time"
                value={selectedTimeLabel}
                slots={slots}
                loading={slotsLoading}
                isAr={isAr}
                onChange={(label) => {
                  setSelectedTimeLabel(label);
                  setFieldErrors((current) => ({ ...current, time: '' }));
                  setFormError('');
                }}
                onRefresh={loadAvailability}
                inputClass={inputClass}
              />
              {fieldErrors.time && (
                <p className="mt-1.5 text-xs font-medium text-[#E47D7D]">{fieldErrors.time}</p>
              )}
              {slotsError && (
                <p className="mt-1.5 text-xs text-[#E47D7D]">{slotsError}</p>
              )}
            </div>

            {/* Row 6: Notes */}
            <div>
              <label htmlFor="bk-notes" className={fieldLabelClass}>
                {isAr ? 'ملاحظات إضافية' : 'Additional Notes'}
              </label>
              <textarea
                id="bk-notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={isAr ? 'اترك رسالتك أو أي ملاحظات للطبيب' : 'Leave a note for the doctor'}
                className={`${inputClass} resize-y`}
              />
            </div>

            {formError && (
              <div
                role="alert"
                className="rounded-xl border border-[#E47D7D]/40 bg-[#E47D7D]/10 px-4 py-3 text-sm font-medium text-[#F2F0E8]"
              >
                {formError}
              </div>
            )}

            {/* Submit Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <p className="text-xs text-[#A3AAA3]">
                {CLINIC_INFO.workingHoursShort[lang]} • {CLINIC_INFO.closedDayLabel[lang]}
              </p>

              <HoldButton
                disabled={submitting}
                holdTime={650}
                releaseTime={220}
                resetAfter={900}
                backgroundColor="transparent"
                fillColor="#AEBBA3"
                textColor="#F2F0E8"
                fillTextColor="#111313"
                radius={12}
                success={submitted}
                doneLabel={isAr ? 'تم الإرسال' : 'Request Sent'}
                onHold={() => bookingFormRef.current?.requestSubmit()}
              >
                {submitting
                  ? isAr
                    ? 'جاري التأكيد...'
                    : 'Confirming...'
                  : isAr
                    ? 'تأكيد الحجز'
                    : 'Confirm Booking'}
              </HoldButton>
            </div>
          </form>
        )}

        <p className="mt-5 text-center text-xs text-[#A3AAA3]">
          {isAr
            ? 'متصل مباشرةً بنظام DrCreative • '
            : 'Synced live with DrCreative • '}
          <a
            href={fullPageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#AEBBA3] underline decoration-[#AEBBA3]/35 underline-offset-4 hover:text-[#F2F0E8]"
          >
            {isAr ? 'فتح صفحة الحجز المستقلة' : 'Open standalone page'}
          </a>
        </p>
      </div>
    </section>
  );
}

export default BookingSection;

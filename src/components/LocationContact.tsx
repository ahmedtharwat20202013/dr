import {
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  PhoneCall,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useApp } from '../context/AppContext';
import { CLINIC_INFO } from '../data/clinicData';

export function LocationContact() {
  const { lang } = useApp();

  const copy = {
    badge: {
      ar: 'موقع العيادة والتواصل',
      en: 'Location & Contact',
    },
    title: {
      ar: 'نرحب بك في عيادة د. محمد ثروت عمارة',
      en: 'Visit Dr. Mohamed Tharwat Dental Care',
    },
    subtitle: {
      ar: 'موقعنا سهل الوصول في قلب بهبيت الحجارة مع مواعيد مسائية مرنة تناسب جدولك.',
      en: 'Conveniently located in Behbeit El-Hegara with flexible evening hours tailored to your schedule.',
    },
    addressLabel: {
      ar: 'العنوان',
      en: 'Address',
    },
    hoursLabel: {
      ar: 'مواعيد العمل',
      en: 'Working Hours',
    },
    mobileLabel: {
      ar: 'الهاتف المحمول',
      en: 'Mobile Phone',
    },
    landlineLabel: {
      ar: 'التليفون الأرضي',
      en: 'Clinic Landline',
    },
    whatsappCta: {
      ar: 'تواصل عبر واتساب',
      en: 'Message on WhatsApp',
    },
    directionsCta: {
      ar: 'الاتجاهات على الخريطة',
      en: 'Get Directions',
    },
    followUs: {
      ar: 'تابع العيادة',
      en: 'Follow Us',
    },
    mapTitle: {
      ar: 'خريطة موقع عيادة د. محمد ثروت عمارة في بهبيت الحجارة',
      en: 'Google Map location for Dr. Mohamed Tharwat Dental Clinic in Behbeit El-Hegara',
    },
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-24 bg-surface-subtle/60 border-t border-line"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-soft border border-brand/20 text-brand text-xs font-semibold mb-4">
            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{copy.badge[lang]}</span>
          </div>
          <h2
            id="contact-heading"
            className="text-3xl sm:text-4xl font-bold text-ink tracking-tight"
          >
            {copy.title[lang]}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-ink-secondary">
            {copy.subtitle[lang]}
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Contact Details Card */}
          <div className="lg:col-span-5 surface-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-7">
            <div className="space-y-5">
              {/* Address */}
              <div className="flex items-start gap-3.5">
                <div
                  className="w-10 h-10 rounded-xl bg-brand-soft text-brand flex items-center justify-center shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                    {copy.addressLabel[lang]}
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-medium text-ink leading-relaxed">
                    {CLINIC_INFO.address[lang]}
                  </p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-3.5">
                <div
                  className="w-10 h-10 rounded-xl bg-brand-soft text-brand flex items-center justify-center shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                    {copy.hoursLabel[lang]}
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-medium text-ink leading-relaxed">
                    {CLINIC_INFO.workingHours[lang]}
                  </p>
                </div>
              </div>

              {/* Clickable Phones */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3 pt-1">
                <a
                  href={CLINIC_INFO.mobileHref}
                  className="group flex items-center gap-3 p-3.5 rounded-2xl bg-surface-subtle border border-line hover:border-brand/50 transition-colors duration-150 ease-out"
                >
                  <span
                    className="w-9 h-9 rounded-xl bg-surface-elevated text-brand flex items-center justify-center shrink-0 shadow-2xs"
                    aria-hidden="true"
                  >
                    <Phone className="w-4 h-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-ink-muted">
                      {copy.mobileLabel[lang]}
                    </span>
                    <span
                      dir="ltr"
                      className="block font-bold text-sm text-ink group-hover:text-brand tabular-nums-data transition-colors"
                    >
                      {CLINIC_INFO.mobileDisplay}
                    </span>
                  </span>
                </a>

                <a
                  href={CLINIC_INFO.landlineHref}
                  className="group flex items-center gap-3 p-3.5 rounded-2xl bg-surface-subtle border border-line hover:border-brand/50 transition-colors duration-150 ease-out"
                >
                  <span
                    className="w-9 h-9 rounded-xl bg-surface-elevated text-brand flex items-center justify-center shrink-0 shadow-2xs"
                    aria-hidden="true"
                  >
                    <PhoneCall className="w-4 h-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-ink-muted">
                      {copy.landlineLabel[lang]}
                    </span>
                    <span
                      dir="ltr"
                      className="block font-bold text-sm text-ink group-hover:text-brand tabular-nums-data transition-colors"
                    >
                      {CLINIC_INFO.landlineDisplay}
                    </span>
                  </span>
                </a>
              </div>
            </div>

            {/* Primary Actions & Socials */}
            <div className="space-y-4 pt-5 border-t border-line">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={CLINIC_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm active:scale-[0.97] transition-[background-color,transform] duration-150 ease-out"
                >
                  <FaWhatsapp className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{copy.whatsappCta[lang]}</span>
                </a>

                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-surface-subtle border border-line-strong text-ink font-semibold text-sm hover:border-brand hover:text-brand active:scale-[0.97] transition-[color,border-color,transform] duration-150 ease-out"
                >
                  <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{copy.directionsCta[lang]}</span>
                </a>
              </div>

              <div className="flex items-center justify-between gap-3 pt-1">
                <span className="text-xs font-medium text-ink-muted">
                  {copy.followUs[lang]}
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={CLINIC_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={
                      lang === 'ar'
                        ? 'صفحة العيادة على فيسبوك'
                        : 'Clinic Facebook Page'
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-subtle border border-line text-xs font-semibold text-ink-secondary hover:text-brand hover:border-brand/50 transition-colors duration-150 ease-out"
                  >
                    <span>Facebook</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>

                  <a
                    href={CLINIC_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={
                      lang === 'ar'
                        ? 'حساب العيادة على إنستجرام'
                        : 'Clinic Instagram Profile'
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-subtle border border-line text-xs font-semibold text-ink-secondary hover:text-brand hover:border-brand/50 transition-colors duration-150 ease-out"
                  >
                    <span>Instagram</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Google Maps Embed — light-safe frame with zero dark overlay */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-line bg-white shadow-[var(--shadow-card)] min-h-[340px] lg:min-h-[440px]">
            <iframe
              title={copy.mapTitle[lang]}
              src={CLINIC_INFO.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[340px] lg:min-h-[440px] border-0 block bg-white"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}

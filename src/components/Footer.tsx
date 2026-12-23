import { ArrowUp, Clock, MapPin, Phone, PhoneCall } from 'lucide-react';
import type { MouseEvent } from 'react';
import { useApp } from '../context/AppContext';
import { CLINIC_INFO, NAV_LINKS } from '../data/clinicData';
import { CLINIC_IMAGES } from '../data/imageManifest';

export function Footer() {
  const { lang, page, navigateTo } = useApp();
  const year = new Date().getFullYear();

  const handleFooterLink = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (page !== 'home') {
      e.preventDefault();
      navigateTo('home', href);
    }
  };

  const copy = {
    summary: {
      ar: 'رعاية متكاملة في زراعة وتجميل وجراحة الفم والأسنان وفق أحدث معايير التعقيم والجودة الطبية في بهبيت الحجارة.',
      en: 'Comprehensive dental implantology, cosmetic dentistry, and oral surgery delivered under hospital-grade sterilization in Behbeit El-Hegara.',
    },
    quickLinks: {
      ar: 'روابط سريعة',
      en: 'Quick Links',
    },
    contactHours: {
      ar: 'التواصل ومواعيد العمل',
      en: 'Contact & Hours',
    },
    rights: {
      ar: 'جميع الحقوق محفوظة.',
      en: 'All rights reserved.',
    },
    backToTop: {
      ar: 'العودة للأعلى',
      en: 'Back to top',
    },
    footerNavAria: {
      ar: 'روابط التنقل السريع في التذييل',
      en: 'Footer quick navigation',
    },
  };

  return (
    <footer className="bg-surface-elevated border-t border-line pt-14 pb-24 sm:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-line">
          {/* Clinic Summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <span className="flex h-16 w-16 md:h-20 md:w-20 shrink-0 items-center justify-center">
                <img
                  src={CLINIC_IMAGES.logo}
                  alt={CLINIC_INFO.clinicName[lang]}
                  className="logo-glow h-full w-full object-contain"
                  loading="lazy"
                />
              </span>
              <div>
                <p className="text-lg font-bold text-ink">
                  {CLINIC_INFO.clinicName[lang]}
                </p>
                <p className="text-sm font-medium text-brand mt-0.5">
                  {CLINIC_INFO.specialty[lang]}
                </p>
              </div>
            </div>
            <p className="text-sm text-ink-secondary leading-relaxed max-w-md">
              {copy.summary[lang]}
            </p>
            <div className="flex items-start gap-2 text-sm text-ink-muted">
              <MapPin
                className="w-4 h-4 text-brand shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{CLINIC_INFO.address[lang]}</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-bold text-ink uppercase tracking-wide mb-4">
              {copy.quickLinks[lang]}
            </h2>
            <nav aria-label={copy.footerNavAria[lang]}>
              <ul className="space-y-2.5 list-none p-0 m-0">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={(e) => handleFooterLink(e, link.href)}
                      className="text-sm text-ink-secondary hover:text-brand transition-colors duration-150 ease-out"
                    >
                      {link.label[lang]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Working Hours & Contact Numbers */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="text-sm font-bold text-ink uppercase tracking-wide mb-4">
              {copy.contactHours[lang]}
            </h2>

            <div className="flex items-start gap-2.5 text-sm text-ink-secondary">
              <Clock
                className="w-4 h-4 text-brand shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="font-medium text-ink">
                  {CLINIC_INFO.workingHoursShort[lang]}
                </p>
                <p className="text-xs text-ink-muted mt-0.5">
                  {CLINIC_INFO.closedDayLabel[lang]}
                </p>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <a
                href={CLINIC_INFO.mobileHref}
                className="flex items-center gap-2.5 text-sm text-ink-secondary hover:text-brand transition-colors duration-150 ease-out"
              >
                <Phone className="w-4 h-4 text-brand shrink-0" aria-hidden="true" />
                <span dir="ltr" className="font-semibold tabular-nums-data">
                  {CLINIC_INFO.mobileDisplay}
                </span>
              </a>
              <a
                href={CLINIC_INFO.landlineHref}
                className="flex items-center gap-2.5 text-sm text-ink-secondary hover:text-brand transition-colors duration-150 ease-out"
              >
                <PhoneCall
                  className="w-4 h-4 text-brand shrink-0"
                  aria-hidden="true"
                />
                <span dir="ltr" className="font-semibold tabular-nums-data">
                  {CLINIC_INFO.landlineDisplay}
                </span>
              </a>
            </div>

            <img
              src="/images/Signature-4.png"
              alt={lang === 'ar' ? 'توقيع الدكتور' : 'Doctor signature'}
              className="h-50 w-auto max-w-[300px] -mt-8 -mb-12 md:mt-0 md:mb-0 md:h-45 md:max-w-[450px] object-contain brightness-0 invert opacity-85 pt-2 translate-x-4 md:-translate-x-15 md:translate-y-12"
              loading="lazy"
            />
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
          <p>
            © <span className="tabular-nums-data">{year}</span>{' '}
            {CLINIC_INFO.clinicName[lang]}. {copy.rights[lang]}
          </p>

          <a
            href="#hero"
            onClick={(e) => {
              if (page !== 'home') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center gap-1.5 font-semibold text-ink-secondary hover:text-brand transition-colors duration-150 ease-out"
          >
            <span>{copy.backToTop[lang]}</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
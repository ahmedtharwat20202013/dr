import { useEffect, useState } from 'react';
import { Facebook, Instagram, MapPin, Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useApp } from '../context/AppContext';
import { CLINIC_INFO } from '../data/clinicData';

export function FloatingCta() {
  const { lang } = useApp();
  const [isPinned, setIsPinned] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hasScrolledPastRail, setHasScrolledPastRail] = useState(false);

  useEffect(() => {
    let frameId = 0;

    const updateRailState = () => {
      frameId = 0;
      const rail = document.getElementById('hero-social-rail');
      if (!rail) {
        setHasScrolledPastRail(window.scrollY > 0);
        setIsPinned(false);
        return;
      }

      const railRect = rail.getBoundingClientRect();
      const railIsVisible = railRect.bottom > 0 && railRect.top < window.innerHeight;
      const passedRail = railRect.bottom < 0;

      setHasScrolledPastRail(passedRail);
      if (railIsVisible) setIsPinned(false);
    };

    const scheduleUpdate = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(updateRailState);
    };

    updateRailState();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  const isOpen = isPinned || isHovered || hasScrolledPastRail;

  const copy = {
    navAria: {
      ar: 'إجراءات التواصل السريع',
      en: 'Quick contact actions',
    },
    whatsappLabel: {
      ar: 'واتساب',
      en: 'WhatsApp',
    },
    whatsappAria: {
      ar: 'تواصل مع عيادة د. محمد ثروت عمارة عبر واتساب',
      en: 'Message Dr. Mohamed Tharwat Dental Clinic on WhatsApp',
    },
    callAria: {
      ar: 'اتصل بعيادة د. محمد ثروت عمارة على 01283446803',
      en: 'Call Dr. Mohamed Tharwat Dental Clinic at 01283446803',
    },
  };

  return (
    <div
      role="region"
      aria-label={copy.navAria[lang]}
      className="group fixed bottom-4 end-3 z-40 h-14 w-14 sm:bottom-6 sm:end-6"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsHovered(false);
      }}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-label={copy.navAria[lang]}
        onClick={() => setIsPinned((pinned) => !pinned)}
        className="absolute inset-0 m-auto h-10 w-10 cursor-pointer rounded-full border border-[#AEBBA3]/35 bg-[#111313]/92 shadow-[0_12px_28px_-10px_rgba(0,0,0,0.9)] backdrop-blur-md transition-[width,height,border-radius,background-color,transform] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:h-12 group-hover:w-12 group-hover:bg-[#1A2D29]/95"
      >
        <span
          aria-hidden="true"
          className={`absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#AEBBA3] transition-[transform,opacity] duration-300 ${isOpen ? 'scale-75 opacity-0' : 'scale-100 opacity-100'}`}
        />
      </button>

      <a
        href={CLINIC_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={copy.whatsappAria[lang]}
        title={copy.whatsappLabel[lang]}
        tabIndex={isOpen ? 0 : -1}
        className={`absolute bottom-14 left-1/2 z-10 inline-flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full bg-emerald-600 text-white shadow-[0_10px_24px_-8px_rgba(0,0,0,0.85)] transition-[opacity,transform,background-color] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${isOpen ? 'translate-y-0 scale-100 opacity-100 delay-100' : 'pointer-events-none translate-y-4 scale-75 opacity-0 duration-180 delay-0'}`}
      >
        <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
      </a>

      <a
        href={CLINIC_INFO.mobileHref}
        aria-label={copy.callAria[lang]}
        tabIndex={isOpen ? 0 : -1}
        className={`absolute bottom-24 left-1/2 z-10 inline-flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full bg-brand text-[#111313] shadow-[0_10px_24px_-8px_rgba(0,0,0,0.85)] transition-[opacity,transform,background-color] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${isOpen ? 'translate-y-0 scale-100 opacity-100 delay-160' : 'pointer-events-none translate-y-4 scale-75 opacity-0 duration-180 delay-0'}`}
      >
        <Phone className="h-4.5 w-4.5" aria-hidden="true" />
      </a>

      <a
        href={CLINIC_INFO.facebookUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={lang === 'ar' ? 'فيسبوك العيادة' : 'Clinic Facebook'}
        tabIndex={isOpen ? 0 : -1}
        className={`absolute bottom-34 left-1/2 z-10 inline-flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full bg-[#1877F2] text-white shadow-[0_10px_24px_-8px_rgba(0,0,0,0.85)] transition-[opacity,transform,background-color] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${isOpen ? 'translate-y-0 scale-100 opacity-100 delay-220' : 'pointer-events-none translate-y-4 scale-75 opacity-0 duration-180 delay-0'}`}
      >
        <Facebook className="h-4.5 w-4.5" aria-hidden="true" />
      </a>

      <a
        href={CLINIC_INFO.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={lang === 'ar' ? 'إنستجرام العيادة' : 'Clinic Instagram'}
        tabIndex={isOpen ? 0 : -1}
        className={`absolute bottom-44 left-1/2 z-10 inline-flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full bg-[#C13584] text-white shadow-[0_10px_24px_-8px_rgba(0,0,0,0.85)] transition-[opacity,transform,background-color] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${isOpen ? 'translate-y-0 scale-100 opacity-100 delay-280' : 'pointer-events-none translate-y-4 scale-75 opacity-0 duration-180 delay-0'}`}
      >
        <Instagram className="h-4.5 w-4.5" aria-hidden="true" />
      </a>

      <a
        href={CLINIC_INFO.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={lang === 'ar' ? 'موقع العيادة على خرائط جوجل' : 'Clinic location on Google Maps'}
        tabIndex={isOpen ? 0 : -1}
        className={`absolute bottom-54 left-1/2 z-10 inline-flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full bg-[#4285F4] text-white shadow-[0_10px_24px_-8px_rgba(0,0,0,0.85)] transition-[opacity,transform,background-color] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${isOpen ? 'translate-y-0 scale-100 opacity-100 delay-340' : 'pointer-events-none translate-y-4 scale-75 opacity-0 duration-180 delay-0'}`}
      >
        <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
      </a>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import {
  CalendarCheck,
  Clock,
  Globe,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CLINIC_INFO, NAV_LINKS } from '../data/clinicData';
import { CLINIC_IMAGES } from '../data/imageManifest';
import { RubberSegment } from './RubberSegment';

function ClinicEmblem({ id }: { id?: string }) {
  return (
    <span
      id={id}
      className="flex h-12 w-12 shrink-0 items-center justify-center transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.06]"
    >
      <img
        src={CLINIC_IMAGES.logo}
        alt=""
        aria-hidden="true"
        className="logo-glow h-full w-full object-contain"
      />
    </span>
  );
}

export function Navbar() {
  const { lang, isRtl, toggleLang, page, navigateTo } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerPanelRef = useRef<HTMLDivElement>(null);
  const navTargetRef = useRef<string | null>(null);
  const navTargetTimerRef = useRef<number | null>(null);

  const sectionLinks = NAV_LINKS.filter((item) => item.id !== 'booking');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (page !== 'home') return;

    const sectionIds = ['hero', 'about', 'services', 'children-gallery', 'before-after', 'reviews', 'faq'];
    const updateActiveSection = () => {
      if (navTargetRef.current) return;

      const headerOffset = 96;
      let current = 'hero';

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (!element) continue;

        const top = element.getBoundingClientRect().top;
        if (top <= headerOffset) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [page]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key === 'Tab') {
        const focusable = drawerPanelRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable?.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const closeDrawer = () => {
    setMobileMenuOpen(false);
    menuButtonRef.current?.focus();
  };

  const handleNavClick = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string,
    itemId?: string
  ) => {
    setMobileMenuOpen(false);

    if (page === 'home' && itemId) {
      navTargetRef.current = itemId;
      setActiveSection(itemId);
      if (navTargetTimerRef.current) window.clearTimeout(navTargetTimerRef.current);
      navTargetTimerRef.current = window.setTimeout(() => {
        navTargetRef.current = null;
      }, 1400);
    }

    if (itemId === 'services') {
      e.preventDefault();
      navigateTo('services');
      return;
    }

    if (itemId === 'about') {
      e.preventDefault();
      navigateTo('about');
      return;
    }

    if (itemId === 'children-gallery') {
      e.preventDefault();
      navigateTo('children');
      return;
    }

    if (page !== 'home') {
      e.preventDefault();
      navigateTo('home', href);
    }
  };

  return (
    <>
      <header
        className={`glass-header sticky top-0 z-40 transition-[height,box-shadow] duration-200 ${
          scrolled ? 'shadow-sm' : ''
        }`}
      >
        <div className={`mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 transition-[height] duration-200 sm:px-6 lg:px-8 ${scrolled ? 'h-14' : 'h-16'}`}>
          {/* Brand */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero', 'hero')}
            className="group flex min-w-0 items-center gap-3 rounded-xl py-1 focus-visible:outline-none"
          >
            <ClinicEmblem id="navbar-brand-logo" />
            <div className="min-w-0">
              <span className="block truncate text-base font-bold leading-tight text-ink sm:text-lg">
                {CLINIC_INFO.shortName[lang]}
              </span>
              <span className="hidden truncate text-xs font-medium text-ink-muted sm:block">
                {CLINIC_INFO.specialty[lang]}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
            className="reveal-down reveal-d2 hidden items-center lg:flex"
          >
            <RubberSegment
              ariaLabel={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
              activeId={
                page === 'children'
                  ? 'children-gallery'
                  : page === 'services'
                    ? 'services'
                    : page === 'about'
                      ? 'about'
                      : activeSection
              }
              items={sectionLinks.map((item) => ({
                id: item.id,
                href: item.href,
                label: item.label[lang],
              }))}
              onItemClick={handleNavClick}
            />
          </nav>

          {/* Actions */}
          <div className="reveal-down reveal-d3 flex items-center gap-2">
            {/* Language Toggle */}
            <button
              type="button"
              onClick={toggleLang}
              aria-label={
                lang === 'ar'
                  ? 'التبديل إلى اللغة الإنجليزية'
                  : 'Switch language to Arabic'
              }
              className="inline-flex h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-2.5 text-sm font-medium text-[#C9CEC5]/80 transition-colors duration-200 hover:text-[#F2F0E8]"
            >
              <Globe className="h-3.5 w-3.5 text-[#AEBBA3]" aria-hidden="true" />
              <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
            </button>

            {/* Desktop Primary CTA */}
            <a
              href="#booking"
              onClick={(e) => handleNavClick(e, '#booking')}
              className="hidden h-11 cursor-pointer items-center gap-2 rounded-xl bg-[#AEBBA3] px-5 text-sm font-semibold tracking-wide text-[#111313] transition-colors duration-200 hover:bg-[#9DAA9D] lg:inline-flex"
            >
              <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'ar' ? 'احجز موعدك' : 'Book Visit'}</span>
            </a>

            {/* Mobile Hamburger Trigger */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                mobileMenuOpen
                  ? lang === 'ar'
                    ? 'إغلاق القائمة'
                    : 'Close navigation menu'
                  : lang === 'ar'
                    ? 'فتح القائمة'
                    : 'Open navigation menu'
              }
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#F2F0E8]/15 text-[#F2F0E8] transition-colors duration-200 hover:border-[#AEBBA3]/60 lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label={lang === 'ar' ? 'قائمة التنقل' : 'Mobile navigation menu'}
        aria-hidden={!mobileMenuOpen}
        inert={!mobileMenuOpen}
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          mobileMenuOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={closeDrawer}
          className="absolute inset-0 bg-[#111313]/75 backdrop-blur-xs"
        />

        {/* Panel */}
        <div
          ref={drawerPanelRef}
          className={`absolute inset-y-0 end-0 flex w-full max-w-[360px] flex-col border-s border-line bg-[#111313] shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
            mobileMenuOpen
              ? 'translate-x-0'
              : isRtl
                ? '-translate-x-full'
                : 'translate-x-full'
          }`}
        >
          {/* Drawer Header */}
          <div className="flex h-[76px] items-center justify-between border-b border-white/10 px-5">
            <div className="flex min-w-0 items-center gap-2.5">
              <ClinicEmblem />
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[#F2F0E8]">
                  {CLINIC_INFO.shortName[lang]}
                </p>
                <p className="truncate text-xs text-[#F2F0E8]/55">
                  {CLINIC_INFO.shortLocation[lang]}
                </p>
              </div>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeDrawer}
              aria-label={lang === 'ar' ? 'إغلاق القائمة' : 'Close menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#F2F0E8]/70 transition-colors hover:border-[#AEBBA3]/50 hover:text-[#AEBBA3]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Drawer Links */}
          <nav
            aria-label={lang === 'ar' ? 'روابط الأقسام' : 'Section links'}
            className="flex-1 overflow-y-auto px-5 py-4"
          >
            <ul className="divide-y divide-white/8 border-y border-white/8">
              {sectionLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href, item.id)}
                    className={`relative flex min-h-12 items-center justify-between px-3 text-[15px] font-semibold transition-colors duration-150 ${
                      (page === 'children' && item.id === 'children-gallery') ||
                      (page === 'services' && item.id === 'services') ||
                      (page === 'about' && item.id === 'about') ||
                      (page === 'home' && activeSection === item.id)
                        ? 'bg-[#AEBBA3]/10 text-[#AEBBA3]'
                        : 'text-[#F2F0E8]/78 hover:bg-white/5 hover:text-[#F2F0E8]'
                    }`}
                  >
                    <span>{item.label[lang]}</span>
                  </a>
                </li>
              ))}
            </ul>

            {/* Quick Clinic Info */}
            <div className="mt-5 grid grid-cols-1 gap-3 border-y border-white/10 py-4 text-xs text-[#F2F0E8]/65">
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#AEBBA3]" aria-hidden="true" />
                <span>{CLINIC_INFO.workingHoursShort[lang]}</span>
              </div>
              <a
                href={CLINIC_INFO.mobileHref}
                className="flex items-center gap-2.5 font-semibold text-[#F2F0E8] hover:text-[#AEBBA3]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#AEBBA3]" aria-hidden="true" />
                <span dir="ltr" className="tabular-nums-data">
                  {CLINIC_INFO.mobileDisplay}
                </span>
              </a>
            </div>
          </nav>

          {/* Drawer Footer CTA */}
          <div className="border-t border-white/10 p-4">
            <a
              href="#booking"
              onClick={(e) => handleNavClick(e, '#booking')}
              className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#AEBBA3] px-4 text-sm font-bold text-[#111313] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#CAD7BD]"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>{lang === 'ar' ? 'احجز موعدك الآن' : 'Book Your Appointment'}</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;

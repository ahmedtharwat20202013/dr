import { useCallback, useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CLINIC_INFO, SERVICES } from '../data/clinicData';
import { getServiceImage } from '../data/imageManifest';

export function Services() {
  const { lang, isRtl, navigateTo, selectServiceAndBook } = useApp();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const CornerArrow = isRtl ? ArrowUpLeft : ArrowUpRight;
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  const scrollByOneCard = useCallback(
    (direction: 'prev' | 'next') => {
      const el = trackRef.current;
      if (!el) return;

      const firstCard = el.querySelector<HTMLElement>('[data-service-card]');
      const cardWidth = firstCard ? firstCard.offsetWidth + 24 : 300;

      const logicalSign = direction === 'next' ? 1 : -1;
      const delta = (isRtl ? -1 : 1) * logicalSign * cardWidth;

      const maxScroll = el.scrollWidth - el.clientWidth;
      const currentAbs = Math.abs(el.scrollLeft);

      if (direction === 'next' && currentAbs >= maxScroll - 16) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else if (direction === 'prev' && currentAbs <= 16) {
        el.scrollTo({ left: isRtl ? -maxScroll : maxScroll, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: delta, behavior: 'smooth' });
      }
    },
    [isRtl]
  );

  // Subtle 5s auto-advance, pausing on hover/focus/drag/reduced-motion
  useEffect(() => {
    if (isPaused || isDragging) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      scrollByOneCard('next');
    }, 5000);

    return () => window.clearInterval(timer);
  }, [isPaused, isDragging, scrollByOneCard]);

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;

    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    const el = trackRef.current;
    if (!el) return;

    const dx = e.clientX - dragStateRef.current.startX;
    if (Math.abs(dx) > 6) {
      dragStateRef.current.moved = true;
    }
    el.scrollLeft = dragStateRef.current.startScrollLeft - dx * 1.15;
  };

  const endDrag = () => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setIsDragging(false);

    // Keep `moved` flagged for the immediate click event, then reset
    window.setTimeout(() => {
      dragStateRef.current.moved = false;
    }, 0);
  };

  const handleCardClick = (serviceId: string) => {
    if (dragStateRef.current.moved) return;
    selectServiceAndBook(serviceId);
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#111313] pt-16 pb-10 sm:pt-20 sm:pb-12"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        endDrag();
      }}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Split Header: Right Title/Subtitle + Left Circular Prev/Next Arrows */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="text-start">
            <p className="text-sm font-medium text-[#C9CEC5] sm:text-base">
              {lang === 'ar'
                ? 'إتقان يُصنع مع كل ابتسامة'
                : 'Precision crafted in every smile'}
            </p>
            <h2
              id="services-heading"
              className="mt-2 text-4xl font-extrabold tracking-tight text-[#AEBBA3] sm:text-5xl"
            >
              {lang === 'ar' ? 'خدماتنا' : 'Our Services'}
            </h2>
          </div>

          {/* Circular Prev / Next Controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollByOneCard('prev')}
              aria-label={lang === 'ar' ? 'الخدمة السابقة' : 'Previous service'}
              className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#303936] bg-[#171B19] text-[#F2F0E8] transition-colors duration-200 hover:border-[#AEBBA3] hover:bg-[#AEBBA3] hover:text-[#111313]"
            >
              {isRtl ? (
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              ) : (
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => scrollByOneCard('next')}
              aria-label={lang === 'ar' ? 'الخدمة التالية' : 'Next service'}
              className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#303936] bg-[#171B19] text-[#F2F0E8] transition-colors duration-200 hover:border-[#AEBBA3] hover:bg-[#AEBBA3] hover:text-[#111313]"
            >
              {isRtl ? (
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              ) : (
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Horizontal 3-Column Portrait Carousel Track (Supports Mouse Drag + Touch Swipe) */}
        <div
          ref={trackRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={endDrag}
          onMouseLeave={endDrag}
          className={`mt-10 flex gap-6 overflow-x-auto pb-4 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            isDragging
              ? 'cursor-grabbing snap-none'
              : 'cursor-grab snap-x snap-mandatory'
          }`}
        >
          {SERVICES.map((service) => {
            const imageSrc = getServiceImage(service.imageKey);

            return (
              <article
                key={service.id}
                data-service-card
                onClick={() => handleCardClick(service.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    selectServiceAndBook(service.id);
                  }
                }}
                aria-label={`${service.title[lang]} — ${lang === 'ar' ? 'اضغط للحجز أو اسحب للتقليب' : 'Click to book or drag to browse'}`}
                className="group relative flex aspect-[4/5] min-h-[430px] w-[84%] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-3xl border border-[#303936] bg-[#171B19] p-7 transition-[border-color,box-shadow] duration-300 hover:border-[#AEBBA3]/70 hover:shadow-[0_22px_44px_-16px_rgba(0,0,0,0.65)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#AEBBA3] sm:w-[calc(50%-12px)] sm:p-8 lg:min-h-[520px] lg:w-[calc(33.333%-16px)]"
              >
                {/* Full-Bleed Background Visual */}
                <img
                  src={imageSrc}
                  alt={`${service.title[lang]} — ${CLINIC_INFO.clinicName[lang]}`}
                  draggable={false}
                  loading="lazy"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.05]"
                />

                {/* Top & Bottom Dark Studio Vignette for Crisp Typography */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#111313]/88 via-[#171B19]/45 to-[#111313]/94 transition-opacity duration-500 group-hover:opacity-95"
                />

                {/* Hover Overlay Deepening */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#303936]/0 transition-colors duration-500 group-hover:bg-[#303936]/45"
                />

                {/* Top Title */}
                <div className="relative z-10 text-center">
                  <h3 className="text-xl font-extrabold leading-tight text-[#F2F0E8] transition-colors duration-200 group-hover:text-[#AEBBA3] sm:text-2xl">
                    {service.title[lang]}
                  </h3>
                </div>

                {/* Bottom Always-Visible Description + Subtle Book Cue */}
                <div className="relative z-10 mt-auto pt-8 text-center">
                  <p className="mx-auto max-w-[19rem] text-sm font-medium leading-[1.75] text-[#F2F0E8]/90">
                    {service.shortDesc[lang]}
                  </p>

                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#AEBBA3] opacity-85 transition-opacity duration-200 group-hover:opacity-100">
                    <span>
                      {lang === 'ar' ? 'احجز هذه الخدمة' : 'Book This Service'}
                    </span>
                    <DirectionalArrow
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {/* Centered All Services Page Button */}
        <div className="mt-9 flex justify-center">
          <a
            href="/services"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('services');
            }}
            className="group inline-flex min-h-12 cursor-pointer items-center gap-3 rounded-full bg-[#AEBBA3] py-2 ps-6 pe-2 text-sm font-bold text-[#111313] transition-colors duration-200 hover:bg-[#9DAA9D]"
          >
            <span>{lang === 'ar' ? 'جميع الخدمات' : 'All Services'}</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#111313] text-[#AEBBA3] transition-transform duration-200 group-hover:scale-105">
              <CornerArrow className="h-4 w-4" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Services;

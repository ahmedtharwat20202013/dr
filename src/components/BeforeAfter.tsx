import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BEFORE_AFTER_DATA, type BeforeAfterCase } from '../data/clinicData';

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

interface ComparisonCardProps {
  item: BeforeAfterCase;
  phaseOffsetMs: number;
  lang: 'ar' | 'en';
}

function ComparisonCard({ item, phaseOffsetMs, lang }: ComparisonCardProps) {
  const [position, setPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [hasInteracted, setHasInteracted] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activePointerIdRef = useRef<number | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (hasInteracted || !isVisible) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let frameId = 0;
    let startTime: number | null = null;
    const periodMs = 4400;
    const amplitude = 20;

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime + phaseOffsetMs;
      const next = 50 + Math.sin((elapsed / periodMs) * Math.PI * 2) * amplitude;
      setPosition(Math.round(next * 10) / 10);
      frameId = window.requestAnimationFrame(animate);
    };

    frameId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frameId);
  }, [hasInteracted, isVisible, phaseOffsetMs]);

  const stopAutoAnimation = useCallback(() => {
    setHasInteracted(true);
  }, []);

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.round(clamp(pct, 0, 100)));
  }, []);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    stopAutoAnimation();
    if (activePointerIdRef.current !== null) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    activePointerIdRef.current = e.pointerId;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (activePointerIdRef.current !== e.pointerId) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerEnd = (e: PointerEvent<HTMLDivElement>) => {
    if (activePointerIdRef.current !== e.pointerId) return;
    activePointerIdRef.current = null;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 5;
    switch (e.key) {
      case 'ArrowLeft':
        e.preventDefault();
        stopAutoAnimation();
        setPosition((prev) => clamp(prev - step, 0, 100));
        break;
      case 'ArrowRight':
        e.preventDefault();
        stopAutoAnimation();
        setPosition((prev) => clamp(prev + step, 0, 100));
        break;
      case 'Home':
        e.preventDefault();
        stopAutoAnimation();
        setPosition(0);
        break;
      case 'End':
        e.preventDefault();
        stopAutoAnimation();
        setPosition(100);
        break;
      default:
        break;
    }
  };

  return (
    <div className="flex flex-col">
      <div
        ref={containerRef}
        dir="ltr"
        role="slider"
        tabIndex={0}
        aria-label={`${item.tabLabel[lang]} — ${lang === 'ar' ? 'اسحب للمقارنة قبل وبعد' : 'Drag to compare before and after'}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${Math.round(position)}% ${item.beforeLabel[lang]} / ${Math.round(100 - position)}% ${item.afterLabel[lang]}`}
        onPointerDown={handlePointerDown}
        onTouchStart={stopAutoAnimation}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onKeyDown={handleKeyDown}
        className="group relative aspect-[3/2] w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-2xl border border-line-strong bg-surface-subtle shadow-[var(--shadow-card)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
      >
        {/* Base Image: After */}
        <img
          src={item.afterImage}
          alt={item.afterAlt[lang]}
          draggable={false}
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        {/* Clipped Top Image: Before */}
        <img
          src={item.beforeImage}
          alt={item.beforeAlt[lang]}
          draggable={false}
          loading="lazy"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        {/* BEFORE / AFTER Corner Badges */}
        <span className="pointer-events-none absolute top-3 left-3 z-10 rounded-full border border-white/15 bg-[#202523]/75 px-3 py-1 text-[11px] font-bold tracking-wide text-white backdrop-blur-sm">
          {item.beforeLabel[lang]}
        </span>
        <span className="pointer-events-none absolute top-3 right-3 z-10 rounded-full border border-white/20 bg-[var(--primary)]/85 px-3 py-1 text-[11px] font-bold tracking-wide text-white backdrop-blur-sm">
          {item.afterLabel[lang]}
        </span>

        {/* Vertical Divider & Circular Handle */}
        <div
          aria-hidden="true"
          style={{ left: `${position}%` }}
          className="pointer-events-none absolute inset-y-0 z-20 flex -translate-x-1/2 items-center justify-center"
        >
          <div className="h-full w-0.5 bg-white/95 shadow-[0_0_10px_rgba(38,56,59,0.55)]" />
          <div
            className={`absolute flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-white/85 text-[#202523] shadow-lg backdrop-blur-sm transition-transform duration-150 ease-out ${
              isDragging ? 'scale-110' : 'group-hover:scale-105'
            }`}
          >
            <MoveHorizontal className="h-4 w-4 text-[var(--primary)]" />
          </div>
        </div>
      </div>

      {/* Subtle Case Label Underneath */}
      <p className="mt-3 text-center text-sm font-bold text-ink">
        {item.tabLabel[lang]}
      </p>
    </div>
  );
}

export function BeforeAfter() {
  const { lang } = useApp();

  return (
    <section
      id="before-after"
      aria-labelledby="before-after-heading"
      className="border-b border-line bg-surface pt-4 pb-16 sm:pt-6 sm:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="before-after-heading" className="sr-only">
          {BEFORE_AFTER_DATA.title[lang]}
        </h2>

        {/* 3 Side-by-Side Interactive Before & After Sliders */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {BEFORE_AFTER_DATA.cases.map((item, idx) => (
            <ComparisonCard
              key={item.id}
              item={item}
              phaseOffsetMs={idx * 750}
              lang={lang}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

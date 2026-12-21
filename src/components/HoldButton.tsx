import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import './HoldButton.css';

const HOLD_EASE = (value: number) => value;
const RELEASE_EASE = (value: number) => 1 - Math.pow(1 - value, 3);

interface HoldButtonProps {
  children: ReactNode;
  doneLabel: string;
  holdTime?: number;
  releaseTime?: number;
  resetAfter?: number;
  disabled?: boolean;
  backgroundColor?: string;
  fillColor?: string;
  textColor?: string;
  fillTextColor?: string;
  radius?: number;
  className?: string;
  success?: boolean;
  onHold: () => void;
}

export function HoldButton({
  children,
  doneLabel,
  holdTime = 1800,
  releaseTime = 220,
  resetAfter = 900,
  disabled = false,
  backgroundColor = '#AEBBA3',
  fillColor = '#9DAA9D',
  textColor = '#111313',
  fillTextColor = '#111313',
  radius = 12,
  className = '',
  success = false,
  onHold,
}: HoldButtonProps) {
  const [phase, setPhase] = useState<'idle' | 'holding' | 'done'>('idle');
  const phaseRef = useRef(phase);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const hintId = useId();
  const gesture = useRef({ pointerId: null as number | null, start: 0 });
  const timers = useRef({ complete: 0, reset: 0 });
  const motion = useRef({ raf: 0, progress: 0, from: 0, to: 0, start: 0 });

  const setPhaseState = (next: typeof phase) => {
    phaseRef.current = next;
    setPhase(next);
  };

  const drive = (to: number, duration: number, ease: (value: number) => number) => {
    cancelAnimationFrame(motion.current.raf);
    motion.current.from = motion.current.progress;
    motion.current.to = to;
    motion.current.start = performance.now();

    const step = (now: number) => {
      const elapsed = duration > 0 ? Math.min(1, (now - motion.current.start) / duration) : 1;
      motion.current.progress = motion.current.from + (motion.current.to - motion.current.from) * ease(elapsed);
      buttonRef.current?.style.setProperty('--hb-p', motion.current.progress.toFixed(4));

      if (elapsed < 1) {
        motion.current.raf = requestAnimationFrame(step);
        return;
      }

      motion.current.raf = 0;
      if (motion.current.to === 1) complete();
    };

    motion.current.raf = requestAnimationFrame(step);
  };

  const clearTimers = () => {
    clearTimeout(timers.current.complete);
    clearTimeout(timers.current.reset);
  };

  const complete = () => {
    if (phaseRef.current !== 'holding') return;
    if (performance.now() - gesture.current.start < holdTime - 50) return;

    clearTimers();
    setPhaseState('idle');
    onHold();
    drive(0, releaseTime, RELEASE_EASE);
  };

  const release = () => {
    if (phaseRef.current !== 'holding') return;
    clearTimers();
    gesture.current.pointerId = null;
    setPhaseState('idle');
    drive(0, releaseTime, RELEASE_EASE);
  };

  const begin = () => {
    if (disabled || phaseRef.current !== 'idle') return;
    gesture.current.start = performance.now();
    setPhaseState('holding');
    drive(1, holdTime, HOLD_EASE);
    timers.current.complete = window.setTimeout(complete, holdTime + 100);
  };

  useLayoutEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    const measure = () => {
      button.style.setProperty('--hb-w', `${button.offsetWidth}px`);
      button.style.setProperty('--hb-h', `${button.offsetHeight}px`);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(button);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (disabled && phaseRef.current === 'holding') release();
  }, [disabled]);

  useEffect(() => {
    if (!success) return;
    setPhaseState('done');
    if (resetAfter > 0) {
      timers.current.reset = window.setTimeout(() => {
        setPhaseState('idle');
        drive(0, releaseTime, RELEASE_EASE);
      }, resetAfter);
    }
  }, [success, resetAfter, releaseTime]);

  useEffect(() => () => {
    clearTimers();
    cancelAnimationFrame(motion.current.raf);
  }, []);

  return (
    <button
      ref={buttonRef}
      type="button"
      disabled={disabled}
      aria-describedby={hintId}
      aria-live="polite"
      data-phase={phase}
      data-glow="true"
      className={`hold-button hold-button--md ${className}`.trim()}
      style={{
        '--hb-radius': `${radius}px`,
        '--hb-bg': backgroundColor,
        '--hb-fill': fillColor,
        '--hb-text': textColor,
        '--hb-fill-text': fillTextColor,
        '--hb-hold': `${holdTime}ms`,
        '--hb-release': `${releaseTime}ms`,
        '--hb-press': '0.97',
      } as React.CSSProperties}
      onClick={begin}
      onContextMenu={(event) => event.preventDefault()}
    >
      <span className="hold-button__pulse" aria-hidden="true" />
      <span className="hold-button__label">
        <span className="hold-button__idle" aria-hidden={phase === 'done'}>{children}</span>
        <span className="hold-button__done" aria-hidden={phase !== 'done'}>{doneLabel}</span>
      </span>
      <span className="hold-button__clip" aria-hidden="true">
        <span className="hold-button__fill">
          <span className="hold-button__label hold-button__label--fill">
            <span className="hold-button__idle" aria-hidden={phase === 'done'}>{children}</span>
            <span className="hold-button__done" aria-hidden={phase !== 'done'}>{doneLabel}</span>
          </span>
        </span>
      </span>
      <span id={hintId} className="hold-button__sr">
        اضغط مرة لتأكيد الحجز
      </span>
    </button>
  );
}

import { useEffect, useRef, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import './RubberSegment.css';

export interface RubberSegmentItem {
  id: string;
  href: string;
  label: string;
}

interface RubberSegmentProps {
  items: readonly RubberSegmentItem[];
  activeId: string;
  ariaLabel: string;
  onItemClick: (event: MouseEvent<HTMLAnchorElement>, href: string, id: string) => void;
}

export function RubberSegment({ items, activeId, ariaLabel, onItemClick }: RubberSegmentProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      track.dataset.held = '';
    };
    const handlePointerUp = () => delete track.dataset.held;

    track.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    return () => {
      track.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, []);

  return (
    <div ref={trackRef} className="rubber-segment" role="navigation" aria-label={ariaLabel}>
      {items.map((item) => (
        <a
          key={item.id}
          href={item.href}
          aria-current={item.id === activeId ? 'page' : undefined}
          className="rubber-segment__item"
          onClick={(event) => onItemClick(event, item.href, item.id)}
        >
          {item.id === activeId && (
            <motion.span
              aria-hidden="true"
              className="rubber-segment__thumb"
              initial={false}
              animate={{ opacity: 1 }}
              transition={{ duration: 0 }}
            />
          )}
          <span className="rubber-segment__label">{item.label}</span>
        </a>
      ))}
    </div>
  );
}

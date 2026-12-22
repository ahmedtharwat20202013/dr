import { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  value: string;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({ value, duration = 2000, className = '' }: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);
  
  // Extract number and formatting info
  const match = value.match(/([\+\%]*)([\d\.\,]+)([\+\%]*)/);
  const prefix = match?.[1] || '';
  const numericPart = match?.[2] || '0';
  const suffix = match?.[3] || '';
  
  const isFloat = numericPart.includes('.');
  const targetNumber = parseFloat(numericPart.replace(/,/g, ''));
  
  useEffect(() => {
    let startTimestamp: number | null = null;
    let animationFrame: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Ease-out cubic for smooth finish
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const current = easeProgress * targetNumber;
      
      setDisplayValue(current);
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(step);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          animationFrame = requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    if (elementRef.current) observer.observe(elementRef.current);

    return () => {
      cancelAnimationFrame(animationFrame);
      observer.disconnect();
    };
  }, [targetNumber, duration]);

  const formatNumber = (num: number) => {
    if (isFloat) return num.toFixed(1);
    return Math.floor(num).toLocaleString();
  };

  return (
    <span ref={elementRef} className={`tabular-nums ${className}`}>
      {prefix}
      {formatNumber(displayValue)}
      {suffix}
    </span>
  );
}

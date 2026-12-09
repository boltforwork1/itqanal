import { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  target: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  padStart?: number;
  className?: string;
}

export default function AnimatedCounter({
  target,
  duration = 2000,
  prefix = '',
  suffix = '',
  padStart,
  className,
}: AnimatedCounterProps) {
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const startCounting = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      setStarted(true);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startCounting();
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px 100px 0px' }
    );

    observer.observe(el);

    // Strict fallback: never stay stuck at 0 on devices where the
    // IntersectionObserver callback is delayed or never fires.
    const fallbackTimeout = window.setTimeout(() => {
      if (!startedRef.current) {
        startCounting();
      }
    }, 1000);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimeout);
    };
  }, []);

  useEffect(() => {
    if (!started) return;

    let frame: number;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [started, target, duration]);

  const display = String(value).padStart(padStart ?? 0, '0');

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

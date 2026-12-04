import React, { useEffect, useRef, useState } from 'react';

interface CountUpNumberProps {
  value: number;
  decimals?: number;
  suffix?: string;
  reducedMotion?: boolean;
  className?: string;
}

export const CountUpNumber: React.FC<CountUpNumberProps> = ({
  value,
  decimals = 0,
  suffix = '',
  reducedMotion = false,
  className = '',
}) => {
  const [current, setCurrent] = useState(reducedMotion ? value : 0);
  const elRef = useRef<HTMLSpanElement | null>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (reducedMotion) {
      setCurrent(value);
      return;
    }
    const el = elRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          const start = performance.now();
          const duration = 1100;

          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setCurrent(value * eased);
            if (t < 1) {
              requestAnimationFrame(tick);
            } else {
              setCurrent(value);
            }
          };

          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, reducedMotion]);

  return (
    <span ref={elRef} className={className}>
      {current.toFixed(decimals)}
      {suffix}
    </span>
  );
};

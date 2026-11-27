import React, { useEffect, useState } from 'react';
import { useInView } from './Reveal';

const Counter: React.FC<{ value: number; suffix?: string; prefix?: string; decimals?: number; duration?: number; className?: string }> = ({
  value, suffix = '', prefix = '', decimals = 0, duration = 1800, className = '',
}) => {
  const { ref, inView } = useInView<HTMLSpanElement>(0.3);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration]);

  const formatted = display.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref} className={className}>
      {prefix}{formatted}{suffix}
    </span>
  );
};

export default Counter;

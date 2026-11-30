'use client';

import { useEffect, useRef, useState } from 'react';

export default function CountdownZero({ delay = 0 }) {
  const numberRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const number = numberRef.current;
    if (!number) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.5 });

    observer.observe(number);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let animationFrame;
    const timer = window.setTimeout(() => {
      const startedAt = performance.now();
      const duration = 800;
      setValue(100);

      const tick = (now) => {
        const progress = Math.min((now - startedAt) / duration, 1);
        setValue(Math.ceil(100 * (1 - progress)));
        if (progress < 1) animationFrame = window.requestAnimationFrame(tick);
      };

      animationFrame = window.requestAnimationFrame(tick);
    }, delay);

    return () => {
      window.clearTimeout(timer);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, [delay, isVisible]);

  return <span ref={numberRef} className="assortment-countdown" role="img" aria-label="0">{value}</span>;
}

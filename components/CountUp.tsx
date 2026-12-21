"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  value: string;
  className?: string;
}

const NUMBER_PATTERN = /^(\D*?)(\d+)(\D*)$/;
const DURATION_MS = 1600;

/**
 * Counts a statistic up from zero the first time it scrolls into view.
 * The server renders (and no-JS keeps) the final value, so the figure is
 * always readable; with JavaScript the animation starts once it is visible.
 */
export function CountUp({ value, className }: CountUpProps) {
  const match = NUMBER_PATTERN.exec(value);
  const target = match ? Number(match[2]) : null;
  const prefix = match ? match[1] : "";
  const suffix = match ? match[3] : "";
  const [current, setCurrent] = useState<number | null>(null);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (node === null || target === null) {
      return;
    }

    const reduce =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !document.documentElement.classList.contains("force-motion");

    if (typeof IntersectionObserver === "undefined" || reduce) {
      return;
    }

    let frame = 0;
    let started = false;

    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / DURATION_MS);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCurrent(target * eased);
        if (progress < 1) {
          frame = requestAnimationFrame(tick);
        } else {
          setCurrent(null);
        }
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !started) {
            started = true;
            observer.disconnect();
            run();
          }
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);

  const display =
    current === null || target === null
      ? value
      : `${prefix}${Math.round(current)}${suffix}`;

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

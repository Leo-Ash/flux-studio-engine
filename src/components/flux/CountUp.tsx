import { useEffect, useRef, useState } from "react";
import { useReveal } from "./interactions";

/**
 * Counts up to a target when scrolled into view, with a subtle Y-axis tilt as
 * it settles. Pure rAF + IntersectionObserver — no animation library.
 */
export function CountUp({
  to,
  prefix = "",
  suffix = "",
  decimals = 0,
  className,
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}) {
  const { ref, shown } = useReveal<HTMLSpanElement>({ threshold: 0.3 });
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!shown || started.current) return;
    started.current = true;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(to);
      return;
    }

    const duration = 1500;
    const start = performance.now();
    let raf = 0;
    const ease = (t: number) => 1 - Math.pow(1 - t, 3); // cubic-out

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setValue(to * ease(t));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [shown, to]);

  return (
    <span
      ref={ref}
      className={className}
      style={{
        display: "inline-block",
        transform: shown
          ? "perspective(600px) rotateY(0deg)"
          : "perspective(600px) rotateY(-24deg)",
        transition: "transform 1.1s cubic-bezier(0.16,1,0.3,1)",
      }}
    >
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}

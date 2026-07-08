import { useEffect, useRef, useState } from "react";
import { useInView, useMotionValue, useSpring, animate } from "motion/react";

/**
 * Counts up to a target when scrolled into view, with a subtle Y-axis tilt as
 * it settles. `prefix`/`suffix` frame the number (e.g. "$", "%", "wk").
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
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const [display, setDisplay] = useState(prefix + (0).toFixed(decimals) + suffix);
  const rot = useMotionValue(-24);
  const spring = useSpring(rot, { stiffness: 120, damping: 16 });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(prefix + v.toFixed(decimals) + suffix),
    });
    rot.set(0);
    return () => controls.stop();
  }, [inView, to, prefix, suffix, decimals, rot]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const unsub = spring.on("change", (v) => {
      el.style.transform = `perspective(600px) rotateY(${v}deg)`;
    });
    return unsub;
  }, [spring]);

  return (
    <span ref={ref} className={className} style={{ display: "inline-block" }}>
      {display}
    </span>
  );
}

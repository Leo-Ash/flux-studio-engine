import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Full-viewport scene whose content fades, lifts and sharpens as it reaches centre. */
export function CinemaScene({
  id,
  className,
  children,
  shapes = true,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
  shapes?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const center = rect.top + rect.height / 2;
      const distance = Math.abs(center - vh / 2) / (vh * 0.5 + rect.height * 0.5);
      const vis = Math.min(1, Math.max(0, 1 - Math.max(0, distance - 0.12) * 1.7));
      el.style.setProperty("--vis", vis.toFixed(3));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return (
    <section ref={ref} id={id} className={cn("cinema-scene", className)}>
      {shapes && <ArchShapes />}
      <div className="scene-content">{children}</div>
    </section>
  );
}

/** Drafted architectural fragments that slide in from both edges with the scene. */
function ArchShapes() {
  return (
    <div className="arch-shapes" aria-hidden="true">
      <svg viewBox="0 0 400 520" className="arch-shape arch-shape--left">
        <path d="M40 500V120L200 30L360 120V500" />
        <path d="M40 120H360M80 500V150M120 500V150M160 500V150M200 500V150M240 500V150M280 500V150M320 500V150" />
        <path d="M40 220H360M40 320H360M40 420H360" />
        <path className="accent" d="M10 500H390M20 490V510M380 490V510" />
        <circle cx="200" cy="85" r="22" />
        <path className="accent" d="M200 30V8M190 8H210" />
      </svg>
      <svg viewBox="0 0 400 520" className="arch-shape arch-shape--right">
        <path d="M60 480L200 400L340 480L200 520Z" />
        <path d="M60 480V180L200 100L340 180V480M200 100V400" />
        <path d="M60 180L200 260L340 180M200 260V520" />
        <path d="M60 280L200 360L340 280M60 380L200 460L340 380" />
        <path className="accent" d="M360 100V480M352 100H368M352 480H368" />
        <path className="accent" d="M40 60L200 10L360 60" strokeDasharray="4 6" />
      </svg>
    </div>
  );
}

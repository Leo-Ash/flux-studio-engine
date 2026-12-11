import { useEffect, useRef } from "react";

export interface Step {
  n: string;
  t: string;
  d: string;
}

/** Desktop: pinned horizontal sequence with a focus light. Mobile: vertical stack. */
export function ProcessTrack({ steps }: { steps: Step[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;
    if (window.matchMedia("(max-width: 767px), (prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = wrap.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -rect.top / Math.max(1, total)));
      const vw = window.innerWidth;
      const shift = p * (track.scrollWidth - vw + vw * 0.12);
      track.style.transform = `translate3d(${-shift}px,0,0)`;
      wrap.style.setProperty("--process-progress", p.toFixed(3));

      for (const card of cardRefs.current) {
        if (!card) continue;
        const cr = card.getBoundingClientRect();
        const rel = (cr.left + cr.width / 2 - vw / 2) / vw;
        const focus = Math.max(0, 1 - Math.abs(rel) * 2.2);
        const rotY = Math.max(-14, Math.min(14, -rel * 22));
        card.style.transform = `perspective(1400px) rotateY(${rotY}deg) scale(${(0.94 + focus * 0.06).toFixed(3)})`;
        card.style.opacity = String(Math.max(0.35, 0.35 + focus * 0.65));
        card.style.setProperty("--focus", focus.toFixed(3));
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <>
      <div ref={wrapRef} className="process-desktop relative hidden h-[260vh] md:block">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <div className="process-spotlight" aria-hidden="true" />
          <div ref={trackRef} className="relative flex gap-8 pl-[6vw] will-change-transform">
            {steps.map((s, i) => (
              <div
                key={s.n}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className="process-card relative flex h-[52vh] min-h-[360px] w-[70vw] shrink-0 flex-col justify-between rounded-md border border-border bg-card p-8 will-change-transform lg:w-[40vw]"
              >
                <div className="relative font-mono text-6xl leading-none text-flux">{s.n}</div>
                <div className="relative">
                  <h3 className="text-3xl text-foreground md:text-4xl">{s.t}</h3>
                  <p className="mt-4 max-w-md text-lg leading-relaxed text-muted-foreground">
                    {s.d}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="process-progress" aria-hidden="true">
            <span />
          </div>
        </div>
      </div>

      <div className="process-mobile grid gap-0 px-6 md:hidden">
        {steps.map((s) => (
          <div key={s.n} className="border-t border-border py-7">
            <div className="font-mono text-xs text-telemetry">{s.n}</div>
            <h3 className="mt-4 text-2xl text-foreground">{s.t}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{s.d}</p>
          </div>
        ))}
      </div>
    </>
  );
}

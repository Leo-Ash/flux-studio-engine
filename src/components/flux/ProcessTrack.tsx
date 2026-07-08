import { useEffect, useRef } from "react";

export interface Step {
  n: string;
  t: string;
  d: string;
}

/**
 * Desktop: a scroll-pinned horizontal track — cards slide across and rotate in
 * 3D as the section scrolls. Mobile: a clean vertical stack. Driven by a plain
 * rAF scroll loop + refs for rock-solid performance and SSR safety.
 */
export function ProcessTrack({ steps }: { steps: Step[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;
    if (window.matchMedia("(max-width: 767px)").matches) return;

    let raf = 0;
    const update = () => {
      const rect = wrap.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -rect.top / Math.max(1, total)));

      // Slide the whole track from a small head offset to reveal the last card.
      const shift = p * (track.scrollWidth - window.innerWidth + window.innerWidth * 0.12);
      track.style.transform = `translate3d(${-shift}px,0,0)`;

      // Per-card 3D lean based on horizontal position relative to viewport center.
      const vw = window.innerWidth;
      for (const card of cardRefs.current) {
        if (!card) continue;
        const cr = card.getBoundingClientRect();
        const center = cr.left + cr.width / 2;
        const rel = (center - vw / 2) / vw; // -0.5..0.5-ish
        const rotY = Math.max(-16, Math.min(16, -rel * 26));
        const op = Math.max(0.4, 1 - Math.abs(rel) * 0.9);
        card.style.transform = `perspective(1200px) rotateY(${rotY}deg)`;
        card.style.opacity = String(op);
      }
      raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <>
      {/* Desktop pinned track */}
      <div ref={wrapRef} className="relative hidden h-[340vh] md:block">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <div
            ref={trackRef}
            className="flex gap-8 pl-[6vw] will-change-transform"
            style={{ transition: "none" }}
          >
            {steps.map((s, i) => (
              <div
                key={s.n}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className="glass relative flex h-[62vh] w-[70vw] shrink-0 flex-col justify-between rounded-[2rem] p-10 will-change-transform lg:w-[40vw]"
              >
                <div className="text-8xl font-semibold leading-none text-flux-gradient opacity-90">
                  {s.n}
                </div>
                <div>
                  <h3 className="text-3xl text-foreground md:text-4xl">{s.t}</h3>
                  <p className="mt-4 max-w-md text-lg leading-relaxed text-muted-foreground">
                    {s.d}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile vertical stack */}
      <div className="grid gap-4 px-6 md:hidden">
        {steps.map((s) => (
          <div key={s.n} className="glass rounded-3xl p-7">
            <div className="text-sm font-semibold tracking-[0.2em] text-flux">{s.n}</div>
            <h3 className="mt-4 text-2xl text-foreground">{s.t}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{s.d}</p>
          </div>
        ))}
      </div>
    </>
  );
}

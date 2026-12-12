import { useEffect, useId, useRef } from "react";
import { signatureSilhouette } from "./signature-paths";
import { revealPhase, scrollProgress } from "./scroll-progress";

export function FluxSignature() {
  const ref = useRef<HTMLElement>(null);
  const maskId = useId().replace(/:/g, "");

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const progress = reduced.matches
        ? 1
        : scrollProgress(rect.top, rect.height, window.innerHeight);
      const phase = (start: number, end: number) => revealPhase(progress, start, end);
      const reveal = phase(0, 0.1);
      section.style.setProperty("--signature-reveal", String(reveal));
      section.style.setProperty("--signature-text-y", `${(1 - reveal) * 18}px`);
      section.style.setProperty("--signature-mark-y", `${(1 - reveal) * 28}px`);
      section.style.setProperty("--signature-scale", String(0.96 + reveal * 0.04));
      section.style.setProperty("--signature-line", String(phase(0.08, 0.25)));
      section.style.setProperty("--signature-outline", String(phase(0.22, 0.85)));
      section.style.setProperty("--signature-fl", String(phase(0.25, 0.52)));
      section.style.setProperty("--signature-u", String(phase(0.52, 0.68)));
      section.style.setProperty("--signature-x", String(phase(0.68, 0.88)));
      section.style.setProperty("--signature-finish", String(phase(0.88, 0.96)));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <section ref={ref} className="flux-signature" aria-label="Brought to you by Flux">
      <div className="flux-signature-stage">
        <p className="text-base text-muted-foreground">
          Brought to you by <span className="text-foreground">Flux</span>
        </p>
        <svg className="flux-signature-connector" viewBox="0 0 2 100" aria-hidden="true">
          <path d="M1 0 V100" pathLength="1" />
        </svg>
        <div className="flux-signature-mark">
          <svg viewBox="0 0 320 320" aria-hidden="true" className="flux-signature-drawing">
            <defs>
              <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="320" height="320">
                <g className="flux-signature-brush">
                  <path
                    className="signature-fl"
                    pathLength="1"
                    d="M137 57 H91 Q72 57 72 80 V110 H131 M72 110 V243 Q72 265 97 265 H186 Q213 265 213 235 Q213 203 187 203 H122"
                  />
                  <path
                    className="signature-u"
                    pathLength="1"
                    d="M168 49 L161 87 Q160 109 183 118"
                  />
                  <path
                    className="signature-x"
                    pathLength="1"
                    d="M250 49 L141 187 M194 116 Q239 116 236 146 L228 187"
                  />
                </g>
              </mask>
            </defs>
            <rect
              className="flux-signature-outline"
              x="10"
              y="10"
              width="300"
              height="300"
              rx="62"
              pathLength="1"
            />
            <path className="flux-signature-ink" d={signatureSilhouette} mask={`url(#${maskId})`} />
            <path className="flux-signature-ink flux-signature-complete" d={signatureSilhouette} />
          </svg>
        </div>
      </div>
    </section>
  );
}

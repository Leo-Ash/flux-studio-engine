import { useEffect, useId, useRef } from "react";
import darkMark from "@/assets/flux-cutout-dark.png.asset.json";
import lightMark from "@/assets/flux-cutout-light.png.asset.json";
import { signatureSilhouette } from "./signature-paths";

export function FluxSignature() {
  const ref = useRef<HTMLElement>(null);
  const maskId = useId().replace(/:/g, "");

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let currentProgress = reduced.matches ? 1 : 0;
    let targetProgress = currentProgress;

    const ease = (value: number) => value * value * (3 - 2 * value);
    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const scrollRange = Math.max(1, section.offsetHeight - window.innerHeight);
      targetProgress = reduced.matches ? 1 : Math.max(0, Math.min(1, -rect.top / scrollRange));
      const delta = targetProgress - currentProgress;
      if (!reduced.matches && Math.abs(delta) > 0.0001) {
        currentProgress += delta * 0.14;
        frame = requestAnimationFrame(update);
      } else {
        currentProgress = targetProgress;
      }

      const progress = currentProgress;
      const phase = (start: number, end: number) =>
        ease(Math.max(0, Math.min(1, (progress - start) / (end - start))));
      const reveal = phase(0.02, 0.16);
      section.style.setProperty("--signature-reveal", String(reveal));
      section.style.setProperty("--signature-text-y", `${(1 - reveal) * 18}px`);
      section.style.setProperty("--signature-mark-y", `${(1 - reveal) * 28}px`);
      section.style.setProperty("--signature-scale", String(0.96 + reveal * 0.04));
      section.style.setProperty("--signature-line", String(phase(0, 0.22)));
      section.style.setProperty("--signature-outline", String(phase(0.12, 0.5)));
      section.style.setProperty("--signature-fl", String(phase(0.3, 0.7)));
      section.style.setProperty("--signature-u", String(phase(0.55, 0.8)));
      section.style.setProperty("--signature-x", String(phase(0.7, 0.95)));
      section.style.setProperty("--signature-finish", String(phase(0.93, 1)));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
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
                    d="M135 60 H90 Q72 60 72 87 V240 Q72 265 98 265 H182 Q215 265 215 239 Q215 207 180 207 H123 M72 110 H128"
                  />
                  <path
                    className="signature-u"
                    pathLength="1"
                    d="M167 55 L162 91 Q164 119 198 126"
                  />
                  <path
                    className="signature-x"
                    pathLength="1"
                    d="M252 58 L145 180 M183 118 Q245 128 229 184"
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
          </svg>
          <img
            src={darkMark.url}
            alt="Flux Studios"
            width="320"
            height="320"
            className="flux-signature-finished block [.light_&]:hidden"
          />
          <img
            src={lightMark.url}
            alt="Flux Studios"
            width="320"
            height="320"
            className="flux-signature-finished hidden [.light_&]:block"
          />
        </div>
      </div>
    </section>
  );
}

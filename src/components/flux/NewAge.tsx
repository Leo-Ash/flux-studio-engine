import { useEffect, useRef, useState } from "react";
import MetallicPaint from "@/components/react-bits/MetallicPaint";
import { CinemaScene } from "./CinemaScene";
import { useFinePointer, usePrefersReducedMotion } from "./useHydrated";
import { useTheme } from "./useTheme";

export function NewAge() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const fine = useFinePointer();
  const reduce = usePrefersReducedMotion();
  const { theme } = useTheme();

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <CinemaScene className="flux-new-age">
      <div ref={wrapRef} className="new-age-wrap" data-revealed={revealed || reduce}>
        <div className="new-age-intro mx-auto w-full max-w-6xl px-6">
          <h2 className="new-age-heading text-foreground">
            <span className="block">Prepare your business for the</span>
            <span className="sr-only">new age</span>
            <span className="new-age-metallic" aria-hidden="true">
              {revealed || reduce ? (
                <MetallicPaint
                  key={theme}
                  text="new age"
                  fontFamily="Manrope, sans-serif"
                  fontWeight={700}
                  color="var(--foreground)"
                  density={3}
                  softness={0.55}
                  dispersion={0}
                  distortion={0.12}
                  edgeBend={0.5}
                  speed={reduce ? 0 : 0.45}
                  mouseTilt={fine && !reduce ? 0.6 : 0}
                  scale={0.93}
                  intro={!reduce}
                  dpr={1.5}
                />
              ) : (
                <span className="new-age-fallback">new age</span>
              )}
            </span>
          </h2>
          <p className="new-age-support max-w-lg text-base leading-relaxed text-muted-foreground">
            Get a custom website demo before you pay a dime. After your discovery call, explore your
            complete interactive website for free. Pay once, only if you like it.
          </p>
        </div>
      </div>
    </CinemaScene>
  );
}

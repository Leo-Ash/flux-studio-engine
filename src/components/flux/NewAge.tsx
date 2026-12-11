import { useEffect, useRef, useState } from "react";
import MetallicPaint from "@/components/react-bits/MetallicPaint";
import { useFinePointer, usePrefersReducedMotion } from "./useHydrated";

export function NewAge() {
  const sectionRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);
  const fine = useFinePointer();
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="flux-new-age border-t border-border"
      data-revealed={revealed || reduce}
    >
      <div className="new-age-intro mx-auto w-full max-w-6xl px-6">
        <h2 className="new-age-heading text-foreground">
          <span className="block">Prepare your business for the</span>
          <span className="sr-only">new age</span>
          <span className="new-age-metallic" aria-hidden="true">
            {revealed || reduce ? (
              <MetallicPaint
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
          A sharper presence. A stronger first impression. A website ready for the way your next
          customer discovers you.
        </p>
      </div>
    </section>
  );
}

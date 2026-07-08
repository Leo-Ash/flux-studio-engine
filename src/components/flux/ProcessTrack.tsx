import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

export interface Step {
  n: string;
  t: string;
  d: string;
}

/**
 * Desktop: a scroll-pinned horizontal track — cards translate in from the right
 * and rotate in 3D as the section scrolls. Mobile: a clean vertical stack (the
 * 3D track degrades to simple reveals for performance).
 */
export function ProcessTrack({ steps }: { steps: Step[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end end"],
  });

  // Slide the track across; leave head/tail padding so first/last card breathe.
  const x = useTransform(scrollYProgress, [0, 1], ["2%", "-72%"]);

  return (
    <>
      {/* Desktop pinned track */}
      <div ref={wrapRef} className="relative hidden h-[320vh] md:block">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <motion.div style={{ x }} className="flex gap-8 pl-6 lg:pl-[8vw]">
            {steps.map((s, i) => (
              <TrackCard key={s.n} step={s} progress={scrollYProgress} index={i} total={steps.length} />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Mobile vertical stack */}
      <div className="grid gap-4 md:hidden">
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

function TrackCard({
  step,
  progress,
  index,
  total,
}: {
  step: Step;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  index: number;
  total: number;
}) {
  const center = (index + 0.5) / total;
  const rotateY = useTransform(progress, [center - 0.4, center, center + 0.4], [16, 0, -16]);
  const opacity = useTransform(progress, [center - 0.45, center - 0.1, center + 0.35], [0.4, 1, 1]);

  return (
    <motion.div
      style={{ rotateY, opacity, transformPerspective: 1200 }}
      className="glass relative flex h-[62vh] w-[78vw] shrink-0 flex-col justify-between rounded-[2rem] p-10 lg:w-[42vw]"
    >
      <div className="text-8xl font-semibold leading-none text-flux-gradient opacity-90">
        {step.n}
      </div>
      <div>
        <h3 className="text-3xl text-foreground md:text-4xl">{step.t}</h3>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-muted-foreground">{step.d}</p>
      </div>
    </motion.div>
  );
}

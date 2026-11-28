import { useEffect, useRef, useState } from "react";
import OptionWheel from "@/components/react-bits/OptionWheel";
import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "./useHydrated";

const examples = [
  {
    name: "Hover response",
    title: "A button that answers back.",
    copy: "Small details. A lasting impression.",
  },
  {
    name: "Scroll reveal",
    title: "Content that arrives on cue.",
    copy: "A little rhythm makes a story worth following.",
  },
  {
    name: "Live comparison",
    title: "Choices made clear.",
    copy: "The right information, right when it matters.",
  },
] as const;

function ExamplePreview({ active }: { active: number }) {
  const [growth, setGrowth] = useState(false);
  const [requested, setRequested] = useState(false);
  if (active === 0)
    return (
      <div className="blueprint-example-card">
        <p className="text-lg text-blueprint-ink/70">Your next customer is one click away.</p>
        <Button className="blueprint-sample-button" onClick={() => setRequested(!requested)}>
          {requested ? "Let's make it happen" : "Request a concept"}
        </Button>
      </div>
    );
  if (active === 1)
    return (
      <div className="blueprint-example-card blueprint-reveal-sample" key="reveal">
        {["Discover", "Consider", "Decide"].map((word, index) => (
          <span key={word} style={{ animationDelay: `${index * 180}ms` }}>
            {word}
          </span>
        ))}
      </div>
    );
  return (
    <div className="blueprint-example-card">
      <div className="blueprint-toggle" role="group" aria-label="Sample website scope">
        <Button variant="ghost" aria-pressed={!growth} onClick={() => setGrowth(false)}>
          Launch
        </Button>
        <Button variant="ghost" aria-pressed={growth} onClick={() => setGrowth(true)}>
          Growth
        </Button>
      </div>
      <p className="text-4xl text-blueprint-ink">{growth ? "Multi-page" : "One page"}</p>
      <p className="text-sm text-blueprint-ink/70">
        {growth ? "Room for services, stories and search." : "Focused, fast and ready to convert."}
      </p>
    </div>
  );
}

export function Blueprint() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();
  const example = examples[active] ?? examples[0];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reduce) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (window.innerWidth < 768) return;
      const rect = section.getBoundingClientRect();
      const progress = Math.min(
        1,
        Math.max(0, -rect.top / Math.max(1, rect.height - window.innerHeight)),
      );
      const position = Math.min(2, progress * 3);
      const next = Math.min(2, Math.floor(position));
      setActive(next);
      section.style.setProperty("--draft-progress", progress.toFixed(3));
      section.style.setProperty("--scene-tilt", `${(position - next - 0.5) * 8}deg`);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [reduce]);

  return (
    <section ref={sectionRef} id="blueprint" className="blueprint-section blueprint-story relative">
      <div className="blueprint-sticky">
        <svg viewBox="0 0 1000 520" className="blueprint-background" aria-hidden="true">
          <g className="blueprint-sheet">
            <rect x="70" y="58" width="820" height="410" />
            <path
              d="M110 112H850M110 170H850M110 368H850M188 76V448M792 76V448"
              className="blueprint-construct"
            />
            <path d="M188 112H792V368H188Z" className="blueprint-draw" pathLength="1" />
            <path d="M188 404H792M188 396V412M792 396V412" className="blueprint-dimension" />
          </g>
          <g className="blueprint-protractor">
            <path d="M635 438A132 132 0 0 1 899 438ZM659 438A108 108 0 0 1 875 438" />
            {Array.from({ length: 19 }, (_, index) => {
              const angle = Math.PI - (Math.PI * index) / 18;
              const inner = index % 3 === 0 ? 103 : 113;
              return (
                <line
                  key={index}
                  x1={767 + Math.cos(angle) * inner}
                  y1={438 - Math.sin(angle) * inner}
                  x2={767 + Math.cos(angle) * 128}
                  y2={438 - Math.sin(angle) * 128}
                />
              );
            })}
          </g>
          <g className="blueprint-ruler">
            <rect x="80" y="440" width="390" height="38" rx="3" />
            {Array.from({ length: 27 }, (_, index) => (
              <line
                key={index}
                x1={96 + index * 14}
                y1="440"
                x2={96 + index * 14}
                y2={index % 5 === 0 ? 460 : 451}
              />
            ))}
          </g>
        </svg>
        <div className="blueprint-main relative mx-auto w-full max-w-6xl px-6 text-center">
          <h2 className="mx-auto max-w-3xl text-4xl leading-tight text-blueprint-ink md:text-5xl">
            Good design isn't magic.
            <br />
            It's a discipline.
          </h2>
          <div className="blueprint-selector">
            <div className="blueprint-wheel hidden md:block">
              <OptionWheel
                key={active}
                items={examples.map((item) => item.name)}
                defaultSelected={active}
                onChange={setActive}
                textColor="var(--blueprint-ink)"
                activeColor="var(--telemetry)"
                fontSize={1.4}
                spacing={1.65}
                tilt={0}
                blur={0.5}
                fade={0.4}
                smoothing={260}
                inset={0}
              />
            </div>
            <div
              className="blueprint-mobile-tabs md:hidden"
              role="tablist"
              aria-label="Interactive element examples"
            >
              {examples.map((item, index) => (
                <Button
                  key={item.name}
                  type="button"
                  variant="ghost"
                  role="tab"
                  aria-selected={active === index}
                  onClick={() => setActive(index)}
                  className="blueprint-mobile-tab"
                >
                  {item.name}
                </Button>
              ))}
            </div>
          </div>
          <div className="blueprint-scene" aria-label="Interactive element examples">
            <div className="blueprint-scene-surface" key={active}>
              <ExamplePreview active={active} />
            </div>
          </div>
          <div className="blueprint-caption" aria-live="polite">
            <h3 className="text-2xl text-blueprint-ink md:text-3xl">{example.title}</h3>
            <p className="mt-3 text-sm text-blueprint-ink/70">{example.copy}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

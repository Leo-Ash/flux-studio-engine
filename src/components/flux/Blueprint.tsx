import { useEffect, useRef, useState } from "react";
import OptionWheel from "@/components/react-bits/OptionWheel";
import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "./useHydrated";
import { scrollProgress } from "./scroll-progress";

const examples = [
  {
    name: "Hover response",
    title: "A small gesture. A clear response.",
    copy: "Buttons respond with depth and a precise change of pace. Every interaction feels deliberate.",
  },
  {
    name: "Scroll reveal",
    title: "A story that unfolds naturally.",
    copy: "Thoughtful entrances guide attention from the first impression to the next decision.",
  },
  {
    name: "Live comparison",
    title: "Make the choice feel effortless.",
    copy: "Interactive comparisons help customers find their fit without losing their place.",
  },
  {
    name: "Layered motion",
    title: "Depth, without distraction.",
    copy: "Layers move at different speeds, giving your products dimension while keeping the message in focus.",
  },
  {
    name: "Adaptive layouts",
    title: "Considered at every size.",
    copy: "The same care, from a wide desktop to the screen in your customer's hand.",
  },
] as const;
const wheelItems = examples.map((item) => item.name);

function ExamplePreview({ active }: { active: number }) {
  const [growth, setGrowth] = useState(false);
  const [requested, setRequested] = useState(false);
  const [compact, setCompact] = useState(false);
  if (active === 0)
    return (
      <div className="blueprint-example-card">
        <p className="text-xl text-blueprint-ink">A better first impression.</p>
        <Button className="blueprint-sample-button" onClick={() => setRequested(!requested)}>
          {requested ? "Let's make it happen" : "Request a concept"}
        </Button>
        <span className="text-sm text-blueprint-ink/70">Designed around your business.</span>
      </div>
    );
  if (active === 1)
    return (
      <div className="blueprint-example-card blueprint-reveal-sample">
        {["Discover", "Consider", "Decide"].map((word, index) => (
          <span key={word} style={{ animationDelay: `${index * 180}ms` }}>
            {word}
          </span>
        ))}
      </div>
    );
  if (active === 2)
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
          {growth
            ? "Room for services, stories and search."
            : "Focused, fast and ready to convert."}
        </p>
      </div>
    );
  if (active === 3)
    return (
      <div className="blueprint-example-card blueprint-layer-sample">
        <div className="blueprint-layer-grid" aria-hidden="true" />
        <div className="blueprint-layer-outline" aria-hidden="true" />
        <div className="blueprint-layer-type">
          <span>Made to</span>
          <strong>stand apart.</strong>
        </div>
      </div>
    );
  return (
    <div className="blueprint-example-card">
      <div className="blueprint-toggle" role="group" aria-label="Sample screen size">
        <Button variant="ghost" aria-pressed={!compact} onClick={() => setCompact(false)}>
          Desktop
        </Button>
        <Button variant="ghost" aria-pressed={compact} onClick={() => setCompact(true)}>
          Mobile
        </Button>
      </div>
      <div
        className="blueprint-adaptive"
        data-compact={compact}
        aria-label={compact ? "Mobile layout preview" : "Desktop layout preview"}
      >
        <div className="blueprint-adaptive-heading">Your story.</div>
        <div className="blueprint-adaptive-grid">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}

export function Blueprint() {
  const [active, setActive] = useState(0);
  const [position, setPosition] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const lastScrollIndex = useRef(-1);
  const reduce = usePrefersReducedMotion();
  const example = examples[active] ?? examples[0];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reduce) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (window.innerWidth < 1024 || window.innerHeight < 760) {
        section.querySelectorAll<HTMLElement>(".blueprint-scene-layer").forEach((layer) => {
          layer.style.removeProperty("--layer-opacity");
          layer.style.removeProperty("--layer-y");
        });
        return;
      }
      const rect = section.getBoundingClientRect();
      const progress = scrollProgress(rect.top, rect.height, window.innerHeight);
      const position = Math.min(examples.length - 1, progress * (examples.length - 1));
      setPosition(position);
      const next = Math.round(position);
      if (next !== lastScrollIndex.current) {
        lastScrollIndex.current = next;
        setActive(next);
      }
      section.style.setProperty("--draft-progress", progress.toFixed(3));
      section.style.setProperty("--scene-tilt", `${Math.sin(position * Math.PI) * 1.5}deg`);
      section.querySelectorAll<HTMLElement>(".blueprint-scene-layer").forEach((layer, index) => {
        const distance = index - position;
        layer.style.setProperty("--layer-opacity", String(Math.max(0, 1 - Math.abs(distance))));
        layer.style.setProperty("--layer-y", `${distance * 28}px`);
      });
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
      section.querySelectorAll<HTMLElement>(".blueprint-scene-layer").forEach((layer) => {
        layer.style.removeProperty("--layer-opacity");
        layer.style.removeProperty("--layer-y");
      });
    };
  }, [reduce]);

  const selectExample = (index: number) => {
    const section = sectionRef.current;
    if (section && !reduce && window.innerWidth >= 1024 && window.innerHeight >= 760) {
      const top = window.scrollY + section.getBoundingClientRect().top;
      window.scrollTo({
        top: top + (index / (examples.length - 1)) * (section.offsetHeight - window.innerHeight),
        behavior: "smooth",
      });
    } else {
      setActive(index);
      setPosition(index);
    }
  };

  return (
    <section ref={sectionRef} id="blueprint" className="blueprint-section blueprint-story relative">
      <div className="blueprint-sticky">
        <div className="blueprint-main mx-auto w-full max-w-6xl px-6">
          <h2 className="max-w-3xl text-4xl leading-tight text-blueprint-ink md:text-5xl">
            Good design isn't magic.
            <br />
            It's a discipline.
          </h2>
          <div className="blueprint-layout">
            <div className="blueprint-selector">
              <div className="blueprint-wheel">
                <OptionWheel
                  items={wheelItems}
                  selected={active}
                  position={position}
                  defaultSelected={0}
                  onChange={selectExample}
                  textColor="var(--blueprint-ink)"
                  activeColor="var(--telemetry)"
                  fontSize={1.55}
                  spacing={2.1}
                  tilt={8}
                  curve={0.65}
                  blur={0.4}
                  fade={0.23}
                  smoothing={220}
                  inset={32}
                />
              </div>
              <div
                className="blueprint-mobile-tabs"
                role="tablist"
                aria-label="Interactive element examples"
              >
                {examples.map((item, index) => (
                  <Button
                    key={item.name}
                    variant="ghost"
                    role="tab"
                    aria-selected={active === index}
                    onClick={() => selectExample(index)}
                    className="blueprint-mobile-tab"
                  >
                    {item.name}
                  </Button>
                ))}
              </div>
            </div>
            <div className="blueprint-detail">
              <div className="blueprint-scene" aria-label="Website design demonstration">
                <svg
                  viewBox="0 0 760 440"
                  preserveAspectRatio="none"
                  className="blueprint-background"
                  aria-hidden="true"
                >
                  <g className="blueprint-sheet">
                    <rect x="20" y="20" width="720" height="400" />
                    <path
                      d="M48 10V430M712 10V430M10 48H750M10 392H750"
                      className="blueprint-construct"
                    />
                    <path d="M48 48H712V392H48Z" className="blueprint-draw" pathLength="1" />
                    <path d="M80 410H680M80 402V418M680 402V418" className="blueprint-dimension" />
                  </g>
                </svg>
                <div className="blueprint-scene-surface">
                  {examples.map((item, index) => (
                    <div
                      key={item.name}
                      className="blueprint-scene-layer"
                      data-active={active === index}
                      aria-hidden={active !== index}
                      inert={active !== index}
                    >
                      <ExamplePreview active={index} />
                    </div>
                  ))}
                </div>
              </div>
              <div className="blueprint-caption" aria-live="polite">
                <h3 className="text-2xl text-blueprint-ink">{example.title}</h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-blueprint-ink/70">
                  {example.copy}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import OptionWheel from "@/components/react-bits/OptionWheel";
import { Reveal } from "./ui";
import { usePrefersReducedMotion } from "./useHydrated";

const examples = [
  {
    name: "Hover response",
    title: "A button that answers back.",
    copy: "Hover over the sample control. It lifts, sharpens and invites a click without shouting for attention.",
  },
  {
    name: "Scroll reveal",
    title: "Content that arrives on cue.",
    copy: "Sections settle into place as visitors read, so the story feels paced instead of dumped onto the page.",
  },
  {
    name: "Live comparison",
    title: "Choices made clear.",
    copy: "Toggle the sample plan. Information shifts instantly, helping customers compare without hunting.",
  },
] as const;

function ExamplePreview({ active }: { active: number }) {
  const [annual, setAnnual] = useState(false);
  if (active === 0) {
    return (
      <div className="blueprint-example-card">
        <span className="text-sm text-blueprint-ink/70">Your next customer is one click away.</span>
        <button type="button" className="blueprint-sample-button">Request a concept</button>
      </div>
    );
  }
  if (active === 1) {
    return (
      <div className="blueprint-example-card blueprint-reveal-sample" key="reveal">
        {["Discover", "Consider", "Decide"].map((word, index) => (
          <span key={word} style={{ animationDelay: `${index * 140}ms` }}>{word}</span>
        ))}
      </div>
    );
  }
  return (
    <div className="blueprint-example-card">
      <button type="button" aria-pressed={annual} onClick={() => setAnnual((value) => !value)} className="blueprint-toggle">
        <span data-active={!annual}>Launch</span><span data-active={annual}>Growth</span>
      </button>
      <p className="mt-5 text-3xl text-blueprint-ink">{annual ? "Multi-page" : "One page"}</p>
      <p className="mt-2 text-sm text-blueprint-ink/70">{annual ? "Room for services, stories and search." : "Focused, fast and ready to convert."}</p>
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
      const rect = section.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
      section.style.setProperty("--draft-progress", progress.toFixed(3));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); };
  }, [reduce]);

  return (
    <section ref={sectionRef} id="blueprint" className="blueprint-section relative overflow-hidden px-6 py-24 md:py-32">
      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="max-w-xl text-4xl leading-tight text-blueprint-ink md:text-6xl">Good design isn't magic. It's a discipline.</h2>
            <p className="max-w-sm text-base leading-relaxed text-blueprint-ink/75">Every interaction is measured, drawn and tested before it reaches your customers.</p>
          </div>
        </Reveal>

        <div className="blueprint-desk mt-14" aria-hidden="true">
          <svg viewBox="0 0 1000 520" className="h-full w-full">
            <g className="blueprint-sheet">
              <rect x="70" y="58" width="820" height="410" />
              <path d="M110 112H850M110 170H850M110 368H850M188 76V448M792 76V448" className="blueprint-construct" />
              <path d="M188 112H792V368H188Z" className="blueprint-draw" pathLength="1" />
              <path d="M226 160H540M226 196H492M226 232H460M226 292H365V326H226Z" className="blueprint-draw blueprint-draw-late" pathLength="1" />
              <path d="M590 160H748V318H590ZM610 292C640 210 690 196 732 176" className="blueprint-accent" pathLength="1" />
              <path d="M188 404H792M188 396V412M792 396V412" className="blueprint-dimension" />
            </g>
            <g className="blueprint-protractor">
              <path d="M635 438A132 132 0 0 1 899 438Z" />
              <path d="M659 438A108 108 0 0 1 875 438" />
              {Array.from({ length: 19 }, (_, index) => {
                const angle = Math.PI - (Math.PI * index) / 18;
                const inner = index % 3 === 0 ? 103 : 113;
                return <line key={index} x1={767 + Math.cos(angle) * inner} y1={438 - Math.sin(angle) * inner} x2={767 + Math.cos(angle) * 128} y2={438 - Math.sin(angle) * 128} />;
              })}
              <circle cx="767" cy="438" r="5" />
            </g>
            <g className="blueprint-ruler">
              <rect x="80" y="440" width="390" height="38" rx="3" />
              {Array.from({ length: 27 }, (_, index) => <line key={index} x1={96 + index * 14} y1="440" x2={96 + index * 14} y2={index % 5 === 0 ? 460 : 451} />)}
            </g>
            <g className="blueprint-pencil">
              <path className="pencil-body" d="M626 25L705 104L374 435L295 356Z" />
              <path className="pencil-side" d="M705 104L732 131L401 462L374 435Z" />
              <path className="pencil-ferrule" d="M626 25L657 -6L763 100L732 131Z" />
              <path className="pencil-wood" d="M295 356L374 435L401 462L271 492Z" />
              <path className="pencil-lead" d="M271 492L304 458L313 488Z" />
            </g>
            <g className="blueprint-eraser">
              <path className="eraser-top" d="M128 42H263L291 70H156Z" />
              <path className="eraser-front" d="M156 70H291V106H156Z" />
              <path className="eraser-side" d="M128 42L156 70V106L128 78Z" />
            </g>
          </svg>
        </div>

        <div className="mt-16 grid gap-10 border-t border-blueprint-line pt-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h3 className="text-2xl text-blueprint-ink">Interactive element examples</h3>
            <div className="blueprint-wheel mt-6 hidden md:block">
              <OptionWheel items={examples.map((item) => item.name)} defaultSelected={active} onChange={setActive} textColor="var(--blueprint-ink)" activeColor="var(--telemetry)" fontSize={1.65} spacing={1.75} tilt={11} blur={1.2} fade={0.35} smoothing={260} inset={8} />
            </div>
            <div className="mt-6 grid gap-2 md:hidden" role="tablist" aria-label="Interactive element examples">
              {examples.map((item, index) => (
                <button key={item.name} type="button" role="tab" aria-selected={active === index} onClick={() => setActive(index)} className="blueprint-mobile-tab">{item.name}</button>
              ))}
            </div>
          </div>
          <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:items-center">
            <div>
              <h4 className="text-3xl leading-tight text-blueprint-ink">{example.title}</h4>
              <p className="mt-4 text-base leading-relaxed text-blueprint-ink/75">{example.copy}</p>
            </div>
            <ExamplePreview active={active} />
          </div>
        </div>
      </div>
    </section>
  );
}

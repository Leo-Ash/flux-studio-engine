import TechText from "@/components/react-bits/TechText";
import Strands from "@/components/react-bits/Strands";
import { MagneticLink } from "./ui";
import { useFinePointer, usePrefersReducedMotion } from "./useHydrated";

export function FluxHero() {
  const fine = useFinePointer();
  const reduce = usePrefersReducedMotion();

  return (
    <section className="flux-hero relative isolate overflow-hidden bg-background px-6">
      <div className="flux-hero-strands absolute inset-0" aria-hidden="true">
        <Strands
          glass={false}
          speed={reduce ? 0 : 0.2}
          energy={0.3}
          waviness={0.5}
          glow={0.05}
          interactive={fine && !reduce}
          clickPulse={fine && !reduce}
          intro={!reduce}
          maxDevicePixelRatio={1.25}
        />
      </div>
      <div className="relative mx-auto flex w-full max-w-6xl flex-col">
        <h1 className="flux-hero-wordmark text-foreground">
          <span className="sr-only">Flux Studios</span>
          <span className="block h-full font-sans" aria-hidden="true">
            <TechText
              text="FluX"
              fontWeight={600}
              fontSize={210}
              letterSpacing={0}
              align="left"
              accentColor="var(--foreground)"
              reveal={reduce ? "off" : "letter"}
              dashLength={4}
              dashGap={2}
              specks={0}
              intro="none"
              clickKick={fine && !reduce}
              draggable={false}
              sweep={fine && !reduce}
              guides={false}
              labels={false}
            />
          </span>
        </h1>
        <div className="flux-hero-copy max-w-xl">
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
            Get a custom website demo free before you pay a dime. Pay once, only if you like it, and
            we'll take care of your site for a lifetime, helping your business appear in Google
            search results and AI recommendations.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-6">
            <MagneticLink to="/start" search={{ package: "premium" }}>
              See your concept
            </MagneticLink>
            <a
              href="#process"
              className="py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              How it works
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

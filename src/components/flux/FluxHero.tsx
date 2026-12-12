import TechText from "@/components/react-bits/TechText";
import Strands from "@/components/react-bits/Strands";
import { CinemaScene } from "./CinemaScene";
import { useFinePointer, usePrefersReducedMotion } from "./useHydrated";
import { useTheme } from "./useTheme";

export function FluxHero() {
  const fine = useFinePointer();
  const reduce = usePrefersReducedMotion();
  const { theme } = useTheme();

  return (
    <CinemaScene id="hero" className="flux-hero isolate bg-transparent px-6" shapes={false}>
      <div className="flux-hero-strands absolute inset-0" aria-hidden="true">
        <Strands
          key={theme}
          glass={false}
          speed={reduce ? 0 : 0.2}
          energy={0.35}
          waviness={0.5}
          glow={0.12}
          interactive={fine && !reduce}
          clickPulse={fine && !reduce}
          intro={!reduce}
          maxDevicePixelRatio={1.25}
        />
      </div>
      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center text-center">
        <h1 className="flux-hero-wordmark text-foreground">
          <span className="sr-only">Flux Studios</span>
          <span className="block h-full font-display" aria-hidden="true">
            <TechText
              key={theme}
              text="FluX"
              fontFamily="Fraunces, Georgia, serif"
              fontWeight={500}
              fontSize={250}
              letterSpacing={0}
              align="center"
              accentColor="var(--foreground)"
              reveal={reduce ? "off" : "letter"}
              dashLength={4}
              dashGap={2}
              specks={0}
              intro="none"
              clickKick={fine && !reduce}
              draggable={false}
              selection={false}
              sweep={fine && !reduce}
              guides={false}
              labels={false}
            />
          </span>
        </h1>
      </div>
    </CinemaScene>
  );
}

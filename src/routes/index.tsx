import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { LiquidBackground } from "@/components/flux/LiquidBackground";
import { FluxNav } from "@/components/flux/FluxNav";
import { Reveal, MagneticLink } from "@/components/flux/ui";
import { PricingCard, type Tier } from "@/components/flux/PricingCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Flux Studios — High-Performance Websites for Real Businesses" },
      {
        name: "description",
        content:
          "Flux Studios designs and builds premium, high-performance websites. Request a complimentary custom homepage concept — no payment until you approve the direction.",
      },
      { property: "og:title", content: "Flux Studios — Premium Web Design Studio" },
      {
        property: "og:description",
        content:
          "A world-class studio experience. Get a complimentary custom homepage concept for your business.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const tiers: Tier[] = [
  {
    id: "standard",
    name: "Standard",
    tagline: "A sharp, credible presence that converts.",
    price: "Essential",
    priceNote: "single-page site",
    features: [
      "Custom homepage concept, free to start",
      "Conversion-focused single page",
      "Mobile-perfect, fast by default",
      "Contact & inquiry capture",
      "Launch in ~1–2 weeks",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "A complete, editorial multi-page experience.",
    price: "Signature",
    priceNote: "multi-page build",
    features: [
      "Everything in Standard",
      "Full multi-page architecture",
      "Motion & interaction design system",
      "SEO foundation + analytics",
      "Copywriting guidance & CMS options",
      "Priority delivery",
    ],
    featured: true,
  },
  {
    id: "custom",
    name: "Custom",
    tagline: "Bespoke product & platform engineering.",
    price: "Bespoke",
    priceNote: "scoped to you",
    features: [
      "Everything in Premium",
      "Web apps, dashboards, integrations",
      "Database, auth & automation",
      "Dedicated design + engineering",
      "Ongoing partnership",
    ],
  },
];

const processSteps = [
  {
    n: "01",
    t: "Tell us your business",
    d: "A guided intake — no forms that feel like paperwork. We learn your goals, your customers, and what makes you different.",
  },
  {
    n: "02",
    t: "We design a direction",
    d: "You receive a complimentary custom homepage concept. Not a template. A real, handcrafted direction for your brand.",
  },
  {
    n: "03",
    t: "Approve, then build",
    d: "Love it? We proceed to a full build. Payment only begins after you agree. If it isn't right, there's no obligation.",
  },
  {
    n: "04",
    t: "Launch & grow",
    d: "We ship a fast, refined site and stay close — measuring, refining, and helping the work perform.",
  },
];

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-clip [background:var(--gradient-ink)]">
      <FluxNav />

      {/* HERO */}
      <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-28">
        <LiquidBackground />
        <div className="pointer-events-none absolute inset-0 [background:radial-gradient(120%_80%_at_50%_-10%,transparent,var(--background)_75%)]" />

        <div className="relative mx-auto w-full max-w-6xl">
          <Reveal>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-4 py-2 text-xs tracking-wide text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5 text-flux" />
              Complimentary homepage concept — no payment to begin
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="max-w-4xl text-5xl leading-[0.98] text-foreground sm:text-6xl md:text-7xl lg:text-[5.5rem]">
              Websites that make real
              <br />
              businesses feel{" "}
              <span className="text-flux-gradient italic">inevitable</span>.
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Flux Studios is a design & engineering studio for businesses without a
              website — or stuck with one that underperforms. We craft high-performance
              sites that earn trust and convert.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-11 flex flex-wrap items-center gap-4">
              <MagneticLink to="/start" search={{ package: "premium" }}>
                Get your free concept <ArrowUpRight className="h-4 w-4" />
              </MagneticLink>
              <a
                href="#pricing"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Explore engagements →
              </a>
            </div>
          </Reveal>

          <Reveal delay={340}>
            <div className="mt-20 grid max-w-2xl grid-cols-3 gap-8 border-t border-border pt-8">
              {[
                ["100%", "Custom, never templated"],
                ["0$", "To start your concept"],
                ["1–2 wk", "Typical first direction"],
              ].map(([k, v]) => (
                <div key={v}>
                  <div className="text-3xl font-semibold text-flux-gradient">{k}</div>
                  <div className="mt-1 text-xs leading-snug text-muted-foreground">{v}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ETHOS */}
      <section id="ethos" className="relative px-6 py-32">
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.3em] text-flux">The ethos</p>
            <h2 className="mt-6 text-4xl leading-tight text-foreground md:text-5xl">
              Every pixel earns its place.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <div className="space-y-8 text-lg leading-relaxed text-muted-foreground">
              <p>
                We don't ship generic. No predictable layouts, no stock aesthetic, no
                noise. Each site is designed as if it carried a six-figure creative
                budget — because your business deserves to look inevitable.
              </p>
              <p className="text-foreground">
                The model is simple: we design a real homepage concept for you, free.
                You only pay once you've seen the direction and chosen to proceed.
              </p>
              <div className="grid gap-6 pt-4 sm:grid-cols-3">
                {[
                  ["Trust", "Clarity over cleverness."],
                  ["Speed", "Fast to load, fast to launch."],
                  ["Value", "Design that pays for itself."],
                ].map(([t, d]) => (
                  <div key={t} className="rounded-2xl border border-border bg-card/30 p-5">
                    <div className="text-sm font-semibold text-foreground">{t}</div>
                    <div className="mt-1.5 text-sm text-muted-foreground">{d}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="relative px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.3em] text-flux">How it works</p>
            <h2 className="mt-6 max-w-2xl text-4xl leading-tight text-foreground md:text-5xl">
              A studio pipeline, made effortless.
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2">
            {processSteps.map((s, i) => (
              <Reveal key={s.n} delay={i * 90}>
                <div className="group h-full bg-card/40 p-10 transition-colors duration-500 hover:bg-card/70">
                  <div className="text-sm font-semibold tracking-[0.2em] text-flux">{s.n}</div>
                  <h3 className="mt-5 text-2xl text-foreground">{s.t}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="relative px-6 py-32">
        <LiquidBackground className="opacity-60" />
        <div className="relative mx-auto max-w-6xl">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm uppercase tracking-[0.3em] text-flux">Engagements</p>
              <h2 className="mt-6 text-4xl leading-tight text-foreground md:text-5xl">
                Choose a starting point.
              </h2>
              <p className="mt-5 text-muted-foreground">
                Every path begins with a complimentary homepage concept. Pick the scope
                that fits — you can refine it with us on the call.
              </p>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {tiers.map((tier, i) => (
              <Reveal key={tier.id} delay={i * 110} className="h-full">
                <PricingCard tier={tier} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative px-6 pb-32">
        <Reveal>
          <div className="glass relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] px-8 py-20 text-center">
            <LiquidBackground className="opacity-70" />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl text-4xl leading-tight text-foreground md:text-5xl">
                See your business, reimagined.
              </h2>
              <p className="mx-auto mt-5 max-w-lg text-muted-foreground">
                Request your complimentary custom homepage concept today. No payment, no
                obligation — just a direction worth building.
              </p>
              <div className="mt-10 flex justify-center">
                <MagneticLink to="/start" search={{ package: "premium" }}>
                  Start your free concept <ArrowUpRight className="h-4 w-4" />
                </MagneticLink>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border px-6 py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-full [background:var(--gradient-flux)]">
              <span className="h-1.5 w-1.5 rounded-full bg-background" />
            </span>
            <span className="text-sm font-semibold tracking-[0.2em]">FLUX STUDIOS</span>
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Flux Studios. Designed to be inevitable.
          </p>
        </div>
      </footer>
    </div>
  );
}

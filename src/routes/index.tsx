import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Sparkles, ShieldCheck } from "lucide-react";
import { LiquidBackground } from "@/components/flux/LiquidBackground";
import { HeroArtifact } from "@/components/flux/HeroArtifact";
import { FluxCursor } from "@/components/flux/FluxCursor";
import { FluxNav } from "@/components/flux/FluxNav";
import { Reveal, MagneticLink, WordReveal, GradientDivider } from "@/components/flux/ui";
import { CountUp } from "@/components/flux/CountUp";
import { ProcessTrack, type Step } from "@/components/flux/ProcessTrack";
import { PricingCard, type Tier } from "@/components/flux/PricingCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Flux Studios — See Your Website Before You Spend a Dollar" },
      {
        name: "description",
        content:
          "Flux Studios designs and builds premium, high-performance websites. Every project starts with a free discovery call and a personalized homepage concept — you only pay once you love the direction.",
      },
      { property: "og:title", content: "Flux Studios — Premium Web Design Studio" },
      {
        property: "og:description",
        content:
          "See your future website before you spend a dollar. A free concept, no deposit, no obligation.",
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
      "Free custom homepage concept",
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

const steps: Step[] = [
  {
    n: "01",
    t: "Choose a package",
    d: "Standard, Premium, or Custom. We help you find the right fit for your business — never the biggest invoice.",
  },
  {
    n: "02",
    t: "Tell us about your business",
    d: "A thoughtful questionnaire that feels like the start of a design conversation, not paperwork.",
  },
  {
    n: "03",
    t: "Book a free discovery call",
    d: "We learn your goals, your customers, and what's holding your current site back. No pressure, no pitch.",
  },
  {
    n: "04",
    t: "Receive a personalized demo",
    d: "An original concept designed around your brand and industry — not a template with your logo dropped in.",
  },
  {
    n: "05",
    t: "Review at your own pace",
    d: "Explore it, share it with your team, ask for revisions. There's no deadline and no obligation to continue.",
  },
  {
    n: "06",
    t: "Approve and launch",
    d: "Only when you love it do we refine, optimize, connect your domain, and ship. Payment begins here — not before.",
  },
];

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-clip [background:var(--gradient-ink)]">
      <FluxCursor />
      <div className="flux-grain" aria-hidden="true" />
      <FluxNav />

      {/* HERO — asymmetric, artifact behind the type */}
      <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-28">
        <LiquidBackground />
        <HeroArtifact className="opacity-90" />
        <div className="pointer-events-none absolute inset-0 [background:radial-gradient(120%_80%_at_70%_-10%,transparent,var(--background)_78%)]" />

        <div className="relative mx-auto w-full max-w-6xl">
          <div className="grid items-end gap-12 lg:grid-cols-[1.35fr_0.65fr]">
            <div>
              <Reveal>
                <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-4 py-2 text-xs tracking-wide text-muted-foreground backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5 text-flux" />
                  Free concept. No deposit. No obligation.
                </div>
              </Reveal>

              <WordReveal
                el="h1"
                text="No business should gamble on a website."
                className="max-w-4xl text-5xl leading-[0.96] text-foreground sm:text-6xl md:text-7xl lg:text-[5rem]"
              />

              <Reveal delay={180}>
                <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
                  Most agencies ask for a deposit before you've seen a thing. We do the
                  opposite. See your future website first — a real, custom concept — and
                  pay only when you decide it's worth building.
                </p>
              </Reveal>

              <Reveal delay={260}>
                <div className="mt-11 flex flex-wrap items-center gap-4">
                  <MagneticLink to="/start" search={{ package: "premium" }}>
                    See your concept <ArrowUpRight className="h-4 w-4" />
                  </MagneticLink>
                  <a
                    href="#trust"
                    className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    How it works →
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Off-center stat column */}
            <Reveal delay={340} className="lg:pb-4">
              <div className="grid grid-cols-3 gap-6 border-t border-border pt-8 lg:grid-cols-1 lg:gap-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                {[
                  {
                    k: <CountUp to={100} suffix="%" className="text-flux-gradient" />,
                    v: "Custom, never templated",
                  },
                  {
                    k: <CountUp to={0} prefix="$" className="text-flux-gradient" />,
                    v: "To see your concept",
                  },
                  {
                    k: (
                      <span className="inline-flex items-baseline">
                        <CountUp to={1} className="text-flux-gradient" />
                        <span className="text-flux-gradient">–</span>
                        <CountUp to={2} className="text-flux-gradient" />
                        <span className="text-flux-gradient">wk</span>
                      </span>
                    ),
                    v: "To first direction",
                  },
                ].map((s, i) => (
                  <div key={i}>
                    <div className="text-3xl font-semibold md:text-4xl">{s.k}</div>
                    <div className="mt-1 text-xs leading-snug text-muted-foreground">
                      {s.v}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ETHOS — asymmetric */}
      <section id="ethos" className="relative px-6 py-32">
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.3em] text-flux">The belief</p>
            <h2 className="mt-6 text-4xl leading-tight text-foreground md:text-5xl">
              Trust should be earned first.
            </h2>
            <GradientDivider className="mt-8 max-w-[60%]" />
          </Reveal>
          <Reveal delay={120}>
            <div className="space-y-8 text-lg leading-relaxed text-muted-foreground">
              <p>
                We don't ask you to trust screenshots, portfolios, or promises. Every
                project begins with a free discovery process — a short call, then a
                website designed specifically for your business, at no cost.
              </p>
              <p className="text-foreground">
                You're not paying us to see an idea. You pay only when you decide you
                want that website built, polished, and working for you.
              </p>
              <div className="grid gap-6 pt-4 sm:grid-cols-3">
                {[
                  ["Trust", "Our work earns your confidence — not a deposit."],
                  ["Speed", "Fast to load, fast to launch."],
                  ["Value", "Design that pays for itself."],
                ].map(([t, d]) => (
                  <div key={t} className="glass rounded-2xl p-5">
                    <div className="text-sm font-semibold text-foreground">{t}</div>
                    <div className="mt-1.5 text-sm text-muted-foreground">{d}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROCESS — scroll-pinned 3D track */}
      <section id="process" className="relative">
        <div className="mx-auto max-w-6xl px-6 pt-24">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.3em] text-flux">How it works</p>
            <h2 className="mt-6 max-w-2xl text-4xl leading-tight text-foreground md:text-5xl">
              A studio pipeline, made reassuring.
            </h2>
          </Reveal>
        </div>
        <div className="mt-10">
          <ProcessTrack steps={steps} />
        </div>
      </section>

      {/* TRUST STATEMENT — full-bleed, breaks the rhythm */}
      <section id="trust" className="relative overflow-hidden px-6 py-36">
        <LiquidBackground className="opacity-50" />
        <div className="relative mx-auto max-w-4xl text-center">
          <Reveal>
            <ShieldCheck className="mx-auto h-9 w-9 text-flux" />
          </Reveal>
          <WordReveal
            el="h2"
            text="See your future website before you spend a dollar."
            className="mx-auto mt-8 max-w-3xl text-4xl leading-[1.05] text-foreground md:text-6xl"
          />
          <Reveal delay={200}>
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Exceptional work should earn your confidence, not your deposit. Every
              project begins with a free consultation and a personalized website
              demonstration. If you don't love the direction, you pay nothing. If you
              do, we'll refine every detail, launch it professionally, and help your
              business make the best possible first impression online.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-10 flex justify-center">
              <MagneticLink to="/start" search={{ package: "premium" }}>
                Start free <ArrowUpRight className="h-4 w-4" />
              </MagneticLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="relative px-6 py-32">
        <LiquidBackground className="opacity-60" />
        <div className="relative mx-auto max-w-6xl">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.3em] text-flux">Engagements</p>
              <h2 className="mt-6 text-4xl leading-tight text-foreground md:text-5xl">
                Choose a starting point.
              </h2>
              <p className="mt-5 text-muted-foreground">
                Every path begins with a free homepage concept. Pick the scope that
                fits — we'll refine it together on the call.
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
                Request your free custom homepage concept today. No payment, no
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
            © {new Date().getFullYear()} Flux Studios. Earn trust first.
          </p>
        </div>
      </footer>
    </div>
  );
}

import { lazy, Suspense } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { FluxHero } from "@/components/flux/FluxHero";
import { FluxNav } from "@/components/flux/FluxNav";
import { Reveal, MagneticLink, GradientDivider } from "@/components/flux/ui";
import { ProcessTrack, type Step } from "@/components/flux/ProcessTrack";
import { PricingCard, type Tier } from "@/components/flux/PricingCard";
import { RoutePageSkeleton, SectionSkeleton } from "@/components/flux/LoadingSkeleton";

const NewAge = lazy(() =>
  import("@/components/flux/NewAge").then((module) => ({ default: module.NewAge })),
);
const Blueprint = lazy(() =>
  import("@/components/flux/Blueprint").then((module) => ({ default: module.Blueprint })),
);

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
  pendingComponent: RoutePageSkeleton,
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
    <div id="home" className="relative min-h-screen overflow-x-clip bg-background">
      <div className="flux-grain" aria-hidden="true" />
      <FluxNav />

      <FluxHero />
      <Suspense fallback={<SectionSkeleton className="h-[420px] md:h-[520px]" />}>
        <NewAge />
      </Suspense>

      {/* ETHOS — asymmetric */}
      <section id="ethos" className="relative border-t border-border px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <Reveal>
            <h2 className="text-4xl leading-tight text-foreground md:text-5xl">
              Trust should be earned first.
            </h2>
            <GradientDivider className="mt-8 max-w-[60%]" />
          </Reveal>
          <Reveal delay={120}>
            <div className="space-y-8 text-lg leading-relaxed text-muted-foreground">
              <p>
                We don't ask you to trust screenshots, portfolios, or promises. Every project begins
                with a free discovery process — a short call, then a website designed specifically
                for your business, at no cost.
              </p>
              <p className="text-foreground">
                You're not paying us to see an idea. You pay only when you decide you want that
                website built, polished, and working for you.
              </p>
              <div className="grid gap-6 pt-4 sm:grid-cols-3">
                {[
                  ["Trust", "Our work earns your confidence — not a deposit."],
                  ["Speed", "Fast to load, fast to launch."],
                  ["Value", "Design that pays for itself."],
                ].map(([t, d]) => (
                  <div key={t} className="border-t border-border pt-5">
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
            <h2 className="max-w-2xl text-4xl leading-tight text-foreground md:text-5xl">
              A considered process. A confident beginning.
            </h2>
          </Reveal>
        </div>
        <div className="mt-10">
          <ProcessTrack steps={steps} />
        </div>
      </section>

      <Suspense fallback={<SectionSkeleton className="h-[720px]" />}>
        <Blueprint />
      </Suspense>

      <section id="trust" className="border-b border-border px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 md:gap-20">
          <Reveal>
            <h2 className="text-4xl leading-tight text-foreground md:text-5xl">
              See your future website before you spend a dollar.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="text-base leading-relaxed text-muted-foreground">
              A conversation first. Then an original homepage concept, designed around your
              business. Explore it. Share it. Take your time. If the direction isn't right, you pay
              nothing.
            </p>
            <p className="mt-5 text-base leading-relaxed text-foreground">
              Only when you love it do we refine every detail and build the complete experience.
            </p>
            <div className="mt-8">
              <MagneticLink to="/start" search={{ package: "premium" }} variant="ghost">
                Let's begin
              </MagneticLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="relative border-t border-border px-6 py-20 md:py-24">
        <div className="relative mx-auto max-w-6xl">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="text-4xl leading-tight text-foreground md:text-5xl">
                Choose a starting point.
              </h2>
              <p className="mt-5 text-muted-foreground">
                Every path begins with a free homepage concept. Pick the scope that fits — we'll
                refine it together on the call.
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

      <section className="border-t border-border px-6 py-20 md:py-28">
        <Reveal>
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <h2 className="max-w-2xl text-4xl leading-tight text-foreground md:text-5xl">
                Your business deserves
                <br />a better first impression.
              </h2>
              <p className="mt-6 text-sm text-muted-foreground">
                Your custom concept is on us. The next move is yours.
              </p>
            </div>
            <MagneticLink to="/start" search={{ package: "premium" }}>
              Start your free concept
            </MagneticLink>
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border px-6 py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="text-sm font-semibold">FLUX STUDIOS</span>
          </div>
          <Link to="/privacy" className="text-sm text-muted-foreground hover:text-foreground">
            Privacy policy
          </Link>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Flux Studios. Earn trust first.
          </p>
        </div>
      </footer>
    </div>
  );
}

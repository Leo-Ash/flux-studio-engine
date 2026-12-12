import { createFileRoute, Link } from "@tanstack/react-router";
import { Blueprint } from "@/components/flux/Blueprint";
import { NewAge } from "@/components/flux/NewAge";
import { CinemaScene } from "@/components/flux/CinemaScene";
import { FluxHero } from "@/components/flux/FluxHero";
import { FluxNav } from "@/components/flux/FluxNav";
import { FluxSignature } from "@/components/flux/FluxSignature";
import { Reveal, MagneticLink, GradientDivider } from "@/components/flux/ui";
import { ProcessTrack, type Step } from "@/components/flux/ProcessTrack";
import { PricingCard, type Tier } from "@/components/flux/PricingCard";
import { RoutePageSkeleton } from "@/components/flux/LoadingSkeleton";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Flux Studios — See Your Website Before You Spend a Dollar" },
      {
        name: "description",
        content:
          "After a free discovery call, explore your complete custom website demo for free. Pay once only if you like it, with lifetime site care from Flux Studios.",
      },
      { property: "og:title", content: "Flux Studios — Premium Web Design Studio" },
      {
        property: "og:description",
        content:
          "Explore your complete interactive website demo for free after a discovery call. No deposit. Pay only if you like it.",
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
      "Free complete website demo",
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
    t: "Explore your website for free",
    d: "After the call, receive a complete interactive website demo built around your business. Click through every page before paying anything.",
  },
  {
    n: "05",
    t: "Review at your own pace",
    d: "Explore it, share it with your team, ask for revisions. There's no deadline and no obligation to continue.",
  },
  {
    n: "06",
    t: "Approve and launch",
    d: "Pay once, only if you like your demo. Then we refine the details, connect your domain, launch your site, and take care of it for a lifetime.",
  },
];

function Index() {
  return (
    <div id="home" className="relative min-h-screen overflow-x-clip">
      <div className="flux-grain" aria-hidden="true" />
      <FluxNav />

      <FluxHero />
      <NewAge />

      {/* ETHOS — asymmetric */}
      <CinemaScene id="ethos" className="px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <Reveal>
            <h2 className="text-4xl leading-tight text-foreground md:text-5xl">
              Your website. Completely{" "}
              <span className="chalk-free">
                free.
                <svg viewBox="0 0 230 100" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M212 17C175 1 75 3 28 17C-3 27 4 69 27 82C65 104 183 94 215 78C242 64 230 29 209 19M24 86C77 80 158 86 205 81" />
                  <path d="M207 12C166 0 63 9 21 25M29 90C91 96 164 89 209 83" />
                </svg>
              </span>
            </h2>
            <GradientDivider className="mt-8 max-w-[60%]" />
          </Reveal>
          <Reveal delay={120}>
            <div className="space-y-8 text-lg leading-relaxed text-muted-foreground">
              <p>
                Hop on a free discovery call. Then we'll create a complete interactive website demo
                for your business — entirely free to look at, click through, and share.
              </p>
              <p className="text-foreground">
                No deposit. No payment to see it. You only pay if you like it and want to launch.
                Pay once, and we'll take care of your site for a lifetime, supporting its visibility
                in Google search results and AI recommendations.
              </p>
              <div className="grid gap-6 pt-4 sm:grid-cols-3">
                {[
                  ["Discover", "A free call to understand your business."],
                  ["Explore", "Your complete website demo, at no cost."],
                  ["Decide", "Pay only if you like it. No obligation."],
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
      </CinemaScene>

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

      <Blueprint />

      <CinemaScene id="trust" className="px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 md:gap-20">
          <Reveal>
            <h2 className="text-4xl leading-tight text-foreground md:text-5xl">
              See your future website before you spend a dollar.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="text-base leading-relaxed text-muted-foreground">
              A free discovery call first. Then your complete interactive website demo, designed
              around your business. Explore every page. Share it. Take your time. If it isn't right,
              you pay nothing.
            </p>
            <p className="mt-5 text-base leading-relaxed text-foreground">
              Only if you like it do you pay once to launch, with lifetime site care included.
            </p>
            <div className="mt-8">
              <MagneticLink to="/start" search={{ package: "premium" }} variant="ghost">
                Let's begin
              </MagneticLink>
            </div>
          </Reveal>
        </div>
      </CinemaScene>

      {/* PRICING */}
      <CinemaScene id="pricing" className="px-6 py-20 md:py-24">
        <div className="relative mx-auto max-w-6xl">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="text-4xl leading-tight text-foreground md:text-5xl">
                Choose a starting point.
              </h2>
              <p className="mt-5 text-muted-foreground">
                Every path includes a complete website demo, free to explore after your discovery
                call. Pick the scope that fits — you only pay if you like what we create.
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
      </CinemaScene>

      <CinemaScene className="px-6 py-20 md:py-28">
        <Reveal>
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <h2 className="max-w-2xl text-4xl leading-tight text-foreground md:text-5xl">
                Your business deserves
                <br />a better first impression.
              </h2>
              <p className="mt-6 text-sm text-muted-foreground">
                Your complete website demo is free to explore. Pay only if you like it.
              </p>
            </div>
            <MagneticLink to="/start" search={{ package: "premium" }}>
              Start your free demo
            </MagneticLink>
          </div>
        </Reveal>
      </CinemaScene>

      <FluxSignature />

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

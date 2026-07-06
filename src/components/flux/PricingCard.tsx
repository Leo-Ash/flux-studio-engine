import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useTilt } from "./interactions";
import { cn } from "@/lib/utils";

export interface Tier {
  id: "standard" | "premium" | "custom";
  name: string;
  tagline: string;
  price: string;
  priceNote: string;
  features: string[];
  featured?: boolean;
}

export function PricingCard({ tier }: { tier: Tier }) {
  const ref = useTilt<HTMLDivElement>(tier.featured ? 6 : 5);

  return (
    <div className="group [transform-style:preserve-3d]" ref={ref}>
      <div
        className={cn(
          "relative flex h-full flex-col rounded-3xl p-8 transition-all duration-500",
          tier.featured
            ? "glass shadow-lift ring-1 ring-flux/30"
            : "border border-border bg-card/40",
        )}
      >
        {tier.featured && (
          <span className="absolute right-6 top-6 rounded-full [background:var(--gradient-flux)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-primary-foreground">
            Most chosen
          </span>
        )}

        <div style={{ transform: "translateZ(40px)" }}>
          <h3 className="text-2xl text-foreground">{tier.name}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{tier.tagline}</p>

          <div className="mt-7 flex items-baseline gap-2">
            <span className="text-4xl font-semibold tracking-tight text-flux-gradient">
              {tier.price}
            </span>
            <span className="text-xs text-muted-foreground">{tier.priceNote}</span>
          </div>
        </div>

        <div className="my-7 flux-hairline" />

        <ul className="flex flex-1 flex-col gap-3.5" style={{ transform: "translateZ(24px)" }}>
          {tier.features.map((f) => (
            <li key={f} className="flex items-start gap-3 text-sm text-foreground/85">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-flux" strokeWidth={2.5} />
              <span>{f}</span>
            </li>
          ))}
        </ul>

        <Link
          to="/start"
          search={{ package: tier.id } as never}
          style={{ transform: "translateZ(50px)" }}
          className={cn(
            "mt-9 inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-500",
            tier.featured
              ? "text-primary-foreground shadow-flux [background:var(--gradient-flux)] hover:brightness-110"
              : "border border-border text-foreground hover:border-flux/60 hover:text-flux",
          )}
        >
          Claim your homepage concept
        </Link>
      </div>
    </div>
  );
}

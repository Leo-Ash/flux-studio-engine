import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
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
  return (
    <div className="group h-full">
      <div
        className={cn(
          "relative flex h-full flex-col rounded-md border p-7 transition-colors duration-400",
          tier.featured ? "border-flux/50 bg-card" : "border-border bg-background",
        )}
      >
        <div>
          <h3 className="text-2xl text-foreground">{tier.name}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{tier.tagline}</p>

          <div className="mt-7 flex items-baseline gap-2">
            <span className="text-3xl font-medium text-foreground">{tier.price}</span>
            <span className="text-xs text-muted-foreground">{tier.priceNote}</span>
          </div>
        </div>

        <div className="my-7 flux-hairline" />

        <ul className="flex flex-1 flex-col">
          {tier.features.map((f) => (
            <li
              key={f}
              className="flex items-start gap-3 border-b border-border/60 py-3 text-xs text-muted-foreground"
            >
              <span>{f}</span>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-xs text-foreground">See it before you pay. Always.</p>
        <Button
          asChild
          variant={tier.featured ? "default" : "outline"}
          className="mt-6 h-auto whitespace-normal px-4 py-3"
        >
          <Link to="/start" search={{ package: tier.id } as never}>
            Request your free demo
          </Link>
        </Button>
      </div>
    </div>
  );
}

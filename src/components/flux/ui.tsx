import { type ReactNode, createElement } from "react";
import { Link } from "@tanstack/react-router";
import { useReveal, useMagnetic } from "./interactions";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Splits a headline into words that rise + fade + rotateX into place when the
 * element scrolls into view. Pure CSS transitions (IntersectionObserver gated)
 * — no WAAPI, no runtime animation library, SSR-safe.
 */
export function WordReveal({
  text,
  className,
  delay = 0,
  stagger = 60,
  el = "h1",
}: {
  text: string;
  className?: string;
  /** base delay in ms */
  delay?: number;
  /** per-word stagger in ms */
  stagger?: number;
  el?: "h1" | "h2" | "p" | "span";
}) {
  const { ref, shown } = useReveal<HTMLHeadingElement>({ threshold: 0.2 });
  const words = text.split(" ");

  return createElement(
    el,
    { ref, className, style: { perspective: "800px" } },
    words.map((w, i) => (
      <span
        key={`${w}-${i}`}
        style={{
          display: "inline-block",
          overflow: "hidden",
          verticalAlign: "top",
        }}
      >
        <span
          style={{
            display: "inline-block",
            transformOrigin: "bottom",
            transform: shown ? "translateY(0) rotateX(0)" : "translateY(110%) rotateX(50deg)",
            opacity: shown ? 1 : 0,
            transition:
              "transform .4s cubic-bezier(0.16,1,0.3,1), opacity .4s cubic-bezier(0.16,1,0.3,1)",
            transitionDelay: `${delay + i * stagger}ms`,
            willChange: "transform, opacity",
          }}
        >
          {w}
          {i < words.length - 1 ? "\u00A0" : ""}
        </span>
      </span>
    )),
  );
}

/** A thin divider with an animated gradient sheen. */
export function GradientDivider({ className }: { className?: string }) {
  return <div className={cn("flux-divider", className)} aria-hidden="true" />;
}

export function Reveal({
  children,
  className,
  delay = 0,
  as: As = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "span" | "li";
}) {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <As
      ref={ref as never}
      className={cn("reveal", shown && "reveal-in", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </As>
  );
}

export function MagneticLink({
  to,
  search,
  children,
  variant = "primary",
  className,
}: {
  to: string;
  search?: Record<string, string>;
  children: ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
}) {
  const ref = useMagnetic<HTMLAnchorElement>();
  const base =
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-md px-7 py-3.5 text-sm font-semibold tracking-wide transition-[color,box-shadow] duration-400 will-change-transform";
  const styles =
    variant === "primary"
      ? "bg-primary text-primary-foreground hover:bg-primary/90"
      : "border border-border text-foreground hover:bg-secondary";
  return (
    <Button
      asChild
      variant={variant === "primary" ? "default" : "outline"}
      className={cn(base, styles, className)}
    >
      <Link
        to={to}
        search={search as never}
        ref={ref as never}
        className={cn(base, styles, className)}
      >
        <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      </Link>
    </Button>
  );
}

export function MagneticButton({
  children,
  onClick,
  type = "button",
  variant = "primary",
  className,
  disabled,
}: {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "primary" | "ghost";
  className?: string;
  disabled?: boolean;
}) {
  const ref = useMagnetic<HTMLButtonElement>();
  const base =
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-md px-7 py-3.5 text-sm font-semibold tracking-wide transition-[color,box-shadow,opacity] duration-400 will-change-transform disabled:cursor-not-allowed disabled:opacity-50";
  const styles =
    variant === "primary"
      ? "bg-primary text-primary-foreground hover:bg-primary/90"
      : "border border-border text-foreground hover:bg-secondary";
  return (
    <Button
      variant={variant === "primary" ? "default" : "outline"}
      ref={ref}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(base, styles, className)}
    >
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </Button>
  );
}

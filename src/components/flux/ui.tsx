import { type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { useReveal, useMagnetic } from "./interactions";
import { cn } from "@/lib/utils";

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
    "group relative inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-semibold tracking-wide transition-[background,color,box-shadow] duration-500 will-change-transform";
  const styles =
    variant === "primary"
      ? "text-primary-foreground shadow-flux [background:var(--gradient-flux)] hover:brightness-110"
      : "border border-border text-foreground hover:border-flux/60 hover:text-flux";
  return (
    <Link
      to={to}
      search={search as never}
      ref={ref as never}
      className={cn(base, styles, className)}
    >
      {children}
    </Link>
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
    "group relative inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-semibold tracking-wide transition-[background,color,box-shadow,opacity] duration-500 will-change-transform disabled:cursor-not-allowed disabled:opacity-50";
  const styles =
    variant === "primary"
      ? "text-primary-foreground shadow-flux [background:var(--gradient-flux)] hover:brightness-110"
      : "border border-border text-foreground hover:border-flux/60 hover:text-flux";
  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(base, styles, className)}
    >
      {children}
    </button>
  );
}

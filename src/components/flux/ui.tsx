import { type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { motion, type Variants } from "motion/react";
import { useReveal, useMagnetic } from "./interactions";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

const container: Variants = {
  hidden: {},
  show: (stagger: number = 0.06) => ({
    transition: { staggerChildren: stagger },
  }),
};

const word: Variants = {
  hidden: { y: "110%", opacity: 0, rotateX: 55 },
  show: { y: "0%", opacity: 1, rotateX: 0, transition: { duration: 1, ease: EASE } },
};

/**
 * Splits a headline into words that rise + fade + rotateX into place when the
 * element scrolls into view. Uses the canonical whileInView + variants pattern.
 */
export function WordReveal({
  text,
  className,
  delay = 0,
  stagger = 0.06,
  el = "h1",
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  el?: "h1" | "h2" | "p" | "span";
}) {
  const words = text.split(" ");
  const Tag = motion[el] as typeof motion.h1;

  return (
    <Tag
      className={className}
      style={{ perspective: 800 }}
      variants={container}
      custom={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ delayChildren: delay }}
    >
      {words.map((w, i) => (
        <span
          key={`${w}-${i}`}
          style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top" }}
        >
          <motion.span
            variants={word}
            style={{ display: "inline-block", transformOrigin: "bottom" }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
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
    "liquid-btn group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-8 py-4 text-sm font-semibold tracking-wide transition-[color,box-shadow] duration-500 will-change-transform";
  const styles =
    variant === "primary"
      ? "text-primary-foreground shadow-flux [background:var(--gradient-flux)]"
      : "border border-border text-foreground hover:text-primary-foreground";
  return (
    <Link
      to={to}
      search={search as never}
      ref={ref as never}
      className={cn(base, styles, className)}
    >
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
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
    "liquid-btn group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-8 py-4 text-sm font-semibold tracking-wide transition-[color,box-shadow,opacity] duration-500 will-change-transform disabled:cursor-not-allowed disabled:opacity-50";
  const styles =
    variant === "primary"
      ? "text-primary-foreground shadow-flux [background:var(--gradient-flux)]"
      : "border border-border text-foreground hover:text-primary-foreground";
  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(base, styles, className)}
    >
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
}

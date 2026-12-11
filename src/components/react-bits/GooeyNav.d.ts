import type { ComponentType } from "react";
declare const GooeyNav: ComponentType<{
  items: { label: string; href: string }[];
  activeIndex?: number;
  onChange?: (index: number) => void;
  color?: string;
  activeTextColor?: string;
  colors?: string[];
  size?: "sm" | "md" | "lg";
  frame?: boolean;
  animationTime?: number;
  particleCount?: number;
  spread?: number;
  timeVariance?: number;
  gooeyness?: number;
  wobble?: number;
  className?: string;
}>;
export default GooeyNav;

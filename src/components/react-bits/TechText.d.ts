import type { ComponentType } from "react";

export interface TechTextProps {
  text?: string;
  fontFamily?: string;
  fontWeight?: number;
  fontSize?: number;
  letterSpacing?: number;
  align?: "left" | "center" | "right";
  accentColor?: string;
  reveal?: "area" | "letter" | "off";
  dashLength?: number;
  dashGap?: number;
  specks?: number;
  intro?: "none" | "type" | "assemble" | "metrics";
  introDuration?: number;
  clickKick?: boolean;
  draggable?: boolean;
  guides?: boolean;
  labels?: boolean;
  sweep?: boolean;
  className?: string;
}
declare const TechText: ComponentType<TechTextProps>;
export default TechText;

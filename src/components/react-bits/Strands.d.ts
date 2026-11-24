import type { ComponentType } from "react";

export interface StrandsProps {
  colors?: string[];
  speed?: number;
  amplitude?: number;
  waviness?: number;
  energy?: number;
  thickness?: number;
  spread?: number;
  glow?: number;
  intensity?: number;
  scale?: number;
  glass?: boolean;
  interactive?: boolean;
  clickPulse?: boolean;
  intro?: boolean;
  maxDevicePixelRatio?: number;
  className?: string;
}
declare const Strands: ComponentType<StrandsProps>;
export default Strands;

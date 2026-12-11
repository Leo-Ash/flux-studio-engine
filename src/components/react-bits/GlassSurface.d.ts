import type { ComponentType, ReactNode } from "react";
declare const GlassSurface: ComponentType<{
  children?: ReactNode;
  width?: number | string;
  height?: number | string;
  borderRadius?: number;
  distortionScale?: number;
  displace?: number;
  backgroundOpacity?: number;
  redOffset?: number;
  greenOffset?: number;
  blueOffset?: number;
  refraction?: boolean;
  className?: string;
}>;
export default GlassSurface;

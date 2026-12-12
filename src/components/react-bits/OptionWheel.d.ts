import type { ComponentType } from "react";
interface Props {
  items: string[];
  defaultSelected?: number;
  selected?: number;
  position?: number;
  onChange?: (index: number, item: string) => void;
  textColor?: string;
  activeColor?: string;
  fontSize?: number;
  spacing?: number;
  curve?: number;
  tilt?: number;
  blur?: number;
  fade?: number;
  smoothing?: number;
  inset?: number;
  loop?: boolean;
  draggable?: boolean;
  className?: string;
}
declare const OptionWheel: ComponentType<Props>;
export default OptionWheel;

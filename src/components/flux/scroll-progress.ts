export function clampProgress(value: number) {
  return Math.max(0, Math.min(1, value));
}

export function scrollProgress(top: number, height: number, viewport: number) {
  return clampProgress(-top / Math.max(1, height - viewport));
}

export function revealPhase(progress: number, start: number, end: number) {
  const t = clampProgress((progress - start) / (end - start));
  return t * t * (3 - 2 * t);
}

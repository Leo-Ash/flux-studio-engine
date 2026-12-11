import { useCallback, useEffect, useState } from "react";

export type Theme = "dark" | "light";

/** Reads and toggles the `light` class on <html>; persisted in localStorage. */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>("dark");
  useEffect(() => {
    const root = document.documentElement;
    const read = () => setTheme(root.classList.contains("light") ? "light" : "dark");
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);
  const toggle = useCallback(() => {
    const next = document.documentElement.classList.toggle("light") ? "light" : "dark";
    try {
      localStorage.setItem("flux-theme", next);
    } catch {
      /* storage unavailable */
    }
  }, []);
  return { theme, toggle };
}

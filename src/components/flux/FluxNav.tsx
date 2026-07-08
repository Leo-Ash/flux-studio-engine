import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

export function FluxNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        className={`pointer-events-auto flex w-full max-w-5xl items-center justify-between rounded-full px-5 py-3 transition-all duration-700 ${
          scrolled ? "glass" : "border border-transparent"
        }`}
      >
        <Link to="/" className="flex items-center gap-2.5">
          <span className="relative flex h-7 w-7 items-center justify-center rounded-full [background:var(--gradient-flux)]">
            <span className="h-2 w-2 rounded-full bg-background" />
          </span>
          <span className="text-sm font-semibold tracking-[0.2em] text-foreground">FLUX</span>
        </Link>

        <div className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="/#ethos" className="transition-colors hover:text-foreground">
            Ethos
          </a>
          <a href="/#process" className="transition-colors hover:text-foreground">
            Process
          </a>
          <a href="/#pricing" className="transition-colors hover:text-foreground">
            Pricing
          </a>
        </div>

        <Link
          to="/start"
          search={{ package: "premium" } as never}
          className="rounded-full border border-border px-5 py-2 text-xs font-semibold tracking-wide text-foreground transition-colors hover:border-flux/60 hover:text-flux"
        >
          Start a project
        </Link>
      </nav>
    </header>
  );
}

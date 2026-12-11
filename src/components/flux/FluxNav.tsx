import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "./useTheme";
import GlassSurface from "@/components/react-bits/GlassSurface";
import GooeyNav from "@/components/react-bits/GooeyNav";
import { Button } from "@/components/ui/button";
import darkLogo from "@/assets/flux-cutout-dark.png.asset.json";
import lightLogo from "@/assets/flux-cutout-light.png.asset.json";

const items = [
  { label: "Home", href: `${import.meta.env.BASE_URL}#home` },
  { label: "Ethos", href: `${import.meta.env.BASE_URL}#ethos` },
  { label: "Process", href: `${import.meta.env.BASE_URL}#process` },
  { label: "Pricing", href: `${import.meta.env.BASE_URL}#pricing` },
];

export function FluxNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [pillColor, setPillColor] = useState("");
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.fillStyle = getComputedStyle(document.documentElement)
      .getPropertyValue("--foreground")
      .trim();
    context.fillRect(0, 0, 1, 1);
    const pixel = context.getImageData(0, 0, 1, 1).data;
    setPillColor(`rgb(${pixel[0]}, ${pixel[1]}, ${pixel[2]})`);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      let index = 0;
      items.forEach((item, i) => {
        const section = document.getElementById(item.href.split("#")[1] ?? "home");
        if (section && section.getBoundingClientRect().top < window.innerHeight * 0.4) index = i;
      });
      setActive(index);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-col items-center px-4 pt-4">
      <GlassSurface
        width="100%"
        height={58}
        borderRadius={30}
        distortionScale={scrolled ? -150 : -120}
        displace={0.8}
        borderWidth={0.16}
        blur={8}
        opacity={0.9}
        saturation={1.6}
        greenOffset={0}
        blueOffset={0}
        backgroundOpacity={0.02}
        className="flux-nav-glass pointer-events-auto max-w-5xl"
      >
        <div className="flex w-full items-center justify-between gap-2 px-3 sm:gap-4 sm:px-5">
          <Button
            asChild
            variant="ghost"
            size="icon"
            className="flux-nav-mark h-10 w-10 shrink-0 overflow-hidden rounded-lg border-0 p-0 shadow-none outline-none hover:bg-transparent focus-visible:ring-0 focus-visible:outline-none"
          >
            <Link to="/" aria-label="Flux Studios home">
              <img
                src={darkLogo.url}
                alt=""
                className="block h-10 w-10 object-contain [.light_&]:hidden"
                width={40}
                height={40}
              />
              <img
                src={lightLogo.url}
                alt=""
                className="hidden h-10 w-10 object-contain [.light_&]:block"
                width={40}
                height={40}
              />
            </Link>
          </Button>

          <div className="flux-nav-frost hidden md:block">
            <GooeyNav
              items={items}
              activeIndex={active}
              onChange={setActive}
              color={pillColor}
              activeTextColor="var(--background)"
              frame={false}
              size="sm"
              particleCount={6}
              spread={4}
              animationTime={400}
              timeVariance={0}
              wobble={0.1}
              gooeyness={0.4}
            />
          </div>
          <div className="flex items-center gap-1 sm:gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggle}
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
              className="flux-nav-frost h-9 w-9 shrink-0"
            >
              {theme === "light" ? <Moon /> : <Sun />}
            </Button>
            <Button
              asChild
              variant="ghost"
              className="flux-nav-frost h-8 px-4 text-xs hover:bg-transparent hover:text-flux"
            >
              <Link to="/start" search={{ package: "premium" } as never}>
                Start a project
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen(!open)}
              className="md:hidden"
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </GlassSurface>
      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="pointer-events-auto mt-2 flex w-full max-w-5xl flex-col rounded-lg border border-border bg-card p-3 md:hidden"
        >
          {items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="px-4 py-3 text-sm text-foreground hover:bg-secondary"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

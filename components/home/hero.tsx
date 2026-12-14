"use client";

import { useEffect, useRef, useState } from "react";
import Header from "@/components/layout/header";
import { useTheme } from "@/components/theme/theme-provider";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/button";
import type { HeroSceneHandle } from "./hero-scene-light";

/** The two lines typed on the laptop screen — they become the page title. */
const TITLE_LINES: [string, string] = ["Software built around", "your business"];

export default function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const line1Ref = useRef<HTMLSpanElement | null>(null);
  const line2Ref = useRef<HTMLSpanElement | null>(null);
  // gates the header AND the subtitle/CTA reveal — all three land together
  // once the laptop intro finishes typing the title
  const [revealed, setRevealed] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    const hero = heroRef.current;
    const canvas = canvasRef.current;
    const l1 = line1Ref.current;
    const l2 = line2Ref.current;
    if (!hero || !canvas || !l1 || !l2) return;

    const mobileQuery = window.matchMedia("(max-width: 47.99rem)");
    let handle: HeroSceneHandle | null = null;
    let generation = 0;

    const setup = async () => {
      const current = ++generation;
      handle?.destroy();
      handle = null;

      // Phones use the DOM heading and skip the Three.js intro entirely.
      if (mobileQuery.matches) {
        l1.textContent = TITLE_LINES[0];
        l2.textContent = TITLE_LINES[1];
        l1.style.color = "var(--hero-foreground)";
        l2.style.color = "var(--hero-foreground)";
        setRevealed(true);
        return;
      }

      l1.style.removeProperty("color");
      l2.style.removeProperty("color");
      setRevealed(false);

      try {
        const { createHeroScene } = theme === "dark"
          ? await import("./hero-scene-dark")
          : await import("./hero-scene-light");
        if (current !== generation) return;
        handle = createHeroScene({
          hero,
          canvas,
          lineEls: [l1, l2],
          lines: TITLE_LINES,
          onTitleLanded: () => setRevealed(true),
        });
      } catch {
        if (current !== generation) return;
        // WebGL unavailable: keep the real heading and actions visible.
        l1.style.color = "var(--hero-foreground)";
        l2.style.color = "var(--hero-foreground)";
        setRevealed(true);
      }
    };

    void setup();
    mobileQuery.addEventListener("change", setup);
    return () => {
      generation++;
      mobileQuery.removeEventListener("change", setup);
      handle?.destroy();
    };
  }, [theme]);

  return (
    <section
      ref={heroRef}
      id="hero"
      data-revealed={revealed}
      className="home-hero relative flex min-h-[min(100svh,46rem)] w-full flex-col overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 70% 20%, color-mix(in srgb, var(--tech-cyan) 16%, transparent) 0%, transparent 55%)," +
          "radial-gradient(ellipse at 20% 85%, color-mix(in srgb, var(--brand-orange) 14%, transparent) 0%, transparent 50%)," +
          "var(--hero-bg)",
      }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 block h-full w-full"
      />

      {/* Soft fade from the hero's own backdrop into the page background, so
          the hero and the section below blend instead of meeting at a hard
          edge. Reads --background, so it follows the light/dark theme. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-36 sm:h-48"
        style={{
          background:
            "linear-gradient(to bottom, color-mix(in srgb, var(--background) 0%, transparent), var(--background))",
        }}
      />

      <div className="relative z-[4] flex w-full flex-1 flex-col items-center justify-center gap-5 px-5 pt-[calc(5.5rem+env(safe-area-inset-top))] pb-20 text-center sm:min-h-[38rem] sm:gap-7 sm:px-8 sm:py-28 lg:py-32">
        {/* The DOM heading is visible on phones and positions the WebGL title on larger screens. */}
        <h1 className="home-hero-title pointer-events-none m-0 flex flex-col items-center">
          <span
            ref={line1Ref}
            className="heading-font block whitespace-nowrap text-[length:clamp(1.15rem,6.4vw,2.4rem)] font-bold leading-[1.2121] tracking-normal text-transparent sm:text-[length:clamp(1.5rem,7.2vw,6.5rem)]"
          >{TITLE_LINES[0]}</span>
          <span
            ref={line2Ref}
            className="heading-font block whitespace-nowrap text-[length:clamp(1.15rem,6.4vw,2.4rem)] font-bold leading-[1.2121] tracking-normal text-transparent sm:text-[length:clamp(1.5rem,7.2vw,6.5rem)]"
          >{TITLE_LINES[1]}</span>
        </h1>

        {/* Supporting text — fade/slide in once the title lands,
            in step with the header reveal above */}
        <div
          className={cn(
            "home-hero-copy flex w-full flex-col items-center gap-5 transition-all duration-700 ease-out motion-reduce:transition-none sm:gap-6",
            revealed ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
          )}
        >
          <p className="body-font max-w-[48rem] text-pretty text-[length:clamp(0.98rem,3.8vw,1.125rem)] leading-relaxed text-[color:var(--hero-subtitle)] sm:text-[length:var(--text-lead)]">
            Based in Pune, Enclecta Ventures LLP helps businesses in India and internationally build industrial and custom software, SaaS platforms and AI automation. We connect production, inventory, billing, quotations and reporting in workflows your people can use.
          </p>
          <div className="flex w-full max-w-sm flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
            <Button href="/contact#contact-form" size="lg" variant="neon">Discuss Your Project</Button>
            <Button href="/portfolio" size="lg" variant="hero-outline">Explore Our Work</Button>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 top-0 z-50">
        <Header variant="overlay" revealed={revealed} />
      </div>
    </section>
  );
}

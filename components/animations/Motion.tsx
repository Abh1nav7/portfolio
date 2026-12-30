"use client";

import { useEffect } from "react";

type Gsap = {
  registerPlugin: (plugin: unknown) => void;
  context: (setup: () => void) => { revert: () => void };
  fromTo: (target: string, from: object, to: object) => void;
};
type AnimationWindow = Window & { gsap?: Gsap; ScrollTrigger?: unknown };

let libraries: Promise<void> | undefined;
function script(file: string) {
  return new Promise<void>((resolve, reject) => {
    const tag = document.createElement("script");
    tag.src = `https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/${file}.min.js`;
    tag.onload = () => resolve();
    tag.onerror = reject;
    document.head.append(tag);
  });
}

export function Motion() {
  useEffect(() => {
    const query = matchMedia("(min-width: 761px) and (prefers-reduced-motion: no-preference)");
    let disposed = false;
    let context: ReturnType<Gsap["context"]> | undefined;
    async function update() {
      context?.revert();
      context = undefined;
      document.documentElement.classList.remove("gsap");
      if (!query.matches) return;
      try {
        libraries ??= script("gsap").then(() => script("ScrollTrigger"));
        await libraries;
      } catch {
        // CSS view timelines provide the offline version.
        return;
      }
      const { gsap, ScrollTrigger } = window as AnimationWindow;
      if (disposed || !query.matches || context || !gsap || !ScrollTrigger) return;
      gsap.registerPlugin(ScrollTrigger);
      document.documentElement.classList.add("gsap");
      context = gsap.context(() => {
        gsap.fromTo(".hero-frame", {opacity: 1}, {
          opacity: 0, ease: "none",
          scrollTrigger: {trigger: ".hero", start: "top top", end: "bottom 28%", scrub: true},
        });
        gsap.fromTo(".katana", {clipPath: "polygon(-60% 0, 0 0, -45% 100%, -105% 100%)"}, {
          clipPath: "polygon(-60% 0, 150% 0, 105% 100%, -105% 100%)", ease: "none",
          scrollTrigger: {trigger: ".katana", start: "top 97%", end: "top 39%", scrub: 0.25},
        });
        gsap.fromTo(".archive .chapter-heading", {opacity: 0.25, y: 18}, {
          opacity: 1, y: 0, ease: "none",
          scrollTrigger: {trigger: ".archive", start: "top bottom", end: "top 59%", scrub: true},
        });
      });
    }
    void update();
    query.addEventListener("change", update);
    return () => {
      disposed = true;
      query.removeEventListener("change", update);
      context?.revert();
      document.documentElement.classList.remove("gsap");
    };
  }, []);
  return null;
}

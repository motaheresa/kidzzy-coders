"use client";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

/*
 * One place that registers every GSAP plugin the site uses.
 * Import { gsap, useGSAP, ... } from here, never from "gsap" directly,
 * so plugins are always registered before the first tween.
 */
gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin, MotionPathPlugin);

gsap.defaults({ ease: "power3.out", duration: 0.8 });

/** Media conditions shared by every gsap.matchMedia() call. */
export const motionQueries = {
  isDesktop: "(min-width: 900px)",
  isMobile: "(max-width: 899px)",
  reduceMotion: "(prefers-reduced-motion: reduce)",
} as const;

export { gsap, useGSAP, ScrollTrigger, DrawSVGPlugin, MotionPathPlugin };

/**
 * Runs `fn` when the main thread is idle (after hydration and first paint),
 * so animation setup never competes with the content becoming interactive.
 * Returns a cancel function.
 */
export function whenIdle(fn: () => void, timeout = 1200): () => void {
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(fn, { timeout });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(fn, 200);
  return () => window.clearTimeout(id);
}

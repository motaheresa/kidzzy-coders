"use client";

import { gsap, useGSAP, ScrollTrigger, motionQueries, whenIdle } from "@/shared/lib/gsap";

/*
 * Page-wide scroll motion, declared in markup with data attributes:
 *   data-reveal="up" | "card" | "fade" | "scale"  → revealed when scrolled into view
 *   data-draw (on an SVG path)                     → stroke drawn with DrawSVG
 *   data-parallax="0.2"                            → moves at a different speed than the scroll
 * Content is visible without JS; the `js` class on <html> hides it only until GSAP runs.
 */
export function MotionController() {
  useGSAP((_context, contextSafe) => {
    (window as Window & { __motionReady?: boolean }).__motionReady = true;
    const mm = gsap.matchMedia();

    const setup = contextSafe!(() => mm.add(motionQueries, (ctx) => {
      const { reduceMotion, isDesktop } = ctx.conditions as Record<string, boolean>;

      if (reduceMotion) {
        gsap.set("[data-reveal]", { autoAlpha: 1 });
        return;
      }

      gsap.utils.toArray<HTMLElement>('[data-reveal="up"], [data-reveal="fade"], [data-reveal="scale"]').forEach((el) => {
        const kind = el.dataset.reveal;
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: kind === "up" ? 40 : 0, scale: kind === "scale" ? 0.92 : 1 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, scrollTrigger: { trigger: el, start: "top 88%", once: true } },
        );
      });

      ScrollTrigger.batch('[data-reveal="card"]', {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.fromTo(
            batch,
            { autoAlpha: 0, y: 60, rotate: () => gsap.utils.random(-3, 3) },
            { autoAlpha: 1, y: 0, rotate: 0, stagger: 0.12, duration: 0.9, ease: "back.out(1.4)" },
          ),
      });

      gsap.utils.toArray<SVGPathElement>("[data-draw]").forEach((path) => {
        gsap.fromTo(
          path,
          { drawSVG: "0%" },
          { drawSVG: "100%", duration: 1.6, ease: "power2.inOut", scrollTrigger: { trigger: path, start: "top 92%", once: true } },
        );
      });

      if (isDesktop) {
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const speed = Number(el.dataset.parallax) || 0.2;
          gsap.to(el, {
            yPercent: -100 * speed,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
          });
        });
      }
    }));

    const cancel = whenIdle(() => {
      setup();
      // Web fonts can change section heights: recompute trigger positions once they are in.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    });
    return () => {
      cancel();
      mm.revert();
    };
  });

  return null;
}

"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { gsap, useGSAP } from "@/shared/lib/gsap";
import { Container } from "@/shared/ui/atoms/Container";
import { Doodle } from "@/shared/ui/atoms/Doodle";
import { SectionHeader } from "@/shared/ui/molecules/SectionHeader";
import { cn } from "@/shared/lib/cn";
import { projects } from "../data";
import styles from "./Projects.module.css";

const FILTERS = ["الكل", "Scratch", "Python"] as const;
type Filter = (typeof FILTERS)[number];
const AUTOPLAY_SECONDS = 5;

/*
 * A "game console" showcase: one game at a time on a big screen, a playlist beside it.
 * The playlist auto-advances (with a progress bar) and pauses on hover/focus or when off screen.
 */
export function Projects() {
  const root = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<Filter>("الكل");
  const [index, setIndex] = useState(0);
  const list = useMemo(() => projects.filter((p) => filter === "الكل" || p.tool === filter), [filter]);
  const current = list[index % list.length];
  const progress = useRef<gsap.core.Tween | null>(null);

  // Screen transition + autoplay timer, rebuilt whenever the shown game changes.
  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduce) {
        gsap.fromTo("[data-shot]", { clipPath: "circle(0% at 50% 50%)", scale: 1.08 }, { clipPath: "circle(75% at 50% 50%)", scale: 1, duration: 0.7, ease: "power3.out" });
        gsap.fromTo("[data-screen-meta] > *", { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.06, duration: 0.45 });
      }
      progress.current = gsap.fromTo(
        `[data-progress="${current.src}"]`,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: AUTOPLAY_SECONDS,
          ease: "none",
          paused: reduce,
          onComplete: () => setIndex((i) => (i + 1) % list.length),
        },
      );
      const el = root.current!;
      const pause = () => progress.current?.pause();
      const play = () => !reduce && progress.current?.play();
      el.addEventListener("pointerenter", pause);
      el.addEventListener("pointerleave", play);
      el.addEventListener("focusin", pause);
      el.addEventListener("focusout", play);
      // Do not advance while the section is off screen.
      const io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : pause()), { threshold: 0.25 });
      io.observe(el);
      return () => {
        el.removeEventListener("pointerenter", pause);
        el.removeEventListener("pointerleave", play);
        el.removeEventListener("focusin", pause);
        el.removeEventListener("focusout", play);
        io.disconnect();
      };
    },
    { scope: root, dependencies: [current.src, list.length], revertOnUpdate: true },
  );

  return (
    <section ref={root} id="projects" className={styles.section} aria-labelledby="projects-title">
      <Doodle kind="plus" color="var(--yellow-400)" size={30} motion="spin" style={{ top: "10%", insetInlineEnd: "8%" }} parallax={0.3} />
      <Doodle kind="dots" color="var(--violet-200)" size={70} motion="none" style={{ bottom: "6%", insetInlineStart: "4%" }} parallax={0.2} />
      <Container>
        <SectionHeader
          id="projects-title"
          eyebrow="شغل طلابنا"
          title={
            <>
              العاب <span className="hl">عملوها بايديهم</span>
            </>
          }
          subtitle="اختار لعبة وشوف طلابنا بنوا ايه في السيشنات، وكل لعبة اتعلموا منها فكرة جديدة."
        />

        <div className={styles.filters} role="group" aria-label="فلتر حسب الاداة" data-reveal="up">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              className={cn(styles.filter, filter === f && styles.filterOn)}
              aria-pressed={filter === f}
              onClick={() => {
                setFilter(f);
                setIndex(0);
              }}
            >
              {f}
            </button>
          ))}
        </div>

        <div className={styles.stage}>
          {/* the console */}
          <div className={styles.console} data-reveal="scale">
            <div className={styles.bar} aria-hidden>
              <span className={styles.dots}>
                <i />
                <i />
                <i />
              </span>
              <span className={styles.file} dir="ltr">
                {current.file}
              </span>
              <span className={styles.play}>▶</span>
            </div>
            <div className={styles.screen} id="project-screen" role="tabpanel" aria-live="polite">
              <div className={styles.shot} data-shot key={current.src}>
                <Image src={current.src} alt={current.alt} fill sizes="(max-width: 960px) 92vw, 640px" />
              </div>
              <div className={styles.meta} data-screen-meta>
                <span className={cn(styles.tool, current.tool === "Python" && styles.python)}>{current.tool}</span>
                <strong>{current.title}</strong>
                <span className={styles.idea}>اتعلم فيها: {current.idea}</span>
              </div>
            </div>
          </div>

          {/* the playlist */}
          <div className={styles.playlist} role="tablist" aria-label="العاب الطلاب" aria-orientation="vertical">
            {list.map((p, i) => {
              const on = p.src === current.src;
              return (
                <button
                  key={p.src}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls="project-screen"
                  className={cn(styles.item, on && styles.itemOn)}
                  onClick={() => setIndex(i)}
                >
                  <span className={styles.thumb}>
                    <Image src={p.src} alt="" fill sizes="72px" />
                  </span>
                  <span className={styles.itemText}>
                    <span className={styles.itemTitle}>{p.title}</span>
                    <span className={styles.itemTool}>{p.tool}</span>
                  </span>
                  <span className={styles.progress} aria-hidden>
                    <span data-progress={p.src} style={{ transform: "scaleX(0)" }} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

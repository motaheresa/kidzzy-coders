"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, motionQueries } from "@/shared/lib/gsap";
import { Container } from "@/shared/ui/atoms/Container";
import { SectionHeader } from "@/shared/ui/molecules/SectionHeader";
import { projects, type Project } from "../data";
import styles from "./Projects.module.css";

const rows: Project[][] = [projects.slice(0, 5), projects.slice(5)];

function Card({ p, hidden }: { p: Project; hidden?: boolean }) {
  return (
    <figure className={styles.card} aria-hidden={hidden || undefined}>
      <div className={styles.shot}>
        <Image src={p.src} alt={hidden ? "" : p.alt} fill sizes="(max-width: 600px) 70vw, 320px" />
        <span className={`${styles.tool} ${p.tool === "Python" ? styles.python : ""}`}>{p.tool}</span>
      </div>
      <figcaption className={styles.caption}>{p.title}</figcaption>
    </figure>
  );
}

export function Projects() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(motionQueries, (ctx) => {
        if ((ctx.conditions as Record<string, boolean>).reduceMotion) return;
        const loops = gsap.utils.toArray<HTMLElement>("[data-track]", root.current).map((track, i) =>
          gsap.fromTo(track, { xPercent: i % 2 ? -50 : 0 }, { xPercent: i % 2 ? 0 : -50, duration: 45, ease: "none", repeat: -1 }),
        );
        // Each track holds its cards twice, so moving it by 50% loops seamlessly.
        const slow = (to: number) => loops.forEach((l) => gsap.to(l, { timeScale: to, duration: 0.6, overwrite: true }));
        const el = root.current!;
        const enter = () => slow(0.15);
        const leave = () => slow(1);
        el.addEventListener("pointerenter", enter);
        el.addEventListener("pointerleave", leave);
        return () => {
          el.removeEventListener("pointerenter", enter);
          el.removeEventListener("pointerleave", leave);
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="projects" className={styles.section} aria-labelledby="projects-title">
      <Container>
        <SectionHeader
          id="projects-title"
          eyebrow="شغل طلابنا"
          title={
            <>
              العاب <span className="hl">عملوها بايديهم</span>
            </>
          }
          subtitle="دي حاجات من اللي طلابنا بنوها في السيشنات بScratch وPython."
        />
      </Container>
      <div className={styles.marquee}>
        {rows.map((row, i) => (
          <div key={i} className={styles.viewport}>
            <div className={styles.track} data-track dir="ltr">
              {row.map((p) => (
                <Card key={p.src} p={p} />
              ))}
              {row.map((p) => (
                <Card key={`${p.src}-copy`} p={p} hidden />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { gsap, useGSAP, motionQueries } from "@/shared/lib/gsap";
import { Button } from "@/shared/ui/atoms/Button";
import { Container } from "@/shared/ui/atoms/Container";
import { Doodle } from "@/shared/ui/atoms/Doodle";
import { Icon } from "@/shared/ui/atoms/Icon";
import { SectionHeader } from "@/shared/ui/molecules/SectionHeader";
import { JsonLd } from "@/shared/lib/seo/JsonLd";
import { coursesSchema } from "@/shared/lib/seo/schemas";
import { stages } from "../data";
import styles from "./LearningPath.module.css";

/* Road through the 5 stops, right to left (RTL): x = 1080 → 120. */
const ROAD =
  "M1180 70 C 1140 70 1110 70 1080 70 C 1000 70 940 20 840 20 C 740 20 700 110 600 110 C 500 110 460 20 360 20 C 260 20 200 70 120 70 C 80 70 50 70 20 70";
const NODES = [1080, 840, 600, 360, 120];
const NODE_Y = [70, 20, 110, 20, 70];

export function LearningPath() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add(motionQueries, (ctx) => {
        const { reduceMotion, isDesktop } = ctx.conditions as Record<string, boolean>;
        if (reduceMotion) return;

        if (isDesktop) {
          const road = root.current!.querySelector<SVGPathElement>(".road-base")!;
          const tl = gsap.timeline({
            scrollTrigger: { trigger: q("[data-road]")[0], start: "top 80%", end: "top 25%", scrub: 0.8 },
            defaults: { ease: "none" },
          });
          tl.fromTo(q(".road-progress"), { drawSVG: "0% 0%" }, { drawSVG: "0% 100%", duration: 1 }, 0)
            .fromTo(
              q(".road-rocket"),
              { motionPath: { path: road, align: road, alignOrigin: [0.5, 0.5], autoRotate: true, start: 0, end: 0 } },
              { motionPath: { path: road, align: road, alignOrigin: [0.5, 0.5], autoRotate: true, start: 0, end: 1 }, duration: 1 },
              0,
            );
          q(".road-node").forEach((node, i) => {
            tl.fromTo(node, { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.08, ease: "back.out(3)" }, 0.06 + i * 0.21);
          });
        } else {
          gsap.fromTo(
            q("[data-rail-fill]"),
            { scaleY: 0 },
            { scaleY: 1, ease: "none", scrollTrigger: { trigger: q("[data-stages]")[0], start: "top 70%", end: "bottom 60%", scrub: 0.6 } },
          );
        }
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="path" className={styles.section} aria-labelledby="path-title">
      <JsonLd data={coursesSchema(stages.filter((s) => s.key !== "track").map((s) => ({ name: `${s.name} للاطفال`, description: s.summary })))} />
      <Doodle kind="zigzag" color="var(--yellow-400)" size={90} motion="none" style={{ top: "3%", insetInlineStart: "4%" }} parallax={0.3} />
      <Doodle kind="spark" color="var(--lilac-300)" size={28} motion="pulse" style={{ top: "20%", insetInlineEnd: "10%" }} />
      <Container>
        <SectionHeader
          id="path-title"
          eyebrow="المسار التعليمي"
          title={
            <>
              من اول بلوك لحد <span className="hl">الذكاء الاصطناعي</span>
            </>
          }
          subtitle="مسار متدرج، وابنك بيبدا من المرحلة المناسبة لسنه ومستواه. بنحددها مع بعض في الحصة المجانية، والمدد تقريبية وبتختلف حسب مستوى الطفل وسنه."
        />

        <div className={styles.road} data-road aria-hidden>
          <svg viewBox="0 0 1200 130" className={styles.roadSvg}>
            <path className="road-base" d={ROAD} fill="none" stroke="var(--violet-100)" strokeWidth="14" strokeLinecap="round" />
            <path d={ROAD} fill="none" stroke="var(--white)" strokeWidth="2" strokeDasharray="10 14" strokeLinecap="round" />
            <path className="road-progress" d={ROAD} fill="none" stroke="url(#road-grad)" strokeWidth="6" strokeLinecap="round" />
            <defs>
              <linearGradient id="road-grad" x1="1" y1="0" x2="0" y2="0">
                <stop offset="0" stopColor="#ecca13" />
                <stop offset="0.4" stopColor="#7828e7" />
                <stop offset="1" stopColor="#a830a8" />
              </linearGradient>
            </defs>
            {NODES.map((x, i) => (
              <g key={x} className="road-node">
                <circle cx={x} cy={NODE_Y[i]} r="22" fill="var(--white)" stroke="var(--violet-500)" strokeWidth="4" />
                <text x={x} y={NODE_Y[i] + 8} textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--violet-800)" style={{ fontFamily: "var(--font-code)" }}>
                  {i + 1}
                </text>
              </g>
            ))}
            <g className="road-rocket">
              <circle r="16" fill="var(--yellow-400)" />
              <path d="M-7-6 8 0-7 6-4 0Z" fill="var(--violet-800)" />
            </g>
          </svg>
        </div>

        <div className={styles.stages} data-stages>
          <span className={styles.rail} aria-hidden>
            <span className={styles.railFill} data-rail-fill />
          </span>
          <ol role="list" className={styles.list}>
            {stages.map((s, i) => (
              <li key={s.key} className={styles.card} data-reveal="card" style={{ "--stage-color": s.color } as React.CSSProperties}>
                <span className={styles.step} aria-hidden>
                  {i + 1}
                </span>
                <span className={styles.icon} aria-hidden>
                  <Icon name={s.icon} size={28} />
                </span>
                {s.phase ? <span className={styles.phase}>{s.phase}</span> : null}
                <h3 className={styles.name}>
                  {s.name}
                  {s.tagline ? <span className={styles.tagline}>{s.tagline}</span> : null}
                </h3>
                <p className={styles.duration}>
                  <span className={styles.chip}>
                    <Icon name="clock" size={16} />
                    {s.duration}
                  </span>
                  {s.plan ? <span className={styles.plan}>{s.plan}</span> : null}
                </p>
                <p className={styles.summary}>{s.summary}</p>
                {s.note ? <p className={styles.note}>{s.note}</p> : null}
                <ul role="list" className={styles.builds} aria-label="امثلة على اللي بيعمله">
                  {s.builds.map((b) => (
                    <li key={b}>
                      <Icon name="check" size={16} />
                      {b}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>

        <div className={styles.cta} data-reveal="up">
          <Button href="#subscribe" size="lg" icon={<Icon name="arrowLeft" size={22} />}>
            اعرف ابنك يبدا منين
          </Button>
        </div>
      </Container>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { gsap, useGSAP, motionQueries } from "@/shared/lib/gsap";
import { Container } from "@/shared/ui/atoms/Container";
import styles from "./Facts.module.css";

/* Only facts that stay true — no invented student counts. */
const facts = [
  { from: 6, to: 15, label: "سنة، السن اللي بنعلمه" },
  { value: 2, label: "حصة لايف في الاسبوع" },
  { value: 4, label: "مراحل من Scratch للذكاء الاصطناعي" },
  { value: 0, start: 100, label: "جنيه تدفعهم في الحصة الاولى" },
] as const;

export function Facts() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(motionQueries, (ctx) => {
        if ((ctx.conditions as Record<string, boolean>).reduceMotion) return;
        gsap.utils.toArray<HTMLElement>("[data-count]", root.current).forEach((el) => {
          const end = Number(el.dataset.count);
          const start = Number(el.dataset.start ?? 0);
          const obj = { v: start };
          gsap.to(obj, {
            v: end,
            duration: 1.6,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
            onUpdate: () => {
              el.textContent = String(Math.round(obj.v));
            },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className={styles.facts} aria-label="الاكاديمية بالارقام">
      <Container>
        <ul role="list" className={styles.grid}>
          {facts.map((f) => (
            <li key={f.label} className={styles.item} data-reveal="card">
              <span className={styles.value} dir="ltr">
                {"from" in f ? (
                  <>
                    <span data-count={f.from}>{f.from}</span>–<span data-count={f.to}>{f.to}</span>
                  </>
                ) : (
                  <span data-count={f.value} data-start={"start" in f ? f.start : 0}>
                    {f.value}
                  </span>
                )}
              </span>
              <span className={styles.label}>{f.label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/shared/lib/gsap";
import { Container } from "@/shared/ui/atoms/Container";
import { Doodle } from "@/shared/ui/atoms/Doodle";
import { Icon, WhatsAppIcon } from "@/shared/ui/atoms/Icon";
import { SectionHeader } from "@/shared/ui/molecules/SectionHeader";
import { JsonLd } from "@/shared/lib/seo/JsonLd";
import { faqSchema } from "@/shared/lib/seo/schemas";
import { whatsappLink } from "@/shared/config/site";
import { faqs } from "../data";
import styles from "./Faq.module.css";

const INITIAL_OPEN = 0;

export function Faq() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(INITIAL_OPEN);
  useGSAP({ scope: root }); // reverts any running tween on unmount

  // Heights are driven by GSAP only; React never re-renders the inline height after mount.
  function toggle(i: number) {
    const panels = Array.from(root.current?.querySelectorAll<HTMLElement>("[data-panel]") ?? []);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const d = reduce ? 0 : 0.45;
    if (open !== null) gsap.to(panels[open], { height: 0, duration: d, ease: "power3.inOut" });
    if (open !== i) gsap.fromTo(panels[i], { height: 0 }, { height: "auto", duration: d, ease: "power3.out" });
    setOpen(open === i ? null : i);
  }

  return (
    <section ref={root} id="faq" className={styles.section} aria-labelledby="faq-title">
      <JsonLd data={faqSchema(faqs)} />
      <Doodle kind="spark" color="var(--yellow-400)" size={36} motion="pulse" style={{ top: "10%", insetInlineStart: "8%" }} />
      <Doodle kind="ring" color="var(--lilac-300)" size={60} motion="spin" style={{ bottom: "12%", insetInlineEnd: "6%" }} parallax={0.3} />
      <Container className={styles.inner}>
        <div className={styles.side}>
          <SectionHeader
            id="faq-title"
            align="start"
            eyebrow="اسئلة واجوبة"
            title={
              <>
                اكتر حاجات <span className="hl">بتسالوا عليها</span>
              </>
            }
            subtitle="لو سؤالك مش هنا، ابعتلنا على واتساب وهنرد عليك."
          />
          <a className={styles.whatsapp} href={whatsappLink()} target="_blank" rel="noopener noreferrer" data-reveal="up">
            <WhatsAppIcon size={22} />
            اسالنا على واتساب
          </a>
        </div>

        <div className={styles.list}>
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={`${styles.item} ${isOpen ? styles.open : ""}`} data-reveal="card">
                <h3 className={styles.q}>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => toggle(i)}
                  >
                    <span>{f.q}</span>
                    <span className={styles.chev} aria-hidden>
                      <Icon name="chevronDown" size={20} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  className={styles.panel}
                  data-panel
                  style={{ height: i === INITIAL_OPEN ? "auto" : 0 }}
                >
                  <p className={styles.a}>{f.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

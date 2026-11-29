"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/shared/lib/gsap";
import { whatsappLink } from "@/shared/config/site";
import { WhatsAppIcon } from "@/shared/ui/atoms/Icon";
import styles from "./Forms.module.css";

export function SuccessState({ title, text, whatsappText }: { title: string; text: string; whatsappText: string }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap
        .timeline()
        .from(root.current, { scale: 0.9, autoAlpha: 0, duration: 0.5, ease: "back.out(1.6)" })
        .from(".tick-circle", { drawSVG: "0%", duration: 0.6, ease: "power2.inOut" }, 0.1)
        .from(".tick-mark", { drawSVG: "0%", duration: 0.4, ease: "power2.out" }, 0.55)
        .from(".confetti", { scale: 0, y: 20, autoAlpha: 0, stagger: 0.04, ease: "back.out(3)", duration: 0.5, transformOrigin: "50% 50%" }, 0.5);
      root.current?.focus();
    },
    { scope: root },
  );

  return (
    <div ref={root} className={styles.success} role="status" tabIndex={-1}>
      <svg viewBox="0 0 120 120" width="120" height="120" aria-hidden>
        {[
          [18, 30, "#ecca13"],
          [100, 24, "#f8a0f8"],
          [12, 88, "#2fd3a3"],
          [106, 92, "#7828e7"],
          [60, 6, "#ff7a6b"],
        ].map(([x, y, c], i) => (
          <rect key={i} className="confetti" x={Number(x) - 4} y={Number(y) - 4} width="8" height="8" rx="2" fill={String(c)} transform={`rotate(${i * 30} ${x} ${y})`} />
        ))}
        <circle className="tick-circle" cx="60" cy="60" r="38" fill="none" stroke="var(--color-success)" strokeWidth="6" />
        <path className="tick-mark" d="M42 61l12 12 24-26" fill="none" stroke="var(--color-success)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <h3>{title}</h3>
      <p>{text}</p>
      <a href={whatsappLink(whatsappText)} target="_blank" rel="noopener noreferrer" className={styles.successWa}>
        <WhatsAppIcon size={20} />
        كلمنا على واتساب دلوقتي
      </a>
    </div>
  );
}

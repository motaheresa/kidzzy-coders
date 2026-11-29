import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import styles from "./FeatureCard.module.css";

type Tone = "violet" | "yellow" | "lilac" | "mint";

export function FeatureCard({ icon, title, text, tone = "violet", className }: { icon: ReactNode; title: string; text: ReactNode; tone?: Tone; className?: string }) {
  return (
    <article className={cn(styles.card, className)} data-reveal="card">
      <span className={cn(styles.icon, styles[tone])} aria-hidden>
        {icon}
      </span>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.text}>{text}</p>
    </article>
  );
}

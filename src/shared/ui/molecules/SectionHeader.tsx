import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import { Badge } from "../atoms/Badge";
import styles from "./SectionHeader.module.css";

type Props = { eyebrow?: string; title: ReactNode; subtitle?: ReactNode; id?: string; align?: "center" | "start"; className?: string };

/** Eyebrow badge + h2 + subtitle. `id` goes on the h2 so sections can use aria-labelledby. */
export function SectionHeader({ eyebrow, title, subtitle, id, align = "center", className }: Props) {
  return (
    <header className={cn(styles.header, styles[align], className)} data-reveal="up">
      {eyebrow ? <Badge tone="lilac">{eyebrow}</Badge> : null}
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
      {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
    </header>
  );
}

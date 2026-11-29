import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import styles from "./Badge.module.css";

type Tone = "violet" | "yellow" | "lilac" | "white";

export function Badge({ children, tone = "violet", icon, className }: { children: ReactNode; tone?: Tone; icon?: ReactNode; className?: string }) {
  return (
    <span className={cn(styles.badge, styles[tone], className)}>
      {icon}
      {children}
    </span>
  );
}

import type { ElementType, ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import styles from "./Container.module.css";

export function Container({ children, as: Tag = "div", className }: { children: ReactNode; as?: ElementType; className?: string }) {
  return <Tag className={cn(styles.container, className)}>{children}</Tag>;
}

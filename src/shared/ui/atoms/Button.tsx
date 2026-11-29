import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import styles from "./Button.module.css";

type Variant = "primary" | "accent" | "ghost";
type Size = "md" | "lg";

type Common = { variant?: Variant; size?: Size; icon?: ReactNode; children: ReactNode; className?: string };
type AsLink = Common & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type AsButton = Common & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

/** Brand button with the solid "3D" drop shadow. Renders <a> when href is given. */
export function Button(props: AsLink | AsButton) {
  const { variant = "primary", size = "md", icon, children, className, ...rest } = props;
  const classes = cn(styles.button, styles[variant], styles[size], className);
  const content = (
    <>
      <span>{children}</span>
      {icon ? <span className={styles.icon}>{icon}</span> : null}
    </>
  );
  if ("href" in rest && rest.href !== undefined) {
    return (
      <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </a>
    );
  }
  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {content}
    </button>
  );
}

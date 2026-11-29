import type { CSSProperties } from "react";
import { cn } from "@/shared/lib/cn";
import styles from "./Doodle.module.css";

export type DoodleKind = "squiggle" | "dots" | "plus" | "ring" | "triangle" | "spark" | "code" | "braces" | "binary" | "zigzag";
type Motion = "float" | "spin" | "drift" | "pulse" | "none";

type Props = {
  kind: DoodleKind;
  className?: string;
  style?: CSSProperties;
  color?: string;
  size?: number;
  motion?: Motion;
  /** Parallax speed for the global motion controller (e.g. 0.2 moves slower than scroll). */
  parallax?: number;
};

/** Decorative animated SVG used in section backgrounds. Always aria-hidden. */
export function Doodle({ kind, className, style, color = "var(--violet-300)", size = 64, motion = "float", parallax }: Props) {
  const s = { ...style, "--doodle-color": color, width: size, height: size } as CSSProperties;
  // Outer span: position + scroll parallax (GSAP). Inner svg: looping CSS motion. Kept apart so transforms don't fight.
  return (
    <span className={cn(styles.doodle, className)} style={s} data-parallax={parallax} aria-hidden>
      <svg className={styles[motion]} viewBox="0 0 64 64" width="100%" height="100%" fill="none" focusable="false">
        {shapes[kind]}
      </svg>
    </span>
  );
}

const stroke = { stroke: "var(--doodle-color)", strokeWidth: 4, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const shapes: Record<DoodleKind, React.ReactNode> = {
  squiggle: <path data-draw d="M4 40c6-14 12-14 18 0s12 14 18 0 12-14 18 0" {...stroke} />,
  zigzag: <path data-draw d="M4 44 14 22l10 22 10-22 10 22 10-22 6 12" {...stroke} />,
  dots: (
    <g fill="var(--doodle-color)">
      {Array.from({ length: 16 }, (_, i) => (
        <circle key={i} cx={8 + (i % 4) * 16} cy={8 + Math.floor(i / 4) * 16} r="3" />
      ))}
    </g>
  ),
  plus: <path d="M32 12v40M12 32h40" {...stroke} strokeWidth={6} />,
  ring: <circle cx="32" cy="32" r="22" {...stroke} strokeWidth={6} strokeDasharray="6 10" />,
  triangle: <path d="M32 10 56 52H8Z" {...stroke} />,
  spark: <path d="M32 4c2 16 6 22 28 28-22 6-26 12-28 28-2-16-6-22-28-28 22-6 26-12 28-28Z" fill="var(--doodle-color)" />,
  code: <path d="M22 18 8 32l14 14M42 18l14 14-14 14M36 12 28 52" {...stroke} />,
  braces: (
    <path
      d="M24 10c-8 0-8 4-8 10s0 10-8 12c8 2 8 6 8 12s0 10 8 10M40 10c8 0 8 4 8 10s0 10 8 12c-8 2-8 6-8 12s0 10-8 10"
      {...stroke}
    />
  ),
  binary: (
    <text x="32" y="40" textAnchor="middle" fontFamily="var(--font-code)" fontSize="22" fontWeight="700" fill="var(--doodle-color)">
      1010
    </text>
  ),
};

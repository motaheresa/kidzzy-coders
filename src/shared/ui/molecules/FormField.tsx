import type { ReactNode } from "react";
import styles from "./FormField.module.css";

type Props = { id: string; label: string; error?: string; hint?: string; optional?: boolean; children: ReactNode };

/** Label + control + hint/error. The control must use `id` and aria-describedby={`${id}-msg`}. */
export function FormField({ id, label, error, hint, optional, children }: Props) {
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {optional ? <span className={styles.optional}>(اختياري)</span> : null}
      </label>
      {children}
      <p id={`${id}-msg`} className={error ? styles.error : styles.hint} role={error ? "alert" : undefined}>
        {error ?? hint ?? ""}
      </p>
    </div>
  );
}

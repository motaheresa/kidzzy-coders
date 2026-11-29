import Image from "next/image";
import Link from "next/link";
import { site } from "@/shared/config/site";
import styles from "./Logo.module.css";

/** The K mark plus the wordmark, linked to the top of the page. */
export function Logo() {
  return (
    <Link href="/#home" className={styles.logo} aria-label={`${site.nameAr} - الرئيسية`}>
      <Image src="/images/logo-mark.png" alt="" width={44} height={49} priority />
      <span className={styles.word}>
        <span className={styles.name}>Kidzzy Coders</span>
        <span className={styles.sub}>ACADEMY</span>
      </span>
    </Link>
  );
}

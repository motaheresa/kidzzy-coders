import { whatsappLink } from "@/shared/config/site";
import { WhatsAppIcon } from "../atoms/Icon";
import styles from "./WhatsAppFab.module.css";

export function WhatsAppFab() {
  return (
    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={styles.fab} aria-label="كلمنا على واتساب">
      <span className={styles.ring} aria-hidden />
      <WhatsAppIcon size={30} />
    </a>
  );
}

import Link from "next/link";
import { navLinks, site, whatsappLink } from "@/shared/config/site";
import { Container } from "../atoms/Container";
import { Icon, WhatsAppIcon } from "../atoms/Icon";
import styles from "./Footer.module.css";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <svg className={styles.wave} viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
        <path d="M0 40c160 30 320 30 480 0s320-30 480 0 320 30 480 0v40H0Z" fill="currentColor" />
      </svg>
      <Container className={styles.grid}>
        <div className={styles.brand}>
          <p className={styles.name}>{site.nameAr}</p>
          <p className={styles.about}>
            اكاديمية اونلاين بتعلم الاطفال من {site.ages.min} لـ{site.ages.max} سنة البرمجة بطريقة ممتعة، من اول بلوكات Scratch لحد
            Python والمواقع والتطبيقات والذكاء الاصطناعي.
          </p>
          <div className={styles.social}>
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="صفحتنا على فيسبوك">
              <Icon name="facebook" size={20} />
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="واتساب">
              <WhatsAppIcon size={20} />
            </a>
            <a href={`mailto:${site.email}`} aria-label="ابعتلنا ايميل">
              <Icon name="mail" size={20} />
            </a>
          </div>
        </div>

        <nav aria-label="روابط سريعة">
          <p className={styles.heading}>روابط سريعة</p>
          <ul role="list" className={styles.list}>
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/#subscribe">احجز حصة مجانية</Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className={styles.heading}>المسارات</p>
          <ul role="list" className={styles.list}>
            <li>Scratch</li>
            <li>MIT App Inventor</li>
            <li>p5.js</li>
            <li>Python</li>
            <li>المواقع والتطبيقات والذكاء الاصطناعي</li>
          </ul>
        </div>

        <address className={styles.contact}>
          <p className={styles.heading}>كلمنا</p>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={18} />
            <span>واتساب</span>
          </a>
          <a href={`mailto:${site.email}`}>
            <Icon name="mail" size={18} />
            <span>{site.email}</span>
          </a>
        </address>
      </Container>
      <Container className={styles.bottom}>
        <p>
          © {year} {site.name} Academy
        </p>
      </Container>
    </footer>
  );
}

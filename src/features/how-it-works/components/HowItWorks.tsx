import { Container } from "@/shared/ui/atoms/Container";
import { Doodle } from "@/shared/ui/atoms/Doodle";
import { Icon, type IconName } from "@/shared/ui/atoms/Icon";
import { SectionHeader } from "@/shared/ui/molecules/SectionHeader";
import styles from "./HowItWorks.module.css";

const steps: { icon: IconName; title: string; text: string }[] = [
  { icon: "calendar", title: "سجل في دقيقتين", text: "اكتب اسمك ورقمك وسن ابنك، وفريقنا هيكلمك على واتساب يحدد معاك ميعاد." },
  { icon: "laptop", title: "حصة تجريبية مجانا", text: "حصة تعارف لايف، ابنك بيجرب فيها ويعمل حاجة صغيرة، ومن غير اي امتحان." },
  { icon: "rocket", title: "يبدا الرحلة", text: "بنحط ابنك في جروب مناسب لسنه ومستواه، ويبدا يبني العابه وتطبيقاته." },
];

export function HowItWorks() {
  return (
    <section id="how" className={styles.section} aria-labelledby="how-title">
      <Doodle kind="code" color="var(--violet-200)" size={70} motion="float" style={{ bottom: "10%", insetInlineEnd: "5%" }} parallax={0.4} />
      <Container>
        <SectionHeader id="how-title" eyebrow="ازاي نبدا؟" title={<>3 خطوات <span className="hl">بس</span></>} />
        <ol role="list" className={styles.steps}>
          {steps.map((s, i) => (
            <li key={s.title} className={styles.step} data-reveal="card">
              <span className={styles.num} aria-hidden>
                0{i + 1}
              </span>
              <span className={styles.icon} aria-hidden>
                <Icon name={s.icon} size={30} />
              </span>
              <h3 className={styles.title}>{s.title}</h3>
              <p className={styles.text}>{s.text}</p>
              {i < steps.length - 1 ? (
                <svg className={styles.arrow} viewBox="0 0 120 40" aria-hidden>
                  <path data-draw d="M116 20C80 0 40 40 6 18" fill="none" stroke="var(--violet-300)" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 0" />
                  <path d="m14 10-9 8 11 5" fill="none" stroke="var(--violet-300)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : null}
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

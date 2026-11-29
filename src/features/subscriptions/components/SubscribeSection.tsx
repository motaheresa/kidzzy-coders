import { Container } from "@/shared/ui/atoms/Container";
import { Doodle } from "@/shared/ui/atoms/Doodle";
import { Icon, type IconName } from "@/shared/ui/atoms/Icon";
import { ParentForm } from "./ParentForm";
import styles from "./SubscribeSection.module.css";

/* What happens after the form is sent (replaces a separate "how it works" section). */
const next: { icon: IconName; title: string; text: string }[] = [
  { icon: "calendar", title: "نكلمك على واتساب", text: "فريقنا بيكلمك عشان نتعرف ونحدد ميعاد يناسبكم." },
  { icon: "laptop", title: "حصة تجريبية مجانا", text: "حصة تعارف لايف، ابنك بيجرب فيها ومن غير اي امتحان." },
  { icon: "rocket", title: "يبدا الرحلة", text: "في جروب مناسب لسنه ومستواه، طفلين او 3 بس." },
];

export function SubscribeSection() {
  return (
    <section id="subscribe" className={styles.section} aria-labelledby="subscribe-title">
      <Container>
        <div className={styles.panel} data-reveal="scale">
          <div className={styles.info}>
            <Doodle kind="code" color="rgb(255 255 255 / 0.18)" size={90} motion="float" style={{ top: "6%", insetInlineEnd: "6%" }} />
            <Doodle kind="spark" color="var(--yellow-400)" size={26} motion="pulse" style={{ bottom: "14%", insetInlineEnd: "12%" }} />
            <p className={styles.kicker}>اشترك دلوقتي</p>
            <h2 id="subscribe-title" className={styles.title}>
              احجز الحصة الاولى <span>مجانا</span>
            </h2>
            <p className={styles.lead}>سيب بياناتك، وده اللي هيحصل بعدها:</p>
            <ol role="list" className={styles.perks}>
              {next.map((p, i) => (
                <li key={p.title}>
                  <span aria-hidden>
                    <Icon name={p.icon} size={20} />
                  </span>
                  <div>
                    <strong>
                      {i + 1}. {p.title}
                    </strong>
                    <p>{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className={styles.formCard}>
            <ParentForm />
          </div>
        </div>
      </Container>
    </section>
  );
}

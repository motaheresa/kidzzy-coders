import { Container } from "@/shared/ui/atoms/Container";
import { Doodle } from "@/shared/ui/atoms/Doodle";
import { Icon, type IconName } from "@/shared/ui/atoms/Icon";
import { site } from "@/shared/config/site";
import { ParentForm } from "./ParentForm";
import styles from "./SubscribeSection.module.css";

const perks: { icon: IconName; text: string }[] = [
  { icon: "award", text: "الحصة الاولى مجانا ومن غير التزام" },
  { icon: "users", text: "جروب صغير مناسب لسن ابنك ومستواه" },
  { icon: "calendar", text: "حصتين في الاسبوع في مواعيد تناسبكم" },
  { icon: "wallet", text: "اشتراك شهري، ومفيش باكدجات بتلزمك" },
];

export function SubscribeSection() {
  return (
    <section id="subscribe" className={styles.section} aria-labelledby="subscribe-title">
      <Container>
        <div className={styles.panel} data-reveal="scale">
          <div className={styles.info}>
            <Doodle kind="code" color="rgb(255 255 255 / 0.18)" size={90} motion="float" style={{ top: "6%", insetInlineEnd: "6%" }} />
            <Doodle kind="spark" color="var(--yellow-400)" size={26} motion="pulse" style={{ bottom: "14%", insetInlineEnd: "12%" }} />
            <Doodle kind="binary" color="rgb(248 160 248 / 0.3)" size={80} motion="drift" style={{ top: "38%", insetInlineStart: "6%" }} />
            <p className={styles.kicker}>اشترك دلوقتي</p>
            <h2 id="subscribe-title" className={styles.title}>
              احجز الحصة الاولى <span>مجانا</span>
            </h2>
            <p className={styles.lead}>سيب بياناتك وفريقنا هيكلمك على واتساب يحدد معاك ميعاد يناسبكم.</p>
            <ul role="list" className={styles.perks}>
              {perks.map((p) => (
                <li key={p.text}>
                  <span>
                    <Icon name={p.icon} size={20} />
                  </span>
                  {p.text}
                </li>
              ))}
            </ul>
            <a className={styles.call} href={`tel:${site.phoneIntl}`}>
              <Icon name="phone" size={18} />
              او كلمنا: <span dir="ltr">{site.phone}</span>
            </a>
          </div>
          <div className={styles.formCard}>
            <ParentForm />
          </div>
        </div>
      </Container>
    </section>
  );
}

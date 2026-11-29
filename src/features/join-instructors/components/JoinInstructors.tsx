import { Container } from "@/shared/ui/atoms/Container";
import { Doodle } from "@/shared/ui/atoms/Doodle";
import { Icon, type IconName } from "@/shared/ui/atoms/Icon";
import { SectionHeader } from "@/shared/ui/molecules/SectionHeader";
import { InstructorForm } from "@/features/subscriptions";
import styles from "./JoinInstructors.module.css";

const perks: { icon: IconName; title: string; text: string }[] = [
  { icon: "home", title: "من بيتك", text: "كل الحصص اونلاين، فمحتاج بس مكان هادي ونت ثابت." },
  { icon: "clock", title: "مواعيد مرنة", text: "بتختار المواعيد اللي تناسبك مع جدول الجروبات." },
  { icon: "presentation", title: "منهج جاهز", text: "كل سيشن ليها presentation جاهزة وتمارين، فمش هتحضر من الصفر." },
  { icon: "users", title: "جروبات صغيرة", text: "عدد قليل في كل جروب، فتقدر تهتم بكل طفل." },
];

const steps = ["تبعت الفورم", "مكالمة تعارف", "حصة تجريبية", "تبدا معانا"];

export function JoinInstructors() {
  return (
    <section id="teach" className={styles.section} aria-labelledby="teach-title">
      <Doodle kind="triangle" color="var(--yellow-400)" size={40} motion="drift" style={{ top: "8%", insetInlineStart: "10%" }} parallax={0.3} />
      <Doodle kind="squiggle" color="var(--violet-200)" size={90} motion="none" style={{ bottom: "10%", insetInlineEnd: "3%" }} />
      <Container>
        <SectionHeader
          id="teach-title"
          eyebrow="انضم لفريقنا"
          title={
            <>
              بتحب البرمجة والاطفال؟ <span className="hl">درّس معانا</span>
            </>
          }
          subtitle="بندور على مدرسين بيعرفوا يشرحوا ببساطة وصبر، في Scratch وMIT App Inventor وPython والمواقع والذكاء الاصطناعي."
        />
        <div className={styles.layout}>
          <div className={styles.side}>
            <ul role="list" className={styles.perks}>
              {perks.map((p) => (
                <li key={p.title} data-reveal="card">
                  <span className={styles.icon} aria-hidden>
                    <Icon name={p.icon} size={24} />
                  </span>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className={styles.process} data-reveal="up">
              <p className={styles.processTitle}>خطوات التقديم</p>
              <ol role="list">
                {steps.map((s, i) => (
                  <li key={s}>
                    <span>{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
              <p className={styles.req}>
                <Icon name="laptop" size={18} />
                محتاج لابتوب ونت ثابت وكاميرا ومايك.
              </p>
            </div>
          </div>
          <div className={styles.formCard} data-reveal="up">
            <InstructorForm />
          </div>
        </div>
      </Container>
    </section>
  );
}

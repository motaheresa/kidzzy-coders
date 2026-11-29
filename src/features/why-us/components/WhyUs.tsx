import { Container } from "@/shared/ui/atoms/Container";
import { Doodle } from "@/shared/ui/atoms/Doodle";
import { Icon } from "@/shared/ui/atoms/Icon";
import { FeatureCard } from "@/shared/ui/molecules/FeatureCard";
import { SectionHeader } from "@/shared/ui/molecules/SectionHeader";
import styles from "./WhyUs.module.css";

const reasons = [
  { icon: "users", tone: "violet", title: "جروب صغير واهتمام بكل طفل", text: "عدد قليل في كل جروب، فالمدرس بيتابع كل طفل بنفسه وبيعرف هو فين بالظبط." },
  { icon: "brain", tone: "lilac", title: "بيتعلم يفكر مش يحفظ", text: "بنركز على التفكير المنطقي وحل المشاكل، فاللي بيتعلمه بينفعه في المدرسة وفي حياته." },
  { icon: "gamepad", tone: "yellow", title: "بيصنع العابه بايده", text: "من اول حصة ابنك بيبني حاجة يقدر يلعبها ويوريها لصحابه، فبيفضل متحمس." },
  { icon: "sparkles", tone: "mint", title: "الذكاء الاصطناعي صح", text: "في زمن الAI بيتعلم يستخدمه كاداة تساعده، بدل ما يعتمد عليه ويبطل يفكر." },
  { icon: "award", tone: "violet", title: "متابعة واختبار وشهادة", text: "بعد كل ليفل مراجعة وورشة حل مشاكل واختبار انتقال، وبعدها شهادة تفرحه." },
  { icon: "wallet", tone: "yellow", title: "اشتراك شهري من غير التزام", text: "بتدفع كل شهر بشهره، ومفيش باكدجات بتلزمك بكذا شهر قبل ما تشوف النتيجة." },
] as const;

export function WhyUs() {
  return (
    <section id="why" className={styles.section} aria-labelledby="why-title">
      <Doodle kind="braces" color="var(--violet-200)" size={80} motion="float" style={{ top: "12%", insetInlineEnd: "4%" }} parallax={0.3} />
      <Doodle kind="dots" color="var(--lilac-300)" size={72} motion="none" style={{ bottom: "8%", insetInlineStart: "3%" }} parallax={0.2} />
      <Container>
        <SectionHeader
          id="why-title"
          eyebrow="ليه كيدزي كودرز؟"
          title={
            <>
              مش مجرد كورس، دي <span className="hl">رحلة</span> بيحبها ابنك
            </>
          }
          subtitle="كل حاجة عندنا معمولة عشان الطفل يحب البرمجة ويكمل فيها، وانت تشوف النتيجة بعينك."
        />
        <div className={styles.grid}>
          {reasons.map((r) => (
            <FeatureCard key={r.title} icon={<Icon name={r.icon} size={28} />} tone={r.tone} title={r.title} text={r.text} />
          ))}
        </div>
      </Container>
    </section>
  );
}

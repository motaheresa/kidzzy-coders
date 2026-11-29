import { Container } from "@/shared/ui/atoms/Container";
import { Doodle } from "@/shared/ui/atoms/Doodle";
import { Icon, type IconName } from "@/shared/ui/atoms/Icon";
import { FeatureCard } from "@/shared/ui/molecules/FeatureCard";
import { SectionHeader } from "@/shared/ui/molecules/SectionHeader";
import styles from "./WhyUs.module.css";

/* The three reasons that set the academy apart, shown big. */
const highlights: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "route",
    title: "رحلة تعليمية كاملة",
    text: "مش كورس وخلاص. ابنك بيمشي في مسار متدرج ليفل بليفل، من اول بلوك في Scratch لحد Python والتخصص اللي يحبه.",
  },
  {
    icon: "trophy",
    title: "مسابقات وجوايز",
    text: "بنعمل مسابقات برمجة لطلابنا، فبيراجعوا ويتحمسوا ويقيسوا مستواهم ويكسبوا جوايز.",
  },
  {
    icon: "medal",
    title: "بنرشح طلابنا لمسابقات على مستوى مصر",
    text: "الطلاب المتميزين بنجهزهم ونرشحهم لمسابقات البرمجة على مستوى الجمهورية.",
  },
];

const reasons = [
  { icon: "users", tone: "violet", title: "طفلين او 3 بس في الجروب", text: "المدرس بيتابع كل طفل بنفسه وبيعرف هو فين بالظبط." },
  { icon: "brain", tone: "lilac", title: "بيتعلم يفكر مش يحفظ", text: "بنركز على التفكير المنطقي وحل المشاكل، فاللي بيتعلمه بينفعه في المدرسة وفي حياته." },
  { icon: "award", tone: "yellow", title: "اختبار وشهادة كل ليفل", text: "مراجعة وورشة حل مشاكل واختبار انتقال، وبعدها شهادة تفرحه." },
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
              مش مجرد كورس، دي <span className="hl">رحلة</span> بيكملها ابنك
            </>
          }
        />
        <ul role="list" className={styles.highlights}>
          {highlights.map((h, i) => (
            <li key={h.title} className={styles.highlight} data-reveal="card">
              <span className={styles.num} aria-hidden>
                0{i + 1}
              </span>
              <span className={styles.hIcon} aria-hidden>
                <Icon name={h.icon} size={32} />
              </span>
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </li>
          ))}
        </ul>
        <div className={styles.grid}>
          {reasons.map((r) => (
            <FeatureCard key={r.title} icon={<Icon name={r.icon} size={26} />} tone={r.tone} title={r.title} text={r.text} />
          ))}
        </div>
      </Container>
    </section>
  );
}

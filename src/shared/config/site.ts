/** Stable facts about the academy, used across the page, SEO and JSON-LD. */
export const site = {
  name: "Kidzzy Coders",
  nameAr: "كيدزي كودرز",
  shortName: "KC Academy",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://kidzzy-coders.com").replace(/\/$/, ""),
  title: "كيدزي كودرز | تعليم البرمجة للاطفال اونلاين من 6 لـ15 سنة",
  description:
    "اكاديمية كيدزي كودرز بتعلم ولادك البرمجة اونلاين في حصص لايف وجروبات من طفلين او 3 بس، من Scratch وMIT App Inventor وp5.js لحد Python والمواقع والتطبيقات والذكاء الاصطناعي. الحصة الاولى مجانا.",
  locale: "ar_EG",
  whatsapp: "201034957234",
  email: "kidzzycoders.eg@gmail.com",
  facebook: "https://www.facebook.com/profile.php?id=61576895593279",
  ages: { min: 6, max: 15 },
} as const;

export const whatsappLink = (text = "اهلا، عايز استفسر عن كورسات البرمجة للاطفال") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

/* Hrefs start with "/" so they also work from other pages (e.g. /join). */
export const navLinks = [
  { href: "/#home", label: "الرئيسية" },
  { href: "/#path", label: "المسار" },
  { href: "/#projects", label: "شغل طلابنا" },
  { href: "/#faq", label: "اسئلة شائعة" },
  { href: "/join", label: "انضم كمدرس" },
] as const;

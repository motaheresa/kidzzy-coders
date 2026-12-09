import type { IconName } from "@/shared/ui/atoms/Icon";

export type Stage = {
  key: string;
  name: string;
  icon: IconName;
  color: string;
  summary: string;
  /** Course length shown on the card, as set by the academy (approximate). */
  duration: string;
  plan?: string;
  /** Short name parents see under the course name. */
  tagline?: string;
  /** Which part of the path this stage belongs to. */
  phase?: string;
  /** Extra line under the summary, e.g. who can skip the stage. */
  note?: string;
  builds: string[];
};

/* The stage a child starts from is decided in the free trial session, by age and level. */
export const stages: Stage[] = [
  {
    key: "scratch",
    name: "Scratch",
    icon: "puzzle",
    color: "var(--yellow-400)",
    summary: "بيبرمج بالبلوكات ويتعلم يفكر زي المبرمج، من غير ما يكتب ولا سطر كود.",
    duration: "حوالي 4 شهور",
    plan: "4 ليفلات · 36 سيشن",
    phase: "مرحلة تمهيدية",
    builds: ["العاب منصات ومتاهات", "قصص متحركة", "العاب تجميع ونقط"],
  },
  {
    key: "mit",
    name: "MIT App Inventor",
    icon: "smartphone",
    color: "var(--mint-400)",
    summary: "بيعمل تطبيقات موبايل حقيقية ويجربها على تليفونه بنفسه.",
    duration: "حوالي شهرين",
    plan: "3 ليفلات · 27 سيشن",
    phase: "مرحلة تمهيدية",
    builds: ["تطبيق كويز", "الة حاسبة", "العاب موبايل بسيطة"],
  },
  {
    key: "p5",
    name: "p5.js",
    tagline: "ارسم والعب بالكود",
    icon: "gamepad",
    color: "var(--coral-400)",
    summary: "اول كود حقيقي بالJavaScript: بيرسم ويحرك ويعمل العابه وبيشوف نتيجة الكود قدامه على طول.",
    duration: "حوالي شهرين",
    plan: "2 ليفل · 18 سيشن",
    phase: "مرحلة تمهيدية",
    note: "من 13 سنة ممكن يعديها ويدخل Python بعد اختبار بسيط.",
    builds: ["لعبة اصطاد النجمة", "رسم وانيميشن بالكود", "لعبة تفادى النيازك"],
  },
  {
    key: "python",
    name: "Python",
    icon: "code",
    color: "var(--sky-400)",
    summary: "اول لغة برمجة حقيقية: بيكتب كود بايده ويرسم بالturtle ويبني العاب.",
    duration: "حوالي 6 شهور",
    plan: "4 ليفلات · 50 سيشن + مسابقات",
    phase: "اساسيات البرمجة",
    builds: ["لعبة خمن الرقم", "رسومات بالturtle", "لعبة الثعبان"],
  },
  {
    key: "track",
    name: "التخصص",
    icon: "rocket",
    color: "var(--lilac-300)",
    summary: "بيختار المجال اللي بيحبه ويتعمق فيه بمشاريع اكبر.",
    duration: "المدة حسب المجال",
    builds: ["مواقع", "تطبيقات", "ذكاء اصطناعي"],
  },
];

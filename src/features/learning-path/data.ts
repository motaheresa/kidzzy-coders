import type { IconName } from "@/shared/ui/atoms/Icon";

export type Stage = {
  key: string;
  name: string;
  icon: IconName;
  color: string;
  summary: string;
  /** Length shown on the card. Each level = 6 sessions + review + workshop + test = 9 sessions, at 2 sessions a week. */
  duration: string;
  plan?: string;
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
    duration: "حوالي 4 شهور ونص",
    plan: "4 ليفلات · 36 سيشن",
    builds: ["العاب منصات ومتاهات", "قصص متحركة", "العاب تجميع ونقط"],
  },
  {
    key: "mit",
    name: "MIT App Inventor",
    icon: "smartphone",
    color: "var(--mint-400)",
    summary: "بيعمل تطبيقات موبايل حقيقية ويجربها على تليفونه بنفسه.",
    duration: "حوالي 3 شهور ونص",
    plan: "3 ليفلات · 27 سيشن",
    builds: ["تطبيق كويز", "الة حاسبة", "العاب موبايل بسيطة"],
  },
  {
    key: "python",
    name: "Python",
    icon: "code",
    color: "var(--sky-400)",
    summary: "اول لغة برمجة حقيقية: بيكتب كود بايده ويرسم بالturtle ويبني العاب.",
    duration: "حوالي 4 شهور ونص",
    plan: "4 ليفلات · 36 سيشن",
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

import type { IconName } from "@/shared/ui/atoms/Icon";

export type Stage = {
  key: string;
  name: string;
  icon: IconName;
  color: string;
  summary: string;
  /** Course length shown on the card, as set by the academy. */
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
    duration: "4 شهور",
    plan: "4 ليفلات · 36 سيشن",
    builds: ["العاب منصات ومتاهات", "قصص متحركة", "العاب تجميع ونقط"],
  },
  {
    key: "mit",
    name: "MIT App Inventor",
    icon: "smartphone",
    color: "var(--mint-400)",
    summary: "بيعمل تطبيقات موبايل حقيقية ويجربها على تليفونه بنفسه.",
    duration: "شهرين",
    plan: "3 ليفلات · 27 سيشن",
    builds: ["تطبيق كويز", "الة حاسبة", "العاب موبايل بسيطة"],
  },
  {
    key: "python",
    name: "Python",
    icon: "code",
    color: "var(--sky-400)",
    summary: "اول لغة برمجة حقيقية: بيكتب كود بايده ويرسم بالturtle ويبني العاب.",
    duration: "6 شهور",
    plan: "4 ليفلات · 50 سيشن + مسابقات",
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

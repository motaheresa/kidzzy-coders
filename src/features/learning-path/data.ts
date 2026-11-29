import type { IconName } from "@/shared/ui/atoms/Icon";

export type Stage = {
  key: string;
  name: string;
  ages: string;
  icon: IconName;
  color: string;
  summary: string;
  builds: string[];
};

/* Entry point depends on age: 6–9 starts with Scratch, 10–12 with MIT App Inventor, 13+ with Python. */
export const stages: Stage[] = [
  {
    key: "scratch",
    name: "Scratch",
    ages: "من 6 لـ9 سنين",
    icon: "puzzle",
    color: "var(--yellow-400)",
    summary: "بيبرمج بالبلوكات ويتعلم يفكر زي المبرمج، من غير ما يكتب ولا سطر كود.",
    builds: ["العاب منصات ومتاهات", "قصص متحركة", "العاب تجميع ونقط"],
  },
  {
    key: "mit",
    name: "MIT App Inventor",
    ages: "من 10 لـ12 سنة",
    icon: "smartphone",
    color: "var(--mint-400)",
    summary: "بيعمل تطبيقات موبايل حقيقية ويجربها على تليفونه بنفسه.",
    builds: ["تطبيق كويز", "الة حاسبة", "العاب موبايل بسيطة"],
  },
  {
    key: "python",
    name: "Python",
    ages: "من 13 سنة",
    icon: "code",
    color: "var(--sky-400)",
    summary: "اول لغة برمجة حقيقية: بيكتب كود بايده ويرسم بالturtle ويبني العاب.",
    builds: ["لعبة خمن الرقم", "رسومات بالturtle", "لعبة الثعبان"],
  },
  {
    key: "track",
    name: "التخصص",
    ages: "بعد Python",
    icon: "rocket",
    color: "var(--lilac-300)",
    summary: "بيختار المجال اللي بيحبه ويتعمق فيه بمشاريع اكبر.",
    builds: ["مواقع", "تطبيقات", "ذكاء اصطناعي"],
  },
];

import type { IconName } from "@/shared/ui/atoms/Icon";

export type Stage = {
  key: string;
  name: string;
  icon: IconName;
  color: string;
  summary: string;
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
    builds: ["العاب منصات ومتاهات", "قصص متحركة", "العاب تجميع ونقط"],
  },
  {
    key: "mit",
    name: "MIT App Inventor",
    icon: "smartphone",
    color: "var(--mint-400)",
    summary: "بيعمل تطبيقات موبايل حقيقية ويجربها على تليفونه بنفسه.",
    builds: ["تطبيق كويز", "الة حاسبة", "العاب موبايل بسيطة"],
  },
  {
    key: "python",
    name: "Python",
    icon: "code",
    color: "var(--sky-400)",
    summary: "اول لغة برمجة حقيقية: بيكتب كود بايده ويرسم بالturtle ويبني العاب.",
    builds: ["لعبة خمن الرقم", "رسومات بالturtle", "لعبة الثعبان"],
  },
  {
    key: "track",
    name: "التخصص",
    icon: "rocket",
    color: "var(--lilac-300)",
    summary: "بيختار المجال اللي بيحبه ويتعمق فيه بمشاريع اكبر.",
    builds: ["مواقع", "تطبيقات", "ذكاء اصطناعي"],
  },
];

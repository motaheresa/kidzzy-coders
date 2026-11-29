export type Project = {
  src: string;
  file: string;
  title: string;
  tool: "Scratch" | "Python";
  idea: string;
  alt: string;
};

/* Screenshots of games built by students in the sessions. `idea` = what building it teaches. */
export const projects: Project[] = [
  { src: "/images/projects/platformer.webp", file: "platformer.sb3", title: "لعبة منصات", tool: "Scratch", idea: "الجاذبية والقفز والحركة بالكيبورد", alt: "لعبة منصات فيها قطة بتنط على الارض معمولة بسكراتش" },
  { src: "/images/projects/dino-catch.webp", file: "hungry-dino.sb3", title: "الديناصور الجعان", tool: "Scratch", idea: "حاجات بتقع عشوائي، وعداد نقط وصحة", alt: "لعبة ديناصور بيمسك التفاح وبيعد النقط معمولة بسكراتش" },
  { src: "/images/projects/key-maze.webp", file: "key-maze.sb3", title: "متاهة المفتاح", tool: "Scratch", idea: "الاصطدام بالحيطان، ومفتاح بيفتح المرحلة", alt: "لعبة متاهة لازم تجيب فيها المفتاح معمولة بسكراتش" },
  { src: "/images/projects/monkey-catch.webp", file: "monkey.sb3", title: "القرد والسمكة", tool: "Scratch", idea: "التحكم في الشخصية وجمع النقط", alt: "لعبة قرد بيمسك السمك ويجمع نقط معمولة بسكراتش" },
  { src: "/images/projects/maze.webp", file: "yellow-maze.sb3", title: "المتاهة الصفرا", tool: "Scratch", idea: "الحركة بالاسهم واكتشاف الحيطان بالالوان", alt: "لعبة متاهة صفرا معمولة بسكراتش" },
  { src: "/images/projects/bouncing-ball.webp", file: "bounce.sb3", title: "الكورة النطاطة", tool: "Scratch", idea: "الارتداد وعدد المحاولات", alt: "لعبة كورة بتنط والقطة بتتفاداها معمولة بسكراتش" },
  { src: "/images/projects/snake.webp", file: "snake.py", title: "لعبة الثعبان", tool: "Python", idea: "الlists والloops وحساب النقط", alt: "لعبة الثعبان الكلاسيكية مكتوبة بلغة بايثون" },
  { src: "/images/projects/calculator.webp", file: "calculator.py", title: "الة حاسبة", tool: "Python", idea: "واجهة رسومية بزراير وعمليات حسابية", alt: "الة حاسبة بواجهة رسومية مكتوبة بلغة بايثون" },
  { src: "/images/projects/space-invaders.webp", file: "space.py", title: "غزو الفضاء", tool: "Python", idea: "الحركة والضرب والاعداء", alt: "لعبة سفينة فضاء بتضرب الاعداء مكتوبة بلغة بايثون" },
];

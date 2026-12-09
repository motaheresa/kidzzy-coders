import { z } from "zod";

/*
 * Shared by the forms (client) and the route handler (server),
 * so both validate with exactly the same rules and messages.
 */

const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";
const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

/** Converts Arabic/Persian digits to Latin and drops spaces, dashes and brackets. */
export function normalizePhone(raw: string): string {
  return raw
    .replace(/[٠-٩]/g, (d) => String(ARABIC_DIGITS.indexOf(d)))
    .replace(/[۰-۹]/g, (d) => String(PERSIAN_DIGITS.indexOf(d)))
    .replace(/[\s\-().]/g, "");
}

const phone = z
  .string()
  .trim()
  .transform(normalizePhone)
  .refine((v) => /^(\+?20|0)?1[0125]\d{8}$/.test(v) || /^\+\d{8,15}$/.test(v), {
    message: "اكتب رقم موبايل صحيح، مثلا 01012345678",
  });

const name = z.string().trim().min(2, "اكتب الاسم").max(80, "الاسم طويل شوية");

/** Hidden honeypot field: real people leave it empty. */
const honeypot = z.string().max(0).optional();

const tracking = z
  .object({
    utm_source: z.string().max(100).optional(),
    utm_medium: z.string().max(100).optional(),
    utm_campaign: z.string().max(150).optional(),
    utm_content: z.string().max(150).optional(),
    fbclid: z.string().max(300).optional(),
    page: z.string().max(300).optional(),
  })
  .optional();

export const AGES = Array.from({ length: 10 }, (_, i) => i + 6); // 6..15

export const PREFERRED_TIMES = {
  morning: "الصبح",
  afternoon: "بعد الضهر",
  evening: "بالليل",
} as const;

export const parentSchema = z.object({
  type: z.literal("parent"),
  parentName: name,
  phone,
  childAge: z.coerce
    .number({ message: "اختار سن ابنك" })
    .int()
    .min(6, "اختار سن ابنك")
    .max(15, "اختار سن ابنك"),
  preferredTime: z.enum(Object.keys(PREFERRED_TIMES) as [keyof typeof PREFERRED_TIMES], { message: "اختار الوقت المناسب" }),
  website: honeypot,
  tracking,
});

export const TRACKS = {
  scratch: "Scratch",
  mit: "MIT App Inventor",
  p5: "p5.js",
  python: "Python",
  web: "مواقع",
  ai: "ذكاء اصطناعي",
} as const;

export const EXPERIENCE = {
  lt1: "اقل من سنة",
  "1to3": "من سنة لـ3",
  gt3: "اكتر من 3 سنين",
} as const;

/** The instructor hourly rate shown in step 2; the applicant must accept it. */
export const INSTRUCTOR_RATE = { oneHour: 65, twoHours: 130 } as const;

const optionalUrl = z
  .string()
  .trim()
  .max(300)
  .refine((v) => v === "" || /^https?:\/\/\S+$/i.test(v), "اكتب لينك صحيح يبدا بhttps")
  .optional();

/** Step 1: who you are. */
export const instructorStep1Schema = z.object({
  fullName: name,
  phone,
  email: z.string().trim().email("اكتب ايميل صحيح").max(120),
  tracks: z.array(z.enum(Object.keys(TRACKS) as [keyof typeof TRACKS])).min(1, "اختار مسار واحد على الاقل"),
  experience: z.enum(Object.keys(EXPERIENCE) as [keyof typeof EXPERIENCE], { message: "اختار سنين الخبرة" }),
  cvUrl: optionalUrl,
});

/** Step 2: the rate and a sample of your teaching. */
export const instructorStep2Schema = z.object({
  rateAccepted: z.literal(true, { message: "لازم توافق على السعر عشان تقدر تقدم" }),
  hasRecording: z.enum(["yes", "no"]).optional(),
  videoUrl: optionalUrl,
  about: z.string().trim().max(800, "التعليق طويل شوية").optional(),
});

export const instructorSchema = z.object({
  type: z.literal("instructor"),
  ...instructorStep1Schema.shape,
  ...instructorStep2Schema.shape,
  website: honeypot,
  tracking,
});

export const subscriptionSchema = z.discriminatedUnion("type", [parentSchema, instructorSchema]);

export type ParentInput = z.input<typeof parentSchema>;
export type InstructorInput = z.input<typeof instructorSchema>;
export type Subscription = z.output<typeof subscriptionSchema>;

/** Flattens zod issues to { field: firstMessage }. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

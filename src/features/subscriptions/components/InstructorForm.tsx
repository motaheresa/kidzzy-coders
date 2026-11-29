"use client";

import { useRef, useState, type FormEvent } from "react";
import { gsap, useGSAP } from "@/shared/lib/gsap";
import { Button } from "@/shared/ui/atoms/Button";
import { Input, Select, Textarea } from "@/shared/ui/atoms/Field";
import { Icon } from "@/shared/ui/atoms/Icon";
import { FormField } from "@/shared/ui/molecules/FormField";
import { cn } from "@/shared/lib/cn";
import { EXPERIENCE, INSTRUCTOR_RATE, TRACKS, instructorSchema, instructorStep1Schema } from "../lib/schema";
import { useSubscriptionForm } from "../hooks/useSubscriptionForm";
import { Honeypot } from "./Honeypot";
import { SuccessState } from "./SuccessState";
import styles from "./Forms.module.css";

type Values = {
  fullName: string;
  phone: string;
  email: string;
  tracks: string[];
  experience: string;
  cvUrl: string;
  rateAccepted: boolean;
  hasRecording: "" | "yes" | "no";
  videoUrl: string;
  about: string;
};

const initial: Values = {
  fullName: "",
  phone: "",
  email: "",
  tracks: [],
  experience: "",
  cvUrl: "",
  rateAccepted: false,
  hasRecording: "",
  videoUrl: "",
  about: "",
};

const STEPS = ["بياناتك", "السعر والفيديو"];

/** Two-step instructor application. Step 1 is validated before step 2 opens; the server validates everything again. */
export function InstructorForm() {
  const root = useRef<HTMLFormElement>(null);
  const [step, setStep] = useState(0);
  const [v, setV] = useState<Values>(initial);
  const { status, errors, message, submit, check, clearError } = useSubscriptionForm(instructorSchema);
  useGSAP({ scope: root }); // reverts running tweens on unmount

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setV((prev) => ({ ...prev, [key]: value }));
    clearError(key);
  };
  const a11y = (field: string) => ({ "aria-invalid": errors[field] ? true : undefined, "aria-describedby": `${field}-msg` });

  function go(to: number) {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dir = to > step ? -1 : 1; // RTL: the next step comes in from the left
    if (reduce) {
      setStep(to);
      return;
    }
    gsap.to("[data-step]", {
      x: 40 * -dir,
      autoAlpha: 0,
      duration: 0.25,
      ease: "power2.in",
      onComplete: () => {
        setStep(to);
        requestAnimationFrame(() => {
          gsap.fromTo("[data-step]", { x: 40 * dir, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.4, ease: "power3.out" });
          root.current?.querySelector<HTMLElement>("[data-step] input, [data-step] select")?.focus({ preventScroll: true });
        });
      },
    });
    root.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (status === "success") {
    return (
      <SuccessState
        title="طلبك وصلنا!"
        text="هنراجع طلبك ونكلمك على واتساب لو في مكان مناسب ليك، عشان نحدد مقابلة وحصة تجريبية."
        whatsappText="اهلا، انا قدمت كمدرس من الموقع"
      />
    );
  }

  const next = () => {
    if (check(instructorStep1Schema, v)) go(1);
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (step === 0) return next();
    const website = new FormData(e.currentTarget).get("website");
    void submit({ type: "instructor", ...v, hasRecording: v.hasRecording || undefined, website });
  };

  return (
    <form ref={root} className={styles.form} onSubmit={onSubmit} noValidate aria-describedby="instructor-form-msg">
      <Honeypot />

      <ol className={styles.stepper} aria-label="خطوات التقديم">
        {STEPS.map((label, i) => (
          <li key={label} className={cn(styles.stepDot, i <= step && styles.stepDone)} aria-current={i === step ? "step" : undefined}>
            <span>{i < step ? <Icon name="check" size={16} /> : i + 1}</span>
            {label}
          </li>
        ))}
      </ol>

      <div data-step>
        {step === 0 ? (
          <fieldset className={styles.fieldset}>
            <legend className="visually-hidden">الخطوة 1: بياناتك</legend>
            <div className={styles.grid}>
              <FormField id="fullName" label="الاسم" error={errors.fullName}>
                <Input id="fullName" {...a11y("fullName")} autoComplete="name" value={v.fullName} onChange={(e) => set("fullName", e.target.value)} />
              </FormField>
              <FormField id="phone" label="رقم الموبايل (واتساب)" error={errors.phone}>
                <Input id="phone" {...a11y("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="01012345678" dir="ltr" value={v.phone} onChange={(e) => set("phone", e.target.value)} />
              </FormField>
              <FormField id="email" label="الايميل" error={errors.email}>
                <Input id="email" {...a11y("email")} type="email" autoComplete="email" dir="ltr" value={v.email} onChange={(e) => set("email", e.target.value)} />
              </FormField>
              <FormField id="experience" label="خبرتك في التدريس" error={errors.experience}>
                <Select id="experience" {...a11y("experience")} value={v.experience} onChange={(e) => set("experience", e.target.value)}>
                  <option value="" disabled>
                    اختار
                  </option>
                  {Object.entries(EXPERIENCE).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </Select>
              </FormField>
            </div>

            <div className={styles.group} role="group" aria-labelledby="tracks-label" aria-describedby="tracks-msg">
              <p id="tracks-label" className={styles.legend}>
                تقدر تدرس ايه؟
              </p>
              <div className={styles.chips}>
                {Object.entries(TRACKS).map(([value, label]) => (
                  <label key={value} className={styles.chip}>
                    <input
                      type="checkbox"
                      checked={v.tracks.includes(value)}
                      onChange={(e) => set("tracks", e.target.checked ? [...v.tracks, value] : v.tracks.filter((t) => t !== value))}
                    />
                    <span>
                      <Icon name="check" size={16} />
                      {label}
                    </span>
                  </label>
                ))}
              </div>
              <p id="tracks-msg" className={styles.fieldError} role={errors.tracks ? "alert" : undefined}>
                {errors.tracks ?? ""}
              </p>
            </div>

            <FormField id="cvUrl" label="لينك الCV او LinkedIn" optional error={errors.cvUrl}>
              <Input id="cvUrl" {...a11y("cvUrl")} type="url" inputMode="url" dir="ltr" placeholder="https://" value={v.cvUrl} onChange={(e) => set("cvUrl", e.target.value)} />
            </FormField>

            <Button type="submit" size="lg" className={styles.submit} icon={<Icon name="arrowLeft" size={22} />}>
              التالي
            </Button>
          </fieldset>
        ) : (
          <fieldset className={styles.fieldset}>
            <legend className="visually-hidden">الخطوة 2: السعر والفيديو</legend>

            <label className={cn(styles.rate, v.rateAccepted && styles.rateOn, errors.rateAccepted && styles.rateError)}>
              <input type="checkbox" checked={v.rateAccepted} onChange={(e) => set("rateAccepted", e.target.checked)} {...a11y("rateAccepted")} />
              <span className={styles.rateBox} aria-hidden>
                <Icon name="check" size={18} />
              </span>
              <span className={styles.rateText}>
                <strong>موافق على سعر الحصة</strong>
                <span className={styles.prices}>
                  <span>
                    <b>{INSTRUCTOR_RATE.oneHour}</b> جنيه للساعة
                  </span>
                  <span>
                    <b>{INSTRUCTOR_RATE.twoHours}</b> جنيه للساعتين
                  </span>
                </span>
              </span>
              <span className={styles.required}>اجباري</span>
            </label>
            <p id="rateAccepted-msg" className={styles.fieldError} role={errors.rateAccepted ? "alert" : undefined}>
              {errors.rateAccepted ?? ""}
            </p>

            <div className={styles.group} role="radiogroup" aria-labelledby="rec-label">
              <p id="rec-label" className={styles.legend}>
                معاك تسجيل لسيشن انت اللي شرحتها؟
                <span className={styles.boost}>
                  <Icon name="sparkles" size={14} />
                  اختياري، بس هيقوي فرصتك
                </span>
              </p>
              <div className={styles.chips}>
                {(
                  [
                    ["yes", "ايوه معايا"],
                    ["no", "لا"],
                  ] as const
                ).map(([value, label]) => (
                  <label key={value} className={styles.chip}>
                    <input type="radio" name="hasRecording" checked={v.hasRecording === value} onChange={() => set("hasRecording", value)} />
                    <span>
                      <Icon name="check" size={16} />
                      {label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {v.hasRecording ? (
              <FormField
                id="videoUrl"
                label={v.hasRecording === "yes" ? "لينك تسجيل السيشن" : "لينك فيديو تقدم فيه نفسك"}
                optional
                error={errors.videoUrl}
                hint={
                  v.hasRecording === "yes"
                    ? "ارفعه على Google Drive او YouTube وخلي اللينك مفتوح لاي حد معاه اللينك."
                    : "صور فيديو قصير (دقيقة او اتنين) تعرفنا فيه بنفسك وتشرح فكرة بسيطة، وارفعه على Google Drive او YouTube."
                }
              >
                <Input id="videoUrl" {...a11y("videoUrl")} type="url" inputMode="url" dir="ltr" placeholder="https://" value={v.videoUrl} onChange={(e) => set("videoUrl", e.target.value)} />
              </FormField>
            ) : null}

            <FormField id="about" label="حابب تقولنا حاجة تانية؟" optional error={errors.about}>
              <Textarea id="about" {...a11y("about")} rows={3} maxLength={800} value={v.about} onChange={(e) => set("about", e.target.value)} />
            </FormField>

            <p id="instructor-form-msg" className={styles.formError} role="alert">
              {status === "error" ? message : ""}
            </p>

            <div className={styles.actions}>
              <Button type="button" variant="ghost" size="lg" onClick={() => go(0)}>
                رجوع
              </Button>
              <Button type="submit" size="lg" variant="accent" disabled={status === "submitting"} icon={<Icon name="arrowLeft" size={22} />}>
                {status === "submitting" ? "بنبعت طلبك..." : "قدم دلوقتي"}
              </Button>
            </div>
          </fieldset>
        )}
      </div>
    </form>
  );
}

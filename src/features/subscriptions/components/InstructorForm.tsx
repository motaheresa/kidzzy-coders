"use client";

import type { FormEvent } from "react";
import { Button } from "@/shared/ui/atoms/Button";
import { Input, Select, Textarea } from "@/shared/ui/atoms/Field";
import { Icon } from "@/shared/ui/atoms/Icon";
import { FormField } from "@/shared/ui/molecules/FormField";
import { EXPERIENCE, TRACKS, instructorSchema } from "../lib/schema";
import { useSubscriptionForm } from "../hooks/useSubscriptionForm";
import { Honeypot } from "./Honeypot";
import { SuccessState } from "./SuccessState";
import styles from "./Forms.module.css";

export function InstructorForm() {
  const { status, errors, message, submit, control } = useSubscriptionForm(instructorSchema);

  if (status === "success") {
    return (
      <SuccessState
        title="شكرا لاهتمامك!"
        text="هنراجع طلبك ونكلمك لو في مكان مناسب ليك، عشان نحدد مقابلة وحصة تجريبية."
        whatsappText="اهلا، انا قدمت كمدرس من الموقع"
      />
    );
  }

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    void submit({
      type: "instructor",
      fullName: data.get("fullName"),
      phone: data.get("instructorPhone"),
      email: data.get("email"),
      tracks: data.getAll("tracks"),
      experience: data.get("experience"),
      cvUrl: data.get("cvUrl") ?? "",
      about: data.get("about") ?? "",
      website: data.get("website"),
    });
  };

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate aria-describedby="instructor-form-msg">
      <Honeypot />
      <div className={styles.grid}>
        <FormField id="fullName" label="الاسم" error={errors.fullName}>
          <Input {...control("fullName")} autoComplete="name" required />
        </FormField>
        <FormField id="instructorPhone" label="رقم الموبايل (واتساب)" error={errors.phone}>
          <Input {...control("instructorPhone")} aria-invalid={errors.phone ? true : undefined} type="tel" inputMode="tel" autoComplete="tel" placeholder="01012345678" dir="ltr" required />
        </FormField>
        <FormField id="email" label="الايميل" error={errors.email}>
          <Input {...control("email")} type="email" autoComplete="email" dir="ltr" required />
        </FormField>
        <FormField id="experience" label="خبرتك في التدريس" error={errors.experience}>
          <Select {...control("experience")} defaultValue="" required>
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

      <fieldset className={styles.fieldset} aria-describedby="tracks-msg" aria-invalid={errors.tracks ? true : undefined}>
        <legend className={styles.legend}>تقدر تدرس ايه؟</legend>
        <div className={styles.chips}>
          {Object.entries(TRACKS).map(([value, label]) => (
            <label key={value} className={styles.chip}>
              <input type="checkbox" name="tracks" value={value} />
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
      </fieldset>

      <div className={styles.grid}>
        <FormField id="cvUrl" label="لينك الCV او LinkedIn" optional error={errors.cvUrl}>
          <Input {...control("cvUrl")} type="url" inputMode="url" dir="ltr" placeholder="https://" />
        </FormField>
        <FormField id="about" label="نبذة صغيرة عنك" optional error={errors.about}>
          <Textarea {...control("about")} rows={3} maxLength={800} />
        </FormField>
      </div>

      <p id="instructor-form-msg" className={styles.formError} role="alert">
        {status === "error" ? message : ""}
      </p>

      <Button type="submit" size="lg" variant="accent" className={styles.submit} disabled={status === "submitting"} icon={<Icon name="arrowLeft" size={22} />}>
        {status === "submitting" ? "بنبعت طلبك..." : "قدم دلوقتي"}
      </Button>
    </form>
  );
}

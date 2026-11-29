"use client";

import type { FormEvent } from "react";
import { Button } from "@/shared/ui/atoms/Button";
import { Input, Select } from "@/shared/ui/atoms/Field";
import { Icon } from "@/shared/ui/atoms/Icon";
import { FormField } from "@/shared/ui/molecules/FormField";
import { AGES, PREFERRED_TIMES, parentSchema } from "../lib/schema";
import { useSubscriptionForm } from "../hooks/useSubscriptionForm";
import { Honeypot } from "./Honeypot";
import { SuccessState } from "./SuccessState";
import styles from "./Forms.module.css";

/** Parent subscription request: 4 fields only, the rest happens on WhatsApp. */
export function ParentForm() {
  const { status, errors, message, submit, control } = useSubscriptionForm(parentSchema);

  if (status === "success") {
    return (
      <SuccessState
        title="طلبك وصلنا!"
        text="فريقنا هيكلمك على واتساب قريب عشان نحدد ميعاد الحصة المجانية."
        whatsappText="اهلا، انا لسه مسجل من الموقع وعايز احجز الحصة المجانية"
      />
    );
  }

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    void submit({
      type: "parent",
      parentName: data.get("parentName"),
      phone: data.get("phone"),
      childAge: data.get("childAge"),
      preferredTime: data.get("preferredTime"),
      website: data.get("website"),
    });
  };

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate aria-describedby="parent-form-msg">
      <Honeypot />
      <div className={styles.grid}>
        <FormField id="parentName" label="اسم ولي الامر" error={errors.parentName}>
          <Input {...control("parentName")} autoComplete="name" placeholder="مثلا: منى احمد" required />
        </FormField>
        <FormField id="phone" label="رقم الموبايل (واتساب)" error={errors.phone}>
          <Input {...control("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="01012345678" dir="ltr" required />
        </FormField>
        <FormField id="childAge" label="سن ابنك" error={errors.childAge}>
          <Select {...control("childAge")} defaultValue="" required>
            <option value="" disabled>
              اختار السن
            </option>
            {AGES.map((a) => (
              <option key={a} value={a}>
                {a} {a <= 10 ? "سنين" : "سنة"}
              </option>
            ))}
          </Select>
        </FormField>
        <FormField id="preferredTime" label="الوقت المناسب للحصص" error={errors.preferredTime}>
          <Select {...control("preferredTime")} defaultValue="" required>
            <option value="" disabled>
              اختار الوقت
            </option>
            {Object.entries(PREFERRED_TIMES).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>
        </FormField>
      </div>

      <p id="parent-form-msg" className={styles.formError} role="alert">
        {status === "error" ? message : ""}
      </p>

      <Button type="submit" size="lg" className={styles.submit} disabled={status === "submitting"} icon={<Icon name="arrowLeft" size={22} />}>
        {status === "submitting" ? "بنسجل طلبك..." : "احجز الحصة المجانية"}
      </Button>
      <p className={styles.note}>
        <Icon name="shield" size={16} />
        بياناتك مش هتتشارك مع حد، وبنستخدمها عشان نكلمك بس.
      </p>
    </form>
  );
}

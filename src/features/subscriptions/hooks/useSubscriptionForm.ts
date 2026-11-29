"use client";

import { useState } from "react";
import type { z } from "zod";
import { fieldErrors } from "../lib/schema";

type Status = "idle" | "submitting" | "success" | "error";

const TRACKING_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "fbclid"] as const;

/** Reads the ad/UTM parameters of the landing URL so each request shows where it came from. */
function readTracking() {
  const params = new URLSearchParams(window.location.search);
  const t: Record<string, string> = { page: window.location.pathname };
  TRACKING_KEYS.forEach((k) => {
    const v = params.get(k);
    if (v) t[k] = v.slice(0, 300);
  });
  return t;
}

/**
 * Validates with the shared zod schema on the client (instant errors),
 * then posts to /api/subscriptions, which validates again on the server.
 */
export function useSubscriptionForm<S extends z.ZodTypeAny>(schema: S) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<string>("");

  async function submit(values: Record<string, unknown>) {
    const payload = { ...values, tracking: readTracking() };
    const parsed = schema.safeParse(payload);
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      setStatus("idle");
      return false;
    }
    setErrors({});
    setStatus("submitting");
    try {
      const res = await fetch("/api/subscriptions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; errors?: Record<string, string>; message?: string };
      if (res.ok && body.ok) {
        setStatus("success");
        return true;
      }
      if (body.errors) setErrors(body.errors);
      setMessage(body.message ?? "في حاجة مش مظبوطة، راجع البيانات وجرب تاني");
      setStatus("error");
    } catch {
      setMessage("النت فصل او في مشكلة، جرب تاني او كلمنا على واتساب");
      setStatus("error");
    }
    return false;
  }

  /** Validates part of the form (e.g. one step) and shows its errors. Returns true when valid. */
  function check(part: z.ZodTypeAny, values: Record<string, unknown>) {
    const parsed = part.safeParse(values);
    setErrors(parsed.success ? {} : fieldErrors(parsed.error));
    return parsed.success;
  }

  /** Hides a field's error once the user changes it. */
  function clearError(field: string) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  /** Props that wire a control to its FormField message. */
  const control = (field: string) => ({
    id: field,
    name: field,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": `${field}-msg`,
  });

  return { status, errors, message, submit, check, clearError, control };
}

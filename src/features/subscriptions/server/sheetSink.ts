import "server-only";
import { EXPERIENCE, INSTRUCTOR_RATE, PREFERRED_TIMES, TRACKS, type Subscription } from "../lib/schema";

/*
 * Sends one subscription to the Google Apps Script web app, which appends it
 * as a row in the right tab of the sheet (see docs/google-sheet-setup.md).
 * To move to the academy database later, write another sink with the same signature.
 */

type SheetRow = { sheet: "Parents" | "Instructors"; values: Record<string, string | number> };

/** A leading apostrophe makes Sheets keep the value as text, so phone numbers keep their leading 0. */
const asText = (v: string) => `'${v}`;

function toRow(s: Subscription): SheetRow {
  const t = s.tracking ?? {};
  const source = [t.utm_source, t.utm_medium, t.utm_campaign, t.utm_content].filter(Boolean).join(" / ");
  const submittedAt = new Date().toLocaleString("en-GB", { timeZone: "Africa/Cairo" });

  if (s.type === "parent") {
    return {
      sheet: "Parents",
      values: {
        submittedAt,
        parentName: s.parentName,
        phone: asText(s.phone),
        childAge: s.childAge,
        preferredTime: PREFERRED_TIMES[s.preferredTime],
        source,
        fbclid: t.fbclid ?? "",
        page: t.page ?? "",
      },
    };
  }
  return {
    sheet: "Instructors",
    values: {
      submittedAt,
      fullName: s.fullName,
      phone: asText(s.phone),
      email: s.email,
      tracks: s.tracks.map((k) => TRACKS[k]).join("، "),
      experience: EXPERIENCE[s.experience],
      cvUrl: s.cvUrl ?? "",
      rateAccepted: `موافق (${INSTRUCTOR_RATE.oneHour} للساعة / ${INSTRUCTOR_RATE.twoHours} للساعتين)`,
      sampleType: s.hasRecording === "yes" ? "تسجيل سيشن" : s.hasRecording === "no" ? "فيديو تعريفي" : "",
      videoUrl: s.videoUrl ?? "",
      about: s.about ?? "",
      source,
    },
  };
}

export class SinkNotConfiguredError extends Error {}

export async function saveToSheet(subscription: Subscription): Promise<void> {
  const url = process.env.SUBSCRIPTIONS_WEBHOOK_URL;
  const secret = process.env.SUBSCRIPTIONS_WEBHOOK_SECRET;
  if (!url || !secret) throw new SinkNotConfiguredError("SUBSCRIPTIONS_WEBHOOK_URL / SECRET are not set");

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret, ...toRow(subscription) }),
    signal: AbortSignal.timeout(10_000),
    cache: "no-store",
  });
  const body = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
  if (!res.ok || !body?.ok) throw new Error(`Sheet webhook failed: ${res.status} ${body?.error ?? ""}`);
}

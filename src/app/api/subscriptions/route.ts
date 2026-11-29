import { NextResponse } from "next/server";
import { fieldErrors, subscriptionSchema } from "@/features/subscriptions/lib/schema";
import { saveToSheet, SinkNotConfiguredError } from "@/features/subscriptions/server/sheetSink";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const raw = await request.json().catch(() => null);
  if (!raw || typeof raw !== "object") {
    return NextResponse.json({ ok: false, message: "الطلب مش مفهوم" }, { status: 400 });
  }

  // Honeypot filled → a bot. Answer like a success so it learns nothing.
  if (typeof (raw as { website?: unknown }).website === "string" && (raw as { website: string }).website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const parsed = subscriptionSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, errors: fieldErrors(parsed.error) }, { status: 422 });
  }

  try {
    await saveToSheet(parsed.data);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[subscriptions]", err);
    const status = err instanceof SinkNotConfiguredError ? 503 : 502;
    return NextResponse.json({ ok: false, message: "حصلت مشكلة واحنا بنسجل طلبك، جرب تاني او كلمنا على واتساب" }, { status });
  }
}

"use server";

import { headers } from "next/headers";
import { CONTACT_EMAIL, isIntent, subjectFor, type Intent } from "../lib/contact";

export type SendResult = { ok: boolean; reason?: "unconfigured" | "invalid" | "failed" };

/** One line of text: a string, without control characters, cut to `max`. */
const oneLine = (v: unknown, max: number): string =>
  typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max) : "";

/*
 * At most five messages per address in ten minutes. The count lives in the
 * memory of one server instance: it stops a simple script, not a distributed
 * one (that is the job of a firewall rule at the host).
 */
const LIMIT = 5;
const LIMIT_WINDOW_MS = 10 * 60 * 1000;
const sentAt = new Map<string, number[]>();

function overLimit(address: string): boolean {
  const now = Date.now();
  // An address is forgotten once its ten minutes are over.
  for (const [known, times] of sentAt) {
    if (now - times[times.length - 1] >= LIMIT_WINDOW_MS) sentAt.delete(known);
  }
  if (sentAt.size > 5000) sentAt.clear();
  const recent = (sentAt.get(address) ?? []).filter((t) => now - t < LIMIT_WINDOW_MS);
  if (recent.length >= LIMIT) return true;
  sentAt.set(address, [...recent, now]);
  return false;
}

/**
 * Relays a contact enquiry to the public address.
 *
 * Delivery uses Resend's REST API, so no dependency is added. When
 * RESEND_API_KEY is absent the action reports "unconfigured" and the form
 * falls back to opening the visitor's mail client: the message is never
 * silently dropped.
 */
export async function sendEnquiry(input: {
  intent: string;
  name: string;
  org: string;
  email: string;
  message: string;
  /** Honeypot: real people leave it empty. */
  company_website?: string;
}): Promise<SendResult> {
  // The action is a public endpoint: nothing guarantees the types above.
  if (!input || typeof input !== "object") return { ok: false, reason: "invalid" };
  if (input.company_website) return { ok: true };

  const intent: Intent = isIntent(input.intent) ? input.intent : "general";
  const name = oneLine(input.name, 200);
  const org = oneLine(input.org, 200);
  const email = oneLine(input.email, 200);
  const message = typeof input.message === "string" ? input.message.trim().slice(0, 5000) : "";

  if (!name || !message || !/^[^\s@<>(),;:"\\[\]]+@[^\s@<>(),;:"\\[\]]+\.[^\s@<>(),;:"\\[\]]+$/.test(email)) {
    return { ok: false, reason: "invalid" };
  }

  // Over the limit, the form opens the visitor's mail client: nothing is lost.
  const address = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (overLimit(address)) return { ok: false, reason: "failed" };

  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM ?? "Spectral Flow site <onboarding@resend.dev>";
  if (!key) return { ok: false, reason: "unconfigured" };

  const text = [
    `Intent: ${subjectFor(intent)}`,
    `Name: ${name}`,
    `Organisation: ${org || "not given"}`,
    `Email: ${email}`,
    "",
    message,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [CONTACT_EMAIL],
        reply_to: email,
        subject: `${subjectFor(intent)} : ${name}`,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      // The status only: no personal data in the logs.
      console.error("contact form: mail service answered", res.status);
      return { ok: false, reason: "failed" };
    }
    return { ok: true };
  } catch (e) {
    console.error("contact form: mail service unreachable", e instanceof Error ? e.name : "");
    return { ok: false, reason: "failed" };
  }
}

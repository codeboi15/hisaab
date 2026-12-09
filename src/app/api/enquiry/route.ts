import { NextResponse } from "next/server";

/**
 * Enquiry delivery. Configure ONE of these in your environment:
 *   A) RESEND_API_KEY + ENQUIRY_TO_EMAIL (+ ENQUIRY_FROM_EMAIL)  → email via Resend
 *   B) ENQUIRY_WEBHOOK_URL                                         → JSON POST to any webhook
 * If neither is set the route returns 503, and the browser falls back to
 * opening the visitor's email app with the enquiry pre-filled.
 */

type Enquiry = {
  name: string; company: string; jobTitle: string; orgType: string; email: string;
  phone?: string; message?: string; written?: string; website?: string;
};

const clip = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let raw: Record<string, unknown>;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const e: Enquiry = {
    name: clip(raw.name, 120), company: clip(raw.company, 160), jobTitle: clip(raw.jobTitle, 120),
    orgType: clip(raw.orgType, 60), email: clip(raw.email, 160), phone: clip(raw.phone, 30),
    message: clip(raw.message, 3000), written: clip(raw.written, 5), website: clip(raw.website, 200),
  };

  if (e.website) return NextResponse.json({ ok: true }); // honeypot
  if (!e.name || !e.company || !e.jobTitle || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.email)) {
    return NextResponse.json({ error: "Please fill in the required fields." }, { status: 400 });
  }

  const rows: [string, string][] = [
    ["Name", e.name], ["Organisation / CA firm", e.company], ["Professional role", e.jobTitle],
    ["Type of organisation", e.orgType || "-"], ["Email", e.email], ["Phone", e.phone || "-"],
    ["Prefers to share in writing", e.written ? "Yes" : "No"],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n") + (e.message ? `\n\nProcesses to discuss:\n${e.message}` : "");

  try {
    if (process.env.RESEND_API_KEY && process.env.ENQUIRY_TO_EMAIL) {
      const html =
        `<table cellpadding="6" style="font-family:sans-serif;font-size:14px">` +
        rows.map(([k, v]) => `<tr><td style="color:#5B6573">${k}</td><td><b>${esc(v)}</b></td></tr>`).join("") +
        `</table><p style="font-family:sans-serif;font-size:14px;white-space:pre-wrap">${esc(e.message || "")}</p>`;
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.ENQUIRY_FROM_EMAIL || "Hisaab Website <onboarding@resend.dev>",
          to: process.env.ENQUIRY_TO_EMAIL.split(",").map((s) => s.trim()),
          reply_to: e.email,
          subject: `Hisaab research conversation: ${e.company}${e.written ? " (written)" : ""}`,
          text, html,
        }),
      });
      if (!res.ok) throw new Error(`Resend ${res.status}`);
      return NextResponse.json({ ok: true });
    }

    if (process.env.ENQUIRY_WEBHOOK_URL) {
      const res = await fetch(process.env.ENQUIRY_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...e, website: undefined, text, receivedAt: new Date().toISOString() }),
      });
      if (!res.ok) throw new Error(`Webhook ${res.status}`);
      return NextResponse.json({ ok: true });
    }
  } catch (err) {
    console.error("[enquiry] delivery failed", err);
    return NextResponse.json({ error: "Delivery failed" }, { status: 502 });
  }

  return NextResponse.json({ error: "No delivery method configured" }, { status: 503 });
}

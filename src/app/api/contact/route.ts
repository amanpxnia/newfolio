import { NextResponse } from "next/server";

// Contact form endpoint.
// To send real emails, set in .env.local (and on Vercel):
//   RESEND_API_KEY=...         (from resend.com)
//   CONTACT_TO=you@yourdomain  (where messages go)
//   CONTACT_FROM="Aman's site <hello@yourdomain>"  (a sender verified in Resend)
// Without these, messages are only logged to the server console (fine for local testing).

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }
  const msg = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    company: clean(body.company, 200),
    message: clean(body.message, 4000),
    need: clean(body.need, 40),
    source: clean(body.source, 40) || "direct",
    campaign: clean(body.campaign, 80),
    landing: clean(body.landing, 200),
  };
  if (!msg.name || !msg.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(msg.email)) {
    return NextResponse.json({ error: "Please add your name, a valid email and a message." }, { status: 400 });
  }

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
    console.log("[contact] (email not configured) new message:", msg);
    return NextResponse.json({ ok: true, delivered: false });
  }

  const text = [
    `From: ${msg.name} <${msg.email}>`,
    msg.company && `Company: ${msg.company}`,
    `Need: ${msg.need}`,
    `Source: ${msg.source}${msg.campaign ? ` / ${msg.campaign}` : ""}${msg.landing ? ` (landed on ${msg.landing})` : ""}`,
    "",
    msg.message,
  ].filter(Boolean).join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: CONTACT_FROM, to: [CONTACT_TO], reply_to: msg.email, subject: `Contact: ${msg.name} (${msg.need}, via ${msg.source})`, text }),
  });
  if (!res.ok) {
    console.error("[contact] resend failed", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ error: "Couldn't send right now. Please try again shortly." }, { status: 502 });
  }
  return NextResponse.json({ ok: true, delivered: true });
}

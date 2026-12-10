import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return NextResponse.json({ error: "bad" }, { status: 400 }); }
  const name = String(b?.name ?? "").trim(), email = String(b?.email ?? "").trim(), message = String(b?.message ?? "").trim();
  if (!name || name.length > 100 || email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 5 || message.length > 2000)
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  const { error } = await supabase.from("messages").insert({ name, email, message });
  if (error) return NextResponse.json({ error: "save" }, { status: 500 });
  const key = process.env.RESEND_API_KEY, to = process.env.NOTIFY_EMAIL;
  if (key && to) {
    try {
      await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from: "Portfolio <onboarding@resend.dev>", to: [to], reply_to: email, subject: `New portfolio message from ${name.replace(/[\r\n]/g, " ")}`, text: `From: ${name} <${email}>\n\n${message}` }) });
    } catch { /* the message is already saved; email is best-effort */ }
  }
  return NextResponse.json({ ok: true });
}

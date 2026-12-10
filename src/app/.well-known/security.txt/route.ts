import { getSettings } from "@/lib/settings";
export const dynamic = "force-dynamic";
export async function GET(req: Request) {
  const s = await getSettings();
  if (!s.contact_email) return new Response("Not configured", { status: 404 });
  const origin = new URL(req.url).origin;
  const body = `Contact: mailto:${s.contact_email}\nExpires: ${new Date(Date.now() + 365 * 864e5).toISOString()}\nPreferred-Languages: en, ar\nCanonical: ${origin}/.well-known/security.txt\nPolicy: ${origin}/security\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

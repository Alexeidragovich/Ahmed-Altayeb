import Link from "next/link";
import { supabase } from "@/lib/supabase";
import Footer from "./Footer";
import { T, pick, type Lang } from "@/lib/i18n";
export default async function BlogList({ lang }: { lang: Lang }) {
  const t = T[lang].blog; const base = lang === "ar" ? "/ar" : "";
  const { data } = await supabase.from("posts").select("*").eq("published", true).order("created_at", { ascending: false });
  return (<><main className="mx-auto max-w-3xl px-5 py-16"><Link href={base || "/"} className="font-mono text-sm hover:text-cyan">{t.back}</Link>
    <h1 className="mt-6 font-mono text-3xl font-bold text-white">{t.title}</h1>
    <ul className="mt-8 space-y-4">{(data ?? []).map(p => (<li key={p.slug}><Link href={`${base}/blog/${p.slug}`} className="block rounded-lg border border-white/10 bg-panel p-5 hover:border-accent/50">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {p.cover_url && <img src={p.cover_url} alt="" className="mb-3 h-40 w-full rounded object-cover" />}
      <h2 className="font-semibold text-white">{pick(lang, p.title, p.title_ar)}</h2><p className="mt-1 text-sm text-ink/70">{pick(lang, p.excerpt, p.excerpt_ar)}</p>
      <p className="mt-2 font-mono text-xs text-cyan">{new Date(p.created_at).toLocaleDateString(lang === "ar" ? "ar" : "en-GB")}</p></Link></li>))}
      {!data?.length && <li className="font-mono text-sm text-ink/60">{t.none}</li>}</ul></main><Footer lang={lang} /></>);
}

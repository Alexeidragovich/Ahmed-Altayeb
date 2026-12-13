import Link from "next/link";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Footer from "./Footer";
import { T, pick, type Lang } from "@/lib/i18n";
export default async function PostView({ lang, slug }: { lang: Lang; slug: string }) {
  const t = T[lang].blog; const base = lang === "ar" ? "/ar" : "";
  const { data } = await supabase.from("posts").select("*").eq("slug", slug).eq("published", true).maybeSingle();
  if (!data) notFound();
  const title = pick(lang, data.title, data.title_ar), content = pick(lang, data.content, data.content_ar);
  return (<><main className="mx-auto max-w-3xl px-5 py-16"><Link href={`${base}/blog`} className="font-mono text-sm hover:text-cyan">{t.all}</Link>
    <h1 className="mt-6 font-mono text-3xl font-bold text-white">{title}</h1>
    <p className="mt-2 font-mono text-xs text-cyan">{new Date(data.created_at).toLocaleDateString(lang === "ar" ? "ar" : "en-GB")}</p>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    {data.cover_url && <img src={data.cover_url} alt={title} className="mt-6 w-full rounded-lg" />}
    <div className="mt-8 space-y-4 text-ink/90">{content.split(/\n\s*\n/).map((p, i) => <p key={i} className="whitespace-pre-wrap">{p}</p>)}</div></main><Footer lang={lang} /></>);
}

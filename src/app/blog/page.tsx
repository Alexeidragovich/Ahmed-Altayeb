import Link from "next/link";
import { supabase } from "@/lib/supabase";
import Footer from "@/components/Footer";
export const revalidate = 60;
export const metadata = { title: "Blog | Ahmed El-tayeb Yosof" };
export default async function Blog(){
  const { data } = await supabase.from("posts").select("title,slug,excerpt,created_at,cover_url").eq("published",true).order("created_at",{ascending:false});
  return(<><main className="mx-auto max-w-3xl px-5 py-16"><Link href="/" className="font-mono text-sm hover:text-cyan">Back to portfolio</Link>
    <h1 className="mt-6 font-mono text-3xl font-bold text-white">Blog</h1>
    <ul className="mt-8 space-y-4">{(data??[]).map(p=>(<li key={p.slug}><Link href={`/blog/${p.slug}`} className="block rounded-lg border border-white/10 bg-panel p-5 hover:border-accent/50">{/* eslint-disable-next-line @next/next/no-img-element */}{p.cover_url&&<img src={p.cover_url} alt="" className="mb-3 h-40 w-full rounded object-cover"/>}<h2 className="font-semibold text-white">{p.title}</h2><p className="mt-1 text-sm text-ink/70">{p.excerpt}</p><p className="mt-2 font-mono text-xs text-cyan">{new Date(p.created_at).toLocaleDateString("en-GB")}</p></Link></li>))}
    {!data?.length&&<li className="font-mono text-sm text-ink/60">No posts yet.</li>}</ul></main><Footer/></>);
}

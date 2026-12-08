import Link from "next/link";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Footer from "@/components/Footer";
export const revalidate = 60;
export default async function Post({ params }:{ params:{ slug:string } }){
  const { data } = await supabase.from("posts").select("*").eq("slug",params.slug).eq("published",true).maybeSingle();
  if(!data) notFound();
  return(<><main className="mx-auto max-w-3xl px-5 py-16"><Link href="/blog" className="font-mono text-sm hover:text-cyan">All posts</Link>
    <h1 className="mt-6 font-mono text-3xl font-bold text-white">{data.title}</h1>
    <p className="mt-2 font-mono text-xs text-cyan">{new Date(data.created_at).toLocaleDateString("en-GB")}</p>
    {/* eslint-disable-next-line @next/next/no-img-element */}{data.cover_url&&<img src={data.cover_url} alt={data.title} className="mt-6 w-full rounded-lg"/>}
    <div className="mt-8 space-y-4 text-ink/90">{String(data.content).split(/\n\s*\n/).map((p,i)=><p key={i} className="whitespace-pre-wrap">{p}</p>)}</div></main><Footer/></>);
}

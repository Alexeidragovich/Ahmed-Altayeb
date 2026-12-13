import Reveal from "./Reveal";
import { T, pick, type Lang } from "@/lib/i18n";
import { supabase } from "@/lib/supabase";
const DEF:[string,number][]=[["Web Pentesting",80],["Network Recon",75],["Python",85],["Flask",85],["JavaScript",75],["Next.js",70],["SQL",75],["Linux",80],["Burp Suite",78],["Nmap",82]];
export default async function About({ text, lang="en" }:{ text?:string|null; lang?:Lang }){
  const { data } = await supabase.from("skills").select("name,level").eq("kind","skill").order("id");
  const skills:[string,number][] = data?.length ? data.map(r=>[r.name,r.level]) : DEF;
  const paras = text ? text.split(/\n\s*\n/) : T[lang].about.story;
  return(<section id="about" className="mx-auto max-w-6xl px-5 py-20"><Reveal>
    <h2 className="h2">{T[lang].about.title}</h2>
    <div className="mt-8 grid gap-10 lg:grid-cols-2">
      <div className="space-y-4 text-ink/85">{paras.map((p,i)=><p key={i} className="whitespace-pre-wrap">{p}</p>)}</div>
      <ul className="space-y-4" aria-label="Skill proficiency">
        {skills.map(([s,v])=>(<li key={s}><div className="mb-1 flex justify-between font-mono text-sm"><span>{s}</span><span className="text-accent">{v}%</span></div>
        <div className="h-1.5 rounded bg-white/10"><div className="h-full rounded bg-gradient-to-r from-accent to-cyan" style={{width:`${v}%`}}/></div></li>))}
      </ul></div></Reveal></section>);
}

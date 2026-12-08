import Reveal from "./Reveal";
import { supabase } from "@/lib/supabase";
const DEF:[string,number][]=[["Web Pentesting",80],["Network Recon",75],["Python",85],["Flask",85],["JavaScript",75],["Next.js",70],["SQL",75],["Linux",80],["Burp Suite",78],["Nmap",82]];
const STORY=["I'm a self-taught developer from Omdurman, Sudan. I started with Flask and Python, building small web apps, and kept asking the same question: how would someone break this?","That question pulled me into web security, penetration testing, and secure coding. Today I build full-stack apps and test them the way an attacker would, then write down what I found so the fix is clear.","When I find something on a live system, I stay in scope, touch no user data, look for the owner's security contact, and keep a written record. Reporting well matters as much as finding."];
export default async function About({ text }:{ text?:string|null }){
  const { data } = await supabase.from("skills").select("name,level").eq("kind","skill").order("id");
  const skills:[string,number][] = data?.length ? data.map(r=>[r.name,r.level]) : DEF;
  const paras = text ? text.split(/\n\s*\n/) : STORY;
  return(<section id="about" className="mx-auto max-w-6xl px-5 py-20"><Reveal>
    <h2 className="h2">About</h2>
    <div className="mt-8 grid gap-10 lg:grid-cols-2">
      <div className="space-y-4 text-ink/85">{paras.map((p,i)=><p key={i} className="whitespace-pre-wrap">{p}</p>)}</div>
      <ul className="space-y-4" aria-label="Skill proficiency">
        {skills.map(([s,v])=>(<li key={s}><div className="mb-1 flex justify-between font-mono text-sm"><span>{s}</span><span className="text-accent">{v}%</span></div>
        <div className="h-1.5 rounded bg-white/10"><div className="h-full rounded bg-gradient-to-r from-accent to-cyan" style={{width:`${v}%`}}/></div></li>))}
      </ul></div></Reveal></section>);
}

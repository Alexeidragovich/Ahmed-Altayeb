"use client";
import { useState } from "react";
import { Github, Linkedin, Mail, MessageCircle, Send } from "lucide-react";
import Reveal from "./Reveal";
import { T, pick, type Lang } from "@/lib/i18n";
export default function Contact({EMAIL,WA,lang="en"}:{EMAIL?:string|null;WA?:string|null;lang?:Lang}){
  const t=T[lang].contact;
  const [state,setState]=useState<"idle"|"sending"|"ok"|"err">("idle");
  async function submit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault(); const f=e.currentTarget; const d=new FormData(f);
    if(d.get("website")) return; // honeypot
    setState("sending");
    try{const r=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:String(d.get("name")),email:String(d.get("email")),message:String(d.get("message"))})});if(r.ok){setState("ok");f.reset()}else{setState("err")}}catch{setState("err")}
  }
  const field="w-full rounded border border-white/15 bg-panel px-3 py-2.5 text-sm focus:border-accent";
  return(<section id="contact" className="mx-auto max-w-6xl px-5 py-20"><Reveal>
  <h2 className="h2">{t.title}</h2>
  <div className="mt-8 grid gap-10 lg:grid-cols-2">
    <form onSubmit={submit} className="space-y-4">
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden/>
      <label className="block text-sm">{t.name}<input name="name" required maxLength={100} className={field}/></label>
      <label className="block text-sm">{t.email}<input name="email" type="email" required maxLength={200} className={field}/></label>
      <label className="block text-sm">{t.message}<textarea name="message" required minLength={5} maxLength={2000} rows={5} className={field}/></label>
      <button disabled={state==="sending"} className="btn btn-primary disabled:opacity-50"><Send size={16}/>{state==="sending"?t.sending:t.send}</button>
      <p role="status" className="font-mono text-sm">{state==="ok"&&<span className="text-accent">{t.ok}</span>}{state==="err"&&<span className="text-red-400">{t.err}</span>}</p>
    </form>
    <ul className="space-y-3 font-mono text-sm">
      <li><a className="btn btn-ghost w-full" href="https://github.com/Alexeidragovich" target="_blank" rel="noopener noreferrer"><Github size={16}/>GitHub</a></li>
      <li><a className="btn btn-ghost w-full" href="https://linkedin.com/in/ahmed-tayeb-yosof" target="_blank" rel="noopener noreferrer"><Linkedin size={16}/>LinkedIn</a></li>
      {EMAIL&&<li><a className="btn btn-ghost w-full" href={`mailto:${EMAIL}`}><Mail size={16}/>{t.emailBtn}</a></li>}
      {WA&&<li><a className="btn btn-ghost w-full" href={`https://wa.me/${WA}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={16}/>{t.whatsapp}</a></li>}
    </ul>
  </div></Reveal></section>);}

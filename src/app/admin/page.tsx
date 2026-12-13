"use client";
import { useEffect, useState } from "react";
import { LogOut, BarChart3, FolderGit2, FileText, Settings as Cog, Wrench } from "lucide-react";
import { admin } from "@/lib/admin";
import ImageField from "@/components/ImageField";
import Crud, { type Field } from "@/components/Crud";
/* eslint-disable @typescript-eslint/no-explicit-any */
const PF:Field[]=[{k:"title",label:"Title",type:"text",required:true},{k:"description",label:"Description",type:"area",required:true},{k:"category",label:"Category",type:"text"},{k:"title_ar",label:"Title (Arabic)",type:"text"},{k:"description_ar",label:"Description (Arabic)",type:"area"},{k:"category_ar",label:"Category (Arabic)",type:"text"},{k:"tech_stack",label:"Tech stack",type:"list"},{k:"image_url",label:"Cover image",type:"image"},{k:"github_link",label:"GitHub link",type:"text"},{k:"live_link",label:"Live link",type:"text"},{k:"is_case_study",label:"Link to the case study page",type:"bool"}];
const BF:Field[]=[{k:"title",label:"Title",type:"text",required:true},{k:"slug",label:"Slug (url-friendly, unique)",type:"text",required:true},{k:"title_ar",label:"Title (Arabic)",type:"text"},{k:"excerpt_ar",label:"Excerpt (Arabic)",type:"text"},{k:"content_ar",label:"Content (Arabic, blank line = new paragraph)",type:"area"},{k:"excerpt",label:"Excerpt",type:"text"},{k:"cover_url",label:"Cover image",type:"image"},{k:"content",label:"Content (blank line = new paragraph)",type:"area",required:true},{k:"published",label:"Published",type:"bool"}];
const KF:Field[]=[{k:"name",label:"Name",type:"text",required:true},{k:"level",label:"Level 0-100 (used for skill bars only)",type:"num"},{k:"kind",label:"Show as",type:"select",options:["skill","tool"]}];
const SF:[string,string,string][]=[["site_name","Site name","text"],["location","Location (under the picture)","text"],["title","Title line (blue text)","text"],["tagline","Tagline","text"],["bio","Short bio (shown in the hero)","text"],["about","About me (blank line = new paragraph)","area"],["site_name_ar","Site name (Arabic)","text"],["location_ar","Location (Arabic)","text"],["title_ar","Title line (Arabic)","text"],["tagline_ar","Tagline (Arabic)","text"],["bio_ar","Short bio (Arabic)","text"],["about_ar","About me (Arabic)","area"],["avatar_url","Profile picture","image"],["contact_email","Contact email","text"],["whatsapp","WhatsApp number (digits only, with country code)","text"],["cv_url","CV link","text"]];
const SI="w-full rounded border border-white/15 bg-panel px-3 py-2 text-sm focus:border-accent";
const count=async(t:string)=>(await admin.from(t).select("*",{count:"exact",head:true})).count??0;
function Stats(){
  const [s,setS]=useState<any>(null);
  useEffect(()=>{(async()=>{
    const since=new Date(Date.now()-6*864e5).toISOString().slice(0,10);
    const [p,b,m,v,week,msgs]=await Promise.all([count("projects"),count("posts"),count("messages"),count("visits"),admin.from("visits").select("day,path").gte("day",since).limit(10000),admin.from("messages").select("*").order("created_at",{ascending:false}).limit(5)]);
    const days:Record<string,number>={}, pages:Record<string,number>={};
    for(let i=6;i>=0;i--) days[new Date(Date.now()-i*864e5).toISOString().slice(0,10)]=0;
    (week.data??[]).forEach((r:any)=>{days[r.day]=(days[r.day]??0)+1; pages[r.path]=(pages[r.path]??0)+1});
    setS({p,b,m,v,days,pages:Object.entries(pages).sort((a,b)=>b[1]-a[1]).slice(0,5),msgs:msgs.data??[]});
  })()},[]);
  if(!s) return <p className="font-mono text-sm">Loading stats...</p>;
  const max=Math.max(1,...Object.values<number>(s.days));
  return(<div className="space-y-6">
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">{[["Projects",s.p],["Posts",s.b],["Messages",s.m],["Total visits",s.v]].map(([k,v])=>(<div key={k} className="rounded border border-white/10 bg-panel p-4"><dt className="text-xs text-ink/60">{k}</dt><dd className="font-mono text-2xl text-accent">{v}</dd></div>))}</dl>
    <div className="rounded border border-white/10 bg-panel p-4"><p className="mb-3 text-sm">Visits, last 7 days</p>
      <div className="flex h-32 items-end gap-2">{Object.entries<number>(s.days).map(([d,n])=>(<div key={d} className="flex flex-1 flex-col items-center justify-end gap-1"><span className="font-mono text-xs">{n}</span><div className="w-full rounded-t bg-accent" style={{height:`${(n/max)*80}%`,minHeight:2}}/><span className="font-mono text-[10px] text-ink/50">{d.slice(5)}</span></div>))}</div></div>
    <div className="rounded border border-white/10 bg-panel p-4"><p className="mb-2 text-sm">Top pages, last 7 days</p>{s.pages.length?s.pages.map(([p,n]:any)=><p key={p} className="flex justify-between font-mono text-sm"><span>{p}</span><span className="text-cyan">{n}</span></p>):<p className="font-mono text-sm text-ink/60">No visits yet.</p>}</div>
    <div className="rounded border border-white/10 bg-panel p-4"><p className="mb-2 text-sm">Latest messages</p>{s.msgs.length?s.msgs.map((m:any)=><div key={m.id} className="border-t border-white/10 py-2 text-sm"><p className="font-mono text-cyan">{m.name} &lt;{m.email}&gt;</p><p className="whitespace-pre-wrap text-ink/80">{m.message}</p></div>):<p className="font-mono text-sm text-ink/60">No messages yet.</p>}</div>
  </div>);
}
function SettingsForm(){
  const [v,setV]=useState<any>(null); const [msg,setMsg]=useState("");
  useEffect(()=>{admin.from("settings").select("*").eq("id",1).maybeSingle().then(({data})=>setV(data??{}))},[]);
  async function save(e:React.FormEvent<HTMLFormElement>){e.preventDefault();const d=new FormData(e.currentTarget);const b:any={id:1};SF.forEach(([k])=>b[k]=String(d.get(k)??"").trim()||null);const {error}=await admin.from("settings").upsert(b);setMsg(error?error.message:"Saved. The site updates within a minute.")}
  if(!v) return <p className="font-mono text-sm">Loading...</p>;
  return(<form onSubmit={save} className="space-y-3">{SF.map(([k,l,t])=>(<label key={k} className="block text-sm">{l}{t==="image"?<ImageField name={k} initial={v[k]}/>:t==="area"?<textarea name={k} dir={k.endsWith("_ar")?"rtl":"auto"} rows={6} defaultValue={v[k]??""} className={SI}/>:<input name={k} dir={k.endsWith("_ar")?"rtl":"auto"} defaultValue={v[k]??""} className={SI}/>}</label>))}
    <button className="btn btn-primary">Save settings</button><p role="status" className="font-mono text-sm text-accent">{msg}</p></form>);
}
const TABS=[["stats","Statistics",BarChart3],["projects","Projects",FolderGit2],["posts","Blog posts",FileText],["skills","Skills",Wrench],["settings","Settings",Cog]] as const;
export default function Admin(){
  const [ready,setReady]=useState(false); const [ok,setOk]=useState(false); const [tab,setTab]=useState("stats"); const [err,setErr]=useState("");
  useEffect(()=>{admin.auth.getSession().then(({data})=>{setOk(!!data.session);setReady(true)}); const {data:l}=admin.auth.onAuthStateChange((_e,s)=>setOk(!!s)); return()=>l.subscription.unsubscribe()},[]);
  async function login(e:React.FormEvent<HTMLFormElement>){e.preventDefault();const d=new FormData(e.currentTarget);const {error}=await admin.auth.signInWithPassword({email:String(d.get("email")),password:String(d.get("password"))});setErr(error?"Wrong email or password.":"")}
  if(!ready) return null;
  const inp="w-full rounded border border-white/15 bg-panel px-3 py-2.5 text-sm focus:border-accent";
  if(!ok) return(<main className="mx-auto max-w-sm px-5 py-24"><h1 className="font-mono text-2xl text-white">Admin login</h1>
    <form onSubmit={login} className="mt-6 space-y-4"><label className="block text-sm">Email<input name="email" type="email" required className={inp}/></label><label className="block text-sm">Password<input name="password" type="password" required className={inp}/></label>
    <button className="btn btn-primary w-full justify-center">Log in</button><p role="alert" className="font-mono text-sm text-red-400">{err}</p></form></main>);
  return(<main className="mx-auto max-w-4xl px-5 py-10"><div className="flex items-center justify-between"><h1 className="font-mono text-2xl text-white">Dashboard</h1>
    <button className="btn btn-ghost" onClick={()=>admin.auth.signOut()}><LogOut size={16}/>Log out</button></div>
    <nav className="mt-6 flex flex-wrap gap-2" aria-label="Admin sections">{TABS.map(([k,l,I])=>(<button key={k} onClick={()=>setTab(k)} aria-current={tab===k} className={`btn ${tab===k?"btn-primary":"btn-ghost"}`}><I size={16}/>{l}</button>))}</nav>
    <div className="mt-8">{tab==="stats"&&<Stats/>}{tab==="projects"&&<Crud table="projects" fields={PF}/>}{tab==="posts"&&<Crud table="posts" fields={BF}/>}{tab==="skills"&&<Crud table="skills" fields={KF}/>}{tab==="settings"&&<SettingsForm/>}</div></main>);
}

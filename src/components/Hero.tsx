"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { T, type Lang } from "@/lib/i18n";
import { Download, FolderGit2, Mail } from "lucide-react";
const LINES = ["$ whoami\nahmed // pentester + full-stack dev // omdurman, sudan","$ nmap -sV target\n80/tcp open http Apache httpd\n443/tcp open ssl/http","$ curl -I https://target/server-status\nHTTP/1.1 200 OK  <-- report it, don't abuse it","$ ./disclose --responsibly\nreport saved. fix verified."];
export default function Hero({name,tagline,cv,avatar,bio,location,title,lang="en"}:{lang?:Lang;location:string;title:string;name:string;tagline:string;cv:string;avatar?:string|null;bio?:string|null}) {
  const t=T[lang].hero; const [i,setI]=useState(0); const [n,setN]=useState(0);
  useEffect(()=>{ const full=LINES[i]; if(n<full.length){const t=setTimeout(()=>setN(n+1),28);return()=>clearTimeout(t)} const t=setTimeout(()=>{setI((i+1)%LINES.length);setN(0)},1800);return()=>clearTimeout(t)},[i,n]);
  return (
  <header className="relative overflow-hidden">
    <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]"/>
    <div className="relative mx-auto grid max-w-6xl gap-8 px-5 pb-12 pt-10 sm:gap-12 sm:pb-24 sm:pt-16 lg:grid-cols-2 lg:items-center">
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {avatar&&<img src={avatar} alt={name} className="mb-5 h-24 w-24 rounded-full border-2 border-accent object-cover"/>}
        <p className="font-mono text-sm text-accent">{location}</p>
        <h1 className="mt-3 font-mono text-4xl font-bold leading-tight text-white sm:text-5xl">{name}</h1>
        <p className="mt-3 font-mono text-cyan">{title}</p>
        <p className="mt-6 max-w-lg text-lg text-ink/80">{tagline}</p>
        {bio&&<p className="mt-3 max-w-lg text-sm text-ink/70">{bio}</p>}
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-primary"><FolderGit2 size={16}/>{t.work}</a>
          <a href={cv} download className="btn btn-ghost !px-3 !py-2 text-xs sm:text-sm"><Download size={16}/>{t.cv}</a>
          <a href="#contact" className="btn btn-ghost !px-3 !py-2 text-xs sm:text-sm"><Mail size={16}/>{t.contact}</a>
        </div>
      </div>
      <div className="rounded-lg border border-white/10 bg-panel shadow-[0_0_60px_rgba(0,255,136,.08)]" role="img" aria-label="Animated terminal">
        <div className="flex gap-1.5 border-b border-white/10 px-4 py-3"><span className="h-2.5 w-2.5 rounded-full bg-red-500/70"/><span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70"/><span className="h-2.5 w-2.5 rounded-full bg-accent/70"/></div>
        <pre dir="ltr" className="min-h-[120px] whitespace-pre-wrap p-4 font-mono text-xs text-accent sm:min-h-[190px] sm:p-5 sm:text-sm">{LINES[i].slice(0,n)}<span className="animate-pulse">_</span></pre>
      </div>
    </div>
  </header>);
}

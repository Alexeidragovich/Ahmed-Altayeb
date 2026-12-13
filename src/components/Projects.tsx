import Link from "next/link";
import { Github, ExternalLink, FileText } from "lucide-react";
import { supabase, type Project } from "@/lib/supabase";
import Reveal from "./Reveal";
import { T, pick, type Lang } from "@/lib/i18n";
export const revalidate = 60;
export default async function Projects({lang="en"}:{lang?:Lang}){
  const t=T[lang].projects;
  const { data, error } = await supabase.from("projects").select("*").order("created_at",{ascending:true});
  const projects=(data ?? []) as Project[];
  return(<section id="projects" className="mx-auto max-w-6xl px-5 py-20"><Reveal>
    <h2 className="h2">{t.title}</h2>
    {error||!projects.length ? <p className="mt-8 rounded border border-white/10 bg-panel p-5 font-mono text-sm text-ink/70">{t.none}</p> :
    <div className="mt-8 grid gap-5 md:grid-cols-2">{projects.map(p=>(
      <article key={p.id} className="flex flex-col rounded-lg border border-white/10 bg-panel p-6 transition-colors hover:border-accent/50">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {p.image_url&&<img src={p.image_url} alt={p.title} className="mb-4 h-40 w-full rounded object-cover"/>}
        <p className="font-mono text-xs text-cyan">{pick(lang,p.category,p.category_ar)}{p.is_case_study&&` - ${t.conf}`}</p>
        <h3 className="mt-2 text-lg font-semibold text-white">{pick(lang,p.title,p.title_ar)}</h3>
        <p className="mt-3 flex-1 text-sm text-ink/75">{pick(lang,p.description,p.description_ar)}</p>
        <ul className="mt-4 flex flex-wrap gap-2">{(p.tech_stack??[]).map(t=><li key={t} className="rounded bg-white/5 px-2 py-1 font-mono text-xs text-accent">{t}</li>)}</ul>
        <div className="mt-5 flex gap-4 text-sm">
          {p.is_case_study&&<Link href="/case-studies/server-status-disclosure" className="flex items-center gap-1.5 text-accent hover:underline"><FileText size={15}/>{t.report}</Link>}
          {p.github_link&&<a href={p.github_link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-cyan"><Github size={15}/>{t.code}</a>}
          {p.live_link&&<a href={p.live_link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-cyan"><ExternalLink size={15}/>{t.live}</a>}
        </div></article>))}</div>}
  </Reveal></section>);}

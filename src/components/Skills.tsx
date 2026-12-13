import { Terminal, Radar, Bug, Skull, Activity, Database, FolderSearch, Code2, Server, Wrench, type LucideIcon } from "lucide-react";
import Reveal from "./Reveal";
import { T, pick, type Lang } from "@/lib/i18n";
import { supabase } from "@/lib/supabase";
const ICON:Record<string,LucideIcon>={"Burp Suite":Bug,Nmap:Radar,Nikto:Activity,Metasploit:Skull,Wireshark:Activity,SQLmap:Database,Gobuster:FolderSearch,Linux:Terminal,Python:Code2,Supabase:Server,PostgreSQL:Database};
const DEF=Object.keys(ICON);
export default async function Skills({lang="en"}:{lang?:Lang}){
  const { data } = await supabase.from("skills").select("name").eq("kind","tool").order("id");
  const tools:string[] = data?.length ? data.map(r=>r.name) : DEF;
  return(<section id="tools" className="mx-auto max-w-6xl px-5 py-20"><Reveal>
    <h2 className="h2">{T[lang].tools}</h2>
    <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">{tools.map(n=>{const I=ICON[n]??Wrench;return(<li key={n} className="flex items-center gap-3 rounded border border-white/10 bg-panel px-4 py-3 font-mono text-sm hover:border-cyan/60"><I size={18} className="text-accent"/>{n}</li>)})}</ul></Reveal></section>);
}

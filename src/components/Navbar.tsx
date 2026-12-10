"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
const L = [["About","/#about"],["Projects","/#projects"],["Tools","/#tools"],["Blog","/blog"],["Contact","/#contact"]];
export default function Navbar() {
  const path = usePathname(); const [open,setOpen] = useState(false);
  if (path.startsWith("/admin")) return null;
  return (<nav aria-label="Main" className="sticky top-0 z-40 border-b border-white/10 bg-bg/80 backdrop-blur">
    <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
      <Link href="/" className="font-mono text-accent">$ ahmed</Link>
      <ul className="hidden gap-6 font-mono text-sm md:flex">{L.map(([n,h])=><li key={n}><Link href={h} className="hover:text-cyan">{n}</Link></li>)}</ul>
      <button className="md:hidden" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </div>
    {open&&<ul className="border-t border-white/10 px-5 py-3 font-mono text-sm md:hidden">{L.map(([n,h])=><li key={n}><Link href={h} onClick={()=>setOpen(false)} className="block py-2 hover:text-cyan">{n}</Link></li>)}</ul>}
  </nav>);
}

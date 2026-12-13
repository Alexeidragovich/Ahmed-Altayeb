"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { T } from "@/lib/i18n";
export default function Navbar() {
  const path = usePathname(); const [open, setOpen] = useState(false);
  if (path.startsWith("/admin")) return null;
  const ar = path === "/ar" || path.startsWith("/ar/"); const t = T[ar ? "ar" : "en"].nav;
  const h = (id: string) => (ar ? `/ar#${id}` : `/#${id}`);
  const L = [[t.about, h("about")], [t.projects, h("projects")], [t.tools, h("tools")], [t.blog, ar ? "/ar/blog" : "/blog"], [t.contact, h("contact")]];
  const canToggle = path === "/" || path.startsWith("/blog") || ar;
  const target = ar ? (path.replace(/^\/ar/, "") || "/") : (path === "/" ? "/ar" : `/ar${path}`);
  return (<nav aria-label="Main" dir={ar ? "rtl" : "ltr"} className={`${ar ? "ar" : ""} sticky top-0 z-40 border-b border-white/10 bg-bg/80 backdrop-blur`}>
    <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
      <Link href={ar ? "/ar" : "/"} className="font-mono text-accent" dir="ltr">$ ahmed</Link>
      <ul className="hidden items-center gap-6 font-mono text-sm md:flex">{L.map(([n, hr]) => <li key={hr}><Link href={hr} className="hover:text-cyan">{n}</Link></li>)}
        {canToggle && <li><Link href={target} lang={ar ? "en" : "ar"} className="rounded border border-white/20 px-2 py-0.5 hover:border-cyan hover:text-cyan">{t.toggle}</Link></li>}</ul>
      <button className="md:hidden" aria-label={t.menu} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
    {open && <ul className="border-t border-white/10 px-5 py-3 font-mono text-sm md:hidden">{L.map(([n, hr]) => <li key={hr}><Link href={hr} onClick={() => setOpen(false)} className="block py-2 hover:text-cyan">{n}</Link></li>)}
      {canToggle && <li><Link href={target} lang={ar ? "en" : "ar"} onClick={() => setOpen(false)} className="block py-2 text-cyan">{t.toggle}</Link></li>}</ul>}
  </nav>);
}

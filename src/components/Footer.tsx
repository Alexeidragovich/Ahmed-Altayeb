import { T, type Lang } from "@/lib/i18n";
export default function Footer({ lang = "en" }: { lang?: Lang }) {
  const t = T[lang].footer; const b = lang === "ar" ? "/ar" : "";
  return <footer className="border-t border-white/10 py-8 text-center font-mono text-sm text-ink/60"><p className="mb-2 flex justify-center gap-5"><a href={`${b}/blog`} className="hover:text-cyan">{t.blog}</a><a href="/security" className="hover:text-cyan">{t.security}</a></p>{t.text}</footer>;
}

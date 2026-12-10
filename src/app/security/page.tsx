import Link from "next/link";
import { getSettings } from "@/lib/settings";
import Footer from "@/components/Footer";
export const revalidate = 60;
export const metadata = { title: "Responsible Disclosure Policy" };
const Sec=({t,children}:{t:string;children:React.ReactNode})=>(<section className="border-t border-white/10 py-6"><h2 className="font-mono text-lg font-bold text-accent">{t}</h2><div className="mt-3 space-y-3 text-ink/85">{children}</div></section>);
export default async function Security(){
  const s = await getSettings();
  return(<><main className="mx-auto max-w-3xl px-5 py-16">
    <Link href="/" className="font-mono text-sm hover:text-cyan">Back to portfolio</Link>
    <h1 className="mt-6 font-mono text-3xl font-bold text-white">Responsible Disclosure Policy</h1>
    <p className="mt-3 text-ink/80">I write about the pain of having nowhere to report a vulnerability, so this site has a clear way to report one.</p>
    <Sec t="How to report">{s.contact_email ? <p>Email <a className="font-mono text-cyan hover:underline" href={`mailto:${s.contact_email}`}>{s.contact_email}</a> with the affected URL, steps to reproduce, and the impact you see. You can also use the contact form on the <Link href="/#contact" className="text-cyan hover:underline">home page</Link>.</p> : <p>Use the contact form on the <Link href="/#contact" className="text-cyan hover:underline">home page</Link>.</p>}</Sec>
    <Sec t="What to expect"><ul className="list-disc space-y-1 pl-5"><li>A reply within 72 hours.</li><li>Updates while I investigate and fix the issue.</li><li>Credit in the fix notes if you want it.</li></ul></Sec>
    <Sec t="Scope">This website and its admin login. Please do not test other people&apos;s systems through it.</Sec>
    <Sec t="Ground rules"><ul className="list-disc space-y-1 pl-5"><li>Do not access, change or delete data that is not yours.</li><li>No denial-of-service, spam, or social engineering.</li><li>Give me reasonable time to fix the issue before sharing it publicly.</li></ul><p>Good-faith research that follows these rules is welcome.</p></Sec>
  </main><Footer/></>);
}

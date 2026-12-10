import { supabase } from "./supabase";
export type Settings = { site_name:string; tagline:string; contact_email:string|null; whatsapp:string|null; cv_url:string; bio:string|null; about:string|null; avatar_url:string|null; location:string; title:string };
const D: Settings = { site_name:"Ahmed El-tayeb Yosof", tagline:"I don't just find bugs. I document them, report them responsibly, and help fix them.", contact_email:process.env.NEXT_PUBLIC_CONTACT_EMAIL??null, whatsapp:process.env.NEXT_PUBLIC_WHATSAPP??null, cv_url:"/cv.pdf", bio:null, about:null, avatar_url:null, location:"Omdurman, Sudan", title:"Penetration Tester | Full-Stack Developer | Ethical Hacker" };
export async function getSettings(): Promise<Settings> {
  const { data } = await supabase.from("settings").select("*").eq("id",1).maybeSingle();
  return { ...D, ...Object.fromEntries(Object.entries(data ?? {}).filter(([,v]) => v)) } as Settings;
}

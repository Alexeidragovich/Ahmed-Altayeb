import Hero from "@/components/Hero"; import About from "@/components/About"; import Projects from "@/components/Projects";
import Skills from "@/components/Skills"; import Contact from "@/components/Contact"; import Footer from "@/components/Footer";
import { getSettings } from "@/lib/settings";
export const revalidate = 60;
export default async function Home(){const s=await getSettings();return(<><Hero name={s.site_name} tagline={s.tagline} cv={s.cv_url} avatar={s.avatar_url} bio={s.bio} location={s.location} title={s.title}/><main><About text={s.about}/><Projects/><Skills/><Contact EMAIL={s.contact_email} WA={s.whatsapp}/></main><Footer/></>)}

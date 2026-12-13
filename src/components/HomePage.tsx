import Hero from "./Hero"; import About from "./About"; import Projects from "./Projects";
import Skills from "./Skills"; import Contact from "./Contact"; import Footer from "./Footer";
import { getSettings } from "@/lib/settings";
import { T, type Lang } from "@/lib/i18n";
export default async function HomePage({ lang }: { lang: Lang }) {
  const s = await getSettings(); const ar = lang === "ar"; const d = T.ar.defaults;
  return (<>
    <Hero lang={lang} name={ar ? (s.site_name_ar ?? d.name) : s.site_name} tagline={ar ? (s.tagline_ar ?? T.ar.hero.tagline) : s.tagline}
      cv={s.cv_url} avatar={s.avatar_url} bio={ar ? (s.bio_ar ?? s.bio) : s.bio}
      location={ar ? (s.location_ar ?? d.location) : s.location} title={ar ? (s.title_ar ?? d.title) : s.title} />
    <main><About lang={lang} text={ar ? s.about_ar : s.about} /><Projects lang={lang} /><Skills lang={lang} />
      <Contact lang={lang} EMAIL={s.contact_email} WA={s.whatsapp} /></main>
    <Footer lang={lang} />
  </>);
}

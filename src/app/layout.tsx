import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import VisitCounter from "@/components/VisitCounter";
const inter = Inter({ subsets:["latin"], variable:"--font-inter" });
const mono = JetBrains_Mono({ subsets:["latin"], variable:"--font-mono" });
const arFont = Noto_Sans_Arabic({ subsets:["arabic"], variable:"--font-ar", preload:false });
export const metadata: Metadata = { title:"Ahmed El-tayeb Yosof | Penetration Tester & Full-Stack Developer", description:"Penetration tester and full-stack developer from Omdurman, Sudan. Responsible disclosure, secure code, honest reports." };
export default function RootLayout({ children }:{ children:React.ReactNode }) {
  return <html lang="en" className={`${inter.variable} ${mono.variable} ${arFont.variable}`}><body><VisitCounter/><Navbar/>{children}</body></html>;
}

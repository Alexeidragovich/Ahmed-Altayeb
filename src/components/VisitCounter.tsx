"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { supabase } from "@/lib/supabase";
// Logs only the page path and the day. No cookies, no IP, no user id.
export default function VisitCounter() {
  const path = usePathname();
  useEffect(() => {
    if (path.startsWith("/admin")) return;
    try { if (sessionStorage.getItem("v:" + path)) return; sessionStorage.setItem("v:" + path, "1"); } catch {}
    supabase.from("visits").insert({ path }).then(() => {});
  }, [path]);
  return null;
}

"use client";
import { useRef, useState } from "react";
import { Upload } from "lucide-react";
import { admin } from "@/lib/admin";
export default function ImageField({ name, initial }:{ name:string; initial?:string|null }) {
  const [url,setUrl]=useState(initial??""); const [msg,setMsg]=useState(""); const ref=useRef<HTMLInputElement>(null);
  async function pick(e:React.ChangeEvent<HTMLInputElement>){
    const f=e.target.files?.[0]; if(!f) return;
    if(!["image/jpeg","image/png","image/webp"].includes(f.type)) return setMsg("Use JPG, PNG or WebP.");
    if(f.size>2*1024*1024) return setMsg("Max size is 2 MB.");
    setMsg("Uploading...");
    const path=`${Date.now()}.${f.type.split("/")[1]}`;
    const {error}=await admin.storage.from("media").upload(path,f,{contentType:f.type});
    if(error) return setMsg(error.message);
    setUrl(admin.storage.from("media").getPublicUrl(path).data.publicUrl); setMsg("Uploaded. Press Save to keep it.");
  }
  return(<span className="mt-1 block">
    <input type="hidden" name={name} value={url}/>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    {url&&<img src={url} alt="Preview" className="mb-2 h-24 rounded border border-white/10 object-cover"/>}
    <input ref={ref} type="file" accept="image/jpeg,image/png,image/webp" onChange={pick} className="hidden"/>
    <button type="button" className="btn btn-ghost" onClick={()=>ref.current?.click()}><Upload size={16}/>Choose image</button>
    {url&&<button type="button" className="ml-3 text-xs underline" onClick={()=>setUrl("")}>Remove</button>}
    <span role="status" className="ml-3 font-mono text-xs text-accent">{msg}</span></span>);
}

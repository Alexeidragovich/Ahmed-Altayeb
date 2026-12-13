"use client";
import { useCallback, useEffect, useState } from "react";
import { Pencil, Trash2, Plus, Save, X } from "lucide-react";
import { admin } from "@/lib/admin";
import ImageField from "./ImageField";
export type Field = { k:string; label:string; type:"text"|"area"|"list"|"bool"|"num"|"image"|"select"; required?:boolean; options?:string[] };
/* eslint-disable @typescript-eslint/no-explicit-any */
export default function Crud({ table, fields }:{ table:string; fields:Field[] }) {
  const [rows,setRows]=useState<any[]>([]); const [edit,setEdit]=useState<any|null>(null); const [msg,setMsg]=useState("");
  const load=useCallback(async()=>{ const {data}=await admin.from(table).select("*").order("created_at",{ascending:false}); setRows(data??[]); },[table]);
  useEffect(()=>{ load(); },[load]);
  async function save(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault(); const d=new FormData(e.currentTarget); const body:any={};
    for(const f of fields){ const v=d.get(f.k);
      body[f.k]= f.type==="bool" ? v==="on" : f.type==="list" ? String(v??"").split(",").map(s=>s.trim()).filter(Boolean) : f.type==="num" ? Number(v||0) : (String(v??"").trim()||null); }
    const q = edit.id ? admin.from(table).update(body).eq("id",edit.id) : admin.from(table).insert(body);
    const {error}=await q; if(error){setMsg(error.message);return}
    setMsg("Saved."); setEdit(null); load();
  }
  async function del(id:number){ if(!window.confirm("Delete this item permanently?")) return; const {error}=await admin.from(table).delete().eq("id",id); setMsg(error?error.message:"Deleted."); load(); }
  const inp="w-full rounded border border-white/15 bg-bg px-3 py-2 text-sm focus:border-accent";
  return (<div>
    <div className="flex items-center justify-between"><p className="font-mono text-sm text-accent" role="status">{msg}</p>
      <button className="btn btn-primary" onClick={()=>{setMsg("");setEdit({})}}><Plus size={16}/>New</button></div>
    {edit && <form key={edit.id??"new"} onSubmit={save} className="mt-4 space-y-3 rounded-lg border border-accent/40 bg-panel p-5">
      {fields.map(f=>(<label key={f.k} className="block text-sm">{f.type==="bool"?null:f.label}
        {f.type==="area" ? <textarea name={f.k} dir={f.k.endsWith("_ar")?"rtl":"auto"} rows={7} required={f.required} defaultValue={edit[f.k]??""} className={inp}/>
        : f.type==="image" ? <ImageField name={f.k} initial={edit[f.k]}/>
        : f.type==="select" ? <select name={f.k} defaultValue={edit[f.k]??f.options?.[0]} className={inp}>{f.options?.map(o=><option key={o}>{o}</option>)}</select>
        : f.type==="bool" ? <span className="flex items-center gap-2"><input type="checkbox" name={f.k} defaultChecked={!!edit[f.k]}/>{f.label}</span>
        : <input name={f.k} dir={f.k.endsWith("_ar")?"rtl":"auto"} type={f.type==="num"?"number":"text"} required={f.required} defaultValue={f.type==="list"?(edit[f.k]??[]).join(", "):(edit[f.k]??"")} placeholder={f.type==="list"?"comma, separated":""} className={inp}/>}</label>))}
      <div className="flex gap-3"><button className="btn btn-primary"><Save size={16}/>Save</button><button type="button" className="btn btn-ghost" onClick={()=>setEdit(null)}><X size={16}/>Cancel</button></div>
    </form>}
    <ul className="mt-4 space-y-2">{rows.map(r=>(<li key={r.id} className="flex items-center justify-between gap-3 rounded border border-white/10 bg-panel px-4 py-3">
      <span className="truncate">{r.title??r.name}{r.published===false&&<span className="ml-2 font-mono text-xs text-yellow-400">draft</span>}</span>
      <span className="flex gap-2"><button aria-label={`Edit ${r.title??r.name}`} className="btn btn-ghost !px-2.5" onClick={()=>{setMsg("");setEdit(r)}}><Pencil size={15}/></button>
      <button aria-label={`Delete ${r.title??r.name}`} className="btn btn-ghost !px-2.5 hover:!border-red-400 hover:!text-red-400" onClick={()=>del(r.id)}><Trash2 size={15}/></button></span></li>))}
      {!rows.length&&<li className="font-mono text-sm text-ink/60">Nothing here yet. Click New to add the first one.</li>}</ul>
  </div>);
}

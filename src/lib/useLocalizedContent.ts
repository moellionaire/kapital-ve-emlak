import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n";

export function useLocalizedContent<T>(source:T):T {
 const {language}=useLanguage();
 const [content,setContent]=useState<T>(source);
 useEffect(()=>{
  let active=true;
  if(language==="az"){setContent(source);return;}
  setContent(source);
  fetch("/api/translate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:source,language})})
   .then(r=>r.ok?r.json():Promise.reject(new Error("Translation unavailable")))
   .then(data=>{if(active&&data.content)setContent(data.content as T);})
   .catch(()=>{if(active)setContent(source);});
  return()=>{active=false;};
 },[source,language]);
 return content;
}

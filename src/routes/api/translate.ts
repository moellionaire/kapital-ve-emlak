import { createFileRoute } from "@tanstack/react-router";
async function translate(value:string,target:"en"|"ru"):Promise<string>{
 if(!value.trim()||value.length<2||/^https?:\/\//i.test(value)||/^[A-Z0-9._/-]{1,14}$/.test(value)||/^\d+(\.\d+)?%?$/.test(value))return value;
 try{const u=new URL("https://translate.googleapis.com/translate_a/single");u.searchParams.set("client","gtx");u.searchParams.set("sl","auto");u.searchParams.set("tl",target);u.searchParams.set("dt","t");u.searchParams.set("q",value.slice(0,900));const r=await fetch(u,{signal:AbortSignal.timeout(6500)});if(!r.ok)return value;const d=await r.json() as unknown[][];return (d[0] as unknown[][]).map(x=>typeof x[0]==="string"?x[0]:"").join("")||value;}catch{return value;}
}
async function walk(v:unknown,target:"en"|"ru",key="",budget={n:0}):Promise<unknown>{
 if(typeof v==="string"){if(["id","path","image","url","ticker","number","formula","icon","tone","to","name"].includes(key)||budget.n++>120)return v;return translate(v,target);}
 if(Array.isArray(v))return Promise.all(v.map(x=>walk(x,target,key,budget)));
 if(v&&typeof v==="object"){const pairs=await Promise.all(Object.entries(v as Record<string,unknown>).map(async([k,x])=>[k,await walk(x,target,k,budget)] as const));return Object.fromEntries(pairs);}
 return v;
}
export const Route=createFileRoute("/api/translate")({server:{handlers:{POST:async({request})=>{
 const body=await request.json() as {content?:unknown;language?:string};
 if((body.language!=="en"&&body.language!=="ru")||body.content===undefined)return Response.json({error:"Invalid request"},{status:400});
 const content=await walk(body.content,body.language);
 return Response.json({content},{headers:{"Cache-Control":"no-store"}});
}}}});

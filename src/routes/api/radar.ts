import { createFileRoute } from "@tanstack/react-router";

function scan(html:string){
  const date=html.match(/Stock Indexes - ([A-Z][a-z]{2} \d{1,2}, \d{4}) - Premarket/)?.[1];
  const matches=[...html.matchAll(/\bs:"([A-Z.]{1,8})",n:"[^"]{1,240}",premarketChangePercent:([\d.]+),premarketPrice:([\d.]+),premarketVolume:(\d+),marketCap:(\d+)[,}]/g)];
  if(!date||!matches.length) throw Error("Data unavailable");
  const rows=matches.map(([,symbol,c,p,v,m])=>({symbol,change:+c,price:+p,volume:+v,cap:+m}))
    .filter(x=>x.change>=10&&x.volume>=500000&&x.cap>0&&x.cap<300000000&&x.price>=.3&&x.price<=5)
    .sort((a,b)=>b.volume-a.volume).slice(0,5);
  return {date,rows};
}
async function onRequestGet(){try{
  const r=await fetch("https://stockanalysis.com/markets/premarket/",{signal:AbortSignal.timeout(8000)});
  if(!r.ok) throw Error("Source unavailable");
  const result=scan(await r.text());
  return Response.json(result,{headers:{'cache-control':'public,max-age=60,s-maxage=180'}});
 }catch{return Response.json({error:'unavailable'},{status:503})}
}
export const Route = createFileRoute('/api/radar')({server:{handlers:{GET:()=>onRequestGet()}}});
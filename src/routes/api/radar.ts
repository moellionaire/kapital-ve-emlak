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
  try{
 const res=await fetch("https://scanner.tradingview.com/america/scan",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({columns:["name","premarket_change","premarket_close","premarket_volume","market_cap_basic","premarket_time"],sort:{sortBy:"premarket_change",sortOrder:"desc"},range:[0,300]}),signal:AbortSignal.timeout(4500)});
 const feed=await res.json() as {data:{s:string,d:[string,number,number,number,number,number]}[]};
 const all=feed.data.filter(x=>/^(NASDAQ|NYSE):/.test(x.s)&&x.d[5]>0);
 const stamp=Math.max(...all.map(x=>x.d[5]));
 if(stamp>0){
 const date=new Date(stamp*1000).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'America/New_York'});
 const rows=all.filter(x=>stamp-x.d[5]<43200).map(({d:[symbol,change,price,volume,cap]})=>({symbol,change,price:+Number(price).toFixed(4),volume,cap})).filter(x=>x.change>=10&&x.volume>=500000&&x.cap>0&&x.cap<300000000&&x.price>=.3&&x.price<=5).sort((a,b)=>b.volume-a.volume).slice(0,5);
 return Response.json({date,rows,tv:true},{headers:{'cache-control':'public,max-age=90'}});
 }
 }catch{/* use secondary source */}
 const r=await fetch("https://stockanalysis.com/markets/premarket/",{signal:AbortSignal.timeout(5500)});
  if(!r.ok) throw Error("Source unavailable");
  const result=scan(await r.text());
  return Response.json(result,{headers:{'cache-control':'public,max-age=60,s-maxage=180'}});
 }catch{return Response.json({error:'unavailable'},{status:503})}
}
export const Route = createFileRoute('/api/radar')({server:{handlers:{GET:()=>onRequestGet()}}});
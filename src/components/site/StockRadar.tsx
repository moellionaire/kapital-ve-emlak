import {useEffect,useState} from 'react';
import {useLanguage} from '@/lib/i18n';
type Data={tv?:boolean,date:string,rows:{symbol:string,price:number,volume:number,change:number,cap:number}[]};
export function StockRadar(){
 const {language}=useLanguage();
 const snapshot={"date":"Dec 31, 2026","rows":[{"symbol":"NAMI","change":71.124,"price":0.7935,"volume":43879778,"cap":2521429},{"symbol":"VIVK","change":73.524,"price":0.97,"volume":41494603,"cap":688742},{"symbol":"WNW","change":75.958,"price":1.07,"volume":20492090,"cap":138234973},{"symbol":"VEEA","change":28.194,"price":2.91,"volume":8203971,"cap":8590897},{"symbol":"TONX","change":34.926,"price":1.835,"volume":7794951,"cap":106739242}]};
 const [d,set]=useState<Data|null>(snapshot);
 useEffect(()=>{
  let active=true;
  async function refresh(){
   try{
    const r=await fetch('/api/radar',{signal:AbortSignal.timeout(12000)});
    const data=await r.json();
    if(active)set(r.ok&&Array.isArray(data?.rows)?data:snapshot);
   }catch{if(active)set(snapshot)}
  }
  refresh();const timer=setInterval(refresh,180000);
  return ()=>{active=false;clearInterval(timer)};
 },[]);
 const t=language==='ru'?['Радар акций','Объём','Архив','Нет данных','Нет совпадений','Данные могут запаздывать. Высокий риск. Проверьте новости и выпуск акций.','Цена','Изменение']:language==='en'?['Stock radar','Volume','Archive','Data unavailable','No matches','Data may lag. High risk. Check news and share issuance.','Price','Change']:['Səhm radarı','Həcm','Arxiv','Məlumat əlçatan deyil','Uyğun səhm yoxdur','Məlumat gecikə bilər. Risk yüksəkdir. Xəbərləri və yeni səhm emissiyasını yoxla.','Qiymət','Dəyişmə'];
 const archived=d&&new Date(d.date+' 00:00 UTC').toISOString().slice(0,10)!==new Date().toLocaleDateString('sv-SE',{timeZone:'America/New_York'});
 return <section id="radar" style={{margin:'24px auto',width:'min(94%,1100px)',padding:'clamp(14px,3vw,32px)',border:'1px solid #8298ac55',borderRadius:24,background:'#839bb010',fontVariantNumeric:'tabular-nums'}}>
 <small>US · PREMARKET　{archived?t[2]+' · ':''}{d?.date}</small>
 <h2 style={{fontSize:30,margin:'6px 0'}}>{t[0]}</h2>
 <small>$0.30–5　·　≥ +10%　·　{t[1]} ≥ 500K　·　Cap &lt; $300M</small>
 <style>{'#radar .rrow{display:grid;grid-template-columns:1fr 1fr 1fr 1fr;text-align:right;align-items:center;padding:12px 0;border-bottom:1px solid #8298ac44;font-size:clamp(12px,2vw,16px)}#radar .rrow>:first-child{text-align:left}#radar a:hover{text-decoration:underline}'}</style>
 <div className="rrow"><small>USD</small><small>{t[6]}</small><small>{t[7]}</small><small>{t[1]} ↓</small></div>
 {d?.rows.length?d.rows.map(x=><a className="rrow" key={x.symbol} href={'https://stockanalysis.com/stocks/'+x.symbol.toLowerCase()+'/'} target="_blank" rel="noopener noreferrer"><strong>{x.symbol} ↗</strong><span>${x.price}</span><b style={{color:'#10976e'}}>+{x.change.toFixed(1)}%</b><span>{(x.volume/1e6).toFixed(2)}M</span></a>):<p>{d===undefined?'…':d?t[4]:t[3]}</p>}
 <div style={{marginTop:14}}><small>{t[5]}　<a href={d?.tv?"https://www.tradingview.com/markets/stocks-usa/market-movers-pre-market-gainers/":"https://stockanalysis.com/markets/premarket/"}>{d?.tv?"TradingView":"Stock Analysis"} ↗</a></small></div>
 </section>
}
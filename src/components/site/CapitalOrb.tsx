import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import { markets, atlasLabels } from "@/content/atlas";
import coast from "./coast.json";

// Natural Earth 1:110m land (public domain), sampled into longitude runs per
// latitude. No map service, WebGL dependency or remote texture is needed.
const rad = Math.PI / 180;
const tau = Math.PI * 2;
type Point = [number, number, number];
function point(lat: number, lon: number): Point {
  return [Math.cos(lat)*Math.sin(lon), Math.sin(lat), Math.cos(lat)*Math.cos(lon)];
}
const sites = markets.map(m => point(m.lat*rad,m.lon*rad));
const dots: Point[] = [];
coast.forEach((runs, i) => {
  const phi = ((i+.5)/coast.length-.5)*Math.PI;
  const n = Math.round(2*coast.length*Math.cos(phi));
  for(let j=0;j<runs.length;j+=2){
    for(let k=runs[j]!; k<runs[j+1]!; k++)dots.push(point(phi,k*tau/n-Math.PI));
  }
});
const meridians = Array.from({ length:12 }, (_,i) =>
  Array.from({ length:101 }, (_,j) => point((j/100-.5)*Math.PI, i*tau/12)));
const parallels = Array.from({ length:7 }, (_,i) =>
  Array.from({ length:181 }, (_,j) => point((i-3)*Math.PI/8, j*tau/180)));

function arc(a: Point, b: Point): Point[] {
  const angle = Math.acos(Math.min(1,Math.max(-1,a[0]*b[0]+a[1]*b[1]+a[2]*b[2])));
  if(angle<.001)return [];
  return Array.from({length:65}, (_,i) => {
    const t=i/64, length=(1+Math.min(.22,angle*.18)*Math.sin(t*Math.PI))/Math.sin(angle);
    const u=Math.sin((1-t)*angle)*length, v=Math.sin(t*angle)*length;
    return [a[0]*u+b[0]*v,a[1]*u+b[1]*v,a[2]*u+b[2]*v];
  });
}

export function CapitalOrb() {
  const canvas=useRef<HTMLCanvasElement>(null);
  const [active,setActive]=useState(0);
  const { language }=useLanguage();
  const { theme }=useTheme();
  const copy=atlasLabels[language];
  const position=useRef({lon:26*rad,lat:26*rad});
  const focus=useRef<(i:number)=>void>(()=>{});
  useEffect(()=>{
    const el=canvas.current;
    if(!el)return;
    const g=el.getContext("2d");
    if(!g)return;
    const dark=theme==="dark", accent=dark?"#ff9857":"#e04b13", ocean=dark?"#242f36":"#eeeae0";
    const reduce=matchMedia("(prefers-reduced-motion: reduce)");
    let frame=0, visible=true, last=0, held=false, pointerX=0, pointerY=0, moving=false;
    const pos=position.current;
    let goal={...pos}, selected=active;
    let routes=sites.map(city=>arc(sites[selected]!,city));
    function render(){
      if(!g||!el)return;
      const sx=Math.sin(pos.lon),cx=Math.cos(pos.lon),sy=Math.sin(pos.lat),cy=Math.cos(pos.lat);
      function project([x,y,z]:Point): Point {
        const depth=z*cx+x*sx;
        return [x*cx-z*sx,depth*sy-y*cy,depth*cy+y*sy];
      }
      g.clearRect(0,0,el.width,el.height);
      g.save();
      const size=el.width, radius=size*.411;
      g.translate(size/2,size/2);g.scale(radius,radius);
      const disk=(x:number,y:number,r:number)=>{g.beginPath();g.arc(x,y,r,0,tau);g.fill()};
      const shade=g.createRadialGradient(-.37,-.44,0,0,0,1.05);
      shade.addColorStop(0,dark?"#0b131c":"#fcfbf4");
      shade.addColorStop(.78,ocean);shade.addColorStop(1,dark?"#41525e":"#cbc9bc");
      g.fillStyle=shade;disk(0,0,1);g.strokeStyle=dark?"#667785":"#a39f91";g.lineWidth=.002;g.stroke();
      const path=(points:Point[])=>{
        if(!g)return;
        let pen=false;g.beginPath();
        for(const pt of points){
          const [x,y,z]=project(pt);
          if(z<0 && x*x+y*y<1){pen=false;continue}
          if(pen)g.lineTo(x,y);else g.moveTo(x,y);
          pen=true;
        }
        g.stroke();
      };
      g.strokeStyle=dark?"#ffffff21":"#4348362e";
      for(const line of [...meridians,...parallels])path(line);
      g.fillStyle=dark?"#d7e3ec":"#162630";
      g.beginPath();
      for(const pt of dots){
        const [x,y,z]=project(pt);
        if(z<.02)continue;
        const r=.0058+.0022*z;
        g.moveTo(x+r,y);g.arc(x,y,r,0,tau);
      }
      g.fill();
      g.lineWidth=.005;g.strokeStyle=accent;
      routes.forEach(path);
      sites.forEach((pt,i)=>{
        const [x,y,z]=project(pt);
        if(z<0)return;
        g.fillStyle=dark?"#101820":"#fcfbf5";disk(x,y,.026);
        g.fillStyle=accent;disk(x,y,.0175);
        if(i!==selected)return;
        g.lineWidth=.004;g.beginPath();g.arc(x,y,.048,0,tau);g.stroke();
        const name=markets[i]!.names[language];
        g.save();
        g.translate(x,y);
        const unit=Math.max(.001, .54/el.clientWidth);
        g.scale(unit,unit);
        g.font="bold 55px Arial, sans-serif";
        const width=g.measureText(name).width+82;
        const bx=Math.max((-1.1-x)/unit,Math.min((1.1-x)/unit-width,40));
        g.fillStyle=dark?"#f2eee4":"#16212a";g.fillRect(bx,-137,width,105);
        g.fillStyle=dark?"#12202b":"#fff";g.textBaseline="middle";g.fillText(name,bx+41,-83);
        g.restore();
      });
      g.restore();
    }
    function tick(now:number){
      frame=0;
      if(!visible||document.hidden)return;
      const dt=Math.min(52,now-last);last=now;
      if(!held&&moving){
        const a=reduce.matches?1:1-Math.exp(-dt/160);
        pos.lat+=(goal.lat-pos.lat)*a;pos.lon+=(goal.lon-pos.lon)*a;
        moving=Math.abs(goal.lon-pos.lon)+Math.abs(goal.lat-pos.lat)>.0004;
      }
      render();
      if(moving&&!held)frame=requestAnimationFrame(tick);
    }
    function draw(){if(!frame)frame=requestAnimationFrame(tick)}
    focus.current=i=>{
      selected=i;
      routes=sites.map(city=>arc(sites[i]!,city));
      const delta=markets[i]!.lon*rad-pos.lon;
      goal={lon:pos.lon+Math.atan2(Math.sin(delta),Math.cos(delta)),lat:markets[i]!.lat*rad*.82};
      moving=true;draw();
    };
    function size(){
      if(!el)return;
      const n=Math.round(Math.min(1520,el.clientWidth*Math.min(2.5,devicePixelRatio)));
      if(n>0){el.width=el.height=n;draw()}
    }
    function start(e:PointerEvent){if(!e.isPrimary||e.button!==0)return;held=true;moving=false;pointerX=e.clientX;pointerY=e.clientY;el?.setPointerCapture(e.pointerId)}
    function move(e:PointerEvent){
      if(!held||!e.isPrimary||!el)return;
      pos.lon-=(e.clientX-pointerX)*3/el.clientWidth;
      pos.lat=Math.max(-1.25,Math.min(1.25,pos.lat+(e.clientY-pointerY)*2/el.clientWidth));
      pointerX=e.clientX;pointerY=e.clientY;draw();
    }
    function stop(){held=false}
    function visibility(){if(!document.hidden)draw()}
    const observer=new ResizeObserver(size);
    const view=new IntersectionObserver(([entry])=>{visible=entry?.isIntersecting??true;if(visible)draw()});
    observer.observe(el);view.observe(el);size();
    document.addEventListener("visibilitychange",visibility);
    el.addEventListener("pointerdown",start);el.addEventListener("pointermove",move);el.addEventListener("lostpointercapture",stop);
    return ()=>{
      observer.disconnect();view.disconnect();cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange",visibility);
      el.removeEventListener("pointerdown",start);el.removeEventListener("pointermove",move);el.removeEventListener("lostpointercapture",stop);
    };
  },[language,theme]);
  return <div className="atlas">
    <div className="atlas-map">
      <canvas ref={canvas} role="img" aria-label={copy.rotate+" · "+markets[active]!.names[language]}/>
    </div>
    <div className="atlas-places" role="group" aria-label={copy.center}>
      {markets.map((city,i)=><button key={city.names.en} type="button" aria-pressed={active===i}
        onClick={()=>{setActive(i);focus.current(i)}}>{city.names[language]}</button>)}
    </div>
  </div>;
}

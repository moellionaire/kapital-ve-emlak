// Native scrolling stays in charge of touch momentum, anchors and keyboard navigation.
(()=>{
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 const selector='.project,.course,.atlas-map,.show-slide,.heroVisual,.productImage,.detailShot,.drink,.world-card,.prism,.scene,.topic-chapters>a';
 const visible=new Set();
 const observer=new IntersectionObserver(list=>{for(const {target,isIntersecting} of list){
   if(isIntersecting)visible.add(target);else visible.delete(target);
 }schedule()},{rootMargin:'100px'});
 let frame=0,selected=null;
 function update(){
   frame=0;if(media.matches)return;
   const height=window.innerHeight;
   const coords=Array.from(visible,el=>[el,el.getBoundingClientRect()]);
   for(const [el,r] of coords){
     const y=Math.min(1,Math.max(-1,(r.top+r.height/2-height/2)*2/(height+r.height)));
     el.style.setProperty('--travel',y.toFixed(3));
   }
 }
 function schedule(){if(!frame&&!media.matches)frame=requestAnimationFrame(update)}
 function reset(){
   if(!selected)return;
   for(const name of ['--pitch','--yaw','--shine-x','--shine-y'])selected.style.removeProperty(name);
   selected=null;
 }
 function track(e){
  if(media.matches)return;
  const el=e.target.closest?.(selector);
  if(el!==selected)reset();
  if(!el)return;
  selected=el;
  const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  el.style.setProperty('--pitch',(0.5-y)*9+'deg');
  el.style.setProperty('--yaw',(x-.5)*11+'deg');
  el.style.setProperty('--shine-x',100*x+'%');el.style.setProperty('--shine-y',100*y+'%');
 }
 function bind(){
  observer.disconnect();visible.clear();reset();
  document.querySelectorAll(selector).forEach(el=>{el.classList.add('kinetic');observer.observe(el)});
  schedule();
 }
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);
 document.addEventListener('pointermove',track,{passive:true});
 document.addEventListener('pointerdown',track,{passive:true});
 document.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')reset()});
 document.addEventListener('pointercancel',reset);document.documentElement.addEventListener('pointerleave',reset);
 media.addEventListener('change',bind);
 const root=document.querySelector('#menuGrid, main.flex-1');
 if(root)new MutationObserver(bind).observe(root,{childList:true,subtree:root.matches('main')});
 bind();
})();

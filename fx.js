{
const logo=document.querySelector('.logo'),st=document.getElementById('st'),rv=document.getElementById('rv'),ha=document.getElementById('ha'),hint=document.getElementById('hint');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const root=document.documentElement;
let tx=-999,ty=-999,x=-999,y=-999,active=false,raf=0;
const size=()=>{const r=Math.round(Math.max(80,Math.min(130,Math.min(innerWidth,innerHeight)*.15)));root.style.setProperty('--r',r+'px')};
const put=()=>{const o=rv.getBoundingClientRect();rv.style.setProperty('--x',(x-o.left)+'px');rv.style.setProperty('--y',(y-o.top)+'px');const b=logo.getBoundingClientRect();logo.style.setProperty('--x',(x-b.left)+'px');logo.style.setProperty('--y',(y-b.top)+'px');ha.style.transform=`translate(${x}px,${y}px)`};
const tick=()=>{x+=(tx-x)*.18;y+=(ty-y)*.18;put();raf=(Math.abs(tx-x)>.3||Math.abs(ty-y)>.3)?requestAnimationFrame(tick):0};
const move=e=>{tx=e.clientX;ty=e.clientY;if(!active){active=true;st.classList.add('on');if(hint)hint.classList.add('gone');if(calm||x<-900){x=tx;y=ty;put();return}}if(calm){x=tx;y=ty;put()}else if(!raf)raf=requestAnimationFrame(tick)};
const leave=()=>{active=false;st.classList.remove('on');tx=ty=x=y=-999;put()};
addEventListener('pointermove',move);
addEventListener('pointerdown',move);
addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')leave()});
addEventListener('pointercancel',leave);
document.addEventListener('mouseleave',leave);
addEventListener('resize',size);
size();
}

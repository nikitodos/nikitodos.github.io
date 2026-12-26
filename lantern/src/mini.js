// Small map of the flight in the corner: it shows where the spacecraft is, so that the main view does not have to move away.
import {dot,sub,len,mix,clamp,RE,RM,TAU,RAD} from './math.js';
import {LEO,LLO,apo} from './journey.js';
import {nf,t} from './text.js';
import {g} from './guide.js';
const V={k:null,x:0,y:0,s:0,id:''};let asc=null;
export function drawMini(q,S,cur,fl,ch,specs){
 const can=S.mode==='journey'&&!['surface','base','sun'].includes(ch.c)&&!!cur,on=can&&!S.wide;if(q.hidden===can)q.hidden=!can;q.classList.toggle('back',can&&S.wide);if(!on){V.id='';if(can){const l=t('Vista ravvicinata','Close view'),e=q.lastElementChild;if(e.textContent!==l)e.textContent=l}return}
 const c=q.firstElementChild,cap=q.lastElementChild,w=q.clientWidth,h=c.clientHeight,r=Math.min(devicePixelRatio||1,2);if(!w)return;if(c.width!==Math.round(w*r)||c.height!==Math.round(h*r)){c.width=Math.round(w*r);c.height=Math.round(h*r)}
 const x=c.getContext('2d');x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,w,h);const ice='#8fe4ff',am='#ffbd68',dim='rgba(160,195,225,.42)';let txt='';
 const dotc=(X,Y,a,b=3.4)=>{x.fillStyle=a;x.beginPath();x.arc(X,Y,b,0,TAU);x.fill()};
 if(ch.c==='launch'){
  asc??=Array.from({length:121},(_,i)=>{const a=fl.ascent(i/120);return [a.h,Math.acos(clamp(dot(a.up,fl.pad().up),-1,1))]});
  const m=asc.at(-1)[1],P=([a,b])=>{const X=b/m;return [14+X*(w-30),h-13-(a/300)*(h-34)+X*X*7]},line=(n,a,l)=>{x.strokeStyle=a;x.lineWidth=l;x.beginPath();for(let i=0;i<=n;i++){const q=P(asc[i]);i?x.lineTo(...q):x.moveTo(...q)}x.stroke()};
  x.strokeStyle='rgba(120,175,215,.6)';x.lineWidth=1.4;x.beginPath();for(let i=0;i<=30;i++){const q=P([0,m*i/30]);i?x.lineTo(...q):x.moveTo(...q)}x.stroke();
  line(120,dim,1.2);line(Math.floor(S.u*120),ice,2.2);const ev=specs[ch.k].ev;for(const k in ev)dotc(...P(asc[Math.round(ev[k]*120)]),am,2.1);const a=fl.ascent(S.u);dotc(...P([a.h,Math.acos(clamp(dot(a.up,fl.pad().up),-1,1))]),'#fff');txt=g('height')+' '+nf(a.h,a.h<10?1:0)+' km'
 }else{
  const st=cur,moon=['capture','sepC','landing'].includes(ch.c),far=ch.c==='transfer',A=moon?fl.p:fl.P,B=moon?fl.q:fl.Q,O=moon?fl.moon1:[0,0,0],pr=p=>{const d=sub(p,O);return [dot(d,A),dot(d,B)]};
  const W=ch.c==='dock'?[0,0,LEO*1.25]:far?(()=>{const m=pr(fl.moon1),o=pr(fl.moon0),x0=Math.min(0,m[0],o[0]),x1=Math.max(0,m[0],o[0]),y0=Math.min(0,m[1],o[1]),y1=Math.max(0,m[1],o[1]);return [(x0+x1)/2,(y0+y1)/2,Math.max((y1-y0)/2*1.25,(x1-x0)/2*1.25*h/w,6e4)]})():ch.c==='capture'?[-2450,0,3900]:moon?[0,0,LLO*1.35]:[-9000,0,13500];
  if(V.id!==S.slot+(moon?'m':'e')){V.id=S.slot+(moon?'m':'e');[V.x,V.y,V.s]=W}else{V.x+=(W[0]-V.x)*.05;V.y+=(W[1]-V.y)*.05;V.s*=Math.pow(W[2]/V.s,.05)}
  const k=h/2/V.s,P=p=>{const [a,b]=pr(p);return [w/2+(a-V.x)*k,h/2-(b-V.y)*k]},path=(n,f,a,l,d)=>{x.strokeStyle=a;x.lineWidth=l;x.setLineDash(d||[]);x.beginPath();for(let i=0;i<=n;i++){const q=P(f(i/n));i?x.lineTo(...q):x.moveTo(...q)}x.stroke();x.setLineDash([])};
  const [bx,by]=P(O),R=Math.max(3.5,(moon?RM:RE)*k);x.fillStyle=moon?'#a9adb4':'#3d7fb5';x.beginPath();x.arc(bx,by,R,0,TAU);x.fill();
  if(moon){if(ch.c==='capture')path(120,f=>fl.capture(f).pos,dim,1.2);if(st.cap===1)path(80,f=>fl.capture(f*st.frac).pos,ice,2.2);if(st.cap>=2)path(90,f=>fl.moonDir(f*TAU).map((v,i)=>v*LLO+O[i]),dim,1.2);if(st.cap===3)path(70,f=>fl.descent(f*.95).pos,am,1.8);dotc(...P(fl.siteC),am,2.4);txt=st.h!==undefined?g('height')+' '+nf(st.h,st.h<10?1:0)+' km':g('height')+' '+nf(len(sub(st.pos,O))-RM,0)+' km'}
  else if(far){const pts=fl.f.path,n=pts.findIndex(q=>q[0]>st.v),N=n<0?pts.length-1:n;const run=(m,a,l,o,d)=>{x.strokeStyle=a;x.lineWidth=l;x.setLineDash(d||[]);x.beginPath();for(let i=0;i<=m;i+=1){const q=P(pts[i].slice(o,o+3));i?x.lineTo(...q):x.moveTo(...q)}x.stroke();x.setLineDash([])};run(pts.length-1,dim,1.2,1);run(pts.length-1,'rgba(210,215,230,.4)',1,4,[3,4]);run(N,ice,2.2,1);dotc(...P(st.moon),'#c9ccd2',4.2);txt=nf(len(sub(st.pos,st.moon)),0)+' km → '+t('Luna','Moon')}
  else{path(90,f=>fl.leoDir(f*TAU).map(v=>v*LEO),dim,1);if(ch.c!=='dock'){const s=st.arc??-1;for(let i=0;i<3;i++){path(120,f=>fl.ellipse(i,f).pos,i<s?'rgba(143,228,255,.45)':dim,1.1);if(i===s)path(90,f=>fl.ellipse(i,f*st.frac).pos,ice,2.2)}}txt=g('height')+' '+nf(len(st.pos)-RE,0)+' km'}
  dotc(...P(st.pos),'#fff')
 }
 if(cap.textContent!==txt)cap.textContent=txt
}

import * as T from 'three';
import {World} from './world.js';
import {Flight,LEO,LLO,padT,endT,apo} from './journey.js';
import {drawMini} from './mini.js';
import {launcher,specs} from './launchers.js';
import {earthPad,puff,Base,deck,deckY,spots,spotName,height,offices} from './surface.js';
import {preload,setOnload,model,need,loaded,whenLoaded,release as openMeshes} from './models.js';
import {bodies,horizon,eq} from './sky.js';
import {add,sub,mul,dot,cross,len,norm,mix,mixv,clamp,ease,part,rot,flat,slerp,basisQ,zoomPath,apply,geo,east,v3,conic,kepler,RE,RM,AU,TAU,RAD} from './math.js';
import {app,t,nf,day,deliveries,sites,lightD,vehicles,nodes} from './text.js';
import {ui} from './ui.js';
import {caption,topic,g} from './guide.js';
import {SkyObjects,PL,webb,orbits,sat,secret,secretNow,setTle} from './skyobj.js';
import {loadTerrain,shade,sunlit,lit} from './terrain.js';
import {FM,flyStart,flyStep,press,release,gates,PORT} from './dockgame.js';
const $=q=>document.querySelector(q);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
export const S={easy:(()=>{try{return localStorage.lanternTech!=='1'}catch{return true}})(),voice:false,size:false,mode:'home',slot:2,ch:0,u:0,play:false,speed:1,launch:0,vehicle:'stack',cut:false,lite:false,node:-1,fault:false,time:4100,run:true,rate:900,sel:null,
 sky:{place:'earth',lat:45.46,lon:9.19,city:'Milano',off:0,az:180,alt:35,fov:62,gyro:false,lines:true,rate:0},view:0,big:false,wide:false,tour:'',pick:false};
const W=(()=>{try{return new World($('#gl'))}catch(e){document.body.classList.add('ready','nogl');$('#body').innerHTML='<h1>LANTERN</h1><p>'+t('Questo browser non ha WebGL attivo, quindi il modello 3D non può partire. Prova con un browser aggiornato.','WebGL is not active in this browser, so the 3D model cannot start. Try an up-to-date browser.')+'</p>';throw e}})();let flights=null,cargo=null,solar=null,base=null,fl=null;const cache={},pads={},decks={};
export const flight=()=>fl;export const data=()=>({flights,cargo,solar});
export const chapters=()=>{const L=lightD[S.slot],o=[];const n=L?['ng','fh2']:['ng','fh2','fh1'];if(S.slot===0)o.push({c:'launch',v:'a62',k:'a62',s:42});
 n.forEach(k=>o.push({c:'launch',v:k,k:k.slice(0,2),s:42}));
 o.push({c:'dock',s:26},{c:'depart',s:26},{c:'sepA',s:13},{c:'inject',s:24});if(!L)o.push({c:'sepB',s:13});o.push({c:'transfer',s:24},{c:'capture',s:20},{c:'sepC',s:15},{c:'landing',s:34},{c:'surface',s:30},{c:'base',s:16},{c:'sun',s:26});return o};
let list=chapters();export const chapterList=()=>list;export const chapter=()=>list[S.ch];

// ------------------------------------------------------------------ camera
// a rig = function returning {p: focus km, d: distance km, dir: unit vector focus -> eye, up}
let rig=null,rigId='',prev=null,mixT=1,mixS=1,path=null;const user={yaw:0,pitch:0,zoom:0,vy:0,vp:0,vz:0,px:0,pz:0,lo:-9,hi:5,zc:null};
const dirOf=(up,f,yaw,pitch)=>{const F=flat(f,up),R=cross(up,F),c=Math.cos(pitch);return add(add(mul(F,c*Math.cos(yaw)),R,c*Math.sin(yaw)),up,Math.sin(pitch))};
const R=(p,d,up,f,yaw,pitch,o={})=>{const y=yaw*RAD+user.yaw,q=clamp(pitch*RAD+user.pitch,o.min??-1.5,o.max??1.5);d*=W.w<W.h?(o.pf||1.28):1;if(mapMode()||S.mode==='vehicles'){user.lo=Math.log((o.dmin??d*.12)/d);user.hi=Math.log((o.dmax??d*14)/d);user.zoom=clamp(user.zoom,user.lo,user.hi)}return {p,d:clamp(d*Math.exp(user.zoom),o.dmin??d*.12,o.dmax??d*14),up,dir:dirOf(up,f,y,q)}};
// Flight camera: one steady view per scale. The frame that turns with the ship and the distances are followed with a delay and a limited rate,
// so nothing jumps; what the user adds with drag and zoom is kept for as long as the scale does not change.
const FC={id:'',q:null,v:null,go:false};let DT=0,cutKey='',cutNow=false,jumps=0,lastDraw=null;
function follow(id,w){ // w: {p,U,F,d,fy,axis,yaw,pitch,o}
 const n=cross(w.U,flat(w.F,w.U)),q=basisQ(n,w.U,cross(n,w.U)),v=[Math.log(w.d),w.yaw,w.pitch,w.fy||0];
 if(FC.id!==id||!FC.q){FC.id=id;FC.off=null;FC.v=v}
 else{ // the frame is followed exactly; only the step between two phases is spread over time
  if(FC.ch!==S.ch){const o=FC.q.clone().multiply(tq.copy(q).invert());if(o.w<0)o.set(-o.x,-o.y,-o.z,-o.w);FC.off=o}
  const k=1-Math.exp(-DT/.9);let m=0;if(FC.off){const a=2*Math.acos(Math.min(1,FC.off.w));if(a<.004)FC.off=null;else{FC.off.slerp(new T.Quaternion(),Math.min(k,.6*DT/a));m=2}}
  FC.v=FC.v.map((x,i)=>{const lim=[.55,26,24,9][i]*DT,s=clamp((v[i]-x)*k,-lim,lim);m=Math.max(m,Math.abs(v[i]-x)/[.02,.4,.4,.2][i]);return x+s});FC.go=m>1}
 FC.ch=S.ch;if(FC.off)q.premultiply(FC.off);FC.q=q;
 const [d,y,h,f]=FC.v;FC.now={p:w.axis?add(w.p,w.axis,f/1000):w.p,d:Math.exp(d)/1000,U:axis(FC.q,1),F:axis(FC.q,2),yaw:y,pitch:h,o:w.o};
 shot(id,()=>{const c=FC.now;return R(c.p,c.d,c.U,c.F,c.yaw,c.pitch,c.o)})}
// a change of scale is a short dissolve: the last picture stays on top and fades
const groupKey=()=>{if(S.mode!=='journey')return S.mode==='sky'?'sky':'*';const c=list[S.ch].c,w=S.wide&&canWide(c);const g=c==='launch'?'l'+list[S.ch].v:c==='landing'||c==='surface'||c==='base'?'g':c==='sun'?'s':'f';return S.slot+'|'+jumps+'|'+(w?'w'+(['launch','dock','depart','sepA','inject','sepB'].includes(c)?'E':c==='transfer'?'T':c==='landing'?'L':'C'):g)};
export const canWide=c=>!['surface','base','sun'].includes(c);
function dissolve(){const k=groupKey();if(k===cutKey)return;const was=cutKey;cutKey=k;if(!was||!lastDraw||was===k||was==='*'&&k==='*'||was==='sky'||k==='sky'||was==='*'&&S.mode!=='journey')return;
 const o=$('#fade');try{const w=el.width,h=el.height;W.render(lastDraw);const q=Math.min(1,1600/w);o.width=w*q;o.height=h*q;o.getContext('2d').drawImage(el,0,0,o.width,o.height);o.style.transition='none';o.style.opacity=1;void o.offsetWidth;o.style.transition='';o.style.opacity=0}catch{}cutNow=true}
// the frame of a view is {p focus, d distance, q orientation (z = focus -> eye)}
const frameOf=b=>{const y=norm(flat(b.up,b.dir)),x=cross(y,b.dir);return {p:b.p,d:b.d,q:basisQ(x,y,b.dir)}};
const anchor=()=>cur?.pos||null;let anc=null,lift=null; // anc: ship position at the previous frame, lift: how far the old focus has been carried
const rate={z:0,ax:new T.Vector3(1,0,0),w:0};
export function shot(id,f,quick){if(id===rigId)return;rigId=id;const now=view;user.yaw=user.pitch=user.zoom=user.vy=user.vp=user.vz=user.px=user.pz=0;user.lo=-9;user.hi=5;user.zc=null;rig=f;if(!now||cutNow||calm&&quick!==2){cutNow=false;mixT=1;anc=null;rate.w=rate.z=0;view=null;return}
 // keep the motion that the camera has now and let it fade out
 prev={p:now.p,d:now.d,q:now.q.clone(),z:clamp(rate.z,-4,4),w:Math.min(rate.w,1.5),ax:rate.ax.clone(),t:0,follow:now.d<400&&!!anc};
 const b=frameOf(f()),z=zoomPath(len(sub(b.p,prev.follow&&anchor()?carry(prev.p):prev.p)),now.d,b.d),turn=now.q.angleTo(b.q);mixS=clamp(1.5+.36*z.S+.35*turn,1.5,quick?3:6);mixT=0}
const carry=p=>{const a=anchor();if(!a||!anc)return p;const m=sub(a,anc),l=len(m);if(l>(ancCh===S.slot*50+S.ch?2500:30)){prev.follow=false;return p}return add(p,m)};let ancCh=-1;
let view=null;
function camera(dt){
 if(!rig)return;const b=frameOf(rig());let v=b;
 if(mixT<1){mixT=Math.min(1,mixT+dt/mixS);prev.t+=dt;if(prev.follow)prev.p=carry(prev.p);
  const f=.35*(1-Math.exp(-prev.t/.35)),d0=prev.d*Math.exp(prev.z*f),q0=tq.setFromAxisAngle(prev.ax,prev.w*f).multiply(prev.q),s=ease(mixT),gap=len(sub(b.p,prev.p)),z=zoomPath(gap,d0,b.d),[u,w]=z.at(s);
  if(mixT<1)v={p:mixv(prev.p,b.p,gap<1e-9?1:u),d:w,q:q0.clone().slerp(b.q,s)}}
const old=view;anc=anchor();ancCh=S.slot*50+S.ch;
 v.dir=axis(v.q,2);v.up=axis(v.q,1);
 view=v;let eye=add(v.p,v.dir,v.d);
 // keep the eye above the bodies
 const over=base?.g.visible&&fl&&len(sub(eye,fl.siteC))<21;for(const [c,r] of over?[]:[[[0,0,0],RE],[W.moonPos,RM]]){const q=sub(eye,c),l=len(q);if(l<r+.0012&&l>r*.5)eye=add(c,q,(r+.0012)/l)}
 if(base?.g.visible&&fl){const q=sub(eye,fl.siteC),y=dot(q,fl.siteUp)*1000,x=dot(q,fl.siteE)*1000,z=dot(q,fl.siteS)*1000;if(Math.hypot(x,z)<21000){const h=height(x,z)+1.6;if(y<h)eye=add(eye,fl.siteUp,(h-y)/1000)}}
 W.eye=eye;const back=norm(sub(eye,v.p)),x=norm(cross(v.up,back)),y=cross(back,x),k=part(mixT,.7,1);W.cam.quaternion.copy(v.q);if(k>0)W.cam.quaternion.slerp(basisQ(x,y,back),k*k*(3-2*k));if(k>0){const q=W.cam.quaternion.clone(),d=len(sub(eye,v.p));view={p:add(eye,axis(q,2),-d),d,q,dir:axis(q,2),up:axis(q,1)}}
 if(old&&dt>0){rate.z=Math.log(view.d/old.d)/dt;tq.copy(old.q).invert().premultiply(view.q);if(tq.w<0)tq.set(-tq.x,-tq.y,-tq.z,-tq.w);const a=2*Math.acos(Math.min(1,tq.w));rate.w=a/dt;if(a>1e-6)rate.ax.set(tq.x,tq.y,tq.z).normalize()}
 const wide=innerWidth>innerHeight&&innerWidth>820,fy=S.mode==='fly'&&!wide&&W.h>W.w?FM.done?.25:.10:null,ox=S.mode==='fly'&&!FM.done&&W.h<=520&&W.w>W.h?.13*W.w:ui.free()?0:wide?-.135*W.w:0,oy=fy!==null?fy*W.h:ui.free()?0:wide?.02*W.h:ui.sheetOpen()?.17*W.h:.05*W.h;
 {const k=1-Math.exp(-dt*4);off.x+=(ox-off.x)*k;off.y+=(oy-off.y)*k;off.go=Math.abs(ox-off.x)+Math.abs(oy-off.y)>.5}W.cam.fov=wide?36:clamp(36*Math.pow(W.h/W.w,.55),36,58);W.cam.setViewOffset(W.w,W.h,off.x,off.y,W.w,W.h)
}
const off={x:0,y:0},tq=new T.Quaternion(),tv=new T.Vector3();const axis=(q,k)=>{tv.set(+(k===0),+(k===1),+(k===2)).applyQuaternion(q);return [tv.x,tv.y,tv.z]};
// light: the Sun of the flight, or a studio direction for the Moon views; it turns slowly during a transition
let sunV=null;const sunFor=()=>{const m=S.mode;if(m==='orbits'){const [p,q]=elfo(),n=cross(p,q);return norm(add(add(mul(n,.66),q,-.72),p,.15))}if(m==='home'){const f=moonFace(),r=cross(fl.north,f);return norm(add(add(mul(f,.62),r,-.80),fl.north,.10))}if(m==='vehicles')return norm(add(add(mul(fl.vf,.72),cross(fl.north,fl.vf),.35),fl.north,.45));return fl.sun};
const sunNow=dt=>{const g=sunFor();sunV=!sunV||mixT>=1||calm?(sunV&&dot(sunV,g)<.9999&&mixT>=1?slerp(sunV,g,Math.min(1,dt*3)):g):slerp(sunV,g,Math.min(1,dt*2.2));return sunV};

// ------------------------------------------------------------------ labels
const pool=[],pins=$('#pins'),occ=[];let nl=0;const m4=new T.Vector3();
function project(rel){m4.set(rel[0],rel[1],rel[2]);const l=m4.length();m4.multiplyScalar(1/l).applyQuaternion(qi);if(m4.z>-.02)return null;m4.applyMatrix4(W.cam.projectionMatrix);return [(m4.x+1)/2*W.w,(1-m4.y)/2*W.h]}
const qi=new T.Quaternion();
const hidden=(p,c,r)=>{const d=sub(p,W.eye),l=len(d),u=mul(d,1/l),q=sub(c,W.eye),s=dot(q,u);if(s<=0||s>l)return false;return len(q)**2-s*s<r*r*.998};
export const targets=[];
function label(o){ // {id,p|v,text,sub,c,go,kind,dy}
 let rel=o.v||sub(o.p,W.eye);if(!o.v&&!o.solid){if(hidden(o.p,[0,0,0],RE)||hidden(o.p,W.moonPos,RM))return}
 const s=project(rel);if(!s||s[0]<-20||s[0]>W.w+20||s[1]<30||s[1]>W.h-10)return;if(o.kind!=='card')for(const z of ui.zones())if(s[0]>z[0]-6&&s[0]<z[2]+6&&s[1]>z[1]-6&&s[1]<z[3]+6)return;
 let e=pool[nl];if(!e){e=document.createElement('button');e.tabIndex=-1;e.innerHTML='<i></i><b></b><small></small>';e.onclick=ev=>{ev.stopPropagation();pick(e.o)};pins.append(e);pool.push(e)}nl++;
 const cls='pin '+(o.kind||'')+(S.sel?.id===o.id?' on':'')+(s[0]>W.w-150?' left':'');if(e.cls!==cls)e.className=e.cls=cls;if(e.tx!==o.text+'|'+(o.sub||'')){e.tx=o.text+'|'+(o.sub||'');e.children[1].textContent=o.text;e.children[2].textContent=o.sub||''}
 const col=o.c||'#8fe4ff';if(e.col!==col){e.col=col;e.style.setProperty('--c',col)}e.style.opacity=o.a??1;e.style.transform=`translate3d(${s[0].toFixed(1)}px,${s[1].toFixed(1)}px,0)`;if(e.hiddenNow){e.hiddenNow=false;e.style.display=''}e.o=o;o.s=s;targets.push(o);
 const wd=(e.wd?.t===e.tx?e.wd:e.wd={t:e.tx,w:Math.max(o.text.length,(o.sub||'').length*.85)*(o.kind==='con'?10:7.6)+22}).w,cn=o.kind==='con',lf=s[0]>W.w-150,x0=cn?s[0]-wd/2:lf?s[0]-wd:s[0]-6,y0=s[1]-10,h=o.sub?32:19,hit=S.sel?.id!==o.id&&occ.some(q=>x0<q[0]+q[2]&&x0+wd>q[0]&&y0<q[1]+q[3]&&y0+h>q[1]);if(!hit)occ.push([x0,y0,wd,h]);if(e.hit!==hit){e.hit=hit;e.classList.toggle('mute',hit)}else if(hit!==e.classList.contains('mute'))e.classList.toggle('mute',hit)
}
// a name first explains itself; places are also reached at once
export function pick(o){if(o?.obj&&S.mode==='sky')return act.near(o.obj,o.v);const tp=o&&topic(o),stay=tp&&o.kind!=='site';S.sel=S.sel?.id===o?.id&&(!o?.go||stay)?null:o&&{id:o.id,o};if(o?.go&&!stay){const k=S.sel;o.go();S.sel=k}ui.card(S.sel?.o);wake()}

// ------------------------------------------------------------------ scenes
const near=(g,q)=>{g.quaternion.copy(q)};
function ensureBase(){return base??=(()=>{const b=new Base(W.near);b.silk.forEach((s,i)=>{const d=decks[i]??=deck(cargo[i],i);s.add(d);s.userData.deck=d});b.g.visible=false;return b})()}
const pause=()=>new Promise(r=>setTimeout(r,0));
const compile=()=>{const c=W.cam;try{return Promise.race([Promise.all([W.r.compileAsync(W.near,c),W.r.compileAsync(W.far,c)]),new Promise(r=>setTimeout(r,3500))]).catch(()=>{})}catch{}};
function ensureLauncher(k){const L=launcher(k);if(!L.v.parent){L.v.visible=false;W.near.add(L.v);L.v.traverse(o=>{if(o.isMesh&&!o.parent?.name.startsWith('plume'))o.castShadow=true});L.pay=new T.Group();L.v.add(L.pay)}return L}
// everything that needs building is built behind the opening screen, one piece per task
async function warm(){for(const f of [()=>ensurePad('ng'),()=>ensureLauncher('ng'),()=>ensurePad('fh'),()=>ensureLauncher('fh'),ensureBase]){f();await pause()}await compile()}
function ensurePad(k){return pads[k]??=(()=>{const p=earthPad(k);p.visible=false;W.near.add(p);return p})()}
const col={ice:'#8fe4ff',am:'#ffbd68',wh:'#f3f7ff',pk:'#ff9d86'};
function drawParts(st,time){
 W.light(fl.light);aboard(st);
 W.ship.visible=true;W.place(W.ship,st.pos);W.ship.quaternion.copy(aimShip(st));
 for(const p of st.parts){const g=W.part[p.k];if(!g||p.hide)continue;g.visible=true;const y=p.y??W.rest[p.k],f=p.off||[0,0,0];g.position.set(f[0],y+f[1],f[2]);g.rotation.set(p.rx||0,0,p.rz||0);const on=st.burn===p.k||st.burnFree===p.k;g.jets.forEach((j,i)=>j.userData.set(on?(p.k==='silk'?.75:1)*(.95+.05*Math.sin(time*37+i)):0,time,.5));g.rcs.forEach((j,i)=>j.userData.set(p.rcs&&Math.sin(time*2.3+i*1.7)>.72?.8:0,time,.4))}
}
// the cargo of the delivery travels on the deck: the same objects move from the ship to the lander of the base
function aboard(st){if(!base)return;const d=decks[S.slot],k=st.parts.find(p=>p.k==='silk'||p.k==='folded')?.k,g=k&&W.part[k];if(!d||!g)return;if(d.parent!==g){(ab.d&&ab.d!==d)&&ashore();ab.d=d;ab.i=S.slot;g.add(d)}d.position.y=deckY(S.slot)-2.71+(k==='folded'?-.772:0);d.visible=true;d.userData.items.forEach(q=>q.visible=true)}
const ab={};function ashore(){if(!ab.d)return;base.silk[ab.i].add(ab.d);ab.d.position.y=deckY(ab.i);ab.d=null}
const aimShip=st=>{const y=norm(st.fwd);let z=flat(st.up,y);if(Math.abs(dot(st.up,y))>.96)z=flat(st.land?st.tan||fl.siteS:add(st.up,fl.N,2.5),y);return basisQ(cross(y,z),y,z)};
const partPos=(st,k)=>{const p=st.parts.find(x=>x.k===k);if(!p)return st.pos;const v=new T.Vector3(p.off?.[0]||0,(p.y??W.rest[k])+(p.off?.[1]||0),p.off?.[2]||0).applyQuaternion(aimShip(st));return add(st.pos,[v.x,v.y,v.z],.001)};
let cur=null,labels=[],orbitTime=0;
const relay=(tm,k)=>{const e=.66,a=6143,f=((tm/43200+k*.5)%1+1)%1;const P=[0,1,0];return conic(a,e,f,...elfo())};
let elfoV=null;function elfo(){if(elfoV?.f===fl)return elfoV.v;const i=60*RAD,O=225*RAD,w=90*RAD,c=Math.cos,s=Math.sin;const p=[c(O)*c(w)-s(O)*s(w)*c(i),s(O)*c(w)+c(O)*s(w)*c(i),s(w)*s(i)],q=[-c(O)*s(w)-s(O)*c(w)*c(i),-s(O)*s(w)+c(O)*c(w)*c(i),c(w)*s(i)];const m=v=>apply(fl.moonQ,[v[0],v[2],-v[1]]);elfoV={f:fl,v:[m(p),m(q)]};return elfoV.v}
const moonAt=()=>S.mode==='journey'?cur?.moon||fl.moon0:fl.moon1;

function flightLines(st,c){
 const f=fl,id=S.slot,D=view?view.d:1e4,a=clamp((D-3)/60);if(a<=0&&c!=='x')return;const show=(k,mk,colr,o,w,fr,anchor=[0,0,0],dash)=>{mk.key=id+k;const l=W.line(k+(dash?'d':''),mk,colr,w,dash);W.place(l,anchor,1);l.material.opacity=o*a;l.geometry.instanceCount=Math.max(1,Math.ceil(l.userData.n*fr))};
 const leo=()=>Array.from({length:241},(_,i)=>mul(f.leoDir(i*TAU/240),LEO));
 const el=i=>()=>Array.from({length:361},(_,j)=>f.ellipse(i,j/360).pos);
 const idx=['launch','dock','depart','sepA','inject','sepB','transfer','capture','sepC','landing'].indexOf(c);
 if(idx<=4)show('leo',leo,0x7fb6dc,idx<2?.75:.3,1.3,1);
 if(idx>=2&&idx<=5)[0,1,2].forEach(i=>{const s=st.arc??-1;show('e'+i,el(i),0xb98a50,i===s?.5:.28,1.2,1);if(i<s||i===s)show('p'+i,el(i),i===s?0x8fe4ff:0x5b88a8,i===s?1:.55,i===s?2.4:1.4,i<s?1:clamp(st.frac??1,.002,1))});
 if(idx>=4&&idx<=7){const p=()=>f.f.path.map(r=>r.slice(1,4));show('tr',p,0x8bbfe0,.45,1.3,1);const v=st.v??(idx>6?1:0);if(v>0){const n=f.f.path.findIndex(r=>r[0]>v);show('tp',p,0x8fe4ff,1,2.4,(n<0?f.f.path.length:n)/f.f.path.length)}
  show('mo',()=>f.f.path.map(r=>r.slice(4)),0xcfd8ea,.4,1.1,1,[0,0,0],true)}
 if(idx>=7){const cap=()=>Array.from({length:361},(_,j)=>sub(f.capture(j/360).pos,f.moon1));show('ca',cap,0xb98a50,.5,1.2,1,f.moon1);if(st.cap===1)show('cp',cap,0x8fe4ff,1,2.4,clamp(st.frac,.002,1),f.moon1);if(st.cap>=2)show('ll',()=>Array.from({length:241},(_,i)=>mul(f.moonDir(i*TAU/240),LLO)),0x7fb6dc,.6,1.3,1,f.moon1);if(st.cap===3){const dl=()=>Array.from({length:161},(_,i)=>sub(f.descent(i/160*.95).pos,f.moon1));show('de',dl,0xffbd68,.9,2.2,1,f.moon1)}}
}
let launchState=null;
function doLaunch(ch,u,time){
 const key=ch.k,L=ensureLauncher(key),sp=specs[key],a=fl.ascent(u),P=fl.pad(),pad=ensurePad(key);launchState={a,L,sp,P};
 W.earthQ=fl.earthQ(key);
 const topY=pad.userData.top;pad.visible=a.h<130;W.earthClouds.value=mix(.12,1,part(a.h,70,290));if(pad.visible){W.place(pad,P.pos);pad.quaternion.copy(P.q);const o=1-part(a.h,45,125),q=pad.userData.land.material.uniforms;q.fade.value=o;q.thin.value=Math.exp(-a.h/9);q.sun.value.set(...fl.sun);q.up.value.set(...P.up);pad.userData.near.visible=a.h<14;const cf=1-part(a.h,22,60);pad.userData.clouds.visible=cf>.01;pad.userData.clouds.children.forEach(c=>c.material.opacity=.9*cf);trail(key,u,a,pad);puff(pad,part(u,.03,.30)*2.2,1-part(u,.24,.40))}
 L.v.visible=true;const pos=add(a.pos,a.up,topY/1000*(1-part(u,.1,.3)*0));launchState.pos=pos;W.place(L.v,pos);const y=a.fwd,z=norm(cross(cross(fl.N,y),y)).map(x=>x);const n=fl.N;L.v.quaternion.copy(basisQ(cross(y,n),y,n));
 const ev=sp.ev,H=sp.H,rel=part(u,.86,1),sep=part(u,ev.stage,ev.stage+.16),fair=part(u,ev.shell,ev.shell+.13),side=ev.side?part(u,ev.side,ev.side+.15):0,fire=(j,k,v)=>j.forEach((p,i)=>p.userData.set(k*(.96+.04*Math.sin(time*41+i*2.1)),time,v)),vac=part(a.h,8,70);
 const ig=ease(part(u,.02,.045)),mc=1-part(u,ev.stage-.014,ev.stage-.006);fire(L.jets.core,ig*mc*(1),vac);const ss=ease(part(u,ev.stage+.03,ev.stage+.05))*(1-part(u,.835,.845));fire(L.jets.upper,ss,.35);
 L.side.forEach((g,i)=>{const d=i?1:-1,e=side;g.visible=e<1;const x0=g.userData.x0??=g.position.x;g.position.x=x0+d*(4*e+34*e*e);g.position.y=-(16*e+150*e*e);g.rotation.z=-d*(.10*e+.7*e*e);fire(L.jets.side[i],ig*(1-part(u,(ev.side||1)-.016,(ev.side||1)-.006)),vac)});
 L.core.visible=sep<1;L.core.position.y=-(8*sep+260*sep*sep);L.core.rotation.z=.12*sep*sep;
 L.shells.forEach((g,i)=>{g.visible=fair<1;const d=i?-1:1;g.position.set(d*(2.2*fair+46*fair*fair),-(4*fair+90*fair*fair),0);g.rotation.z=-d*(.16*fair+1.0*fair*fair)});
 L.up.visible=rel<1;L.up.position.y=-(5*rel+44*rel*rel);
 // payload under the fairing
 const want=ch.v,lt=fl.light&&want==='ng';if(L.payKey!==want+lt){L.payKey=want+lt;L.pay.clear();L.payParts=want==='a62'?['lux','umbra']:want==='ng'?lt?['ember0L','silk0L']:['ember0','silk0']:[want==='fh2'?'flame0':'spark0'];L.payParts.forEach((k,i)=>{const g=new T.Group(),c=cloneOf(k);g.add(c);L.pay.add(g);g.userData.y=want==='a62'?1.0+i*1.9:want==='ng'?(i?lt?7.325:6.470:2.189):3.982})}
 if(want==='ng'&&base){const d=decks[S.slot],g=L.pay.children[1];if(d.parent!==g){ashore();ab.d=d;ab.i=S.slot;g.add(d)}d.position.y=deckY(S.slot)-3.482;d.visible=true;d.userData.items.forEach(q=>q.visible=true)}
 L.pay.visible=u>ev.shell-.01;L.pay.position.y=L.base;L.pay.children.forEach((g,i)=>{const s=want==='a62'?rel*(i?1:-1):0;g.position.set(s*6*rel,g.userData.y+(want==='a62'?rel*2:0),0)});
 return {pos,a,H}
}
// exhaust trail: puffs left along the path already flown; dense for the solid boosters of Ariane, thin for methane
let trailG=null;const TN=84,TA=i=>(.07+7.5*Math.pow(i/TN,1.9))/42;
function trail(key,u,a,pad){const g=trailG??=(()=>{const g=new T.Group(),m=pad.userData.smoke.children[0].material.map;for(let i=0;i<TN;i++){const s=new T.Sprite(new T.SpriteMaterial({map:m,transparent:true,depthWrite:false}));s.material.rotation=i*2.4;g.add(s)}W.near.add(g);return g})();const k={a62:1,fh:.62,ng:.26}[key]*(1-part(a.h,22,45));g.visible=k>.01&&u>.052;if(!g.visible)return;g.position.set(0,0,0);const top=pad.userData.top/1000;
 g.children.forEach((s,i)=>{const v=u-TA(i),age=TA(i)*42;s.visible=v>.052;if(!s.visible)return;const c=fl.ascent(v),n=fl.ascent(u-TA(i+1)),gap=len(sub(n.pos,c.pos))*1000,o=k*.80*Math.exp(-age/4.5)*(1-part(c.h,8,24));s.visible=o>.01;if(!s.visible)return;W.place(s,add(add(c.pos,c.up,top),fl.N,Math.sin(c.h*21)*.003*Math.min(age,4)));s.scale.setScalar(Math.max(gap*2.4,9+13*Math.pow(age,.75)));s.material.opacity=o;s.material.color.setHSL(.08,.35*clamp(1-age*1.6),key==='a62'?.95:.86)})}
const clones={};function cloneOf(k){const g=new T.Group();const m=/0/.test(k)?model(k,1):(W.part[k]||W.vehicle(k)).children[0];const copy=()=>{if(m.userData.ready){const c=m.clone();c.visible=true;g.add(c)}else setTimeout(copy,150)};copy();return g}
const helio=i=>{const p=solar.earth[clamp(Math.floor(i),0,solar.earth.length-1)],q=solar.earth[clamp(Math.floor(i)+1,0,solar.earth.length-1)],k=i%1;return mixv(p,q,k)};
let sunQ=null;const sunDay=()=>mix(solar.stages[0].start,solar.end,S.u);
function solarFrame(){ // rotate the ecliptic so that the Sun of the flight scenes stays where it is
 const e=helio(solar.stages[0].start),x=norm(e),z=[0,0,1],y=cross(z,x),X=mul(fl.sun,-1),k=flat(fl.N,X),Y=cross(k,X);return v=>add(add(mul(X,dot(v,x)),Y,dot(v,y)),k,dot(v,z))}
function doSun(){
 const F=solarFrame(),e0=helio(solar.stages[0].start),O=mul(F(e0),-AU),d=sunDay(),at=v=>add(O,F(v),AU);W.star.visible=true;W.place(W.star,O,1);const P=at(helio(d));
 const show=(k,mk,c,o,w,fr)=>{mk.key=S.slot+k;const l=W.line(k,mk,c,w);W.place(l,O,1);l.material.opacity=o;l.geometry.instanceCount=Math.max(1,Math.ceil(l.userData.n*fr))};
 show('so',()=>solar.earth.slice(0,367).map(v=>mul(F(v),AU)),0x5fb7e8,.7,1.5,1);
 solar.stages.forEach((s,i)=>{const mine=s.n===S.slot+1;if(!S.allStages&&!mine)return;const n=s.points.length-1,f=(d-s.start)/n;if(f<=0)return;show('s'+i,()=>s.points.map(v=>mul(F(v),AU)),mine?0xffbd68:0x77828f,mine?.95:.35,mine?2:1,clamp(f));const j=clamp(d-s.start,0,n),p=at(mixv(s.points[Math.floor(j)],s.points[Math.min(n,Math.floor(j)+1)],j%1));labels.push({id:'st'+i,p,text:s.name+' D'+s.n,c:mine?col.am:'#9fb0c2',solid:1,kind:mine?'':'dim'})});
 labels.push({id:'sun',p:O,text:t('Sole','Sun'),c:'#ffe0a0',solid:1},{id:'earthS',p:P,text:t('Terra','Earth'),c:col.ice,solid:1});cur.sunO=O;cur.sunE=P;return {O,P}
}
function baseLabels(all,o={}){const D=view?.d||1;if(D<.25&&!o.force)return;const n=all?12:Math.min(8,S.slot+1);for(let i=0;i<n;i++){const [x,z]=spots[i];const nd=nodes.findIndex(q=>q[0]===spotName[i]);const off=S.fault&&spotName[i]==='FSP1';labels.push({id:'s'+i,p:fl.local([x,height(x,z)+9,z]),text:spotName[i],sub:!all&&i<8?'D'+(i+1):'',c:off?'#ff7d68':i===S.slot&&S.mode==='journey'||i>=5&&i<8||i===2?col.am:col.ice,go:()=>act.focusSite(i),node:nd,kind:'site',solid:1})}}

function scene(dt,time){
 W.begin();labels=[];W.earthClouds.value=1;W.air0=0;W.hideSun=false;for(const k in pads)pads[k].visible=false;for(const k of ['a62','ng','fh'])if(launchMade[k])launcher(k).v.visible=false;if(base)base.g.visible=false;W.star.visible=false;if(trailG)trailG.visible=false;if(gatesOn){gates(W.near).visible=false;gatesOn=false}
 cur={moon:fl.moon1};const m=S.mode;let site=null,ground=false;W.earthQ=fl.earthQ('ng');
 if(m==='journey'){const ch=list[S.ch],u=S.u;
  if(ch.c==='launch'){launchMade[ch.k]=1;cur=fl.state('dock',0);cur.pos=null;const L=doLaunch(ch,u,time);cur.launch=L;cur.moon=fl.moon0;W.air0=Math.exp(-L.a.h/8.5)*.98;flightLines({},'launch');cur.pos=add(L.pos,L.a.fwd,specs[ch.k].H*.5/1000);if((view?.d||0)>3){labels.push({id:'lv',p:cur.pos,text:specs[ch.k].name,sub:'≈ '+nf(L.a.h,L.a.h<10?1:0)+' km',c:col.am},{id:'padl',p:fl.pad().pos,text:specs[ch.k].site.split(' · ')[0],c:col.ice})}}
  else{const st=cur=fl.state(ch.c,u);
   if(ch.c==='sun'){cur.moon=fl.moon1;doSun()}
   else if(st.ground){site=S.slot;ground=true}
   else{flightLines(st,ch.c);const D=view?.d||1;if(D<60)drawParts(st,time);if(st.burnFree&&W.part.burn3)0;
    const nm={burn1:'Spark',burn2:'Flame',burn3:'Ember',folded:'Silk',silk:'Silk'};
    if(D<1.2){for(const p of st.parts)if(!p.hide)labels.push({id:p.k,p:partPos(st,p.k),text:nm[p.k],c:p.off&&len(p.off)>.5?col.am:col.ice,go:()=>act.vehicle(nm[p.k].toLowerCase()),kind:'soft',a:clamp((1.2-D)/.4)})}
    else labels.push({id:'ship',p:st.pos,text:st.parts.map(p=>p.k).includes('burn1')?t('Veicolo','Stack'):st.parts.length>2?'Flame + Ember + Silk':st.parts.length>1?'Ember + Silk':'Silk',sub:ch.c==='transfer'?nf(len(sub(st.pos,st.moon)),0)+' km → '+t('Luna','Moon'):st.h!==undefined?nf(st.h,st.h<10?1:0)+' km':'',c:col.wh});
    if(ch.c==='landing'){site=S.slot;ground=st.h<60}
    if(ch.c==='transfer'||(ch.c==='inject'&&D>40000)){labels.push({id:'moon',p:st.moon,text:t('Luna','Moon'),c:col.am,solid:1},{id:'earth',p:[0,0,0],text:t('Terra','Earth'),c:col.ice,solid:1})}
    if(ch.c==='depart'||ch.c==='inject'){if(D>2000)labels.push({id:'pg',p:mul(fl.P,LEO),text:'300 km',c:col.am,kind:'soft'})}
   }}
 }
 if(m==='home'||m==='orbits'||m==='vehicles'){
  const a=m==='vehicles'?.0:1,[p,q]=elfo();for(const k of [0,1]){const mk=()=>Array.from({length:361},(_,i)=>conic(6143,.66,i/360,p,q));mk.key='elfo'+S.slot;if(a&&!k){const l=W.line('elfo',mk,0x7cc9ef,1.7);W.place(l,fl.moon1,1);l.material.opacity=.75}
   if(a){const r=add(fl.moon1,relay(S.time,k));labels.push({id:k?'umbra':'lux',p:r,text:k?'Umbra':'Lux',sub:m==='orbits'?nf(len(sub(r,fl.moon1))-RM,0)+' km':'',c:k?col.am:col.ice,go:()=>act.vehicle(k?'umbra':'lux')});
    if(m==='orbits'){const [x,z]=spots[2],s=fl.local([x,height(x,z),z]);const v=norm(sub(r,s));if(dot(v,fl.siteUp)>.087){const mk=()=>[[0,0,0],sub(r,s)];mk.key=S.time+'x'+k;const l=W.line('ln'+k,mk,k?0xffbd68:0x8fe4ff,1.3);W.place(l,s,1);l.material.opacity=.55}}}}
  if(a)labels.push({id:'site',p:add(fl.siteC,fl.siteUp,2),text:'Mons Mouton',c:col.am,go:()=>act.go('grid')});
  if(m==='vehicles'){fl.vf??=flat(fl.sun,fl.north);const c=fl.show??=add(fl.moon1,norm(add(add(mul(fl.moonDir(1.0),1),fl.n,.35),fl.siteUp,.0)),RM+900);cur.show=c;const k=S.vehicle,lt=S.lite&&/stack|silk|ember/.test(k);W.light(lt);
   const q=basisQ(norm(cross(fl.north,fl.vf)),fl.north,fl.vf);
   if(k==='stack'||k==='silk'){W.ship.visible=true;W.place(W.ship,c);W.ship.quaternion.copy(q);const P=stackOf(k,lt);P.forEach(n=>{const g=W.part[n];g.visible=true;g.position.set(0,n==='silk'?0:W.rest[n]+(lt?2.4:6.2),0);g.rotation.set(0,0,0);g.jets.forEach(j=>j.userData.set(0));g.rcs.forEach(j=>j.userData.set(0))})}
   else{const g=W.vehicle(k+(lt?'L':''));g.visible=true;W.place(g,c);g.quaternion.copy(q)}
   if(S.size){const objs=/stack|silk/.test(k)?stackOf(k,lt).map(n=>W.part[n]):[W.vehicle(k+(lt?'L':''))];for(const o of objs)o.userData.at=k==='stack'?o.position.clone():new T.Vector3();const e=extent(k+lt,objs);if(isFinite(e.min.y)&&e.max.x>e.min.x){const C=compareGroup(),{h,b}=C.userData;C.visible=true;W.place(C,c);C.quaternion.copy(q);const y=e.min.y,xl=Math.max(e.min.x,-3.2)-1.3,xr=Math.min(e.max.x,3.2)+1.6+6;h.position.set(xl,y,.8);b.position.set(xr,y,-1);const at=(x,Y,z)=>{const v=new T.Vector3(x,Y,z).applyQuaternion(q);return add(c,[v.x,v.y,v.z],.001)};labels.push({id:'pe',p:at(xl,y+2.05,.8),text:g('person'),c:col.am,solid:1,kind:'soft'},{id:'bu',p:at(xr,y+3.5,-1),text:g('bus'),c:col.am,solid:1,kind:'soft'})}}else if(cmpG)cmpG.visible=false}else if(cmpG)cmpG.visible=false
 }
 if(m==='game'){site=S.slot;ground=true;const st=fl.state('landing',.95);cur=Object.assign(st,{pos:add(fl.spot(),fl.siteUp,.00271+GM.h/1000),up:fl.siteUp,fwd:fl.siteUp,burn:GM.on&&GM.f>0?'silk':null,moon:fl.moon1});drawParts(cur,time)}
 if(m==='fly')flyScene(time);
 if(m==='deliveries'){site=S.slot;ground=true}if(m==='grid'){site=2;ground=true}
 if(m==='vehicles'||ground&&m!=='game'&&!(m==='journey'&&list[S.ch].c==='landing'))ashore();
 if(ground){const b=ensureBase();relight();b.g.visible=true;W.place(b.g,fl.siteC);b.g.quaternion.copy(fl.siteQ);b.focus(site);b.lod((view?.d||1)>5);
  const ch=m==='journey'?list[S.ch].c:'';const all=m==='grid'||ch==='base';{const q=mix(.55,.10,part(Math.log((view?.d||1)+.001),0,2));b.far.material.normalScale.set(q,q)}b.state(S.slot,ch==='surface'?S.u:0,{all,landed:ch!=='landing'&&m!=='game',fault:S.fault});if(all)baseLabels(true);else if(ch==='surface')baseLabels(false);
  if(m==='deliveries'&&(view?.d||1)<.2)decks[S.slot].userData.items.forEach((o,i)=>{const p=o.getWorldPosition(new T.Vector3());labels.push({id:'c'+i,p:add(add(W.eye,[p.x,p.y,p.z],.001),fl.siteUp,o.userData.rover?.002:.0015),raw:o.name,text:names(o.name),c:col.ice,kind:'soft',solid:1})});
  if(ch==='surface'&&(view?.d||1)<.25){const nm=[t('Transporter','Transporter'),t('Rover con gru','Crane rover'),t('Riempitore','Backfiller'),t('Escavatore','Excavator')];b.rov.forEach((r,k)=>{if(r.visible)labels.push({id:'r'+k,p:fl.local([r.position.x,r.position.y+2.4,r.position.z]),rover:1,text:nm[k],c:col.ice,kind:'soft',solid:1})})}
  if(ch==='landing'){const st=cur;dust(b,st)}else if(m==='game')dust(b,cur,GM.on&&GM.f>0?clamp(1-GM.h/45)*.9:0,time*1.1);else if(b.dust)b.dust.visible=false}
 W.moon.scale.setScalar(ground?1-6.713/RM:1);W.moonPos=cur.moon||fl.moon1;W.place(W.earth,[0,0,0],1);W.earth.quaternion.copy(W.earthQ);W.halo.material.uniforms.amt.value=cur.launch?mix(.03,1,Math.pow(part(cur.launch.a.h,4,130),1.5)):1;W.earth.visible=!(launchVis()&&cur.launch&&cur.launch.a.h<1.6);W.place(W.moon,W.moonPos,1);W.moon.quaternion.copy(fl.moonQ)
}
const localSun=v=>[dot(v,fl.siteE),dot(v,fl.siteUp),dot(v,fl.siteS)];let lightK='';function relight(){const s=localSun(fl.sun),k=s.map(x=>x.toFixed(3)).join();if(k!==lightK){lightK=k; // the light is illustrative: raise the Sun of the shadows until the sites of this delivery are lit
 const at=spots.slice(0,12);let y=s[1];for(let i=0;i<6&&at.some(p=>sunlit(p[0],p[1],[s[0],y,s[2]])<.85);i++)y*=1.28;shade([s[0],y,s[2]])}}
// ------------------------------------------------------------------ docking game: scene and camera
let gatesOn=false;const flyU=()=>.18+Math.min(FM.t,600)*.0011;
function flyScene(time){const st=fl.state('dock',flyU()),e=FM.end;st.parts=[{k:'folded'},{k:'burn3'}];st.contact=false;
 if(FM.done){const w=FM.done==='perfect'||FM.done==='good',v=FM.v0,p=FM.p,k=Math.exp(-e*1.6),back=w?0:.35*e;st.parts.push({k:'burn2',off:w?[p[0]*k,-Math.max(0,p[2])*k,p[1]*k]:[p[0]+v[0]*e*(FM.done==='bump'?-.6:1),FM.done==='bump'?-back-.4:-p[2]+v[2]*-e,p[1]+v[1]*e*(FM.done==='bump'?-.6:1)],rz:FM.done==='bump'?.02*e:0,rcs:!w})}
 cur=st;drawParts(st,time);
 if(!FM.done){const g0=gates(W.near);gatesOn=g0.visible=true;W.place(g0,st.pos);g0.quaternion.copy(aimShip(st));for(const o of g0.children){const d=o.userData.d,s=FM.p[2]-d;o.material.opacity=d?.5*clamp((s-.6)/2.5):.55+.2*Math.sin(time*3)}}}
const flyQ=new T.Quaternion(),flyB=new T.Matrix4();
function flyRig(){const st=cur,q=aimShip(st),X=axis(q,0),Y=axis(q,1),Z=axis(q,2),p=FM.p,eye=add(add(add(st.pos,Y,(PORT-p[2])/1000),X,p[0]/1000),Z,p[1]/1000);
 flyQ.copy(basisQ(X,Z,mul(Y,-1))).multiply(FM.q);const back=axis(flyQ,2),D=clamp(p[2]+3,8,40)/1000;return {p:add(eye,back,-D),d:D,up:axis(flyQ,1),dir:back}}
function flyAim(){const st=cur,q=aimShip(st);const far=sub(add(st.pos,axis(q,1),(PORT+Math.max(0,4-FM.p[2]))/1000),W.eye),z=axis(W.cam.quaternion,2);FM.aim=project(far);FM.mid=project(mul(z,-1));FM.px=W.h/(2*Math.tan(W.cam.fov*RAD/2))}
// ------------------------------------------------------------------ landing game: vertical motion, lunar gravity
export const GM={h:0,v:0,f:0,on:false,run:false,done:null,F:15,n:0};
export const gameStart=()=>{Object.assign(GM,{h:260,v:-14,f:GM.F,on:false,run:true,done:null,wait:true});GM.n++};
function gameStep(dt){if(!GM.run)return;if(GM.wait){if(mixT<.92)return;GM.wait=false}const b=GM.on&&GM.f>0;GM.v+=(b?5.2-1.62:-1.62)*dt;GM.h+=GM.v*dt;if(b)GM.f=Math.max(0,GM.f-dt);if(GM.h>420){GM.h=420;GM.v=Math.min(0,GM.v)}if(GM.h<=0){GM.h=0;GM.run=false;GM.on=false;GM.done=-GM.v;ui.gameOver()}}
let cmpG=null;function compareGroup(){return cmpG??=(()=>{const g=new T.Group(),m=(c,r=.7)=>new T.MeshStandardMaterial({color:c,roughness:r}),add3=(p,geo,mt,x,y,z)=>{const o=new T.Mesh(geo,mt);o.position.set(x,y,z);p.add(o);return o};
 const h=new T.Group(),s=m(0xffbd68),k=m(0xf0d2b6),d=m(0x2b3a55);add3(h,new T.CapsuleGeometry(.17,.42,6,14),s,0,1.18,0).scale.z=.72;add3(h,new T.SphereGeometry(.115,20,16),k,0,1.63,0);for(const x of [-.09,.09])add3(h,new T.CapsuleGeometry(.075,.68,4,10),d,x,.42,0);for(const x of [-.235,.235]){const a=add3(h,new T.CapsuleGeometry(.05,.5,4,10),s,x,1.12,0);a.rotation.z=x*.5}
 const b=new T.Group(),r=m(0xc4482f,.45),w=m(0x18222e,.2),t2=m(0x15181c,.9);add3(b,new T.BoxGeometry(12,2.55,2.5),r,0,1.75,0);add3(b,new T.BoxGeometry(11.4,.95,2.54),w,0,2.05,0);add3(b,new T.BoxGeometry(12.04,1.2,2.2),w,0,2.0,0);for(const x of [-3.6,3.4])for(const z of [-1.1,1.1]){const o=add3(b,new T.CylinderGeometry(.48,.48,.32,24),t2,x,.48,z);o.rotation.x=Math.PI/2}
 g.add(h,b);g.userData={h,b};g.visible=false;W.near.add(g);return g})()}
const stackOf=(k,l)=>k==='silk'?['silk']:[...(l?[]:['burn1']),'burn2','burn3','folded'];
const seen=(c,o)=>{for(;c&&c!==o;c=c.parent)if(!c.visible)return false;return true};
const boxes={};function extent(k,objs){if(boxes[k])return boxes[k];const b=new T.Box3(),q=new T.Box3();let n=0;for(const o of objs){o.updateMatrixWorld(true);const inv=o.matrixWorld.clone().invert();o.traverse(c=>{if(c.isMesh&&seen(c,o)&&!c.parent?.name.startsWith('plume')&&c.geometry.attributes.position&&!(c.material.transparent)){const a=c.geometry.attributes.position,m=inv.clone().multiply(c.matrixWorld),v=new T.Vector3(),at=o.userData.at;q.makeEmpty();for(let i=0,k=Math.max(1,Math.floor(a.count/6000));i<a.count;i+=k)q.expandByPoint(v.fromBufferAttribute(a,i).applyMatrix4(m));if(at)q.translate(at);b.union(q);n++}})}if(n)boxes[k]=b;return b}
const launchMade={},launchVis=()=>S.mode==='journey'&&list[S.ch].c==='launch';
const names=n=>n.replace('Cratos',t('Riempitore','Backfiller')).replace('Crane',t('Rover con gru','Crane rover')).replace('Excavator',t('Escavatore','Excavator')).replace('Ramp',t('Rampa','Ramp')).replace('PV tower',t('Torre solare','PV tower')).replace('Load bank',t('Banco di carico','Load bank')).replace('Reel',t('Bobina','Cable reel')).replace('Battery',t('Batteria','Battery')).replace('Converter',t('Convertitore','Converter')).replace('Reactor pallet',t('Reattore','Reactor')).replace('interface',t('controllo','controls')).replace('Rectifier',t('Raddrizzatore','Rectifier')).replace('FSP cover',t('Copertura del reattore','Reactor cover'));
function dust(b,st,amount,clock){const d=b.dust??=(()=>{const g=new T.Group(),m=ensurePad('ng').userData.smoke.children[0].material.map;for(let i=0;i<46;i++){const s=new T.Sprite(new T.SpriteMaterial({map:m,color:0xa8a39d,transparent:true,depthWrite:false}));s.userData.a=i*2.4;s.userData.r=(i*.618)%1;g.add(s)}b.g.add(g);return g})();const k=amount??part(S.u,.83,.93)*(1-part(S.u,.955,1));d.visible=k>.01;const [x,z]=spots[S.slot],h=height(x,z);d.children.forEach((s,i)=>{const q=(s.userData.r+(clock??S.u*26))%1,r=4+q*46;s.position.set(x+Math.cos(s.userData.a)*r,h+.5+q*2.6,z+Math.sin(s.userData.a)*r);s.scale.setScalar(5+q*17);s.material.opacity=k*.5*(1-q)})}

// ------------------------------------------------------------------ shots
const shipRig=(d,yaw,pitch,fy=0,o)=>()=>{const st=cur;const up=st.up;return R(add(st.pos,norm(st.fwd),fy/1000),d/1000,up,st.body==='moon'&&st.tan?st.tan:flat(st.fwd,up),yaw,pitch,o)};
const earthRig=(d,yaw,pitch,shift=0)=>()=>R(mul(fl.P,shift),d,fl.N,mul(fl.P,-1),yaw,pitch,{dmin:RE*1.15,pf:1.6});
function shots(){
 const m=S.mode,LF=fl.lf??=flat(fl.sun,fl.siteUp);
 if(m==='home')return shot('home',()=>R(fl.moon1,10800,fl.north,moonFace(),-6,-20,{dmin:2100,dmax:60000}));
 if(m==='orbits')return shot('orbits',()=>R(add(fl.moon1,elfo()[0],-2500),26000,elfo()[0],cross(...elfo()),12,8,{dmin:2400,dmax:120000,pf:1.05}));
 if(m==='vehicles'){const k=S.vehicle,d={stack:S.lite?44:58,spark:27,flame:27,ember:24,silk:26,lux:9.5,umbra:9.5}[k]*(S.size?k==='stack'?1.15:1.5:1);return shot('v'+k+S.size+(S.lite?1:0),()=>R(cur.show,d/1000,fl.north,fl.vf,38+(S.play?0:0),14,{dmin:d*.00022,dmax:d*.02,pf:S.size&&k!=='stack'?1.65:1.28}),1)}
 if(m==='game')return shot('game'+GM.n,()=>R(cur.pos,.034+.045*clamp(GM.h/260),fl.siteUp,LF,-52,7,{min:-.02,dmin:.012,dmax:.3}));
 if(m==='fly')return FM.done?shot('flyend'+FM.n,shipRig(50,FM.done==='perfect'||FM.done==='good'?118:128,16,-5)):shot('fly'+FM.n,flyRig,1);
 if(m==='deliveries')return shot('d'+S.slot+S.view,()=>{const [x,z]=spots[S.slot];return R(fl.local([x,height(x,z)+(S.view?5.5:4.2),z]),S.view?.021:.029,fl.siteUp,LF,S.view?0:-52,S.view?86:20,{min:.03,max:1.55,dmin:.006,dmax:9})});
 if(m==='grid')return shot('g'+(S.node>=0?S.node:''),()=>{const i=S.node,[x,z]=i>=0?spots[i]:[620,130];return R(fl.local([x+user.px,height(x,z)+(i>=0?5:0),z+user.pz]),i>=0?.075:11.5,fl.siteUp,i>=0?LF:fl.siteS,i>=0?-45:0,i>=0?20:62,{min:.05,max:1.55,dmin:.006,dmax:40,pf:1.5})});
 if(m!=='journey')return;const c=list[S.ch],u=S.u,id=S.slot+c.c+(c.v||'');
 const gk=groupKey(),dip=(q,R)=>Math.acos(Math.min(1,R/len(q)))/RAD;
 if(S.wide&&canWide(c.c)){const w=gk.split('|')[2];if(w==='wE')return shot(gk,earthRig(41000,12,58,-3000));if(w==='wC')return shot(gk,()=>R(add(fl.moon1,fl.p,-1900),21000,fl.n,mul(fl.p,-1),24,48,{dmin:2200,pf:1.7}));
  if(w==='wL')return shot(gk,()=>R(add(fl.moon1,fl.moonDir(1.9),RM*.86),2300,norm(fl.moonDir(1.9)),fl.n,18,38,{dmin:.03}));
  return shot(gk,()=>{const e=fl.moon1;return R(mul(e,.49),len(e)*1.62,norm(cross(e,fl.Q)),flat(cross(e,norm(cross(e,fl.Q))),e).map(x=>-x),8,62,{dmin:.05,dmax:3e6,pf:1.9})})}
 const along=(k,u)=>{let i=0;while(i<k.length-2&&u>k[i+1][0])i++;const f=ease(part(u,k[i][0],k[i+1][0]));return k[i].map((x,j)=>mix(x,k[i+1][j],f))};
 if(c.c==='launch'){const H=specs[c.k].H,ev=specs[c.k].ev,l=cur.launch,[,d,f,yaw,pt]=along([[0,2.45,.47,-34,2.5],[.05,2.3,.43,-30,3],[.17,2.75,.40,-22,6],[.30,3.2,.42,-14,9],[ev.stage,2.9,.52,-6,11],[ev.shell+.04,1.75,.62,0,12],[1,1.15,.80,8,13]],u);
  return follow(gk,{p:l.pos,axis:l.a.fwd,fy:H*f,d:H*d,U:l.a.up,F:mul(fl.N,-1),yaw,pitch:pt,o:{min:-.12,dmin:.02,dmax:4}})}
 if(gk.endsWith('|f')){const st=cur,L=fl.light,moon=st.body==='moon',E=moon?sub(st.pos,st.moon):st.pos,low=clamp(dip(E,moon?RM:RE)-6,9,60),o={dmin:.006,dmax:60},base={p:st.pos,axis:norm(st.fwd),U:norm(E),F:flat(st.fwd,norm(E)),o};
  if(c.c==='transfer'){const a=norm(st.pos),b=norm(sub(st.pos,st.moon)),k=ease(part(u,.16,.52)),D=slerp(a,b,k);return follow(gk,{...base,U:flat(fl.N,D),F:D,d:46,fy:-3,yaw:-14,pitch:8})}
  const w={dock:[mix(62,74,L?0:ease(part(u,.40,.52))),L?-9:mix(-9,-12,ease(part(u,.40,.52))),118],depart:[70,-9,112],sepA:[74,-16,100],inject:[52,-7,108],sepB:[62,-14,98],capture:[42,-2,112],sepC:[60,-11,72]}[c.c];
  return follow(gk,{...base,d:w[0],fy:w[1],yaw:w[2],pitch:low})}
 if(c.c==='landing'){const k=ease(part(u,.22,.42)),up=slerp(cur.up,fl.siteUp,k);return follow(gk+'a',{p:cur.pos,axis:up,fy:0,d:mix(46,36,ease(part(u,.55,.92))),U:up,F:slerp(flat(cur.land.tan,up),flat(LF,up),k),yaw:mix(-96,-56,k),pitch:mix(14,8,k),o:{min:-.05,dmin:.012,dmax:4}})}
 const G=(x,z,y=0)=>fl.local([x,height(x,z)+y,z]),[sx,sz]=spots[S.slot];
 if(c.c==='surface'){const i=S.slot,A=()=>shot(id+'a',()=>R(G(sx+(i<2?9:3),sz,3),i<2?.040:.036,fl.siteUp,LF,-50,15,{min:.02,dmin:.008,dmax:9}));if(u<.24||i<2)return A();
  if(i===2)return u<.40?A():shot(id+'b',()=>R(G(sx+6,sz-14,5),.085,fl.siteUp,LF,-50,17,{min:.02,dmin:.01,dmax:9}));
  if(i===3)return u<.38?A():shot(id+'b',()=>{const r=base.rov[3].position;return R(fl.local([r.x-3,r.y+1,r.z]),.022,fl.siteUp,LF,-45,17,{min:.02,dmin:.006,dmax:9})});
  if(i===4)return u<.30?A():shot(id+'b',()=>R(G(500,130),11,fl.siteUp,fl.siteS,0,58,{min:.05,dmin:.02,dmax:40}));
  return u<.48?A():u<.66?shot(id+'b',()=>R(G(sx+10,sz+8,3),.055,fl.siteUp,LF,-45,15,{min:.02,dmin:.01,dmax:9})):shot(id+'c',()=>{const o=offices[i-5];return R(G((sx+o[0])/2,(sz+o[1])/2),2.3,fl.siteUp,fl.siteS,-20,46,{min:.05,dmin:.02,dmax:40})})}
 if(c.c==='base')return shot(id,()=>{const a=ease(S.u);return R(G(mix(500,650,a)+user.px,130+user.pz),mix(3.4,11.5,a),fl.siteUp,fl.siteS,mix(-55,0,a),mix(22,60,a),{min:.05,max:1.55,dmin:.012,dmax:40})});
 if(c.c==='sun')return shot(id,()=>R(cur.sunO||fl.moon1,4.1*AU,fl.N,mul(fl.sun,-1),30,52,{dmin:.02*AU,dmax:12*AU,pf:1.7}))
}
let faceF=null;function moonFace(){if(faceF?.f===fl)return faceF.v;faceF={f:fl,v:flat(apply(fl.moonQ,geo(0,SITELON)),fl.north)};return faceF.v}
const SITELON=8;

// ------------------------------------------------------------------ sky now
const sk={q:new T.Quaternion(),v:[0,1,0]};let fix=null;
export const skyMs=()=>Date.now()+S.sky.off;
function skyFrame(){const s=S.sky;if(s.place==='moon'){const up=fl.siteUp,n=mul(fl.siteS,-1);return {z:up,n,e:fl.siteE}}const h=horizon(skyMs(),s.lat,s.lon);const n=flat(h.n,h.z);return {z:h.z,n,e:cross(n,h.z)}}
function skyView(dt){
 const s=S.sky,F=skyFrame(),place=s.place;let q;
 if(s.gyro&&gy.q){ // device axes: x right, y top, z out of the screen, in east-north-up
  const E=basisQ(F.e,F.n,F.z);q=E.multiply(gy.q)}
 else{const a=s.az*RAD,h=s.alt*RAD,d=add(mul(add(mul(F.n,Math.cos(a)),F.e,Math.sin(a)),Math.cos(h)),F.z,Math.sin(h)),b=mul(d,-1),x=norm(cross(F.z,b));q=basisQ(x,cross(b,x),b)}
 if(!sk.on){sk.on=1;sk.from=W.cam.quaternion.clone();sk.fov0=W.cam.fov;sk.k=0}sk.k=Math.min(1,sk.k+dt/1.6);const k=ease(sk.k);if(k<1)W.cam.quaternion.copy(sk.from).slerp(q,k);else if(s.gyro)W.cam.quaternion.slerp(q,Math.min(1,dt*14));else W.cam.quaternion.copy(q);
 W.cam.fov=mix(sk.fov0,s.fov*(W.w<W.h?1.12:1),k);{const w2=innerWidth>innerHeight&&innerWidth>820,on=S.sky.near&&!ui.shut(),k2=1-Math.exp(-dt*5);off.x+=((on&&(w2||W.h<=520)?-.135*W.w:0)-off.x)*k2;off.y+=((on&&!w2&&W.h>520?.19*W.h:0)-off.y)*k2}W.cam.setViewOffset(W.w,W.h,off.x,off.y,W.w,W.h);W.cam.updateMatrixWorld();const held=so.hold(dt,W.cam,0,Math.exp(-(sk.z||0)),ptr.size>0);sk.held=held;
 const d=new T.Vector3(0,0,-1).applyQuaternion(W.cam.quaternion),dd=[d.x,d.y,d.z];sk.v=dd;sk.az=((Math.atan2(dot(dd,F.e),dot(dd,F.n))/RAD)+360)%360;sk.alt=Math.asin(clamp(dot(dd,F.z),-1,1))/RAD;sk.F=F;
 ground.visible=place==='earth'&&(sk.held||0)<.6;if(ground.visible){ground.quaternion.copy(basisQ(F.e,F.z,mul(F.n,-1)));ground.material.uniforms.z.value.set(...F.z)}
 labels=[];if(S.sky.near||so.id){spr.visible=!so.id;so.hide();ground.visible=false;ui.live();return}const lim=clamp(4.6-Math.log2(s.fov/20)*1.45,1.3,6),up=v=>dot(v,F.z)>-.02,fr=v=>dot(v,dd)>Math.cos(Math.min(1.5,s.fov*RAD*Math.max(1,W.w/W.h)*.62));
 if(W.sky.ready){let n=0;for(const o of W.sky.names){if(o.mag>lim||n>26)break;if(up(o.v)&&fr(o.v)){n++;labels.push({id:'*'+o.name,v:o.v,text:o.name,kind:'star',c:'#dfeaff',a:clamp((lim-o.mag)*1.4+.35),info:o})}}
  if(s.lines)for(const o of W.sky.cons)if(up(o.v)&&fr(o.v))labels.push({id:'c'+o.id,v:o.v,text:app.lang==='it'?o.it:app.lang==='en'?o.name:o.name,kind:'con',c:'#7cb9e2',info:o});}
 if(place==='earth'){const B=sk.B&&Math.abs(sk.Bt-skyMs())<6e4?sk.B:(sk.Bt=skyMs(),sk.B=bodies(skyMs()));const nm={Sun:['Sole','Sun'],Moon:['Luna','Moon'],Mercury:['Mercurio','Mercury'],Venus:['Venere','Venus'],Mars:['Marte','Mars'],Jupiter:['Giove','Jupiter'],Saturn:['Saturno','Saturn'],Uranus:['Urano','Uranus'],Neptune:['Nettuno','Neptune']};
  spr.visible=true;const vis=v=>dot(v,F.z)>-.02;so.frame(skyMs(),B,F,W.cam,vis);sk.near=B;spr.children.forEach((c,i)=>{if(i)c.visible=false});B.forEach((b,i)=>{if(i){if(up(b.v)&&fr(b.v))labels.push({id:'b'+b.name,obj:b.name,v:b.v,text:t(...nm[b.name]),kind:'planet',c:b.name==='Moon'?'#fff':col.am,info:b});return}const p=spr.children[i];p.visible=up(b.v);p.position.set(b.v[0]*48,b.v[1]*48,b.v[2]*48);const dpx=b.name==='Sun'?20:b.name==='Moon'?Math.max(1.0,2.6*s.fov/60):Math.max(.35,(1.25-.16*b.mag)*s.fov/60);p.scale.setScalar(dpx);if(up(b.v)&&fr(b.v))labels.push({id:'b'+b.name,v:b.v,text:t(...nm[b.name]),kind:'planet',c:'#ffd98a',info:b})});craft(B,F,up,fr);
  const S0=B[0].v,h=dot(S0,F.z);W.air0=clamp((h+.12)/.30)*.9;W.airUp=F.z;W.skySun=S0;for(const [d,a] of [['N',0],[t('E','E'),90],['S',180],[t('O','W'),270]]){const v=add(mul(F.n,Math.cos(a*RAD)),F.e,Math.sin(a*RAD));labels.push({id:'k'+a,v:norm(add(v,F.z,.012)),text:d,kind:'card',c:'#ffbd68'})}}
 else{spr.visible=false;const B=sk.near=bodies(skyMs());so.frame(skyMs(),B.filter((b,i)=>!i||b.name!=='Moon'),F,W.cam,v=>dot(v,F.z)>.03);for(const b of B)if(b.name!=='Sun'&&b.name!=='Moon'&&dot(b.v,F.z)>.03&&fr(b.v))labels.push({id:'b'+b.name,obj:b.name,v:b.v,text:t(...PN[b.name]),kind:'planet',c:col.am,info:b});labels.push({id:'earth',p:[0,0,0],text:t('Terra','Earth'),c:col.ice,solid:1});for(const k of [0,1]){const r=add(fl.moon1,relay(S.time,k));if(dot(norm(sub(r,W.eye)),F.z)>0)labels.push({id:'r'+k,p:r,text:k?'Umbra':'Lux',c:col.am,sub:nf(len(sub(r,W.eye)),0)+' km',solid:1})}
  for(const [i,q] of spots.slice(0,12).entries())if(i!==2)labels.push({id:'s'+i,p:fl.local([q[0],height(...q)+12,q[1]]),text:spotName[i],kind:'soft',c:col.am,solid:1})}
}
const PN={Mercury:['Mercurio','Mercury'],Venus:['Venere','Venus'],Mars:['Marte','Mars'],Jupiter:['Giove','Jupiter'],Saturn:['Saturno','Saturn'],Uranus:['Urano','Uranus'],Neptune:['Nettuno','Neptune'],Moon:['Luna','Moon']},CN={iss:'ISS',hubble:'Hubble',jwst:'James Webb',lro:'LRO',orion:'Orion'};
const so=new SkyObjects(W);
// where a spacecraft is now, seen from the chosen place
export function craftAt(k){const F=sk.F||skyFrame(),ms=skyMs();if(k==='jwst'){const v=webb(ms);return v&&{v,up:dot(v,F.z),dist:1.5e6}}if(k==='lro'){const b=(sk.near||bodies(ms)).find(x=>x.name==='Moon');if(!b)return null;const a=ms/71e5*TAU,p=norm(cross(b.v,F.z)),q=cross(b.v,p),r=Math.tan((b.deg||.5)*RAD*.5)*1.28;return {v:norm(add(add(b.v,q,Math.cos(a)*r),p,Math.sin(a)*r*.25)),back:Math.sin(a)<0&&Math.abs(Math.cos(a))<.78,up:dot(b.v,F.z)}}if(k==='orion'){const v=secret(performance.now()/1000,F);return v&&{v,up:dot(v,F.z)}}const s=sat(k,ms,F.z);return s}
function craft(B,F,up,fr){for(const k of ['iss','hubble','jwst','lro','orion']){const s=craftAt(k);if(!s||s.back||s.up<0||!up(s.v)||!fr(s.v)||so.id===k)continue;if(k==='lro'&&W.cam.fov>42)continue;labels.push({id:'sat'+k,obj:k,v:s.v,text:k==='orion'?'?':CN[k],kind:'sat',c:k==='orion'?'#fff':'#9ff0c8'})}}
const ground=new T.Mesh(new T.SphereGeometry(70,48,24),new T.ShaderMaterial({side:T.BackSide,transparent:true,depthTest:false,depthWrite:false,uniforms:{z:{value:new T.Vector3()}},vertexShader:'varying vec3 d;varying vec3 l;void main(){l=position;d=mat3(modelMatrix)*position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 d,l;uniform vec3 z;float h(float a){return fract(sin(a*91.7)*4375.5);}float n(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}void main(){vec3 v=normalize(l);float a=atan(v.z,v.x)*14.;float r=.010+.030*n(a)+.014*n(a*3.1)+.004*n(a*13.);float k=smoothstep(r+.0025,r-.0025,v.y);float g=exp(-max(v.y-r,0.)*9.)*.30;vec3 c=mix(vec3(.10,.17,.27),vec3(.018,.028,.042),k);gl_FragColor=vec4(c,max(k*.96,g*(1.-k)));}'}));ground.renderOrder=20;ground.visible=false;W.sky.scene.add(ground);
const spr=new T.Group();let moonMat=null;(()=>{const tx=W.glowTex(),dotc=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.35,'#fff');g.addColorStop(.5,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
 ['#fff4dc','#fff','#d9c9b4','#fff6dc','#ff9f73','#ffe9c9','#f7dfa6'].forEach((c,i)=>{if(i===1){moonMat=new T.ShaderMaterial({transparent:true,depthTest:false,uniforms:{map:{value:null},sun:{value:new T.Vector3()}},vertexShader:'varying vec3 n;varying vec2 q;void main(){n=normalize(mat3(modelMatrix)*normal);q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 n;varying vec2 q;uniform sampler2D map;uniform vec3 sun;void main(){float d=dot(normalize(n),sun);vec3 c=texture2D(map,q).rgb*1.35;gl_FragColor=vec4(c*(.05+smoothstep(-.04,.22,d)),1.);}'});const m=new T.Mesh(new T.SphereGeometry(.5,48,32),moonMat);spr.add(m)}else spr.add(new T.Sprite(new T.SpriteMaterial({map:i?dotc:tx,color:c,depthTest:false,depthWrite:false,transparent:true,blending:T.AdditiveBlending})))});spr.renderOrder=10;spr.children.forEach(c=>c.renderOrder=10);spr.visible=false;W.sky.scene.add(spr)})();
const gy={q:null};
const onGyro=e=>{if(e.alpha==null)return;let al=e.alpha;if(e.webkitCompassHeading!=null&&gy.fix==null&&Math.abs(e.beta)<70)gy.fix=(360-e.webkitCompassHeading)-e.alpha;al+=gy.fix||0;const o=(screen.orientation?.angle??window.orientation??0)*RAD;const E=new T.Euler(e.beta*RAD,e.gamma*RAD,al*RAD,'ZXY');gy.q=new T.Quaternion().setFromEuler(E).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),o));gy.t=performance.now()};
export async function toggleGyro(){const s=S.sky;if(s.gyro){s.gyro=false;s.az=sk.az;s.alt=clamp(sk.alt,-89,89);removeEventListener('deviceorientationabsolute',onGyro);removeEventListener('deviceorientation',onGyro);ui.render();return true}
 try{if(typeof DeviceOrientationEvent==='undefined')return false;if(DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!=='granted')return false;gy.q=null;gy.fix=null;addEventListener('ondeviceorientationabsolute' in window?'deviceorientationabsolute':'deviceorientation',onGyro);await new Promise(r=>setTimeout(r,700));if(!gy.q){removeEventListener('deviceorientationabsolute',onGyro);removeEventListener('deviceorientation',onGyro);return false}s.gyro=true;ui.render();return true}catch{return false}}

// ------------------------------------------------------------------ actions
export const act={
 go(m){S.tour='';S.pick=false;if(m==='journey')return act.play();S.mode=m;S.sel=null;S.play=false;S.fault=false;S.node=-1;S.view=0;S.cut=false;if(m!=='sky')leaveSky();if(m==='sky'&&!flights)return;if(m==='sky')orbits(()=>{ui.render();wake()});hash();ui.render();wake()},
 start(){leaveSky();S.slot=0;fl=getF(0);S.tour='all';S.pick=false;act.play(0,0,true);ahead()},
 pick(){leaveSky();S.tour='one';S.pick=true;act.play(0,0,false)},
 resume(){if(S.pick){S.pick=false;act.play(S.ch,0,true)}else act.toggle()},
 play(ch=0,u=0,go=true){leaveSky();jumps++;S.mode='journey';S.sel=null;S.view=0;S.fault=false;S.node=-1;list=chapters();S.ch=clamp(ch,0,list.length-1);S.u=u;S.play=go;hash();ui.render();wake()},
 chapter(c,u=0,go=true){list=chapters();const i=list.findIndex(x=>x.c===c||x.v===c);act.play(Math.max(0,i),u,go)},
 step(d){const n=S.ch+d;S.pick=false;if(n>=list.length)return act.go('home');if(n<0)return act.play(0,0,S.play);act.play(n,0,S.play)},
 slot(i,keep){S.slot=(i+8)%8;fl=getF(S.slot);const c=list[S.ch];list=chapters();if(S.mode==='journey'){let k=list.findIndex(x=>x.c===c.c&&x.v===c.v);if(k<0)k=list.findIndex(x=>x.c===c.c);S.ch=Math.max(0,k);S.u=0;jumps++}rigId='';S.sel=null;ahead();hash();ui.render();wake()},
 toggle(){if(S.mode!=='journey'){S.run=!S.run}else{if(S.u>=1&&S.ch===list.length-1)S.u=0;S.play=!S.play;if(S.play&&S.u>=1){if(S.tour==='one'){S.u=0;S.pick=false}else advance()}else if(S.play)S.pick=false;ui.render()}ui.sync();wake()},
 scrub(x){const k=S.play;S.play=false;S.u=clamp(x);if(k)ui.render();ui.sync();wake()},
 game(){leaveSky();S.mode='game';S.sel=null;S.play=false;gameStart();hash();ui.render();wake()},
 fly(manual){leaveSky();if(manual!==undefined)FM.manual=manual;S.mode='fly';S.sel=null;S.play=false;flyStart();hash();ui.render();wake()},
 vehicle(k){leaveSky();need(...meshes(k));preload(...ALL);S.mode='vehicles';S.vehicle=k;S.sel=null;S.play=false;S.cut=false;hash();ui.render();wake()},
 view(){if(S.mode==='journey')S.wide=!S.wide;else S.view=1-S.view;ui.render();wake()},
 focusSite(i){if(S.mode==='grid'||S.mode==='journey'){S.mode='grid';S.node=S.node===i?-1:i;user.px=user.pz=0;ui.render();wake()}},
 fault(){S.fault=!S.fault;ui.render();wake()},level(){S.easy=!S.easy;try{localStorage.lanternTech=S.easy?'0':'1'}catch{}ui.render();wake()},sizes(){S.size=!S.size;ui.render();wake()},cut(){S.cut=!S.cut;ui.render();wake()},lite(){S.lite=!S.lite;need(...meshes(S.vehicle));ui.render();wake()},turn(){S.turn=!S.turn;ui.render();wake()},reset(){const at=user.px||user.pz||user.yaw||user.pitch||user.zoom;rigId='';S.node=S.mode==='grid'&&!at?-1:S.node;if(S.mode==='sky'){S.sky.fov=62;S.sky.off=0}ui.render();wake()},
 near(k,v){const s=S.sky;if(!k){if(!s.near)return;s.near=null;so.close();ui.render();wake();return}if(s.gyro)toggleGyro();S.sel=null;sk.tw=null;sk.z=0;sk.va=sk.vh=0;v??=PL[k]?(sk.near||[]).find(b=>b.name===k)?.v:craftAt(k)?.v;s.near=k;so.open(k,v||null);ui.render();wake()},
 skyGo(v,fov){const F=sk.F||skyFrame();S.sky.gyro=false;const a=Math.atan2(dot(v,F.e),dot(v,F.n))/RAD,h=Math.asin(clamp(dot(v,F.z),-1,1))/RAD;const z0=sk.on?sk.az:S.sky.az,y0=sk.on?sk.alt:S.sky.alt;sk.tw={a0:z0,h0:y0,f0:S.sky.fov,a:z0+((a-z0+540)%360-180),h,f:fov||Math.min(S.sky.fov,40),k:0};wake()},
 place(p){if(S.sky.near){S.sky.near=null;so.close()}S.sky.place=p;sk.on=0;sk.tw=null;sk.va=sk.vh=0;S.sky.az=p==='moon'?skyEarthAz():180;S.sky.alt=p==='moon'?7:35;S.sel=null;ui.render();wake()},
 locate(){const s=S.sky;if(s.mine){Object.assign(s,{mine:false,lat:45.46,lon:9.19,city:'Milano'});ui.render();wake();return}if(!navigator.geolocation)return ui.toast(ui.g('noloc'));ui.toast(ui.g('seek'),15000);
  navigator.geolocation.getCurrentPosition(p=>{Object.assign(s,{mine:true,lat:p.coords.latitude,lon:p.coords.longitude,city:t('La tua posizione','Your location')});ui.toast(ui.g('pnote'));ui.render();wake()},e=>ui.toast(ui.g(e.code===1?'denied':'noloc')),{timeout:12000,maximumAge:6e5})}
};
const skyEarthAz=()=>{const d=norm(sub([0,0,0],fl.siteC));return (Math.atan2(dot(d,fl.siteE),-dot(d,fl.siteS))/RAD+360)%360};
function leaveSky(){if(S.sky.near){S.sky.near=null;so.id=null;so.stage.clear()}sk.tw=null;if(sk.on){sk.on=0;ground.visible=false;spr.visible=false;S.sky.gyro&&toggleGyro();rigId='';view=null}}
// ground of the chosen delivery, prepared while nothing else is happening
const ahead=()=>base&&(window.requestIdleCallback||setTimeout)(()=>{relight();base.prepare(S.slot);base.prepare(2)});
const getF=i=>cache[i]??=new Flight(flights[i],i);
const hash=()=>{const m=S.mode,h=m==='journey'?list[S.ch].v||list[S.ch].c:m==='vehicles'?'v-'+S.vehicle:m;const s='#'+h+(['journey','deliveries'].includes(m)?'-d'+(S.slot+1):'');if(location.hash!==s)history.replaceState(null,'',s)};
export function openHash(){const old={volo:'ng',falcon:'fh2',ariane:'a62','new-glenn':'ng',aggancio:'dock',distacco1:'sepA',distacco2:'sepB','terra-luna':'transfer',cattura:'capture',ember:'sepC',allunaggio:'landing',superficie:'surface',sole:'sun','base-finale':'base',consegne:'deliveries'};
 const m=location.hash.slice(1).match(/^(.*?)(?:-d([1-8]))?$/i)||[];let h=m[1]||'home';if(m[2])S.slot=m[2]-1;else if(h==='a62'||h==='ariane')S.slot=0;fl=getF(S.slot);h=old[h.toLowerCase()]||h;if(h.startsWith('v-')&&vehicles[h.slice(2)])return act.vehicle(h.slice(2));if(['home','orbits','deliveries','grid','sky'].includes(h))return act.go(h);if(h==='game'||h==='land')return act.game();if(h==='fly')return act.fly();if(vehicles[h])return act.vehicle(h);list=chapters();if(list.some(x=>x.c===h||x.v===h))return act.chapter(h,0,true);act.go('home')}

// ------------------------------------------------------------------ input
const el=$('#gl'),ptr=new Map();let pinch=0,moved=0,tapT=0,lastTap=0,downAt=0;
el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);pinch=0;moved=0;downAt=performance.now();user.vy=user.vp=user.vz=0;sk.va=sk.vh=0;sk.tw=null;el.classList.add('drag');wake()});
el.addEventListener('pointermove',e=>{const l=ptr.get(e.pointerId);if(!l)return;const dx=e.clientX-l[0],dy=e.clientY-l[1];ptr.set(e.pointerId,[e.clientX,e.clientY]);moved+=Math.abs(dx)+Math.abs(dy);
 if(ptr.size>1){const [a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;if(pinch){const k=-Math.log(d/pinch);if(mapMode()){aim(mx,my);zoom(k);if(S.turn)pan(mx-user.mx,my-user.my);else{user.yaw-=(mx-user.mx)/W.h*3.1;user.pitch+=(my-user.my)/W.h*2.7}}else zoom(k)}user.mx=mx;user.my=my;pinch=d}
 else if(nearDrag()){so.spin[0]+=dx*.0075;so.spin[1]=clamp(so.spin[1]+dy*.0075,-1.5,1.5);const n=performance.now(),q=Math.max(4,n-(user.tm||n-16));user.tm=n;so.vel=[clamp(dx*.0075/q*1000,-5,5),clamp(dy*.0075/q*1000,-5,5)]}
 else if(S.mode==='sky'){if(S.sky.gyro){if(moved>40)toggleGyro();return}const k=S.sky.fov/W.h;S.sky.az-=dx*k/Math.max(.25,Math.cos(S.sky.alt*RAD));S.sky.alt=clamp(S.sky.alt+dy*k,-35,89.5);{const n=performance.now(),q=Math.max(4,n-(user.tm||n-16)),m=Math.min(1,q/40);user.tm=n;sk.va=(sk.va||0)+(-dx*k/Math.max(.25,Math.cos(S.sky.alt*RAD))/q*1000-(sk.va||0))*m;sk.vh=(sk.vh||0)+(dy*k/q*1000-(sk.vh||0))*m}}
 else if(mapMode()&&!!S.turn===(e.shiftKey||e.altKey||e.buttons===2))pan(dx,dy)
 else{const n=performance.now(),q=Math.max(4,n-(user.tm||n-16)),a=-dx/W.h*3.1,b=dy/W.h*2.7,k=Math.min(1,q/40);user.tm=n;user.yaw+=a;user.pitch+=b;user.vy+=(a/q*1000-user.vy)*k;user.vp+=(b/q*1000-user.vp)*k}wake()});
function mapMode(){return S.mode==='grid'||S.mode==='journey'&&list[S.ch].c==='base'}
// the ground follows the pointer, whatever the direction of the view; aim() keeps the point under the pointer still while zooming
function pan(dx,dy){if(!view)return;const s=view.d*1000*Math.tan(W.cam.fov*RAD/2)*2/W.h,h=v=>{const a=dot(v,fl.siteE),b=dot(v,fl.siteS),l=Math.hypot(a,b)||1;return [a/l,b/l]},r=h(axis(view.q,0)),f=h(axis(view.q,1)),k=1/Math.max(.35,Math.abs(dot(view.dir,fl.siteUp)));
 const [x,z]=S.mode==='grid'&&S.node>=0?spots[S.node]:[620,130];user.px=clamp(user.px-r[0]*dx*s+f[0]*dy*s*k,-8000-x,8000-x);user.pz=clamp(user.pz-r[1]*dx*s+f[1]*dy*s*k,-8000-z,8000-z)}
function aim(x,y){const c=mapMode()&&view&&mixT>=1&&project(sub(view.p,W.eye));user.zc=c?[x-c[0],y-c[1]]:null}
function zoomBy(k){const a=user.zoom;user.zoom=clamp(a+k,user.lo,user.hi);if(user.zc&&mapMode()){const q=1-Math.exp(user.zoom-a);pan(-user.zc[0]*q,-user.zc[1]*q);}}
const zoom=k=>{if(nearDrag())sk.z=clamp((sk.z||0)+k,-1.1,1);else if(S.mode==='sky')S.sky.fov=clamp(S.sky.fov*Math.exp(k),6,100);else zoomBy(k);wake()};
const up=e=>{ptr.delete(e.pointerId);pinch=0;if(performance.now()-(user.tm||0)>70||ptr.size){user.vy=user.vp=sk.va=sk.vh=0}el.classList.remove('drag');if(moved<9&&performance.now()-downAt<450&&e.type==='pointerup'){const n=performance.now();const o=nearDrag()?null:near2(e.clientX,e.clientY,e.pointerType==='touch'?38:24);if(n-lastTap<320){if(S.mode==='sky'&&o)act.skyGo(o.v||norm(sub(o.p,W.eye)),Math.max(8,S.sky.fov*.45));else{aim(e.clientX,e.clientY);user.vz=-.10}lastTap=0}else{lastTap=n;if(o)pick(o);else if(nearDrag())act.near(null);else{if(S.sel){S.sel=null;ui.card(null)}else ui.tapEmpty()}}}wake()};
el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);el.addEventListener('contextmenu',e=>e.preventDefault());
el.addEventListener('wheel',e=>{e.preventDefault();aim(e.clientX,e.clientY);const d=e.deltaY*(e.deltaMode?18:1);user.vz=clamp(user.vz+d*.00022,-.12,.12);wake()},{passive:false});
const near2=(x,y,r)=>{let b=null,q=r;for(const o of targets){if(o.kind==='card')continue;const d=Math.hypot(o.s[0]-x,o.s[1]-y);if(d<q){q=d;b=o}}return b};
addEventListener('keydown',e=>{if($('dialog[open]')||e.ctrlKey||e.metaKey||e.altKey||/INPUT|SELECT/.test(e.target.tagName))return;const k=e.key;if(S.mode==='fly'&&flyKey(k)){e.preventDefault();if(!e.repeat){if(FM.run){press(flyKey(k));ui.flying()}else if(k===' ')act.fly()}}else if(S.mode==='game'&&k===' '){e.preventDefault();if(!e.repeat){if(GM.run)GM.on=true;else act.game()}}else if(k===' '){e.preventDefault();act.toggle()}else if(k==='ArrowRight'||k==='ArrowLeft'){const d=k==='ArrowRight'?1:-1;if(S.mode==='journey')act.step(d);else if(S.mode==='deliveries')act.slot(S.slot+d);else if(S.mode==='vehicles'){const v=Object.keys(vehicles);act.vehicle(v[(v.indexOf(S.vehicle)+d+7)%7])}}else if(k==='+'||k==='='||k==='-'){user.zc=null;user.vz=k==='-'?.06:-.06}else if(k==='Escape')S.sky.near?act.near(null):S.sel?pick(null):act.go('home');else if(k==='r')act.reset();else if(k==='f')ui.full();else if(k==='h')ui.hide();else return;wake()});

const KEY={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r',w:'f',s:'b',' ':'s'},KEYM={i:'pu',k:'pd',j:'yl',l:'yr',u:'rl',o:'rr'},flyKey=k=>{k=k.length===1?k.toLowerCase():k;return KEY[k]||FM.manual&&KEYM[k]};
addEventListener('keyup',e=>{if(e.key===' ')GM.on=false;const k=flyKey(e.key);if(k)release(k)});addEventListener('blur',()=>{GM.on=false;FM.keys.clear()});
// ------------------------------------------------------------------ loop: draws only while something changes
const touch=matchMedia('(pointer:coarse)').matches,dmin=Math.min(1,devicePixelRatio||1);let until=0,last=0,W0=0,H0=0;const dmax=()=>Math.max(dmin,Math.min(devicePixelRatio||1,touch?1.75:2,Math.sqrt(4.6e6/(innerWidth*innerHeight))));let dpr=dmax();
export const wake=(ms=900)=>{until=Math.max(until,performance.now()+ms);if(!raf)raf=requestAnimationFrame(frame)};W.wake=wake;setOnload(()=>{settle();wake(400)});let raf=0;
function size(){const w=innerWidth,h=innerHeight;if(w===W0&&h===H0&&dpr===W.d0)return;W0=w;H0=h;W.d0=dpr;W.cam.aspect=w/h;W.resize(w,h,dpr)}
addEventListener('resize',()=>wake());document.addEventListener('visibilitychange',()=>{last=0;if(!document.hidden)wake()});
const nearDrag=()=>S.mode==='sky'&&so.id&&so.dir>0;
const moving=()=>S.play||S.mode==='journey'&&FC.go||mixT<1||(S.run&&(S.mode==='home'||S.mode==='orbits'))||S.mode==='vehicles'&&!ptr.size||S.mode==='sky'||S.mode==='game'&&GM.run||S.mode==='fly'&&(FM.run||FM.end<14)||Math.abs(user.vy)+Math.abs(user.vp)>.004||Math.abs(user.vz)>1e-4;
// resolution follows the device: average over half a second, then a small step; after a calm period it tries to go back up
let acc=0,cnt=0,cool=2,good=0,tries=0,busy=0;const settle=()=>{busy=performance.now()+1500;tries=0;good=Math.max(good,0)};function adapt(ms){if(ms>250||performance.now()<busy){acc=cnt=0;return}acc+=ms;cnt++;if(acc<500)return;const m=acc/cnt;acc=cnt=0;if(cool-->0||mixT<1)return;if(m>21&&dpr>dmin){if(good<0)tries=9;dpr=Math.max(dmin,dpr*.87);cool=2;good=0;if(m>34)W.lite(true)}else if(m<17.6){if(++good>3&&dpr<dmax()&&tries<3){tries++;dpr=Math.min(dmax(),dpr*1.33);cool=1;good=-2}}else good=0}
function frame(now){
 raf=0;if(document.hidden||!fl)return;const real=last?now-last:16;last=now;adapt(real);size();const dt=Math.min(.1,real/1000);step(dt,now/1000);
 if(moving()||now<until||off.go)raf=requestAnimationFrame(frame);else last=0
}
let pc=1;const pace=dt=>{const g=mixT<.8&&mixS>3.2?.12:1;pc+=(g-pc)*(1-Math.exp(-dt*5));return pc};
// whole mission: deliveries 1 and 3 fly complete, as the first Light and the first Standard; of the others only landing and operations are shown
export const inTour=(s,c)=>s===7&&(c==='base'||c==='sun')||((s===0||s===2)?c!=='base'&&c!=='sun':c==='landing'||c==='surface');
export const tourTime=()=>{const k=S.slot;let n=0;for(let s=0;s<8;s++){S.slot=s;for(const c of chapters())if(inTour(s,c.c))n+=c.s}S.slot=k;return n};
function advance(){const stop=()=>{S.u=1;S.play=false;ui.render()};S.sel=null;
 if(S.tour==='one'){S.pick=true;return stop()}
 if(S.tour!=='all'){if(S.ch>=list.length-1)return stop();S.ch++}
 else{let s=S.slot,c=S.ch;for(;;){if(++c>=list.length){if(s===7)return stop();S.slot=++s;fl=getF(s);list=chapters();c=0;ahead()}if(inTour(s,list[c].c))break}S.ch=c}
 S.u=0;hash();ui.render()}
export function step(dt,time){
 if(S.mode==='game'){gameStep(dt);ui.game(GM)}
 if(S.mode==='fly'){if(FM.wait&&mixT>.96)FM.wait=false;if(flyStep(dt))ui.gameOver()}
 dissolve();DT=dt;if(S.play&&S.mode==='journey'){const nu=S.u+dt*S.speed/list[S.ch].s*pace(dt),c=list[S.ch],L=lightD[S.slot];if(S.voice&&globalThis.speechSynthesis?.speaking&&(nu>=1||caption(c,nu,S.slot,L)!==caption(c,S.u,S.slot,L))&&(S.hold=(S.hold||0)+dt)<14);else{S.u=nu;S.hold=0}if(S.u>=1){advance()}ui.sync();dissolve()}
 if(S.run&&(S.mode==='home'||S.mode==='orbits'||S.mode==='sky')){S.time=(S.time+dt*S.rate)%43200;if(S.mode!=='home')ui.sync()}
 if(!ptr.size){const k=Math.exp(-dt*3.4);user.yaw+=user.vy*dt;user.pitch+=user.vp*dt;user.vy*=k;user.vp*=k;if(S.mode==='sky'&&!S.sky.gyro){S.sky.az+=(sk.va||0)*dt;S.sky.alt=clamp(S.sky.alt+(sk.vh||0)*dt,-35,89.5);sk.va=(sk.va||0)*k;sk.vh=(sk.vh||0)*k}if(S.mode==='vehicles'&&!calm)user.yaw+=dt*.10}
 if(user.vz){if(nearDrag())sk.z=clamp((sk.z||0)+user.vz*dt*60,-1.1,1);else if(S.mode==='sky')S.sky.fov=clamp(S.sky.fov*Math.exp(user.vz*dt*60),6,100);else zoomBy(user.vz*dt*60);user.vz*=Math.exp(-dt*7);if(Math.abs(user.vz)<1e-4)user.vz=0}
 user.pitch=clamp(user.pitch,-2.6,2.6);
 if(sk.tw){const w=sk.tw;w.k=Math.min(1,w.k+dt/1.1);const e=ease(w.k);S.sky.az=mix(w.a0,w.a,e);S.sky.alt=mix(w.h0,w.h,e);S.sky.fov=mix(w.f0,w.f,e);if(w.k===1)sk.tw=null}
 const sky=S.mode==='sky';let skyOnly=false;scene(dt,time);
 if(sky){skyOnly=S.sky.place==='earth';if(!skyOnly){const [x,z]=spots[2],b=ensureBase();b.g.visible=true;relight();const X=x-34,Z=z+30;W.eye=fl.local([X,height(X,Z)+1.9,Z]);W.place(b.g,fl.siteC);b.g.quaternion.copy(fl.siteQ);b.focus(2);b.lod(false);b.state(7,1,{all:1});W.place(W.earth,[0,0,0],1);W.place(W.moon,fl.moon1,1)}skyView(dt);if(!moonMat.uniforms.map.value)moonMat.uniforms.map.value=W.moon.material.uniforms.a.value}

 else{shots();sunNow(dt);if(typeof rig!=='function')return;const e0=W.eye;camera(dt);
  // the camera moved after the scene was placed: shift everything by the same amount
  const d=sub(e0,W.eye);if(len(d)>0){for(const o of W.near.children)if(o!==W.sun&&o!==W.sun.target&&!o.isHemisphereLight)o.position.add(m4.set(d[0]*1000,d[1]*1000,d[2]*1000));for(const o of W.far.children)o.position.add(m4.set(d[0],d[1],d[2]))}}
 W.r.clippingPlanes=[];if(S.mode==='vehicles'&&S.cut){const g=[W.show[S.vehicle+'L'],W.show[S.vehicle]].find(x=>x?.visible)||W.ship,n=new T.Vector3(0,0,-1).applyQuaternion(W.cam.quaternion);const ax=new T.Vector3(...fl.north);n.addScaledVector(ax,-n.dot(ax)).normalize();W.r.clippingPlanes=[new T.Plane().setFromNormalAndCoplanarPoint(n,g.position)]}
 draw(sky,skyOnly,time);targets.length=0;occ.length=0;nl=0;qi.copy(W.cam.quaternion).invert();const pm=W.cam;pm.near=.1;pm.far=10;pm.updateProjectionMatrix();drawMini($('#mini'),S,cur,fl,list[S.ch],specs);{const h=S.mode==='journey'&&mixT<.72&&mixS>2;if(h!==pins.h){pins.h=h;pins.classList.toggle('fade',h)}}for(const o of labels)label(o);for(let i=nl;i<pool.length;i++)if(!pool[i].hiddenNow){pool[i].hiddenNow=true;pool[i].style.display='none'}
 if(S.mode==='fly'){if(!FM.done)flyAim();ui.fly(FM)}
 ui.zones();ui.frame(sk,W);{const w=waiting();if(w!==pins.w){pins.w=w;document.body.classList.toggle('wait',w)}}const dy=S.mode==='journey'&&['launch','dock'].includes(list[S.ch].c)||base?.g.visible&&!(S.mode==='sky'&&S.sky.place==='earth')?'1':'0';if(document.body.dataset.day!==dy)document.body.dataset.day=dy
}
function draw(sky,skyOnly){
 const d=sky?.03:view.d,sun=skyOnly?W.skySun:sunV||fl.sun,ha=Math.max(1e-3,Math.min(len(W.eye)-RE,len(sub(W.eye,W.moonPos))-RM));const onGround=base?.g.visible||launchVis()&&W.air0>.02;
 const lit=W.sun;const c=onGround?46:16;lit.position.set(...mul(sun,300));const fp=sky?[0,0,0]:mul(sub(view.p,W.eye),1000),far=Math.hypot(...fp)>900;lit.castShadow=!far&&!skyOnly;lit.target.position.set(...(far?[0,0,0]:fp));lit.position.add(lit.target.position);const sc=lit.shadow.camera,ext=launchVis()&&W.air0>.02?120:clamp(d*900,14,90);if(sc.right!==ext){sc.left=sc.bottom=-ext;sc.right=sc.top=ext;sc.near=20;sc.far=700;sc.updateProjectionMatrix()}
 const day=W.air0||0;W.hemi.intensity=day>.05?1.5*day+.3:base?.g.visible?.22:.55;W.near.environmentIntensity=base?.g.visible&&!launchVis()?.5:.9;W.hemi.color.set(day>.05?0xbcd6f5:0xbfd8ff);W.hemi.position.set(...(launchVis()?fl.pad().up:cur.up||fl.siteUp));lit.intensity=day>.05?3.0:3.7;W.moon.material.uniforms.fill.value=S.mode==='home'||S.mode==='orbits'?.05:.075;
 W.render(lastDraw={sun,skyOnly,solar:S.mode==='journey'&&list[S.ch].c==='sun',hideSun:skyOnly,air:day,airUp:skyOnly?W.airUp:launchVis()?fl.pad().up:null,front:sky?so.scene:null,top:sky&&sk.held>0&&!skyOnly,figures:sky&&S.sky.lines?.5*(1-(sk.held||0)):0,starGain:sky?1.15*(1-.55*(sk.held||0)):.62*(1-day),milky:sky?1.0*(1-day):.8*(1-day),nearKm:S.mode==='journey'&&d<1&&cutKey.endsWith('|f')?Math.max(.02,ha*.35):Math.max(.02,Math.min(ha*.35,Math.max(d*.02,.02))),farKm:S.mode==='journey'&&list[S.ch].c==='sun'?30*AU:Math.max(3e6,d*12),nearM:clamp(d*1000*.02,.08,60),farM:launchVis()?160000:Math.max(30000,d*4000)})
}
// meshes of a page of the vehicles view
const ALL=['burn1','burn2','burn3','folded','silk','lux','umbra','burn3L','silkL','foldedL'];function meshes(k){const l=S.lite?'L':'';return {stack:['burn1','burn2','burn3'+l,'folded'+l],spark:['burn1'],flame:['burn2'],ember:['burn3'+l],silk:['silk'+l]}[k]||[k]}
const waiting=()=>S.mode==='vehicles'&&!meshes(S.vehicle).every(loaded);
export const stats=()=>({calls:W.r.info.render.calls,tri:W.r.info.render.triangles,dpr,mixT,d:view?.d,rigId});
export const world=W;
const probe=()=>{if(!view)return null;const q=W.cam.quaternion,p=cur?.pos;let s=null;if(p&&view.d<60){qi.copy(q).invert();const l=sub(p,W.eye);s=project(l)}return {q:[q.x,q.y,q.z,q.w],d:view.d,id:rigId,s}};

async function boot(){
 ui.boot(S,act,{craftAt,skyBodies:()=>sk.near||bodies(skyMs()),PL,game:GM,fly:FM,press,release,chapters:()=>list,chapter,flight,data,pick,toggleGyro,skyMs,world:W,wake,user,tourTime,canWide});size();
 const v0=/^#v-(\w+)/.exec(location.hash)?.[1];if(vehicles[v0])need(...meshes(v0));
 const j=f=>fetch('assets/'+f+'.json').then(r=>r.json());[flights,cargo]=await Promise.all([j('flights'),j('cargo'),loadTerrain()]);fl=getF(S.slot);W.moonPos=fl.moon1;
 openHash();const first=S.mode==='vehicles';if(first)await Promise.race([Promise.all(meshes(S.vehicle).map(k=>whenLoaded(k))),new Promise(r=>setTimeout(r,5000))]);openMeshes();W.release();addEventListener('hashchange',openHash);W.sky.load().then(()=>wake());j('solar').then(s=>{solar=s;wake()});
 await Promise.race([Promise.all([first?compile():warm(),W.tx['moon_c.webp']]),new Promise(r=>setTimeout(r,7000))]);last=0;settle();document.body.classList.add('ready');wake(2500);
 (window.requestIdleCallback||setTimeout)(()=>{preload(...ALL);if(first)warm();setTimeout(compile,3000);ahead()},{timeout:2500})
}
if(typeof window!=='undefined'){window.LANTERN={localSun:()=>localSun(fl.sun),lit,so,secretNow,setTle,craftAt,game:GM,fly:FM,S,act,step,stats,world:W,user,probe};boot()}

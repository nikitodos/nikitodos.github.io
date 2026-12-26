// Docking game: Flame flies to Ember, first-person view from the centre of its forward ring.
// Frame: x right, y up, d distance to the port along the axis. Relative orbital motion is left out: over a minute it is small.
import {Quaternion,Vector3,Group,Mesh,TorusGeometry,MeshBasicMaterial,AdditiveBlending} from 'three';
import {clamp} from './math.js';
// contact limits: IDSS IDD Rev F, Table 3.3.1.1-2 (closing 0.10 m/s, lateral 0.04 m/s, 0.10 m, 4 deg, 0.20 deg/s)
export const LIM={v:.10,lv:.04,r:.10,a:4,w:.20};
const SOFT={v:.25,lv:.12,r:.35,a:7,w:1};
export const PORT=-4.335; // y of the Ember aft ring in the stack frame, m
const D0=30,A={f:.14,l:.07,w:1.6*Math.PI/180};
export const FM={n:0,run:false,wait:false,done:null,manual:false,keys:new Set(),p:[0,0,D0],v:[0,0,0],q:new Quaternion(),w:[0,0,0],t:0,end:0,x:null};
export function flyStart(){const s=FM.n%2?1:-1;Object.assign(FM,{run:true,wait:true,done:null,p:[5.2*s,-3.1,D0],v:[0,0,0],w:[0,0,0],t:0,end:0,x:null});FM.keys.clear();FM.pulse={};FM.q.identity();
 if(FM.manual)FM.q.setFromAxisAngle(new Vector3(.45,.75*s,.5).normalize(),.24);FM.n++}
export const press=k=>{if(FM.run){FM.keys.add(k);FM.pulse[k]=.12}};export const release=k=>FM.keys.delete(k);
const dv=new Vector3(),dq=new Quaternion();
const to0=(x,m)=>Math.abs(x)<=m?0:x-Math.sign(x)*m;
export const angle=()=>2*Math.acos(clamp(Math.abs(FM.q.w),0,1))*180/Math.PI;
export const rateDeg=()=>Math.hypot(...FM.w)*180/Math.PI;
export const off=()=>Math.hypot(FM.p[0],FM.p[1]);
export const safe=d=>.1+.05*Math.max(0,d); // advised closing speed
function flyStep1(dt){
 const on=k=>FM.keys.has(k)||FM.pulse[k]>0,ax=(a,b)=>(on(a)?1:0)-(on(b)?1:0),p=FM.p,v=FM.v;
 dv.set(ax('r','l')*A.l,ax('u','d')*A.l,-ax('f','b')*A.f).applyQuaternion(FM.q);v[0]+=dv.x*dt;v[1]+=dv.y*dt;v[2]+=dv.z*dt;
 if(on('s')){v[0]=to0(v[0],A.l*dt);v[1]=to0(v[1],A.l*dt);v[2]=to0(v[2],A.f*dt);FM.w=FM.w.map(x=>to0(x,A.w*dt))}
 if(FM.manual){FM.w[0]+=ax('pu','pd')*A.w*dt;FM.w[1]+=ax('yl','yr')*A.w*dt;FM.w[2]+=ax('rl','rr')*A.w*dt;const m=Math.hypot(...FM.w);if(m>1e-9)FM.q.multiply(dq.setFromAxisAngle(dv.set(...FM.w).divideScalar(m),m*dt)).normalize()}
 for(const k in FM.pulse)FM.pulse[k]-=dt;
 for(let i=0;i<3;i++)p[i]+=v[i]*dt;FM.t+=dt;
 if(p[2]<=0){const c={v:-v[2],lv:Math.hypot(v[0],v[1]),r:off(),a:angle(),w:rateDeg()},in_=L=>Object.keys(L).every(k=>c[k]<=L[k]);FM.x=c;over(c.r>4.4?'miss':in_(LIM)?'perfect':in_(SOFT)?'good':'bump')}
 else if(p[2]>90||off()>45)over('lost')
}
function over(r){FM.run=false;FM.done=r;FM.keys.clear();FM.end=0;FM.v0=[...FM.v]}
// returns true when the game has just ended
export function flyStep(dt){if(FM.done){FM.end+=dt;return false}if(!FM.run||FM.wait)return false;for(let t=Math.min(dt,.1);t>1e-6&&FM.run;t-=.02)flyStep1(Math.min(t,.02));return !FM.run}
// guide rings along the approach axis
let G=null;export function gates(near){return G??=(()=>{const g=new Group();[0,5,10,15,20,25].forEach((d,i)=>{const o=new Mesh(new TorusGeometry(i?2.5:2.16,i?.028:.055,8,72),new MeshBasicMaterial({color:i?0x8fe4ff:0xffbd68,transparent:true,blending:AdditiveBlending,depthWrite:false}));o.rotation.x=Math.PI/2;o.position.y=PORT-d;o.userData.d=d;g.add(o)});near.add(g);return g})()}

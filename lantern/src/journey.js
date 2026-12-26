// Geometry of one delivery flight, continuous from the pad to the lunar surface. km, Earth-centred ICRF axes.
// Transfer: positions integrated on DE440s (assets/flights.json). Parking orbit, departure ellipses, capture and descent are
// analytic arcs in the same planes; the rotation angle of Earth and Moon is chosen so that pad and site lie under the track.
import {add,sub,mul,dot,cross,len,norm,mix,mixv,clamp,ease,part,rot,flat,basisQ,geo,east,apply,conic,slerp,RE,RM,RAD,TAU} from './math.js';
import {specs} from './launchers.js';
import {lightD} from './text.js';
import {spots,height} from './surface.js';
export const LEO=RE+300,LLO=RM+100,SITE=[-84.9076,37.796];
const apo=[8822.137,12564.137,25522.137],padT=-70*RAD,endT=-35*RAD,siteT=130*RAD,sepT=92*RAD;
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
const keys=(k,u)=>{let i=0;while(i<k.length-2&&u>k[i+1][0])i++;const [a,b]=[k[i],k[i+1]],f=clamp((u-a[0])/(b[0]-a[0])),s=j=>j<=0||j>=k.length-1?0:(Math.log(k[j+1][1]+.004)-Math.log(k[j-1][1]+.004))/(k[j+1][0]-k[j-1][0]),h=b[0]-a[0],y0=Math.log(a[1]+.004),y1=Math.log(b[1]+.004),m0=(i===0?(y1-y0)/h:s(i))*h,m1=s(i+1)*h*(i+2===k.length?0:1),f2=f*f,f3=f2*f;return Math.max(0,Math.exp((2*f3-3*f2+1)*y0+(f3-2*f2+f)*m0+(3*f2-2*f3)*y1+(f3-f2)*m1)-.004)};
// Ascent as a gravity turn: vertical until the tower is cleared, then the nose follows the velocity down to the horizon.
// Speed grows with the third power of time; the exponent of the turn is found so that 300 km and the arc from pad to orbit are both met.
const T0=.045,T1=.115,NC=3000,climbT=(()=>{const arc=endT-padT,run=k=>{const h=[0],a=[0],g=[Math.PI/2];let H=0,A=0;for(let i=1;i<=NC;i++){const u=(i-.5)/NC,v=Math.pow(clamp((u-T0)/(1-T0)),3),y=Math.PI/2*Math.pow(1-clamp((u-T1)/(1-T1)),k);H+=v*Math.sin(y);A+=v*Math.cos(y);h.push(H);a.push(A);g.push(y)}return {h,a,g,H,A}};
 let lo=1,hi=9,r;for(let i=0;i<40;i++){const k=(lo+hi)/2;r=run(k);r.H/r.A>300/(arc*(RE+190))?lo=k:hi=k}const m=300/r.H,n=arc/r.A;r.h=r.h.map(x=>x*m);r.a=r.a.map(x=>x*n);return r})();
// the ellipses are flown at a steady angular pace: true anomaly nu (turns) to mean anomaly (turns) and back
const eO=apo.map(h=>1-LEO/((LEO+h)/2)),mean=(i,n)=>{const e=eO[i],k=Math.floor(n),v=(n-k)*TAU,E=2*Math.atan2(Math.sqrt(1-e)*Math.sin(v/2),Math.sqrt(1+e)*Math.cos(v/2));return k+(((E-e*Math.sin(E))/TAU)%1+1)%1},nuOf=(i,m)=>{let a=0,b=1;for(let j=0;j<40;j++){const c=(a+b)/2;mean(i,c)<m?a=c:b=c}return a};
const N304=nuOf(1,.304),N324=nuOf(1,.324);
const climb=u=>{const x=u*NC,i=Math.min(NC-1,Math.floor(x)),f=x-i;return [climbT.h,climbT.a,climbT.g].map(t=>mix(t[i],t[i+1],f))};
export class Flight{
 constructor(f,slot){
  this.f=f;this.slot=slot;this.light=!!lightD[slot];const [P,Q]=f.base;this.P=norm(P);this.Q=flat(Q,this.P);this.N=cross(this.P,this.Q);
  const p=f.path,e=p.at(-1),b=p.at(-3),r=sub(e.slice(1,4),e.slice(4)),r0=sub(b.slice(1,4),b.slice(4));
  this.moon0=p[0].slice(4);this.moon1=e.slice(4);this.p=norm(r);this.q=flat(sub(r,r0),this.p);this.n=cross(this.p,this.q);
  const up=this.moonDir(siteT),so=this.moonTan(siteT),gu=geo(...SITE),ge=east(SITE[1]);
  // the base grid is polar stereographic: x and y of the map, turned from local east by the longitude
  const lo=SITE[1]*RAD,gn=cross(gu,ge),gx=add(mul(ge,Math.cos(lo)),gn,Math.sin(lo));this.moonQ=basisQ(cross(up,so),up,so).multiply(basisQ(gx,gu,cross(gx,gu)).invert());
  this.siteUp=up;this.siteQ=basisQ(cross(up,so),up,so);this.siteE=cross(up,so);this.siteS=so;this.siteC=add(this.moon1,up,RM);this.north=apply(this.moonQ,[0,1,0]);
  // one Sun direction for the flight: high over the pad, low over the lunar site
  const a=this.leoDir(padT+.35),c=dot(a,up),d=1-c*c,x=d>.05?(.60-.20*c)/d:.6,y=d>.05?(.20-.60*c)/d:.2;let s=add(mul(a,x),up,y),k=cross(a,up),l=1-dot(s,s);s=l>0?add(s,norm(k),Math.sqrt(l)*(dot(k,this.Q)>0?-1:1)):s;this.sun=norm(s);
 }
 leoDir(t){return add(mul(this.P,Math.cos(t)),this.Q,Math.sin(t))}
 leoTan(t){return add(mul(this.P,-Math.sin(t)),this.Q,Math.cos(t))}
 moonDir(t){return add(mul(this.p,Math.cos(t)),this.q,Math.sin(t))}
 moonTan(t){return add(mul(this.p,-Math.sin(t)),this.q,Math.cos(t))}
 earthQ(k){const s=specs[k],up=this.leoDir(padT),e=this.leoTan(padT),g=geo(s.lat,s.lon),ge=east(s.lon);return basisQ(e,up,cross(e,up)).multiply(basisQ(ge,g,cross(ge,g)).invert())}
 pad(){const up=this.leoDir(padT),e=this.leoTan(padT);return {pos:mul(up,RE),up,e,q:basisQ(e,up,cross(e,up))}}
 path(u){const p=this.f.path;let a=0,b=p.length-1;while(b-a>1){const m=(a+b)>>1;p[m][0]<=u?a=m:b=m}const k=clamp((u-p[a][0])/(p[b][0]-p[a][0]));return {ship:mixv(p[a].slice(1,4),p[b].slice(1,4),k),moon:mixv(p[a].slice(4),p[b].slice(4),k),vel:norm(sub(p[b].slice(1,4),p[a].slice(1,4))),rel:norm(sub(sub(p[b].slice(1,4),p[b].slice(4)),sub(p[a].slice(1,4),p[a].slice(4))))}}
 ellipse(i,f){const a=(LEO+apo[i])/2,e=1-LEO/a,o=x=>conic(a,e,x,this.P,this.Q);return {pos:o(f),vel:norm(sub(o(f+1e-4),o(f-1e-4)))}}
 capture(f){const a=(LLO+RM+5000)/2,e=1-LLO/a,o=x=>conic(a,e,x,this.p,this.q);return {pos:add(this.moon1,o(f)),vel:norm(sub(o(f+1e-4),o(f-1e-4)))}}
 ascent(u){const [h,a,g]=climb(clamp(u)),th=padT+a,up=this.leoDir(th),tan=this.leoTan(th);return {h,pos:mul(up,RE+h),up,fwd:norm(add(mul(up,Math.sin(g)),tan,Math.cos(g))),g}}
 spot(i=this.slot){const [x,z]=spots[i];return this.local([x,height(x,z),z])}
 local(m){return add(add(add(this.siteC,this.siteE,m[0]/1000),this.siteUp,m[1]/1000),this.siteS,m[2]/1000)}
 descent(u){const h=keys([[0,100],[.33,15],[.70,1.1],[.95,0],[1,0]],u),d=keys([[0,(siteT-sepT-.07)*LLO],[.33,330],[.70,.28],[.90,0],[1,0]],u),end=add(this.spot(),this.siteUp,.00271),a=d/RM,up=norm(add(mul(this.siteUp,Math.cos(a)),this.siteS,-Math.sin(a)));
  const lat=sub(end,this.siteC),pos=add(add(add(this.moon1,up,RM+h),lat,1),[0,0,0]);const tan=norm(add(mul(this.siteS,Math.cos(a)),this.siteUp,Math.sin(a)));const k=ease(part(u,.30,.78));return {h,d,pos,up,tan,fwd:slerp(mul(tan,-1),this.siteUp,k)}}
 // state of the spacecraft; parts are stacked along +Y, y = 0 at the Ember-Silk joint, metres
 state(c,u){
  const L=this.light,o={parts:[],moon:this.moon0,burn:null,body:'earth',phase:0},all=L?['burn2','burn3','folded']:['burn1','burn2','burn3','folded'];
  const set=(s,up,fwd)=>{o.pos=s;o.up=up;o.fwd=fwd};const orbit=(q,center=[0,0,0])=>set(q.pos,norm(sub(q.pos,center)),q.vel);
  if(c==='dock'){const th=mix(endT,-5*RAD,u);set(mul(this.leoDir(th),LEO),this.leoDir(th),this.leoTan(th));o.th=th;
   const a=L?part(u,.12,.80):part(u,.08,.44),b=part(u,.55,.92),off=x=>[7*Math.pow(1-x,2)*(1-x),-95*Math.pow(1-ease(x),1.6)-0,0];
   o.parts=[{k:'folded'},{k:'burn3'},{k:'burn2',off:off(a),rcs:a>0&&a<.97}];if(!L){o.parts.push({k:'burn1',off:b>0?off(b):[7,-95-260*(1-part(u,.44,.55)),0],rcs:b>0&&b<.97,hide:u<.44})}
   o.contact=L?u>.80:u>.92||u>.44&&u<.56;return o}
  if(c==='depart'){o.parts=all.map(k=>({k}));const a=part(u,.06,.55),b=part(u,.62,1);
   if(u<.06){const th=mix(-5*RAD,0,u/.06);set(mul(this.leoDir(th),LEO),this.leoDir(th),this.leoTan(th));o.th=th;o.arc=-1}else if(u<.55){const f=a<1?mean(0,a):1;orbit(this.ellipse(0,f));o.arc=0;o.frac=f}else if(u<.62){orbit(this.ellipse(1,part(u,.55,.62)*.004));o.arc=1;o.frac=.002}else{const n0=nuOf(1,.004),f=mean(1,mix(n0,N304,Math.pow(b,1.4)));orbit(this.ellipse(1,f));o.arc=1;o.frac=f}
   if(u>.035&&u<.085||u>.535&&u<.60)o.burn=all[0];return o}
  if(c==='sepA'){const q=this.ellipse(1,.304+.02*u);orbit(q);o.arc=1;o.frac=.304+.02*u;const g=ease(u);o.parts=all.map((k,i)=>i?{k}:{k,off:[6*g*g,-34*g,0],rz:-.35*g,rx:.18*g,free:1});return o}
  if(c==='inject'){const k=all.slice(1);o.parts=k.map(k=>({k}));const a=part(u,0,.34),b=part(u,.41,.84),d=part(u,.90,1);
   if(u<.34){const f=a<1?mean(1,mix(N324,1,a)):1;orbit(this.ellipse(1,f));o.arc=1;o.frac=f}else if(u<.41){orbit(this.ellipse(2,part(u,.34,.41)*.003));o.arc=2;o.frac=.001}else if(u<.84){const n0=nuOf(2,.003),x=mix(n0,1,b),f=b<1?mean(2,x):1;orbit(this.ellipse(2,f));o.arc=2;o.frac=f}else{const q=this.path(u<.90?part(u,.84,.90)*.0006:.0006+.0014*d*d);set(q.ship,norm(q.ship),q.vel);o.arc=3}
   if(u>.33&&u<.395||u>.83&&u<.905)o.burn=k[0];return o}
  if(c==='sepB'){const q=this.path(.002+.002*u);set(q.ship,norm(q.ship),q.vel);o.arc=3;const g=ease(u);o.parts=[{k:'folded'},{k:'burn3'},{k:'burn2',off:[-6*g*g,-34*g,0],rz:.35*g,rx:-.2*g,free:1}];return o}
  if(c==='transfer'){const v=.004+.996*u,q=this.path(v);o.moon=q.moon;o.arc=3;o.v=v;const f=ease(part(u,.04,.12));set(q.ship,norm(q.ship),slerp(q.vel,mul(q.rel,-1),ease(part(u,.55,.9))));o.parts=[{k:'folded'},{k:'burn3'}];o.body=u>.8?'moon':'earth';if(o.body==='moon')o.up=norm(sub(q.ship,q.moon));return o}
  o.moon=this.moon1;o.body='moon';const C=this.moon1;
  if(c==='capture'){const a=part(u,.12,1),f=a*a*(3-2*a);orbit(this.capture(f),C);o.fwd=mul(o.fwd,-1);if(u>.8)o.fwd=slerp(o.fwd,mul(o.fwd,-1),0);o.frac=f;o.cap=1;o.parts=[{k:'folded'},{k:'burn3'}];if(u<.115)o.burn='burn3';return o}
  if(c==='sepC'){const th=sepT*Math.pow(u,1.2)*.9,up=this.moonDir(th);set(add(C,up,LLO),up,mul(this.moonTan(th),-1));const g=ease(part(u,.12,.95));o.cap=2;o.th=th;o.parts=[{k:'folded'},{k:'burn3',off:[3*g,-46*g,0],rx:.5*g,free:1}];if(u>.62)o.burnFree='burn3';return o}
  if(c==='landing'){const q=this.descent(u);set(q.pos,q.up,q.fwd);o.h=q.h;o.d=q.d;o.parts=[{k:'silk',y:0}];o.cap=3;if(u>.30&&u<.945)o.burn='silk';o.land=q;return o}
  const e=add(this.spot(),this.siteUp,.00271);set(e,this.siteUp,this.siteUp);o.ground=1;return o
 }
}
export {padT,endT,siteT,sepT,apo};

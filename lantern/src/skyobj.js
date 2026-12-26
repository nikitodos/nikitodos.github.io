// 3D objects of the sky view: planets with real orientation and phase, spacecraft, close-up stage.
// Planet maps: NASA 3D Resources, Stellarium (Mercury, Uranus, rings). Spacecraft: NASA 3D Resources.
import * as T from 'three';
import {twoline2satrec,propagate} from 'satellite.js';
import {model,metal} from './models.js';
import {bodies,eq} from './sky.js';
import {RAD,TAU,add,sub,mul,dot,cross,norm,len,clamp,ease,basisQ,RE} from './math.js';
const V3=T.Vector3;
// radius km; IAU pole RA, Dec; W0, W1 deg/day from J2000; smallest drawn diameter at a 60 deg field, deg
export const PL={Mercury:[2440,281.01,61.41,329.55,6.1385025,.8],Venus:[6052,272.76,67.16,160.20,-1.4813688,1.5],Mars:[3390,317.68,52.89,176.63,350.89198226,1.3],Jupiter:[69911,268.06,64.50,284.95,870.536,2.1],Saturn:[58232,40.59,83.54,38.90,810.7939024,1.6],Uranus:[25362,257.31,-15.18,203.81,-501.1600928,.85],Neptune:[24622,299.36,43.46,253.18,536.3128492,.85],Moon:[1737,270,66.5,0,0,2.4]};
const loader=new T.TextureLoader(),tx={};
const tex=(f,o)=>tx[f]??=(()=>{const t=loader.load(f,()=>{o.dirty=1;o.wake?.()});t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t})();
const VS='varying vec3 n,p;varying vec2 q;void main(){n=normalize(mat3(modelMatrix)*normal);q=uv;vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}';
function planet(name,map,o){const g=new T.Group(),m=new T.Mesh(new T.SphereGeometry(.5,72,48),new T.ShaderMaterial({uniforms:{map:{value:map},sun:{value:new V3(1,0,0)},soft:{value:{Venus:.35,Jupiter:.22,Saturn:.22,Uranus:.25,Neptune:.25,Mars:.12}[name]||.05},lo:{value:.02}},vertexShader:VS,fragmentShader:`varying vec3 n,p;varying vec2 q;uniform sampler2D map;uniform vec3 sun;uniform float soft,lo;void main(){vec3 N=normalize(n);float d=dot(N,sun),l=smoothstep(-soft,.35+soft,d)*(.55+.45*max(d,0.));float r=max(dot(N,normalize(-p)),0.);l*=mix(1.,pow(r,.45),soft*2.);gl_FragColor=vec4(texture2D(map,q).rgb*(lo+1.25*l),1.);
#include <colorspace_fragment>
}`}));g.add(m);g.userData.m=m;
 if(name==='Saturn'){const R=new T.RingGeometry(.5*1.236,.5*2.27,128,1),a=R.attributes.position,u=R.attributes.uv;for(let i=0;i<a.count;i++)u.setXY(i,(Math.hypot(a.getX(i),a.getY(i))/.5-1.236)/1.034,.5);const t=tex('assets/planets/rings.png',o);const r=new T.Mesh(R,new T.ShaderMaterial({side:T.DoubleSide,transparent:true,uniforms:{map:{value:t},sun:m.material.uniforms.sun,c:{value:new V3()},k:{value:1}},vertexShader:VS,fragmentShader:`varying vec3 n,p;varying vec2 q;uniform sampler2D map;uniform vec3 sun,c;uniform float k;void main(){vec4 t=texture2D(map,q);vec3 e=(p-c)/k;float a=dot(e,sun),h=length(e-sun*a);float s=a<0.?smoothstep(.47,.52,h):1.;gl_FragColor=vec4(t.rgb*(.12+1.15*s),t.a);
#include <colorspace_fragment>
}`}));r.rotation.x=-Math.PI/2;g.add(r);g.userData.ring=r;m.scale.y=.902}
 if(name==='Jupiter')m.scale.y=.935;return g}
// Webb seen from the Earth's centre, RA and Dec every 10 days from 2026-12-20 (JPL Horizons, target -170)
const JW=[81.423,11.306,83.052,12.58,85.47,14.827,90.313,17.917,98.311,21.315,109.789,24.615,126.793,26.352,149.026,24.435,172.795,17.536,194.587,6.591,212.681,-4.681,226.346,-13.826,236.713,-20.873,244.838,-26.157,250.123,-30.005,253.553,-32.715,255.829,-34.439,256.593,-35.12,257.663,-34.768,259.518,-33.578,262.23,-31.57,267.392,-28.838,274.624,-25.304,284.091,-20.736,297.135,-14.569,313.354,-6.483,332.653,2.759,354.886,11.554,16.994,17.306,35.588,19.088,50.252,18.484,61.002,16.632,67.853,14.355,72.472,12.401,75.201,10.893,76.235,10.294,77.305,10.792,78.54,12.252],JW0=Date.UTC(2026,11,20);
export function webb(ms){const x=(ms-JW0)/864e6,i=Math.floor(x),n=JW.length/2;if(i<0||i>=n-1)return null;const f=x-i,a=eq(JW[2*i],JW[2*i+1]),b=eq(JW[2*i+2],JW[2*i+3]);return norm(add(mul(a,1-f),b,f))}
// live orbital elements, kept for three hours in the browser as CelesTrak asks
const rec={};let asked=0;
export async function orbits(done){if(asked)return;asked=1;let any=false;for(const [k,id] of [['iss',25544],['hubble',20580]]){const key='tle'+id;let c=null;try{c=JSON.parse(localStorage[key]||'null')}catch{}
  if(!c||Date.now()-c.t>108e5)try{const r=await fetch(`https://celestrak.org/NORAD/elements/gp.php?CATNR=${id}&FORMAT=tle`),s=r.ok?(await r.text()).trim().split(/\r?\n/):[];const i=s.findIndex(x=>x.startsWith('1 '));if(i>=0&&s[i+1]?.startsWith('2 ')){c={t:Date.now(),a:s[i].trim(),b:s[i+1].trim()};try{localStorage[key]=JSON.stringify(c)}catch{}}}catch{}
  if(c&&Date.now()-c.t<12096e5)try{rec[k]=twoline2satrec(c.a,c.b);any=true}catch{}}
 if(any)done?.()}
export const setTle=(k,a,b)=>rec[k]=twoline2satrec(a,b);
// direction from the observer, height and speed; null without fresh elements
export function sat(k,ms,z){const r=rec[k];if(!r||Math.abs(ms/864e5+2440587.5-r.jdsatepoch-(r.jdsatepochF||0))>21)return null;const s=propagate(r,new Date(ms));if(!s?.position||!s.velocity)return null;const p=[s.position.x,s.position.y,s.position.z],d=sub(p,mul(z,RE)),l=len(d);return {v:mul(d,1/l),dist:l,h:len(p)-RE,speed:Math.hypot(s.velocity.x,s.velocity.y,s.velocity.z),up:dot(d,z)/l}}
// a test flight that is not on any list: random passes overhead, seconds after the sky opens
const pass={t0:0};export function secret(now,F){if(!pass.t0){pass.t0=now+12+Math.random()*30;pass.a=Math.random()*TAU;pass.h=.35+Math.random()*.8;pass.d=150}
 const u=(now-pass.t0)/pass.d;if(u>1){pass.t0=now+25+Math.random()*80;pass.a=Math.random()*TAU;return null}if(u<0)return null;const x=add(mul(F.n,Math.cos(pass.a)),F.e,Math.sin(pass.a)),y=cross(F.z,x),w=add(mul(y,Math.cos(pass.h)),F.z,Math.sin(pass.h)),th=.04+u*(Math.PI-.08);return norm(add(mul(x,-Math.cos(th)),w,Math.sin(th)))}
export const secretNow=now=>{pass.t0=now-30;pass.a??=1;pass.h??=.8;pass.d??=150};
function orion(){ // capsule from NASA; service module, panels and lander test article are simple shapes of my own
 const g=new T.Group(),A=new T.Group(),B=new T.Group(),w=metal(0xe9ebee,.55,.1),d=metal(0x2b3038,.6,.3),gold=metal(0xc79a4b,.4,.6),blue=metal(0x1b2f63,.35,.4),gr=metal(0x9aa2ab,.45,.5);const cy=(p,r1,r2,h,m,y,n=40)=>{const o=new T.Mesh(new T.CylinderGeometry(r1,r2,h,n),m);o.position.y=y;p.add(o);return o};
 const c=model('orion',1);c.position.y=1.0;A.add(c);cy(A,.72,.86,.5,gr,3.55);cy(A,2.45,2.05,.5,w,.02);cy(A,2.05,2.05,2.6,w,-1.5);cy(A,2.07,2.07,.25,d,-1.0);cy(A,.5,.85,1.5,d,-3.5);for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4,q=new T.Group();q.rotation.y=a;const b=new T.Mesh(new T.BoxGeometry(1.4,.07,.07),gr);b.position.set(2.6,-2.0,0);q.add(b);for(let k=0;k<3;k++){const s=new T.Mesh(new T.BoxGeometry(1.92,.04,1.95),blue);s.position.set(4.2+k*2.0,-2.0,0);q.add(s);const e=new T.Mesh(new T.BoxGeometry(1.96,.03,1.99),gr);e.position.set(4.2+k*2.0,-2.03,0);q.add(e)}q.children.forEach(o=>{if(o.isMesh)o.rotation.x=.5});A.add(q)}
 cy(B,.86,.72,.5,gr,-.25);cy(B,1.55,.95,.9,w,-.95);cy(B,1.55,1.55,3.0,w,-2.9);cy(B,1.58,1.58,.2,gold,-1.7);cy(B,1.58,1.58,.2,gold,-4.2);cy(B,2.3,2.3,1.5,gr,-5.2,8);for(let i=0;i<4;i++){const a=i*Math.PI/2,t=new T.Mesh(new T.SphereGeometry(.78,24,16),gold);t.position.set(Math.cos(a)*2.1,-5.2,Math.sin(a)*2.1);B.add(t);const l=new T.Mesh(new T.CylinderGeometry(.08,.08,2.6,10),d);l.position.set(Math.cos(a+.785)*2.7,-6.4,Math.sin(a+.785)*2.7);l.rotation.set(Math.sin(a+.785)*.45,0,-Math.cos(a+.785)*-.45);B.add(l)}cy(B,.35,.7,1.1,d,-6.4);
 B.rotation.x=Math.PI;B.position.y=3.8;g.add(A,B);g.userData={A,ready:()=>c.userData.ready,size:26,anim(t){const u=t%26,s=u<14?1-ease(u/14):u<20?0:ease((u-20)/6);A.position.y=-10*s;A.rotation.y=.5*s},mid:0};return g}
const MODELS={iss:['iss',1],hubble:['hubble',1],jwst:['jwst',1],lro:['lro',1]};
export class SkyObjects{
 constructor(world){this.w=world;this.scene=new T.Scene();this.pl={};this.md={};this.k=0;this.id=null;this.q=new T.Quaternion();this.spin=[0,0];
  this.key=new T.DirectionalLight(0xfff4e6,3.4);this.fill=new T.HemisphereLight(0xbfd4ff,0x1a2233,.55);this.scene.add(this.key,this.key.target,this.fill);this.stage=new T.Group();this.scene.add(this.stage)}
 init(){if(this.on)return;this.on=1;this.scene.environment=this.w.near.environment;this.scene.environmentIntensity=.45;const o=this;o.wake=()=>this.w.wake?.(400);for(const n in PL){const t=n==='Moon'?this.w.moon.material.uniforms.a.value:tex('assets/planets/'+n.toLowerCase()+'.webp',o),g=planet(n,t,o);g.visible=false;this.pl[n]=g;this.scene.add(g)}}
 // orientation of a body in equatorial axes; three.js spheres have longitude 0 at +x... the map centre
 turn(n,ms,v){const p=PL[n],pole=eq(p[1],p[2]),d=ms/864e5-10957.5;if(n==='Moon'){const x=norm(sub(mul(v,-1),mul(pole,-dot(v,pole))));return basisQ(x,pole,cross(x,pole))}const node=norm(cross([0,0,1],pole)),W=(p[3]+p[4]*d)*RAD,x=add(mul(node,Math.cos(W)),cross(pole,node),Math.sin(W));return basisQ(x,pole,cross(x,pole))}
 // planets as small globes in the sky
 frame(ms,B,F,cam,vis){this.init();const fov=cam.fov,sunB=B[0];for(const b of B){const g=this.pl[b.name];if(!g)continue;const on=vis(b.v)&&this.id!==b.name&&!!g.userData.m.material.uniforms.map.value?.image;g.visible=on;if(!on)continue;const p=PL[b.name],au=b.name==='Moon'?b.dist/149597870.7:b.dist,real=2*Math.atan(p[0]/(au*149597870.7))/RAD,a=Math.max(real,p[5]*Math.pow(fov/60,b.name==='Moon'?.75:.55)),D=40,s=2*D*Math.tan(a*RAD/2);b.deg=a;g.position.set(...mul(b.v,D));g.scale.setScalar(s);g.quaternion.copy(this.turn(b.name,ms,b.v));const u=g.userData.m.material.uniforms;u.sun.value.set(...norm(sub(mul(sunB.v,sunB.dist),mul(b.v,au))));u.lo.value=.02;if(g.userData.ring){const r=g.userData.ring.material.uniforms;r.c.value.copy(g.position);r.k.value=s}}}
 hide(){for(const k in this.pl)this.pl[k].visible=false}
 open(id,v){this.init();this.id=id;this.from=v;this.k=0;this.dir=1;this.spin=[PL[id]?-Math.PI/2-.25:-.5,.28];this.vel=[.12,0];this.t=0;this.stage.clear();this.obj=null;
  if(PL[id]){const g=planet(id,this.pl[id].userData.m.material.uniforms.map.value,this);this.obj=g;g.userData.size=g.userData.ring?1.75:1.06}
  else if(id==='orion')this.obj=orion();else{const g=new T.Group();g.add(model(MODELS[id][0],1));g.userData={fit:1,ready:()=>g.children[0].userData.ready};this.obj=g}
  this.stage.add(this.obj)}
 close(){this.dir=-1}
 // the object held in front of the camera; it can be turned with a finger
 hold(dt,cam,shift,zoom,drag){if(!this.id)return 0;this.k=clamp(this.k+dt*this.dir/1.1);if(this.dir<0&&this.k<=0){this.id=null;this.stage.clear();return 0}
  this.t+=dt;if(!drag){this.spin[0]+=this.vel[0]*dt;this.spin[1]=clamp(this.spin[1]+this.vel[1]*dt,-1.5,1.5);const f=Math.exp(-dt*2.2);this.vel[1]*=f;this.vel[0]=this.vel[0]*f+.12*(1-f)}
  const u=this.obj.userData;if(u.fit&&u.ready()){const c=this.obj.children[0];c.position.set(0,0,0);this.obj.scale.setScalar(1);this.obj.updateMatrixWorld(true);const P=this.obj.parent;P.remove(this.obj);this.obj.updateMatrixWorld(true);const b=new T.Box3().setFromObject(c),m=b.getCenter(new V3()),s=b.getSize(new V3());c.position.copy(m).multiplyScalar(-1);u.size=s.length()*.86;u.fit=0;P.add(this.obj)}
  u.anim?.(this.t);const e=ease(this.k),D=20,min=Math.min(1,cam.aspect*1.05),full=2*D*Math.tan(cam.fov*RAD/2)*min*.62*zoom,s=full/(u.size||1)*(u.fit&&!u.ready()?0:1);
  const at=new V3(0,0,-1).applyQuaternion(cam.quaternion),fr=this.from?new V3(...this.from):at;const p=fr.clone().lerp(at,e).normalize().multiplyScalar(D);const R=new V3(1,0,0).applyQuaternion(cam.quaternion),U=new V3(0,1,0).applyQuaternion(cam.quaternion);
  this.stage.position.copy(p);this.stage.scale.setScalar(s*(.02+.98*e));this.stage.quaternion.copy(cam.quaternion).multiply(new T.Quaternion().setFromEuler(new T.Euler(this.spin[1],this.spin[0],0,'XYZ')));
  const L=at.clone().multiplyScalar(-.62).addScaledVector(R,-.75).addScaledVector(U,.5).normalize();this.key.position.copy(p).addScaledVector(L,50);this.key.target.position.copy(p);this.key.target.updateMatrixWorld();
  if(u.m){const q=u.m.material.uniforms;q.sun.value.copy(L);q.lo.value=.045;if(u.ring){const r=u.ring.material.uniforms;r.c.value.copy(p);r.k.value=this.stage.scale.x}}return e}
}

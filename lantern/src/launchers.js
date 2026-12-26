// Launch vehicles in metres, +Y up, origin at the engine exit plane.
// Overall sizes: Falcon Heavy 70 m with the 13.1 m fairing (SpaceX), here with the extended fairing, 18.7 m long;
// New Glenn 98 m, first stage 57.5 m, fairing 7 x 21.9 m (Blue Origin);
// Ariane 62 56 m, main stage 32 m x 5.4 m, boosters 22 m x 3.4 m, 14 m fairing (ESA, ArianeGroup).
import * as T from 'three';
import {metal,bake} from './models.js';
const W=0xf4f5f6,K=0x14171c,AL=0xaeb6bf;
const mat={white:metal(W,.42,.02),black:metal(K,.62,.15),carbon:metal(0x22262d,.5,.25),al:metal(AL,.35,.85),ti:metal(0x77767a,.38,.85),bell:metal(0x3a3a40,.42,.8,{side:T.DoubleSide}),copper:metal(0x8a6a55,.4,.85),blue:metal(0x0b50b8,.45,.05),navy:metal(0x123a78,.5,.05),grey:metal(0x9aa3ad,.6,.1),insul:metal(0xe9e4d8,.85,0),dirty:metal(0xd9d9d6,.6,.02),comet:metal(0xb48a4c,.62,.12),comet2:metal(0x8d6a3c,.7,.12),inner:metal(0x17181c,.8,.3,{side:T.BackSide}),soot:metal(0x6d6a66,.8,.05)};
// painted skin: faint weld lines, stringers and tone changes, so that the hull does not look like plastic; h in metres
const skins={};function skin(key,h,{c='#f3f4f5',ring=2.4,str=0,soot=0,frost=0,k=1}={}){return skins[key]??=(()=>{const w=1024,H=1024,q=document.createElement('canvas');q.width=w;q.height=H;const x=q.getContext('2d'),P=H/h;let sd=key.length*97+h*13|0;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;x.fillStyle=c;x.fillRect(0,0,w,H);
 for(let y=0;y<h;y+=ring){const Y=H-y*P,a=(R()-.5)*.05*k;x.fillStyle=a>0?`rgba(0,0,0,${a})`:`rgba(255,255,255,${-a*2})`;x.fillRect(0,Y-ring*P,w,ring*P);x.fillStyle='rgba(40,52,68,.26)';x.fillRect(0,Y-1,w,1.6);x.fillStyle='rgba(255,255,255,.6)';x.fillRect(0,Y+.8,w,1)}
 for(let i=0;i<str;i++){x.fillStyle='rgba(40,52,68,.13)';x.fillRect(i*w/str,0,1.3,H)}
 for(let i=0;i<260;i++){x.fillStyle=`rgba(60,70,84,${R()*.035*k})`;x.fillRect(R()*w,R()*H,1+R()*3,20+R()*150)}
 if(frost){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(222,236,248,.55)');g.addColorStop(frost,'rgba(222,236,248,.35)');g.addColorStop(Math.min(1,frost+.03),'rgba(222,236,248,0)');x.fillStyle=g;x.fillRect(0,0,w,H)}
 if(soot){const g=x.createLinearGradient(0,H,0,H*(1-soot));g.addColorStop(0,'rgba(58,54,50,.55)');g.addColorStop(1,'rgba(58,54,50,0)');x.fillStyle=g;x.fillRect(0,0,w,H);for(let i=0;i<90;i++){x.fillStyle=`rgba(58,54,50,${R()*.10})`;const l=H*soot*(.4+R());x.fillRect(R()*w,H-l,2+R()*9,l)}}
 const t=new T.CanvasTexture(q);t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping;t.anisotropy=8;return metal(0xffffff,.46,.03,{map:t})})()}
// lettering: open fonts shipped with the site (Jost, Archivo), drawn again when they arrive
const FJ='"Lantern Jost",Futura,"Century Gothic",Arial,sans-serif',FA='"Lantern Archivo","Helvetica Neue",Arial,sans-serif';
const fonts=typeof FontFace==='undefined'?Promise.resolve():Promise.all([['Lantern Jost','jost'],['Lantern Archivo','archivo']].map(([n,f])=>new FontFace(n,`url(assets/fonts/${f}.woff2)`).load().then(q=>document.fonts.add(q)).catch(()=>{})));
const SEG=64;
const G=(p,n)=>{const g=new T.Group();g.name=n||'';p?.add(g);return g};
const put=(p,geo,m,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);p.add(o);return o};
const tube=(p,r,y0,y1,m,r1=r,open=true)=>put(p,new T.CylinderGeometry(r1,r,y1-y0,SEG,1,open),m,0,(y0+y1)/2,0);
const lathe=(p,pts,m,a0=0,a1=Math.PI*2,n=SEG)=>put(p,new T.LatheGeometry(pts.map(q=>new T.Vector2(q[0],q[1])),a1-a0<6?n/2:n,a0,a1-a0),m);
const box=(p,a,b,c,m,x,y,z)=>put(p,new T.BoxGeometry(a,b,c),m,x,y,z);
const at=(p,a,r,y,f)=>{const g=G(p);g.rotation.y=-a;const q=G(g);q.position.set(r,y,0);f(q);return g};
// tangent ogive with a blunt tip, from radius r at y=0 to the tip at y=h
function ogive(r,h,tip=.12,n=26){const R=(r*r+h*h)/(2*r),o=[];for(let i=0;i<=n;i++){const y=h*Math.sin(Math.PI/2*i/n)*.985;let x=Math.sqrt(Math.max(0,R*R-y*y))-(R-r);o.push([Math.max(x,0),y])}const e=o.at(-1);o.push([e[0]*.72,h*.994],[e[0]*.35,h*.999],[0,h]);return o}
function decal(p,r,y,w,h,draw,ang=0,px=1024){
 const c=document.createElement('canvas'),s=px/Math.max(w,h);c.width=Math.max(8,w*s);c.height=Math.max(8,h*s);const x=c.getContext('2d');x.scale(c.width/w,c.height/h) ;x.save();draw(x,w,h);x.restore();
 const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;
 const a=w/r,m=new T.Mesh(new T.CylinderGeometry(r*1.003,r*1.003,h,32,1,true,ang-a/2,a),new T.MeshStandardMaterial({map:tx,transparent:true,roughness:.5,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));
 m.position.y=y;p.add(m);fonts.then(()=>{x.clearRect(0,0,w,h);x.save();draw(x,w,h);x.restore();tx.needsUpdate=true});return m
}
// text running up the vehicle; sp = letter spacing in ems
const write=(x,str,col,font,w,h,sp)=>{x.fillStyle=col;x.textAlign='center';x.textBaseline='alphabetic';x.font=font.replace('1px','100px');try{x.letterSpacing=sp*100+'px'}catch{}const m=x.measureText(str),W=m.width,A=m.actualBoundingBoxAscent||72,B=m.actualBoundingBoxDescent||0,k=Math.min(h/W*.98,w/(A+B)*.9);x.scale(k,k);x.fillText(str,sp*50,(A-B)/2)};
const vertical=(str,col,font='700 1px '+FA,sp=.02)=>(x,w,h)=>{x.translate(w/2,h/2);x.rotate(-Math.PI/2);write(x,str,col,font,w,h,sp)};
const flat=(str,col,font='700 1px '+FA,sp=.02)=>(x,w,h)=>{x.translate(w/2,h/2);write(x,str,col,font,h,w,sp)};
const usa=(x,w,h)=>{for(let i=0;i<13;i++){x.fillStyle=i%2?'#fff':'#b22234';x.fillRect(0,i*h/13,w,h/13+.01)}x.fillStyle='#3c3b6e';x.fillRect(0,0,w*.4,h*7/13);x.fillStyle='#fff';for(let a=0;a<6;a++)for(let b=0;b<5;b++){x.beginPath();x.arc(w*.4*(a+.5)/6,h*7/13*(b+.5)/5,h*.022,0,7);x.fill()}};
const eu=(x,w,h)=>{x.fillStyle='#039';x.fillRect(0,0,w,h);x.fillStyle='#fc0';for(let i=0;i<12;i++){x.beginPath();x.arc(w/2+h*.33*Math.sin(i*Math.PI/6),h/2-h*.33*Math.cos(i*Math.PI/6),h*.05,0,7);x.fill()}};
// plume: three nested additive shells, length driven by throttle and ambient pressure
const plumeMat=(c,o)=>new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,uniforms:{c:{value:new T.Color(c)},o:{value:o},k:{value:1},tm:{value:0}},
 vertexShader:'varying float y;varying vec3 n,e;void main(){y=uv.y;vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);e=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
 fragmentShader:'varying float y;varying vec3 n,e;uniform vec3 c;uniform float o,k,tm;void main(){float f=abs(dot(n,e));float a=pow(y,1.7)*pow(f,1.6);float d=1.+.22*sin(y*46.+tm*31.)*smoothstep(.45,1.,y);gl_FragColor=vec4(c*a*d*o*k,1.);}'});
export function plume(p,r,len,kind){
 const g=G(p,'plume'),c={ker:['#ff6a26','#ffb257','#fff1cf'],met:['#4a62ff','#7f9bff','#eaf0ff'],hyd:['#4d7dff','#a9c8ff','#ffffff'],sol:['#ff8b3a','#ffd08a','#fffaf0'],hyp:['#ff9a62','#ffd2a8','#fff']}[kind];
 g.userData.m=[];[[1.25,1,.55],[.95,.66,.9],[.62,.34,1.5]].forEach(([w,l,o],i)=>{const m=plumeMat(c[i],o);const geo=new T.CylinderGeometry(r*.92*w**.3,r*w*1.7,len*l,20,1,true);geo.translate(0,-len*l/2,0);const q=new T.Mesh(geo,m);g.add(q);g.userData.m.push(m)});
 g.visible=false;g.userData.set=(k,t,vac=0)=>{g.visible=k>.004;if(!g.visible)return;g.scale.set(1+vac*1.5,k*(1-.35*vac),1+vac*1.5);g.userData.m.forEach(m=>{m.uniforms.k.value=k*(1-.45*vac);m.uniforms.tm.value=t})};return g
}
// nozzle: bell with stiffening rings and dark inside, chamber, gimbal ring, two feed lines
function bell(p,x,y,z,re,h,m=mat.bell,rt=.3){const g=G(p);g.position.set(x,y,z);const N=re<.6?28:48,F=re<.6?10:20,R=s=>re*(rt+(1-rt)*Math.sqrt(1-s)*(1-.12*s)),o=[];for(let i=0;i<=F;i++){const s=i/F;o.push([R(s),h*s])}lathe(g,o,m,0,Math.PI*2,N);lathe(g,o.map(([a,b])=>[a*.975,b]),mat.inner,0,Math.PI*2,N);
 for(const s of [0,.10,.22,.36,.52])put(g,new T.TorusGeometry(R(s)*1.004,re*(s?.014:.03),re<.6?4:6,N),s?mat.al:mat.copper,0,h*s,0).rotation.x=Math.PI/2;
 lathe(g,[[re*rt,h],[re*rt*.72,h*1.06],[re*rt*1.25,h*1.16],[re*rt*1.25,h*1.36],[re*rt*.8,h*1.42]],mat.al,0,Math.PI*2,16);
 for(const d of [-1,1]){const c=put(g,new T.TorusGeometry(re*.42,re*.075,re<.6?5:8,re<.6?8:16,Math.PI*.9),mat.al,d*re*.28,h*1.12,0);c.rotation.set(0,Math.PI/2*(d>0?1:-1)*.2,Math.PI/2*d)}return g}
const ring=(p,r,y,h,m)=>tube(p,r*1.004,y,y+h,m);
function halves(p,build){return [0,1].map(i=>{const g=G(p,'half'+i);build(g,i?Math.PI:0,i?Math.PI*2:Math.PI,i);return g})}

const strut=(p,x0,y0,z0,x1,y1,z1,r=.09,m=mat.al)=>{const a=new T.Vector3(x0,y0,z0),b=new T.Vector3(x1,y1,z1),o=put(p,new T.CylinderGeometry(r,r,a.distanceTo(b),10),m);o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize());return o};
function falconHeavy(){
 const v=G(),r=1.83,core=G(v,'core'),up=G(v,'upper'),jets={core:[],side:[[],[]],upper:[]},side=[],blue='#16407f';
 const first=(g,top,isSide,dir)=>{
  // engine section: heat shield, nine engines, one in the middle
  lathe(g,[[r*.93,1.05],[r*1.015,1.25],[r*1.015,2.95],[r,3.0]],mat.black);put(g,new T.CircleGeometry(r*.95,48),mat.carbon,0,1.12,0).rotation.x=Math.PI/2;put(g,new T.TorusGeometry(.62,.035,6,40),mat.al,0,1.1,0).rotation.x=Math.PI/2;
  for(let i=0;i<9;i++){const a=i*Math.PI/4,d=i===8?0:1.24,X=Math.cos(a)*d,Z=Math.sin(a)*d;bell(g,X,0,Z,.46,1.05);put(g,new T.TorusGeometry(.40,.05,6,28),mat.black,X,1.06,Z).rotation.x=Math.PI/2;const q=plume(g,.44,17,'ker');q.position.set(X,.05,Z);(isSide?jets.side[dir]:jets.core).push(q)}
  tube(g,r,3,41.2,skin('fh'+(isSide?'s':'c'),38.2,{ring:1.9,str:0,soot:.10,frost:.60}));for(const y of [3.02,17.05,17.4,40.95])ring(g,r,y,.06,mat.grey);
  // folded landing legs: carbon panels with the piston between them and the hull
  for(let i=0;i<4;i++)at(g,Math.PI/4+i*Math.PI/2,r,2.05,q=>{const S=(k,y0)=>{const s=new T.Shape();s.moveTo(-.98*k,y0);s.lineTo(.98*k,y0);s.bezierCurveTo(1.0*k,3.6,.62*k,6.4,.30*k,9.3);s.quadraticCurveTo(0,9.85,-.30*k,9.3);s.bezierCurveTo(-.62*k,6.4,-1.0*k,3.6,-.98*k,y0);return s},e=new T.ExtrudeGeometry(S(1,0),{depth:.17,bevelEnabled:true,bevelSize:.05,bevelThickness:.07,bevelSegments:3,curveSegments:14});e.rotateY(Math.PI/2);put(q,e,mat.carbon,.03,0,0);const f=new T.ExtrudeGeometry(S(.62,.5),{depth:.05,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:1,curveSegments:12});f.rotateY(Math.PI/2);put(q,f,mat.black,.26,0,0);put(q,new T.CylinderGeometry(.07,.07,1.5,10),mat.al,.16,10.2,0);box(q,.22,.22,.5,mat.al,.1,-.02,0)});
  // cable tunnels
  for(const a of [Math.PI/2+.32,-Math.PI/2+.32])at(g,a,r,0,q=>{box(q,.13,37.6,.26,mat.dirty,.05,22.2,0);for(let y=5;y<41;y+=3)box(q,.16,.10,.34,mat.grey,.05,y,0)});
  // titanium grid fins, folded down, on their actuators; nitrogen thruster pods
  for(let i=0;i<4;i++)at(g,Math.PI/4+i*Math.PI/2,r,top-(isSide?.55:4.7),q=>{const f=G(q);f.position.x=.24;for(let a=-5;a<=5;a++)box(f,.13,2.0-Math.abs(a)*.03,.022,mat.ti,0,-1.12,a*.128);for(let a=0;a<=13;a++)box(f,.13,.022,1.30,mat.ti,0,-.12-a*.153,0);for(const z of [-.66,.66])box(f,.17,2.04,.05,mat.ti,0,-1.12,z);box(f,.17,.05,1.36,mat.ti,0,-2.14,0);box(f,.3,.30,.42,mat.black,-.06,.06,0);const c=put(f,new T.CylinderGeometry(.16,.16,.8,16),mat.al,-.06,.06,0);c.rotation.x=Math.PI/2});
  for(const a of [0,Math.PI])at(g,a+.55,r,top-(isSide?.9:5.2),q=>{box(q,.22,.9,.42,mat.white,.08,0,0);for(const y of [-.25,.05,.3])put(q,new T.CylinderGeometry(.05,.07,.1,10),mat.bell,.22,y,0).rotation.z=Math.PI/2});
 };
 first(core,47.0,false);tube(core,r,41.2,47.6,mat.carbon);for(const y of [41.2,44.4,47.5])ring(core,r,y,.07,mat.al);
 decal(core,r,27.6,1.5,15,vertical('FALCON HEAVY',blue,'800 1px '+FA,.03),0,2048);
 decal(core,r,37.6,1.5,.8,usa,0);
 for(const s of [0,1]){
  const g=G(v,'side'+s),d=s?-1:1;g.position.x=(s?1:-1)*(2*r+.62);first(g,42.6,true,s);
  tube(g,r,41.2,42.6,mat.white);ring(g,r,42.52,.08,mat.grey);const n=ogive(r,5.4).map(q=>[q[0],q[1]+42.6]);lathe(g,n,mat.white);
  // attachment struts at the base and under the nose
  for(const z of [-.55,.55]){strut(g,d*(r-.05),3.35,z,d*(r+.70),3.35,z*.6,.13);strut(g,d*(r-.12),40.6,z,d*(r+.70),41.9,z*.5,.09);strut(g,d*(r-.12),42.4,z,d*(r+.70),41.9,z*.5,.09)}box(g,.5,.34,.5,mat.al,d*(r+.12),3.35,0);
  decal(g,r,27.6,1.5,15,vertical('FALCON HEAVY',blue,'800 1px '+FA,.03),0,2048);side.push(g)
 }
 const a=bell(up,0,42.9,0,1.62,2.85,mat.bell,.17);a.name='mvac';const pj=plume(up,1.5,15,'ker');pj.position.y=42.9;jets.upper.push(pj);
 lathe(up,[[.2,46.9],[1.2,47.0],[r*.98,47.6]],mat.al);tube(up,r,47.6,56.4,skin('fhu',8.8,{ring:1.75,frost:.55}));for(const y of [47.62,53.1,56.2])ring(up,r,y,.05,mat.grey);
 at(up,Math.PI/2+.32,r,0,q=>box(q,.12,8.3,.24,mat.dirty,.05,52,0));
 decal(up,r,52.2,2.6,1.35,usa,0);
 const yF=56.5,R=2.6,H=18.7,cyl=11.9;lathe(up,[[r*.8,56.4],[r*.8,57.1],[.94,57.6],[.8,57.65]],mat.carbon);
 const shells=halves(v,(g,a0,a1)=>{lathe(g,[[r,yF],[R*.985,yF+1.75],[R,yF+2.05]],mat.white,a0,a1);lathe(g,[[R,yF+2.05],[R,yF+cyl]],skin('fhf',cyl-2,{ring:3.3,k:.6}),a0,a1);lathe(g,ogive(R,H-cyl,.12,40).map(q=>[q[0],q[1]+yF+cyl]),mat.white,a0,a1);for(const e of [a0,a1])box(g,.05,cyl-2.2,.07,mat.grey,Math.sin(e)*R,yF+2.1+(cyl-2.2)/2,Math.cos(e)*R);for(let i=1;i<7;i++){const q=a0+i*(a1-a0)/7;put(g,new T.CylinderGeometry(.16,.16,.04,16),mat.grey,Math.sin(q)*R,yF+3,Math.cos(q)*R).rotation.set(Math.PI/2,0,-q,'YXZ')}});
 shells[0].userData.n=[1,0,0];shells[1].userData.n=[-1,0,0];
 decal(shells[0],R,yF+8.4,3.4,1.0,flat('LANTERN',blue,'600 1px '+FJ,.14),Math.PI/2);
 return {v,core,up,side,shells,jets,H:yF+H,base:57.7,R:2.3,tint:'ker',first:45,name:'fh',join:47.6,sideAxis:[1,0,0],ignite:'ker'}
}
// New Glenn: the gold-brown parts carry the reusable thermal protection of the maker (fins, forward module, strakes, tank tunnel, aft section and legs)
function newGlenn(){
 const v=G(),r=3.5,core=G(v,'core'),up=G(v,'upper'),jets={core:[],side:[],upper:[]},blue='#0a46b4';
 // aft module, slightly wider than the tanks, with six leg covers
 lathe(core,[[r*.93,1.75],[r*1.035,2.1],[r*1.035,8.5],[r,9.4]],mat.comet);put(core,new T.CircleGeometry(r*.96,60),mat.carbon,0,1.85,0).rotation.x=Math.PI/2;ring(core,r*1.03,2.15,.10,mat.comet2);ring(core,r*1.03,8.35,.08,mat.comet2);
 for(let i=0;i<7;i++){const a=i*Math.PI/3+Math.PI/6,d=i===6?0:2.28,X=Math.cos(a)*d,Z=Math.sin(a)*d;bell(core,X,0,Z,.92,1.95);put(core,new T.TorusGeometry(.78,.10,8,32),mat.black,X,1.82,Z).rotation.x=Math.PI/2;const q=plume(core,.9,30,'met');q.position.set(X,.05,Z);jets.core.push(q)}
 for(let i=0;i<6;i++)at(core,i*Math.PI/3,r*1.03,2.0,q=>{const S=k=>{const s=new T.Shape();s.moveTo(-.98*k,.1);s.lineTo(.98*k,.1);s.lineTo(.92*k,5.4);s.bezierCurveTo(.86*k,6.7,.42*k,7.4,0,7.5);s.bezierCurveTo(-.42*k,7.4,-.86*k,6.7,-.92*k,5.4);s.lineTo(-.98*k,.1);return s};for(const [k,d,m,x] of [[1,.20,mat.comet2,.02],[.72,.10,mat.comet,.30]]){const e=new T.ExtrudeGeometry(S(k),{depth:d,bevelEnabled:true,bevelSize:.07,bevelThickness:.09,bevelSegments:3,curveSegments:12});e.rotateY(Math.PI/2);put(q,e,m,x,k<1?.55:0,0)}box(q,.3,.3,1.1,mat.black,.1,.12,0)});
 tube(core,r,9.4,49.4,skin('ng',40,{ring:2.9,str:0,k:.8}));for(const y of [9.4,22.2,24.6,49.3])ring(core,r,y,.09,mat.grey);
 // two strakes near the base
 for(const s of [0,Math.PI])at(core,s+Math.PI/6,r,8.6,q=>{const h=new T.Shape();h.moveTo(0,0);h.lineTo(1.75,.2);h.lineTo(1.85,1.1);h.lineTo(1.25,8.6);h.lineTo(0,14.8);const e=new T.ExtrudeGeometry(h,{depth:.22,bevelEnabled:true,bevelSize:.07,bevelThickness:.13,bevelSegments:3});e.translate(0,0,-.11);put(q,e,mat.comet)});
 // forward module with four movable fins
 lathe(core,[[r,49.4],[r*1.015,49.8],[r*1.015,57.1],[r,57.5]],mat.comet);for(const y of [49.8,53.3,57.0])ring(core,r*1.012,y,.07,mat.comet2);
 for(let i=0;i<4;i++)at(core,Math.PI/4+i*Math.PI/2,r*1.01,50.6,q=>{put(q,new T.CylinderGeometry(.62,.72,.34,28),mat.comet2,.16,2.35,0).rotation.z=-Math.PI/2;put(q,new T.CylinderGeometry(.26,.26,.6,20),mat.al,.42,2.35,0).rotation.z=Math.PI/2;const h=new T.Shape();h.moveTo(.50,.35);h.lineTo(2.55,.95);h.quadraticCurveTo(2.95,1.1,2.95,1.6);h.lineTo(2.95,2.75);h.quadraticCurveTo(2.95,3.2,2.6,3.4);h.lineTo(.50,4.6);const e=new T.ExtrudeGeometry(h,{depth:.12,bevelEnabled:true,bevelSize:.09,bevelThickness:.13,bevelSegments:4});e.translate(0,0,-.06);put(q,e,mat.comet)});
 at(core,3.45,r,0,q=>{box(q,.24,39.6,.62,mat.comet,.08,29.5,0);for(let y=11;y<49;y+=3.8)box(q,.28,.12,.74,mat.comet2,.08,y,0)});
 for(const a of [-.62,Math.PI-.62])decal(core,r,35.8,2.7,24,vertical('BLUE ORIGIN',blue,'600 1px '+FJ,.10),a,2048);
 decal(core,r,20.2,3.1,1.65,usa,-.62);
 for(const x of [-1.25,1.25]){bell(up,x,53.2,0,1.05,2.6,mat.bell,.2);const q=plume(up,1,17,'hyd');q.position.set(x,53.2,0);jets.upper.push(q)}
 lathe(up,[[.3,56.8],[2.6,57.0],[r*.985,57.5]],mat.al);tube(up,r,57.5,75.9,skin('ngu',18.4,{ring:2.6,k:.8,frost:.7}));for(const y of [57.52,66.4,75.7])ring(up,r,y,.09,mat.grey);
 at(up,3.45,r,0,q=>box(q,.18,17.6,.44,mat.dirty,.07,66.7,0));
 for(const a of [-.62,Math.PI-.62])decal(up,r,66.8,2.6,15,vertical('NEW GLENN',blue,'600 1px '+FJ,.10),a,1536);
 lathe(up,[[r*.8,75.9],[r*.7,76.5],[2.3,77],[2.2,77.05]],mat.carbon);
 const yF=76.1,H=21.9,cyl=10.6;
 const shells=halves(v,(g,a0,a1)=>{lathe(g,[[r,yF],[r,yF+cyl]],skin('ngf',cyl,{ring:3.5,k:.5}),a0,a1);lathe(g,ogive(r,H-cyl,.12,44).map(q=>[q[0],q[1]+yF+cyl]),mat.white,a0,a1);for(const e of [a0,a1])box(g,.06,cyl-.4,.10,mat.grey,Math.sin(e)*r,yF+cyl/2,Math.cos(e)*r);for(let i=1;i<9;i++){const q=a0+i*(a1-a0)/9;put(g,new T.CylinderGeometry(.2,.2,.04,18),mat.grey,Math.sin(q)*r,yF+1.1,Math.cos(q)*r).rotation.set(Math.PI/2,0,-q,'YXZ')}});
 shells[0].userData.n=[1,0,0];shells[1].userData.n=[-1,0,0];
 decal(shells[0],r,yF+5.9,5.0,1.4,flat('LANTERN',blue,'600 1px '+FJ,.14),Math.PI/2);
 return {v,core,up,side:[],shells,jets,H:yF+H,base:77.1,R:3.1,first:55,name:'ng',join:57.5}
}
function ariane62(){
 const v=G(),r=2.7,core=G(v,'core'),up=G(v,'upper'),jets={core:[],side:[[],[]],upper:[]},side=[],navy='#10356f';
 // Vulcain, thermal shield and thrust frame
 bell(core,0,0,0,1.05,2.95,mat.bell,.16);const q0=plume(core,1,26,'hyd');jets.core.push(q0);
 lathe(core,[[.9,3.5],[1.7,3.35],[r*.96,3.9],[r,4.7]],mat.black);tube(core,r,4.7,7.3,mat.white);tube(core,r,7.3,29.4,skin('a6c',22.1,{c:'#ebe7dd',ring:1.85,str:0,k:1.5}));for(const y of [4.7,7.2,21.8,24.6])ring(core,r,y,.09,mat.grey);
 for(let i=0;i<24;i++)at(core,i*Math.PI/12,r,6,q=>box(q,.05,2.4,.06,mat.dirty,.02,0,0));
 tube(core,r*1.002,29.4,33.3,mat.white);ring(core,r,33.2,.1,mat.al);for(let i=0;i<24;i++)at(core,i*Math.PI/12,r,31.3,q=>box(q,.05,3.6,.06,mat.dirty,.02,0,0));
 // oxygen feed line and cable tunnel along the hydrogen tank
 at(core,Math.PI/2+.62,r,0,q=>{put(q,new T.CylinderGeometry(.21,.21,18.4,18),mat.dirty,.24,14.6,0);for(let y=6.4;y<24;y+=2.4)box(q,.3,.12,.5,mat.grey,.10,y,0);put(q,new T.SphereGeometry(.21,16,12),mat.dirty,.24,23.8,0);put(q,new T.SphereGeometry(.21,16,12),mat.dirty,.24,5.4,0)});
 at(core,-Math.PI/2+.62,r,0,q=>box(q,.2,25,.42,mat.white,.07,18,0));
 decal(core,r,17.2,1.9,12.5,vertical('ariane 6',navy,'600 1px '+FJ,.02),0,1536);
 for(const s of [0,1]){
  const g=G(v,'side'+s),R=1.7,d=s?-1:1;g.position.x=(s?1:-1)*(r+R+.24);side.push(g);
  bell(g,0,-.3,0,1.02,2.4,mat.bell,.28);const q=plume(g,1.05,40,'sol');q.position.y=-.3;jets.side[s].push(q);
  // 13.5 m motor case between the skirts
  lathe(g,[[1.15,2.0],[R*.98,2.45],[R,2.7],[R,4.1]],mat.white);tube(g,R,4.1,16.9,skin('a6b',12.8,{ring:4.2,k:.6}));tube(g,R*1.004,16.9,18.2,mat.white);for(const y of [2.7,4.05,16.9,18.1])ring(g,R,y,.08,mat.grey);
  at(g,Math.PI/2+.5,R,0,q=>box(q,.12,14.6,.26,mat.dirty,.04,10.6,0));at(g,-Math.PI/2+.5,R,0,q=>box(q,.12,14.6,.26,mat.dirty,.04,10.6,0));
  // slanted nose leaning on the core
  const n=ogive(R,3.6,.1,34),m=lathe(g,n,mat.white,0,Math.PI*2);m.position.y=18.2;m.geometry=m.geometry.clone();const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setX(i,p.getX(i)+d*Math.pow(p.getY(i)/3.6,1.6)*1.0);m.geometry.computeVertexNormals();
  // forward thrust fitting and rear struts
  box(g,.55,.5,.9,mat.al,d*(R+.08),17.6,0);for(const z of [-.3,.3])strut(g,d*(R-.1),16.6,z,d*(R+.30),17.6,z,.09);for(const z of [-.62,.62])strut(g,d*(R-.15),4.6,z,d*(R+.32),4.6,z*.7,.10);strut(g,d*(R-.15),4.6,-.62,d*(R+.32),4.6,.42,.07);
  decal(g,R,11.2,1.25,8.6,vertical('ariane 6',navy,'600 1px '+FJ,.02),0,1024)
 }
 bell(up,0,30.4,0,.9,2.3,mat.bell,.16);const qu=plume(up,.85,13,'hyd');qu.position.y=30.4;jets.upper.push(qu);
 lathe(up,[[.3,33],[2,33.1],[r*.98,33.4]],mat.al);tube(up,r,33.3,42,skin('a6u',8.7,{ring:2.9,k:.7}));for(const y of [33.32,38.7,41.85])ring(up,r,y,.08,mat.grey);
 decal(up,r,36.3,2.1,1.4,eu,0);decal(up,r,39.9,3.4,.8,flat('ESA · CNES · ARIANEGROUP',navy,'600 1px '+FJ,.06),0);
 lathe(up,[[r*.8,42],[r*.6,42.6],[1.2,43]],mat.carbon);
 const yF=42.1,H=13.9,cyl=5.6;
 const shells=halves(v,(g,a0,a1)=>{lathe(g,[[r,yF],[r,yF+cyl]],skin('a6f',cyl,{ring:2.8,k:.5}),a0,a1);lathe(g,ogive(r,H-cyl,.12,40).map(q=>[q[0],q[1]+yF+cyl]),mat.white,a0,a1);for(const e of [a0,a1])box(g,.05,cyl-.3,.09,mat.grey,Math.sin(e)*r,yF+cyl/2,Math.cos(e)*r);for(let i=1;i<7;i++){const q=a0+i*(a1-a0)/7;put(g,new T.CylinderGeometry(.16,.16,.04,16),mat.grey,Math.sin(q)*r,yF+.9,Math.cos(q)*r).rotation.set(Math.PI/2,0,-q,'YXZ')}});
 shells[0].userData.n=[1,0,0];shells[1].userData.n=[-1,0,0];
 decal(shells[0],r,yF+3.2,3.8,1.0,flat('LUX · UMBRA',navy,'600 1px '+FJ,.12),Math.PI/2);
 return {v,core,up,side,shells,jets,H:yF+H,base:43,R:2.3,first:32,name:'a62',join:33.3}
}
export const specs={
 a62:{name:'Ariane 62',site:'ELA-4 · Kourou',lat:5.24,lon:-52.78,H:56,s1:'Vulcain 2.1 + 2 P120C',s2:'Vinci',ev:{side:.36,shell:.47,stage:.63},url:'https://www.esa.int/Enabling_Support/Space_Transportation/Launch_vehicles/Ariane_6_overview',build:ariane62},
 ng:{name:'New Glenn',site:'LC-36 · Cape Canaveral',lat:28.47,lon:-80.54,H:98,s1:'7 × BE-4',s2:'2 × BE-3U',ev:{stage:.44,shell:.60},url:'https://www.blueorigin.com/new-glenn',build:newGlenn},
 fh:{name:'Falcon Heavy',site:'LC-39A · Kennedy',lat:28.61,lon:-80.60,H:75,s1:'27 × Merlin 1D',s2:'Merlin 1D Vacuum',ev:{side:.36,stage:.50,shell:.62},url:'https://www.spacex.com/vehicles/falcon-heavy/',build:falconHeavy}
};
const made={};export const launcher=k=>made[k]??=(()=>{const L=specs[k].build();for(const g of [L.core,L.up,...L.side,...L.shells])bake(g);return L})();

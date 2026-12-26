// Ground scenes in metres: launch pads on Earth and the Mons Mouton site. Local axes: x east, y up, z south.
import * as T from 'three';
import {dem,ready,slopeMap,half} from './terrain.js';
import {Line2} from 'three/addons/lines/Line2.js';
import {LineGeometry} from 'three/addons/lines/LineGeometry.js';
import {LineMaterial} from 'three/addons/lines/LineMaterial.js';
import {metal,model,bake} from './models.js';
import {clamp,ease,part,mix} from './math.js';
import {lightD} from './text.js';
const G=(p,n)=>{const g=new T.Group();g.name=n||'';p?.add(g);return g};
const box=(p,a,b,c,m,x=0,y=0,z=0)=>{const o=new T.Mesh(new T.BoxGeometry(a,b,c),m);o.position.set(x,y,z);p.add(o);return o};
const cyl=(p,r,h,m,x=0,y=0,z=0,r1=r,n=24)=>{const o=new T.Mesh(new T.CylinderGeometry(r1,r,h,n),m);o.position.set(x,y,z);p.add(o);return o};
const M={steel:metal(0x8d98a3,.5,.7),dark:metal(0x30363e,.7,.3),conc:metal(0x9b9a94,.95,0),road:metal(0x5b5d5f,.95,0),white:metal(0xeef0f1,.6,.05),gold:metal(0xd59a3c,.42,.75),black:metal(0x1c2026,.7,.2),cell:metal(0x123a74,.25,.3),red:metal(0xb4402c,.6,.1),rad:metal(0xdfe4ea,.5,.2),soil:metal(0x6f6b67,1,0)};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;

// ---------------------------------------------------------------- launch pads
// Coastlines: GSHHG full resolution, baked by coast.py as signed distance to the shore (R) and open sea (G), 160 km across.
// Other pads, runways, roads and buildings are placed from their coordinates; courses of the roads are simplified.
const RG=80000,site={ // map, pad, [lat,lon] of the centre of the map
 fh:{map:'cape',o:[28.55,-80.60],p:[28.6084,-80.6043]},ng:{map:'cape',o:[28.55,-80.60],p:[28.4717,-80.5378]},a62:{map:'kourou',o:[5.262,-52.79],p:[5.2625,-52.7908]}};
const CAPE={pads:[[28.6272,-80.6208,210],[28.5834,-80.5830,170],[28.5621,-80.5772,170],[28.5320,-80.5668,190],[28.4717,-80.5378,190],[28.6084,-80.6043,210],[28.5219,-80.5614,80],[28.4585,-80.5284,80],[28.4858,-80.5441,110],[28.5861,-80.6508,330]],
 roads:[[[28.5838,-80.6480],[28.5838,-80.6130],20],[[28.5838,-80.6130],[28.5920,-80.6043],20],[[28.5920,-80.6043],[28.6070,-80.6043],20],[[28.5838,-80.6130],[28.6260,-80.6208],20],
  [[28.6327,-80.7062],[28.5970,-80.6828],46],[[28.4765,-80.5788],[28.4588,-80.5545],31],[[28.4460,-80.5600],[28.4790,-80.5440],6],[[28.4790,-80.5440],[28.5320,-80.5690],6],[[28.5320,-80.5690],[28.5834,-80.5850],6],[[28.5834,-80.5850],[28.6070,-80.6030],5],[[28.4850,-80.5790],[28.4460,-80.5600],8],[[28.5260,-80.6480],[28.5838,-80.6500],9],[[28.5260,-80.6480],[28.4850,-80.5790],8],[[28.4790,-80.5440],[28.4717,-80.5385],5]]};
const KOU={pads:[[5.2625,-52.7908,230],[5.2390,-52.7683,260],[5.2360,-52.7750,150],[5.3017,-52.8346,190],[5.2560,-52.7985,150]],roads:[[[5.1700,-52.6900],[5.2200,-52.7700],7],[[5.2200,-52.7700],[5.2560,-52.7985],7],[[5.2560,-52.7985],[5.2625,-52.7908],14],[[5.2390,-52.7683],[5.2560,-52.7985],7],[[5.2560,-52.7985],[5.3017,-52.8346],7],[[5.3017,-52.8346],[5.3700,-52.9500],6]]};
const coastTx={},coast=k=>coastTx[k]??=(()=>{const t=new T.Texture();t.anisotropy=4;t.generateMipmaps=false;t.minFilter=T.LinearFilter;t.ready=(async()=>{const i=await createImageBitmap(await (await fetch('assets/'+k+'.webp')).blob(),{premultiplyAlpha:'none',colorSpaceConversion:'none'});t.image=i;t.flipY=false;t.needsUpdate=true;const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,512,512);const d=x.getImageData(0,0,512,512).data;t.at=(X,Y)=>{const a=clamp(Math.floor((X/RG/2+.5)*512),0,511),b=clamp(Math.floor((.5-Y/RG/2)*512),0,511),s=d[(a+b*512)*4]/127.5-1;return Math.sign(s)*s*s*4000}})();return t})();
// noise for the ground: one tiling texture instead of tens of evaluations per pixel. G: four octaves, 32 cells per side; R, B, A: single octave
const noiseTx=()=>noiseTx.t??=(()=>{const s=512,C=32,d=new Uint8Array(s*s*4),L=f=>Float32Array.from({length:f*f},rnd),v=(g,f,x,y)=>{const a=Math.floor(x),b=Math.floor(y);let u=x-a,w=y-b;u=u*u*(3-2*u);w=w*w*(3-2*w);const k=(i,j)=>g[((i%f+f)%f)+f*((j%f+f)%f)];return mix(mix(k(a,b),k(a+1,b),u),mix(k(a,b+1),k(a+1,b+1),u),w)};
 const o=[[C,.5],[2*C,.25],[4*C,.15],[8*C,.10]].map(([f,a])=>[f,a,L(f)]),e=[0,1,2].map(()=>L(64));for(let j=0;j<s;j++)for(let i=0;i<s;i++){const k=(i+j*s)*4,x=i/s,y=j/s;let q=0;for(const [f,a,g] of o)q+=a*v(g,f,x*f,y*f);d[k+1]=255*q;[0,2,3].forEach((c,n)=>d[k+c]=255*v(e[n],64,x*64,y*64))}
 const t=new T.DataTexture(d,s,s);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t})();
const cloudTx=()=>cloudTx.t??=Array.from({length:3},()=>{const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d');for(let i=0;i<46;i++){const u=rnd()*2-1,r=(1-u*u*.75)*(10+rnd()*20),X=128+u*96,Y=92-rnd()*(1-u*u)*52-r*.15,q=x.createRadialGradient(X,Y-r*.25,0,X,Y,r);q.addColorStop(0,'rgba(255,255,255,.62)');q.addColorStop(.55,'rgba(246,249,252,.34)');q.addColorStop(1,'rgba(222,230,240,0)');x.fillStyle=q;x.fillRect(X-r,Y-r,2*r,2*r)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t});
export function earthPad(kind){
 const g=G(null,'pad'),K=site[kind],kou=kind==='a62',C=kou?KOU:CAPE,kx=111320*Math.cos(K.p[0]*Math.PI/180),ky=110900,at=(la,lo)=>[(lo-K.p[1])*kx,(la-K.p[0])*ky]; // metres east, north of the pad
 const off=new T.Vector2((K.p[1]-K.o[1])*kx,(K.p[0]-K.o[0])*ky),map=coast(K.map),y0=kind==='fh'?-13:0; // pad 39A stands on a mound
 const NR=C.roads.length,NP=C.pads.length,rd=C.roads.map(([a,b])=>new T.Vector4(...at(...a),...at(...b))),rw=C.roads.map(r=>r[2]),pd=C.pads.map(p=>new T.Vector3(...at(p[0],p[1]),p[2]));
 const land=new T.Mesh(new T.CircleGeometry(76000,128),new T.ShaderMaterial({transparent:true,uniforms:{map:{value:map},nz:{value:noiseTx()},off:{value:off},fade:{value:1},thin:{value:1},sun:{value:new T.Vector3(0,1,0)},up:{value:new T.Vector3(0,1,0)},rd:{value:rd},rw:{value:rw},pd:{value:pd},haze:{value:new T.Color(.60,.72,.85)}},
  vertexShader:'varying vec2 p;varying vec3 w;void main(){p=position.xy;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
  fragmentShader:`varying vec2 p;varying vec3 w;uniform sampler2D map,nz;uniform vec2 off;uniform float fade,thin;uniform vec3 haze,sun,up;uniform vec4 rd[${NR}];uniform float rw[${NR}];uniform vec3 pd[${NP}];
  vec4 N(vec2 a){return texture2D(nz,a/64.);}
  float n(vec2 a){return N(a).r;}
  float b(vec2 a){return texture2D(nz,a/32.).g;}
  void main(){float d=length(w);vec2 m=(p+off)/${(2*RG).toFixed(1)};vec4 t=texture2D(map,vec2(.5+m.x,.5-m.y));float s=t.r*2.-1.,c=sign(s)*s*s*4000.,sea=smoothstep(.3,.7,t.g),r=length(p),px=d*.0011;
   float f1=b(p*.0042),f2=b(p*.031+5.),near=1.-smoothstep(600.,3200.,d);c+=(f1-.5)*70.+(f2-.5)*16.;
   float g1=mix(.5,b(p*.23),near),g2=mix(.5,n(p*1.7),near*(1.-smoothstep(120.,700.,d)));
   ${kou?`float in1=smoothstep(900.,5200.,c+1400.*(b(p*.0008)-.5));vec3 sav=mix(vec3(.30,.33,.15),vec3(.44,.42,.24),f2),forest=mix(vec3(.055,.115,.045),vec3(.12,.20,.08),b(p*.018));vec3 col=mix(sav,forest,max(in1,smoothstep(.50,.60,f1)*.92));
   vec3 sand=vec3(.62,.54,.40);float o=dot(p,vec2(.55,.83));vec3 wat=mix(vec3(.40,.33,.21),vec3(.22,.31,.24),smoothstep(1500.,9000.,o));wat=mix(wat,vec3(.05,.19,.28),smoothstep(8000.,30000.,o));wat=mix(vec3(.24,.21,.14),wat,sea);`
   :`vec3 col=mix(vec3(.135,.185,.075),vec3(.285,.30,.165),f2);col=mix(col,vec3(.36,.34,.23),smoothstep(.55,.72,f1)*.8);float marsh=(1.-sea)*(1.-smoothstep(300.,1500.,c));col=mix(col,vec3(.24,.23,.12),marsh*.7);
   vec3 sand=vec3(.80,.74,.61);vec3 wat=mix(vec3(.17,.43,.46),vec3(.06,.25,.38),smoothstep(60.,1500.,-c));wat=mix(wat,vec3(.025,.13,.27),smoothstep(1200.,3900.,-c));wat=mix(vec3(.075,.15,.15),wat,sea);c-=marsh*260.*smoothstep(.56,.66,b(p*.0031+21.));`}
   col*=.72+.56*g1;col*=.86+.28*g2;
   float bw=mix(12.,${kou?'60.':'48.'},sea);col=mix(sand*(.86+.24*g1),col,smoothstep(bw*.6,bw*1.5,c));
   float cl=0.;for(int i=0;i<${NP};i++){float q=length(p-pd[i].xy)+(f2-.5)*50.;cl=max(cl,1.-smoothstep(pd[i].z*.85,pd[i].z*1.12,q));}
   col=mix(col,mix(vec3(.42,.42,.30),vec3(.56,.54,.47),smoothstep(.42,.62,f2))*(.82+.3*g1),cl*.85);
   if(r<34000.)for(int i=0;i<${NR};i++){vec2 a=p-rd[i].xy,e=rd[i].zw-rd[i].xy;float q=length(a-e*clamp(dot(a,e)/dot(e,e),0.,1.)),k=rw[i];float v=(1.-smoothstep(max(k-px,0.),k+px,q))*min(1.,k/px);col=mix(col,k>18.&&k<22.?vec3(.60,.56,.47):k>25.?vec3(.52,.52,.50):vec3(.33,.33,.33),v*.9);}
   float L=smoothstep(-1.5,3.,c);vec3 E=-w/d;vec3 wn=normalize(up+(N(p*.046).rba-.5)*.10+(N(p*.31+7.).rba-.5)*.12*near);
   float fr=pow(1.-max(dot(up,E),0.),4.);vec3 W=mix(wat*(.90+.2*f1),haze*.92,fr*.55)+vec3(1.,.95,.84)*pow(max(dot(wn,normalize(sun+E)),0.),260.)*1.6*sea;
   float foam=sea*(1.-smoothstep(0.,5.,abs(c+9.+10.*(n(p*.02)-.5))))+sea*.6*(1.-smoothstep(0.,4.,abs(c+38.+16.*(n(p*.017+3.)-.5))));W=mix(W,vec3(.93),foam*smoothstep(9000.,1500.,d)*.8);
   col=mix(W,col*1.12,L);
   float sh=smoothstep(.60,.74,b(p*.00042+vec2(3.,11.)));col*=1.-.30*sh*smoothstep(1500.,4000.,r);
   col=mix(col,haze,(1.-exp(-d/24000.*thin))*.94);gl_FragColor=vec4(col,fade*(1.-smoothstep(38000.,75000.,r)));
   #include <colorspace_fragment>
  }`}));
 land.rotation.x=-Math.PI/2;land.position.y=y0;land.name='land';land.renderOrder=-5;g.add(land);
 const near=G(g,'near');
 const top=kou?5:9;if(kind==='fh'){cyl(near,175,13,M.soil,0,-6.6,0,112,8);box(near,150,.6,150,M.conc,0,.1,0);const r=box(near,42,1,190,M.conc,0,-6.4,196);r.rotation.x=.068}
 else{box(near,kou?210:170,1.2,kou?120:140,M.conc,0,0,0);box(near,17,.3,420,M.road,0,.25,250)}
 // mount with flame opening
 for(const s of [-1,1]){box(near,9,top,34,M.conc,s*13.5,top/2,0);box(near,.5,1.2,34,M.steel,s*9.2,top+.6,0)}
 box(near,17.9,1,7,M.dark,0,top-.56,-13.5);box(near,17.9,1,7,M.dark,0,top-.56,13.5);box(near,18,.4,60,M.black,0,.75,0);
 // steel lattices share one instanced mesh
 const col=new T.InstancedMesh(new T.BoxGeometry(1,1,1),M.steel,5200);col.castShadow=true;let n=0;const o=new T.Object3D();
 const bar=(x0,q0,z0,x1,y1,z1,w)=>{const a=new T.Vector3(x0,q0,z0),b=new T.Vector3(x1,y1,z1);o.position.copy(a).lerp(b,.5);o.scale.set(w,a.distanceTo(b),w);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize());o.updateMatrix();col.setMatrixAt(n++,o.matrix)};
 const lat=(x,y,z,S,H,dy,w=.4,S1=S)=>{const c=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let q=0;q<H-.1;q+=dy){const a=mix(S,S1,q/H),e=mix(S,S1,Math.min(1,(q+dy)/H));for(let k=0;k<4;k++){const p=c[k],r=c[(k+1)%4];bar(x+p[0]*a,y+q,z+p[1]*a,x+p[0]*e,y+q+dy,z+p[1]*e,w);bar(x+p[0]*e,y+q+dy,z+p[1]*e,x+r[0]*e,y+q+dy,z+r[1]*e,w*.6);bar(x+p[0]*a,y+q,z+p[1]*a,x+r[0]*e,y+q+dy,z+r[1]*e,w*.45)}}};
 const tx=kind==='ng'?-13.5:kind==='fh'?-14:-12.5,tz=kind==='fh'?-6:-5,H=kou?58:kind==='ng'?108:92,reach=-tx-3.2-(kind==='ng'?3.6:kou?2.85:1.95),arm=(f,w,m)=>box(near,reach,w,w,m,tx+3.2+reach/2,top+H*f,tz);
 lat(tx,top,tz,3.2,H,6);for(let y=6;y<=H;y+=12)box(near,6.6,.16,6.6,M.dark,tx,top+y,tz);cyl(near,.12,14,M.white,tx,top+H+7,tz,.05,8);
 const water=(x,z,h,r)=>{cyl(near,r*.28,h,M.white,x,y0+h/2,z,r*.22,16);const s=new T.Mesh(new T.SphereGeometry(r,28,18),M.white);s.position.set(x,y0+h,z);s.scale.y=.72;near.add(s)},ball=(x,z,r)=>{const s=new T.Mesh(new T.SphereGeometry(r,28,18),M.white);s.position.set(x,y0+r+1.5,z);near.add(s);for(let i=0;i<8;i++)cyl(near,.3,r+1.5,M.steel,x+Math.cos(i*.785)*r*.92,y0+(r+1.5)/2,z+Math.sin(i*.785)*r*.92,.3,6)};
 if(kou){ // ELA-4: the 90 m gantry rolled back, four masts, flame ducts on two sides, assembly building 20 x 112 x 41 m
  arm(.62,1.5,M.steel);arm(.80,1.5,M.steel);const Z=-128,wall=(a,b,c,m,x,y,z)=>box(near,a,b,c,m,x,y,Z+z);for(const s of [-1,1]){wall(12,88,44,M.rad,s*22,45,0);wall(1.4,70,30,M.dark,s*28.6,46,0)}wall(56,86,10,M.rad,0,45,-24);wall(56,16,44,M.white,0,81,0);wall(32,2,40,M.steel,0,26,0);wall(32,2,40,M.steel,0,46,0);wall(32,2,40,M.steel,0,64,0);for(const s of [-1,1])box(near,2.4,.35,190,M.steel,s*24,.7,-60);
  for(const s of [-1,1]){box(near,34,3,26,M.conc,s*62,1.6,0);box(near,26,.5,19,M.black,s*63,3.2,0)}
  for(const [x,z] of [[-46,-40],[46,-40],[46,46],[-46,46]]){lat(x,0,z,1.8,92,8,.34,.7);cyl(near,.1,12,M.white,x,98,z,.05,6)}
  water(-150,40,44,8);ball(190,-60,8);ball(214,-60,8);{const [x,y]=at(5.2560,-52.7985);box(near,112,20,41,M.white,x,10,-y)}
 }else if(kind==='fh'){ // LC-39A: dark clad tower with crew arm and lightning mast, hangar at the foot of the ramp
  box(near,9.6,58,9.6,M.dark,tx-1,top+34,tz);for(const y of [14,30,46,62])box(near,9.9,.5,9.9,M.white,tx-1,top+y,tz);box(near,reach+2,3,3,M.white,tx+4+reach/2,top+66,tz);box(near,3.6,3.6,3.6,M.white,-3.4,top+66,tz);cyl(near,.7,26,M.white,tx,top+H+13,tz,.25,12);
  lat(0,top,15,1.7,66,5.5,.32);box(near,58,22,96,M.white,0,-2,350);box(near,44,17,.6,M.dark,0,-4,301.6);water(118,-70,78,8.5);ball(-190,60,9);ball(-190,-110,9);cyl(near,3.4,30,M.white,170,-9.6,90,3.4,20).rotation.x=Math.PI/2
 }else{ // LC-36: tower, one very tall lightning tower, water tower, integration facility
  arm(.55,1.7,M.steel);arm(.72,1.7,M.steel);lat(46,0,-34,6.5,168,12,.7,1.6);cyl(near,.2,18,M.white,46,176,-34,.08,8);water(-86,-58,96,10);box(near,78,26,150,M.white,10,13,330);box(near,60,20,.6,M.dark,10,10,254.6);box(near,40,14,60,M.rad,-95,7,300);for(const x of [118,138,158])cyl(near,5.5,34,M.white,x,17,-70,5.5,20);ball(150,30,8)}
 if(!kou){const far=metal(0xb9c4cf,.9,0),mk=(la,lo,a,h,c,m=far)=>{const [x,y]=at(la,lo);if(Math.hypot(x,y)>300)box(near,a,h,c,m,x,y0+h/2,-y)};mk(28.5861,-80.6508,158,160,218);mk(28.5854,-80.6494,40,24,115);
  for(const [la,lo,h] of [[28.6272,-80.6208,120],[28.5834,-80.5830,88],[28.5621,-80.5772,90],[28.5320,-80.5668,100],[28.6084,-80.6043,106],[28.4717,-80.5378,115]]){mk(la,lo,13,h,13);mk(la-.0022,lo-.001,60,24,90)}{const [x,y]=at(28.4605,-80.5433);cyl(near,3.4,46,M.white,x,23,-y,2.4,14)}}
 col.count=n;near.add(col);
 // plants: scrub at the Cape, trees at Kourou, none on water, roads or near the pad
 map.ready.then(()=>{const N=kou?6000:5000,mkGeo=D=>{const q=new T.IcosahedronGeometry(1,D),a=q.attributes.position,v=new T.Vector3();for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i);const f=1+.20*Math.sin(v.x*7.1+v.y*4.3)*Math.cos(v.z*6.3-v.y*5.1)+.12*Math.sin(v.x*15+v.z*13);v.multiplyScalar(f);a.setXYZ(i,v.x,v.y,v.z)}q.computeVertexNormals();return q},mt=new T.MeshLambertMaterial({color:0xffffff}),P=[1,0].map(D=>{const m=new T.InstancedMesh(mkGeo(D),mt,N);m.count=0;return m}),cc=new T.Color();let k=0;for(let i=0;i<N*4&&k<N;i++){const r=(kou?290:185)+Math.pow(rnd(),1.6)*2600,a=rnd()*Math.PI*2,x=Math.cos(a)*r,z=Math.sin(a)*r;if(vn(x/70+80,z/70+80)*.7+vn(x/19+9,z/19)*.3<(kou?.40:.46)||map.at(x+off.x,-z+off.y)<70||Math.abs(x)<(kind==='ng'?64:46)&&z>0&&z<470||rd.some((q,j)=>{const ex=q.z-q.x,ey=q.w-q.y,ax=x-q.x,ay=-z-q.y,f=clamp((ax*ex+ay*ey)/(ex*ex+ey*ey));return Math.hypot(ax-ex*f,ay-ey*f)<rw[j]+9})||pd.some(q=>Math.hypot(x-q.x,-z-q.y)<q.z))continue;const s=kou?4+rnd()*7:1+rnd()*rnd()*3.4;o.position.set(x,y0+s*(kou?.75:.42),z);o.scale.set(s*(.8+rnd()*.6),s*(kou?1.15:.72),s*(.8+rnd()*.6));o.rotation.set(0,rnd()*6,0);o.updateMatrix();{const m=P[r<620?0:1],q=m.count++;m.setMatrixAt(q,o.matrix);m.setColorAt(q,cc.setHSL(kou?.25+rnd()*.07:.20+rnd()*.07,kou?.36+rnd()*.12:.34+rnd()*.1,kou?.035+rnd()*.045:.07+rnd()*.07));k++}}for(const m of P){m.receiveShadow=m===P[0];m.frustumCulled=false;near.add(m)}}).catch(()=>{});
 // fair-weather cumulus
 const clouds=G(g,'clouds');for(let i=0;i<34;i++){const s=new T.Sprite(new T.SpriteMaterial({map:cloudTx()[i%3],transparent:true,depthWrite:false,opacity:.9})),a=rnd()*Math.PI*2,r=2600+rnd()*rnd()*30000,w=900+rnd()*1900;s.position.set(Math.cos(a)*r,1050+rnd()*700,Math.sin(a)*r);s.scale.set(w,w*.42,1);clouds.add(s)}
 // smoke puffs
 const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');const q=x.createRadialGradient(64,64,4,64,64,62);q.addColorStop(0,'rgba(255,255,255,.85)');q.addColorStop(.5,'rgba(240,238,236,.42)');q.addColorStop(1,'rgba(235,232,230,0)');x.fillStyle=q;x.fillRect(0,0,128,128);
 const smap=new T.CanvasTexture(c),smoke=G(g,'smoke');for(let i=0;i<90;i++){const p=new T.Sprite(new T.SpriteMaterial({map:smap,transparent:true,depthWrite:false,color:0xf2efec}));p.userData={a:i%2?0:Math.PI,s:rnd(),r:rnd(),k:rnd()};smoke.add(p)}
 bake(near);near.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});
 g.userData={top:top+.9,smoke,land,near,clouds,side:kou};return g
}
export function puff(pad,s,vis){
 const {smoke}=pad.userData;smoke.visible=s>0&&vis>.01;if(!smoke.visible)return;
 smoke.children.forEach((p,i)=>{const {a,s:q,r,k}=p.userData,age=s*1.25-q*.55;if(age<=0){p.visible=false;return}p.visible=true;const d=8+Math.pow(age,.6)*(60+120*r);const X=Math.cos(a+(k-.5)*.9)*d*.55*(k-.5),Z=Math.sin(a+Math.PI/2+(k-.5)*.7)*d,Y=3+age*(16+26*k)+d*.06;pad.userData.side||i%4>1?p.position.set(Z,Y,X):p.position.set(X,Y,Z);p.scale.setScalar(12+age*(38+40*r));p.material.opacity=.7*vis*clamp(1.3-age*.75);p.material.color.setHSL(.07,.28*clamp(1-age*1.7),.93)})
}

// ---------------------------------------------------------------- Mons Mouton
const px=9600/610;
export const spots=[[20,268],[523,150],[320,265],[337,14],[63,388],[185,438],[389,147],[124,193],[293,280],[319,288],[334,278],[226,81]].map(([x,z])=>[(x-272)*px,(z-225)*px]);
export const spotName=['LOG3','LOG1','PV','LOG4','LOG2','FSP2','FSP3','FSP1','HAB','HPC','MOB','ISRU'];
const P=([x,z])=>[(x-272)*px,(z-225)*px];
const toward=(a,b,d)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [a[0]+(b[0]-a[0])*d/l,a[1]+(b[1]-a[1])*d/l]};
export const offices=[5,6,7].map(i=>toward(spots[i],spots[2],1000));
const R=(a,b,...p)=>{const f=i=>i>=5&&i<8?offices[i-5]:spots[i];return {a,b,p:[f(a),...p.map(P),f(b)]}};
export const cables=[R(2,9),R(2,10),R(9,10),R(8,10),R(8,9),R(11,8,[230,132],[279,185],[291,235]),R(11,9,[232,151],[278,184],[291,235]),R(11,10,[231,148],[277,183],[288,227]),R(6,8,[369,169],[365,191]),R(6,10,[391,185],[369,213],[366,225]),R(7,11,[140,172],[162,165],[181,137],[181,124]),R(7,8,[143,230],[216,297],[232,289]),R(5,9,[180,410],[180,369],[249,309],[289,301]),R(5,7,[146,404],[145,345],[108,301],[108,222])];
// terrain
const N=new Float32Array(65536);for(let i=0;i<65536;i++)N[i]=rnd();
const vn=(x,y)=>{const a=Math.floor(x),b=Math.floor(y);let u=x-a,v=y-b;u=u*u*(3-2*u);v=v*v*(3-2*v);const f=(i,j)=>N[(i&255)+256*(j&255)];return mix(mix(f(a,b),f(a+1,b),u),mix(f(a,b+1),f(a+1,b+1),u),v)};
// small craters, one set per 60 m cell; illustrative, below the resolution of the elevation model
const cell=(a,b)=>{let h=(a*73856093^b*19349663)>>>0;const r=()=>{h=Math.imul(h^h>>>15,2246822519)+1013>>>0;h^=h>>>13;return (h>>>0)/4294967296};r();return Array.from({length:4},()=>[(a+r())*60,(b+r())*60,1.2*Math.pow(r()*.985+.015,-.62),.10+.08*r()])};
const cells=new Map(),near4=(a,b)=>{const k=a+','+b;let c=cells.get(k);if(!c){if(cells.size>4000)cells.clear();c=[];for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)c.push(...cell(a+i,b+j));cells.set(k,c)}return c};
function micro(x,z){let h=.5*(vn(x/23+3,z/23+8)-.5)+.14*(vn(x/6.1+40,z/6.1)-.5);for(const [a,b,r,d] of near4(Math.floor(x/60),Math.floor(z/60))){const q=Math.hypot(x-a,z-b)/r;if(q<2)h+=q<1?r*d*(q*q*1.25-1):r*d*.25*Math.pow(2-q,3)}return h}
let flatZ=null;const pads=()=>flatZ??=[...spots,...offices].map(p=>[p[0],p[1],dem(p[0],p[1],1)]);
export function height(x,z){if(!ready())return 0;let h=dem(x,z,1),f=1;for(const [a,b,k] of pads()){const d=Math.hypot(x-a,z-b);if(d<80){const w=ease(part(d,14,80));h=mix(k,h,w);f=Math.min(f,ease(part(d,20,60)))}}return h+micro(x,z)*f}
function detailMap(){const s=512,c=document.createElement('canvas');c.width=c.height=s;const x=c.getContext('2d'),im=x.createImageData(s,s),h=new Float32Array(s*s);
 for(let o=0,f=8,a=1;o<6;o++,f*=2,a*=.56){const g=Float32Array.from({length:f*f},rnd);for(let j=0;j<s;j++)for(let i=0;i<s;i++){const u=i*f/s,v=j*f/s,p=Math.floor(u),q=Math.floor(v);let e=u-p,w=v-q;e=e*e*(3-2*e);w=w*w*(3-2*w);const k=(A,B)=>g[(A%f)+f*(B%f)];h[i+j*s]+=a*mix(mix(k(p,q),k(p+1,q),e),mix(k(p,q+1),k(p+1,q+1),e),w)}}
 for(let k=0;k<46;k++){const cx=rnd()*s,cy=rnd()*s,r=2+Math.pow(rnd(),5)*24;for(let j=-Math.ceil(r*1.6);j<=r*1.6;j++)for(let i=-Math.ceil(r*1.6);i<=r*1.6;i++){const q=Math.hypot(i,j)/r;if(q<1.6)h[((cx+i+s)&(s-1))+((cy+j+s)&(s-1))*s]+=r*.045*(q<1?q*q*1.3-1:.3*(1.6-q)/.6)}}
 for(let j=0;j<s;j++)for(let i=0;i<s;i++){const dx=(h[((i+1)&511)+j*s]-h[((i-1)&511)+j*s])*3.4,dy=(h[i+((j+1)&511)*s]-h[i+((j-1)&511)*s])*3.4,l=Math.hypot(dx,dy,1),k=(i+j*s)*4;im.data.set([127.5-dx/l*127,127.5-dy/l*127,127.5+127/l,255],k)}
 x.putImageData(im,0,0);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t}
// wide mesh: about 20 m cells in the middle, 180 m at the rim
function wide(R,n){const N=n+1,p=new Float32Array(N*N*3),f=i=>{const u=2*i/n-1;return R*(.30*u+.70*u*u*u)};for(let j=0,k=0;j<N;j++)for(let i=0;i<N;i++,k+=3){p[k]=f(i);p[k+2]=f(j);p[k+1]=dem(p[k],p[k+2])}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));const uv=new Float32Array(N*N*2);for(let i=0;i<N*N;i++){uv[2*i]=p[3*i]/23000;uv[2*i+1]=-p[3*i+2]/23000}g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setIndex(new T.BufferAttribute(grid(n,1).id,1));g.computeVertexNormals();return g}
// a square grid cut in m x m tiles that share the same vertices: tiles out of view are not drawn; q = cells per triangle side
function grid(n,m,q=1){const N=n+1,c=n/m,id=new Uint32Array((n/q)**2*6),at=[];let k=0;for(let J=0;J<m;J++)for(let I=0;I<m;I++){at.push([I*c,J*c,k]);for(let j=J*c;j<(J+1)*c;j+=q)for(let i=I*c;i<(I+1)*c;i+=q){const a=i+j*N,b=a+q,d=a+q*N,e=d+q;id[k++]=a;id[k++]=d;id[k++]=b;id[k++]=b;id[k++]=d;id[k++]=e}}return {id,at,n:k/at.length,c,N}}
function tiles(g,n,m,mat,order,q=1){const o=new T.Group(),t=grid(n,m,q),ix=new T.BufferAttribute(t.id,1),p=g.attributes.position,v=new T.Vector3();for(const [I,J,k] of t.at){const h=new T.BufferGeometry();for(const a in g.attributes)h.setAttribute(a,g.attributes[a]);h.setIndex(ix);h.setDrawRange(k,t.n);const b=new T.Box3();for(let j=J;j<=J+t.c;j+=q)for(let i=I;i<=I+t.c;i+=q)b.expandByPoint(v.fromBufferAttribute(p,i+j*t.N));h.boundingBox=b;h.boundingSphere=b.getBoundingSphere(new T.Sphere());const s=new T.Mesh(h,mat);s.receiveShadow=true;s.renderOrder=order;o.add(s)}o.material=mat;return o}
// reactor at work on the Silk deck: pallet, two banks of nine folding radiator panels (2.5 x 2 m) and the controller boom, from drawing SU-03
const fitted=(o,k,w,d,y=0)=>{const m=model(k,1);o.add(m);const go=()=>{if(!m.userData.ready)return setTimeout(go,60);const b=new T.Box3().setFromObject(m.children[0].clone()),z=b.getSize(new T.Vector3()),q=Math.min(w/z.x,d/z.z);m.scale.setScalar(q);m.position.y=y-b.min.y*q;m.traverse(c=>{if(c.isMesh)c.castShadow=c.receiveShadow=true})};go()};
const reactor=()=>{const g=G(null,'reactor'),r=G(g,'rad'),b=G(g,'boom'),c=G(g,'fold');fitted(g,'FSP_Transport',5.41,2.01,.15);
 for(const s of [-1,1])for(let k=0;k<9;k++){box(r,2.46,1.98,.045,M.rad,s*1.25,(k+.5)*1.902,0).rotation.x=(k%2?-1:1)*.314;box(r,2.46,.05,.08,M.steel,s*1.25,k*1.902,(k%2?1:-1)*.31)}bake(r);r.position.y=2.25;
 for(const y of [0,.42])box(b,5,.1,.1,M.steel,2.5,y,0);for(let k=0;k<6;k++)box(b,.06,.42,.06,M.steel,k,.21,0);box(b,.5,.55,.5,M.white,5,.2,0);bake(b);b.position.set(2.7,1.25,0);
 for(const s of [-1,1]){box(c,5.6,.146,.12,M.gold,0,.073,s*1.1);box(c,.12,.146,2.1,M.gold,s*2.8,.073,0)}bake(c);return g};
const cover=()=>{const s=new T.Shape(),w=2.75,d=1.06,k=.42;[[-w+k,-d],[w-k,-d],[w,-d+k],[w,d-k],[w-k,d],[-w+k,d],[-w,d-k],[-w,-d+k]].forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:3.2,bevelEnabled:false}),metal(0xc9a25a,.42,.6));m.rotation.x=-Math.PI/2;m.position.y=.02;return m};
// height of the cargo deck above the ground: Silk Light is 0.735 m lower
export const deckY=i=>lightD[i]?5.016:5.751,slope=.528;
const tower=()=>{const g=G(null,'tower');cyl(g,1,.28,M.steel,0,.14,0);for(let i=0;i<4;i++)box(g,2.6,.14,.14,M.steel,0,.3,0).rotation.y=i*Math.PI/4;const a=G(g,'arm');cyl(a,.12,10,M.gold,0,5,0,.12,12);box(a,5.6,6.8,.06,M.cell,0,6,.2);for(let k=0;k<9;k++)box(a,5.66,.035,.1,M.steel,0,2.6+k*.85,.2);for(let k=-2;k<=2;k++)box(a,.035,6.8,.1,M.steel,k*1.4,6,.2);return bake(g)};
const hab=()=>{const g=G(null,'hab');for(const [x,z,r,l] of [[0,0,2.6,9],[8.5,5,2.1,6]]){const c=cyl(g,r,l,M.white,x,r+.6,z,r,40);c.rotation.z=Math.PI/2;for(const s of [-1,1]){const e=new T.Mesh(new T.SphereGeometry(r,32,16),M.white);e.position.set(x+s*l/2,r+.6,z);e.scale.x=.45;g.add(e)}}const m=new T.Mesh(new T.SphereGeometry(7,32,16,0,Math.PI*2,0,Math.PI/2),M.soil);m.position.set(-2,-.4,-5);m.scale.set(1.3,.42,.7);g.add(m);cyl(g,.06,6,M.steel,5,7,0,.04,8);return bake(g)};
const racks=()=>{const g=G(null,'hpc');for(let i=0;i<4;i++){box(g,2.2,2.4,5,M.white,i*3-4.5,1.4,0);box(g,2.0,.08,4.6,M.cell,i*3-4.5,2.65,0)}for(let k=0;k<3;k++)box(g,3.4,2.6,.07,M.rad,k*3.7-3.7,4.4,-3);return bake(g)};
const isru=()=>{const g=G(null,'isru');cyl(g,1.6,4.4,M.white,-3,2.8,0,1.6,28);for(let k=0;k<3;k++){const s=new T.Mesh(new T.SphereGeometry(1.5,28,18),M.white);s.position.set(1.4+k*3.4,1.9,1);g.add(s)}box(g,4,1.8,2.4,M.gold,-3,1.1,4);const f=box(g,6,.25,1,M.dark,-7,2,4);f.rotation.z=.42;return bake(g)};
const charger=()=>{const g=G(null,'mob');for(let k=0;k<3;k++){box(g,.9,2.2,.9,M.white,k*4-4,1.1,0);box(g,.5,.4,.06,M.cell,k*4-4,1.7,.48)}box(g,13,.2,5.4,M.rad,0,4,1.4);for(const s of [-6,6])cyl(g,.1,4,M.steel,s,2,-1,.1,8);return bake(g)};
// rovers: chassis with six wheels, then the tool
export function rover(kind){
 const g=G(null,'rover'+kind),L=[3.4,3.6,2.5,2.9][kind],B=[2.7,2.8,1.5,1.8][kind],h=[1.05,1.05,.62,.8][kind],r=[.52,.52,.32,.42][kind];
 box(g,L,.34,B*.72,M.white,0,h,0);box(g,L*.96,.06,B*.76,M.gold,0,h-.2,0);const wh=[];
 for(const s of [-1,1]){for(const k of [-1,0,1]){const w=G(g,'w');w.position.set(k*L*.42,r,s*B*.45);w.rotation.x=Math.PI/2;cyl(w,r,.34,M.dark,0,0,0,r,20);wh.push(w);for(let q=0;q<10;q++){const a=q*Math.PI/5;box(w,.05,.36,.05,M.steel,Math.cos(a)*r,0,Math.sin(a)*r)}}box(g,L*.9,.1,.1,M.steel,0,r+.18,s*B*.42)}
 cyl(g,.04,1.1,M.steel,L*.4,h+.65,0,.04,8);box(g,.2,.16,.42,M.black,L*.4,h+1.22,0);
 if(kind===0){for(let k=-2;k<=2;k++)box(g,.07,.07,B*.9,M.steel,k*L/5,h+.22,0)}
 if(kind===1){const t=G(g,'turn');t.position.y=h+.2;cyl(t,.55,.5,M.gold,0,.25,0);const b=G(t,'boom');b.position.y=.5;box(b,4.6,.32,.36,M.gold,2.1,0,0);const b2=G(b,'jib');b2.position.x=4.3;box(b2,3.8,.22,.26,M.white,1.8,0,0);g.userData.tip=G(b2,'tip');g.userData.tip.position.x=3.65;for(const s of [-1,1])for(const k of [-1,1]){box(g,.16,.9,.16,M.steel,k*L*.46,.55,s*B*.66);cyl(g,.26,.08,M.steel,k*L*.46,.06,s*B*.66)}}
 if(kind===2){box(g,.1,.5,2,M.gold,L*.62,.36,0);for(const s of [-1,1])box(g,.7,.08,.08,M.steel,L*.45,.45,s*.5)}
 if(kind===3){const a=G(g,'arm');a.position.set(L*.4,h,0);box(a,1.5,.12,.5,M.gold,.6,-.05,0);const w=G(a,'wheel');w.position.set(1.4,-.3,0);const d=cyl(w,.36,.2,M.dark,0,0,0,.36,26);d.rotation.x=Math.PI/2;for(let q=0;q<12;q++){const e=q*Math.PI/6,c=box(w,.12,.1,.2,M.steel,Math.cos(e)*.4,Math.sin(e)*.4,0);c.rotation.z=e}const c=box(g,2.2,.08,.34,M.black,-.2,h+.42,.1);c.rotation.z=-.3}
 g.userData.wheels=wh;g.userData.r=r;const t=g.getObjectByName('turn'),b=g.getObjectByName('boom'),q=g.getObjectByName('jib'),w=g.getObjectByName('wheel');if(q)shell(q,[]);if(b)shell(b,[q]);if(t)shell(t,[b]);if(w)shell(w,[]);wh.forEach(x=>shell(x,[]));shell(g,[...wh,t,w].filter(Boolean));g.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true}});return g
}
const shell=(g,skip)=>{const keep=skip.map(s=>[s,s.parent]);keep.forEach(([s])=>s.removeFromParent());bake(g);keep.forEach(([s,p])=>(p.parent||p===g?p:g).add(s))};
export function ramp(){const g=G(null,'ramp');for(const s of [-1,1])for(let k=0;k<3;k++){box(g,3.4,.14+.03*k,.5-.05*k,k%2?M.white:M.steel,1.7+k*3.1,-.04*k,s*1.18);box(g,3.4,.22,.04,M.steel,1.7+k*3.1,.1,s*1.44)}for(let k=0;k<7;k++)box(g,.08,.08,2.3,M.steel,.8+k*1.4,-.1,0);return bake(g)}
const cargoKey=n=>/cover/.test(n)?null:/Reel/.test(n)?'Grid_Reel_16B':/Reactor/.test(n)?'FSP_Transport':/interface/.test(n)?'Control_Pallet':/Battery|UPS/.test(n)?'Battery_Cabinet':/tower/.test(n)?'PV_Stowed':/Load/.test(n)?'Load_Bank':/Ramp|Transporter|Crane|Excavator|Cratos|Backfiller/.test(n)?null:'Converter_Cabinet';
// cargo on the Silk deck, positions from the PM5 layouts (CAD x,y -> deck x,-z)
export function deck(list,i){
 const g=G(null,'deck'),items=[];
 for(const c of list){const w=(c.footprint_mm?.[0]||c.radius_mm*2)/1000,d=(c.footprint_mm?.[1]||c.radius_mm*2)/1000,k=cargoKey(c.name),o=G(g,c.name);
  o.position.set(c.centre_mm[0]/1000,0,-c.centre_mm[1]/1000);o.rotation.y=(c.rotation_deg||0)*Math.PI/180;
  if(k){const m=model(k,1),fit=()=>{const b=new T.Box3().setFromObject(m),s=b.getSize(new T.Vector3());if(!s.x)return;const q=Math.min(w/s.x,d/s.z);m.scale.setScalar(q);m.position.y=-b.min.y*q};const wait=()=>{if(m.userData.ready){m.scale.setScalar(1);m.position.y=0;const p=o.parent;const keep=[o.position.clone(),o.rotation.y];p?.remove(o);o.position.set(0,0,0);o.rotation.y=0;o.updateMatrixWorld(true);fit();o.position.copy(keep[0]);o.rotation.y=keep[1];p?.add(o)}else setTimeout(wait,60)};o.add(m);wait()}
  else if(/cover/.test(c.name)){o.add(cover());o.userData.cover=1}
  else if(/Transporter|Crane|Excavator|Cratos|Backfiller/.test(c.name)){const r=rover(/Transp/.test(c.name)?0:/Crane/.test(c.name)?1:/Exc/.test(c.name)?3:2);if(i<2)r.position.y=.35;else r.scale.setScalar(/Exc/.test(c.name)?.9:.45);o.add(r);o.userData.rover=1}
  else for(const s of [-1,1])box(o,w,.18,.5,M.steel,0,.12,s*d*.3);
  if(/Reactor/.test(c.name))o.userData.pallet=1;items.push(o)}
 g.position.y=deckY(i);g.userData.items=items;return g
}
const coarse=matchMedia('(pointer:coarse)').matches;
export class Base{
 constructor(near){
  this.g=G(near,'moonbase');const nm=detailMap();
  const mat=k=>{const t=nm.clone();t.repeat.set(k,k);t.needsUpdate=true;const m=new T.MeshStandardMaterial({color:0xb0aba5,roughness:1,metalness:0,normalMap:t,normalScale:new T.Vector2(.75,.75),transparent:true});
   const big=k>100;m.onBeforeCompile=s=>{s.uniforms.lim={value:big?[17000,21500]:[230,298]};s.uniforms.mid={value:big?new T.Vector2():this.mid2};s.uniforms.dm={value:slopeMap()};s.uniforms.act={value:big?this.mid2:new T.Vector2(1e6,1e6)};s.uniforms.hh={value:half()};s.vertexShader=s.vertexShader.replace('void main() {','varying vec3 wp;void main() {wp=position;');
    s.fragmentShader=s.fragmentShader.replace('void main() {','varying vec3 wp;uniform vec2 lim;uniform vec2 mid;uniform sampler2D dm;uniform float hh;uniform mat3 normalMatrix;uniform vec2 act;void main() {if(distance(wp.xz,act)<224.)discard;vec2 du=(wp.xz+hh)/(2.*hh);float inn=1.-smoothstep(.96,.995,max(abs(wp.x),abs(wp.z))/hh);vec4 dt=texture2D(dm,du);vec2 sl=(dt.rg*255.-127.5)/127.5*1.3;')
     .replace('#include <map_fragment>','diffuseColor.rgb*=mix(1.,.92+.22*smoothstep(.12,.62,length(sl)),inn);')
     +(big?'':'');if(big)s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',`vec3 nb=normalize(vec3(-sl.x,1.,-sl.y));vec2 t1=texture2D(normalMap,vNormalMapUv).xy*2.-1.,t2=texture2D(normalMap,vNormalMapUv*.137+.31).xy*2.-1.;vec2 td=(t1*.6+t2)*normalScale.x;nb=normalize(nb+vec3(td.x,0.,-td.y)*.8);normal=normalize(mix(normal,normalize(normalMatrix*nb),inn));`);
    if(!big)s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 vec2 t3=(texture2D(normalMap,vNormalMapUv*9.7+.21).xy*2.-1.)*.55+(texture2D(normalMap,vNormalMapUv*41.3+.57).xy*2.-1.)*.4;float nd=1.-smoothstep(16.,70.,length(vViewPosition));normal=normalize(normal+normalMatrix*vec3(t3.x,0.,-t3.y)*nd);`);s.fragmentShader=s.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n float sh=mix(1.,dt.b,inn);reflectedLight.directDiffuse*=sh;reflectedLight.directSpecular*=sh;').replace('#include <opaque_fragment>','#include <opaque_fragment>\n gl_FragColor.a*=1.-smoothstep(lim.x,lim.y,length(wp.xz-mid));')};return m};
  this.mid=new T.Vector2();{const n=coarse?400:640,g=wide(22300,n),fm=mat(330);this.far=tiles(g,n,coarse?10:16,fm,-3);this.high=tiles(g,n,coarse?5:4,fm,-3,2);this.high.visible=false;this.g.add(this.far,this.high)}
  this.mid2=new T.Vector2();const keep=this.mid;this.mid=this.mid2;this.fineMat=mat(12);this.mid=keep;this.fine=null;this.at=-1;
  // boulders
  const geo=(()=>{const q=new T.IcosahedronGeometry(1,1),a=q.attributes.position,v=new T.Vector3();for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i);const f=1+.20*Math.sin(v.x*7.1+v.y*4.3)*Math.cos(v.z*6.3-v.y*5.1)+.12*Math.sin(v.x*15+v.z*13);v.multiplyScalar(f);a.setXYZ(i,v.x,v.y,v.z)}q.computeVertexNormals();return q})(),p=geo.attributes.position;for(let i=0;i<p.count;i++){const s=.78+.4*vn(p.getX(i)*3+20,p.getY(i)*3+p.getZ(i)*5+20);p.setXYZ(i,p.getX(i)*s,p.getY(i)*s*.72,p.getZ(i)*s)}geo.computeVertexNormals();
  this.rocks=new T.InstancedMesh(geo,metal(0x827e7a,1,0),260);this.rocks.castShadow=this.rocks.receiveShadow=true;this.rocks.frustumCulled=false;this.g.add(this.rocks);
  this.obj=[];this.build();this.lines()
 }
 focus(i){ // fine terrain around the active site
  const [x,z]=typeof i==='number'?spots[i]:i,key=x+','+z;if(this.at===key)return;this.at=key;if(this.fine)this.g.remove(this.fine);
  this.fine=this.near(x,z);this.mid2.set(x,z);this.g.add(this.fine);
  const o=new T.Object3D();for(let k=0;k<260;k++){const a=rnd()*6.283,d=17+130*Math.sqrt(rnd()),X=x+Math.cos(a)*d,Z=z+Math.sin(a)*d,s=.12+.75*Math.pow(rnd(),5);o.position.set(X,height(X,Z)+s*.12,Z);o.rotation.set(rnd()*3,rnd()*6,0);o.scale.setScalar(s);o.updateMatrix();this.rocks.setMatrixAt(k,o.matrix)}this.rocks.instanceMatrix.needsUpdate=true
 }
 // the fine ground of a site is prepared in the idle time before it is needed, then kept
 near(x,z,idle){const c=this.cache??=new Map(),k=x+','+z;let e=c.get(k);if(!e){const m=this.fineMat;c.set(k,e={job:(function*(){const n=coarse?240:360,h=(a,b)=>height(a,b)+.05+.35*ease(part(Math.hypot(a-x,b-z),160,290)),g=new T.PlaneGeometry(600,600,n,n);g.rotateX(-Math.PI/2);const p=g.attributes.position;yield;for(let i=0;i<p.count;i++){const X=p.getX(i)+x,Z=p.getZ(i)+z;p.setXYZ(i,X,h(X,Z),Z);if(i%722===0)yield}g.computeVertexNormals();yield;e.o=tiles(g,n,coarse?6:8,m,-2)})()});for(const q of c.keys()){if(c.size<=4)break;if(q!==this.at&&q!==k){const o=c.get(q).o;o?.children.forEach(t=>t.geometry.dispose());c.delete(q)}}}
  if(!idle){while(!e.o)e.job.next();return e.o}if(e.o||e.on)return;e.on=1;const R=globalThis.requestIdleCallback||(f=>setTimeout(()=>f({timeRemaining:()=>5}),30)),go=d=>{while(!e.o&&d.timeRemaining()>2)e.job.next();e.o||R(go)};R(go)}
 prepare(i){this.near(...spots[i],1)}
 lod(far){this.high.visible=far;this.far.visible=!far}
 put(o,x,z,ry=0){o.position.set(x,height(x,z),z);o.rotation.y=ry;this.g.add(o);o.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true});this.obj.push(o);return o}
 build(){
  this.silk=spots.slice(0,8).map(([x,z],i)=>{const o=G(null,'silk'+i),m=model(lightD[i]?'silkL':'silk',1);m.position.y=2.71;o.add(m);this.put(o,x,z,[0,.6,-.4,.9,.2,1.2,-.7,.5][i]);const q=m.children.length;const sh=()=>m.userData.ready?m.traverse(k=>{if(k.isMesh)k.castShadow=k.receiveShadow=true}):setTimeout(sh,200);sh();return o});
  this.reactor=[5,6,7].map(i=>{const r=reactor();r.position.y=deckY(i);this.silk[i].add(r);r.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true});return r});
  this.ctrl=offices.map(([x,z])=>{const g=G(null,'ctrl');box(g,2.6,1.5,1.6,M.white,0,.9,0);box(g,2.2,1.2,.05,M.rad,0,2.4,-.5);return this.put(g,x,z)});
  const c=spots[2];this.towers=[-1,1].map(s=>this.put(tower(),c[0]+s*26,c[1]-23,.2));this.batt=(()=>{const g=G(null,'batt');for(let k=0;k<3;k++)box(g,1.5,1.4,1.1,k?M.white:M.gold,k*2,.7,0);return this.put(g,c[0]-14,c[1]+17)})();
  this.user=[hab(),racks(),charger(),isru()].map((o,k)=>this.put(o,...spots[8+k],k));
  this.rov=[0,1,2,3].map(k=>{const r=rover(k);this.put(r,c[0]+18+k*5,c[1]+14+(k%2)*5,.3*k);return r});
  this.ramps=[0,1].map(i=>{const r=ramp();this.silk[i].add(r);r.position.set(2.78,deckY(i),0);return r});
  this.hook=G(this.g,'hook');this.wire=cyl(this.hook,.02,1,M.steel,0,0,0,.02,6);this.crate=box(this.hook,1.3,1.1,1.3,M.gold,0,0,0);this.crate.castShadow=true;this.hook.visible=false
 }
 lines(){
  this.net=cables.map(c=>{const p=[];for(let i=0;i<c.p.length-1;i++){const [a,b]=[c.p[i],c.p[i+1]],n=Math.max(2,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/28));for(let k=0;k<n+(i===c.p.length-2);k++){const x=mix(a[0],b[0],k/n),z=mix(a[1],b[1],k/n);p.push(x,height(x,z)+1.2,z)}}return this.line(p,0x8fe4ff,2.2)});
  this.spur=offices.map((o,k)=>{const s=spots[5+k],p=[];for(let i=0;i<=40;i++){const x=mix(o[0],s[0]+3.4,i/40),z=mix(o[1],s[1]+2.4,i/40);p.push(x,height(x,z)+1.2,z)}return this.line(p,0xffbd68,2.2)})
 }
 line(p,c,w){const g=new LineGeometry();g.setPositions(p);const m=new LineMaterial({color:c,linewidth:w,transparent:true,opacity:.9,depthWrite:false});const l=new Line2(g,m);l.userData.n=p.length/3-1;l.frustumCulled=false;this.g.add(l);return l}
 grow(l,f,color,o=.9){l.visible=f>0;l.geometry.instanceCount=Math.max(1,Math.ceil(l.userData.n*f));if(color!==undefined)l.material.color.set(color);l.material.opacity=o}
 // state of the site: i = delivery index, u = progress of its operations, done = everything installed
 state(i,u,o={}){
  const n=i+(u>.9?1:0),all=o.all;
  this.silk.forEach((s,k)=>{s.visible=all||k<i||k===i&&o.landed!==false;const d=s.userData.deck;if(d&&d.parent===s){d.visible=k===i&&!all&&o.landed!==false;d.userData.items.forEach(q=>{if(k<2){if(q.userData.rover)q.visible=u<=.02}else if(q.userData.cover)q.visible=u<.14;else if(q.userData.pallet)q.visible=u<.14})}});
  this.ramps.forEach((r,k)=>{const f=all||k<i?1:k===i?ease(part(u,.04,.22)):0;r.rotation.z=mix(1.35,-slope,f)});
  this.reactor.forEach((r,k)=>{const on=all||i>5+k;r.visible=on||i===5+k&&o.landed!==false&&u>=.14;const f=on?1:ease(part(u,.5,.72)),q=r.getObjectByName('rad'),b=r.getObjectByName('boom');q.scale.y=Math.max(f,.02);b.scale.x=Math.max(on?1:ease(part(u,.44,.52)),.02)});
  this.ctrl.forEach((r,k)=>r.visible=all||i>5+k||i===5+k&&u>.62);
  this.towers.forEach((r,k)=>{r.visible=all||i>2||i===2&&u>.45+k*.12;r.scale.y=all||i>2?1:Math.max(.02,ease(part(u,.45+k*.12,.62+k*.12)))});this.batt.visible=all||i>2||i===2&&u>.35;
  this.net.forEach((l,k)=>{const f=all||i>4?1:i===4?part(u*15,k*.95,k*.95+1.6):0,c=cables[k],src=[c.a,c.b].filter(x=>x>=5&&x<8),live=all?!(o.fault&&src.includes(7)):i>=5&&src.every(x=>x<n)&&i>4;this.grow(l,f,o.fault&&src.includes(7)?0xff7d68:live||all?0x8fe4ff:0xc8d2de,live||all?.95:.55)});
  this.spur.forEach((l,k)=>this.grow(l,all||i>5+k?1:i===5+k?ease(part(u,.62,.9)):0,o.fault&&k===2?0xff7d68:0xffbd68));
  // rovers
  const c=spots[2],home=k=>i===2&&!all?[c[0]+95+k*7,c[1]+40+(k%2)*6,.3*k]:[c[0]+18+k*5,c[1]+14+(k%2)*5,.3*k],own=[0,1,2,3];
  this.rov.forEach((r,k)=>{r.visible=all||k<i||k===i&&k<2&&u>.02||k===i&&k>=2&&u>.55;let [x,z,a]=home(k),y=null;
   if(!all&&i<8&&o.landed!==false){const s=spots[i];
    if(k===i&&k<2){const S=this.silk[i],yaw=S.rotation.y,q=part(u,.26,.92),d=mix(0,30,ease(q)),run=9.6*Math.cos(slope),y0=deckY(k)+.33;const e=d<2.75?0:d<2.75+run?1:2;const lx=d,ly=e===0?y0:e===1?y0-(d-2.75)*Math.tan(slope):.0;x=s[0]+Math.cos(yaw)*lx;z=s[1]-Math.sin(yaw)*lx;y=e===2?null:S.position.y+Math.max(ly,0);a=yaw;r.rotation.z=e===1?-slope*Math.min(1,(d-2.75)/1.5)*(d>1.2+run?Math.max(0,(2.75+run-d)/1.5):1):0}
    else if(k===1&&i>1){x=s[0]+9.2;z=s[1]+2.6;a=Math.PI-.25}
    else if(k===0&&i>0){const f=i===1?0:ease(part(u,.52,.98));x=s[0]+15.5+f*40;z=s[1]+7.5+f*10;a=-.24+(1-f)*.2}
    else if(k===3&&i>3){const q=part(u,.35,1);x=s[0]+24+q*45;z=s[1]-13;a=0}
    else if(k===2&&i>=3){const q=part(u,.35,1);x=s[0]+14+q*45;z=s[1]-13;a=0}
    else if(k===i){x=s[0]+13;z=s[1]-9-(k-2)*4;a=.4}}
   r.position.set(x,y??height(x,z),z);r.rotation.y=a;const w=(x+z)*1.2/r.userData.r;r.userData.wheels.forEach(m=>m.rotation.y=-w)});
  // crane work
  const cr=this.rov[1],turn=cr.getObjectByName('turn'),boom=turn.getObjectByName('boom'),jib=boom.getObjectByName('jib');this.hook.visible=false;
  if(!all&&i>1){const q=(u*3)%1,lift=ease(part(q,.12,.34)),sw=ease(part(q,.34,.66)),low=ease(part(q,.66,.86));turn.rotation.y=mix(-.05,2.2,sw)*(1-ease(part(q,.9,1)))+(-.05)*ease(part(q,.9,1));boom.rotation.z=1.02-.12*low;jib.rotation.z=-.62-.2*low;
   if(u<.98&&q>.05&&q<.9){cr.updateWorldMatrix(true,true);const tip=cr.userData.tip.getWorldPosition(new T.Vector3());this.g.worldToLocal(tip);const top=deckY(i)+.45+1.6*lift*(1-low),gy=cr.position.y+mix(top,1.9,low);this.hook.visible=true;this.crate.position.set(tip.x,gy,tip.z);this.wire.position.set(tip.x,(tip.y+gy)/2+.3,tip.z);this.wire.scale.y=Math.max(.1,tip.y-gy-.6)}}
  else{turn.rotation.y=0;boom.rotation.z=.1;jib.rotation.z=-.16}
  const ex=this.rov[3].getObjectByName('wheel');ex.rotation.z=-u*60
 }
}

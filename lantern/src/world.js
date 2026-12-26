// Rendering: stars, then bodies and orbits in km, then hardware and ground in metres, all relative to the camera.
import * as T from 'three';
import {Line2} from 'three/addons/lines/Line2.js';
import {LineGeometry} from 'three/addons/lines/LineGeometry.js';
import {LineMaterial} from 'three/addons/lines/LineMaterial.js';
import {Sky} from './sky.js';
import {model,metal} from './models.js';
import {need} from './models.js';
import {plume} from './launchers.js';
import {sub,add,mul,dot,len,norm,v3,clamp,RE,RM,cross} from './math.js';
export class World{
 constructor(canvas){
  this.touch=matchMedia('(pointer:coarse)').matches;const r=this.r=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});r.autoClear=false;r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.08;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
  this.cam=new T.PerspectiveCamera(38,1,.1,1e5);this.far=new T.Scene();this.near=new T.Scene();this.sky=new Sky();this.sky.bake(r,this.touch?2048:4096);this.eye=[0,0,0];
  this.sun=new T.DirectionalLight(0xfff3e2,3.6);this.sun.castShadow=true;this.sun.shadow.mapSize.setScalar(this.touch?1024:2048);this.sun.shadow.bias=-.0004;this.sun.shadow.normalBias=.04;this.near.add(this.sun,this.sun.target);
  this.hemi=new T.HemisphereLight(0xbfd8ff,0x35302c,.5);this.near.add(this.hemi);this.env();this.bodies();this.stack();this.lines={};
  this.air=new T.Mesh(new T.SphereGeometry(80,48,32),new T.ShaderMaterial({side:T.BackSide,transparent:true,depthTest:false,depthWrite:false,uniforms:{up:{value:new T.Vector3(0,1,0)},sun:{value:new T.Vector3()},k:{value:0}},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec3 d;uniform vec3 up,sun;uniform float k;void main(){vec3 v=normalize(d);float h=dot(v,up),s=max(0.,dot(v,sun));vec3 c=mix(vec3(.62,.76,.91),vec3(.10,.29,.62),pow(clamp(h,0.,1.),.55));c+=vec3(1.,.9,.7)*(pow(s,320.)*3.+pow(s,14.)*.12);c=mix(vec3(.035,.13,.40)*(1.-.6*clamp(h,0.,1.)),c,smoothstep(.25,.95,k));gl_FragColor=vec4(c,min(1.,k*2.2)*mix(1.,.92,clamp(h,0.,1.)));\n#include <colorspace_fragment>\n}'}));this.air.renderOrder=5;this.sky.scene.add(this.air);
  this.disc=new T.Sprite(new T.SpriteMaterial({map:this.glowTex(),blending:T.AdditiveBlending,depthTest:false,depthWrite:false,transparent:true}));this.disc.renderOrder=3;this.sky.scene.add(this.disc)
 }
 glowTex(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),g=x.createRadialGradient(128,128,0,128,128,128);[[0,'#fff'],[.055,'#fffdf4'],[.075,'rgba(255,238,200,.75)'],[.2,'rgba(255,214,150,.2)'],[.5,'rgba(255,190,120,.05)'],[1,'rgba(255,180,110,0)']].forEach(([a,b])=>g.addColorStop(a,b));x.fillStyle=g;x.fillRect(0,0,256,256);return new T.CanvasTexture(c)}
 env(){const s=new T.Scene(),m=new T.Mesh(new T.SphereGeometry(10,32,16),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;void main(){vec3 v=normalize(p);float a=smoothstep(-.25,.5,v.y);vec3 c=mix(vec3(.10,.13,.19),vec3(.05,.06,.09),a);c+=vec3(1.3,1.35,1.5)*smoothstep(.80,.96,dot(v,normalize(vec3(.6,.55,.5))));c+=vec3(.35,.45,.62)*smoothstep(.55,.98,dot(v,normalize(vec3(-.8,-.2,.4))));gl_FragColor=vec4(c,1.);}'}));s.add(m);const g=new T.PMREMGenerator(this.r);this.near.environment=g.fromScene(s,.03).texture;this.near.environmentIntensity=.9}
 bodies(){
  // images are decoded off the main thread and sent to the GPU as soon as they arrive, so no frame waits for them
  const L=new T.TextureLoader();this.tx={};const tex=(f,s,late)=>{const t=new T.Texture();t.wrapS=T.RepeatWrapping;t.anisotropy=this.touch?4:8;if(s)t.colorSpace=T.SRGBColorSpace;
   const done=()=>{t.needsUpdate=true;try{this.r.initTexture(t)}catch{}this.wake?.()};
   this.tx[f]=(async()=>{try{if(late)await late;const b=await (await fetch('assets/'+f,{priority:late?'low':'auto'})).blob(),i=await createImageBitmap(b,{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'});t.image=i;t.flipY=false;done()}catch{await new Promise(r=>L.load('assets/'+f,q=>{t.image=q.image;t.flipY=true;done();r()},undefined,r))}})();return t};
  const sun={value:new T.Vector3(1,0,0)};this.sunU=sun;const cla=this.earthClouds={value:1};
  const V='varying vec2 q;varying vec3 n,e,w;void main(){q=uv;n=normalize(mat3(modelMatrix)*normal);e=normalize(mat3(modelMatrix)*vec3(position.z,0.,-position.x)+1e-6);vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}';
  this.earth=new T.Mesh(new T.SphereGeometry(RE,256,160),new T.ShaderMaterial({uniforms:{a:{value:tex('earth_c.webp',1)},k:{value:tex('earth_k.webp')},sun,cla},vertexShader:V,fragmentShader:`varying vec2 q;varying vec3 n,e,w;uniform sampler2D a,k;uniform vec3 sun;uniform float cla;float h3(vec3 a){return fract(sin(dot(a,vec3(12.71,31.17,7.47)))*4375.85);}float N3(vec3 a){vec3 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+1.),f.x),f.y),f.z);}void main(){vec3 N=normalize(n),E=normalize(-w);float d=dot(N,sun),l=smoothstep(-.08,.35,d)*max(d,0.)+.0;vec3 c=texture2D(a,q).rgb;float cl=texture2D(k,q).r,sh=texture2D(k,q+vec2(.0012,.0009)).r;float nz=${this.touch?'N3(n*260.)*.7+N3(n*900.)*.3':'N3(n*260.)*.55+N3(n*900.)*.3+N3(n*2600.)*.15'};nz=mix(nz,.48,smoothstep(9000.,40000.,length(w)));cl=clamp(cl*(.55+.95*nz),0.,1.)*cla;sh*=cla;c=pow(c,vec3(.80))*1.12*(.86+.28*nz);
    float water=smoothstep(.02,.10,c.b-c.r);vec3 H=normalize(sun+E);float sp=pow(max(dot(N,H),0.),70.)*water*(1.-cl)*.55;
    c=c*vec3(1.0,1.03,1.12)*(1.-.35*sh);c=mix(c,vec3(.93,.95,.98),cl*.92);
    vec3 col=c*(l*1.55)+sp*vec3(1.,.93,.82);col+=c*vec3(.006,.010,.022);
    float f=pow(1.-max(dot(N,E),0.),2.6);vec3 at=mix(vec3(.85,.42,.18),vec3(.22,.50,1.),smoothstep(-.05,.28,d));col=mix(col,at*smoothstep(-.18,.35,d)*1.05,f*.72);
    gl_FragColor=vec4(col,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}));
  this.halo=new T.Mesh(new T.SphereGeometry(RE*1.022,160,100),new T.ShaderMaterial({side:T.BackSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{sun,amt:{value:1}},vertexShader:V,fragmentShader:'varying vec3 n,w;uniform vec3 sun;uniform float amt;void main(){vec3 N=normalize(n),E=normalize(-w);float r=clamp(-dot(N,E)*4.8,0.,1.),d=dot(N,sun);vec3 c=mix(vec3(1.,.45,.2),vec3(.28,.56,1.),smoothstep(-.1,.25,d));gl_FragColor=vec4(c*pow(r,2.4)*smoothstep(-.25,.25,d)*1.1*amt,1.);}'}));this.earth.add(this.halo);
  this.moon=new T.Mesh(new T.SphereGeometry(RM,256,160),new T.ShaderMaterial({uniforms:{a:{value:tex('moon_c.webp',1)},k:{value:tex('moon_n.webp',0,new Promise(r=>this.release=r))},sun,fill:{value:.02}},vertexShader:V,fragmentShader:`varying vec2 q;varying vec3 n,e,w;uniform sampler2D a,k;uniform vec3 sun;uniform float fill;void main(){vec3 N=normalize(n),U=normalize(e),W=cross(N,U);vec3 c=texture2D(a,q).rgb,t=texture2D(k,q).rgb;vec2 s=(t.xy-.502)*1.9;vec3 F=normalize(N+U*s.x+W*s.y);float d=dot(N,sun),b=dot(F,sun);float l=max(b,0.)*smoothstep(-.06,.07,d);float g=pow(c.g,1.12);vec3 E=normalize(-w);l*=mix(1.,1.18,pow(max(dot(E,sun),0.),3.));vec3 al=vec3(1.0,.975,.94)*(.30+1.25*g);vec3 col=al*(l*1.35+fill*(.55+.45*clamp(dot(F,E),0.,1.)));gl_FragColor=vec4(col,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}));
  this.far.add(this.earth,this.moon);
  this.star=new T.Mesh(new T.SphereGeometry(695700,48,32),new T.MeshBasicMaterial({color:0xfff2d0,toneMapped:false}));this.far.add(this.star)
 }
 stack(){ // flight hardware; engines give the plume positions
  // origins: y = 0 at the Ember-Silk joint; Ember is 4.335 m long, 5.190 m on light missions; Spark and Flame repeat every 8.179 m
  const E={burn1:[4,.965,-3.88,.44,2.4,1.8],burn2:[4,.965,-3.88,.44,2.4,1.8],burn3:[2,.965,-2.09,.44,2.42,1.55],folded:[4,1.19,-2.38,.44,2.4,1.45],silk:[4,1.19,-1.607,.44,2.4,2.24]},LT={burn3:1,folded:1,silk:1};
  this.rests=[{folded:2.135,burn3:-2.146,burn2:-8.532,burn1:-16.710,silk:0},{folded:2.135,burn3:-3.001,burn2:-9.387,burn1:-17.565,silk:0}];this.rest=this.rests[0];this.isLight=0;
  this.ship=new T.Group();this.near.add(this.ship);this.part={};
  for(const k in E){const g=new T.Group(),[n,r,y,b]=E[k];const m=model(k,1);g.add(m);if(LT[k]){g.alt=new T.Group();g.alt.visible=false;g.add(g.alt)}g.jets=[];for(let i=0;i<n;i++){const a=(i+.5)*Math.PI*2/n,p=plume(g,b,9,'hyp');p.position.set(Math.cos(a)*r,y,Math.sin(a)*r);g.jets.push(p)}g.rcs=[];for(let i=0;i<4;i++){const a=i*Math.PI/2+.78,p=plume(g,.09,1.7,'hyd');p.position.set(Math.cos(a)*E[k][4],i%2?E[k][5]:-E[k][5],Math.sin(a)*E[k][4]);p.rotation.z=i%2?0:Math.PI;g.rcs.push(p)}g.visible=false;this.part[k]=g;this.ship.add(g)}
  this.show={};for(const k of ['lux','umbra','spark','flame','ember'])this.show[k]=null
 }
 // light missions fly a larger Ember and a lower Silk
 light(v){v=v?1:0;if(this.isLight===v)return;this.isLight=v;this.rest=this.rests[v];for(const k in this.part){const g=this.part[k];if(!g.alt)continue;if(v&&!g.alt.children.length)g.alt.add(model(k+'L',1));g.children[0].visible=!v;g.alt.visible=!!v}}
 vehicle(k){return this.show[k]??=(()=>{const g=new T.Group(),n={spark:'burn1',flame:'burn2',ember:'burn3',emberL:'burn3L'}[k]||k;need(n);g.add(model(n));g.visible=false;this.near.add(g);return g})()}
 // polyline in km around an anchor; frac shows only its first part
 line(id,make,color,w=1.6,dash=false){let l=this.lines[id];const v=make.key;if(!l){const m=new LineMaterial({color,linewidth:w,transparent:true,depthWrite:false,dashed:dash,dashSize:1,gapSize:1});l=this.lines[id]=new Line2(new LineGeometry(),m);l.frustumCulled=false;this.far.add(l)}
  if(l.userData.key!==v){l.userData.key=v;const p=make();const a=new Float32Array(p.length*3);p.forEach((q,i)=>a.set(q,i*3));l.geometry.dispose();l.geometry=new LineGeometry();l.geometry.setPositions(a);l.userData.n=p.length-1;if(dash){l.computeLineDistances();let s=0;for(let i=1;i<p.length;i++)s+=len(sub(p[i],p[i-1]));l.material.dashSize=s/170;l.material.gapSize=s/170}}
  l.userData.live=true;return l}
 lite(v){if(this.isLite===v)return;this.isLite=v;this.sun.shadow.mapSize.setScalar(this.touch?512:1024);this.sun.shadow.map?.dispose();this.sun.shadow.map=null}
 begin(){for(const k in this.lines)this.lines[k].userData.live=false;for(const k in this.part)this.part[k].visible=false;for(const k in this.show)if(this.show[k])this.show[k].visible=false;this.ship.visible=false}
 place(o,pos,scale=1000){const d=sub(pos,this.eye);o.position.set(d[0]*scale,d[1]*scale,d[2]*scale)}
 resize(w,h,dpr){this.w=w;this.h=h;this.r.setPixelRatio(dpr);this.r.setSize(w,h,false);for(const k in this.lines)this.lines[k].material.resolution.set(w,h)}
 // eye, view quaternion already set in this.cam
 render(o){
  const {r,cam}=this,s=o.sun;this.sunU.value.set(...s);
  for(const k in this.lines){const l=this.lines[k];l.visible=l.userData.live;l.material.resolution.set(this.w,this.h)}
  cam.position.set(0,0,0);cam.updateMatrixWorld();
  r.clear();
  this.disc.position.set(s[0]*60,s[1]*60,s[2]*60);this.disc.visible=!o.solar&&!o.hideSun;this.disc.scale.setScalar(22);this.air.material.uniforms.k.value=o.air||0;this.air.visible=(o.air||0)>.002;if(o.airUp)this.air.material.uniforms.up.value.set(...o.airUp);this.air.material.uniforms.sun.value.set(...s);
  if(this.sky.mat){const u=this.sky.mat.uniforms;u.px.value=r.getPixelRatio()*(o.figures!==undefined&&o.starGain>1?1.45:1);u.gain.value=(o.starGain??.8);u.zoom.value=clamp(38/cam.fov,.8,2.2);this.sky.figures.material.opacity=o.figures||0;this.sky.figures.visible=(o.figures||0)>.01;this.sky.milky.material.uniforms.gain.value=o.milky??.75}
  cam.near=.5;cam.far=300;cam.updateProjectionMatrix();r.render(this.sky.scene,cam);if(o.front&&!o.top){r.clearDepth();r.render(o.front,cam)}
  if(!o.skyOnly){r.clearDepth();cam.near=o.nearKm;cam.far=o.farKm;cam.updateProjectionMatrix();r.render(this.far,cam);
   r.clearDepth();cam.near=o.nearM;cam.far=o.farM;cam.updateProjectionMatrix();r.render(this.near,cam);if(o.front&&o.top){r.clearDepth();cam.near=.5;cam.far=300;cam.updateProjectionMatrix();r.render(o.front,cam)}}
 }
}

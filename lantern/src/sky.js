// Star sphere in equatorial coordinates (ICRF axes): catalogue to magnitude 6, constellation figures, Milky Way glow;
// low-precision positions of Sun, Moon and planets for the "sky now" view (Schlyter, about 0.1 deg; Moon 0.3 deg).
import * as T from 'three';
import {RAD,TAU,norm,clamp} from './math.js';
export const eq=(ra,de)=>[Math.cos(de*RAD)*Math.cos(ra*RAD),Math.cos(de*RAD)*Math.sin(ra*RAD),Math.sin(de*RAD)];
export class Sky{
 constructor(){this.scene=new T.Scene();this.names=[];this.cons=[];this.ready=false;
  // the glow of the Milky Way is computed once into a map of the whole sky; every frame only reads it
  this.map={value:null};this.milky=new T.Mesh(new T.SphereGeometry(90,48,32),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,depthTest:false,uniforms:{gain:{value:1},map:this.map},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec3 d;uniform float gain;uniform sampler2D map;void main(){vec3 v=normalize(d);vec3 c=texture2D(map,vec2(atan(v.y,v.x)/6.2831853+.5,asin(clamp(v.z,-1.,1.))/3.1415927+.5)).rgb;gl_FragColor=vec4(c*c*gain,1.);
    #include <colorspace_fragment>
    gl_FragColor.rgb+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
   }`}));this.milky.renderOrder=-10;this.scene.add(this.milky)}
 bake(r,w){const rt=new T.WebGLRenderTarget(w,w/2,{depthBuffer:false,generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter,wrapS:T.RepeatWrapping}),m=new T.ShaderMaterial({depthTest:false,depthWrite:false,vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:`varying vec2 q;
   float h(vec3 a){return fract(sin(dot(a,vec3(127.1,311.7,74.7)))*43758.5453);}
   float n(vec3 a){vec3 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+1.),f.x),f.y),f.z);}
   float b(vec3 a){return .5*n(a)+.25*n(a*2.03)+.125*n(a*4.1)+.0625*n(a*8.3)+.03*n(a*17.);}
   void main(){float A=(q.x-.5)*6.2831853,B=(q.y-.5)*3.1415927;vec3 v=vec3(cos(B)*cos(A),cos(B)*sin(A),sin(B));vec3 gn=vec3(-.8677,-.1981,.4560),gc=vec3(-.0549,-.8734,-.4838);
    float s=dot(v,gn),c=dot(v,gc);float w=mix(.10,.20,smoothstep(-.2,1.,c));float q=b(v*5.+2.),r=b(v*13.+7.);
    float band=exp(-pow((s+.05*(q-.5))/w,2.))*(.34+.66*smoothstep(-.7,1.,c));
    float dust=smoothstep(.36,.62,b(v*7.+11.))*exp(-pow((s-.012)/(w*.42),2.));
    float g=band*(.35+1.25*q*r*2.)*(1.-.72*dust);
    vec3 col=mix(vec3(.10,.13,.20),vec3(.25,.20,.16),smoothstep(.3,1.,c)*exp(-abs(s)*6.))*g+vec3(.0022,.0034,.0066);

    gl_FragColor=vec4(sqrt(clamp(col,0.,1.)),1.);}`}),s=new T.Scene(),q=new T.Mesh(new T.PlaneGeometry(2,2),m);q.frustumCulled=false;s.add(q);const o=r.getRenderTarget(),tm=r.toneMapping;r.toneMapping=T.NoToneMapping;r.setRenderTarget(rt);r.render(s,new T.Camera());r.setRenderTarget(o);r.toneMapping=tm;this.map.value=rt.texture;m.dispose();q.geometry.dispose()}
 async load(){
  const j=await (await fetch('assets/stars.json')).json(),n=j.s.length,p=new Float32Array(n*3),c=new Float32Array(n*3),m=new Float32Array(n);
  j.s.forEach(([ra,de,mag,bv,name],i)=>{const v=eq(ra,de);p.set(v,i*3);m[i]=mag;const t=clamp((bv+.3)/2,0,1),col=t<.35?[.68+t*.9,.80+t*.55,1]:[1,1-.42*(t-.35)*1.4,1-1.05*(t-.35)*1.4];c.set(col,i*3);if(name)this.names.push({name,v,mag,kind:'star',ra,de,bv})});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('color',new T.BufferAttribute(c,3));g.setAttribute('mag',new T.BufferAttribute(m,1));
  this.mat=new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,blending:T.AdditiveBlending,uniforms:{px:{value:2},gain:{value:1},lim:{value:6.6},zoom:{value:1}},
   vertexShader:'attribute float mag;attribute vec3 color;varying vec3 c;varying float a;uniform float px,lim,zoom;void main(){c=color;float b=pow(2.512,-(mag-1.));gl_PointSize=px*clamp(1.5+3.1*pow(b,.32)*zoom,1.4,17.);a=clamp(.30+1.0*pow(b,.42),.0,1.)*smoothstep(lim+.4,lim-.6,mag);gl_Position=projectionMatrix*modelViewMatrix*vec4(position*50.,1.);}',
   fragmentShader:'varying vec3 c;varying float a;uniform float gain;void main(){float d=length(gl_PointCoord-.5)*2.;float k=exp(-d*d*7.)+.32*exp(-d*3.2)*(1.-d);if(d>1.)discard;gl_FragColor=vec4(mix(c,vec3(1.),exp(-d*d*16.))*k*a*gain,1.);}'});
  this.stars=new T.Points(g,this.mat);this.stars.frustumCulled=false;this.scene.add(this.stars);
  const L=[];for(const k of j.c){this.cons.push({name:k.la,it:k.it,en:k.en,id:k.id,v:eq(...k.c),kind:'con'});for(const s of k.l)for(let i=0;i<s.length-1;i++)for(const q of [s[i],s[i+1]])L.push(...eq(...q).map(x=>x*50))}
  const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(L,3));this.figures=new T.LineSegments(lg,new T.LineBasicMaterial({color:0x6fb7e6,transparent:true,opacity:0,depthTest:false,depthWrite:false}));this.figures.frustumCulled=false;this.figures.renderOrder=1;this.scene.add(this.figures);this.ready=true
 }
}
const S=x=>Math.sin(x*RAD),C=x=>Math.cos(x*RAD),A2=(y,x)=>Math.atan2(y,x)/RAD,wrap=x=>((x%360)+360)%360;
const el={Mercury:[48.3313,3.24587e-5,7.0047,5e-8,29.1241,1.01444e-5,.387098,.205635,5.59e-10,168.6562,4.0923344368,-.36],Venus:[76.6799,2.4659e-5,3.3946,2.75e-8,54.891,1.38374e-5,.72333,.006773,-1.302e-9,48.0052,1.6021302244,-4.34],Mars:[49.5574,2.11081e-5,1.8497,-1.78e-8,286.5016,2.92961e-5,1.523688,.093405,2.516e-9,18.6021,.5240207766,-1.51],Jupiter:[100.4542,2.76854e-5,1.303,-1.557e-7,273.8777,1.64505e-5,5.20256,.048498,4.469e-9,19.895,.0830853001,-9.25],Saturn:[113.6634,2.3898e-5,2.4886,-1.081e-7,339.3939,2.97661e-5,9.55475,.055546,-9.499e-9,316.967,.0334442282,-9.0],Uranus:[74.0005,1.3978e-5,.7733,1.9e-8,96.6612,3.0565e-5,19.18171,.047318,7.45e-9,142.5905,.011725806,-7.19],Neptune:[131.7806,3.0173e-5,1.77,-2.55e-7,272.8461,-6.027e-6,30.05826,.008606,2.15e-9,260.2471,.005995147,-6.87]};
const kep=(M,e)=>{let E=M+e/RAD*S(M)*(1+e*C(M));for(let i=0;i<5;i++)E-=(E-e/RAD*S(E)-M)/(1-e*C(E));return E};
export function bodies(ms){
 const d=ms/864e5-10956+.0,o=23.4393-3.563e-7*d; // days from 1999-12-31 0h UT
 const w=282.9404+4.70935e-5*d,e=.016709-1.151e-9*d,M=wrap(356.047+.9856002585*d),E=kep(M,e),xv=C(E)-e,yv=Math.sqrt(1-e*e)*S(E),r=Math.hypot(xv,yv),L=A2(yv,xv)+w,sx=r*C(L),sy=r*S(L);
 const q=(x,y,z)=>{const X=x,Y=y*C(o)-z*S(o),Z=y*S(o)+z*C(o);return norm([X,Y,Z])};
 const out=[{name:'Sun',v:q(sx,sy,0),mag:-26.7,dist:r,kind:'body'}];
 {const N=wrap(125.1228-.0529538083*d),i=5.1454,W=wrap(318.0634+.1643573223*d),a=60.2666,ec=.0549,Mm=wrap(115.3654+13.0649929509*d),Em=kep(Mm,ec),x=a*(C(Em)-ec),y=a*Math.sqrt(1-ec*ec)*S(Em),R=Math.hypot(x,y),v=A2(y,x)+W;let lo=A2(S(N)*C(v)+C(N)*S(v)*C(i),C(N)*C(v)-S(N)*S(v)*C(i)),la=Math.asin(S(v)*S(i))/RAD;
  const Ls=w+M,Lm=N+W+Mm,D=Lm-Ls,F=Lm-N;lo+=-1.274*S(Mm-2*D)+.658*S(2*D)-.186*S(M)-.059*S(2*Mm-2*D)-.057*S(Mm-2*D+M)+.053*S(Mm+2*D)+.046*S(2*D-M)+.041*S(Mm-M)-.035*S(D)-.031*S(Mm+M);la+=-.173*S(F-2*D)-.055*S(Mm-F-2*D)-.046*S(Mm+F-2*D)+.033*S(F+2*D)+.017*S(2*Mm+F);
  const el=wrap(lo-L),ph=(1-C(el)*C(la))/2;out.push({name:'Moon',v:q(C(lo)*C(la),S(lo)*C(la),S(la)),mag:-12,dist:R*6378.14,phase:ph,wax:el<180,kind:'body'})}
 for(const [k,[N0,N1,i0,i1,W0,W1,a,e0,e1,M0,M1,H]] of Object.entries(el)){const N=N0+N1*d,i=i0+i1*d,W=W0+W1*d,ec=e0+e1*d,En=kep(wrap(M0+M1*d),ec),x=a*(C(En)-ec),y=a*Math.sqrt(1-ec*ec)*S(En),R=Math.hypot(x,y),v=A2(y,x)+W;const X=R*(C(N)*C(v)-S(N)*S(v)*C(i))+sx,Y=R*(S(N)*C(v)+C(N)*S(v)*C(i))+sy,Z=R*S(v)*S(i),D=Math.hypot(X,Y,Z);out.push({name:k,v:q(X,Y,Z),mag:H+5*Math.log10(R*D),dist:D,kind:'body'})}
 return out
}
export const gmst=ms=>wrap(280.46061837+360.98564736629*(ms/864e5+2440587.5-2451545));
// zenith and north of an observer, equatorial axes
export function horizon(ms,lat,lon){const s=gmst(ms)+lon,z=eq(s,lat),n=eq(s+180,90-lat);return {z,n:lat>=0?n:n}}

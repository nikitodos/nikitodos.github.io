// Double-precision vectors: positions are kept in km around the Earth and turned into camera-relative floats only when drawn.
import {Vector3,Quaternion,Matrix4} from 'three';
export const TAU=Math.PI*2,RAD=Math.PI/180,RE=6378.137,RM=1737.4,AU=1.495978707e8;
export const add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k];
export const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
export const mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
export const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
export const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export const len=a=>Math.hypot(a[0],a[1],a[2]);
export const norm=a=>mul(a,1/(len(a)||1));
export const mix=(a,b,t)=>a+(b-a)*t;
export const mixv=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];
export const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
export const ease=x=>{x=clamp(x);return x*x*x*(x*(6*x-15)+10)};
export const part=(u,a,b)=>clamp((u-a)/(b-a));
export const v3=a=>new Vector3(a[0],a[1],a[2]);
// rotation of a vector around a unit axis
export function rot(v,k,a){const c=Math.cos(a),s=Math.sin(a),x=cross(k,v),d=dot(k,v)*(1-c);return [v[0]*c+x[0]*s+k[0]*d,v[1]*c+x[1]*s+k[1]*d,v[2]*c+x[2]*s+k[2]*d]}
// orthogonal part of a with respect to unit n
export const flat=(a,n)=>norm(add(a,n,-dot(a,n)));
const M=new Matrix4();
// quaternion whose local X,Y,Z are the given unit vectors
export function basisQ(x,y,z){M.makeBasis(v3(x),v3(y),v3(z));return new Quaternion().setFromRotationMatrix(M)}
// local +Y along dir, local +Z as close as possible to hint
export function aim(dir,hint){const y=norm(dir);let z=flat(hint,y);if(!isFinite(z[0])||len(z)<.5)z=flat([.3,.5,.8],y);return basisQ(cross(y,z),y,z)}
export const geo=(lat,lon)=>[Math.cos(lat*RAD)*Math.cos(lon*RAD),Math.sin(lat*RAD),-Math.cos(lat*RAD)*Math.sin(lon*RAD)];
export const east=lon=>[-Math.sin(lon*RAD),0,-Math.cos(lon*RAD)];
export function apply(q,a){const v=v3(a).applyQuaternion(q);return [v.x,v.y,v.z]}
// direction on a great circle, blend of two unit vectors
export function slerp(a,b,t){const d=clamp(dot(a,b),-1,1),o=Math.acos(d);if(o<1e-5)return b;if(o>3.13){const k=flat([.31,.53,.79],a);return t<.5?slerp(a,k,2*t):slerp(k,b,2*t-1)}const s=Math.sin(o);return norm(add(mul(a,Math.sin((1-t)*o)/s),b,Math.sin(t*o)/s))}
export function kepler(M,e){let E=M+e*Math.sin(M);for(let i=0;i<8;i++)E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));return E}
// position on an ellipse, f = fraction of the period from periapsis, p and q unit vectors
export function conic(a,e,f,p,q){const E=kepler(TAU*(f-Math.round(f)),e);return add(mul(p,a*(Math.cos(E)-e)),q,a*Math.sqrt(1-e*e)*Math.sin(E))}
// smooth zoom between two views (van Wijk and Nuij): separation u1, widths w0 and w1
export function zoomPath(u1,w0,w1,rho=1.25){
 if(u1<1e-9*Math.max(w0,w1)||u1<1e-12){const S=Math.log(w1/w0)/rho;return {S:Math.abs(S),at:s=>[s,w0*Math.exp(rho*S*s)]}}
 const r2=rho*rho,b0=(w1*w1-w0*w0+r2*r2*u1*u1)/(2*w0*r2*u1),b1=(w1*w1-w0*w0-r2*r2*u1*u1)/(2*w1*r2*u1);
 const r=b=>-Math.asinh(b),r0=r(b0),r1=r(b1),S=(r1-r0)/rho;
 return {S:Math.abs(S),at:s=>{const k=rho*S*s+r0;return [clamp(w0/(r2*u1)*(Math.cosh(r0)*Math.tanh(k)-Math.sinh(r0)),0,1),w0*Math.cosh(r0)/Math.cosh(k)]}}
}

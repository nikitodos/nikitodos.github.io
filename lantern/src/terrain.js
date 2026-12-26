// Mons Mouton terrain. Elevations: LRO LOLA LDEM_85S_10M (10 m), with the LROC stereo model NAC_DTM_NOBILE04 where it
// exists north of the base; 12 m grid over 18 km, 100 m grid over 45 km, metres above the grid origin, curvature included.
// Relief below 12 m (small craters, boulders) is illustrative.
import * as T from 'three';
import {unzlibSync} from 'three/addons/libs/fflate.module.js';
import {clamp} from './math.js';
let A=null,B=null,n=0,m=0,s=12,S=100,H=9216,K=22400;
function dec(b,o,n,k){const z=n*n,q=new Float32Array(z);for(let j=0,i=0;j<n;j++)for(let c=0;c<n;c++,i++){const u=b[o+i]|b[o+z+i]<<8,r=(u>>>1)^-(u&1);q[i]=r+(j&&c?q[i-1]+q[i-n]-q[i-n-1]:c?q[i-1]:j?q[i-n]:0)}if(k!==1)for(let i=0;i<z;i++)q[i]*=k;return q}
export async function loadTerrain(){const b=await (await fetch('assets/terrain.bin')).arrayBuffer(),v=new DataView(b);n=v.getUint32(4,true);m=v.getUint32(8,true);s=v.getFloat32(12,true);S=v.getFloat32(16,true);const r=unzlibSync(new Uint8Array(b,28));A=dec(r,0,n,.25);B=dec(r,2*n*n,m,1);H=(n-1)*s/2;K=(m-1)*S/2}
export const ready=()=>!!A;
const lin=(q,n,x,y)=>{x=clamp(x,0,n-1.001);y=clamp(y,0,n-1.001);const i=x|0,j=y|0,u=x-i,v=y-j,k=i+j*n;return (q[k]*(1-u)+q[k+1]*u)*(1-v)+(q[k+n]*(1-u)+q[k+n+1]*u)*v};
const cr=(a,b,c,d,t)=>b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)));
const cub=(q,n,x,y)=>{const i=x|0,j=y|0,u=x-i,v=y-j,r=k=>{const o=i+(j+k)*n;return cr(q[o-1],q[o],q[o+1],q[o+2],u)};return cr(r(-1),r(0),r(1),r(2),v)};
export function dem(x,z,smooth){if(!A)return 0;const e=Math.max(Math.abs(x),Math.abs(z));if(e<H-40){const f=smooth?cub(A,n,(x+H)/s,(z+H)/s):lin(A,n,(x+H)/s,(z+H)/s);if(e<H-700)return f;const w=clamp((H-40-e)/660);return f*w+lin(B,m,(x+K)/S,(z+K)/S)*(1-w)}return lin(B,m,(x+K)/S,(z+K)/S)}
// slope map for shading: r,g = dh/dx, dh/dz; b = lit by the Sun (terrain shadows); a = 1
let tx=null,px=null;export function slopeMap(){if(tx)return tx;const N=n-1;px=new Uint8Array(N*N*4);const e=g=>clamp(127.5+g*127.5/1.3,0,255);for(let j=0,k=0;j<N;j++)for(let i=0;i<N;i++,k+=4){const o=i+j*n,l=i?o-1:o,u=j?o-n:o;px[k]=e((A[o+1]-A[l])/(s*(i?2:1)));px[k+1]=e((A[o+n]-A[u])/(s*(j?2:1)));px[k+2]=px[k+3]=255}
 tx=new T.DataTexture(px,N,N,T.RGBAFormat);tx.generateMipmaps=true;tx.minFilter=T.LinearMipmapLinearFilter;tx.magFilter=T.LinearFilter;tx.anisotropy=8;tx.needsUpdate=true;return tx}
// sweep away from the Sun: a cell is dark when an earlier one casts its shadow above it; sun = local [east, up, south]
export function shade(sun){slopeMap();const N=n-1,[x,y,z]=sun,ax=Math.abs(x)>=Math.abs(z),h=Math.hypot(x,z),t=y/h,dx=ax?-Math.sign(x):-x/Math.abs(z),dz=ax?-z/Math.abs(x):-Math.sign(z),drop=Math.hypot(dx,dz)*s*t,soft=drop*1.6+1.5;let P=new Float32Array(N).fill(-1e9),Q=new Float32Array(N);const st=ax?dx:dz,c=ax?dz:dx;
 for(let a=0;a<N;a++){const p=st>0?a:N-1-a;for(let q=0;q<N;q++){const r=q-c,i=Math.floor(r),f=r-i;let v=-1e9;if(i>=0&&i<N-1)v=P[i]*(1-f)+P[i+1]*f;v-=drop;const o=ax?p+q*n:q+p*n,g=A[o];Q[q]=Math.max(v,g);px[(ax?p+q*N:q+p*N)*4+2]=255*(1-clamp((v-g)/soft))}[P,Q]=[Q,P]}
 tx.needsUpdate=true}
// the same test for single points: is the way to the Sun free?
export function sunlit(X,Z,sun){const [x,y,z]=sun,h=Math.hypot(x,z),t=y/h,ax=Math.abs(x)>=Math.abs(z),q=ax?Math.abs(x)/h:Math.abs(z)/h,d=s/q,drop=d*t,soft=drop*1.6+1.5,g=lin(A,n,(X+H)/s,(Z+H)/s);let m=-1e9;for(let k=1;k<2*n;k++){const a=X+x/h*d*k,b=Z+z/h*d*k;if(Math.max(Math.abs(a),Math.abs(b))>=H)break;const v=lin(A,n,(a+H)/s,(b+H)/s)-drop*k-g;if(v>m)m=v;if(m>soft)return 0}return 1-clamp(m/soft)}
export const lit=(x,z)=>{if(!px)return 1;const N=n-1,i=Math.round((x+H)/s),j=Math.round((z+H)/s);return i<0||j<0||i>=N||j>=N?1:px[(i+j*N)*4+2]/255};
export const half=()=>H;

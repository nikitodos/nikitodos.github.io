var Vu=Object.defineProperty;var Yp=(i,e,t)=>e in i?Vu(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Zp=(i,e)=>{for(var t in e)Vu(i,t,{get:e[t],enumerable:!0})};var en=(i,e,t)=>Yp(i,typeof e!="symbol"?e+"":e,t);var Ld=0,sh=1,Dd=2;var os=1,Nd=2,Ks=3,Gi=0,Yt=1,gt=2,ls=0,js=1,Si=2,rh=3,ah=4,Fd=5;var cs=100,Ud=101,Od=102,Bd=103,zd=104,kd=200,Gd=201,Vd=202,Hd=203,oh=204,lh=205,Wd=206,qd=207,Xd=208,$d=209,Yd=210,Zd=211,Jd=212,Kd=213,jd=214,xo=0,_o=1,yo=2,Us=3,bo=4,Mo=5,So=6,wo=7,rl=0,Qd=1,ef=2,oi=0,ch=1,hh=2,uh=3,aa=4,dh=5,fh=6,ph=7;var mh=300,wi=301,Vi=302,oa=303,la=304,_n=1e3,Qn=1001,To=1002,Ot=1003,al=1004;var gh=1005;var nn=1006,tf=1007;var hs=1008;var bn=1009,vh=1010,xh=1011,Qs=1012,ol=1013,$n=1014,Cn=1015,In=1016,ll=1017,cl=1018,us=1020,_h=35902,yh=35899,bh=1021,Mh=1022,Pn=1023,ni=1026,li=1027,hl=1028,ul=1029,Hi=1030,dl=1031;var fl=1033,ca=33776,ha=33777,ua=33778,da=33779,pl=35840,ml=35841,gl=35842,vl=35843,xl=36196,_l=37492,yl=37496,bl=37488,Ml=37489,fa=37490,Sl=37491,wl=37808,Tl=37809,Al=37810,El=37811,Rl=37812,Cl=37813,Il=37814,Pl=37815,Ll=37816,Dl=37817,Nl=37818,Fl=37819,Ul=37820,Ol=37821,Bl=36492,zl=36494,kl=36495,Gl=36283,Vl=36284,pa=36285,Hl=36286;var Er=2300,Ao=2301,go=2302,Xc=2303,$c=2400,Yc=2401,Zc=2402;var nf=3200;var ma=0,sf=1,Ti="",Vt="srgb",Rr="srgb-linear",Cr="linear",Rt="srgb";var vo=7680;var rf=519,af=512,of=513,lf=514,Sh=515,cf=516,hf=517,wh=518,Th=519,Ah=35044;var Eh="300 es",Dn=2e3,Os=2001;function Jp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Kp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Kp.Float16Array=Float16Array);function jp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uf(){let i=Ir("canvas");return i.style.display="block",i}var Hu={},Bs=null;function Pr(...i){let e="THREE."+i.shift();Bs?Bs("log",e,...i):console.log(e,...i)}function df(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=df(i);let e="THREE."+i.shift();if(Bs)Bs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=df(i);let e="THREE."+i.shift();if(Bs)Bs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ei(...i){let e=i.join(" ");e in Hu||(Hu[e]=!0,Ze(...i))}function ff(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var pf={[xo]:xo,[yo]:So,[bo]:bo,[Us]:Mo,[_o]:_o,[So]:yo,[wo]:wo,[Mo]:Us},ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vc=Math.PI/180,Eo=180/Math.PI;function Wi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function Qp(i,e){return(i%e+e)%e}function xc(i,e,t){return(1-t)*i+t*e}function Wl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ql(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function gf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Dh=class Dh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dh.prototype.isVector2=!0;var re=Dh,vn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==p){let g=l*u+c*f+h*p+d*x;g<0&&(u=-u,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),b=Math.sin(_);m=Math.sin(m*_)/b,o=Math.sin(o*_)/b,l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+x*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+x*o;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*d+l*f-c*u,e[t+1]=l*p+h*u+c*d-o*f,e[t+2]=c*p+h*f+o*u-l*d,e[t+3]=h*p-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nh=class Nh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _c.copy(this).projectOnVector(e),this.sub(_c)}reflect(e){return this.sub(_c.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nh.prototype.isVector3=!0;var D=Nh,_c=new D,Wu=new vn,Fh=class Fh{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],_=s[1],b=s[4],y=s[7],A=s[2],M=s[5],v=s[8];return r[0]=a*x+o*_+l*A,r[3]=a*g+o*b+l*M,r[6]=a*m+o*y+l*v,r[1]=c*x+h*_+d*A,r[4]=c*g+h*b+d*M,r[7]=c*m+h*y+d*v,r[2]=u*x+f*_+p*A,r[5]=u*g+f*b+p*M,r[8]=u*m+f*y+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=t*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=d*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yc.makeScale(e,t)),this}rotate(e){return ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yc.makeRotation(-e)),this}translate(e,t){return ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Fh.prototype.isMatrix3=!0;var et=Fh,yc=new et,qu=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xu=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function em(){let i={enabled:!0,workingColorSpace:Rr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Rt&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Rt&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?Cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Rr]:{primaries:e,whitePoint:n,transfer:Cr,toXYZ:qu,fromXYZ:Xu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:qu,fromXYZ:Xu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),i}var mt=em();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vs,Ro=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vs===void 0&&(vs=Ir("canvas")),vs.width=e.width,vs.height=e.height;let s=vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ir("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_i(t[n]/255)*255):t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tm=0,zs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Wi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(bc(s[a].image)):r.push(bc(s[a]))}else r=bc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function bc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var nm=0,Mc=new D,$t=class i extends ii{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Qn,s=Qn,r=nn,a=hs,o=Pn,l=bn,c=i.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Wi(),this.name="",this.source=new zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mc).x}get height(){return this.source.getSize(Mc).y}get depth(){return this.source.getSize(Mc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _n:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case To:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _n:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case To:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=mh;$t.DEFAULT_ANISOTROPY=1;var Uh=class Uh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=lt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(f+1)/2,A=(m+1)/2,M=(h+u)/4,v=(d+x)/4,S=(p+g)/4;return b>y&&b>A?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=v/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=S/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=v/r,s=S/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(d-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uh.prototype.isVector4=!0;var Nt=Uh,Co=class extends ii{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $t({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new zs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends Co{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Lr=class extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Io=class extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var sl=class sl{constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,p,x,g)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/xs.setFromMatrixColumn(e,0).length(),r=1/xs.setFromMatrixColumn(e,1).length(),a=1/xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,p=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;t[0]=u+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;t[0]=u-x*o,t[4]=-a*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,p=o*h,x=o*d;t[0]=l*h,t[4]=p*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=p*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+p,t[10]=u-x*d}else if(e.order==="XZY"){let u=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=a*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(im,e,sm)}lookAt(e,t,n){let s=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Pi.crossVectors(n,Sn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Pi.crossVectors(n,Sn)),Pi.normalize(),Na.crossVectors(Sn,Pi),s[0]=Pi.x,s[4]=Na.x,s[8]=Sn.x,s[1]=Pi.y,s[5]=Na.y,s[9]=Sn.y,s[2]=Pi.z,s[6]=Na.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],b=n[7],y=n[11],A=n[15],M=s[0],v=s[4],S=s[8],I=s[12],E=s[1],C=s[5],L=s[9],P=s[13],k=s[2],O=s[6],V=s[10],B=s[14],j=s[3],H=s[7],Q=s[11],me=s[15];return r[0]=a*M+o*E+l*k+c*j,r[4]=a*v+o*C+l*O+c*H,r[8]=a*S+o*L+l*V+c*Q,r[12]=a*I+o*P+l*B+c*me,r[1]=h*M+d*E+u*k+f*j,r[5]=h*v+d*C+u*O+f*H,r[9]=h*S+d*L+u*V+f*Q,r[13]=h*I+d*P+u*B+f*me,r[2]=p*M+x*E+g*k+m*j,r[6]=p*v+x*C+g*O+m*H,r[10]=p*S+x*L+g*V+m*Q,r[14]=p*I+x*P+g*B+m*me,r[3]=_*M+b*E+y*k+A*j,r[7]=_*v+b*C+y*O+A*H,r[11]=_*S+b*L+y*V+A*Q,r[15]=_*I+b*P+y*B+A*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],_=l*f-c*u,b=o*f-c*d,y=o*u-l*d,A=a*f-c*h,M=a*u-l*h,v=a*d-o*h;return t*(x*_-g*b+m*y)-n*(p*_-g*A+m*M)+s*(p*b-x*A+m*v)-r*(p*y-x*M+g*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],_=t*o-n*a,b=t*l-s*a,y=t*c-r*a,A=n*l-s*o,M=n*c-r*o,v=s*c-r*l,S=h*x-d*p,I=h*g-u*p,E=h*m-f*p,C=d*g-u*x,L=d*m-f*x,P=u*m-f*g,k=_*P-b*L+y*C+A*E-M*I+v*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/k;return e[0]=(o*P-l*L+c*C)*O,e[1]=(s*L-n*P-r*C)*O,e[2]=(x*v-g*M+m*A)*O,e[3]=(u*M-d*v-f*A)*O,e[4]=(l*E-a*P-c*I)*O,e[5]=(t*P-s*E+r*I)*O,e[6]=(g*y-p*v-m*b)*O,e[7]=(h*v-u*y+f*b)*O,e[8]=(a*L-o*E+c*S)*O,e[9]=(n*E-t*L-r*S)*O,e[10]=(p*M-x*y+m*_)*O,e[11]=(d*y-h*M-f*_)*O,e[12]=(o*I-a*C-l*S)*O,e[13]=(t*C-n*I+s*S)*O,e[14]=(x*b-p*A-g*_)*O,e[15]=(h*A-d*b+u*_)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,x=a*h,g=a*d,m=o*d,_=l*c,b=l*h,y=l*d,A=n.x,M=n.y,v=n.z;return s[0]=(1-(x+m))*A,s[1]=(f+y)*A,s[2]=(p-b)*A,s[3]=0,s[4]=(f-y)*M,s[5]=(1-(u+m))*M,s[6]=(g+_)*M,s[7]=0,s[8]=(p+b)*v,s[9]=(g-_)*v,s[10]=(1-(u+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=xs.set(s[0],s[1],s[2]).length(),o=xs.set(s[4],s[5],s[6]).length(),l=xs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Bn.copy(this);let c=1/a,h=1/o,d=1/l;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=d,Bn.elements[9]*=d,Bn.elements[10]*=d,t.setFromRotationMatrix(Bn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Dn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Dn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Os)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Dn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Dn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Os)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};sl.prototype.isMatrix4=!0;var dt=sl,xs=new D,Bn=new dt,im=new D(0,0,0),sm=new D(1,1,1),Pi=new D,Na=new D,Sn=new D,$u=new dt,Yu=new vn,si=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $u.makeRotationFromQuaternion(e),this.setFromRotationMatrix($u,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yu.setFromEuler(this),this.setFromQuaternion(Yu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rm=0,Zu=new D,_s=new vn,fi=new dt,Fa=new D,pr=new D,am=new D,om=new vn,Ju=new D(1,0,0),Ku=new D(0,1,0),ju=new D(0,0,1),Qu={type:"added"},lm={type:"removed"},ys={type:"childadded",child:null},Sc={type:"childremoved",child:null},wc=!0,Tc=!0,sn=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new si,n=new vn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new et}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=wc,this.matrixWorldAutoUpdate=Tc,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(Ju,e)}rotateY(e){return this.rotateOnAxis(Ku,e)}rotateZ(e){return this.rotateOnAxis(ju,e)}translateOnAxis(e,t){return Zu.copy(e).applyQuaternion(this.quaternion),this.position.add(Zu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ju,e)}translateY(e){return this.translateOnAxis(Ku,e)}translateZ(e){return this.translateOnAxis(ju,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fa.copy(e):Fa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(pr,Fa,this.up):fi.lookAt(Fa,pr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(fi),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qu),ys.child=e,this.dispatchEvent(ys),ys.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lm),Sc.child=e,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qu),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,e,am),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,om,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tc=e}};sn.DEFAULT_UP=new D(0,1,0);var wt=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},cm={type:"move"},ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},Ki={h:0,s:0,l:0};function Ac(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=Qp(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ac(a,r,e+1/3),this.g=Ac(a,r,e),this.b=Ac(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=vf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return mt.workingToColorSpace(hn.copy(this),e),Math.round(lt(hn.r*255,0,255))*65536+Math.round(lt(hn.g*255,0,255))*256+Math.round(lt(hn.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(hn.copy(this),t);let n=hn.r,s=hn.g,r=hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Vt){mt.workingToColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,s=hn.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(Ki),zn.s===0&&(zn.h=Ki.h),Ki.s===0&&(Ki.h=zn.h);let n=xc(zn.h,Ki.h,t),s=xc(zn.s,Ki.s,t),r=xc(zn.l,Ki.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Ye;Ye.NAMES=vf;var Fi=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ns=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},kn=new D,pi=new D,Ec=new D,mi=new D,bs=new D,Ms=new D,ed=new D,Rc=new D,Cc=new D,Ic=new D,Pc=new Nt,Lc=new Nt,Dc=new Nt,Gs=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),kn.subVectors(e,t),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){kn.subVectors(s,t),pi.subVectors(n,t),Ec.subVectors(e,t);let a=kn.dot(kn),o=kn.dot(pi),l=kn.dot(Ec),c=pi.dot(pi),h=pi.dot(Ec),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Pc.setScalar(0),Lc.setScalar(0),Dc.setScalar(0),Pc.fromBufferAttribute(e,t),Lc.fromBufferAttribute(e,n),Dc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Pc,r.x),a.addScaledVector(Lc,r.y),a.addScaledVector(Dc,r.z),a}static isFrontFacing(e,t,n,s){return kn.subVectors(n,t),pi.subVectors(e,t),kn.cross(pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),kn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;bs.subVectors(s,n),Ms.subVectors(r,n),Rc.subVectors(e,n);let l=bs.dot(Rc),c=Ms.dot(Rc);if(l<=0&&c<=0)return t.copy(n);Cc.subVectors(e,s);let h=bs.dot(Cc),d=Ms.dot(Cc);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(bs,a);Ic.subVectors(e,r);let f=bs.dot(Ic),p=Ms.dot(Ic);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ms,o);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return ed.subVectors(r,s),o=(d-h)/(d-h+(f-p)),t.copy(s).addScaledVector(ed,o);let m=1/(g+x+u);return a=x*m,o=u*m,t.copy(n).addScaledVector(bs,a).addScaledVector(Ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Gn):Gn.fromBufferAttribute(r,a),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ua.copy(n.boundingBox)),Ua.applyMatrix4(e.matrixWorld),this.union(Ua)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(mr),Oa.subVectors(this.max,mr),Ss.subVectors(e.a,mr),ws.subVectors(e.b,mr),Ts.subVectors(e.c,mr),!Nc(hm,Ss,ws,Ts,Oa)))return!1;Li.subVectors(ws,Ss),Di.subVectors(Ts,ws),ji.subVectors(Ss,Ts);let t=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-ji.z,ji.y,Li.z,0,-Li.x,Di.z,0,-Di.x,ji.z,0,-ji.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-ji.y,ji.x,0];return Nc(t,Ss,ws,Ts,Oa)?(Ba.crossVectors(Li,Di),t=[Ba.x,Ba.y,Ba.z],Nc(t,Ss,ws,Ts,Oa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gi=[new D,new D,new D,new D,new D,new D,new D,new D],Gn=new D,Ua=new Nn,Ss=new D,ws=new D,Ts=new D,Li=new D,Di=new D,ji=new D,mr=new D,Oa=new D,Ba=new D,Qi=new D,hm=[1,0,0,0,1,0,0,0,1];function Nc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Qi.fromArray(i,r);let o=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),l=e.dot(Qi),c=t.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Wt=new D,za=new re,um=0,tn=class extends ii{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:um++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ah,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=e!==void 0?ql(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)za.fromBufferAttribute(this,t),za.applyMatrix3(e),this.setXY(t,za.x,za.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gf(e,this.array)}};var Nr=class extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fr=class extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Fe=class extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}},dm=new Nn,gr=new D,Fc=new D,Fn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):dm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gr.subVectors(e,this.center);let t=gr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(gr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gr.copy(e.center).add(Fc)),this.expandByPoint(gr.copy(e.center).sub(Fc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fm=0,Ln=new dt,Uc=new sn,As=new D,wn=new Nn,vr=new Nn,Kn=new D,ka=new D,Ga=new D,ct=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jp(e)?Fr:Nr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return Uc.lookAt(e),Uc.updateMatrix(),this.applyMatrix4(Uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Fe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(ka.addVectors(this.boundingBox.min,wn.min),Ga.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(ka),this.boundingBox.expandByPoint(Ga)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];vr.setFromBufferAttribute(o),this.morphTargetsRelative?(ka.addVectors(wn.min,vr.min),Ga.addVectors(wn.max,vr.max),wn.expandByPoint(ka),wn.expandByPoint(Ga)):(wn.expandByPoint(vr.min),wn.expandByPoint(vr.max))}wn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Kn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Kn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Kn.fromBufferAttribute(o,c),l&&(As.fromBufferAttribute(e,c),Kn.add(As)),s=Math.max(s,n.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new D,l[I]=new D;let h=new D,d=new D,u=new D,f=new re,p=new re,x=new re,g=new D,m=new D;function _(I,E,C){c[I]=c[E]=c[C]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,C),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,E),x.fromBufferAttribute(r,C),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(L),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(L),o[I].add(g),o[E].add(g),o[C].add(g),l[I].add(m),l[E].add(m),l[C].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,E=b.length;I<E;++I){let C=b[I],L=C.start,P=C.count;for(let k=L,O=Math.min(e.count,L+P);k<O;k+=3)_(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let y=new D,A=new D,M=new D,v=new D;function S(I){M.fromBufferAttribute(s,I),v.copy(M);let E=o[I];y.copy(E),y.sub(M.multiplyScalar(M.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),A.crossVectors(v,E);let L=A.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,L)}for(let I=0,E=n.count;I<E;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kn.fromBufferAttribute(e,t),Kn.normalize(),e.setXYZ(t,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new tn(u,h,d)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Po=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ah,this.updateRanges=[],this.version=0,this.uuid=Wi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=td(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=td(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function td(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Wi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var gn=new D,Ur=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ql(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Pr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Pr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gf(e,this.data.array)}},Oc=new D,pm=new D,mm=new et,Vn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Oc.subVectors(n,t).cross(pm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Oc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||mm.getNormalMatrix(e),s=this.coplanarPoint(Oc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},gm=0,An=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Wi(),this.name="",this.type="Material",this.blending=js,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oh,this.blendDst=lh,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vo,this.stencilZFail=vo,this.stencilZPass=vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Vn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Vs=class extends An{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Es,xr=new D,Rs=new D,Cs=new D,Is=new re,_r=new re,xf=new dt,Va=new D,yr=new D,Ha=new D,nd=new re,Bc=new re,id=new re,Or=class extends sn{constructor(e=new Vs){if(super(),this.isSprite=!0,this.type="Sprite",Es===void 0){Es=new ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Po(t,5);Es.setIndex([0,1,2,0,2,3]),Es.setAttribute("position",new Ur(n,3,0,!1)),Es.setAttribute("uv",new Ur(n,2,3,!1))}this.geometry=Es,this.material=e,this.center=new re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rs.setFromMatrixScale(this.matrixWorld),xf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Cs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rs.multiplyScalar(-Cs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Wa(Va.set(-.5,-.5,0),Cs,a,Rs,s,r),Wa(yr.set(.5,-.5,0),Cs,a,Rs,s,r),Wa(Ha.set(.5,.5,0),Cs,a,Rs,s,r),nd.set(0,0),Bc.set(1,0),id.set(1,1);let o=e.ray.intersectTriangle(Va,yr,Ha,!1,xr);if(o===null&&(Wa(yr.set(-.5,.5,0),Cs,a,Rs,s,r),Bc.set(0,1),o=e.ray.intersectTriangle(Va,Ha,yr,!1,xr),o===null))return;let l=e.ray.origin.distanceTo(xr);l<e.near||l>e.far||t.push({distance:l,point:xr.clone(),uv:Gs.getInterpolation(xr,Va,yr,Ha,nd,Bc,id,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Wa(i,e,t,n,s,r){Is.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(_r.x=r*Is.x-s*Is.y,_r.y=s*Is.x+r*Is.y):_r.copy(Is),i.copy(e),i.x+=_r.x,i.y+=_r.y,i.applyMatrix4(xf)}var vi=new D,zc=new D,qa=new D,Xa=new D,Hs=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){zc.copy(e).add(t).multiplyScalar(.5),qa.copy(t).sub(e).normalize(),Xa.copy(this.origin).sub(zc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(qa),o=Xa.dot(this.direction),l=-Xa.dot(qa),c=Xa.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(zc).addScaledVector(qa,u),f}intersectSphere(e,t){if(e.radius<0)return null;vi.subVectors(e.center,this.origin);let n=vi.dot(this.direction),s=vi.dot(vi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,g=t.z-a.z,m=n.x-a.x,_=n.y-a.y,b=n.z-a.z,y=Math.abs(l),A=Math.abs(c),M=Math.abs(h),v,S,I,E,C,L,P,k,O,V,B,j;if(y>=A&&y>=M?(I=l,L=d,O=p,j=m,l>=0?(v=c,S=h,E=u,C=f,P=x,k=g,V=_,B=b):(v=h,S=c,E=f,C=u,P=g,k=x,V=b,B=_)):A>=M?(I=c,L=u,O=x,j=_,c>=0?(v=h,S=l,E=f,C=d,P=g,k=p,V=b,B=m):(v=l,S=h,E=d,C=f,P=p,k=g,V=m,B=b)):(I=h,L=f,O=g,j=b,h>=0?(v=l,S=c,E=d,C=u,P=p,k=x,V=m,B=_):(v=c,S=l,E=u,C=d,P=x,k=p,V=_,B=m)),I===0)return null;let H=v/I,Q=S/I,me=1/I,G=E-H*L,K=C-Q*L,z=P-H*O,J=k-Q*O,oe=V-H*j,we=B-Q*j,de=oe*J-we*z,Le=G*we-K*oe,Ct=z*K-J*G;if(s){if(de<0||Le<0||Ct<0)return null}else if((de<0||Le<0||Ct<0)&&(de>0||Le>0||Ct>0))return null;let He=de+Le+Ct;if(He===0)return null;let se=me*(de*L+Le*O+Ct*j);return(He>0?se<0:se>0)?null:this.at(se/He,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xn=class extends An{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sd=new dt,es=new Hs,$a=new Fn,rd=new D,Ya=new D,Za=new D,Ja=new D,ad=new D,od=new D,ld=new D,Ka=new re,ja=new re,Qa=new re,kc=new Nt,eo=new Nt,cd=new D,to=new D,tt=class extends sn{constructor(e=new ct,t=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){eo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(kc.fromBufferAttribute(a[c],t),o?eo.addScaledVector(kc,d):eo.addScaledVector(kc.sub(n),d))}n.add(eo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),es.copy(e.ray).recast(e.near),!($a.containsPoint(es.origin)===!1&&(es.intersectSphere($a,rd)===null||es.origin.distanceToSquared(rd)>(e.far-e.near)**2))&&(sd.copy(r).invert(),es.copy(e.ray).applyMatrix4(sd),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,A=b;y<A;y+=3){let M=o.getX(y),v=o.getX(y+1),S=o.getX(y+2);s=no(this,m,e,n,c,h,d,M,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=o.getX(g),b=o.getX(g+1),y=o.getX(g+2);s=no(this,a,e,n,c,h,d,_,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,A=b;y<A;y+=3){let M=y,v=y+1,S=y+2;s=no(this,m,e,n,c,h,d,M,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=g,b=g+1,y=g+2;s=no(this,a,e,n,c,h,d,_,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function vm(i,e,t,n,s,r,a,o){let l;if(e.side===Yt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Gi,o),l===null)return null;to.copy(o),to.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(to);return c<t.near||c>t.far?null:{distance:c,point:to.clone(),object:i}}function no(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ya),i.getVertexAttribute("position",l,Za),i.getVertexAttribute("position",c,Ja);let h=vm(i,e,t,n,Ya,Za,Ja,cd);if(h){let d=new D;Gs.getBarycoord(cd,Ya,Za,Ja,d),s&&(i.getVertexAttribute("uv",o,Ka),i.getVertexAttribute("uv",l,ja),i.getVertexAttribute("uv",c,Qa),h.uv=new re().addScaledVector(Ka,d.x).addScaledVector(ja,d.y).addScaledVector(Qa,d.z)),r&&(i.getVertexAttribute("uv1",o,Ka),i.getVertexAttribute("uv1",l,ja),i.getVertexAttribute("uv1",c,Qa),h.uv1=new re().addScaledVector(Ka,d.x).addScaledVector(ja,d.y).addScaledVector(Qa,d.z)),a&&(i.getVertexAttribute("normal",o,ad),i.getVertexAttribute("normal",l,od),i.getVertexAttribute("normal",c,ld),h.normal=new D().addScaledVector(ad,d.x).addScaledVector(od,d.y).addScaledVector(ld,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};Gs.getNormal(Ya,Za,Ja,u.normal),h.face=u,h.barycoord=d}return h}var is=class extends $t{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ot,h=Ot,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Br=class extends tn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ps=new dt,hd=new dt,io=[],ud=new Nn,xm=new dt,br=new tt,Mr=new Fn,Hn=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Br(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),ud.copy(e.boundingBox).applyMatrix4(Ps),this.boundingBox.union(ud)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),Mr.copy(e.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(Mr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(n),e.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ps),hd.multiplyMatrices(n,Ps),br.matrixWorld=hd,br.raycast(e,io);for(let a=0,o=io.length;a<o;a++){let l=io[a];l.instanceId=r,l.object=this,t.push(l)}io.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new is(new Float32Array(s*this.count),s,this.count,hl,Cn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ts=new Fn,_m=new re(.5,.5),so=new D,Ui=class{constructor(e=new Vn,t=new Vn,n=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],b=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,m-p,A-_).normalize(),s[1].setComponents(c+a,f+h,m+p,A+_).normalize(),s[2].setComponents(c+o,f+d,m+x,A+b).normalize(),s[3].setComponents(c-o,f-d,m-x,A-b).normalize(),n)s[4].setComponents(l,u,g,y).normalize(),s[5].setComponents(c-l,f-u,m-g,A-y).normalize();else if(s[4].setComponents(c-l,f-u,m-g,A-y).normalize(),t===Dn)s[5].setComponents(c+l,f+u,m+g,A+y).normalize();else if(t===Os)s[5].setComponents(l,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);let t=_m.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(so.x=s.normal.x>0?e.max.x:e.min.x,so.y=s.normal.y>0?e.max.y:e.min.y,so.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(so)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dd=new dt,Lo=class i{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];dd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ui),n[s].setFromProjectionMatrix(dd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ui),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ss=class extends An{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Do=new D,No=new D,fd=new dt,Sr=new Hs,ro=new Fn,Gc=new D,pd=new D,Ws=class extends sn{constructor(e=new ct,t=new ss){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Do.fromBufferAttribute(t,s-1),No.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Do.distanceTo(No);e.setAttribute("lineDistance",new Fe(n,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(s),ro.radius+=r,e.ray.intersectsSphere(ro)===!1)return;fd.copy(s).invert(),Sr.copy(e.ray).applyMatrix4(fd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=h.getX(x),_=h.getX(x+1),b=ao(this,e,Sr,l,m,_,x);b&&t.push(b)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=ao(this,e,Sr,l,x,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=ao(this,e,Sr,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=ao(this,e,Sr,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ao(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Do.fromBufferAttribute(o,s),No.fromBufferAttribute(o,r),t.distanceSqToSegment(Do,No,Gc,pd)>n)return;Gc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Gc);if(!(c<e.near||c>e.far))return{distance:c,point:pd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var md=new D,gd=new D,Fo=class extends Ws{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)md.fromBufferAttribute(t,s),gd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+md.distanceTo(gd);e.setAttribute("lineDistance",new Fe(n,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var qs=class extends An{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vd=new dt,Jc=new Hs,oo=new Fn,lo=new D,zr=class extends sn{constructor(e=new ct,t=new qs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(s),oo.radius+=r,e.ray.intersectsSphere(oo)===!1)return;vd.copy(s).invert(),Jc.copy(e.ray).applyMatrix4(vd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,x=f;p<x;p++){let g=c.getX(p);lo.fromBufferAttribute(d,g),xd(lo,g,l,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,x=f;p<x;p++)lo.fromBufferAttribute(d,p),xd(lo,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xd(i,e,t,n,s,r,a){let o=Jc.distanceSqToPoint(i);if(o<t){let l=new D;Jc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var kr=class extends $t{constructor(e=[],t=wi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yn=class extends $t{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends $t{constructor(e,t,n=$n,s,r,a,o=Ot,l=Ot,c,h=ni,d=1){if(h!==ni&&h!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Gr=class extends yi{constructor(e,t=$n,n=wi,s,r,a=Ot,o=Ot,l,c=ni){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Vr=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Bt=class i extends ct{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(d,2));function p(x,g,m,_,b,y,A,M,v,S,I){let E=y/v,C=A/S,L=y/2,P=A/2,k=M/2,O=v+1,V=S+1,B=0,j=0,H=new D;for(let Q=0;Q<V;Q++){let me=Q*C-P;for(let G=0;G<O;G++){let K=G*E-L;H[x]=K*_,H[g]=me*b,H[m]=k,c.push(H.x,H.y,H.z),H[x]=0,H[g]=0,H[m]=M>0?1:-1,h.push(H.x,H.y,H.z),d.push(G/v),d.push(1-Q/S),B+=1}}for(let Q=0;Q<S;Q++)for(let me=0;me<v;me++){let G=u+me+O*Q,K=u+me+O*(Q+1),z=u+(me+1)+O*(Q+1),J=u+(me+1)+O*Q;l.push(G,K,J),l.push(K,z,J),j+=6}o.addGroup(f,j,I),f+=j,u+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Wn=class i extends ct{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,p=n*2+r,x=s+1,g=new D,m=new D;for(let _=0;_<=p;_++){let b=0,y=0,A=0,M=0;if(_<=n){let I=_/n,E=I*Math.PI/2;y=-h-e*Math.cos(E),A=e*Math.sin(E),M=-e*Math.cos(E),b=I*d}else if(_<=n+r){let I=(_-n)/r;y=-h+I*t,A=e,M=0,b=d+I*u}else{let I=(_-n-r)/n,E=I*Math.PI/2;y=h+e*Math.sin(E),A=e*Math.cos(E),M=e*Math.sin(E),b=d+u+I*d}let v=Math.max(0,Math.min(1,b/f)),S=0;_===0?S=-.5/s:_===p&&(S=.5/s);for(let I=0;I<=s;I++){let E=I/s,C=E*Math.PI*2,L=Math.sin(C),P=Math.cos(C);m.x=-A*P,m.y=y,m.z=A*L,o.push(m.x,m.y,m.z),g.set(-A*P,M,A*L),g.normalize(),l.push(g.x,g.y,g.z),c.push(E+S,v)}if(_>0){let I=(_-1)*x;for(let E=0;E<s;E++){let C=I+E,L=I+E+1,P=_*x+E,k=_*x+E+1;a.push(C,L,P),a.push(L,k,P)}}}this.setIndex(a),this.setAttribute("position",new Fe(o,3)),this.setAttribute("normal",new Fe(l,3)),this.setAttribute("uv",new Fe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},bi=class i extends ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new D,h=new re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Fe(a,3)),this.setAttribute("normal",new Fe(o,3)),this.setAttribute("uv",new Fe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},St=class i extends ct{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],g=n/2,m=0;_(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Fe(d,3)),this.setAttribute("normal",new Fe(u,3)),this.setAttribute("uv",new Fe(f,2));function _(){let y=new D,A=new D,M=0,v=(t-e)/n;for(let S=0;S<=r;S++){let I=[],E=S/r,C=E*(t-e)+e;for(let L=0;L<=s;L++){let P=L/s,k=P*l+o,O=Math.sin(k),V=Math.cos(k);A.x=C*O,A.y=-E*n+g,A.z=C*V,d.push(A.x,A.y,A.z),y.set(O,v,V).normalize(),u.push(y.x,y.y,y.z),f.push(P,1-E),I.push(p++)}x.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let E=x[I][S],C=x[I+1][S],L=x[I+1][S+1],P=x[I][S+1];(e>0||I!==0)&&(h.push(E,C,P),M+=3),(t>0||I!==r-1)&&(h.push(C,L,P),M+=3)}c.addGroup(m,M,0),m+=M}function b(y){let A=p,M=new re,v=new D,S=0,I=y===!0?e:t,E=y===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,g*E,0),u.push(0,E,0),f.push(.5,.5),p++;let C=p;for(let L=0;L<=s;L++){let k=L/s*l+o,O=Math.cos(k),V=Math.sin(k);v.x=I*V,v.y=g*E,v.z=I*O,d.push(v.x,v.y,v.z),u.push(0,E,0),M.x=O*.5+.5,M.y=V*.5*E+.5,f.push(M.x,M.y),p++}for(let L=0;L<s;L++){let P=A+L,k=C+L;y===!0?h.push(k,k+1,P):h.push(k+1,k,P),S+=3}c.addGroup(m,S,y===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Hr=class i extends St{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Uo=class i extends ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Fe(r,3)),this.setAttribute("normal",new Fe(r.slice(),3)),this.setAttribute("uv",new Fe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let b=new D,y=new D,A=new D;for(let M=0;M<t.length;M+=3)f(t[M+0],b),f(t[M+1],y),f(t[M+2],A),l(b,y,A,_)}function l(_,b,y,A){let M=A+1,v=[];for(let S=0;S<=M;S++){v[S]=[];let I=_.clone().lerp(y,S/M),E=b.clone().lerp(y,S/M),C=M-S;for(let L=0;L<=C;L++)L===0&&S===M?v[S][L]=I:v[S][L]=I.clone().lerp(E,L/C)}for(let S=0;S<M;S++)for(let I=0;I<2*(M-S)-1;I++){let E=Math.floor(I/2);I%2===0?(u(v[S][E+1]),u(v[S+1][E]),u(v[S][E])):(u(v[S][E+1]),u(v[S+1][E+1]),u(v[S+1][E]))}}function c(_){let b=new D;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(_),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let _=new D;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let y=g(_)/2/Math.PI+.5,A=m(_)/Math.PI+.5;a.push(y,1-A)}p(),d()}function d(){for(let _=0;_<a.length;_+=6){let b=a[_+0],y=a[_+2],A=a[_+4],M=Math.max(b,y,A),v=Math.min(b,y,A);M>.9&&v<.1&&(b<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,b){let y=_*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function p(){let _=new D,b=new D,y=new D,A=new D,M=new re,v=new re,S=new re;for(let I=0,E=0;I<r.length;I+=9,E+=6){_.set(r[I+0],r[I+1],r[I+2]),b.set(r[I+3],r[I+4],r[I+5]),y.set(r[I+6],r[I+7],r[I+8]),M.set(a[E+0],a[E+1]),v.set(a[E+2],a[E+3]),S.set(a[E+4],a[E+5]),A.copy(_).add(b).add(y).divideScalar(3);let C=g(A);x(M,E+0,_,C),x(v,E+2,b,C),x(S,E+4,y,C)}}function x(_,b,y,A){A<0&&_.x===1&&(a[b]=_.x-1),y.x===0&&y.z===0&&(a[b]=A/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new re:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new dt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(lt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(lt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Xs=class extends En{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Oo=class extends Xs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Rh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var _d=new D,yd=new D,Vc=new Rh,Hc=new Rh,Wc=new Rh,Bo=class extends En{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(yd.subVectors(s[0],s[1]).add(s[0]),c=yd);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(_d.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=_d),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Vc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,g),Hc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,g),Wc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Vc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Hc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Wc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Vc.calc(l),Hc.calc(l),Wc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function ym(i,e){let t=1-i;return t*t*e}function bm(i,e){return 2*(1-i)*i*e}function Mm(i,e){return i*i*e}function Tr(i,e,t,n){return ym(i,e)+bm(i,t)+Mm(i,n)}function Sm(i,e){let t=1-i;return t*t*t*e}function wm(i,e){let t=1-i;return 3*t*t*i*e}function Tm(i,e){return 3*(1-i)*i*i*e}function Am(i,e){return i*i*i*e}function Ar(i,e,t,n,s){return Sm(i,e)+wm(i,t)+Tm(i,n)+Am(i,s)}var Wr=class extends En{constructor(e=new re,t=new re,n=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ar(e,s.x,r.x,a.x,o.x),Ar(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zo=class extends En{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ar(e,s.x,r.x,a.x,o.x),Ar(e,s.y,r.y,a.y,o.y),Ar(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qr=class extends En{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends En{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xr=class extends En{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Tr(e,s.x,r.x,a.x),Tr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Go=class extends En{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Tr(e,s.x,r.x,a.x),Tr(e,s.y,r.y,a.y),Tr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$r=class extends En{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(bd(o,l.x,c.x,h.x,d.x),bd(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},Kc=Object.freeze({__proto__:null,ArcCurve:Oo,CatmullRomCurve3:Bo,CubicBezierCurve:Wr,CubicBezierCurve3:zo,EllipseCurve:Xs,LineCurve:qr,LineCurve3:ko,QuadraticBezierCurve:Xr,QuadraticBezierCurve3:Go,SplineCurve:$r}),Vo=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Kc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Yr=class extends Vo{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new qr(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Xr(this.currentPoint.clone(),new re(e,t),new re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Wr(this.currentPoint.clone(),new re(e,t),new re(n,s),new re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new $r(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Xs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},dn=class extends Yr{constructor(e){super(e),this.uuid=Wi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Yr().fromJSON(s))}return this}};function Em(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=_f(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Lm(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){let f=i[u],p=i[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Zr(r,a,t,o,l,c,0),a}function _f(i,e,t,n,s){let r;if(s===Hm(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Md(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Md(a/n|0,i[a],i[a+1],r);return r&&$s(r,r.next)&&(Kr(r),r=r.next),r}function rs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&($s(t,t.next)||kt(t.prev,t,t.next)===0)){if(Kr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Zr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Om(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Cm(i,n,s,r):Rm(i)){e.push(l.i,i.i,c.i),Kr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Im(rs(i),e),Zr(i,e,t,n,s,r,2)):a===2&&Pm(i,e,t,n,s,r):Zr(rs(i),e,t,n,s,r,1);break}}}function Rm(i){let e=i.prev,t=i,n=i.next;if(kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&wr(s,o,r,l,a,c,p.x,p.y)&&kt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Cm(i,e,t,n){let s=i.prev,r=i,a=i.next;if(kt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),x=Math.max(o,l,c),g=Math.max(h,d,u),m=jc(f,p,e,t,n),_=jc(x,g,e,t,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=m&&y&&y.z<=_;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&wr(o,h,l,d,c,u,b.x,b.y)&&kt(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&wr(o,h,l,d,c,u,y.x,y.y)&&kt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&wr(o,h,l,d,c,u,b.x,b.y)&&kt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&wr(o,h,l,d,c,u,y.x,y.y)&&kt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Im(i,e){let t=i;do{let n=t.prev,s=t.next.next;!$s(n,s)&&bf(n,t,t.next,s)&&Jr(n,s)&&Jr(s,n)&&(e.push(n.i,t.i,s.i),Kr(t),Kr(t.next),t=i=s),t=t.next}while(t!==i);return rs(t)}function Pm(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&km(a,o)){let l=Mf(a,o);a=rs(a,a.next),l=rs(l,l.next),Zr(a,e,t,n,s,r,0),Zr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Lm(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=_f(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(zm(c))}s.sort(Dm);for(let r=0;r<s.length;r++)t=Nm(s[r],t);return t}function Dm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Nm(i,e){let t=Fm(i,e);if(!t)return e;let n=Mf(t,i);return rs(n,n.next),rs(t,t.next)}function Fm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if($s(i,t))return t;do{if($s(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&yf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Jr(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Um(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Um(i,e){return kt(i.prev,i,e.prev)<0&&kt(e.next,i,i.next)<0}function Om(i,e,t,n){let s=i;do s.z===0&&(s.z=jc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Bm(s)}function Bm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function jc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function zm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function yf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function wr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&yf(i,e,t,n,s,r,a,o)}function km(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Gm(i,e)&&(Jr(i,e)&&Jr(e,i)&&Vm(i,e)&&(kt(i.prev,i,e.prev)||kt(i,e.prev,e))||$s(i,e)&&kt(i.prev,i,i.next)>0&&kt(e.prev,e,e.next)>0)}function kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function $s(i,e){return i.x===e.x&&i.y===e.y}function bf(i,e,t,n){let s=ho(kt(i,e,t)),r=ho(kt(i,e,n)),a=ho(kt(t,n,i)),o=ho(kt(t,n,e));return!!(s!==r&&a!==o||s===0&&co(i,t,e)||r===0&&co(i,n,e)||a===0&&co(t,i,n)||o===0&&co(t,e,n))}function co(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ho(i){return i>0?1:i<0?-1:0}function Gm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&bf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Jr(i,e){return kt(i.prev,i,i.next)<0?kt(i,e,i.next)>=0&&kt(i,i.prev,e)>=0:kt(i,e,i.prev)<0||kt(i,i.next,e)<0}function Vm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Mf(i,e){let t=Qc(i.i,i.x,i.y),n=Qc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Md(i,e,t,n){let s=Qc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Kr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Qc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hm(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var eh=class{static triangulate(e,t,n=2){return Em(e,t,n)}},ti=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Sd(e),wd(n,e);let a=e.length;t.forEach(Sd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,wd(n,t[l]);let o=eh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Sd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function wd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ri=class i extends ct{constructor(e=new dn([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Fe(s,3)),this.setAttribute("uv",new Fe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Wm,b,y=!1,A,M,v,S;if(m){b=m.getSpacedPoints(h),y=!0,u=!1;let Y=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(h,Y),M=new D,v=new D,S=new D}u||(g=0,f=0,p=0,x=0);let I=o.extractPoints(c),E=I.shape,C=I.holes;!ti.isClockWise(E)&&(E=E.reverse());for(let Y=0,le=C.length;Y<le;Y++){let fe=C[Y];ti.isClockWise(fe)&&(C[Y]=fe.reverse())}function P(Y){let fe=10000000000000001e-36,Ee=Y[0];for(let pe=1;pe<=Y.length;pe++){let Ge=pe%Y.length,Ne=Y[Ge],it=Ne.x-Ee.x,at=Ne.y-Ee.y,yt=it*it+at*at,F=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(Ee.x),Math.abs(Ee.y)),zt=fe*F*F;if(yt<=zt){Y.splice(Ge,1),pe--;continue}Ee=Ne}}P(E),C.forEach(P);let k=C.length,O=E;for(let Y=0;Y<k;Y++){let le=C[Y];E=E.concat(le)}function V(Y,le,fe){return le||Je("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(le,fe)}let B=E.length;function j(Y,le,fe){let Ee,pe,Ge,Ne=Y.x-le.x,it=Y.y-le.y,at=fe.x-Y.x,yt=fe.y-Y.y,F=Ne*Ne+it*it,zt=Ne*yt-it*at;if(Math.abs(zt)>Number.EPSILON){let qe=Math.sqrt(F),Tt=Math.sqrt(at*at+yt*yt),ge=le.x-it/qe,Pt=le.y+Ne/qe,We=fe.x-yt/Tt,$e=fe.y+at/Tt,R=((We-ge)*yt-($e-Pt)*at)/(Ne*yt-it*at);Ee=ge+Ne*R-Y.x,pe=Pt+it*R-Y.y;let w=Ee*Ee+pe*pe;if(w<=2)return new re(Ee,pe);Ge=Math.sqrt(w/2)}else{let qe=!1;Ne>Number.EPSILON?at>Number.EPSILON&&(qe=!0):Ne<-Number.EPSILON?at<-Number.EPSILON&&(qe=!0):Math.sign(it)===Math.sign(yt)&&(qe=!0),qe?(Ee=-it,pe=Ne,Ge=Math.sqrt(F)):(Ee=Ne,pe=it,Ge=Math.sqrt(F/2))}return new re(Ee/Ge,pe/Ge)}let H=[];for(let Y=0,le=O.length,fe=le-1,Ee=Y+1;Y<le;Y++,fe++,Ee++)fe===le&&(fe=0),Ee===le&&(Ee=0),H[Y]=j(O[Y],O[fe],O[Ee]);let Q=[],me,G=H.concat();for(let Y=0,le=k;Y<le;Y++){let fe=C[Y];me=[];for(let Ee=0,pe=fe.length,Ge=pe-1,Ne=Ee+1;Ee<pe;Ee++,Ge++,Ne++)Ge===pe&&(Ge=0),Ne===pe&&(Ne=0),me[Ee]=j(fe[Ee],fe[Ge],fe[Ne]);Q.push(me),G=G.concat(me)}let K;if(g===0)K=ti.triangulateShape(O,C);else{let Y=[],le=[];for(let fe=0;fe<g;fe++){let Ee=fe/g,pe=f*Math.cos(Ee*Math.PI/2),Ge=p*Math.sin(Ee*Math.PI/2)+x;for(let Ne=0,it=O.length;Ne<it;Ne++){let at=V(O[Ne],H[Ne],Ge);Le(at.x,at.y,-pe),Ee===0&&Y.push(at)}for(let Ne=0,it=k;Ne<it;Ne++){let at=C[Ne];me=Q[Ne];let yt=[];for(let F=0,zt=at.length;F<zt;F++){let qe=V(at[F],me[F],Ge);Le(qe.x,qe.y,-pe),Ee===0&&yt.push(qe)}Ee===0&&le.push(yt)}}K=ti.triangulateShape(Y,le)}let z=K.length,J=p+x;for(let Y=0;Y<B;Y++){let le=u?V(E[Y],G[Y],J):E[Y];y?(v.copy(A.normals[0]).multiplyScalar(le.x),M.copy(A.binormals[0]).multiplyScalar(le.y),S.copy(b[0]).add(v).add(M),Le(S.x,S.y,S.z)):Le(le.x,le.y,0)}for(let Y=1;Y<=h;Y++)for(let le=0;le<B;le++){let fe=u?V(E[le],G[le],J):E[le];y?(v.copy(A.normals[Y]).multiplyScalar(fe.x),M.copy(A.binormals[Y]).multiplyScalar(fe.y),S.copy(b[Y]).add(v).add(M),Le(S.x,S.y,S.z)):Le(fe.x,fe.y,d/h*Y)}for(let Y=g-1;Y>=0;Y--){let le=Y/g,fe=f*Math.cos(le*Math.PI/2),Ee=p*Math.sin(le*Math.PI/2)+x;for(let pe=0,Ge=O.length;pe<Ge;pe++){let Ne=V(O[pe],H[pe],Ee);Le(Ne.x,Ne.y,d+fe)}for(let pe=0,Ge=C.length;pe<Ge;pe++){let Ne=C[pe];me=Q[pe];for(let it=0,at=Ne.length;it<at;it++){let yt=V(Ne[it],me[it],Ee);y?Le(yt.x,yt.y+b[h-1].y,b[h-1].x+fe):Le(yt.x,yt.y,d+fe)}}}oe(),we();function oe(){let Y=s.length/3;if(u){let le=0,fe=B*le;for(let Ee=0;Ee<z;Ee++){let pe=K[Ee];Ct(pe[2]+fe,pe[1]+fe,pe[0]+fe)}le=h+g*2,fe=B*le;for(let Ee=0;Ee<z;Ee++){let pe=K[Ee];Ct(pe[0]+fe,pe[1]+fe,pe[2]+fe)}}else{for(let le=0;le<z;le++){let fe=K[le];Ct(fe[2],fe[1],fe[0])}for(let le=0;le<z;le++){let fe=K[le];Ct(fe[0]+B*h,fe[1]+B*h,fe[2]+B*h)}}n.addGroup(Y,s.length/3-Y,0)}function we(){let Y=s.length/3,le=0;de(O,le),le+=O.length;for(let fe=0,Ee=C.length;fe<Ee;fe++){let pe=C[fe];de(pe,le),le+=pe.length}n.addGroup(Y,s.length/3-Y,1)}function de(Y,le){let fe=Y.length;for(;--fe>=0;){let Ee=fe,pe=fe-1;pe<0&&(pe=Y.length-1);for(let Ge=0,Ne=h+g*2;Ge<Ne;Ge++){let it=B*Ge,at=B*(Ge+1),yt=le+Ee+it,F=le+pe+it,zt=le+pe+at,qe=le+Ee+at;He(yt,F,zt,qe)}}}function Le(Y,le,fe){l.push(Y),l.push(le),l.push(fe)}function Ct(Y,le,fe){se(Y),se(le),se(fe);let Ee=s.length/3,pe=_.generateTopUV(n,s,Ee-3,Ee-2,Ee-1);Te(pe[0]),Te(pe[1]),Te(pe[2])}function He(Y,le,fe,Ee){se(Y),se(le),se(Ee),se(le),se(fe),se(Ee);let pe=s.length/3,Ge=_.generateSideWallUV(n,s,pe-6,pe-3,pe-2,pe-1);Te(Ge[0]),Te(Ge[1]),Te(Ge[3]),Te(Ge[1]),Te(Ge[2]),Te(Ge[3])}function se(Y){s.push(l[Y*3+0]),s.push(l[Y*3+1]),s.push(l[Y*3+2])}function Te(Y){r.push(Y.x),r.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return qm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Kc[s.type]().fromJSON(s)),new i(n,e.options)}},Wm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new re(r,a),new re(o,l),new re(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new re(a,1-l),new re(c,1-d),new re(u,1-p),new re(x,1-m)]:[new re(o,1-l),new re(h,1-d),new re(f,1-p),new re(g,1-m)]}};function qm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ys=class i extends Uo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Mi=class i extends ct{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=lt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new D,u=new re,f=new D,p=new D,x=new D,g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let _=0;_<=t;_++){let b=n+_*h*s,y=Math.sin(b),A=Math.cos(b);for(let M=0;M<=e.length-1;M++){d.x=e[M].x*y,d.y=e[M].y,d.z=e[M].x*A,a.push(d.x,d.y,d.z),u.x=_/t,u.y=M/(e.length-1),o.push(u.x,u.y);let v=l[3*M+0]*y,S=l[3*M+1],I=l[3*M+0]*A;c.push(v,S,I)}}for(let _=0;_<t;_++)for(let b=0;b<e.length-1;b++){let y=b+_*e.length,A=y,M=y+e.length,v=y+e.length+1,S=y+1;r.push(A,M,S),r.push(v,S,M)}this.setIndex(r),this.setAttribute("position",new Fe(a,3)),this.setAttribute("uv",new Fe(o,2)),this.setAttribute("normal",new Fe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var ai=class i extends ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let _=m*u-a;for(let b=0;b<c;b++){let y=b*d-r;p.push(y,-_,0),x.push(0,0,1),g.push(b/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let b=_+c*m,y=_+c*(m+1),A=_+1+c*(m+1),M=_+1+c*m;f.push(b,y,M),f.push(y,A,M)}this.setIndex(f),this.setAttribute("position",new Fe(p,3)),this.setAttribute("normal",new Fe(x,3)),this.setAttribute("uv",new Fe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Zs=class i extends ct{constructor(e=new dn([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Fe(s,3)),this.setAttribute("normal",new Fe(r,3)),this.setAttribute("uv",new Fe(a,2));function c(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,p=u.holes;ti.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let _=p[g];ti.isClockWise(_)===!0&&(p[g]=_.reverse())}let x=ti.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let _=p[g];f=f.concat(_)}for(let g=0,m=f.length;g<m;g++){let _=f[g];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let g=0,m=x.length;g<m;g++){let _=x[g],b=_[0]+d,y=_[1]+d,A=_[2]+d;n.push(b,y,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Xm(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Xm(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var qt=class i extends ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new D,u=new D,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],b=m/n,y=a+b*o,A=e*Math.cos(y),M=Math.sqrt(e*e-A*A),v=0;m===0&&a===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let I=S/t,E=s+I*r;d.x=-M*Math.cos(E),d.y=A,d.z=M*Math.sin(E),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(I+v,1-b),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let b=h[m][_+1],y=h[m][_],A=h[m+1][_],M=h[m+1][_+1];(m!==0||a>0)&&f.push(b,y,M),(m!==n-1||l<Math.PI)&&f.push(y,A,M)}this.setIndex(f),this.setAttribute("position",new Fe(p,3)),this.setAttribute("normal",new Fe(x,3)),this.setAttribute("uv",new Fe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qn=class i extends ct{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new D,f=new D,p=new D;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=s;m++){let _=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(_),f.y=(e+t*Math.cos(g))*Math.sin(_),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(m/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,_=(s+1)*(x-1)+g-1,b=(s+1)*(x-1)+g,y=(s+1)*x+g;l.push(m,_,y),l.push(_,b,y)}this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var jr=class extends An{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ye(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function ds(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Td(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Td(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function fn(i){let e={};for(let t=0;t<i.length;t++){let n=ds(i[t]);for(let s in n)e[s]=n[s]}return e}function Td(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $m(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ch(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Sf={clone:ds,merge:fn},Ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends An{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ym,this.fragmentShader=Zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ds(e.uniforms),this.uniformsGroups=$m(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[n].value=new re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new dt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ho=class extends rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xn=class extends An{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Oi=class extends An{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=rl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wo=class extends An{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qo=class extends An{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ls(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function uo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Bi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xo=class extends Bi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$c,endingEnd:$c}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yc:r=e,o=2*t-n;break;case Zc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yc:a=e,l=2*n-t;break;case Zc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,_=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,b=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+_*a[c+A]+b*a[l+A]+y*a[d+A];return r}},$o=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Yo=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zo=class extends Bi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-t)/(s-t),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let u=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=f*u+p*2,_=d[m],b=d[m+1],y=e*u+p*2,A=h[y],M=h[y+1],v=Km(n,t,_,A,s);r[p]=wf(v,x,b,M,g)}return r}};function wf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Jm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Km(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=wf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Jm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Rn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ls(t,this.TimeBufferType),this.values=Ls(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ls(e.times,Array),values:Ls(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),uo(e.settings)&&(n.settings={inTangents:Ls(e.settings.inTangents,Array),outTangents:Ls(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Zo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Er:t=this.InterpolantFactoryMethodDiscrete;break;case Ao:t=this.InterpolantFactoryMethodLinear;break;case go:t=this.InterpolantFactoryMethodSmooth;break;case Xc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return Ao;case this.InterpolantFactoryMethodSmooth:return go;case this.InterpolantFactoryMethodBezier:return Xc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;uo(this.settings)&&(Ad(this.settings.inTangents,e),Ad(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;uo(this.settings)&&(Ed(this.settings.inTangents,e),Ed(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&jp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===go,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=t[d+p];if(x!==t[u+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,uo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ad(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ed(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Ao;var zi=class extends Rn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Er;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Jo.prototype.ValueTypeName="color";var Ko=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Ko.prototype.ValueTypeName="number";var jo=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)vn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Qr=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new jo(this.times,this.values,this.getValueSize(),e)}};Qr.prototype.ValueTypeName="quaternion";Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends Rn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Er;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Qo.prototype.ValueTypeName="vector";var el=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tf=new el,tl=class{constructor(e){this.manager=e!==void 0?e:Tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ea=class extends sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ta=class extends ea{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},qc=new dt,Rd=new D,Cd=new D,nl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Rd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rd),Cd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){qc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(qc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Os||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(qc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fo=new D,po=new vn,jn=new D,na=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fo,po,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fo,po,jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(fo,po,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fo,po,jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ni=new D,Id=new re,Pd=new re,un=class extends na{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Eo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Eo*2*Math.atan(Math.tan(vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,Id,Pd),t.subVectors(Pd,Id)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var as=class extends na{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},th=class extends nl{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ia=class extends ea{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new th}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ds=-90,Ns=1,Js=class extends sn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Ds,Ns,e,t);s.layers=this.layers,this.add(s);let r=new un(Ds,Ns,e,t);r.layers=this.layers,this.add(r);let a=new un(Ds,Ns,e,t);a.layers=this.layers,this.add(a);let o=new un(Ds,Ns,e,t);o.layers=this.layers,this.add(o);let l=new un(Ds,Ns,e,t);l.layers=this.layers,this.add(l);let c=new un(Ds,Ns,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},il=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ih="\\[\\]\\.:\\/",jm=new RegExp("["+Ih+"]","g"),Ph="[^"+Ih+"]",Qm="[^"+Ih.replace("\\.","")+"]",e0=/((?:WC+[\/:])*)/.source.replace("WC",Ph),t0=/(WCOD+)?/.source.replace("WCOD",Qm),n0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ph),i0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ph),s0=new RegExp("^"+e0+t0+n0+i0+"$"),r0=["material","materials","bones","map"],mo=["__proto__","constructor","prototype"],nh=class{constructor(e,t,n){let s=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jm,"")}static parseTrackName(e){let t=s0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);r0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(mo.includes(n)||mo.includes(t.objectIndex)||mo.includes(s)||mo.includes(r)){Je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=nh;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jy=new Float32Array(1);var Oh=class Oh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Oh.prototype.isMatrix2=!0;var ih=Oh;var sa=class extends Fo{constructor(e=10,t=10,n=4473924,s=8947848){n=new Ye(n),s=new Ye(s);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let u=0,f=0,p=-o;u<=t;u++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let x=u===r?n:s;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}let h=new ct;h.setAttribute("position",new Fe(l,3)),h.setAttribute("color",new Fe(c,3));let d=new ss({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var xi=a0();function a0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function o0(i){Math.abs(i)>65504&&Ze("DataUtils.toHalfFloat(): Value out of range."),i=lt(i,-65504,65504),xi.floatView[0]=i;let e=xi.uint32View[0],t=e>>23&511;return xi.baseTable[t]+((e&8388607)>>xi.shiftTable[t])}function l0(i){let e=i>>10;return xi.uint32View[0]=xi.mantissaTable[xi.offsetTable[e]+(i&1023)]+xi.exponentTable[e],xi.floatView[0]}var ra=class{static toHalfFloat(e){return o0(e)}static fromHalfFloat(e){return l0(e)}};function Lh(i,e,t,n){let s=c0(n);switch(t){case bh:return i*e;case hl:return i*e/s.components*s.byteLength;case ul:return i*e/s.components*s.byteLength;case Hi:return i*e*2/s.components*s.byteLength;case dl:return i*e*2/s.components*s.byteLength;case Mh:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case fl:return i*e*4/s.components*s.byteLength;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ua:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:case vl:return Math.max(i,16)*Math.max(e,8)/4;case pl:case gl:return Math.max(i,8)*Math.max(e,8)/2;case xl:case _l:case bl:case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yl:case fa:case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Bl:case zl:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Gl:case Vl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case pa:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function c0(i){switch(i){case bn:case vh:return{byteLength:1,components:1};case Qs:case xh:case In:return{byteLength:2,components:1};case ll:case cl:return{byteLength:2,components:4};case $n:case ol:case Cn:return{byteLength:4,components:1};case _h:case yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $f(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function u0(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let x=u[f],g=u[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let g=u[p];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var d0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,p0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,_0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,b0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,T0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,A0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,F0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,U0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G0="gl_FragColor = linearToOutputTexel( gl_FragColor );",V0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,X0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Y0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ng=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,ig=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,cg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,hg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ug=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,bg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Rg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ng=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Jg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Qg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ev=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,tv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,rv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,av=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,hv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,xv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_v=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,yv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Av=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ev=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Iv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Lv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Dv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Uv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ov=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,kv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ht={alphahash_fragment:d0,alphahash_pars_fragment:f0,alphamap_fragment:p0,alphamap_pars_fragment:m0,alphatest_fragment:g0,alphatest_pars_fragment:v0,aomap_fragment:x0,aomap_pars_fragment:_0,batching_pars_vertex:y0,batching_vertex:b0,begin_vertex:M0,beginnormal_vertex:S0,bsdfs:w0,iridescence_fragment:T0,bumpmap_pars_fragment:A0,clipping_planes_fragment:E0,clipping_planes_pars_fragment:R0,clipping_planes_pars_vertex:C0,clipping_planes_vertex:I0,color_fragment:P0,color_pars_fragment:L0,color_pars_vertex:D0,color_vertex:N0,common:F0,defaultnormal_vertex:U0,displacementmap_pars_vertex:O0,displacementmap_vertex:B0,emissivemap_fragment:z0,emissivemap_pars_fragment:k0,colorspace_fragment:G0,colorspace_pars_fragment:V0,envmap_fragment:H0,envmap_common_pars_fragment:W0,envmap_pars_fragment:q0,envmap_pars_vertex:X0,envmap_physical_pars_fragment:ig,envmap_vertex:$0,fog_vertex:Y0,fog_pars_vertex:Z0,fog_fragment:J0,fog_pars_fragment:K0,gradientmap_pars_fragment:j0,lightmap_pars_fragment:Q0,lights_lambert_fragment:eg,lights_lambert_pars_fragment:tg,lights_pars_begin:ng,lights_toon_fragment:sg,lights_toon_pars_fragment:rg,lights_phong_fragment:ag,lights_phong_pars_fragment:og,lights_physical_fragment:lg,lights_physical_pars_fragment:cg,lights_fragment_begin:hg,lights_fragment_maps:ug,lights_fragment_end:dg,lightprobes_pars_fragment:fg,logdepthbuf_fragment:pg,logdepthbuf_pars_fragment:mg,logdepthbuf_pars_vertex:gg,logdepthbuf_vertex:vg,map_fragment:xg,map_pars_fragment:_g,map_particle_fragment:yg,map_particle_pars_fragment:bg,metalnessmap_fragment:Mg,metalnessmap_pars_fragment:Sg,morphinstance_vertex:wg,morphcolor_vertex:Tg,morphnormal_vertex:Ag,morphtarget_pars_vertex:Eg,morphtarget_vertex:Rg,normal_fragment_begin:Cg,normal_fragment_maps:Ig,normal_pars_fragment:Pg,normal_pars_vertex:Lg,normal_vertex:Dg,normalmap_pars_fragment:Ng,clearcoat_normal_fragment_begin:Fg,clearcoat_normal_fragment_maps:Ug,clearcoat_pars_fragment:Og,iridescence_pars_fragment:Bg,opaque_fragment:zg,packing:kg,premultiplied_alpha_fragment:Gg,project_vertex:Vg,dithering_fragment:Hg,dithering_pars_fragment:Wg,roughnessmap_fragment:qg,roughnessmap_pars_fragment:Xg,shadowmap_pars_fragment:$g,shadowmap_pars_vertex:Yg,shadowmap_vertex:Zg,shadowmask_pars_fragment:Jg,skinbase_vertex:Kg,skinning_pars_vertex:jg,skinning_vertex:Qg,skinnormal_vertex:ev,specularmap_fragment:tv,specularmap_pars_fragment:nv,tonemapping_fragment:iv,tonemapping_pars_fragment:sv,transmission_fragment:rv,transmission_pars_fragment:av,uv_pars_fragment:ov,uv_pars_vertex:lv,uv_vertex:cv,worldpos_vertex:hv,background_vert:uv,background_frag:dv,backgroundCube_vert:fv,backgroundCube_frag:pv,cube_vert:mv,cube_frag:gv,depth_vert:vv,depth_frag:xv,distance_vert:_v,distance_frag:yv,equirect_vert:bv,equirect_frag:Mv,linedashed_vert:Sv,linedashed_frag:wv,meshbasic_vert:Tv,meshbasic_frag:Av,meshlambert_vert:Ev,meshlambert_frag:Rv,meshmatcap_vert:Cv,meshmatcap_frag:Iv,meshnormal_vert:Pv,meshnormal_frag:Lv,meshphong_vert:Dv,meshphong_frag:Nv,meshphysical_vert:Fv,meshphysical_frag:Uv,meshtoon_vert:Ov,meshtoon_frag:Bv,points_vert:zv,points_frag:kv,shadow_vert:Gv,shadow_frag:Vv,sprite_vert:Hv,sprite_frag:Wv},xa=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new kr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Bt(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:ls});r.uniforms.tEquirect.value=t;let a=new tt(s,r),o=t.minFilter;return t.minFilter===hs&&(t.minFilter=nn),new Js(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Yl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Js(1,10,null),this._boxMesh=new tt(new Bt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===wi||e.mapping===Vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ef(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Af(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ef(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Af(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Zl(i,e,t){return new xa(i,{minFilter:hs,generateMipmaps:e,type:In,colorSpace:Rr,depthBuffer:t})}function nr(i,e,t){return new rn({name:i,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:Yt,blending:ls,depthTest:!1,depthWrite:!1})}function Af(i){return nr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ef(i){return nr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var qv=256,Rf=256,Xv=512,kh=class{constructor(e){this._cubeMapGenerator=new Yl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Wl(6/r),16),qv),o=Math.min(2*a,Rf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Zl(a,!1,!1),n.texture.minFilter=nn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=$v());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===wi||e.mapping===Vi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Wl(s),Rf),Xv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function $v(){return nr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ie={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},hi={basic:{uniforms:fn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:fn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:fn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:fn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:fn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Ye(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:fn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:fn([Ie.points,Ie.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:fn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:fn([Ie.common,Ie.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:fn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:fn([Ie.sprite,Ie.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:fn([Ie.common,Ie.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:fn([Ie.lights,Ie.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};hi.physical={uniforms:fn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var Xl={r:0,b:0,g:0},Yv=new dt,Yf=new et;Yf.set(-1,0,0,0,1,0,0,0,1);function Zv(i,e,t,n,s,r){let a=new Ye(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function x(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let v=M.mapping;(v===wi||v===Vi||v===oa||v===la)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(A):M=e.get(M)}return M}function g(A){let M=A.background,v=f.get(A);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(A,v));let S=A.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==S){let I=M.image;if(!(I&&(M.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new kh(i)),v.renderTarget=p.fromTexture(M,S,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function m(A){let M=!1,v=x(A);v===null?b(a,o):v&&v.isColor&&(b(v,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(A,M){let v=x(M);v&&v.isCubeTexture?(c===void 0&&(c=new tt(new Bt(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:ds(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,I,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Yv.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yf),c.material.toneMapped=mt.getTransfer(v.colorSpace)!==Rt,(h!==v||d!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new tt(new ai(2,2),new rn({name:"BackgroundMaterial",uniforms:ds(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=mt.getTransfer(v.colorSpace)!==Rt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function b(A,M){A.getRGB(Xl,Ch(i)),t.buffers.color.setClear(Xl.r,Xl.g,Xl.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,M=1){a.set(A),o=M,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,b(a,o)},render:m,addToRenderList:_,dispose:y}}function Jv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(C,L,P,k,O){let V=!1,B=d(C,k,P,L);r!==B&&(r=B,c(r.object)),V=f(C,k,P,O),V&&p(C,k,P,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,y(C,L,P,k),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function d(C,L,P,k){let O=k.wireframe===!0,V=n[L.id];V===void 0&&(V={},n[L.id]=V);let B=C.isInstancedMesh===!0?C.id:0,j=V[B];j===void 0&&(j={},V[B]=j);let H=j[P.id];H===void 0&&(H={},j[P.id]=H);let Q=H[O];return Q===void 0&&(Q=u(l()),H[O]=Q),Q}function u(C){let L=[],P=[],k=[];for(let O=0;O<t;O++)L[O]=0,P[O]=0,k[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:k,object:C,attributes:{},index:null}}function f(C,L,P,k){let O=r.attributes,V=L.attributes,B=0,j=P.getAttributes();for(let H in j)if(j[H].location>=0){let me=O[H],G=V[H];if(G===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(G=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(G=C.instanceColor)),me===void 0||me.attribute!==G||G&&me.data!==G.data)return!0;B++}return r.attributesNum!==B||r.index!==k}function p(C,L,P,k){let O={},V=L.attributes,B=0,j=P.getAttributes();for(let H in j)if(j[H].location>=0){let me=V[H];me===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(me=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(me=C.instanceColor));let G={};G.attribute=me,me&&me.data&&(G.data=me.data),O[H]=G,B++}r.attributes=O,r.attributesNum=B,r.index=k}function x(){let C=r.newAttributes;for(let L=0,P=C.length;L<P;L++)C[L]=0}function g(C){m(C,0)}function m(C,L){let P=r.newAttributes,k=r.enabledAttributes,O=r.attributeDivisors;P[C]=1,k[C]===0&&(i.enableVertexAttribArray(C),k[C]=1),O[C]!==L&&(i.vertexAttribDivisor(C,L),O[C]=L)}function _(){let C=r.newAttributes,L=r.enabledAttributes;for(let P=0,k=L.length;P<k;P++)L[P]!==C[P]&&(i.disableVertexAttribArray(P),L[P]=0)}function b(C,L,P,k,O,V,B){B===!0?i.vertexAttribIPointer(C,L,P,O,V):i.vertexAttribPointer(C,L,P,k,O,V)}function y(C,L,P,k){x();let O=k.attributes,V=P.getAttributes(),B=L.defaultAttributeValues;for(let j in V){let H=V[j];if(H.location>=0){let Q=O[j];if(Q===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),Q!==void 0){let me=Q.normalized,G=Q.itemSize,K=e.get(Q);if(K===void 0)continue;let z=K.buffer,J=K.type,oe=K.bytesPerElement,we=J===i.INT||J===i.UNSIGNED_INT||Q.gpuType===ol;if(Q.isInterleavedBufferAttribute){let de=Q.data,Le=de.isInterleavedBuffer===!0?de.stride:de.itemSize,Ct=Q.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let He=0;He<H.locationSize;He++)m(H.location+He,de.meshPerAttribute);C.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let He=0;He<H.locationSize;He++)g(H.location+He);i.bindBuffer(i.ARRAY_BUFFER,z);for(let He=0;He<H.locationSize;He++)b(H.location+He,G/H.locationSize,J,me,Le*oe,(Ct+G/H.locationSize*He)*oe,we)}else{if(Q.isInstancedBufferAttribute){for(let de=0;de<H.locationSize;de++)m(H.location+de,Q.meshPerAttribute);C.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let de=0;de<H.locationSize;de++)g(H.location+de);i.bindBuffer(i.ARRAY_BUFFER,z);for(let de=0;de<H.locationSize;de++)b(H.location+de,G/H.locationSize,J,me,G*oe,G/H.locationSize*de*oe,we)}}else if(B!==void 0){let me=B[j];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(H.location,me);break;case 3:i.vertexAttrib3fv(H.location,me);break;case 4:i.vertexAttrib4fv(H.location,me);break;default:i.vertexAttrib1fv(H.location,me)}}}}_()}function A(){I();for(let C in n){let L=n[C];for(let P in L){let k=L[P];for(let O in k){let V=k[O];for(let B in V)h(V[B].object),delete V[B];delete k[O]}}delete n[C]}}function M(C){if(n[C.id]===void 0)return;let L=n[C.id];for(let P in L){let k=L[P];for(let O in k){let V=k[O];for(let B in V)h(V[B].object),delete V[B];delete k[O]}}delete n[C.id]}function v(C){for(let L in n){let P=n[L];for(let k in P){let O=P[k];if(O[C.id]===void 0)continue;let V=O[C.id];for(let B in V)h(V[B].object),delete V[B];delete O[C.id]}}}function S(C){for(let L in n){let P=n[L],k=C.isInstancedMesh===!0?C.id:0,O=P[k];if(O!==void 0){for(let V in O){let B=O[V];for(let j in B)h(B[j].object),delete B[j];delete O[V]}delete P[k],Object.keys(P).length===0&&delete n[L]}}}function I(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function Kv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function jv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Pn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==bn&&v!==Cn&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,maxSamples:A,samples:M}}function Qv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Vn,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,b=_*4,y=m.clippingState||null;l.value=y,y=h(p,u,b,f);for(let A=0;A!==b;++A)y[A]=t[A];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,y=f;b!==x;++b,y+=4)a.copy(d[b]).applyMatrix4(_,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Cf=256,ex=3,tx=20,Zf=256,Jf=16,nx=3,ix=new D,sx=new Ye,tr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=ix}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(sx));let g=new Js(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cf,Wl(e))}_fromTexture(e,t){e.mapping===wi||e.mapping===Vi?this._setSize(e.image.length===0?Cf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Zl(e,!1,!1),n=Math.log2(e)-ex;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=rx(),this._integrationMaterial=ax());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Jf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-nx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Zf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ox());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function rx(){return nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ax(){return nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ox(){return nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function lx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===oa||f===la)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new xa(p.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===oa||f===la,x=f===wi||f===Vi;if(p||x){let g=t.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new tr(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return p&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new tr(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===oa?u.mapping=wi:f===la&&(u.mapping=Vi),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function cx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ei("WebGLRenderer: "+n+" extension not supported."),s}}}function hx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function d(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=x!==null?x.count:g.count-1,b=g.count>=65535?Fr:Nr,y=new b(Math.ceil(_/3)*6,1),A=y.array;if(x!==null){let v=x.array;m=x.version;for(let S=0,I=0;S<_;S+=3){let E=v[S+0],C=v[S+1],L=v[S+2];A[I++]=E,A[I++]=C,A[I++]=C,A[I++]=L,A[I++]=L,A[I++]=E}}else{m=g.version;for(let v=0,S=0;v<_;v+=3){let I=v+0,E=v+1,C=v+2;A[S++]=I,A[S++]=E,A[S++]=E,A[S++]=C,A[S++]=C,A[S++]=I}}y.version=m;let M=r.get(p);M&&e.remove(M),r.set(p,y)}function u(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function ux(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let g=0;g<f;g++)x+=u[g];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function dx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function fx(i,e,t){let n=new WeakMap,s=new Nt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let I=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let y=o.attributes.position.count*b,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*A*4*d),v=new Lr(M,y,A,d);v.type=Cn,v.needsUpdate=!0;let S=b*4;for(let E=0;E<d;E++){let C=g[E],L=m[E],P=_[E],k=y*A*4*E;for(let O=0;O<C.count;O++){let V=O*S;f===!0&&(s.fromBufferAttribute(C,O),M[k+V+0]=s.x,M[k+V+1]=s.y,M[k+V+2]=s.z,M[k+V+3]=0),p===!0&&(s.fromBufferAttribute(L,O),M[k+V+4]=s.x,M[k+V+5]=s.y,M[k+V+6]=s.z,M[k+V+7]=0),x===!0&&(s.fromBufferAttribute(P,O),M[k+V+8]=s.x,M[k+V+9]=s.y,M[k+V+10]=s.z,M[k+V+11]=P.itemSize===4?s.w:1)}}u={count:d,texture:v,size:new re(y,A)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function px(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var mx={[ch]:"LINEAR_TONE_MAPPING",[hh]:"REINHARD_TONE_MAPPING",[uh]:"CINEON_TONE_MAPPING",[aa]:"ACES_FILMIC_TONE_MAPPING",[fh]:"AGX_TONE_MAPPING",[ph]:"NEUTRAL_TONE_MAPPING",[dh]:"CUSTOM_TONE_MAPPING"};function gx(i,e,t,n,s,r){let a=new Tn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ct;h.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Fe([0,2,0,0,2,0],2));let d=new Ho({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new tt(h,d),f=new as(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,_=null,b=[],y=!1,A=performance.now();this.setSize=function(M,v){a.setSize(M,v),o!==null&&o.setSize(M,v),l!==null&&l.setSize(M,v);for(let S=0;S<b.length;S++){let I=b[S];I.setSize&&I.setSize(M,v)}},this.setEffects=function(M){b=M,y=b.length>0&&b[0].isRenderPass===!0;let v=a.width,S=a.height;b.length>0&&o===null&&(o=new Tn(v,S,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new Tn(v,S,{type:In,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&b.some(E=>E.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new yi(v,S),r===!0&&(c.format=li,c.type=us)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let E=0;E<b.length;E++){let C=b[E];C.setSize&&C.setSize(v,S),I&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(M,v){if(g||M.toneMapping===oi&&b.length===0)return!1;if(_=v,v!==null){let S=v.width,I=v.height;(a.width!==S||a.height!==I)&&this.setSize(S,I)}return y===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=oi,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=m,g=!0;let v=performance.now(),S=(v-A)/1e3;A=v;let I=a,E=o;for(let C=0;C<b.length;C++){let L=b[C];L.enabled!==!1&&(L.render(M,E,I,S),L.needsSwap!==!1&&(I=E,E=E===o?l:o))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,d.defines={},mt.getTransfer(p)===Rt&&(d.defines.SRGB_TRANSFER="");let C=mx[x];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,M.setRenderTarget(_),M.render(u,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Kf=new $t,jf=new yi(1,1),Qf=new Gr(1),ep=new Lr,tp=new Io,np=new kr,If=[],Pf=[],Lf=new Float32Array(16),Df=new Float32Array(9),Nf=new Float32Array(4);function ir(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=If[s];if(r===void 0&&(r=new Float32Array(s),If[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Kl(i,e){let t=Pf[e];t===void 0&&(t=new Int32Array(e),Pf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function vx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function _x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function bx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Nf.set(n),i.uniformMatrix2fv(this.addr,!1,Nf),Jt(t,n)}}function Mx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Df.set(n),i.uniformMatrix3fv(this.addr,!1,Df),Jt(t,n)}}function Sx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Lf.set(n),i.uniformMatrix4fv(this.addr,!1,Lf),Jt(t,n)}}function wx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function Rx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function jl(i){return i.version===0&&(i.compareFunction=Th,i.needsUpdate=!0),i}function Lx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=jl(jf):r=Kf,t.setTexture2D(e||r,s)}function Dx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||tp,s)}function Nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=jl(Qf):r=np,t.setTextureCube(e||r,s)}function Fx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ep,s)}function Ux(i){switch(i){case 5126:return vx;case 35664:return xx;case 35665:return _x;case 35666:return yx;case 35674:return bx;case 35675:return Mx;case 35676:return Sx;case 5124:case 35670:return wx;case 35667:case 35671:return Tx;case 35668:case 35672:return Ax;case 35669:case 35673:return Ex;case 5125:return Rx;case 36294:return Cx;case 36295:return Ix;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return Lx;case 35679:case 36299:case 36307:return Dx;case 35680:case 36300:case 36308:case 36293:return Nx;case 36289:case 36303:case 36311:case 36292:return Fx}}function Ox(i,e){i.uniform1fv(this.addr,e)}function Bx(i,e){let t=ir(e,this.size,2);i.uniform2fv(this.addr,t)}function zx(i,e){let t=ir(e,this.size,3);i.uniform3fv(this.addr,t)}function kx(i,e){let t=ir(e,this.size,4);i.uniform4fv(this.addr,t)}function Gx(i,e){let t=ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Vx(i,e){let t=ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Hx(i,e){let t=ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Wx(i,e){i.uniform1iv(this.addr,e)}function qx(i,e){i.uniform2iv(this.addr,e)}function Xx(i,e){i.uniform3iv(this.addr,e)}function $x(i,e){i.uniform4iv(this.addr,e)}function Yx(i,e){i.uniform1uiv(this.addr,e)}function Zx(i,e){i.uniform2uiv(this.addr,e)}function Jx(i,e){i.uniform3uiv(this.addr,e)}function Kx(i,e){i.uniform4uiv(this.addr,e)}function jx(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=jl(jf):a=Kf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Qx(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||tp,r[a])}function e_(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=jl(Qf):a=np;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function t_(i,e,t){let n=this.cache,s=e.length,r=Kl(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ep,r[a])}function n_(i){switch(i){case 5126:return Ox;case 35664:return Bx;case 35665:return zx;case 35666:return kx;case 35674:return Gx;case 35675:return Vx;case 35676:return Hx;case 5124:case 35670:return Wx;case 35667:case 35671:return qx;case 35668:case 35672:return Xx;case 35669:case 35673:return $x;case 5125:return Yx;case 36294:return Zx;case 36295:return Jx;case 36296:return Kx;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return t_}}var Gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ux(t.type)}},Vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=n_(t.type)}},Hh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Bh=/(\w+)(\])?(\[|\.)?/g;function Ff(i,e){i.seq.push(e),i.map[e.id]=e}function i_(i,e,t){let n=i.name,s=n.length;for(Bh.lastIndex=0;;){let r=Bh.exec(n),a=Bh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ff(t,c===void 0?new Gh(o,i,e):new Vh(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Hh(o),Ff(t,d)),t=d}}}var er=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);i_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Uf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var s_=37297,r_=0;function a_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Of=new et;function o_(i){mt._getMatrix(Of,mt.workingColorSpace,i);let e=`mat3( ${Of.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case Cr:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+a_(i.getShaderSource(e),o)}else return r}function l_(i,e){let t=o_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var c_={[ch]:"Linear",[hh]:"Reinhard",[uh]:"Cineon",[aa]:"ACESFilmic",[fh]:"AgX",[ph]:"Neutral",[dh]:"Custom"};function h_(i,e){let t=c_[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $l=new D;function u_(){mt.getLuminanceCoefficients($l);let i=$l.x.toFixed(4),e=$l.y.toFixed(4),t=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function f_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function p_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function va(i){return i!==""}function zf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function kf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var m_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wh(i){return i.replace(m_,g_)}function g_(i,e){let t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wh(t)}var v_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gf(i){return i.replace(v_,x_)}function x_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var __={[os]:"SHADOWMAP_TYPE_PCF",[Ks]:"SHADOWMAP_TYPE_VSM"};function y_(i){return __[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var b_={[Vi]:"ENVMAP_MODE_REFRACTION"};function M_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":b_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var S_={[rl]:"ENVMAP_BLENDING_MULTIPLY",[Qd]:"ENVMAP_BLENDING_MIX",[ef]:"ENVMAP_BLENDING_ADD"};function w_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":S_[i.combine]||"ENVMAP_BLENDING_NONE"}function T_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=y_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=M_(t),d=w_(t),u=d_(t),f=f_(r),p=s.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(va).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(va).join(`
`),g.length>0&&(g+=`
`)):(x=[Vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),g=[Vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?ht.tonemapping_pars_fragment:"",t.toneMapping!==oi?h_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,l_("linearToOutputTexel",t.outputColorSpace),u_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(va).join(`
`)),a=Wh(a),a=zf(a,t),a=kf(a,t),o=Wh(o),o=zf(o,t),o=kf(o,t),a=Gf(a),o=Gf(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+x+a,b=m+g+o,y=Uf(s,s.VERTEX_SHADER,_),A=Uf(s,s.FRAGMENT_SHADER,b);s.attachShader(p,y),s.attachShader(p,A),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(E){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(y)||"",P=s.getShaderInfoLog(A)||"",k=C.trim(),O=L.trim(),V=P.trim(),B=!0,j=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,A);else{let H=Bf(s,y,"vertex"),Q=Bf(s,A,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+k+`
`+H+`
`+Q)}else k!==""?Ze("WebGLProgram: Program Info Log:",k):(O===""||V==="")&&(j=!1);j&&(E.diagnostics={runnable:B,programLog:k,vertexShader:{log:O,prefix:x},fragmentShader:{log:V,prefix:g}})}s.deleteShader(y),s.deleteShader(A),v=new er(s,p),S=p_(s,p)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,s_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=r_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=A,this}var A_=0,qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xh(e),t.set(e,n)),n}},Xh=class{constructor(e){this.id=A_++,this.code=e,this.usedTimes=0}};function E_(i){return i===Hi||i===fa||i===pa}function R_(i,e,t,n,s,r){let a=new Dr,o=new qh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,S,I,E,C,L){let P=E.fog,k=C.geometry,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=e.get(v.envMap||O,V),j=u[v.type],H=n.precision;v.precision!==null&&(H=n.getMaxPrecision(v.precision),H!==v.precision&&Ze("WebGLProgram.getParameters:",v.precision,"not supported, using",H,"instead."));let Q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,me=Q!==void 0?Q.length:0,G=0;k.morphAttributes.position!==void 0&&(G=1),k.morphAttributes.normal!==void 0&&(G=2),k.morphAttributes.color!==void 0&&(G=3);let K,z,J,oe;if(j){let Ce=hi[j];K=Ce.vertexShader,z=Ce.fragmentShader}else{K=v.vertexShader,z=v.fragmentShader;let Ce=o.getVertexShaderStage(v),ot=o.getFragmentShaderStage(v);o.update(v,Ce,ot),J=Ce.id,oe=ot.id}let we=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),Le=C.isInstancedMesh===!0,Ct=C.isBatchedMesh===!0,He=!!v.map,se=!!v.matcap,Te=!!B,Y=Te&&B.isPMREMTexture===!0,le=!!v.aoMap,fe=!!v.lightMap,Ee=!!v.bumpMap&&v.wireframe===!1,pe=!!v.normalMap,Ge=!!v.displacementMap,Ne=!!v.emissiveMap,it=!!v.metalnessMap,at=!!v.roughnessMap,yt=v.anisotropy>0,F=v.clearcoat>0,zt=v.diffuseRoughness>0,qe=v.dispersion>0,Tt=v.retroreflectivity>0,ge=v.iridescence>0,Pt=v.sheen>0,We=v.transmission>0,$e=yt&&!!v.anisotropyMap,R=F&&!!v.clearcoatMap,w=F&&!!v.clearcoatNormalMap,W=F&&!!v.clearcoatRoughnessMap,ce=zt&&!!v.diffuseRoughnessMap,ae=ge&&!!v.iridescenceMap,xe=ge&&!!v.iridescenceThicknessMap,be=Pt&&!!v.sheenColorMap,ne=Pt&&!!v.sheenRoughnessMap,ie=!!v.specularMap,_e=!!v.specularColorMap,Ue=!!v.specularIntensityMap,N=We&&!!v.transmissionMap,ee=We&&!!v.thicknessMap,he=!!v.gradientMap,ve=!!v.alphaMap,Ae=v.alphaTest>0,Re=!!v.alphaHash,je=!!v.extensions,ue=oi;v.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(ue=i.toneMapping);let rt=Y?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ve={shaderID:j,shaderType:v.type,shaderName:v.name,vertexShader:K,fragmentShader:z,defines:v.defines,customVertexShaderID:J,customFragmentShaderID:oe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:H,batching:Ct,batchingColor:Ct&&C._colorsTexture!==null,instancing:Le,instancingColor:Le&&C.instanceColor!==null,instancingMorph:Le&&C.morphTexture!==null,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:He,matcap:se,envMap:Te,envMapMode:Te&&B.mapping,envMapPMREM:Y,envMapMaxLod:Y?rt.length-1:null,envMapSize:Y?rt[0].width:null,aoMap:le,lightMap:fe,bumpMap:Ee,normalMap:pe,displacementMap:Ge,emissiveMap:Ne,normalMapObjectSpace:pe&&v.normalMapType===sf,normalMapTangentSpace:pe&&v.normalMapType===ma,packedNormalMap:pe&&v.normalMapType===ma&&E_(v.normalMap.format),metalnessMap:it,roughnessMap:at,anisotropy:yt,anisotropyMap:$e,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:W,diffuseRoughness:zt,diffuseRoughnessMap:ce,dispersion:qe,retroreflection:Tt,iridescence:ge,iridescenceMap:ae,iridescenceThicknessMap:xe,sheen:Pt,sheenColorMap:be,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:_e,specularIntensityMap:Ue,transmission:We,transmissionMap:N,thicknessMap:ee,gradientMap:he,opaque:v.transparent===!1&&v.blending===js&&v.alphaToCoverage===!1,alphaMap:ve,alphaTest:Ae,alphaHash:Re,combine:v.combine,mapUv:He&&f(v.map.channel),aoMapUv:le&&f(v.aoMap.channel),lightMapUv:fe&&f(v.lightMap.channel),bumpMapUv:Ee&&f(v.bumpMap.channel),normalMapUv:pe&&f(v.normalMap.channel),displacementMapUv:Ge&&f(v.displacementMap.channel),emissiveMapUv:Ne&&f(v.emissiveMap.channel),metalnessMapUv:it&&f(v.metalnessMap.channel),roughnessMapUv:at&&f(v.roughnessMap.channel),anisotropyMapUv:$e&&f(v.anisotropyMap.channel),clearcoatMapUv:R&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:be&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:ne&&f(v.sheenRoughnessMap.channel),specularMapUv:ie&&f(v.specularMap.channel),specularColorMapUv:_e&&f(v.specularColorMap.channel),specularIntensityMapUv:Ue&&f(v.specularIntensityMap.channel),transmissionMapUv:N&&f(v.transmissionMap.channel),thicknessMapUv:ee&&f(v.thicknessMap.channel),alphaMapUv:ve&&f(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(pe||yt),vertexNormals:!!k.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!k.attributes.uv&&(He||ve),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||k.attributes.normal===void 0&&pe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:de,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:G,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:He&&v.map.isVideoTexture===!0&&mt.getTransfer(v.map.colorSpace)===Rt,decodeVideoTextureEmissive:Ne&&v.emissiveMap.isVideoTexture===!0&&mt.getTransfer(v.emissiveMap.colorSpace)===Rt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===gt,flipSided:v.side===Yt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:je&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&v.extensions.multiDraw===!0||Ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)S.push(I),S.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(g(S,v),m(S,v)),S.push(v.customProgramCacheKey),S.join()}function g(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function m(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let S=u[v.type],I;if(S){let E=hi[S];I=Sf.clone(E.uniforms)}else I=v.uniforms;return I}function b(v,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new T_(i,S,v,s),c.push(I),h.set(S,I)),I}function y(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function A(v){o.remove(v)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:b,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:M}}function C_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function I_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Hf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Wf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,x,g,m){let _=i[e];return _===void 0?(_={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},i[e]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=p,_.materialVariant=a(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=g,_.group=m),e++,_}function l(u,f,p,x,g,m,_){_.reversedDepth===!0&&(g=-g);let b=o(u,f,p,x,g,m);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):t.push(b)}function c(u,f,p,x,g,m){let _=o(u,f,p,x,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function h(u,f){t.length>1&&t.sort(u||I_),n.length>1&&n.sort(f||Hf),s.length>1&&s.sort(f||Hf)}function d(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function P_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Wf,i.set(n,[a])):s>=r.length?(a=new Wf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function L_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Ye};break;case"SpotLight":t={position:new D,direction:new D,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function D_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var N_=0;function F_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function U_(i){let e=new L_,t=D_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new dt,a=new dt;function o(c){let h=0,d=0,u=0,f=0,p=0,x=0,g=0,m=0,_=0,b=0,y=0,A=0,M=0,v=0,S=0,I=0;c.sort(F_);for(let C=0,L=c.length;C<L;C++){let P=c[C],k=P.color,O=P.intensity,V=P.distance,B=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Hi?B=P.shadow.map.texture:B=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=k.r*O,d+=k.g*O,u+=k.b*O;else if(P.isSunLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,Q=t.get(P);Q.shadowIntensity=H.intensity,Q.shadowBias=H.bias,Q.shadowNormalBias=H.normalBias,Q.shadowRadius=H.radius,Q.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[p]=Q,n.sunShadowMap[p]=B;let me=H.getViewportCount();for(let G=0;G<me;G++)n.sunShadowMatrix[x+G]=H.getMatrix(G),n.sunShadowCascade[x+G]=H._cascadeData[G];x+=me,p++}n.sun[f]=j,f++}else if(P.isDirectionalLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,Q=t.get(P);Q.shadowIntensity=H.intensity,Q.shadowBias=H.bias,Q.shadowNormalBias=H.normalBias,Q.shadowRadius=H.radius,Q.shadowMapSize=H.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=P.shadow.matrix,A++}n.directional[g]=j,g++}else if(P.isSpotLight){let j=e.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(k).multiplyScalar(O),j.distance=V,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,n.spot[_]=j;let H=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,H.updateMatrices(P),P.castShadow&&I++),n.spotLightMatrix[_]=H.matrix,P.castShadow){let Q=t.get(P);Q.shadowIntensity=H.intensity,Q.shadowBias=H.bias,Q.shadowNormalBias=H.normalBias,Q.shadowRadius=H.radius,Q.shadowMapSize=H.mapSize,n.spotShadow[_]=Q,n.spotShadowMap[_]=B,v++}_++}else if(P.isRectAreaLight){let j=e.get(P);j.color.copy(k).multiplyScalar(O),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=j,b++}else if(P.isPointLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),j.distance=P.distance,j.decay=P.decay,P.castShadow){let H=P.shadow,Q=t.get(P);Q.shadowIntensity=H.intensity,Q.shadowBias=H.bias,Q.shadowNormalBias=H.normalBias,Q.shadowRadius=H.radius,Q.shadowMapSize=H.mapSize,Q.shadowCameraNear=H.camera.near,Q.shadowCameraFar=H.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=P.shadow.matrix,M++}n.point[m]=j,m++}else if(P.isHemisphereLight){let j=e.get(P);j.skyColor.copy(P.color).multiplyScalar(O),j.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[y]=j,y++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let E=n.hash;(E.sunLength!==f||E.directionalLength!==g||E.pointLength!==m||E.spotLength!==_||E.rectAreaLength!==b||E.hemiLength!==y||E.numSunShadows!==p||E.numDirectionalShadows!==A||E.numPointShadows!==M||E.numSpotShadows!==v||E.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=g,n.spot.length=_,n.rectArea.length=b,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,E.sunLength=f,E.directionalLength=g,E.pointLength=m,E.spotLength=_,E.rectAreaLength=b,E.hemiLength=y,E.numSunShadows=p,E.numDirectionalShadows=A,E.numPointShadows=M,E.numSpotShadows=v,E.numSpotMaps=S,n.version=N_++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let y=c[_];if(y.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),u++}else if(y.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function qf(i){let e=new U_(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function O_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new qf(i),e.set(s,[o])):r>=a.length?(o=new qf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var B_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,k_=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],G_=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Xf=new dt,ga=new D,zh=new D;function V_(i,e,t){let n=new Ui,s=new re,r=new re,a=new Nt,o=new Wo,l=new qo,c={},h=t.maxTextureSize,d={[Gi]:Yt,[Yt]:Gi,[gt]:gt},u=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:B_,fragmentShader:z_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new ct;p.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new tt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=os;let m=this.type;this.render=function(M,v,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Nd&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=os);let I=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ls),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=m!==this.type;P&&v.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(O=>O.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,O=M.length;k<O;k++){let V=M[k],B=V.shadow;if(B===void 0){Ze("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let j=B.getFrameExtents();s.multiply(j),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,B.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=H,B.map===null||P===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ks){if(V.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Tn(s.x,s.y,{format:Hi,type:In,minFilter:nn,magFilter:nn,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new yi(s.x,s.y,Cn),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=ni,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ot,B.map.depthTexture.magFilter=Ot}else V.isPointLight?(B.map=new xa(s.x),B.map.depthTexture=new Gr(s.x,$n)):(B.map=new Tn(s.x,s.y),B.map.depthTexture=new yi(s.x,s.y,$n)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=ni,this.type===os?(B.map.depthTexture.compareFunction=H?wh:Sh,B.map.depthTexture.minFilter=nn,B.map.depthTexture.magFilter=nn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ot,B.map.depthTexture.magFilter=Ot);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();V.isPointLight!==!0&&B.updateMatrices(V,S);let me=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let G=0;G<Q;G++){let K=B.getCamera(G);if(V.isPointLight){let z=B.camera,J=B.matrix,oe=V.distance||z.far;oe!==z.far&&(z.far=oe,z.updateProjectionMatrix()),ga.setFromMatrixPosition(V.matrixWorld),z.position.copy(ga),zh.copy(z.position),zh.add(k_[G]),z.up.copy(G_[G]),z.lookAt(zh),z.updateMatrixWorld(),J.makeTranslation(-ga.x,-ga.y,-ga.z),Xf.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Xf,z.coordinateSystem,z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,G),i.clear();else{G===0&&(i.setRenderTarget(B.map),i.clear());let z=B.getViewport(G);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),L.viewport(a)}n=B.getFrustum(G),y(v,S,K,V,me,this.type)}B.isPointLightShadow!==!0&&this.type===Ks&&_(B,S),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(I,E,C)};function _(M,v){let S=e.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Tn(s.x,s.y,{format:Hi,type:In}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(v,null,S,u,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(v,null,S,f,x,null)}function b(M,v,S,I){let E=null,C=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)E=C;else if(E=S.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let L=E.uuid,P=v.uuid,k=c[L];k===void 0&&(k={},c[L]=k);let O=k[P];O===void 0&&(O=E.clone(),k[P]=O,v.addEventListener("dispose",A)),E=O}if(E.visible=v.visible,E.wireframe=v.wireframe,I===Ks?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:d[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let L=i.properties.get(E);L.light=S}return E}function y(M,v,S,I,E,C){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===Ks)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let k=e.update(M),O=M.material;if(Array.isArray(O)){let V=k.groups;for(let B=0,j=V.length;B<j;B++){let H=V[B],Q=O[H.materialIndex];if(Q&&Q.visible){let me=b(M,Q,I,C);M.onBeforeShadow(i,M,v,S,k,me,H),i.renderBufferDirect(S,null,k,me,M,H),M.onAfterShadow(i,M,v,S,k,me,H)}}}else if(O.visible){let V=b(M,O,I,C);M.onBeforeShadow(i,M,v,S,k,V,null),i.renderBufferDirect(S,null,k,V,M,null),M.onAfterShadow(i,M,v,S,k,V,null)}}let P=M.children;for(let k=0,O=P.length;k<O;k++)y(P[k],v,S,I,E,C)}function A(M){M.target.removeEventListener("dispose",A);for(let S in c){let I=c[S],E=M.target.uuid;E in I&&(I[E].dispose(),delete I[E])}}}function H_(i,e){function t(){let N=!1,ee=new Nt,he=null,ve=new Nt(0,0,0,0);return{setMask:function(Ae){he!==Ae&&!N&&(i.colorMask(Ae,Ae,Ae,Ae),he=Ae)},setLocked:function(Ae){N=Ae},setClear:function(Ae,Re,je,ue,rt){rt===!0&&(Ae*=ue,Re*=ue,je*=ue),ee.set(Ae,Re,je,ue),ve.equals(ee)===!1&&(i.clearColor(Ae,Re,je,ue),ve.copy(ee))},reset:function(){N=!1,he=null,ve.set(-1,0,0,0)}}}function n(){let N=!1,ee=!1,he=null,ve=null,Ae=null;return{setReversed:function(Re){if(ee!==Re){let je=e.get("EXT_clip_control");Re?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),ee=Re;let ue=Ae;Ae=null,this.setClear(ue)}},getReversed:function(){return ee},setTest:function(Re){Re?de(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(Re){he!==Re&&!N&&(i.depthMask(Re),he=Re)},setFunc:function(Re){if(ee&&(Re=pf[Re]),ve!==Re){switch(Re){case xo:i.depthFunc(i.NEVER);break;case _o:i.depthFunc(i.ALWAYS);break;case yo:i.depthFunc(i.LESS);break;case Us:i.depthFunc(i.LEQUAL);break;case bo:i.depthFunc(i.EQUAL);break;case Mo:i.depthFunc(i.GEQUAL);break;case So:i.depthFunc(i.GREATER);break;case wo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=Re}},setLocked:function(Re){N=Re},setClear:function(Re){Ae!==Re&&(Ae=Re,ee&&(Re=1-Re),i.clearDepth(Re))},reset:function(){N=!1,he=null,ve=null,Ae=null,ee=!1}}}function s(){let N=!1,ee=null,he=null,ve=null,Ae=null,Re=null,je=null,ue=null,rt=null;return{setTest:function(Ve){N||(Ve?de(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(Ve){ee!==Ve&&!N&&(i.stencilMask(Ve),ee=Ve)},setFunc:function(Ve,Ce,ot){(he!==Ve||ve!==Ce||Ae!==ot)&&(i.stencilFunc(Ve,Ce,ot),he=Ve,ve=Ce,Ae=ot)},setOp:function(Ve,Ce,ot){(Re!==Ve||je!==Ce||ue!==ot)&&(i.stencilOp(Ve,Ce,ot),Re=Ve,je=Ce,ue=ot)},setLocked:function(Ve){N=Ve},setClear:function(Ve){rt!==Ve&&(i.clearStencil(Ve),rt=Ve)},reset:function(){N=!1,ee=null,he=null,ve=null,Ae=null,Re=null,je=null,ue=null,rt=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,g=!1,m=null,_=null,b=null,y=null,A=null,M=null,v=null,S=new Ye(0,0,0),I=0,E=!1,C=null,L=null,P=null,k=null,O=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,j=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=j>=2);let Q=null,me={},G=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),z=new Nt().fromArray(G),J=new Nt().fromArray(K);function oe(N,ee,he,ve){let Ae=new Uint8Array(4),Re=i.createTexture();i.bindTexture(N,Re),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<he;je++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(ee+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return Re}let we={};we[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(i.DEPTH_TEST),a.setFunc(Us),pe(!1),Ge(sh),de(i.CULL_FACE),fe(ls);function de(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Le(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ct(N,ee){return N===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ee&&u[i.READ_FRAMEBUFFER]===ee?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ee),u[i.DRAW_FRAMEBUFFER]=ee,u[i.READ_FRAMEBUFFER]=ee,!0):u[N]===ee?!1:(i.bindFramebuffer(N,ee),u[N]=ee,!0)}function He(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),u[N]||null}function se(N,ee){let he=p,ve=!1;if(N){he=f.get(ee),he===void 0&&(he=[],f.set(ee,he));let Ae=N.textures;if(he.length!==Ae.length||he[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,je=Ae.length;Re<je;Re++)he[Re]=i.COLOR_ATTACHMENT0+Re;he.length=Ae.length,ve=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,ve=!0);ve&&i.drawBuffers(he)}function Te(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let Y={[cs]:i.FUNC_ADD,[Ud]:i.FUNC_SUBTRACT,[Od]:i.FUNC_REVERSE_SUBTRACT};Y[Bd]=i.MIN,Y[zd]=i.MAX;let le={[kd]:i.ZERO,[Gd]:i.ONE,[Vd]:i.SRC_COLOR,[oh]:i.SRC_ALPHA,[Yd]:i.SRC_ALPHA_SATURATE,[Xd]:i.DST_COLOR,[Wd]:i.DST_ALPHA,[Hd]:i.ONE_MINUS_SRC_COLOR,[lh]:i.ONE_MINUS_SRC_ALPHA,[$d]:i.ONE_MINUS_DST_COLOR,[qd]:i.ONE_MINUS_DST_ALPHA,[Zd]:i.CONSTANT_COLOR,[Jd]:i.ONE_MINUS_CONSTANT_COLOR,[Kd]:i.CONSTANT_ALPHA,[jd]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(N,ee,he,ve,Ae,Re,je,ue,rt,Ve){if(N===ls){g===!0&&(Le(i.BLEND),g=!1);return}if(g===!1&&(de(i.BLEND),g=!0),N!==Fd){if(N!==m||Ve!==E){if((_!==cs||A!==cs)&&(i.blendEquation(i.FUNC_ADD),_=cs,A=cs),Ve)switch(N){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Si:i.blendFunc(i.ONE,i.ONE);break;case rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ah:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",N);break}else switch(N){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Si:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rh:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ah:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",N);break}b=null,y=null,M=null,v=null,S.set(0,0,0),I=0,m=N,E=Ve}return}Ae=Ae||ee,Re=Re||he,je=je||ve,(ee!==_||Ae!==A)&&(i.blendEquationSeparate(Y[ee],Y[Ae]),_=ee,A=Ae),(he!==b||ve!==y||Re!==M||je!==v)&&(i.blendFuncSeparate(le[he],le[ve],le[Re],le[je]),b=he,y=ve,M=Re,v=je),(ue.equals(S)===!1||rt!==I)&&(i.blendColor(ue.r,ue.g,ue.b,rt),S.copy(ue),I=rt),m=N,E=!1}function Ee(N,ee){N.side===gt?Le(i.CULL_FACE):de(i.CULL_FACE);let he=N.side===Yt;ee&&(he=!he),pe(he),N.blending===js&&N.transparent===!1?fe(ls):fe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ve=N.stencilWrite;o.setTest(ve),ve&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),it(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(N){C!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),C=N)}function Ge(N){N!==Ld?(de(i.CULL_FACE),N!==L&&(N===sh?i.cullFace(i.BACK):N===Dd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),L=N}function Ne(N){N!==P&&(B&&i.lineWidth(N),P=N)}function it(N,ee,he){N?(de(i.POLYGON_OFFSET_FILL),(k!==ee||O!==he)&&(k=ee,O=he,a.getReversed()&&(ee=-ee,he=-he),i.polygonOffset(ee,he))):Le(i.POLYGON_OFFSET_FILL)}function at(N){N?de(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function yt(N){N===void 0&&(N=i.TEXTURE0+V-1),Q!==N&&(i.activeTexture(N),Q=N)}function F(N,ee,he){he===void 0&&(Q===null?he=i.TEXTURE0+V-1:he=Q);let ve=me[he];ve===void 0&&(ve={type:void 0,texture:void 0},me[he]=ve),(ve.type!==N||ve.texture!==ee)&&(Q!==he&&(i.activeTexture(he),Q=he),i.bindTexture(N,ee||we[N]),ve.type=N,ve.texture=ee)}function zt(){let N=me[Q];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function qe(){try{i.compressedTexImage2D(...arguments)}catch(N){Je("WebGLState:",N)}}function Tt(){try{i.compressedTexImage3D(...arguments)}catch(N){Je("WebGLState:",N)}}function ge(){try{i.texSubImage2D(...arguments)}catch(N){Je("WebGLState:",N)}}function Pt(){try{i.texSubImage3D(...arguments)}catch(N){Je("WebGLState:",N)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Je("WebGLState:",N)}}function $e(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Je("WebGLState:",N)}}function R(){try{i.texStorage2D(...arguments)}catch(N){Je("WebGLState:",N)}}function w(){try{i.texStorage3D(...arguments)}catch(N){Je("WebGLState:",N)}}function W(){try{i.texImage2D(...arguments)}catch(N){Je("WebGLState:",N)}}function ce(){try{i.texImage3D(...arguments)}catch(N){Je("WebGLState:",N)}}function ae(N){return d[N]!==void 0?d[N]:i.getParameter(N)}function xe(N,ee){d[N]!==ee&&(i.pixelStorei(N,ee),d[N]=ee)}function be(N){z.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),z.copy(N))}function ne(N){J.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),J.copy(N))}function ie(N,ee){let he=c.get(ee);he===void 0&&(he=new WeakMap,c.set(ee,he));let ve=he.get(N);ve===void 0&&(ve=i.getUniformBlockIndex(ee,N.name),i.uniformBlockBinding(ee,ve,ve),he.set(N,ve))}function _e(N,ee,he){let Ae=c.get(ee).get(N);l[Ae]!==he&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ae,he),l[Ae]=he)}function Ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,me={},u={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,_=null,b=null,y=null,A=null,M=null,v=null,S=new Ye(0,0,0),I=0,E=!1,C=null,L=null,P=null,k=null,O=null,z.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:Le,bindFramebuffer:Ct,getBoundFramebuffer:He,drawBuffers:se,useProgram:Te,setBlending:fe,setMaterial:Ee,setFlipSided:pe,setCullFace:Ge,setLineWidth:Ne,setPolygonOffset:it,setScissorTest:at,activeTexture:yt,bindTexture:F,unbindTexture:zt,compressedTexImage2D:qe,compressedTexImage3D:Tt,texImage2D:W,texImage3D:ce,pixelStorei:xe,getParameter:ae,updateUBOMapping:ie,uniformBlockBinding:_e,texStorage2D:R,texStorage3D:w,texSubImage2D:ge,texSubImage3D:Pt,compressedTexSubImage2D:We,compressedTexSubImage3D:$e,scissor:be,viewport:ne,reset:Ue}}function W_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,w){return g?new OffscreenCanvas(R,w):Ir("canvas")}function _(R,w,W){let ce=1,ae=$e(R);if((ae.width>W||ae.height>W)&&(ce=W/Math.max(ae.width,ae.height)),ce<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let xe=Math.floor(ce*ae.width),be=Math.floor(ce*ae.height);u===void 0&&(u=m(xe,be));let ne=w?m(xe,be):u;return ne.width=xe,ne.height=be,ne.getContext("2d").drawImage(R,0,0,xe,be),Ze("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+xe+"x"+be+")."),ne}else return"data"in R&&Ze("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),R;return R}function b(R){return R.type===Cn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){i.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,w,W,ce,ae,xe=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let be;ce&&(be=e.get("EXT_texture_norm16"),be||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=w;if(w===i.RED&&(W===i.FLOAT&&(ne=i.R32F),W===i.HALF_FLOAT&&(ne=i.R16F),W===i.UNSIGNED_BYTE&&(ne=i.R8),W===i.UNSIGNED_SHORT&&be&&(ne=be.R16_EXT),W===i.SHORT&&be&&(ne=be.R16_SNORM_EXT)),w===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.R8UI),W===i.UNSIGNED_SHORT&&(ne=i.R16UI),W===i.UNSIGNED_INT&&(ne=i.R32UI),W===i.BYTE&&(ne=i.R8I),W===i.SHORT&&(ne=i.R16I),W===i.INT&&(ne=i.R32I)),w===i.RG&&(W===i.FLOAT&&(ne=i.RG32F),W===i.HALF_FLOAT&&(ne=i.RG16F),W===i.UNSIGNED_BYTE&&(ne=i.RG8),W===i.UNSIGNED_SHORT&&be&&(ne=be.RG16_EXT),W===i.SHORT&&be&&(ne=be.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.RG8UI),W===i.UNSIGNED_SHORT&&(ne=i.RG16UI),W===i.UNSIGNED_INT&&(ne=i.RG32UI),W===i.BYTE&&(ne=i.RG8I),W===i.SHORT&&(ne=i.RG16I),W===i.INT&&(ne=i.RG32I)),w===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),W===i.UNSIGNED_INT&&(ne=i.RGB32UI),W===i.BYTE&&(ne=i.RGB8I),W===i.SHORT&&(ne=i.RGB16I),W===i.INT&&(ne=i.RGB32I)),w===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),W===i.UNSIGNED_INT&&(ne=i.RGBA32UI),W===i.BYTE&&(ne=i.RGBA8I),W===i.SHORT&&(ne=i.RGBA16I),W===i.INT&&(ne=i.RGBA32I)),w===i.RGB&&(W===i.UNSIGNED_SHORT&&be&&(ne=be.RGB16_EXT),W===i.SHORT&&be&&(ne=be.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),w===i.RGBA){let ie=xe?Cr:mt.getTransfer(ae);W===i.FLOAT&&(ne=i.RGBA32F),W===i.HALF_FLOAT&&(ne=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ne=ie===Rt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&be&&(ne=be.RGBA16_EXT),W===i.SHORT&&be&&(ne=be.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function v(R,w){let W;return R?w===null||w===$n||w===us?W=i.DEPTH24_STENCIL8:w===Cn?W=i.DEPTH32F_STENCIL8:w===Qs&&(W=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===$n||w===us?W=i.DEPTH_COMPONENT24:w===Cn?W=i.DEPTH_COMPONENT32F:w===Qs&&(W=i.DEPTH_COMPONENT16),W}function S(R,w){return b(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ot&&R.minFilter!==nn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function I(R){let w=new WeakRef(R);n.get(R).__ref=w,p.add(w),x.register(R,w,w)}function E(R){let w=n.get(R).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function C(R){P(R.target)}function L(R){k(R.target)}function P(R){R.removeEventListener("dispose",C),E(R),V(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function k(R){R.removeEventListener("dispose",L),E(R),j(R)}function O(){for(let R of p){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?k(w):P(w))}p.clear(),d.clear()}function V(R){let w=n.get(R);if(w.__webglInit===void 0)return;let W=R.source,ce=f.get(W);if(ce){let ae=ce[w.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&B(R),Object.keys(ce).length===0&&f.delete(W)}n.remove(R)}function B(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let W=R.source,ce=f.get(W);delete ce[w.__cacheKey],a.memory.textures--}function j(R){let w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&P(W),R.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(w.__webglFramebuffer[ae]))for(let xe=0;xe<w.__webglFramebuffer[ae].length;xe++)i.deleteFramebuffer(w.__webglFramebuffer[ae][xe]);else i.deleteFramebuffer(w.__webglFramebuffer[ae]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ae])}else{if(Array.isArray(w.__webglFramebuffer))for(let ae=0;ae<w.__webglFramebuffer.length;ae++)i.deleteFramebuffer(w.__webglFramebuffer[ae]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ae=0;ae<w.__webglColorRenderbuffer.length;ae++)w.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ae]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ce=R.textures;for(let ae=0,xe=ce.length;ae<xe;ae++){let be=n.get(ce[ae]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),a.memory.textures--),n.remove(ce[ae])}n.remove(R)}let H=0;function Q(){H=0}function me(){return H}function G(R){H=R}function K(){let R=H;return R>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,R}function z(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function J(R,w){let W=n.get(R);if(R.isVideoTexture&&Pt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let ce=R.image;if(ce===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(W,R,w);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+w)}function oe(R,w){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){fe(W,R,w);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+w)}function we(R,w){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){fe(W,R,w);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+w)}function de(R,w){let W=n.get(R);if(R.version>0&&W.__version!==R.version){Ee(W,R,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+w)}let Le={[_n]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[To]:i.MIRRORED_REPEAT},Ct={[Ot]:i.NEAREST,[al]:i.NEAREST_MIPMAP_NEAREST,[gh]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[tf]:i.LINEAR_MIPMAP_NEAREST,[hs]:i.LINEAR_MIPMAP_LINEAR},He={[af]:i.NEVER,[Th]:i.ALWAYS,[of]:i.LESS,[Sh]:i.LEQUAL,[lf]:i.EQUAL,[wh]:i.GEQUAL,[cf]:i.GREATER,[hf]:i.NOTEQUAL};function se(R,w){let W=w.magFilter,ce=w.minFilter;if(w.type===Cn&&w.format!==ni&&w.format!==li&&e.has("OES_texture_float_linear")===!1&&((W!==Ot||ce!==Ot&&ce!==al)&&ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Ot,ce=ce!==Ot&&ce!==nn&&w.mipmaps.length>0?al:Ot),i.texParameteri(R,i.TEXTURE_WRAP_S,Le[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Le[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Le[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ct[W]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ct[ce]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,He[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ot||w.minFilter!==gh&&w.minFilter!==hs||w.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ae=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Te(R,w){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",C),I(w));let ce=w.source,ae=f.get(ce);ae===void 0&&(ae={},f.set(ce,ae));let xe=z(w);if(xe!==R.__cacheKey){ae[xe]===void 0&&(ae[xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ae[xe].usedTimes++;let be=ae[R.__cacheKey];be!==void 0&&(ae[R.__cacheKey].usedTimes--,be.usedTimes===0&&B(w)),R.__cacheKey=xe,R.__webglTexture=ae[xe].texture}return W}function Y(R,w,W){return Math.floor(Math.floor(R/W)/w)}function le(R,w,W,ce){let xe=R.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,W,ce,w.data);else{xe.sort((Ue,N)=>Ue.start-N.start);let be=0;for(let Ue=1;Ue<xe.length;Ue++){let N=xe[be],ee=xe[Ue],he=N.start+N.count,ve=Y(ee.start,w.width,4),Ae=Y(N.start,w.width,4);ee.start<=he+1&&ve===Ae&&Y(ee.start+ee.count-1,w.width,4)===ve?N.count=Math.max(N.count,ee.start+ee.count-N.start):(++be,xe[be]=ee)}xe.length=be+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),_e=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Ue=0,N=xe.length;Ue<N;Ue++){let ee=xe[Ue],he=Math.floor(ee.start/4),ve=Math.ceil(ee.count/4),Ae=he%w.width,Re=Math.floor(he/w.width),je=ve,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(i.TEXTURE_2D,0,Ae,Re,je,ue,W,ce,w.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e)}}function fe(R,w,W){let ce=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ce=i.TEXTURE_3D);let ae=Te(R,w),xe=w.source;t.bindTexture(ce,R.__webglTexture,i.TEXTURE0+W);let be=n.get(xe);if(xe.version!==be.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ue=mt.getPrimaries(mt.workingColorSpace),rt=w.colorSpace===Ti?null:mt.getPrimaries(w.colorSpace),Ve=w.colorSpace===Ti||ue===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ie=_(w.image,!1,s.maxTextureSize);ie=We(w,ie);let _e=r.convert(w.format,w.colorSpace),Ue=r.convert(w.type),N=M(w.internalFormat,_e,Ue,w.normalized,w.colorSpace,w.isVideoTexture);se(ce,w);let ee,he=w.mipmaps,ve=w.isVideoTexture!==!0,Ae=be.__version===void 0||ae===!0,Re=xe.dataReady,je=S(w,ie);if(w.isDepthTexture)N=v(w.format===li,w.type),Ae&&(ve?t.texStorage2D(i.TEXTURE_2D,1,N,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,N,ie.width,ie.height,0,_e,Ue,null));else if(w.isDataTexture)if(he.length>0){ve&&Ae&&t.texStorage2D(i.TEXTURE_2D,je,N,he[0].width,he[0].height);for(let ue=0,rt=he.length;ue<rt;ue++)ee=he[ue],ve?Re&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ee.width,ee.height,_e,Ue,ee.data):t.texImage2D(i.TEXTURE_2D,ue,N,ee.width,ee.height,0,_e,Ue,ee.data);w.generateMipmaps=!1}else ve?(Ae&&t.texStorage2D(i.TEXTURE_2D,je,N,ie.width,ie.height),Re&&le(w,ie,_e,Ue)):t.texImage2D(i.TEXTURE_2D,0,N,ie.width,ie.height,0,_e,Ue,ie.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ve&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,N,he[0].width,he[0].height,ie.depth);for(let ue=0,rt=he.length;ue<rt;ue++)if(ee=he[ue],w.format!==Pn)if(_e!==null)if(ve){if(Re)if(w.layerUpdates.size>0){let Ve=Lh(ee.width,ee.height,w.format,w.type);for(let Ce of w.layerUpdates){let ot=ee.data.subarray(Ce*Ve/ee.data.BYTES_PER_ELEMENT,(Ce+1)*Ve/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Ce,ee.width,ee.height,1,_e,ot)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ee.width,ee.height,ie.depth,_e,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,N,ee.width,ee.height,ie.depth,0,ee.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ee.width,ee.height,ie.depth,_e,Ue,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,N,ee.width,ee.height,ie.depth,0,_e,Ue,ee.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ve&&Ae&&t.texStorage2D(i.TEXTURE_2D,je,N,he[0].width,he[0].height);for(let ue=0,rt=he.length;ue<rt;ue++)ee=he[ue],w.format!==Pn?_e!==null?ve?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,ee.width,ee.height,_e,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,N,ee.width,ee.height,0,ee.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Re&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ee.width,ee.height,_e,Ue,ee.data):t.texImage2D(i.TEXTURE_2D,ue,N,ee.width,ee.height,0,_e,Ue,ee.data)}else if(w.isDataArrayTexture)if(ve){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,N,ie.width,ie.height,ie.depth),Re)if(w.layerUpdates.size>0){let ue=Lh(ie.width,ie.height,w.format,w.type);for(let rt of w.layerUpdates){let Ve=ie.data.subarray(rt*ue/ie.data.BYTES_PER_ELEMENT,(rt+1)*ue/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,ie.width,ie.height,1,_e,Ue,Ve)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,_e,Ue,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,N,ie.width,ie.height,ie.depth,0,_e,Ue,ie.data);else if(w.isData3DTexture)ve?(Ae&&t.texStorage3D(i.TEXTURE_3D,je,N,ie.width,ie.height,ie.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,_e,Ue,ie.data)):t.texImage3D(i.TEXTURE_3D,0,N,ie.width,ie.height,ie.depth,0,_e,Ue,ie.data);else if(w.isFramebufferTexture){if(Ae)if(ve)t.texStorage2D(i.TEXTURE_2D,je,N,ie.width,ie.height);else{let ue=ie.width,rt=ie.height;for(let Ve=0;Ve<je;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,N,ue,rt,0,_e,Ue,null),ue>>=1,rt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ue=i.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==ue){ue.appendChild(ie),d.add(w),ue.onpaint=ot=>{let Ht=ot.changedElements;for(let Un of d)Ht.includes(Un.image)&&(Un.needsUpdate=!0)},ue.requestPaint();return}let rt;try{rt=ue.getElementImageDefaultSize(ie)}catch(ot){if(ot.name!=="InvalidStateError")throw ot;ue.requestPaint();return}let Ve=Math.ceil(rt.width),Ce=Math.ceil(rt.height);if(Ve===0||Ce===0)return;(Ae||R.__width!==Ve||R.__height!==Ce)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ve,Ce,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Ve,R.__height=Ce),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ie,{width:Ve,height:Ce}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(ve&&Ae){let ue=$e(he[0]);t.texStorage2D(i.TEXTURE_2D,je,N,ue.width,ue.height)}for(let ue=0,rt=he.length;ue<rt;ue++)ee=he[ue],ve?Re&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,_e,Ue,ee):t.texImage2D(i.TEXTURE_2D,ue,N,_e,Ue,ee);w.generateMipmaps=!1}else if(ve){if(Ae){let ue=$e(ie);t.texStorage2D(i.TEXTURE_2D,je,N,ue.width,ue.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Ue,ie)}else t.texImage2D(i.TEXTURE_2D,0,N,_e,Ue,ie);b(w)&&w.mipmapsAutoUpdate===!0&&y(ce),be.__version=xe.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Ee(R,w,W){if(w.image.length!==6)return;let ce=Te(R,w),ae=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);let xe=n.get(ae);if(ae.version!==xe.__version||ce===!0){t.activeTexture(i.TEXTURE0+W);let be=mt.getPrimaries(mt.workingColorSpace),ne=w.colorSpace===Ti?null:mt.getPrimaries(w.colorSpace),ie=w.colorSpace===Ti||be===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let _e=w.isCompressedTexture||w.image[0].isCompressedTexture,Ue=w.image[0]&&w.image[0].isDataTexture,N=[];for(let Ce=0;Ce<6;Ce++)!_e&&!Ue?N[Ce]=_(w.image[Ce],!0,s.maxCubemapSize):N[Ce]=Ue?w.image[Ce].image:w.image[Ce],N[Ce]=We(w,N[Ce]);let ee=N[0],he=r.convert(w.format,w.colorSpace),ve=r.convert(w.type),Ae=M(w.internalFormat,he,ve,w.normalized,w.colorSpace),Re=w.isVideoTexture!==!0,je=xe.__version===void 0||ce===!0,ue=ae.dataReady,rt=S(w,ee);se(i.TEXTURE_CUBE_MAP,w);let Ve;if(w.isDepthTexture){if(Ae=v(w.format===li,w.type),je)if(Re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,ee.width,ee.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ae,ee.width,ee.height,0,he,ve,null)}else if(_e){Re&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,Ae,ee.width,ee.height);for(let Ce=0;Ce<6;Ce++){Ve=N[Ce].mipmaps;for(let ot=0;ot<Ve.length;ot++){let Ht=Ve[ot];w.format!==Pn?he!==null?Re?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ot,0,0,Ht.width,Ht.height,he,Ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ot,Ae,Ht.width,Ht.height,0,Ht.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ot,0,0,Ht.width,Ht.height,he,ve,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ot,Ae,Ht.width,Ht.height,0,he,ve,Ht.data)}}}else{if(Ve=w.mipmaps,Re&&je){Ve.length>0&&rt++;let Ce=$e(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,Ae,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(Ue){Re?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,N[Ce].width,N[Ce].height,he,ve,N[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ae,N[Ce].width,N[Ce].height,0,he,ve,N[Ce].data);for(let ot=0;ot<Ve.length;ot++){let Un=Ve[ot].image[Ce].image;Re?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ot+1,0,0,Un.width,Un.height,he,ve,Un.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ot+1,Ae,Un.width,Un.height,0,he,ve,Un.data)}}else{Re?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,he,ve,N[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ae,he,ve,N[Ce]);for(let ot=0;ot<Ve.length;ot++){let Ht=Ve[ot];Re?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ot+1,0,0,he,ve,Ht.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ot+1,Ae,he,ve,Ht.image[Ce])}}}b(w)&&w.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),xe.__version=ae.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function pe(R,w,W,ce,ae,xe){let be=r.convert(W.format,W.colorSpace),ne=r.convert(W.type),ie=M(W.internalFormat,be,ne,W.normalized,W.colorSpace),_e=n.get(w),Ue=n.get(W);if(Ue.__renderTarget=w,!_e.__hasExternalTextures){let N=Math.max(1,w.width>>xe),ee=Math.max(1,w.height>>xe);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,xe,ie,N,ee,w.depth,0,be,ne,null):t.texImage2D(ae,xe,ie,N,ee,0,be,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ge(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ae,Ue.__webglTexture,0,Tt(w)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,ae,Ue.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(R,w,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let ce=w.depthTexture,ae=ce&&ce.isDepthTexture?ce.type:null,xe=v(w.stencilBuffer,ae),be=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(w),xe,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(w),xe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,xe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,R)}else{let ce=w.textures;for(let ae=0;ae<ce.length;ae++){let xe=ce[ae],be=r.convert(xe.format,xe.colorSpace),ne=r.convert(xe.type),ie=M(xe.internalFormat,be,ne,xe.normalized,xe.colorSpace);ge(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(w),ie,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(w),ie,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ie,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(R,w,W){let ce=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=n.get(w.depthTexture);ae.__renderTarget=w;let xe=ce?w.depthTexture.image[0]:w.depthTexture.image;(!ae.__webglTexture||xe.width!==w.width||xe.height!==w.height)&&(xe.width=w.width,xe.height=w.height,w.depthTexture.needsUpdate=!0),ce?de(w.depthTexture,0):J(w.depthTexture,0);let be=ae.__webglTexture,ne=Tt(w),ie=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,_e=w.depthTexture.format===li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ni)ge(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,ie,be,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,_e,ie,be,0);else if(w.depthTexture.format===li)ge(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,ie,be,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,_e,ie,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(R){let w=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let ce=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ce){let ae=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ce.removeEventListener("dispose",ae)};ce.addEventListener("dispose",ae),w.__depthDisposeCallback=ae}w.__boundDepthTexture=ce}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let ce=0;ce<6;ce++)Ne(w.__webglFramebuffer[ce],R,ce);else R.texture.mipmaps.length>0?Ne(w.__webglFramebuffer[0],R,0):Ne(w.__webglFramebuffer,R,0);else if(W){w.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ce]),w.__webglDepthbuffer[ce]===void 0)w.__webglDepthbuffer[ce]=i.createRenderbuffer(),Ge(w.__webglDepthbuffer[ce],R,!1);else{let ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=w.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,xe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Ge(w.__webglDepthbuffer,R,!1);else{let ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(R,w,W){let ce=n.get(R);w!==void 0&&pe(ce.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&it(R)}function yt(R){let w=R.texture,W=n.get(R),ce=n.get(w);R.addEventListener("dispose",L),I(R);let ae=R.textures,xe=R.isWebGLCubeRenderTarget===!0,be=ae.length>1;if(be||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=w.version,a.memory.textures++),xe){W.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(w.mipmaps.length>0){W.__webglFramebuffer[ne]=[];for(let ie=0;ie<w.mipmaps.length;ie++)W.__webglFramebuffer[ne][ie]=i.createFramebuffer()}else W.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(w.mipmaps.length>0){W.__webglFramebuffer=[];for(let ne=0;ne<w.mipmaps.length;ne++)W.__webglFramebuffer[ne]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(be)for(let ne=0,ie=ae.length;ne<ie;ne++){let _e=n.get(ae[ne]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ge(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ne=0;ne<ae.length;ne++){let ie=ae[ne];W.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ne]);let _e=r.convert(ie.format,ie.colorSpace),Ue=r.convert(ie.type),N=M(ie.internalFormat,_e,Ue,ie.normalized,ie.colorSpace,R.isXRRenderTarget===!0),ee=Tt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,N,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,W.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Ge(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),se(i.TEXTURE_CUBE_MAP,w);for(let ne=0;ne<6;ne++)if(w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)pe(W.__webglFramebuffer[ne][ie],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else pe(W.__webglFramebuffer[ne],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);b(w)?y(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(be){for(let ne=0,ie=ae.length;ne<ie;ne++){let _e=ae[ne],Ue=n.get(_e),N=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(N=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,Ue.__webglTexture),se(N,_e),pe(W.__webglFramebuffer,R,_e,i.COLOR_ATTACHMENT0+ne,N,0),b(_e)&&y(N)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ne=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,ce.__webglTexture),se(ne,w),w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)pe(W.__webglFramebuffer[ie],R,w,i.COLOR_ATTACHMENT0,ne,ie);else pe(W.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,ne,0);b(w)?y(ne):w.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&it(R)}function F(R){let w=R.textures;for(let W=0,ce=w.length;W<ce;W++){let ae=w[W];if(b(ae)&&ae.mipmapsAutoUpdate===!0){let xe=A(R),be=n.get(ae).__webglTexture;t.bindTexture(xe,be),y(xe),t.unbindTexture()}}}let zt=[];function qe(R){if(R.samples>0){if(ge(R)===!1){let w=R.textures,W=R.width,ce=R.height,ae=i.COLOR_BUFFER_BIT,xe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(R),ne=w.length>1;if(ne)for(let _e=0;_e<w.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let _e=0;_e<w.length;_e++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[_e]);let Ue=n.get(w[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ue,0)}i.blitFramebuffer(0,0,W,ce,0,0,W,ce,ae,i.NEAREST),l===!0&&(zt.length=0,zt.push(i.COLOR_ATTACHMENT0+_e),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&zt.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let _e=0;_e<w.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,be.__webglColorRenderbuffer[_e]);let Ue=n.get(w[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,Ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Tt(R){return Math.min(s.maxSamples,R.samples)}function ge(R){let w=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Pt(R){let w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function We(R,w){let W=R.colorSpace,ce=R.format,ae=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Rr&&W!==Ti&&(mt.getTransfer(W)===Rt?(ce!==Pn||ae!==bn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",W)),w}function $e(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=Q,this.getTextureUnits=me,this.setTextureUnits=G,this.setTexture2D=J,this.setTexture2DArray=oe,this.setTexture3D=we,this.setTextureCube=de,this.rebindTextures=at,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ge,this.dispose=O}function q_(i,e){function t(n,s=Ti){let r,a=mt.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vh)return i.BYTE;if(n===xh)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===ol)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===bh)return i.ALPHA;if(n===Mh)return i.RGB;if(n===Pn)return i.RGBA;if(n===ni)return i.DEPTH_COMPONENT;if(n===li)return i.DEPTH_STENCIL;if(n===hl)return i.RED;if(n===ul)return i.RED_INTEGER;if(n===Hi)return i.RG;if(n===dl)return i.RG_INTEGER;if(n===fl)return i.RGBA_INTEGER;if(n===ca||n===ha||n===ua||n===da)if(a===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pl||n===ml||n===gl||n===vl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xl||n===_l||n===yl||n===bl||n===Ml||n===fa||n===Sl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xl||n===_l)return a===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bl)return r.COMPRESSED_R11_EAC;if(n===Ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fa)return r.COMPRESSED_RG11_EAC;if(n===Sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wl||n===Tl||n===Al||n===El||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Fl||n===Ul||n===Ol)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Al)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===El)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Il)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ll)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ul)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ol)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bl||n===zl||n===kl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Bl)return a===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gl||n===Vl||n===pa||n===Hl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var X_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,$h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Vr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rn({vertexShader:X_,fragmentShader:$_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yh=class extends ii{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new $h,m={},_=t.getContextAttributes(),b=null,y=null,A=[],M=[],v=new re,S=null,I=null,E=new un;E.viewport=new Nt;let C=new un;C.viewport=new Nt;let L=[E,C],P=new il,k=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let J=A[z];return J===void 0&&(J=new ks,A[z]=J),J.getTargetRaySpace()},this.getControllerGrip=function(z){let J=A[z];return J===void 0&&(J=new ks,A[z]=J),J.getGripSpace()},this.getHand=function(z){let J=A[z];return J===void 0&&(J=new ks,A[z]=J),J.getHandSpace()};function V(z){let J=M.indexOf(z.inputSource);if(J===-1)return;let oe=A[J];oe!==void 0&&(oe.update(z.inputSource,z.frame,c||a),oe.dispatchEvent({type:z.type,data:z.inputSource}))}function B(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",j);for(let z=0;z<A.length;z++){let J=M[z];J!==null&&(M[z]=null,A[z].disconnect(J))}k=null,O=null,g.reset();for(let z in m)delete m[z];if(e.setRenderTarget(b),f=null,u=null,d=null,s=null,y=null,K.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),I!==null){let z=I.camera;z.fov=I.fov,z.zoom=I.zoom,z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",B),s.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,we=null,de=null;_.depth&&(de=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=_.stencil?li:ni,we=_.stencil?us:$n);let Le={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Le),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Tn(u.textureWidth,u.textureHeight,{format:Pn,type:bn,depthTexture:new yi(u.textureWidth,u.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let oe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Tn(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),K.setContext(s),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(z){for(let J=0;J<z.removed.length;J++){let oe=z.removed[J],we=M.indexOf(oe);we>=0&&(M[we]=null,A[we].disconnect(oe))}for(let J=0;J<z.added.length;J++){let oe=z.added[J],we=M.indexOf(oe);if(we===-1){for(let Le=0;Le<A.length;Le++)if(Le>=M.length){M.push(oe),we=Le;break}else if(M[Le]===null){M[Le]=oe,we=Le;break}if(we===-1)break}let de=A[we];de&&de.connect(oe)}}function H(z,J){J===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(J.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let J=z.near,oe=z.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(oe=g.depthFar)),P.near=C.near=E.near=J,P.far=C.far=E.far=oe,(k!==P.near||O!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),k=P.near,O=P.far),P.layers.mask=z.layers.mask|6,E.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let we=z.parent,de=P.cameras;H(P,we);for(let Le=0;Le<de.length;Le++)H(de[Le],we);P.projectionMatrix.copy(E.projectionMatrix),P.projectionMatrixInverse.copy(E.projectionMatrixInverse),I===null&&z.isPerspectiveCamera&&(I={camera:z,fov:z.fov,zoom:z.zoom}),Q(z,P,we)};function Q(z,J,oe){oe===null?z.matrix.copy(J.matrixWorld):(z.matrix.copy(oe.matrixWorld),z.matrix.invert(),z.matrix.multiply(J.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(J.projectionMatrix),z.projectionMatrixInverse.copy(J.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Eo*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(z){l=z,u!==null&&(u.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(z){return m[z]};let me=null;function G(z,J){if(h=J.getViewerPose(c||a),p=J,h!==null){let oe=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let we=!1;oe.length!==P.cameras.length&&(P.cameras.length=0,we=!0);for(let He=0;He<oe.length;He++){let se=oe[He],Te=null;if(f!==null)Te=f.getViewport(se);else{let le=d.getViewSubImage(u,se);Te=le.viewport,He===0&&(e.setRenderTargetTextures(y,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(y))}let Y=L[He];Y===void 0&&(Y=new un,Y.layers.enable(He),Y.viewport=new Nt,L[He]=Y),Y.matrix.fromArray(se.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(se.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(Te.x,Te.y,Te.width,Te.height),He===0&&(P.matrix.copy(Y.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),we===!0&&P.cameras.push(Y)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let He=d.getDepthInformation(oe[0]);He&&He.isValid&&He.texture&&g.init(He,s.renderState)}if(de&&de.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let He=0;He<oe.length;He++){let se=oe[He].camera;if(se){let Te=m[se];Te||(Te=new Vr,m[se]=Te);let Y=d.getCameraImage(se);Te.sourceTexture=Y}}}}for(let oe=0;oe<A.length;oe++){let we=M[oe],de=A[oe];we!==null&&de!==void 0&&de.update(we,J,c||a)}me&&me(z,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),p=null}let K=new $f;K.setAnimationLoop(G),this.setAnimationLoop=function(z){me=z},this.dispose=function(){}}},Y_=new dt,ip=new et;ip.set(-1,0,0,0,1,0,0,0,1);function Z_(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Ch(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,b,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Yt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Yt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),b=_.envMap,y=_.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(Y_.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ip),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function J_(i,e,t,n){let s={},r={};function a(_,b){let y=b.program;n.uniformBlockBinding(_,y,s[_.id])}function o(_,b){let y=s[_.id];y===void 0&&(p(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",g));let A=b.program;n.updateUBOMapping(_,A);let M=e.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let b=i.createBuffer(),y=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,y,A),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(_){let b=s[_.id],y=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,v=y.length;M<v;M++){let S=y[M];if(Array.isArray(S))for(let I=0,E=S.length;I<E;I++)h(S[I],M,I,A);else h(S,M,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,b,y,A){if(u(_,b,y,A)===!0){let M=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let I=0;I<v.length;I++){let E=v[I],C=x(E,!0);d(E,_.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function d(_,b,y){typeof _=="number"||typeof _=="boolean"?b[y]=_:_.isMatrix3?(b[y]=_.elements[0],b[y+1]=_.elements[1],b[y+2]=_.elements[2],b[y+3]=0,b[y+4]=_.elements[3],b[y+5]=_.elements[4],b[y+6]=_.elements[5],b[y+7]=0,b[y+8]=_.elements[6],b[y+9]=_.elements[7],b[y+10]=_.elements[8],b[y+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-y),y):_.toArray(b,y)}function u(_,b,y,A){let M=_.value,v=b+"_"+y;if(Array.isArray(M)){A[v]===void 0&&(A[v]=[]);let S=A[v],I=!1;for(let E=0;E<M.length;E++)f(M[E],S,E)===!0&&(I=!0);return I}return f(M,A,v)}function f(_,b,y){if(b[y]===void 0)return typeof _=="number"||typeof _=="boolean"?b[y]=_:ArrayBuffer.isView(_)?b[y]=_.slice():b[y]=_.clone(),!0;{let A=b[y];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return b[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function p(_){let b=_.uniforms,y=0,A=16;for(let v=0,S=b.length;v<S;v++){let I=Array.isArray(b[v])?b[v]:[b[v]];for(let E=0,C=I.length;E<C;E++){let L=I[E],P=Array.isArray(L.value)?L.value:[L.value],k=Array.isArray(b[v])||Array.isArray(L.value),O=y;for(let B=0,j=P.length;B<j;B++){let H=P[B],Q=x(H,k),me=y%A,G=me%Q.boundary,K=me+G;y+=G,K!==0&&A-K<Q.storage&&(y+=A-K),B===0&&(O=y),y+=Q.storage}let V=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new V((y-O)/Float32Array.BYTES_PER_ELEMENT),L.__offset=O}}let M=y%A;return M>0&&(y+=A-M),_.__size=y,_.__cache={},this}function x(_,b){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(_){let b=_.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var K_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ci=null;function j_(){return ci===null&&(ci=new is(K_,16,16,Hi,In),ci.name="DFG_LUT",ci.minFilter=nn,ci.magFilter=nn,ci.wrapS=Qn,ci.wrapT=Qn,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}var Jl=class{constructor(e={}){let{canvas:t=uf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=bn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,g=new Set([fl,dl,ul]),m=new Set([bn,$n,Qs,us,ll,cl]),_=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,v=[],S=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,L=null,P=null,k=null,O=null;this._outputColorSpace=Vt;let V=0,B=0,j=null,H=-1,Q=null,me=new Nt,G=new Nt,K=null,z=new Ye(0),J=0,oe=t.width,we=t.height,de=1,Le=null,Ct=null,He=new Nt(0,0,oe,we),se=new Nt(0,0,oe,we),Te=!1,Y=new Ui,le=new Lo,fe=!1,Ee=!1,pe=new dt,Ge=new D,Ne=new Nt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function yt(){return j===null?de:1}let F=n;function zt(T,U){return t.getContext(T,U)}let qe,Tt,ge,Pt,We,$e,R,w,W,ce,ae,xe,be,ne,ie,_e,Ue,N,ee,he,ve,Ae,Re;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",rt,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),F===null){let U="webgl2";if(F=zt(U,T),F===null)throw zt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(T){throw t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Je("WebGLRenderer: "+T.message),T}function je(){qe=new cx(F),qe.init(),ve=new q_(F,qe),Tt=new jv(F,qe,e,ve),ge=new H_(F,qe),Tt.reversedDepthBuffer&&u&&ge.buffers.depth.setReversed(!0),P=F.createFramebuffer(),k=F.createFramebuffer(),O=F.createFramebuffer(),Pt=new dx(F),We=new C_,$e=new W_(F,qe,ge,We,Tt,ve,Pt),R=new lx(E),w=new u0(F),Ae=new Jv(F,w),W=new hx(F,w,Pt,Ae),ce=new px(F,W,w,Ae,Pt),N=new fx(F,Tt,$e),ie=new Qv(We),ae=new R_(E,R,qe,Tt,Ae,ie),xe=new Z_(E,We),be=new P_,ne=new O_(qe),Ue=new Zv(E,R,ge,ce,p,l),_e=new V_(E,ce,Tt),Re=new J_(F,Pt,Tt,ge),ee=new Kv(F,qe,Pt),he=new ux(F,qe,Pt),Pt.programs=ae.programs,E.capabilities=Tt,E.extensions=qe,E.properties=We,E.renderLists=be,E.shadowMap=_e,E.state=ge,E.info=Pt}x!==bn&&(I=new gx(x,t.width,t.height,o,s,r));let ue=new Yh(E,F);this.xr=ue,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=qe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=qe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(T){T===void 0||T===de||(de=T,this.setSize(oe,we,!1))},this.getSize=function(T){return T.set(oe,we)},this.setSize=function(T,U,$=!0){if(ue.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=T,we=U,t.width=Math.floor(T*de),t.height=Math.floor(U*de),$===!0&&(t.style.width=T+"px",t.style.height=U+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(oe*de,we*de).floor()},this.setDrawingBufferSize=function(T,U,$){oe=T,we=U,de=$,t.width=Math.floor(T*$),t.height=Math.floor(U*$),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(x===bn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(me)},this.getViewport=function(T){return T.copy(He)},this.setViewport=function(T,U,$,q){T.isVector4?He.set(T.x,T.y,T.z,T.w):He.set(T,U,$,q),ge.viewport(me.copy(He).multiplyScalar(yt()).round())},this.getScissor=function(T){return T.copy(se)},this.setScissor=function(T,U,$,q){T.isVector4?se.set(T.x,T.y,T.z,T.w):se.set(T,U,$,q),ge.scissor(G.copy(se).multiplyScalar(yt()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(T){ge.setScissorTest(Te=T)},this.setOpaqueSort=function(T){Le=T},this.setTransparentSort=function(T){Ct=T},this.getClearColor=function(T){return T.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,$=!0){let q=0;if(T){let X=!1;if(j!==null){let Me=j.texture.format;X=g.has(Me)}if(X){let Me=j.texture.type,Oe=m.has(Me),Se=Ue.getClearColor(),Pe=Ue.getClearAlpha(),Xe=Se.r,Qe=Se.g,pt=Se.b;Oe?(_[0]=Xe,_[1]=Qe,_[2]=pt,_[3]=Pe,F.clearBufferuiv(F.COLOR,0,_)):(b[0]=Xe,b[1]=Qe,b[2]=pt,b[3]=Pe,F.clearBufferiv(F.COLOR,0,b))}else q|=F.COLOR_BUFFER_BIT}U&&(q|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&F.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),L=T},this.dispose=function(){t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),I!==null&&I.dispose(),Ue.dispose(),be.dispose(),ne.dispose(),$e.dispose(),We.dispose(),R.dispose(),ce.dispose(),W.dispose(),Ae.dispose(),Re.dispose(),ae.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Lu),ue.removeEventListener("sessionend",Du),Yi.stop()};function rt(T){T.preventDefault(),Pr("WebGLRenderer: Context Lost."),C=!0}function Ve(){Pr("WebGLRenderer: Context Restored."),C=!1;let T=Pt.autoReset,U=_e.enabled,$=_e.autoUpdate,q=_e.needsUpdate,X=_e.type;je(),Pt.autoReset=T,_e.enabled=U,_e.autoUpdate=$,_e.needsUpdate=q,_e.type=X}function Ce(T){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ot(T){let U=T.target;U.removeEventListener("dispose",ot),Ht(U)}function Ht(T){Un(T),We.remove(T)}function Un(T){let U=We.get(T).programs;U!==void 0&&(U.forEach(function($){ae.releaseProgram($)}),(T.isShaderMaterial||T.isNodeMaterial)&&ae.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,$,q,X,Me){U===null&&(U=it);let Oe=X.isMesh&&X.matrixWorld.determinantAffine()<0,Se=qp(T,U,$,q,X);ge.setMaterial(q,Oe);let Pe=$.index,Xe=1;if(q.wireframe===!0){if(Pe=W.getWireframeAttribute($),Pe===void 0)return;Xe=2}let Qe=$.drawRange,pt=$.attributes.position,ke=Qe.start*Xe,ut=(Qe.start+Qe.count)*Xe;Me!==null&&(ke=Math.max(ke,Me.start*Xe),ut=Math.min(ut,(Me.start+Me.count)*Xe)),Pe!==null?(ke=Math.max(ke,0),ut=Math.min(ut,Pe.count)):pt!=null&&(ke=Math.max(ke,0),ut=Math.min(ut,pt.count));let Gt=ut-ke;if(Gt<0||Gt===1/0)return;Ae.setup(X,q,Se,$,Pe);let Dt,Lt=ee;if(Pe!==null&&(Dt=w.get(Pe),Lt=he,Lt.setIndex(Dt)),X.isMesh)q.wireframe===!0?(ge.setLineWidth(q.wireframeLinewidth*yt()),Lt.setMode(F.LINES)):Lt.setMode(F.TRIANGLES);else if(X.isLine){let on=q.linewidth;on===void 0&&(on=1),ge.setLineWidth(on*yt()),X.isLineSegments?Lt.setMode(F.LINES):X.isLineLoop?Lt.setMode(F.LINE_LOOP):Lt.setMode(F.LINE_STRIP)}else X.isPoints?Lt.setMode(F.POINTS):X.isSprite&&Lt.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(qe.get("WEBGL_multi_draw"))Lt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let on=X._multiDrawStarts,Be=X._multiDrawCounts,mn=X._multiDrawCount,At=Pe?w.get(Pe).bytesPerElement:1,Zi=We.get(q).currentProgram.getUniforms();for(let ln=0;ln<mn;ln++)Zi.setValue(F,"_gl_DrawID",ln),Lt.render(on[ln]/At,Be[ln])}else if(X.isInstancedMesh)Lt.renderInstances(ke,Gt,X.count);else if($.isInstancedBufferGeometry){let on=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Be=Math.min($.instanceCount,on);Lt.renderInstances(ke,Gt,Be)}else Lt.render(ke,Gt)};function Pu(T,U,$,q){L!==null&&T.isNodeMaterial&&L.setObject(q,T),fe===!0&&ie.setState(T,$,!1),T.transparent===!0&&T.side===gt&&T.forceSinglePass===!1?(T.side=Yt,T.needsUpdate=!0,fr(T,U,q),T.side=Gi,T.needsUpdate=!0,fr(T,U,q),T.side=gt):fr(T,U,q)}this.compile=function(T,U,$=null){$===null&&($=T),L!==null&&L.renderStart(T,U,$),M=ne.get($),M.init(U),S.push(M),$.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),T!==$&&T.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),L!==null&&L.updateLights(M.state.lightsArray),Ee=this.localClippingEnabled,fe=ie.init(this.clippingPlanes,Ee),fe===!0&&ie.setGlobalState(this.clippingPlanes,U),L!==null&&_e.render(M.state.shadowsArray,$,U);let q=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Me=X.material;if(Me)if(Array.isArray(Me))for(let Oe=0;Oe<Me.length;Oe++){let Se=Me[Oe];Pu(Se,$,U,X),q.add(Se)}else Pu(Me,$,U,X),q.add(Me)}),M=S.pop(),L!==null&&L.renderEnd(),q},this.compileAsync=function(T,U,$=null){let q=this.compile(T,U,$);return new Promise(X=>{function Me(){if(q.forEach(function(Oe){let Pe=We.get(Oe).currentProgram;(Pe===void 0||Pe.isReady())&&q.delete(Oe)}),q.size===0){X(T);return}setTimeout(Me,10)}qe.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let mc=null;function Hp(T){mc&&mc(T)}function Lu(){Yi.stop()}function Du(){Yi.start()}let Yi=new $f;Yi.setAnimationLoop(Hp),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(T){mc=T,ue.setAnimationLoop(T),T===null?Yi.stop():Yi.start()},ue.addEventListener("sessionstart",Lu),ue.addEventListener("sessionend",Du),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(T,U);let $=ue.enabled===!0&&ue.isPresenting===!0,q=I!==null&&(j===null||$)&&I.begin(E,j);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(U),U=ue.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,U,j),M=ne.get(T,S.length),M.init(U),M.state.textureUnits=$e.getTextureUnits(),S.push(M),pe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?le.setFromArrayCamera(U):Y.setFromProjectionMatrix(pe,Dn,U.reversedDepth),Ee=this.localClippingEnabled,fe=ie.init(this.clippingPlanes,Ee),A=be.get(T,v.length),A.init(),v.push(A),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Oe=E.xr.getDepthSensingMesh();Oe!==null&&gc(Oe,U,-1/0,E.sortObjects)}gc(T,U,0,E.sortObjects),A.finish(),L!==null&&L.updateLights(M.state.lightsArray),E.sortObjects===!0&&A.sort(Le,Ct),at=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,at&&Ue.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),fe===!0&&ie.beginShadows();let X=M.state.shadowsArray;if(_e.render(X,T,U),fe===!0&&ie.endShadows(),(q&&I.hasRenderPass())===!1){let Oe=A.opaque,Se=A.transmissive;if(M.setupLights(),U.isArrayCamera){let Pe=U.cameras;if(Se.length>0)for(let Xe=0,Qe=Pe.length;Xe<Qe;Xe++){let pt=Pe[Xe];Fu(Oe,Se,T,pt)}at&&Ue.render(T);for(let Xe=0,Qe=Pe.length;Xe<Qe;Xe++){let pt=Pe[Xe];Nu(A,T,pt,pt.viewport)}}else Se.length>0&&Fu(Oe,Se,T,U),at&&Ue.render(T),Nu(A,T,U)}j!==null&&B===0&&($e.updateMultisampleRenderTarget(j),$e.updateRenderTargetMipmap(j)),q&&I.end(E),T.isScene===!0&&T.onAfterRender(E,T,U),Ae.resetDefaultState(),H=-1,Q=null,S.pop(),S.length>0?(M=S[S.length-1],$e.setTextureUnits(M.state.textureUnits),fe===!0&&ie.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,L!==null&&L.renderEnd()};function gc(T,U,$,q){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Oe=U.isArrayCamera?le:Y;if(!T.frustumCulled||T.intersectsFrustum(Oe)){q&&Ne.setFromMatrixPosition(T.matrixWorld).applyMatrix4(pe);let Se=ce.update(T),Pe=T.material;Pe.visible&&A.push(T,Se,Pe,$,Ne.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let Oe=U.isArrayCamera?le:Y;if(!T.frustumCulled||T.intersectsFrustum(Oe)){let Se=ce.update(T),Pe=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ne.copy(T.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Ne.copy(Se.boundingSphere.center)),Ne.applyMatrix4(T.matrixWorld).applyMatrix4(pe)),Array.isArray(Pe)){let Xe=Se.groups;for(let Qe=0,pt=Xe.length;Qe<pt;Qe++){let ke=Xe[Qe],ut=Pe[ke.materialIndex];ut&&ut.visible&&A.push(T,Se,ut,$,Ne.z,ke,U)}}else Pe.visible&&A.push(T,Se,Pe,$,Ne.z,null,U)}}}let Me=T.children;for(let Oe=0,Se=Me.length;Oe<Se;Oe++)gc(Me[Oe],U,$,q)}function Nu(T,U,$,q){let{opaque:X,transmissive:Me,transparent:Oe}=T;M.setupLightsView($),fe===!0&&ie.setGlobalState(E.clippingPlanes,$),q&&ge.viewport(me.copy(q)),X.length>0&&La(X,U,$),Me.length>0&&La(Me,U,$),Oe.length>0&&La(Oe,U,$),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Fu(T,U,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[q.id]===void 0){let ke=qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[q.id]=new Tn(1,1,{generateMipmaps:!0,type:ke?In:bn,minFilter:hs,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let Me=M.state.transmissionRenderTarget[q.id],Oe=q.viewport||me;Me.setSize(Oe.z*E.transmissionResolutionScale,Oe.w*E.transmissionResolutionScale);let Se=E.getRenderTarget(),Pe=E.getActiveCubeFace(),Xe=E.getActiveMipmapLevel();E.setRenderTarget(Me),E.getClearColor(z),J=E.getClearAlpha(),J<1&&E.setClearColor(16777215,.5),E.clear(),at&&Ue.render($);let Qe=E.toneMapping;E.toneMapping=oi;let pt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),M.setupLightsView(q),fe===!0&&ie.setGlobalState(E.clippingPlanes,q),La(T,$,q),$e.updateMultisampleRenderTarget(Me),$e.updateRenderTargetMipmap(Me),qe.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let ut=0,Gt=U.length;ut<Gt;ut++){let Dt=U[ut],{object:Lt,geometry:on,material:Be,group:mn}=Dt;if(Be.side===gt&&Lt.layers.test(q.layers)){let At=Be.side;Be.side=Yt,Be.needsUpdate=!0,Uu(Lt,$,q,on,Be,mn),Be.side=At,Be.needsUpdate=!0,ke=!0}}ke===!0&&($e.updateMultisampleRenderTarget(Me),$e.updateRenderTargetMipmap(Me))}E.setRenderTarget(Se,Pe,Xe),E.setClearColor(z,J),pt!==void 0&&(q.viewport=pt),E.toneMapping=Qe}function La(T,U,$){let q=U.isScene===!0?U.overrideMaterial:null;for(let X=0,Me=T.length;X<Me;X++){let Oe=T[X],{object:Se,geometry:Pe,group:Xe}=Oe,Qe=Oe.material;Qe.allowOverride===!0&&q!==null&&(Qe=q),Se.layers.test($.layers)&&Uu(Se,U,$,Pe,Qe,Xe)}}function Uu(T,U,$,q,X,Me){L!==null&&X.isNodeMaterial&&L.setObject(T,X),T.onBeforeRender(E,U,$,q,X,Me),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(E,U,$,q,T,Me),X.transparent===!0&&X.side===gt&&X.forceSinglePass===!1?(X.side=Yt,X.needsUpdate=!0,E.renderBufferDirect($,U,q,X,T,Me),X.side=Gi,X.needsUpdate=!0,E.renderBufferDirect($,U,q,X,T,Me),X.side=gt):E.renderBufferDirect($,U,q,X,T,Me),T.onAfterRender(E,U,$,q,X,Me)}function Ou(T){let U=0;for(let $ of T)$.texture!==null&&U++;return U}function fr(T,U,$){U.isScene!==!0&&(U=it);let q=We.get(T),X=M.state.lights,Me=M.state.shadowsArray,Oe=X.state.version,Se=ae.getParameters(T,X.state,Me,U,$,M.state.lightProbeGridArray),Pe=ae.getProgramCacheKey(Se),Xe=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,q.fog=U.fog;let Qe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=R.get(T.envMap||q.environment,Qe),q.envMapRotation=q.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Xe===void 0&&(T.addEventListener("dispose",ot),Xe=new Map,q.programs=Xe,q.programVariants=new Map);let pt=Xe.get(Pe);if(pt!==void 0){if(q.currentProgram===pt&&q.lightsStateVersion===Oe)return zu(T,Se),pt}else Se.uniforms=ae.getUniforms(T),L!==null&&T.isNodeMaterial&&L.build(T,$,Se),T.onBeforeCompile(Se,E),pt=ae.acquireProgram(Se,Pe),Xe.set(Pe,pt),q.uniforms=Se.uniforms;let ke=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ke.clippingPlanes=ie.uniform),zu(T,Se),q.needsLights=$p(T),q.lightsStateVersion=Oe,q.needsLights&&(ke.ambientLightColor.value=X.state.ambient,ke.sunLights.value=X.state.sun,ke.sunLightShadows.value=X.state.sunShadow,ke.directionalLights.value=X.state.directional,ke.directionalLightShadows.value=X.state.directionalShadow,ke.spotLights.value=X.state.spot,ke.spotLightShadows.value=X.state.spotShadow,ke.rectAreaLights.value=X.state.rectArea,ke.ltc_1.value=X.state.rectAreaLTC1,ke.ltc_2.value=X.state.rectAreaLTC2,ke.pointLights.value=X.state.point,ke.pointLightShadows.value=X.state.pointShadow,ke.hemisphereLights.value=X.state.hemi,ke.sunShadowMatrix.value=X.state.sunShadowMatrix,ke.sunShadowCascade.value=X.state.sunShadowCascade,ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ke.spotLightMatrix.value=X.state.spotLightMatrix,ke.spotLightMap.value=X.state.spotLightMap,ke.pointShadowMatrix.value=X.state.pointShadowMatrix),q.numLightProbeGrids=Ou(M.state.lightProbeGridArray),q.currentProgram=pt,q.uniformsList=null,pt}function Wp(T,U,$,q,X){let Me=We.get(T),Oe=Me.currentProgram.id+","+q+","+X,Se=Me.programVariants.get(Oe);return Se===void 0?(Se=fr(T,U,$),Me.programVariants.set(Oe,Se)):(Me.currentProgram=Se,Me.uniformsList=null,Me.outputColorSpace=q,Me.toneMapping=X),Se}function Bu(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=er.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function zu(T,U){let $=We.get(T);$.outputColorSpace=U.outputColorSpace,$.batching=U.batching,$.batchingColor=U.batchingColor,$.instancing=U.instancing,$.instancingColor=U.instancingColor,$.instancingMorph=U.instancingMorph,$.skinning=U.skinning,$.morphTargets=U.morphTargets,$.morphNormals=U.morphNormals,$.morphColors=U.morphColors,$.morphTargetsCount=U.morphTargetsCount,$.numClippingPlanes=U.numClippingPlanes,$.numIntersection=U.numClipIntersection,$.vertexAlphas=U.vertexAlphas,$.vertexTangents=U.vertexTangents,$.toneMapping=U.toneMapping}function qp(T,U,$,q,X){U.isScene!==!0&&(U=it),$e.resetTextureUnits();let Me=U.fog,Oe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?U.environment:null,Se=j===null?E.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:mt.workingColorSpace,Pe=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Xe=R.get(q.envMap||Oe,Pe),Qe=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pt=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),ke=!!$.morphAttributes.position,ut=!!$.morphAttributes.normal,Gt=!!$.morphAttributes.color,Dt=oi;q.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Dt=E.toneMapping);let Lt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,on=Lt!==void 0?Lt.length:0,Be=We.get(q),mn=M.state.lights;if(fe===!0&&(Ee===!0||T!==Q)){let Ft=T===Q&&q.id===H;ie.setState(q,T,Ft)}let At=!1,Zi=!1;q.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==mn.state.version||X.isBatchedMesh&&Be.batching===!1||!X.isBatchedMesh&&Be.batching===!0||X.isBatchedMesh&&Be.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Be.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Be.instancing===!1||!X.isInstancedMesh&&Be.instancing===!0||X.isSkinnedMesh&&Be.skinning===!1||!X.isSkinnedMesh&&Be.skinning===!0||X.isInstancedMesh&&Be.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Be.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Be.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Be.instancingMorph===!1&&X.morphTexture!==null||Be.envMap!==Xe||q.fog===!0&&Be.fog!==Me||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ie.numPlanes||Be.numIntersection!==ie.numIntersection)||Be.vertexAlphas!==Qe||Be.vertexTangents!==pt||Be.morphTargets!==ke||Be.morphNormals!==ut||Be.morphColors!==Gt||Be.morphTargetsCount!==on||Be.numLightProbeGrids!==Ou(M.state.lightProbeGridArray)?At=!0:(Be.outputColorSpace!==Se||Be.toneMapping!==Dt)&&(Zi=!0):(At=!0,Be.__version=q.version);let ln=Be.currentProgram;(At===!0||Zi===!0)&&(ln=Zi===!0?Wp(q,U,X,Se,Dt):fr(q,U,X),L&&q.isNodeMaterial&&L.onUpdateProgram(q,ln,Be));let Da=!1,Ii=!1,Ji=!1,Mt=ln.getUniforms(),Qt=Be.uniforms;if(ge.useProgram(ln.program)&&(Da=!0,Ii=!0,Ji=!0),q.id!==H&&(H=q.id,Ii=!0),Da||Q!==T){ge.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Mt.setValue(F,"projectionMatrix",T.projectionMatrix),Mt.setValue(F,"viewMatrix",T.matrixWorldInverse);let Xt=Mt.map.cameraPosition;Xt!==void 0&&Xt.setValue(F,Ge.setFromMatrixPosition(T.matrixWorld)),Tt.logarithmicDepthBuffer&&Mt.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Mt.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,Ii=!0,Ji=!0)}if(Be.needsLights&&(mn.state.sunShadowMap.length>0&&Mt.setValue(F,"sunShadowMap",mn.state.sunShadowMap,$e),mn.state.directionalShadowMap.length>0&&Mt.setValue(F,"directionalShadowMap",mn.state.directionalShadowMap,$e),mn.state.spotShadowMap.length>0&&Mt.setValue(F,"spotShadowMap",mn.state.spotShadowMap,$e),mn.state.pointShadowMap.length>0&&Mt.setValue(F,"pointShadowMap",mn.state.pointShadowMap,$e)),X.isSkinnedMesh){Mt.setOptional(F,X,"bindMatrix"),Mt.setOptional(F,X,"bindMatrixInverse");let Ft=X.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),Mt.setValue(F,"boneTexture",Ft.boneTexture,$e))}X.isBatchedMesh&&(Mt.setOptional(F,X,"batchingTexture"),Mt.setValue(F,"batchingTexture",X._matricesTexture,$e),Mt.setOptional(F,X,"batchingIdTexture"),Mt.setValue(F,"batchingIdTexture",X._indirectTexture,$e),Mt.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&Mt.setValue(F,"batchingColorTexture",X._colorsTexture,$e));let On=$.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&N.update(X,$,ln),(Ii||Be.receiveShadow!==X.receiveShadow)&&(Be.receiveShadow=X.receiveShadow,Mt.setValue(F,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&U.environment!==null&&(Qt.envMapIntensity.value=U.environmentIntensity),Qt.dfgLUT!==void 0&&(Qt.dfgLUT.value=j_()),Ii){if(Mt.setValue(F,"toneMappingExposure",E.toneMappingExposure),Be.needsLights&&Xp(Qt,Ji),Me&&q.fog===!0&&xe.refreshFogUniforms(Qt,Me),xe.refreshMaterialUniforms(Qt,q,de,we,M.state.transmissionRenderTarget[T.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Ft=y,Xt=0;for(let Jn of M.state.lightProbeGridArray)Jn.texture!==null&&(Ft.textures[Xt]=Jn.texture,Ft.min[Xt]=Jn.boundingBox.min,Ft.max[Xt]=Jn.boundingBox.max,Ft.resolution[Xt]=Jn.resolution,Ft.intensity[Xt]=Jn.intensity,Xt++);for(let Jn in Ft)Ft[Jn].length=Xt;Qt.probesSH.value=Ft.textures,Qt.probesMin.value=Ft.min,Qt.probesMax.value=Ft.max,Qt.probesResolution.value=Ft.resolution,Qt.probesIntensity.value=Ft.intensity}er.upload(F,Bu(Be),Qt,$e)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(er.upload(F,Bu(Be),Qt,$e),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Mt.setValue(F,"center",X.center),Mt.setValue(F,"modelViewMatrix",X.modelViewMatrix),Mt.setValue(F,"normalMatrix",X.normalMatrix),Mt.setValue(F,"modelMatrix",X.matrixWorld),q.uniformsGroups!==void 0){let Ft=q.uniformsGroups;for(let Xt=0,Jn=Ft.length;Xt<Jn;Xt++){let Gu=Ft[Xt];Re.update(Gu,ln),Re.bind(Gu,ln)}}return ln}function Xp(T,U){T.ambientLightColor.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function $p(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(T,U,$){let q=We.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),We.get(T.texture).__webglTexture=U,We.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let $=We.get(T);$.__webglFramebuffer=U,$.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,$=0){j=T,V=U,B=$;let q=null,X=!1,Me=!1;if(T){let Se=We.get(T);if(Se.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(F.FRAMEBUFFER,Se.__webglFramebuffer),me.copy(T.viewport),G.copy(T.scissor),K=T.scissorTest,ge.viewport(me),ge.scissor(G),ge.setScissorTest(K),H=-1;return}else if(Se.__webglFramebuffer===void 0)$e.setupRenderTarget(T);else if(Se.__hasExternalTextures)$e.rebindTextures(T,We.get(T.texture).__webglTexture,We.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Qe=T.depthTexture;if(Se.__boundDepthTexture!==Qe){if(Qe!==null&&We.has(Qe)&&(T.width!==Qe.image.width||T.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(T)}}let Pe=T.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Me=!0);let Xe=We.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xe[U])?q=Xe[U][$]:q=Xe[U],X=!0):T.samples>0&&$e.useMultisampledRTT(T)===!1?q=We.get(T).__webglMultisampledFramebuffer:Array.isArray(Xe)?q=Xe[$]:q=Xe,me.copy(T.viewport),G.copy(T.scissor),K=T.scissorTest}else me.copy(He).multiplyScalar(de).round(),G.copy(se).multiplyScalar(de).round(),K=Te;if($!==0&&(q=P),ge.bindFramebuffer(F.FRAMEBUFFER,q)&&ge.drawBuffers(T,q),ge.viewport(me),ge.scissor(G),ge.setScissorTest(K),X){let Se=We.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,Se.__webglTexture,$)}else if(Me){let Se=U;for(let Pe=0;Pe<T.textures.length;Pe++){let Xe=We.get(T.textures[Pe]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Pe,Xe.__webglTexture,$,Se)}}else if(T!==null&&$!==0){let Se=We.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Se.__webglTexture,$)}H=-1};function ku(T){let U=We.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=Tt.textureFormatReadable(T.format),U.__typeReadable=Tt.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,$,q,X,Me,Oe,Se=0){if(!(T&&T.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=We.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Oe!==void 0&&(Pe=Pe[Oe]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe){let Xe=ge.getBoundFramebuffer(F.READ_FRAMEBUFFER);ge.bindFramebuffer(F.READ_FRAMEBUFFER,Pe);try{let Qe=T.textures[Se],pt=Qe.format,ke=Qe.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Se);let ut=ku(Qe);if(ut.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ut.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-q&&$>=0&&$<=T.height-X&&F.readPixels(U,$,q,X,ve.convert(pt),ve.convert(ke),Me)}finally{ge.bindFramebuffer(F.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(T,U,$,q,X,Me,Oe,Se=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=We.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Oe!==void 0&&(Pe=Pe[Oe]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe)if(U>=0&&U<=T.width-q&&$>=0&&$<=T.height-X){let Xe=ge.getBoundFramebuffer(F.READ_FRAMEBUFFER);ge.bindFramebuffer(F.READ_FRAMEBUFFER,Pe);let Qe=T.textures[Se],pt=Qe.format,ke=Qe.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Se);let ut=ku(Qe);if(ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Gt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Gt),F.bufferData(F.PIXEL_PACK_BUFFER,Me.byteLength,F.STREAM_READ),F.readPixels(U,$,q,X,ve.convert(pt),ve.convert(ke),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(F.READ_FRAMEBUFFER,Xe);let Dt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ff(F,Dt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Gt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Me),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Gt),F.deleteSync(Dt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,$=0){let q=Math.pow(2,-$),X=Math.floor(T.image.width*q),Me=Math.floor(T.image.height*q),Oe=U!==null?U.x:0,Se=U!==null?U.y:0;$e.setTexture2D(T,0),ge.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,Oe,Se,X,Me),ge.unbindTexture()},this.copyTextureToTexture=function(T,U,$=null,q=null,X=0,Me=0){let Oe,Se,Pe,Xe,Qe,pt,ke,ut,Gt,Dt=T.isCompressedTexture?T.mipmaps[Me]:T.image;if($!==null)Oe=$.max.x-$.min.x,Se=$.max.y-$.min.y,Pe=$.isBox3?$.max.z-$.min.z:1,Xe=$.min.x,Qe=$.min.y,pt=$.isBox3?$.min.z:0;else{let Mt=Math.pow(2,-X);Oe=Math.floor(T.width*Mt),Se=Math.floor(T.height*Mt),T.isDataArrayTexture?Pe=Dt.depth:T.isData3DTexture?Pe=Math.floor(Dt.depth*Mt):Pe=1,Xe=0,Qe=0,pt=0}q!==null?(ke=q.x,ut=q.y,Gt=q.z):(ke=0,ut=0,Gt=0);let Lt=ve.convert(U.format),on=ve.convert(U.type),Be;U.isData3DTexture?($e.setTexture3D(U,0),Be=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?($e.setTexture2DArray(U,0),Be=F.TEXTURE_2D_ARRAY):($e.setTexture2D(U,0),Be=F.TEXTURE_2D),ge.activeTexture(F.TEXTURE0),ge.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),ge.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ge.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let mn=ge.getParameter(F.UNPACK_ROW_LENGTH),At=ge.getParameter(F.UNPACK_IMAGE_HEIGHT),Zi=ge.getParameter(F.UNPACK_SKIP_PIXELS),ln=ge.getParameter(F.UNPACK_SKIP_ROWS),Da=ge.getParameter(F.UNPACK_SKIP_IMAGES);ge.pixelStorei(F.UNPACK_ROW_LENGTH,Dt.width),ge.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Dt.height),ge.pixelStorei(F.UNPACK_SKIP_PIXELS,Xe),ge.pixelStorei(F.UNPACK_SKIP_ROWS,Qe),ge.pixelStorei(F.UNPACK_SKIP_IMAGES,pt);let Ii=T.isDataArrayTexture||T.isData3DTexture,Ji=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let Mt=We.get(T),Qt=We.get(U),On=We.get(Mt.__renderTarget),Ft=We.get(Qt.__renderTarget);ge.bindFramebuffer(F.READ_FRAMEBUFFER,On.__webglFramebuffer),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Xt=0;Xt<Pe;Xt++)Ii&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,We.get(T).__webglTexture,X,pt+Xt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,We.get(U).__webglTexture,Me,Gt+Xt)),F.blitFramebuffer(Xe,Qe,Xe+Oe,Qe+Se,ke,ut,ke+Oe,ut+Se,F.DEPTH_BUFFER_BIT,F.NEAREST);ge.bindFramebuffer(F.READ_FRAMEBUFFER,null),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||We.has(T)){let Mt=We.get(T),Qt=We.get(U);ge.bindFramebuffer(F.READ_FRAMEBUFFER,k),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,O);for(let On=0;On<Pe;On++)Ii?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Mt.__webglTexture,X,pt+On):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Mt.__webglTexture,X),Ji?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Qt.__webglTexture,Me,Gt+On):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Qt.__webglTexture,Me),X!==0?F.blitFramebuffer(Xe,Qe,Xe+Oe,Qe+Se,ke,ut,ke+Oe,ut+Se,F.COLOR_BUFFER_BIT,F.NEAREST):Ji?F.copyTexSubImage3D(Be,Me,ke,ut,Gt+On,Xe,Qe,Oe,Se):F.copyTexSubImage2D(Be,Me,ke,ut,Xe,Qe,Oe,Se);ge.bindFramebuffer(F.READ_FRAMEBUFFER,null),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ji?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Be,Me,ke,ut,Gt,Oe,Se,Pe,Lt,on,Dt.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Be,Me,ke,ut,Gt,Dt.width,Dt.height,Pe,Lt,Dt.data):F.texSubImage3D(Be,Me,ke,ut,Gt,Oe,Se,Pe,Lt,on,Dt):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Me,ke,ut,Oe,Se,Lt,on,Dt.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Me,ke,ut,Dt.width,Dt.height,Lt,Dt.data):F.texSubImage2D(F.TEXTURE_2D,Me,ke,ut,Oe,Se,Lt,on,Dt);ge.pixelStorei(F.UNPACK_ROW_LENGTH,mn),ge.pixelStorei(F.UNPACK_IMAGE_HEIGHT,At),ge.pixelStorei(F.UNPACK_SKIP_PIXELS,Zi),ge.pixelStorei(F.UNPACK_SKIP_ROWS,ln),ge.pixelStorei(F.UNPACK_SKIP_IMAGES,Da),Me===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Be),ge.unbindTexture()},this.initRenderTarget=function(T){We.get(T).__webglFramebuffer===void 0&&$e.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?$e.setTextureCube(T,0):T.isData3DTexture?$e.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?$e.setTexture2DArray(T,0):$e.setTexture2D(T,0),ge.unbindTexture()},this.resetState=function(){V=0,B=0,j=null,ge.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var ec=(i,e,t=!1)=>(fetch("assets/"+i).then(n=>n.blob()).then(n=>createImageBitmap(n,{imageOrientation:t?"flipY":"none",premultiplyAlpha:"none",colorSpaceConversion:"none"})).then(n=>{e.image=n,e.flipY=!1,e.needsUpdate=!0,dispatchEvent(new Event("fulvus"))}).catch(()=>{}),e);var _a=[45.63,8.723,234],sp=1.8,Q_=[[44.667,7.091,3841],[45.518,7.267,4061],[45.595,7.258,3969],[45.66,7.385,3559],[45.642,7.915,2600],[45.822,7.885,3320],[45.895,7.862,4215],[45.9225,7.836,4527],[45.927,7.877,4554],[45.937,7.867,4634],[45.942,7.87,4609],[45.962,7.905,3804],[46.013,7.902,4190],[46.023,7.884,4199],[46.083,7.857,4491],[46.094,7.859,4545],[46.128,8.012,4017],[46.157,8.003,4010],[46.167,8.003,3985],[46.249,8.11,3553],[46.31,8.18,3272],[46.426,8.308,3374],[46.411,8.469,3272],[46.46,8.53,2912],[46.43,8.72,3072],[46.29,9.05,2727],[46.494,9.04,3402],[46.497,9.283,3279],[46.385,9.42,3163],[46.295,9.586,3308],[46.269,9.749,3678],[46.382,9.908,4049],[46.095,9.415,2609],[45.953,9.388,2410],[45.858,9.47,1875],[45.95,10.05,2521]],ey=[[45.56,7.88,2371],[45.75,8.12,2044],[45.88,8.3,1500],[45.883,8.452,1491],[46.04,8.53,2156],[46.11,8.65,2188],[45.92,8.72,1235],[45.87,8.77,1226],[46.04,8.83,1621],[46.1,8.866,1962],[45.93,9.02,1701],[45.92,9.2,1682],[45.84,9.3,1300]],rp=Math.PI/180;function ap(i=2048){let e=([c,h,d])=>{let u=(h-_a[1])*111.32*Math.cos(_a[0]*rp),f=(c-_a[0])*111.13,p=Math.hypot(u,f),x=p*p/12.742*.87;return{b:(Math.atan2(u,f)/rp+360)%360,e:(d-_a[2]-x)/p/1e3,d:p}},t=c=>{let h=Math.sin(c*127.1)*43758.5453;return h-Math.floor(h)},n=c=>{let h=Math.floor(c),d=c-h;return t(h)+(t(h+1)-t(h))*d*d*(3-2*d)},s=(c,h,d)=>{let u=c.map(e).sort((m,_)=>m.b-_.b),f=u.findIndex((m,_)=>_&&m.b-u[_-1].b>90),p=f>0?[...u.slice(f).map(m=>({...m,b:m.b-360})),...u.slice(0,f)]:u,x=new Float32Array(i),g=new Float32Array(i);for(let m=0;m<i;m++){let _=m/i*360;_>p[p.length-1].b+25&&(_-=360);let b=n(_*3.1+d)*.45+n(_*8.7+d)*.3+n(_*21+d)*.17+n(_*47+d)*.08,y=0,A=80;if(_<p[0].b)y=p[0].e*Math.max(0,1-(p[0].b-_)/22),A=p[0].d;else if(_>p[p.length-1].b)y=p[p.length-1].e*Math.max(0,1-(_-p[p.length-1].b)/22),A=p[p.length-1].d;else{let M=0;for(;M<p.length-2&&p[M+1].b<_;)M++;let v=p[M],S=p[M+1],I=S.b-v.b||1,E=(_-v.b)/I,C=Math.min(1,I/5);y=v.e+(S.e-v.e)*E,y*=1-Math.pow(Math.sin(Math.PI*E),.7)*C*(h+.3*(1-b)),A=v.d+(S.d-v.d)*E}x[m]=Math.max(0,y*(1-.05*n(_*19+d))+(b-.5)*.002)*sp,g[m]=A}return[x,g]},[r,a]=s(Q_,.1,3),[o]=s(ey,.18,40),l=new Float32Array(i*4);for(let c=0;c<i;c++)l[c*4]=r[c],l[c*4+1]=o[c],l[c*4+2]=Math.max(0,1500-_a[2]-a[c]*a[c]/12.742*.87)/a[c]/1e3*sp,l[c*4+3]=1;return l}var Et=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),De=(i,e,t)=>i+(e-i)*t,vt=i=>(i=Et(i),i*i*(3-2*i)),It=(i,e,t)=>Et((i-e)/(t-e)),op="float h3(vec3 a){return fract(sin(dot(a,vec3(12.71,31.17,7.47)))*4375.85);}float N3(vec3 a){vec3 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+1.),f.x),f.y),f.z);}",Zh=11,ze=()=>(Zh=Zh*16807%2147483647)/2147483647,tc=class{constructor(e){en(this,"later_",[]);en(this,"head",349);en(this,"sign",[0,0,0]);en(this,"noFog",new Fi(0,1e8,1e9));en(this,"q",1);en(this,"late",0);en(this,"n_",0);en(this,"ms",0);en(this,"slow",!1);en(this,"ref",0);en(this,"rest",0);en(this,"wait",!1);en(this,"skip",60);en(this,"seen",new WeakSet);en(this,"late_",[]);en(this,"busy",null);this.touch=matchMedia("(pointer:coarse)").matches;let t=this.r=new Jl({canvas:e,antialias:!0,powerPreference:"high-performance"});t.autoClear=!1,t.toneMapping=aa,t.toneMappingExposure=1.05,t.shadowMap.enabled=!0,t.shadowMap.type=os,this.cam=new un(36,1,.1,1e5),this.bcam=new un(36,1,.01,1e3),this.bg=new ns,this.fg=new ns,this.sun=new ia(16773599,3.4),this.sun.castShadow=!0,this.sun.shadow.mapSize.setScalar(this.touch?1024:1536),this.sun.shadow.bias=-5e-4,this.fg.add(this.sun,this.sun.target),this.hemi=new ta(12572927,3814960,.6),this.fg.add(this.hemi),this.sd=new D(.5,.62,.6).normalize(),this.F=new D,this.sets={},this.env(),this.back(),this.ground(),this.studio()}env(){let e=new ns;e.add(new tt(new qt(10,32,16),new rn({side:Yt,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;void main(){vec3 v=normalize(p);float a=smoothstep(-.25,.5,v.y);vec3 c=mix(vec3(.10,.12,.16),vec3(.16,.21,.30),a);c+=vec3(1.3,1.3,1.4)*smoothstep(.80,.96,dot(v,normalize(vec3(.6,.55,.5))));c+=vec3(.35,.45,.62)*smoothstep(.55,.98,dot(v,normalize(vec3(-.8,.2,.4))));gl_FragColor=vec4(c,1.);}"})));let t=new tr(this.r);this.fg.environment=t.fromScene(e,.03).texture,this.fg.environmentIntensity=.8}tex(e,t){let n=ec(e,new $t,!0);return n.wrapS=_n,n.anisotropy=4,t&&(n.colorSpace=Vt),n}back(){let e={value:this.sd},t=ap(),n=new Uint16Array(t.length);for(let h=0;h<t.length;h++)n[h]=ra.toHalfFloat(t[h]);let s=new is(n,t.length/4,1,Pn,In);s.wrapS=_n,s.minFilter=s.magFilter=nn,s.needsUpdate=!0,this.sky=new tt(new qt(400,48,32),new rn({side:Yt,depthWrite:!1,depthTest:!1,transparent:!0,uniforms:{sun:e,zen:{value:new Ye},hor:{value:new Ye},k:{value:1},ridge:{value:0},dip:{value:0},rd:{value:s},rot:{value:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 sun,zen,hor;uniform float k,ridge,dip,rot;uniform sampler2D rd;${op}void main(){vec3 v=normalize(d);float h=v.y+dip,s=max(dot(v,sun),0.);vec3 c=mix(hor,zen,pow(clamp(h*1.5,0.,1.),.5));c+=vec3(1.,.86,.66)*(pow(s,600.)*4.+pow(s,18.)*.16);if(ridge>0.&&h<.2&&h>-.02){float q=fract(atan(v.z,v.x)/6.2831853+rot),e=v.y/length(v.xz);vec4 m=texture2D(rd,vec2(q,.5));
    float u=N3(vec3(q*230.,e*60.,2.)),s=N3(vec3(q*560.+u*5.,e*46.+u*2.,3.)),r=N3(vec3(q*1500.+u*9.+s*3.,e*120.,5.)),g=N3(vec3(q*3800.+s*6.,e*420.,9.)),lit=.42+.62*smoothstep(.25,.75,s)+.42*(r-.5)+.12*(g-.5),sn=smoothstep(m.b-.010,m.b+.014,e+(g-.5)*.022+(s-.5)*.014);
    vec3 f=mix(vec3(.23,.27,.34)*(.6+.8*r),mix(vec3(.50,.62,.84),vec3(1.05,1.03,1.),clamp(lit,0.,1.)),sn*(1.-.75*smoothstep(.62,.80,r*.6+g*.3+(1.-s)*.25)));f=mix(f,hor*1.02,mix(.66,.06,smoothstep(0.,.80,e/max(m.r,.004))));c=mix(c,f,ridge*(1.-smoothstep(m.r-.0007,m.r+.0007,e))*smoothstep(.002,.006,m.r));
    vec3 w=mix(vec3(.15,.21,.24)*(.7+.6*r),hor,mix(.60,.40,smoothstep(0.,1.,e/max(m.g,.004))));c=mix(c,w,ridge*(1.-smoothstep(m.g-.0007,m.g+.0007,e))*smoothstep(.002,.006,m.g));}float a=k*mix(1.,.0,clamp(h*2.4,0.,1.)*(1.-k));gl_FragColor=vec4(c,a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`})),this.sky.renderOrder=2;let r=2600,a=[],o=[];for(let h=0;h<r;h++){let d=ze()*2-1,u=ze()*6.283;ze()<.35&&(d=d*.12+.25*Math.sin(u*1));let f=Math.sqrt(Math.max(0,1-d*d)),p=Math.pow(ze(),5)*.85+.13,x=ze();a.push(f*Math.cos(u)*450,d*450,f*Math.sin(u)*450),o.push(p*(x<.2?.8:1),p*.95,p*(x>.8?.8:1))}let l=new ct;l.setAttribute("position",new Fe(a,3)),l.setAttribute("color",new Fe(o,3)),this.stars=new zr(l,new qs({size:1.7,sizeAttenuation:!1,vertexColors:!0,depthWrite:!1,transparent:!0})),this.stars.renderOrder=0;let c="varying vec2 q;varying vec3 n,w,o;void main(){q=uv;o=normalize(position);n=normalize(mat3(modelMatrix)*normal);vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}";this.earth=new tt(new qt(100,128,80),new rn({uniforms:{a:{value:this.tex("earth_c.webp",1)},c:{value:this.tex("earth_k.webp")},sun:e,near:{value:0}},vertexShader:c,fragmentShader:`varying vec2 q;varying vec3 n,w,o;uniform sampler2D a,c;uniform vec3 sun;uniform float near;${op}void main(){vec3 N=normalize(n),E=normalize(-w);float d=dot(N,sun),l=smoothstep(-.08,.35,d)*max(d,0.);vec3 k=texture2D(a,q).rgb;float f=N3(o*60.)*.45+N3(o*170.)*.3+N3(o*520.)*.25;float f2=near>.5?N3(o*1700.)*.5+N3(o*5200.)*.5:.5;float cl=texture2D(c,q).r;cl=mix(cl,smoothstep(.42,.72,cl*.55+f*.62+(f2-.5)*.18),mix(.45,1.,near));float water=smoothstep(.02,.10,k.b-k.r);vec3 H=normalize(sun+E);float sp=pow(max(dot(N,H),0.),70.)*water*(1.-cl)*.5;k*=vec3(1.,1.04,1.14)*(.86+.28*f);k=mix(k,vec3(.92,.95,.98),cl*.9);vec3 col=k*l*1.55+sp*vec3(1.,.93,.82)+k*vec3(.006,.01,.022);float F=pow(1.-max(dot(N,E),0.),mix(2.6,1.5,near));vec3 at=mix(vec3(.85,.42,.18),vec3(.24,.50,.98),smoothstep(-.05,.28,d));col=mix(col,at*smoothstep(-.18,.35,d)*1.05,F*mix(.72,.94,near));gl_FragColor=vec4(col,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`})),this.halo=new tt(new qt(102.4,72,48),new rn({side:Yt,transparent:!0,depthWrite:!1,blending:Si,uniforms:{sun:e,amt:{value:1}},vertexShader:c,fragmentShader:"varying vec2 q;varying vec3 n,w,o;uniform vec3 sun;uniform float amt;void main(){vec3 N=normalize(n),E=normalize(-w);float r=clamp(-dot(N,E)*4.4,0.,1.),d=dot(N,sun);gl_FragColor=vec4(mix(vec3(1.,.45,.2),vec3(.28,.56,1.),smoothstep(-.1,.25,d))*pow(r,2.2)*smoothstep(-.25,.25,d)*amt,1.);}"})),this.earth.add(this.halo),this.bg.add(this.stars,this.sky,this.earth)}look({day:e=0,zen:t=2777773,hor:n=12178152,ridge:s=0,earth:r=null,spin:a=0,lat:o=.7,near:l=0,stars:c=1,sun:h=[.5,.62,.6],light:d=3.4,hemi:u=.6,disc:f=null}={}){let p=this.sky.material.uniforms;if(this.sky.visible=e>.002,p.k.value=e,p.zen.value.set(t),p.hor.value.set(n),p.ridge.value=s,p.dip.value=r&&!f?Math.sqrt(Math.max(0,1-1/(1+r)**2))*.98:0,this.stars.visible=c>0&&e<.97,this.stars.material.opacity=c*(1-e),this.sd.set(...h).normalize(),this.sun.intensity=d,this.hemi.intensity=u,this.earth.visible=r!==null,r!==null){let x=this.earth;f?x.position.set(...f):x.position.set(0,-100*(1+r),0),x.rotation.set(o,a,0,"XYZ"),x.material.uniforms.near.value=l,this.halo.material.uniforms.amt.value=f?.8:1-l*.6}}bearing(e){return(e-this.head)*Math.PI/180}field(e){let t=this.sets.ground;this.head=e===17?169:349,t.visible=!0,t.rotation.y=e===17?Math.PI:0,t.position.x=e===17?3720:0,this.sky.material.uniforms.rot.value=this.head/360,this.sign=e===17?[2220,64,640]:[1500,64,-640]}ground(){let e=this.sets.ground=new wt,t=(G,K,z)=>{let J=document.createElement("canvas");J.width=G,J.height=K,z(J.getContext("2d"),G,K);let oe=new yn(J);return oe.wrapS=oe.wrapT=_n,oe.colorSpace=Vt,oe.anisotropy=8,oe},n=t(1024,1024,(G,K)=>{G.fillStyle="#55683f",G.fillRect(0,0,K,K);let z=["#6d7d4c","#4a5f38","#7c8455","#3f5533","#4d6040","#5b7044","#8a855c","#3a4f30"];for(let J=0;J<150;J++)G.save(),G.translate(ze()*K,ze()*K),G.rotate((ze()<.5?0:1.57)+.12),G.fillStyle=z[ze()*8|0],G.fillRect(0,0,40+ze()*110,30+ze()*80),G.restore();for(let J=0;J<46;J++){let oe=ze()*K,we=ze()*K;for(let de=0;de<26;de++)G.fillStyle=ze()<.6?"#b9aa98":"#a4664c",G.fillRect(oe+(ze()-.5)*46,we+(ze()-.5)*34,2+ze()*3,2+ze()*2)}for(let J=0;J<2600;J++)G.fillStyle=ze()<.5?"rgba(20,34,16,.26)":"rgba(255,255,230,.05)",G.fillRect(ze()*K,ze()*K,1+ze()*5,1+ze()*4)});n.repeat.set(16,16);let s=t(512,512,(G,K)=>{G.fillStyle="#66774a",G.fillRect(0,0,K,K);for(let z=0;z<9e3;z++)G.fillStyle=ze()<.5?"rgba(30,44,20,.16)":"rgba(210,214,150,.10)",G.fillRect(ze()*K,ze()*K,1+ze()*3,1+ze()*3)});s.repeat.set(100,38);let r=t(512,512,(G,K)=>{G.fillStyle="#4a4d51",G.fillRect(0,0,K,K);for(let z=0;z<7e3;z++)G.fillStyle=ze()<.5?"rgba(0,0,0,.10)":"rgba(255,255,255,.05)",G.fillRect(ze()*K,ze()*K,1+ze()*2,1+ze()*2);G.fillStyle="rgba(15,16,18,.20)",G.fillRect(0,K*.42,K,K*.05),G.fillRect(0,K*.53,K,K*.05)});r.repeat.set(65,1);let a=({roughness:G,metalness:K,...z})=>new Oi(z),o=(G,K,z,J,oe,we)=>{let de=new tt(new ai(G,K).rotateX(-Math.PI/2),z);return de.position.set(J,oe,we),de.receiveShadow=!0,e.add(de),de},l=-100,c=3920,h=l+c/2,d=808;{let G=o(64e3,64e3,a({map:n}),2e3,-2.2,0);G.receiveShadow=!1,G.renderOrder=4,o(5200,2300,a({map:s}),h,-.9,130).renderOrder=3}let u=a({map:r,color:16777215}),f=a({color:5527387});o(c,60,u,h,.05,0).renderOrder=2,o(c,60,u,h,-.1,d).renderOrder=2,o(c,25,f,h,-.3,-190),o(c*.8,25,f,h,-.3,d-190);for(let G of[-80,640,1300,1960,2620,3300,3800])o(23,190,f,G,-.25,-105);for(let G of[640,1960,3300])o(23,d,f,G,-.32,d/2);o(2300,330,a({color:8093312}),1450,-.4,-405),o(700,260,a({color:8093312}),3150,-.4,360);let p=[],x=(G,K,z,J)=>p.push([G,K,z,J]);for(let[G,K]of[[0,.16],[d,.02]]){for(let z=l+210;z<l+c-200;z+=60)x(z,G,32,.9);for(let z of[1,-1]){x(h,G+z*29,c,.9);for(let J of[l+32,l+c-32])for(let oe=0;oe<8;oe++)x(J,G+z*(3+oe*3.3),30,1.8);if(!G)for(let[J,oe]of[[l,1],[l+c,-1]])for(let[we,de]of[[330,3],[480,2],[630,1]])for(let Le=0;Le<de;Le++)x(J+oe*we,z*(10+Le*3.8),24,2.5);for(let J of[l+410,l+c-410])x(J,G+z*12,55,9)}}let g=a({color:15856108,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),m=new dt,_=new Hn(new ai(1,1).rotateX(-Math.PI/2),g,p.length);p.forEach(([G,K,z,J],oe)=>_.setMatrixAt(oe,m.makeScale(z,1,J).setPosition(G,K>400?-.02:.16,K))),_.receiveShadow=!0,_.frustumCulled=!1,_.renderOrder=1,e.add(_);let b=(G,K,z,J,oe,we,de=500)=>t(K,z,Le=>{we&&(Le.fillStyle=we,Le.fillRect(0,0,K,z)),Le.fillStyle=oe,Le.textAlign="center",Le.textBaseline="middle",Le.font=`${de} ${J}px Jost, Futura, sans-serif`,Le.fillText(G,K/2,z*.53)}),y=(G,K,z,J)=>{let oe=o(26,34,new Oi({map:null,color:15856108,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),K,z>400?0:.17,z),we=()=>{oe.material.map=b(G,256,336,128,"#ffffff",null,600),oe.material.needsUpdate=!0};we(),this.later_.push(we),oe.geometry.rotateY(J>0?-Math.PI/2:Math.PI/2),oe.renderOrder=1};y("35L",l+92,0,1),y("17R",l+c-92,0,-1),y("35R",l+92,d,1),y("17L",l+c-92,d,-1);let A=[];for(let G=l;G<=l+c;G+=60)for(let K of[1,-1])A.push([G,K*32]);let M=new Hn(new qt(.34,8,6),new xn({color:16773320}),A.length);A.forEach(([G,K],z)=>M.setMatrixAt(z,m.makeTranslation(G,.5,K))),M.frustumCulled=!1,e.add(M);let v=a({color:14935526}),S=a({color:4150891}),I=a({color:11844288}),E=a({color:13223615}),C=[],L=(G,K,z,J,oe,we=0)=>{K.rotateY(we),K.translate(z,J,oe),C.push([G,K])},P=(G,K,z,J,oe,we=v,de=0)=>L(we,new Bt(G,K,z),J,de+K/2-.4,oe);P(660,24,96,1500,-690),P(640,9,2,1500,-641,S,4),P(640,5,2,1500,-641,S,16);{let G=new dn;G.moveTo(-60,0),G.quadraticCurveTo(0,20,60,0),G.lineTo(60,-2),G.lineTo(-60,-2);let K=new ri(G,{depth:690,bevelEnabled:!1,curveSegments:10});K.translate(0,24,-345),L(I,K,1500,0,-690,Math.PI/2)}for(let G of[1235,1500,1765])P(16,8,140,G,-572,v,4),P(17,4,138,G,-572,S,6),L(v,new St(44,44,15,8),G,7,-468),L(S,new St(44.6,44.6,5,8),G,9,-468),L(I,new St(20,46,5,8),G,17,-468);P(360,15,60,3150,455),P(350,6,2,3150,424,S,4);for(let G=0;G<4;G++)P(170,26,120,330+G*195,-690,I),P(130,14,2,330+G*195,-629,S);L(E,new St(5.5,8,70,14),2060,34,-600),L(E,new St(12,6,9,14),2060,72,-600),L(S,new St(13.5,11.5,6,14),2060,79.5,-600),L(v,new St(10,14,2.5,14),2060,84,-600),L(v,new St(.5,.7,16,6),2060,92,-600);let k=(G,K,z,J)=>{let oe=new Wn(3,56,5,12);oe.rotateZ(Math.PI/2),oe.scale(J,J,J),L(v,oe,G,5.6*J,K,z);for(let Le of[1,-1]){let Ct=new dn([new re(6,0),new re(-4,0),new re(-13,30),new re(-10,30)]),He=new ri(Ct,{depth:.8,bevelEnabled:!1});He.rotateX(Le*Math.PI/2),He.scale(J,J,J),L(I,He,G,4.6*J,K,z)}let we=new dn([new re(-20,2),new re(-30,2),new re(-33,14),new re(-28,14)]),de=new ri(we,{depth:.7,bevelEnabled:!1});de.scale(J,J,J),de.translate(0,4.6*J,0),L([O,V,B][j++%3],de,G,0,K,z)},O=a({color:2907548}),V=a({color:12597551}),B=a({color:3116907}),j=0;for(let G of[1235,1500,1765])for(let[K,z]of[[.5,.95],[1.57,1.05],[2.64,.95]])k(G+Math.cos(K)*88,-468+Math.sin(K)*88,K+Math.PI,z);for(let[G,K,z]of[[2230,-520,1.57],[2310,-520,1.57],[2390,-520,1.57],[420,-520,1.57],[560,-520,1.57],[3010,375,-1.57],[3110,375,-1.57],[3210,375,-1.57],[980,-190,0]])k(G,K,z,.85);{let G=new Map;for(let[K,z]of C)(G.get(K)??G.set(K,[]).get(K)).push(z.index?z.toNonIndexed():z);for(let[K,z]of G){let J=[],oe=[];for(let Le of z)J.push(...Le.attributes.position.array),oe.push(...Le.attributes.normal.array);let we=new ct;we.setAttribute("position",new Fe(J,3)),we.setAttribute("normal",new Fe(oe,3)),K.side=gt;let de=new tt(we,K);de.castShadow=!0,e.add(de)}}{let G=new tt(new ai(190,19),new xn({color:16777215,transparent:!0})),K=()=>{G.material.map=b("MILANO MALPENSA",2048,205,190,"#14213d",null,600),G.material.needsUpdate=!0};K(),this.later_.push(K),G.position.set(1500,35,-638);let z=new tt(new Bt(200,20,2),v);z.position.set(1500,35,-640),z.castShadow=!0,e.add(z,G)}let H=1700,Q=new Hn(new Ys(9,0),a({color:16777215,flatShading:!0}),H),me=new Ye;for(let G=0;G<H;G++){let K=-2500+ze()*9500,z=(ze()<.5?-1:1)*(1+ze()*ze()*1.4)*(ze()<.5?860:1180);z>0&&(z+=d-300),(K>4300||K<-500)&&(z*=.35+.65*ze()),Math.abs(z)<330&&K>-700&&K<4500&&(z+=z<0?-900:1500);let J=.6+ze()*.8;Q.setMatrixAt(G,m.makeScale(J,J*(1+ze()*.5),J).setPosition(K,6*J-1.8,z)),Q.setColorAt(G,me.set([3492140,4347183,5921590,2899753][ze()*4|0]))}Q.frustumCulled=!1,e.add(Q),e.visible=!1,this.fg.add(e),this.fogDay=new Fi(12178152,2200,21e3),document.fonts?.load("600 40px Jost").then(()=>{for(let G of this.later_)G();this.wake?.()}).catch(()=>{})}terrain(e){let t="t_"+e;if(this.sets[t])return this.sets[t];let n=this.sets[t]=new wt,s=this.touch?130:170,r=2400,a=new ai(r,r,s,s).rotateX(-Math.PI/2),o=a.attributes.position;Zh=e==="moon"?5:23;let l=(m,_)=>{let b=Math.sin(m*127.1+_*311.7)*43758.5453;return b-Math.floor(b)},c=(m,_)=>{let b=Math.floor(m),y=Math.floor(_),A=vt(m-b),M=vt(_-y);return De(De(l(b,y),l(b+1,y),A),De(l(b,y+1),l(b+1,y+1),A),M)},h=[];for(let m=0;m<(e==="moon"?150:34);m++)h.push([(ze()-.5)*r,(ze()-.5)*r,6+Math.pow(ze(),3)*95]);for(let m=0;m<o.count;m++){let _=o.getX(m),b=o.getZ(m),y=.35+.65*Math.abs(_)/(r/2),A=.35+.65*Math.abs(b)/(r/2);_*=y,b*=A;let M=Math.hypot(_,b),v=(c(_/170+9,b/170)-.5)*46+(c(_/48,b/48+3)-.5)*11+(c(_/13,b/13)-.5)*1.9;for(let[S,I,E]of h){if(Math.abs(_-S)>E*1.7||Math.abs(b-I)>E*1.7)continue;let C=Math.hypot(_-S,b-I)/E;C<1.7&&(v+=E*.2*(C<1?C*C*1.25-1:.25*Math.max(0,1-(C-1)/.7)))}v=De(0,v,vt(It(M,42,150)))+(M>500?(M-500)*.055*c(_/300,b/300+7):0),o.setXYZ(m,_,v+(c(_/3,b/3)-.5)*.22,b)}a.computeVertexNormals();let d=document.createElement("canvas");d.width=d.height=512;let u=d.getContext("2d");u.fillStyle="#fff",u.fillRect(0,0,512,512);for(let m=0;m<9e3;m++){u.fillStyle=`rgba(0,0,0,${ze()*.13})`;let _=1+ze()*ze()*5;u.fillRect(ze()*512,ze()*512,_,_)}let f=new yn(d);f.wrapS=f.wrapT=_n,f.repeat.set(70,70),f.colorSpace=Vt,f.anisotropy=8;let p=new tt(a,new Oi({color:e==="moon"?9341830:11561023,map:f}));p.receiveShadow=!0,p.renderOrder=3,n.add(p);let x=new Hn(new Ys(1,0),new Oi({color:e==="moon"?8223349:9063985,flatShading:!0}),260),g=new dt;for(let m=0;m<260;m++){let _=ze()*6.283,b=24+ze()*ze()*180,y=.15+ze()*ze()*1.5;g.makeRotationY(ze()*6).scale(new D(y,y*.7,y)).setPosition(Math.cos(_)*b,b>60?-40:.05,Math.sin(_)*b),x.setMatrixAt(m,g)}return x.castShadow=x.receiveShadow=!0,n.add(x),n.visible=!1,this.fg.add(n),n}studio(){let e=this.sets.studio=new wt,t=document.createElement("canvas");t.width=t.height=512;let n=t.getContext("2d"),s=n.createRadialGradient(256,256,0,256,256,256);s.addColorStop(0,"rgba(70,104,146,.75)"),s.addColorStop(.45,"rgba(34,56,86,.42)"),s.addColorStop(1,"rgba(10,18,30,0)"),n.fillStyle=s,n.fillRect(0,0,512,512);let r=new tt(new bi(1,72).rotateX(-Math.PI/2),new xn({map:new yn(t),transparent:!0,depthWrite:!1}));r.renderOrder=-2;let a=new tt(new bi(1,72).rotateX(-Math.PI/2),new jr({opacity:.5}));a.position.y=.002,a.receiveShadow=!0;let o=new sa(2,40,7050173,7050173);o.material.transparent=!0,o.material.opacity=.16,o.material.depthWrite=!1,o.position.y=.001,e.add(r,a,o),e.visible=!1,this.fg.add(e)}clouds(){if(this.cl)return this.cl;let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");for(let r=0;r<26;r++){let a=64+(ze()-.5)*62,o=68+(ze()-.5)*26,l=12+ze()*22,c=t.createRadialGradient(a,o,0,a,o,l);c.addColorStop(0,"rgba(255,255,255,.34)"),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.fillRect(0,0,128,128)}let n=new yn(e),s=this.cl=new wt;for(let r=0;r<34;r++){let a=new Or(new Vs({map:n,transparent:!0,depthWrite:!1,opacity:.8,fog:!1})),o=90+ze()*190;a.scale.set(o,o*.55,1),a.userData={x:ze()*1600-800,y:-60-ze()*170,z:(ze()-.5)*900},s.add(a)}return this.fg.add(s),s}resize(e,t,n){this.w=e,this.h=t,this.dpr=n,this.r.setPixelRatio(n*this.q),this.r.setSize(e,t,!1)}setQ(e){this.q=e,this.slow=e<.8,this.r.setPixelRatio(this.dpr*e),this.r.setSize(this.w,this.h,!1)}pace(e){if(this.skip>0||e<=0||e>.6){this.skip>0&&this.skip--,this.n_=this.ms=0;return}if(this.ms+=e,++this.n_<24&&(this.ms<1.2||this.n_<5))return;let t=this.ms/this.n_*1e3,n=this.q;if(this.n_=this.ms=0,this.ref){if(!(t<this.ref*.88)){this.ref=0,this.rest=40,this.setQ(this.from);return}this.ref=0}if(this.rest>0){this.rest--;return}t>23&&n>.5?(this.ref=t,this.from=n,this.up&&this.late++,this.up=!1,this.setQ(Math.max(.5,n*(t>45?.7:.84)))):t<17.6&&n<1&&this.late<3&&(this.up=!0,this.setQ(Math.min(1,n*1.12)))}render({F:e,D:t,az:n,el:s,dx:r=0,dy:a=0,near:o=0,k:l=0,roll:c=0}){let h=this.cam,d=this.bcam,u=this.w/this.h;l||=u<1?1.95:u<1.35?1.25:1,t*=l,this.F.set(...e);let f=new D(Math.cos(s)*Math.cos(n),Math.sin(s),Math.cos(s)*Math.sin(n));h.position.copy(this.F).addScaledVector(f,t),this.floor!=null&&(h.position.y=Math.max(h.position.y,this.floor)),h.near=o||Math.max(t*.02,.02),h.far=Math.max(t*60,this.far??0),h.aspect=d.aspect=u,h.up.set(0,Math.cos(c),Math.sin(c)),h.lookAt(this.F),h.setViewOffset(this.w,this.h,-r*this.w,-a*this.h,this.w,this.h),d.setViewOffset(this.w,this.h,-r*this.w,-a*this.h,this.w,this.h),h.updateProjectionMatrix(),d.quaternion.copy(h.quaternion),d.position.set(0,0,0),d.updateProjectionMatrix(),h.updateMatrixWorld();let p=this.sun,x=this.shadow??t*.55;p.position.copy(this.F).addScaledVector(this.sd,x*3),p.target.position.copy(this.F);let g=p.shadow.camera;g.right!==x&&(g.left=g.bottom=-x,g.right=g.top=x,g.near=x*.2,g.far=x*7,g.updateProjectionMatrix(),p.shadow.normalBias=x*.0012),this.draw()}missing(){let e=[];for(let t of[this.bg,this.fg])for(let n of t.children)!n.isLight&&n.visible&&!this.seen.has(n)&&e.push([n,t]);return e}prepare(e){let t=()=>Promise.race([Promise.all(e.map(([n,s])=>this.r.compileAsync(n,s===this.bg?this.bcam:this.cam,s))),new Promise(n=>setTimeout(n,8e3))]).catch(()=>{}).then(()=>{for(let[n,s]of e)this.seen.add(n),s===this.fg&&this.late_.push(n)});return this.busy=(this.busy??Promise.resolve()).then(t).then(()=>{this.busy=null})}warm(){let e=this.late_.shift();if(!e)return;let t=this.r,n=[],s=e.position.clone(),r=this.sun,a=r.position.clone(),o=r.target.position.clone();for(let c of this.fg.children)!c.isLight&&c!==e&&c!==r.target&&c.visible&&(n.push(c),c.visible=!1);let l=[];e.traverse(c=>{c.visible||(l.push(c),c.visible=!0),c.frustumCulled&&(l.push([c]),c.frustumCulled=!1)}),e.position.set(0,0,0),r.position.set(60,90,60),r.target.position.set(0,0,0),t.setViewport(0,0,4,4),t.shadowMap.needsUpdate=!0;try{t.render(this.fg,this.wc??=new as(-200,200,200,-200,-900,900))}catch{}t.setViewport(0,0,this.w,this.h);for(let c of l)Array.isArray(c)?c[0].frustumCulled=!0:c.visible=!1;for(let c of n)c.visible=!0;e.position.copy(s),r.position.copy(a),r.target.position.copy(o),this.force=Math.max(this.force??0,1)}draw(){let e=this.r;e.clear(),e.shadowMap.autoUpdate=!1,e.render(this.bg,this.bcam),e.clearDepth(),this.tick=(this.tick??0)+1,e.shadowMap.needsUpdate=this.tick%(this.slow?3:1)===0||this.force>0,this.force=Math.max(0,(this.force??0)-1),e.render(this.fg,this.cam)}project(e){let t=new D(...e).project(this.cam);return t.z>1?null:[(t.x+1)/2*this.w,(1-t.y)/2*this.h]}};var ou={};Zp(ou,{a380:()=>gy,bake:()=>Qh,boost:()=>oy,capsule:()=>cy,chute:()=>hy,lighten:()=>au,mat:()=>ye,module_:()=>py,person:()=>my,plane:()=>uy,plume:()=>ya,redstar:()=>fy,ship:()=>ly,snowfinch:()=>ay,tickPlumes:()=>ru});var qi=[0,.0058,.0224,.0524,.0835,.1011,.0996,.0915,.0844,.0824,.0876,.1015,.1134,.1217,.1274,.1283,.123,.1162,.1114,.11,.1116,.1171,.1254,.1344,.1434,.1516,.1592,.1663,.1735,.1806,.1878,.195,.202,.2089,.2158,.2228,.2297,.2367,.2436,.2506,.2575,.2645,.2714,.2783,.2853,.2922,.2992,.3061,.3131,.32,.327,.3339,.3408,.3478,.3547,.3617,.3686,.3756,.3825,.3895,.3964,.4033,.4103,.4172,.4242,.4311,.4381,.445,.452,.4589,.4658,.4728,.4797],sr=[.4928,.488,.4834,.4785,.4737,.4688,.4639,.4593,.4544,.4518,.4544,.4577,.4611,.4644,.4678,.4711,.4745,.4778,.4789,.4778,.4756,.4734,.4712,.469,.4667,.4644,.4623,.46,.4578,.4556,.4533,.451,.4513,.4533,.4554,.4575,.4596,.4617,.4638,.4659,.4682,.4702,.4723,.4744,.4765,.4786,.4807,.4827,.4848,.4869,.489,.4911,.4934,.4955,.4977,.4996,.5017,.5038,.5059,.508,.51,.512,.5142,.5164,.5184,.5206,.5227,.5248,.5269,.529,.531,.5332,.5354],lp=40.14,Jh=[0,8e-4,.0031,.0068,.0118,.018,.0251,.0327,.0404,.0475,.0536,.0582,.0612,.0626,.0627,.0621,.0615,.0616,.0629,.066,.0716,.0799,.0913,.1063,.1252,.1485,.1759,.2069,.2405,.2752,.3091,.3405,.3681,.3914,.4102,.4253,.4374,.4473,.4559,.4637,.471,.4779,.4849,.4919,.4988,.5058,.5127,.5197,.5267,.5336,.5406,.5475,.5545,.5615,.5684,.5754,.5823,.5893,.5963,.6032,.6102,.6171,.6241,.6311,.638,.645,.6519,.6589,.6659,.6728,.6798,.6867,.6937],nc=[.539,.5394,.5406,.5424,.5448,.5476,.5505,.5534,.5562,.5587,.5607,.5622,.5631,.5635,.5634,.5629,.5622,.5614,.5607,.5602,.56,.5604,.5615,.5633,.5659,.5694,.5735,.5782,.5833,.5885,.5938,.5989,.6036,.6078,.6112,.6139,.6157,.6168,.6173,.6172,.6168,.6164,.6159,.6158,.6161,.617,.6187,.6212,.6246,.6287,.6336,.6391,.6451,.6515,.6582,.6651,.6721,.6792,.6862,.6933,.7004,.7077,.7154,.7236,.7323,.7418,.752,.763,.7747,.787,.7999,.8132,.8266],cp=[.1733,.1732,.1728,.1722,.1714,.1702,.1689,.1674,.1658,.1643,.163,.162,.1614,.161,.161,.161,.161,.1607,.1601,.1589,.157,.1545,.1512,.1444,.1305,.112,.0919,.0726,.0563,.0446,.0383,.0347,.0317,.0291,.027,.0253,.024,.0228,.0217,.0206,.0196,.0186,.0176,.0167,.0158,.0149,.0142,.0136,.0132,.0128,.0125,.0123,.0122,.0121,.0121,.0121,.0121,.0121,.0121,.0121,.0121,.0122,.0123,.0124,.0127,.013,.0134,.014,.0146,.0153,.0161,.017,.0179];var nt=(i,e=.5,t=.1,n={})=>new Xn({color:i,roughness:e,metalness:t,...n});function hp(i,e,t){let s=document.createElement("canvas");s.width=s.height=512;let r=s.getContext("2d"),a=7,o=()=>(a=a*16807%2147483647)/2147483647;r.fillStyle=i,r.fillRect(0,0,512,512);for(let c=0;c<8;c++)for(let h=0;h<4;h++){let d=(o()-.5)*.07;r.fillStyle=d>0?`rgba(0,0,0,${d})`:`rgba(255,255,255,${-d*2})`,r.fillRect(c*64,h*128+c%2*64,64,128)}r.strokeStyle=e,r.lineWidth=1.1;for(let c=0;c<8;c++){r.beginPath(),r.moveTo(c*64+.5,0),r.lineTo(c*64+.5,512),r.stroke();for(let h=0;h<4;h++)r.beginPath(),r.moveTo(c*64,h*128+c%2*64+.5),r.lineTo(c*64+64,h*128+c%2*64+.5),r.stroke()}for(let c=0;c<90;c++)r.fillStyle=`rgba(${t},${o()*.05})`,r.fillRect(o()*512,o()*512,20+o()*120,1+o()*2);let l=new yn(s);return l.wrapS=l.wrapT=_n,l.colorSpace=Vt,l.anisotropy=4,l}var ye={base:nt(13225168,.6,.15),white:nt(16777215,.42,.04,{map:null}),door:nt(16777215,.42,.04,{map:null,side:gt}),dark:nt(2303534,.6,.14),lavb:nt(13225442,.5,.05),belly:nt(1712186,.66,.1),black:nt(1118742,.7,.06),hull:nt(13816784,.7,.02),copper:nt(12085562,.34,.8,{side:gt}),tipv:nt(1250328,.45,.05,{side:gt}),tipy:nt(1250328,.45,.05,{side:gt}),seam:nt(9080470,.8,0,{side:gt}),grey:nt(10134703,.55,.2),metal:nt(11186875,.3,.9),bell:nt(7170148,.35,.9,{side:gt}),inner:nt(723983,.9,.1,{side:gt}),tyre:nt(1513498,.9,0),gold:nt(13146698,.35,.75),lox:nt(8376575,.35,.15),lh2:nt(15902298,.4,.1),bay:nt(15265007,.6,.1,{side:gt}),orange:nt(14705194,.5,.1),blue:nt(2254008,.5,.1),soft:nt(15986662,.85,0),solar:nt(2307694,.35,.5,{side:gt}),rib:nt(13219727,.8,0),ghost:new Xn({color:12576511,transparent:!0,opacity:.13,roughness:.3,depthWrite:!1,side:gt})},up=!1,eu=()=>{up||(up=!0,ye.white.map=hp("#eef1f3","rgba(40,55,75,.26)","70,80,95"),ye.white.needsUpdate=!0,ye.door.map=ye.white.map,ye.door.needsUpdate=!0,ye.dark.map=hp("#ffffff","rgba(0,0,0,.35)","0,0,0"),ye.dark.needsUpdate=!0)},Ke=(i,e,t,n=0,s=0,r=0)=>{let a=new tt(e,t);return a.position.set(n,s,r),a.castShadow=a.receiveShadow=!0,i.add(a),a},bt=(i,e)=>{let t=new wt;return e&&(t.name=e),i?.add(t),t},pn=(i,e,t,n,s,r=n)=>{let a=new D(...e),o=new D(...t),l=Ke(i,new St(r,n,a.distanceTo(o),10),s);return l.position.copy(a).lerp(o,.5),l.quaternion.setFromUnitVectors(new D(0,1,0),o.sub(a).normalize()),l};var fp=i=>5*(.2969*Math.sqrt(i)-.126*i-.3516*i*i+.2843*i**3-.1036*i**4),fs=qi.length-1,ty={},tu=i=>ty[i]??=(()=>{let e=new $t;return e.flipY=!1,e.colorSpace=Vt,e.anisotropy=8,ec(i+".webp",e)})(),nu={},Kh=i=>nu[i]??=(()=>{let e=tu("livrea_"+i);return nt(14277336,.8,0,{map:e,emissiveMap:e,emissive:16777215,emissiveIntensity:.05})})(),pp=i=>nu["_"+i]??=nt(16777215,.55,.05,{map:tu("ventre")}),ny=i=>i<.33?1+.1*Math.cos(i/.33*Math.PI*4.6)*(1-i/.36):1,ar=(i,e)=>{let t=Math.min(fs,Math.abs(e)*2*fs),n=Math.min(fs-1,Math.floor(t));return i[n]+(i[n+1]-i[n])*(t-n)},iy={},cr=i=>typeof i=="number"?iy[i]??={id:i,le:qi,te:sr,XM:.54,t:qi.map((e,t)=>{let n=t/fs;return i*(n<.33?1:1-.22*(n-.33)/.67)*ny(n)}),env:e=>Math.min(.5,Math.max(.004,(e+.0207)/.00695/144*(e/(e+.008))))}:i,ic=[[0,.02],[.0325,.08],[.05,.114],[.062,.137],[.08,.1495],[.1063,.1625],[.1252,.1695],[.1485,.1765],[.1759,.183],[.2069,.19],[.2752,.204],[.3405,.2175],[.3914,.2315],[.4253,.2455],[.4559,.2665],[.5058,.3155],[.5893,.399],[.6937,.5]],sy={id:"ship",le:Jh,te:nc,XM:.83,t:cp.map((i,e)=>i/(nc[e]-Jh[e])),env:i=>{let e=1;for(;e<ic.length-1&&ic[e][0]<i;)e++;let[t,n]=ic[e-1],[s,r]=ic[e];return Math.min(.5,n+(r-n)*Math.max(0,i-t)/(s-t))}};function lr(i,e,t,n){let s=cr(n),r=ar(s.le,e),a=ar(s.te,e)-r,o=(i-r)/a;return o<=0||o>=1?0:fp(o)*ar(s.t,e)*a*(t>0?1.12:.88)*t}var ry={};function mp(i,e,t,n){let{id:s,XM:r,env:a}=cr(n),o=150,l=170,c=ry[s+"|"+t]??=(()=>{let _=new Float32Array((o+1)*(l+1));for(let b=0;b<=o;b++){let y=Math.max(1e-4,b/o*r),A=a(y),M=b*(l+1),v=lr(y,0,t,n),S=0;for(let I=1;I<=l;I++){let E=lr(y,A*I/l,t,n);S+=Math.hypot(A/l,E-v),v=E,_[M+I]=S}for(let I=1;I<=l;I++)_[M+I]/=S}return _})(),h=Math.min(o-.001,Math.max(0,i/r*o)),d=Math.min(l-.001,Math.abs(e)/a(Math.max(1e-4,i))*l),u=Math.floor(h),f=Math.floor(d),p=h-u,x=d-f,g=u*(l+1)+f,m=l+1;return[i/r,(c[g]*(1-x)+c[g+1]*x)*(1-p)+(c[g+m]*(1-x)+c[g+m+1]*x)*p]}function gp(i,e,t,n,s,{h:r=.03,w:a=.03*(s==="snowfinch"?1260:1006)/312,z0:o=.33,off:l=.0265}={}){let c=[],h=[],d=[],p=Math.SQRT1_2,x=ar(cr(n).le,o);for(let b of[1,-1]){let y=c.length/3,A=b>0?-p:p,M=-p,v=p,S=b>0?-p:p,I=x+l*p,E=b*(o-l*p);for(let C=0;C<=40;C++)for(let L=0;L<=10;L++){let P=(C/40-.5)*a,k=(L/10-.5)*r,O=I+A*P+v*k,V=E+M*P+S*k;c.push(t-O*e,(lr(O,V,1,n)+9e-4)*e,V*e),h.push(C/40,1-L/10)}for(let C=0;C<40;C++)for(let L=0;L<10;L++){let P=y+C*11+L,k=P+10+1;d.push(P,k,P+1,k,k+1,P+1)}}let g=new ct;g.setAttribute("position",new Fe(c,3)),g.setAttribute("uv",new Fe(h,2)),g.setIndex(d),g.computeVertexNormals();let m=tu("nome_"+s),_=Ke(i,g,nu["n"+s]??=nt(16777215,.5,.02,{map:m,emissiveMap:m,emissive:16777215,emissiveIntensity:.05,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return _.castShadow=!1,_}function vp(i,e,t,n,s=.17){let r=[],a=[],l=cr(n);for(let h of[1,-1]){let d=r.length/3;for(let u=0;u<=60;u++){let f=s+(.485-s)*u/60,p=ar(l.le,f),x=ar(l.te,f)-p;for(let g of[.8,.8+.0016/x]){let m=p+g*x;r.push(t-m*e,(lr(m,f,1,n)+6e-4)*e,h*f*e)}}for(let u=0;u<60;u++){let f=d+u*2;a.push(f,f+1,f+2,f+1,f+3,f+2)}}let c=new ct;c.setAttribute("position",new Fe(r,3)),c.setIndex(a),c.computeVertexNormals(),Ke(i,c,ye.seam).castShadow=!1}function or(i,e,{tk:t=.12,nose:n=0,side:s=0}={}){let r=fs,a=cr(t),o=[];for(let g=-r;g<=r;g++){let m=Math.abs(g),_=a.le[m]*i;o.push([g/r*i/2,_,a.te[m]*i-_,a.t[m]])}let[l,c]=e,h=c-l>.5?22:5,d=[],u=[],f=[],p=h+1;for(let g of s?[s]:[1,-1]){let m=d.length/3;for(let[_,b,y,A]of o)for(let M=0;M<=h;M++){let v=M/h,S=l+(c-l)*(l<.01?v*v:v),I=n-b-S*y,E=fp(S)*A*y*(g>0?1.12:.88)*g;d.push(I,E,_),u.push(...mp((n-I)/i,_/i,g,t))}for(let _=0;_<o.length-1;_++)for(let b=0;b<h;b++){let y=m+_*p+b,A=y+p;g>0?f.push(y,y+1,A,A,y+1,A+1):f.push(y,A,y+1,A,A+1,y+1)}}let x=new ct;return x.setAttribute("position",new Fe(d,3)),x.setAttribute("uv",new Fe(u,2)),x.setIndex(f),x.computeVertexNormals(),x}function xp(i,e,t,n=.12){let s=fs,r=cr(n);for(let a of[1,-1]){let o=r.le[s]*e,l=(r.te[s]-r.le[s])*e,c=a*e/2,h=e*.052,d=[[t-o,0,c],[t-o-l,0,c],[t-o-l*1.45,h,c+a*h*.3],[t-o-l*.95,h,c+a*h*.3]],u=e*.0016,f=(x,g,m)=>x.map((_,b)=>_+(g[b]-_)*m);((x,g,m)=>{let _=[f(d[0],d[3],x),f(d[1],d[2],x),f(d[1],d[2],g),f(d[0],d[3],g)],b=[];for(let M of[u,-u])for(let v of _)b.push(v[0],v[1],v[2]+M);let y=new ct;y.setAttribute("position",new Fe(b,3)),y.setIndex([0,1,2,0,2,3,4,6,5,4,7,6,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,3,7,4,3,4,0]);let A=y.toNonIndexed();A.computeVertexNormals(),Ke(i,A,m)})(0,1,ye.tipv)}}function _p(i,e,t,n){eu();let s=bt(i,"skin");return Ke(s,or(e,[.03,1],{nose:t,side:1}),Kh(n)),Ke(s,or(e,[.03,1],{nose:t,side:-1}),pp(n)),Ke(s,or(e,[0,.03],{nose:t}),ye.black),xp(s,e,t),vp(s,e,t,.12),gp(s,e,t,.12,n),s}var iu=(i,e,t,n=.12)=>{let s=Ke(i,or(e,[0,1],{nose:t,tk:n}),ye.ghost);s.castShadow=s.receiveShadow=!1,s.renderOrder=3},jh=(i,e,t,n,s,r,a,{nose:o=.28,tail:l=.42,end:c=0,seg:h=28}={})=>{let d=[];for(let f=0;f<=40;f++){let p=f/40,x=1;p<l?x=c+(1-c)*Math.sin(p/l*Math.PI/2)**.85:p>1-o&&(x=Math.sqrt(Math.max(0,1-((p-1+o)/o)**2))),d.push(new re(Math.max(e*x,1e-4),(p-.5)*t))}let u=new Mi(d,h);return u.rotateZ(-Math.PI/2),Ke(i,u,n,s,r,a)},rr=(i,e,t,n,s,r,a)=>{let o=new Wn(e,Math.max(t-2*e,.01),8,24);return o.rotateZ(Math.PI/2),Ke(i,o,n,s,r,a)},su=(i,e,t,n,s,r)=>{let a=new St(e,e,t,22);a.rotateX(Math.PI/2);let o=Ke(i,a,ye.tyre,n,s,r),l=new St(e*.52,e*.52,t*1.06,14);return l.rotateX(Math.PI/2),Ke(o,l,ye.metal),o},yp=[];function ya(i,e,t,n,s,r,a=["#ff9b52","#ffd9a0","#ffffff"]){let o=bt(i,"plume");o.position.set(n,s,r);let l=[];[[1.5,1,.5],[1,.7,.8],[.6,.42,1.3]].forEach(([h,d,u],f)=>{let p=new rn({transparent:!0,depthWrite:!1,blending:Si,side:gt,uniforms:{c:{value:new Ye(a[f])},k:{value:0},t:{value:0},o:{value:u}},vertexShader:"varying vec2 q;varying vec3 n,e;void main(){q=uv;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);e=normalize(-m.xyz);gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec2 q;varying vec3 n,e;uniform vec3 c;uniform float k,t,o;void main(){float a=pow(abs(dot(n,e)),1.4),y=q.y;float f=pow(y,1.6)*(.82+.18*sin(t*38.+y*30.));gl_FragColor=vec4(c*(.6+.8*y),a*f*o*k);}"}),x=new St(e*.9*h**.4,e*h*2,t*d,22,1,!0);x.translate(0,-t*d/2,0),x.rotateZ(-Math.PI/2),o.add(new tt(x,p)),l.push(p)}),o.visible=!1;let c={g:o,set(h,d){o.visible=h>.004;for(let u of l)u.uniforms.k.value=h,u.uniforms.t.value=d;o.scale.set(.35+.65*h,1,1)}};return yp.push(c),c}var bp=(i,e,t,n,s,r)=>{let a=[];for(let c=0;c<=12;c++){let h=c/12;a.push(new re(e*(.34+.66*Math.sqrt(1-h)),h*t))}let o=new Mi(a,26);o.rotateZ(-Math.PI/2),Ke(i,o,ye.bell,n-t,s,r);let l=new bi(e*.5,20);l.rotateY(-Math.PI/2),Ke(i,l,ye.inner,n-t*.55,s,r)};function Mp(i,e,t,n,s,{r=1.2,l:a=2.3}={}){for(let o of s){bp(i,r,a,t,n,o);for(let l of[.35,.7,.98]){let c=Ke(i,new qn(r*(.34+.66*Math.sqrt(l))+.02,.045,6,30).rotateY(Math.PI/2),ye.metal,t-a*l,n,o);c.castShadow=!1}e.jets.push(ya(e,r*.92,r*17,t-a*.96,n,o,["#6d8cff","#b5cbff","#ffffff"]))}}function Sp(i,e,t,n,s,r,a){let c=[],h=[],d=(m,_)=>Math.sign(m)*Math.pow(Math.abs(m),_);for(let m=0;m<=10;m++){let _=m/10,b=.45+.55*Math.sin(_*Math.PI/2);for(let y=0;y<=36;y++){let A=y/36*Math.PI*2;c.push(e+(t-e)*_,n+d(Math.sin(A),.45)*r/2*b,d(Math.cos(A),.45)*s/2*(.8+.2*b))}}for(let m=0;m<10;m++)for(let _=0;_<36;_++){let b=m*37+_,y=b+36+1;h.push(b,b+1,y,y,b+1,y+1)}let u=370,f=c.length/3;c.push(t,n,0);let p=new ct;p.setAttribute("position",new Fe(c,3)),p.setIndex(h),p.computeVertexNormals(),Ke(i,p,a).material.side=gt;let x=new dn;for(let m=0;m<=36;m++){let _=m/36*Math.PI*2,b=d(Math.cos(_),.45)*s/2,y=d(Math.sin(_),.45)*r/2;m?x.lineTo(b,y):x.moveTo(b,y)}let g=new Zs(x);g.rotateY(-Math.PI/2),Ke(i,g,ye.black,t+.02,n,0)}function dp(i,e,t,n,s,r,a,o,l=ye.inner){let c=[],h=[],u=Math.abs(n)*2/e*fs,f=Math.floor(u),p=u-f,x=qi[f]+(qi[f+1]-qi[f])*p,g=sr[f]+(sr[f+1]-sr[f])*p-x;for(let b=0;b<=10;b++)for(let y=0;y<=10;y++){let A=b/10-.5,M=n+A*s,v=.5-.5*Math.pow(1-Math.pow(Math.abs(2*A),4),.25),S=.5+(y/10-.5)*(1-1.2*v),I=x+(r+(a-r)*S)*g;c.push(t-I*e,(lr(I,M/e,o,.12)+o*.0011)*e,M)}for(let b=0;b<10;b++)for(let y=0;y<10;y++){let A=b*11+y,M=A+10+1;o>0?h.push(A,A+1,M,M,A+1,M+1):h.push(A,M,A+1,M,M+1,A+1)}let m=new ct;m.setAttribute("position",new Fe(c,3)),m.setIndex(h),m.computeVertexNormals();let _=Ke(i,m,l);return _.castShadow=!1,_.material.side=gt,_}function ay(){let t=bt(null,"snowfinch");t.userData={span:2.2,len:1.17,h:.36},_p(t,2.2,.6,"snowfinch");let n=t.children[0];for(let o of[-.27,-.09,.09,.27])dp(n,2.2,.6,o,.105,.12,.24,1),dp(n,2.2,.6,o,.085,.8,.9,1);bp(n,.024,.05,-.44,.006,0),t.rocket=ya(t,.022,.75,-.49,.006,0);let s=t.gear=bt(t,"gear");for(let[o,l]of[[.5,0],[-.043,.34],[-.043,-.34]])pn(s,[o,-.03,l],[o,-.17,l],.006,ye.metal),su(s,.0325,.018,o,-.172,l);let r=t.legs=bt(t,"legs");for(let o of[.31,-.24])for(let l of[.27,-.27])pn(r,[o*.62+.02,-.05,l*.62],[o,-.21,l],.009,ye.orange),pn(r,[o*.62+.02,-.05,l*.98],[o*.9,-.14,l*.9],.005,ye.orange),Ke(r,new St(.034,.038,.012,20),ye.orange,o,-.216,l);let a=t.inside=bt(t,"inside");iu(a,2.2,.6),t.props=[];for(let o of[-.27,-.09,.09,.27]){let l=Math.abs(o)<.1?.145:.085,c=new St(.038,.038,.14,26,1,!0);c.rotateZ(Math.PI/2),Ke(a,c,ye.bell,l,0,o);let h=bt(a,"fan");h.position.set(l+.045,0,o),jh(h,.014,.05,ye.metal,0,0,0,{seg:14});for(let d=0;d<8;d++){let u=bt(h);u.rotation.x=d*Math.PI/4;let f=Ke(u,new Bt(.004,.022,.014),ye.metal,0,.023,0);f.rotation.y=.6}t.props.push(h)}rr(a,.0325,.45,ye.lox,.055,0,0);for(let o of[-.18,.18])for(let l of[.2,.05])Ke(a,new Bt(.135,.026,.043),ye.gold,l,0,o);return Ke(a,new Bt(.1,.022,.06),ye.blue,.4,0,0),t.ground=.2045,t.groundL=.222,t}function oy(){let t=bt(null,"boost");t.userData={span:79.8,len:42,h:9},_p(t,79.8,21,"fulvus"),t.jets=[];let n=21-sr[0]*79.8;Sp(t.children[0],n+7.5,n-.3,.1,20.6,3.1,ye.base),Mp(t.children[0],t,n-.3,.1,[-3,-2,-1,0,1,2,3].map(o=>o*2.9));let s=t.gear=bt(t,"gear"),r=(o,l,c)=>{pn(s,[o,-1,l],[o,-3.5,l],.3,ye.metal);for(let h=0;h<c;h++)for(let d of[-.62,.62]){let u=o+(h-(c-1)/2)*1.5;su(s,.66,.53,u,-3.72,l+d)}pn(s,[o-(c-1)*.76,-3.72,l],[o+(c-1)*.76,-3.72,l],.15,ye.metal)};r(13.5,0,2);for(let o of[1,-1])r(-1.8,o*2,5),r(-3.4,o*12.5,4);t.wheels=40;let a=t.inside=bt(t,"inside");iu(a,79.8,21);for(let o=-5;o<=5;o++){let l=o*2.75,c=Math.abs(o),h=[27,24,24,21,18,14][c],d=[1.78,1.62,1.62,1.5,1.36,1.15][c];rr(a,d,h,c<2?ye.lox:ye.lh2,17-qi[Math.min(72,Math.round(Math.abs(l)/39.9*72))]*79.8-h/2,0,l)}t.saddle=bt(t.children[0]);for(let[o,l]of[[6,3],[6,-3],[-9,3],[-9,-3]])pn(t.saddle,[o,1,l],[o,3.4,l],.28,ye.metal);return t.ground=4.38,t}var _t={x0:-1.1,x1:9.9,z:1.95,y:1.2};function ly(){let i=lp,e=15.5,t=sy,n=bt(null,"ship");n.userData={span:i,len:33.1,h:8},eu();let s=bt(n,"skin"),r=(C,L,P)=>Ke(s,or(i,C,{nose:e,tk:t,...L}),P),a=document.createElement("canvas");a.width=a.height=64;let o=a.getContext("2d");o.fillStyle="#fff",o.fillRect(0,0,64,64),o.fillStyle="#000",o.fillRect(1,1,62,62);let l=new yn(a);l.magFilter=l.minFilter=Ot,l.generateMipmaps=!1,l.channel=1;let c=Kh("ship").clone();c.alphaMap=l,c.alphaTest=.5,c.side=gt;let h=or(i,[.03,1],{nose:e,tk:t,side:1}),d=h.attributes.position,u=[];for(let C=0;C<d.count;C++)u.push((d.getX(C)-_t.x0)/(_t.x1-_t.x0),(d.getZ(C)+_t.z)/(2*_t.z));h.setAttribute("uv1",new Fe(u,2)),Ke(s,h,c),r([.03,1],{side:-1},pp("fulvus")),r([0,.03],{},ye.black),xp(s,i,e,t),vp(s,i,e,t,.24),gp(s,i,e,t,"fulvus",{z0:.345,h:.038,w:.038*1006/312,off:.03}),n.jets=[];let f=e-nc[0]*i;Sp(s,f+6.5,f-.4,.1,5.9,2.75,ye.base),Mp(s,n,f-.4,.1,[-1.4,1.4],{l:2.1});let p=_t.x1-_t.x0,x=(_t.x0+_t.x1)/2,g=bt(n,"bay"),m=new St(_t.z,_t.z,p,30,1,!0,0,Math.PI);m.rotateZ(Math.PI/2),m.rotateX(Math.PI),m.scale(1,1.25,1),Ke(g,m,ye.bay,x,_t.y-.02,0);for(let C of[_t.x0,_t.x1]){let L=new bi(_t.z,30,Math.PI,Math.PI);L.scale(1,1.25,1),L.rotateY(Math.PI/2),Ke(g,L,ye.bay,C,_t.y-.02,0)}for(let C of[1,-1])Ke(g,new Bt(p+.3,.22,.2),ye.grey,x,_t.y,C*(_t.z+.02));let _=(C,L)=>lr((e-C)/i,L/i,1,t)*i;for(let C of[_t.x0,_t.x1]){let L=[],P=[];for(let V=0;V<=16;V++){let B=(V/16*2-1)*_t.z;L.push(C,_t.y-.05,B,C,Math.max(_t.y-.04,_(C,B)),B)}for(let V=0;V<16;V++){let B=V*2;P.push(B,B+1,B+2,B+1,B+3,B+2)}let O=new ct;O.setAttribute("position",new Fe(L,3)),O.setIndex(P),O.computeVertexNormals(),Ke(g,O,ye.bay)}for(let C of[1,-1]){let L=[],P=[];for(let V=0;V<=24;V++){let B=_t.x0+p*V/24;L.push(B,_t.y-.05,C*_t.z,B,Math.max(_t.y,_(B,_t.z)-.02),C*_t.z)}for(let V=0;V<24;V++){let B=V*2;P.push(B,B+1,B+2,B+1,B+3,B+2)}let O=new ct;O.setAttribute("position",new Fe(L,3)),O.setIndex(P),O.computeVertexNormals(),Ke(g,O,ye.bay)}let b=_(x,_t.z);n.doors=[];for(let C of[1,-1]){let L=bt(n,"door");L.position.set(x,b,C*_t.z);let P=[],k=[],O=[],V=20,B=6;for(let Q=0;Q<=V;Q++)for(let me=0;me<=B;me++){let G=_t.x0+p*Q/V,K=C*_t.z*(1-me/B);P.push(G-x,Math.max(_(G,K),_t.y)-b+.02,K-C*_t.z),k.push(...mp((e-G)/i,K/i,1,t))}for(let Q=0;Q<V;Q++)for(let me=0;me<B;me++){let G=Q*(B+1)+me;O.push(G,G+1,G+B+1,G+1,G+B+2,G+B+1)}let j=new ct;j.setAttribute("position",new Fe(P,3)),j.setAttribute("uv",new Fe(k,2)),j.setIndex(O),j.computeVertexNormals();let H=Kh("ship").clone();H.side=gt,Ke(L,j,H),n.doors.push(L)}n.open=C=>{n.doors[0].rotation.x=2*C,n.doors[1].rotation.x=-2*C};let y=n.arm=bt(n,"arm");y.position.set(-.65,2.3,1.5);let A=bt(y);pn(A,[0,0,0],[0,5.2,0],.16,ye.soft);let M=bt(A);M.position.y=5.2,Ke(M,new qt(.26,14,10),ye.grey),pn(M,[0,0,0],[0,5,0],.14,ye.soft);let v=bt(M);v.position.y=5,Ke(v,new St(.24,.34,.5,14),ye.gold,0,.2,0),y.userData={up:A,el:M,wr:v},n.pose=(C,L,P)=>{y.rotation.y=C,A.rotation.z=L,M.rotation.z=P},n.pose(0,-1.5,-.02);let S=n.gear=bt(n,"gear");for(let[C,L,P]of[[10.4,0,1],[-1.9,4.4,1],[-1.9,-4.4,1]]){pn(S,[C,-1.2,L],[C,-3.6,L],.2,ye.metal);for(let k=0;k<P;k++)for(let O of[-.42,.42])su(S,C>0?.5:.62,C>0?.3:.46,C+(k-(P-1)/2)*1.35,C>0?-3.8:-3.68,L+O)}let I=n.legs=bt(n,"legs");for(let[C,L]of[[7,1],[7,-1],[-3.2,1],[-3.2,-1]]){let P=C+(C>0?1.6:-1.6),k=L*7.4;pn(I,[C,-1.6,L*4.2],[P,-5.1,k],.27,ye.metal),pn(I,[C-(C>0?2:-2),-1.8,L*3.6],[P,-4.6,k*.97],.15,ye.metal),Ke(I,new St(.95,1.15,.3,26),ye.gold,P,-5.25,k)}let E=n.inside=bt(n,"inside");iu(E,i,e,t);for(let C of[-1,1])rr(E,1.35,15.5,ye.lh2,3.6,1.45,C*3.6),rr(E,1.25,15,ye.lh2,3.4,-1.35,C*3.6),rr(E,1.25,12.5,ye.lh2,3.2,.1,C*6),rr(E,.95,11.5,ye.lox,4.2,-2,C*1);return Ke(E,new St(1.95,1.95,p,30).rotateZ(Math.PI/2),ye.ghost,x,.7,0),n.ground=4.3,n.groundL=5.4,n}function cy(){let i=bt(null,"capsule");i.userData={span:1.5};let e=[[0,-.62],[.5,-.58],[.75,-.42],[.76,-.34],[.42,.36],[.3,.44],[0,.46]].map(n=>new re(...n));Ke(i,new Mi(e,36),ye.gold);let t=[[0,-.65],[.52,-.61],[.785,-.43],[.79,-.36]].map(n=>new re(...n));return Ke(i,new Mi(t,36),ye.black),i}function hy(){let i=bt(null,"chute"),e=nt(16249834,.9,0,{side:gt}),t=nt(14705194,.9,0,{side:gt}),n=20;for(let s=0;s<n;s++){let r=new qt(4.6,5,14,s/n*Math.PI*2,Math.PI*2/n,.12,1.18);r.scale(1,.72,1),Ke(i,r,s%4?e:t,0,8.4,0)}for(let s=0;s<n;s++){let r=s/n*Math.PI*2,a=4.6*Math.sin(1.3);pn(i,[Math.cos(r)*a,8.4+4.6*Math.cos(1.3)*.72,Math.sin(r)*a],[0,.55,0],.014,ye.soft)}return i}function uy(){eu();let i=bt(null,"plane");jh(i,1.55,20,ye.white,0,0,0,{nose:.16,tail:.42,end:.08});let e=(r,a,o,l,c,h)=>{for(let d of[1,-1]){let u=new dn([new re(r,0),new re(a,0),new re(l,o),new re(l+(r-a)*.45,o)]),f=new ri(u,{depth:.32,bevelEnabled:!1});f.rotateX(d>0?Math.PI/2:-Math.PI/2),Ke(i,f,h,0,c,0)}};e(3.2,-.6,13,-.2,1.5,ye.white),e(-7.6,-9.8,4.6,-9.6,.8,ye.white);let t=new dn([new re(-6.6,.6),new re(-9.8,.6),new re(-10.6,5),new re(-9,5)]),n=new ri(t,{depth:.28,bevelEnabled:!1});Ke(i,n,ye.orange,0,0,-.14),i.props=[];for(let r of[1,-1]){jh(i,.62,4.4,ye.grey,2.4,1.25,r*4.6,{nose:.2,tail:.4});let a=bt(i);a.position.set(4.6,1.25,r*4.6);for(let o=0;o<4;o++){let l=Ke(a,new Bt(.06,1.7,.22),ye.black);l.position.set(0,Math.cos(o*Math.PI/2)*.9,Math.sin(o*Math.PI/2)*.9),l.rotation.x=o*Math.PI/2}i.props.push(a)}let s=i.line=bt(i);return pn(s,[-6,-1,2],[-13,-7.2,2],.035,ye.metal),pn(s,[-6,-1,-2],[-13,-7.2,-2],.035,ye.metal),pn(s,[-13,-7.2,2],[-13,-7.2,-2],.05,ye.metal),i}function dy(i,e){let s=[[-.5,0],[-.25,.5],[.25,.5],[.5,0],[.25,-.5],[-.25,-.5]],r=[],a=[],o=new D(0,1,0),l=(...x)=>new D(...x),c=5,h=()=>(c=c*16807%2147483647)/2147483647;for(let[x,g,m,_,b=.6]of e){let y=l(...x),A=l(...g),M=l(...m),v=l(..._),S=y.distanceTo(A),I=Math.max(1,Math.round(S/4.567)),E=s.map(([L,P])=>M.clone().multiplyScalar(L*4.6).addScaledVector(v,P*3.5)),C=(L,P)=>y.clone().lerp(A,L/I).add(E[(P+6)%6]);for(let L=0;L<6;L++)r.push([C(0,L),C(I,L),.23]);for(let L=0;L<=I;L++)for(let P=0;P<6;P++)r.push([C(L,P),C(L,P+1),L%3?.14:.24]),L<I&&r.push([(L+P)%2?C(L,P):C(L,P+1),(L+P)%2?C(L+1,P+1):C(L+1,P),.115]);for(let L=0;L<I;L++)if(h()<b){let P=l(1.1+h()*1.5,1+h()*1.1,1.5+h()*2.2);a.push([y.clone().lerp(A,(L+.5)/I),M,v,A.clone().sub(y).normalize(),P,h()])}}let d=new Hn(new St(1,1,1,4,1,!0),nt(13225683,.42,.55),r.length),u=new dt;r.forEach(([x,g,m],_)=>{let b=x.distanceTo(g);d.setMatrixAt(_,u.compose(x.clone().lerp(g,.5),new vn().setFromUnitVectors(o,g.clone().sub(x).divideScalar(b)),l(m,b,m)))});let f=new Hn(new Bt(1,1,1),nt(16777215,.55,.15),a.length),p=new Ye;a.forEach(([x,g,m,_,b,y],A)=>{f.setMatrixAt(A,u.makeBasis(g,m,_).scale(b).setPosition(x)),f.setColorAt(A,p.set(y<.55?15330284:y<.8?12172996:13081157))});for(let x of[d,f])x.castShadow=x.receiveShadow=!0,x.frustumCulled=!1,i.add(x)}function fy(){let i=bt(null,"redstar"),e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.fillStyle="#1c3a78",t.fillRect(0,0,128,128),t.fillStyle="#24488f";for(let x=0;x<4;x++)for(let g=0;g<4;g++)t.fillRect(x*32+2,g*32+2,28,28);t.fillStyle="#c9a24a",t.fillRect(0,0,128,3);let n=new yn(e);n.wrapS=n.wrapT=_n,n.colorSpace=Vt,n.anisotropy=4;let s={travi:nt(13225683,.45,.5),anelli:nt(13225683,.45,.5),telai:nt(9147035,.5,.4),celle:nt(16777215,.35,.35,{map:n,side:gt}),radiatori:nt(15856368,.6,.05,{side:gt}),specchi:nt(10130377,.35,.55,{side:gt}),moduli:nt(15854816,.7,.04),laboratori:nt(13124911,.55,.08),bracci:nt(14705194,.5,.15)},r=[1,0,0],a=[0,1,0],o=[0,0,1];dy(i,[[[-143.8,0,0],[143.8,0,0],a,o,.8],[[-59.4,-100.4,0],[-59.4,100.4,0],r,o,.35],[[59.4,-100.4,0],[59.4,100.4,0],r,o,.35],[[-57.1,100.4,0],[57.1,100.4,0],a,o,.35],[[-57.1,-100.4,0],[57.1,-100.4,0],a,o,.35],[[0,0,1.8],[0,0,38],r,a,.5],[[0,-2.3,3.5],[0,-16,3.5],r,o,.5]]);for(let x of[-95.7,-68.3,68.3,95.7])for(let g of[-1,1])Ke(i,new St(2.75,2.75,.9,28).rotateZ(Math.PI/2),ye.grey,x+g*2.1,0,0);for(let x of[-1,1])for(let g of[-84.8,-70.8])pn(i,[x*43,g,-.1],[x*57.6,g,-.1],.5,ye.metal);let l=19,c={},h=bt(i,"fly"),d=[],u=["moduli","laboratori","anelli"],f=new D,p=new D;return i.count=x=>{l=x;let g=Math.min(19,Math.floor(x+1e-6)),m=x-g;for(let A of u)if(c[A]){let M=c[A].userData;c[A].geometry.setDrawRange(M.i0,M.ends[g])}if(h.visible=g<19&&m>0&&!!d[g+1],!h.visible)return;let _=d[g+1],b=i.from??[0,0,60],y=(A,M)=>{let v=Math.min(1,Math.max(0,(m-A)/(M-A)));return v*v*(3-2*v)};for(let A of h.children){let M=A.userData.h;A.geometry.setDrawRange(M.i0+M.ends[g],M.ends[g+1]-M.ends[g])}f.set(...b),p.copy(_.c).addScaledVector(_.o,34),h.position.copy(f.lerp(p,y(0,.5))).lerp(_.c,y(.55,.98)),h.scale.setScalar(.35+.65*y(.22,.52));for(let A of h.children)A.position.copy(_.c).negate()},i.ready=fetch("assets/redstar.bin").then(x=>x.arrayBuffer()).then(x=>{let g=new DataView(x).getUint32(0,!0),m=JSON.parse(new TextDecoder().decode(new Uint8Array(x,4,g))),_=4+g,b=m.nv,y=new Int16Array(x,_,b*3);_+=2*(b*3+b*3%2);let A=new Int8Array(x,_,b*3);_+=Math.ceil(b*3/4)*4;let M=new Uint16Array(x,_,m.ni),v=m.scale,S=new Float32Array(b*3),I=new Float32Array(b*3),E=new Float32Array(b*2);for(let O=0;O<b*3;O++)S[O]=y[O]*v,I[O]=A[O]/127;for(let O=0;O<b;O++)E[O*2]=S[O*3]/5,E[O*2+1]=Math.sign(S[O*3+1])*Math.hypot(S[O*3+1],S[O*3+2])/5;let C=new tn(S,3),L=new tn(I,3),P=new tn(E,2),k=new tn(M,1);for(let O in s){let V=m[O];if(!V)continue;let B=new ct;if(B.setAttribute("position",C),B.setAttribute("normal",L),O==="celle"&&B.setAttribute("uv",P),B.setIndex(k),B.setDrawRange(V.i0,V.n),B.boundingSphere=new Fn(new D,180),c[O]=Ke(i,B,s[O]),c[O].userData={i0:V.i0,ends:V.ends},u.includes(O)){let j=new ct;j.setAttribute("position",C),j.setAttribute("normal",L),j.setIndex(k),j.boundingSphere=B.boundingSphere;let H=Ke(h,j,s[O]);H.userData.h=V}}for(let O=1;O<20;O++){let V=new Nn;for(let j of u){let H=m[j];for(let Q=H.i0+H.ends[O-1];Q<H.i0+H.ends[O];Q++)V.expandByPoint(f.fromBufferAttribute(C,M[Q]))}let B=V.getCenter(new D);d[O]={c:B,o:Math.abs(B.x)>6?new D(Math.sign(B.x),0,0):new D(0,Math.sign(B.y)||-1,0)}}i.count(l),dispatchEvent(new Event("fulvus"))}).catch(()=>{}),i.count(19),i}function py(){let i=bt(null,"module"),e=[],t=26;for(let r=0;r<=t;r++){let a=r/t,o=Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,(a-.02)/.96))),.32);e.push(new re(.9+3.2*o,(a-.5)*10.4))}let n=Ke(i,new Mi(e,34),ye.soft),s=bt(i);for(let r=-3;r<=3;r++){let a=r*1.32,o=Math.pow(Math.sin(Math.PI*((a/10.4+.5-.02)/.96)),.32),l=Ke(s,new qn(.9+3.2*o+.02,.09,6,34),ye.rib,0,a,0);l.rotation.x=Math.PI/2}for(let r of[1,-1])Ke(i,new St(1.25,1.25,.9,24),ye.metal,0,r*5.3,0);return i.inflate=r=>{let a=.524+.476*Math.min(1,Math.max(0,(r-.45)/.5));for(let o of[n,s])o.scale.set(a,1,a)},i}function my(){let i=bt(null,"person"),e=nt(16760168,.7,0);Ke(i,new Wn(.2,.75,6,14),e,0,1.02,0),Ke(i,new qt(.13,16,12),e,0,1.62,0);for(let t of[1,-1])Ke(i,new Wn(.085,.62,4,10),e,0,.42,t*.11);return i}function gy(){let i=new dn,e=[[36,0],[34,2.4],[29,3.5],[10,3.6],[-3,14],[-14,39.9],[-18,39.9],[-13,14],[-12,3.6],[-24,2.8],[-33,15.2],[-36,15.2],[-34.5,1.2],[-36.7,0]];e.forEach(([o,l],c)=>c?i.lineTo(o,l):i.moveTo(o,l)),[...e].reverse().forEach(([o,l])=>i.lineTo(o,-l));let t=[],n=i.getPoints();for(let o of n)t.push(o.x,0,o.y);t.push(t[0],0,t[2]);let s=new ct;s.setAttribute("position",new Fe(t,3));let r=bt(null,"a380");r.add(new Ws(s,new ss({color:16760168})));let a=new Zs(i);return a.rotateX(Math.PI/2),r.add(new tt(a,new xn({color:16760168,transparent:!0,opacity:.1,side:gt,depthWrite:!1}))),r}var ru=()=>yp;function Qh(i,e=!1){let t=new Map;i.updateMatrixWorld(!0);let n=i.matrixWorld.clone().invert(),s=r=>{for(let a of[...r.children])if(!(a.isGroup&&!e)){if(a.isMesh&&!a.isInstancedMesh&&a.material.isMeshStandardMaterial&&!a.material.transparent&&!a.material.alphaTest){let o=a.material.uuid;(t.get(o)??t.set(o,[]).get(o)).push(a)}s(a)}};s(i);for(let r of t.values()){if(r.length<2)continue;let a=[],o=[],l=[],c=[],h=new D,d=new et,u=new dt;for(let g of r){let m=g.geometry,_=m.attributes.position,b=m.attributes.normal,y=m.attributes.uv,A=a.length/3;u.multiplyMatrices(n,g.matrixWorld),d.getNormalMatrix(u);for(let M=0;M<_.count;M++)h.fromBufferAttribute(_,M).applyMatrix4(u),a.push(h.x,h.y,h.z),h.fromBufferAttribute(b,M).applyMatrix3(d).normalize(),o.push(h.x,h.y,h.z),l.push(y?y.getX(M):0,y?y.getY(M):0);if(m.index)for(let M=0;M<m.index.count;M++)c.push(A+m.index.getX(M));else for(let M=0;M<_.count;M++)c.push(A+M)}let f=new ct;f.setAttribute("position",new Fe(a,3)),f.setAttribute("normal",new Fe(o,3)),f.setAttribute("uv",new Fe(l,2)),f.setIndex(c);let p=new tt(f,r[0].material);p.castShadow=r.some(g=>g.castShadow),p.receiveShadow=!0;let x=new Set(r);for(let g of r){let m=g.parent;for(;m&&!x.has(m)&&m!==i;)m=m.parent;x.has(m),g.removeFromParent()}i.add(p)}if(e){for(let r of[...i.children])if(r.isGroup){let a=!1;r.traverse(o=>{o.isMesh&&(a=!0)}),a||r.removeFromParent()}}return i}var au=i=>{let e=new Set(i.props??[]),t=[];for(let n of e)Qh(n,!0);i.traverse(n=>{n.isGroup&&t.push(n)});for(let n of t)Qh(n);return i};var sc={en:"English",it:"Italiano",fr:"Fran\xE7ais",es:"Espa\xF1ol",de:"Deutsch"},vy={en:0,it:1,fr:2,es:3,de:4},Xi={lang:(()=>{try{let i=localStorage.fulvusLang;if(sc[i])return i;let e=localStorage.lanternLang;return sc[e]?e:"en"}catch{return"en"}})()},wp=i=>{Xi.lang=i;try{localStorage.fulvusLang=i}catch{}document.documentElement.lang=i},xy=()=>({en:"en-GB",it:"it-IT",fr:"fr-FR",es:"es-ES",de:"de-DE"})[Xi.lang],st=(i,e=1)=>i.toLocaleString(xy(),{maximumFractionDigits:e,useGrouping:"always"}).replace("-","\u2212"),_y=i=>(i[vy[Xi.lang]]??i[0]).replace(/\{(-?\d+(?:\.\d+)?)\}/g,(e,t)=>st(+t,2)),Z=i=>lu[i]?_y(lu[i]):(console.warn("missing text",i),i),lu={flight:["Flight","Volo","Vol","Vuelo","Flug"],vehicles:["Vehicles","Veicoli","V\xE9hicules","Veh\xEDculos","Fahrzeuge"],missions:["Missions","Missioni","Missions","Misiones","Missionen"],beyond:["Beyond","Oltre","Au-del\xE0","M\xE1s all\xE1","Weiter"],design:["Design","Progetto","Conception","Dise\xF1o","Entwurf"],roadmap:["Roadmap","Tappe","\xC9tapes","Etapas","Fahrplan"],start:["Start the flight","Avvia il volo","Lancer le vol","Iniciar el vuelo","Flug starten"],again:["Fly again","Vola di nuovo","Voler \xE0 nouveau","Volar otra vez","Noch einmal fliegen"],seeveh:["See the vehicles","Guarda i veicoli","Voir les v\xE9hicules","Ver los veh\xEDculos","Fahrzeuge ansehen"],seemis:["What it is for","A che cosa serve","\xC0 quoi \xE7a sert","Para qu\xE9 sirve","Wozu es dient"],by:["Website by","Sito di","Site de","Sitio de","Website von"],tech:["Technical details","Dettagli tecnici","D\xE9tails techniques","Detalles t\xE9cnicos","Technische Details"],less:["Hide details","Nascondi i dettagli","Masquer les d\xE9tails","Ocultar detalles","Details ausblenden"],about:["About this study","Informazioni sullo studio","\xC0 propos de l\u2019\xE9tude","Sobre este estudio","\xDCber diese Studie"],full:["Fullscreen","Schermo intero","Plein \xE9cran","Pantalla completa","Vollbild"],close:["Close","Chiudi","Fermer","Cerrar","Schlie\xDFen"],language:["Language","Lingua","Langue","Idioma","Sprache"],play:["Play","Avvia","Lire","Reproducir","Abspielen"],pause:["Pause","Pausa","Pause","Pausa","Pause"],reset:["Reset the view","Ripristina la vista","R\xE9initialiser la vue","Restablecer la vista","Ansicht zur\xFCcksetzen"],inside:["Look inside","Guarda dentro","Voir l\u2019int\xE9rieur","Ver el interior","Ins Innere sehen"],sizes:["How big is it?","Quanto \xE8 grande?","Quelle taille ?","\xBFQu\xE9 tama\xF1o tiene?","Wie gro\xDF ist es?"],legs:["Wheels or legs","Ruote o zampe","Roues ou pieds","Ruedas o patas","R\xE4der oder Beine"],hint:["Drag to look around.","Trascina per guardarti intorno.","Faites glisser pour regarder autour.","Arrastra para mirar alrededor.","Ziehen, um dich umzusehen."],nogl:["This browser cannot draw the 3D scene. The texts are still available.","Questo browser non pu\xF2 disegnare la scena 3D. I testi restano disponibili.","Ce navigateur ne peut pas afficher la sc\xE8ne 3D. Les textes restent disponibles.","Este navegador no puede dibujar la escena 3D. Los textos siguen disponibles.","Dieser Browser kann die 3D-Szene nicht darstellen. Die Texte bleiben verf\xFCgbar."],concept:["Concept study. Every figure is a preliminary estimate.","Studio di concetto. Ogni numero \xE8 una stima preliminare.","\xC9tude de concept. Chaque chiffre est une estimation pr\xE9liminaire.","Estudio conceptual. Cada cifra es una estimaci\xF3n preliminar.","Konzeptstudie. Alle Zahlen sind vorl\xE4ufige Sch\xE4tzungen."],homeh:[`A spaceplane
for runways`,`Uno spazioplano
da pista`,`Un avion spatial
sur piste`,`Un avi\xF3n espacial
de pista`,`Ein Raumflugzeug
f\xFCr Startbahnen`],homeq:["The Space Shuttle brought cargo home, repaired satellites and built stations. Since 2011 no vehicle does all of this. Fulvus aims to.","Lo Space Shuttle riportava carichi, riparava satelliti e costruiva stazioni. Dal 2011 nessun veicolo fa tutto questo. Fulvus vuole riuscirci.","La navette spatiale ramenait des charges, r\xE9parait des satellites et construisait des stations. Depuis 2011, aucun v\xE9hicule ne fait tout cela. Fulvus veut y parvenir.","El transbordador espacial tra\xEDa cargas, reparaba sat\xE9lites y constru\xEDa estaciones. Desde 2011 ning\xFAn veh\xEDculo hace todo eso. Fulvus quiere lograrlo.","Das Space Shuttle brachte Fracht zur\xFCck, reparierte Satelliten und baute Stationen. Seit 2011 kann kein Fahrzeug all das. Fulvus will es schaffen."],hland:["Try the landing","Prova l\u2019atterraggio","Essayer l\u2019atterrissage","Prueba el aterrizaje","Landung ausprobieren"],hdock:["Try the docking","Prova l\u2019aggancio","Essayer l\u2019amarrage","Prueba el acoplamiento","Andocken ausprobieren"],homep:["Snowfinch tries it small: take off, fire a rocket in flight, land and go again the same day. Fulvus is where it leads, in two stages.","Snowfinch ci prova in piccolo: decolla, accende un razzo in volo, atterra e riparte in giornata. Fulvus \xE8 il punto d\u2019arrivo, in due stadi.","Snowfinch essaie en petit : d\xE9coller, allumer une fus\xE9e en vol, atterrir et repartir le jour m\xEAme. Fulvus est l\u2019aboutissement, en deux \xE9tages.","Snowfinch lo prueba en peque\xF1o: despega, enciende un cohete en vuelo, aterriza y vuelve a salir el mismo d\xEDa. Fulvus es la meta, en dos etapas.","Snowfinch versucht es im Kleinen: starten, im Flug eine Rakete z\xFCnden, landen und am selben Tag wieder los. Fulvus ist das Ziel, mit zwei Stufen."],mxp:["Milano Malpensa","Milano Malpensa","Milan Malpensa","Mil\xE1n Malpensa","Mailand Malpensa"],rosa:["Monte Rosa, {4634} m","Monte Rosa, {4634} m","Mont Rose, {4634} m","Monte Rosa, {4634} m","Monte Rosa, {4634} m"],need:["More details","Pi\xF9 dettagli","Plus de d\xE9tails","M\xE1s detalles","Mehr Details"],b1:["Bring cargo home","Riportare a terra","Ramener au sol","Traer a tierra","Zur Erde bringen"],b1n:["{14} \u2192 {3} t","{14} \u2192 {3} t","{14} \u2192 {3} t","{14} \u2192 {3} t","{14} \u2192 {3} t"],b1p:["The Shuttle landed with up to {14} t of cargo. A Dragon capsule brings back {3}.","Lo Shuttle atterrava con {14} t di carico. Una capsula Dragon ne riporta {3}.","La navette atterrissait avec {14} t de charge. Une capsule Dragon en ram\xE8ne {3}.","El transbordador aterrizaba con {14} t. Una c\xE1psula Dragon trae {3}.","Das Shuttle landete mit {14} t Fracht. Eine Dragon-Kapsel bringt {3} zur\xFCck."],b4:["Repair satellites","Riparare i satelliti","R\xE9parer les satellites","Reparar sat\xE9lites","Satelliten reparieren"],b4n:["2033","2033","2033","2033","2033"],b4p:["Hubble is sinking: {50}% chance of falling back by then. No rescue is approved.","Hubble scende: {50}% di probabilit\xE0 che cada entro quella data. Nessun soccorso approvato.","Hubble descend : {50} % de risque de chute d\u2019ici l\xE0. Aucun secours approuv\xE9.","Hubble desciende: {50} % de probabilidad de caer para entonces. Sin rescate aprobado.","Hubble sinkt: {50} % Absturzrisiko bis dahin. Keine Rettung ist genehmigt."],b2:["Work without gravity","Lavorare senza gravit\xE0","Travailler sans gravit\xE9","Trabajar sin gravedad","Ohne Schwerkraft arbeiten"],b2n:["{30} s","{30} s","{30} s","{30} s","{30} s"],b2p:["All an aircraft can offer; a sounding rocket, {6} minutes. New medicines need longer.","Il massimo su un aereo; {6} minuti su un razzo. Farmaci e cristalli chiedono di pi\xF9.","Le maximum en avion ; {6} minutes en fus\xE9e. Les m\xE9dicaments demandent plus.","El m\xE1ximo en un avi\xF3n; {6} minutos en un cohete. Las medicinas piden m\xE1s.","Mehr schafft kein Flugzeug, eine Rakete {6} Minuten. Medikamente brauchen l\xE4nger."],b3:["Build a new station","Costruire una stazione","Construire une station","Construir una estaci\xF3n","Eine Station bauen"],b3n:["2030","2030","2030","2030","2030"],b3p:["The Space Station retires, perhaps in 2032. The next ones must be assembled and supplied.","La Stazione Spaziale chiude, forse nel 2032. Le prossime vanno montate e rifornite.","La Station spatiale ferme, peut-\xEAtre en 2032. Les suivantes seront \xE0 assembler et ravitailler.","La Estaci\xF3n Espacial cierra, quiz\xE1 en 2032. Las pr\xF3ximas hay que montarlas y abastecerlas.","Die Raumstation endet, vielleicht erst 2032. Die n\xE4chsten sind zu bauen und zu versorgen."],b5p:["A fifth use, watching the Earth and the sky from the open bay, still has to prove that someone needs it.","Un quinto uso, osservare la Terra e il cielo dal vano aperto, deve ancora dimostrare che serve a qualcuno.","Un cinqui\xE8me usage, observer la Terre et le ciel depuis la soute ouverte, doit encore prouver son utilit\xE9.","Un quinto uso, observar la Tierra y el cielo desde la bodega abierta, a\xFAn debe demostrar que alguien lo necesita.","Eine f\xFCnfte Aufgabe, Erde und Himmel aus dem offenen Laderaum zu beobachten, muss ihren Bedarf noch beweisen."],height:["Height","Altezza","Hauteur","Altura","H\xF6he"],ab4h:["Safety margins","Margini di sicurezza","Marges de s\xE9curit\xE9","M\xE1rgenes de seguridad","Sicherheitsmargen"],ab4:["The design payload is {6} t, with a {20}% margin on the empty weight of both stages and reserves of speed and propellant. {15} t is still a goal. If the structure turned out {10}% heavier, the payload could fall below {6} t. Engine failures and the risk to people on the ground still have to be checked.","Il carico di progetto \xE8 {6} t, con un margine del {20}% sul peso a vuoto dei due stadi e riserve di velocit\xE0 e propellente. {15} t restano un obiettivo. Se la struttura pesasse il {10}% in pi\xF9, il carico potrebbe scendere sotto le {6} t. I guasti ai motori e il rischio per chi sta a terra sono ancora da verificare.","La charge utile de conception est de {6} t, avec une marge de {20} % sur la masse \xE0 vide des deux \xE9tages et des r\xE9serves de vitesse et d\u2019ergols. {15} t restent un objectif. Si la structure pesait {10} % de plus, la charge pourrait passer sous {6} t. Les pannes de moteur et le risque pour les personnes au sol restent \xE0 v\xE9rifier.","La carga de dise\xF1o es de {6} t, con un margen del {20} % sobre el peso en vac\xEDo de las dos etapas y reservas de velocidad y propelente. {15} t siguen siendo un objetivo. Si la estructura pesara un {10} % m\xE1s, la carga podr\xEDa bajar de {6} t. Los fallos de motor y el riesgo para las personas en tierra a\xFAn deben comprobarse.","Die Auslegungsnutzlast betr\xE4gt {6} t, mit {20} % Zuschlag auf die Leermasse beider Stufen und Reserven bei Geschwindigkeit und Treibstoff. {15} t bleiben ein Ziel. W\xE4re die Struktur {10} % schwerer, k\xF6nnte die Nutzlast unter {6} t fallen. Triebwerksausf\xE4lle und das Risiko f\xFCr Menschen am Boden sind noch zu pr\xFCfen."],f1:["Take-off","Decollo","D\xE9collage","Despegue","Start"],f1h:["It starts on a runway","Si parte da una pista","D\xE9part sur une piste","Empieza en una pista","Es beginnt auf der Startbahn"],f1p:["Boost and Ship roll together and leave the ground at about {115} m/s, more than {410} km/h. Here the scene is Milano Malpensa, with Monte Rosa behind.","Boost e Ship corrono insieme e staccano a circa {115} m/s, oltre {410} km/h. Qui la scena \xE8 a Milano Malpensa, con il Monte Rosa alle spalle.","Boost et Ship roulent ensemble et quittent le sol \xE0 environ {115} m/s, plus de {410} km/h. La sc\xE8ne est \xE0 Milan Malpensa, avec le mont Rose derri\xE8re.","Boost y Ship ruedan juntos y despegan a unos {115} m/s, m\xE1s de {410} km/h. La escena es Mil\xE1n Malpensa, con el Monte Rosa detr\xE1s.","Boost und Ship rollen gemeinsam und heben bei etwa {115} m/s ab, mehr als {410} km/h. Die Szene zeigt Mailand Malpensa mit dem Monte Rosa dahinter."],f1t:["The wing is as wide as that of an Airbus A380. In the study Malpensa is for transfers, with empty rocket tanks and jet engines fitted for the trip: too many people live nearby. Flights to orbit leave from a base by the sea.","L\u2019ala \xE8 larga come quella di un Airbus A380. Nello studio Malpensa serve per i trasferimenti, con i serbatoi da razzo vuoti e motori a getto montati per il viaggio: attorno vivono troppe persone. I voli in orbita partono da una base sul mare.","L\u2019aile est aussi large que celle d\u2019un Airbus A380. Dans l\u2019\xE9tude, Malpensa sert aux transferts, r\xE9servoirs de fus\xE9e vides et r\xE9acteurs mont\xE9s pour le trajet : trop de gens vivent autour. Les vols en orbite partent d\u2019une base au bord de la mer.","El ala mide lo mismo que la de un Airbus A380. En el estudio, Malpensa sirve para los traslados, con los tanques de cohete vac\xEDos y motores a reacci\xF3n montados para el viaje: vive demasiada gente cerca. Los vuelos a la \xF3rbita salen de una base junto al mar.","Der Fl\xFCgel ist so breit wie der eines Airbus A380. In der Studie dient Malpensa nur \xDCberf\xFChrungen, mit leeren Raketentanks und angebauten Strahltriebwerken: Ringsum leben zu viele Menschen. Fl\xFCge in den Orbit starten an einer Basis am Meer."],f2:["Climb","Salita","Mont\xE9e","Ascenso","Steigflug"],f2h:["Seven engines, out to sea","Sette motori, verso il mare","Sept moteurs, vers la mer","Siete motores, hacia el mar","Sieben Triebwerke, hinaus aufs Meer"],f2p:["Seven rocket engines inside the body burn hydrogen and oxygen. The route reaches the sea as soon as it can, to stay away from people.","Sette motori a razzo dentro il corpo bruciano idrogeno e ossigeno. La rotta raggiunge il mare il prima possibile, per restare lontana dalle persone.","Sept moteurs-fus\xE9es dans le corps br\xFBlent hydrog\xE8ne et oxyg\xE8ne. La route rejoint la mer au plus vite, pour rester loin des habitants.","Siete motores cohete dentro del cuerpo queman hidr\xF3geno y ox\xEDgeno. La ruta llega al mar cuanto antes, para alejarse de la gente.","Sieben Raketentriebwerke im Rumpf verbrennen Wasserstoff und Sauerstoff. Die Route f\xFChrt so fr\xFCh wie m\xF6glich \xFCber das Meer, weg von Menschen."],f2t:["The sizing uses seven engines of the RS-25 class, the ones of the Space Shuttle. The weight of the structure decides everything: {10}% more would take away about half of the calculated cargo. That it can be kept low still has to be proven.","Il dimensionamento usa sette motori della classe RS-25, quelli dello Space Shuttle. Decide tutto il peso della struttura: il {10}% in pi\xF9 toglierebbe circa met\xE0 del carico calcolato. Che si possa tenere basso \xE8 ancora da dimostrare.","Le dimensionnement utilise sept moteurs de la classe RS-25, ceux de la navette. Tout d\xE9pend de la masse de la structure : {10} % de plus feraient perdre environ la moiti\xE9 de la charge calcul\xE9e. Il reste \xE0 prouver qu\u2019on peut la limiter.","El dimensionamiento usa siete motores de la clase RS-25, los del transbordador. Todo depende del peso de la estructura: un {10} % m\xE1s quitar\xEDa cerca de la mitad de la carga calculada. Falta demostrar que se puede mantener bajo.","Die Auslegung nutzt sieben Triebwerke der RS-25-Klasse, wie beim Space Shuttle. Entscheidend ist das Gewicht der Struktur: {10} % mehr w\xFCrden rund die H\xE4lfte der berechneten Nutzlast kosten. Dass es sich niedrig halten l\xE4sst, ist noch zu beweisen."],f3:["Separation","Separazione","S\xE9paration","Separaci\xF3n","Trennung"],f3h:["Two aircraft again","Di nuovo in due","De nouveau deux","Otra vez dos","Wieder zu zweit"],f3p:["At about {65} km and {2200} m/s the Ship rises from the back of the Boost and lights its own engines.","A circa {65} km e {2200} m/s la Ship si solleva dal dorso del Boost e accende i propri motori.","Vers {65} km et {2200} m/s, le Ship quitte le dos du Boost et allume ses propres moteurs.","A unos {65} km y {2200} m/s, la Ship se eleva del lomo del Boost y enciende sus propios motores.","In etwa {65} km H\xF6he und bei {2200} m/s l\xF6st sich das Ship vom R\xFCcken des Boost und z\xFCndet seine eigenen Triebwerke."],f4:["Boost returns","Ritorno del Boost","Retour du Boost","Regreso del Boost","R\xFCckkehr des Boost"],f4h:["The big wing goes home","L\u2019ala grande torna a casa","La grande aile rentre","El ala grande vuelve","Der gro\xDFe Fl\xFCgel kehrt heim"],f4p:["The Boost never reaches orbit. It glides and lands on a runway. Leaving the big wing behind is what makes orbit possible.","Il Boost non va mai in orbita. Plana e atterra su una pista. Lasciare indietro l\u2019ala grande \xE8 ci\xF2 che rende possibile l\u2019orbita.","Le Boost ne va jamais en orbite. Il plane et atterrit sur une piste. Laisser la grande aile derri\xE8re soi rend l\u2019orbite possible.","El Boost nunca llega a la \xF3rbita. Planea y aterriza en una pista. Dejar atr\xE1s el ala grande es lo que hace posible la \xF3rbita.","Der Boost erreicht nie den Orbit. Er gleitet und landet auf einer Bahn. Den gro\xDFen Fl\xFCgel zur\xFCckzulassen, macht den Orbit erst m\xF6glich."],f4t:["In the model, moving the big wing to the Boost cuts take-off mass from {818} to {493} t, all else being equal.","Nel modello, spostare l\u2019ala grande sul Boost fa scendere il peso al decollo da {818} a {493} t, a parit\xE0 di ipotesi.","Dans le mod\xE8le, placer la grande aile sur le Boost r\xE9duit la masse au d\xE9collage de {818} \xE0 {493} t, \xE0 hypoth\xE8ses \xE9gales.","En el modelo, pasar el ala grande al Boost reduce la masa al despegue de {818} a {493} t, con las mismas hip\xF3tesis.","Im Modell senkt der gro\xDFe Fl\xFCgel am Boost die Startmasse von {818} auf {493} t, bei gleichen Annahmen."],f5:["Orbit","Orbita","Orbite","\xD3rbita","Orbit"],f5h:["Open for work","Vano aperto, si lavora","Soute ouverte, au travail","Bodega abierta, a trabajar","Offen f\xFCr die Arbeit"],f5p:["In low orbit the bay opens and the robot arms take over. Nobody is on board: people on the ground watch, approve and step in.","In orbita bassa il vano si apre e lavorano i bracci robotici. A bordo non c\u2019\xE8 nessuno: da terra si controlla, si approva e si interviene.","En orbite basse, la soute s\u2019ouvre et les bras robotis\xE9s prennent le relais. Personne \xE0 bord : au sol, on surveille, on approuve, on intervient.","En \xF3rbita baja la bodega se abre y trabajan los brazos rob\xF3ticos. No hay nadie a bordo: desde tierra se vigila, se aprueba y se interviene.","Im niedrigen Orbit \xF6ffnet sich der Laderaum und die Roboterarme \xFCbernehmen. Niemand ist an Bord: Am Boden wird \xFCberwacht, freigegeben und eingegriffen."],f5t:["On the Space Station, logistics, maintenance and repairs take more than {80}% of the crew\u2019s time.","Sulla Stazione Spaziale logistica, manutenzione e riparazioni occupano oltre l\u2019{80}% del tempo dell\u2019equipaggio.","Sur la Station spatiale, logistique, entretien et r\xE9parations occupent plus de {80} % du temps de l\u2019\xE9quipage.","En la Estaci\xF3n Espacial, la log\xEDstica, el mantenimiento y las reparaciones ocupan m\xE1s del {80} % del tiempo de la tripulaci\xF3n.","Auf der Raumstation nehmen Logistik, Wartung und Reparaturen \xFCber {80} % der Zeit der Besatzung ein."],f6:["Redstar","Redstar","Redstar","Redstar","Redstar"],f6h:["One module per flight","Un modulo per volo","Un module par vol","Un m\xF3dulo por vuelo","Ein Modul pro Flug"],f6p:["Every flight brings a packed module. The arms fix it to the station and it inflates from {4.3} to {8.2} metres wide.","Ogni volo porta un modulo ripiegato. I bracci lo fissano alla stazione e il modulo si gonfia da {4.3} a {8.2} metri di larghezza.","Chaque vol apporte un module repli\xE9. Les bras le fixent \xE0 la station et il se gonfle de {4.3} \xE0 {8.2} m\xE8tres de large.","Cada vuelo lleva un m\xF3dulo plegado. Los brazos lo fijan a la estaci\xF3n y se infla de {4.3} a {8.2} metros de ancho.","Jeder Flug bringt ein gefaltetes Modul. Die Arme befestigen es an der Station und es w\xE4chst von {4.3} auf {8.2} Meter Breite."],f7:["Delivery","Consegna","Livraison","Entrega","Lieferung"],f7h:["Caught in mid-air","Presa al volo","Attrap\xE9e en plein vol","Atrapada en el aire","In der Luft gefangen"],f7p:["Small samples do not wait for the Ship. A robot seals them in a capsule, the capsule comes down under a parachute, and an aircraft hooks it before it touches the ground.","I campioni piccoli non aspettano la Ship. Un robot li sigilla in una capsula, la capsula scende con il paracadute e un aereo la aggancia prima che tocchi terra.","Les petits \xE9chantillons n\u2019attendent pas le Ship. Un robot les scelle dans une capsule, elle descend sous parachute et un avion l\u2019accroche avant qu\u2019elle touche le sol.","Las muestras peque\xF1as no esperan a la Ship. Un robot las sella en una c\xE1psula, la c\xE1psula baja en paraca\xEDdas y un avi\xF3n la engancha antes de que toque el suelo.","Kleine Proben warten nicht auf das Ship. Ein Roboter versiegelt sie in einer Kapsel, sie sinkt am Fallschirm, und ein Flugzeug f\xE4ngt sie, bevor sie den Boden ber\xFChrt."],f7t:["It has been done: in 1960 an aircraft caught the Discoverer 14 capsule at about {2400} m.","\xC8 gi\xE0 stato fatto: nel 1960 un aereo agganci\xF2 la capsula di Discoverer 14 a circa {2400} m.","Cela a d\xE9j\xE0 \xE9t\xE9 fait : en 1960, un avion a attrap\xE9 la capsule de Discoverer 14 \xE0 environ {2400} m.","Ya se hizo: en 1960 un avi\xF3n enganch\xF3 la c\xE1psula de Discoverer 14 a unos {2400} m.","Das gab es schon: 1960 fing ein Flugzeug die Kapsel von Discoverer 14 in etwa {2400} m H\xF6he."],f8:["Landing","Atterraggio","Atterrissage","Aterrizaje","Landung"],f8h:["Home on wheels","A casa sulle ruote","Retour sur roues","A casa sobre ruedas","Auf R\xE4dern nach Hause"],f8p:["When the work is done, or the cargo is large, the Ship glides to a runway and touches down at about {72} m/s. Then it is prepared for the next flight.","Quando il lavoro \xE8 finito, o il carico \xE8 grande, la Ship plana verso una pista e tocca a circa {72} m/s. Poi si prepara al volo successivo.","Une fois le travail fini, ou si la cargaison est grande, le Ship plane vers une piste et se pose \xE0 environ {72} m/s. Puis on le pr\xE9pare pour le vol suivant.","Cuando el trabajo termina, o la carga es grande, la Ship planea hasta una pista y toca a unos {72} m/s. Despu\xE9s se prepara para el siguiente vuelo.","Wenn die Arbeit getan oder die Fracht gro\xDF ist, gleitet das Ship zu einer Landebahn und setzt mit etwa {72} m/s auf. Dann wird es f\xFCr den n\xE4chsten Flug vorbereitet."],stack:["Fulvus","Fulvus","Fulvus","Fulvus","Fulvus"],stackp:["Boost and Ship together, ready for the runway. The Ship sits on the back of the Boost.","Boost e Ship insieme, pronti per la pista. La Ship sta sul dorso del Boost.","Boost et Ship ensemble, pr\xEAts pour la piste. Le Ship repose sur le dos du Boost.","Boost y Ship juntos, listos para la pista. La Ship va sobre el lomo del Boost.","Boost und Ship zusammen, bereit f\xFCr die Startbahn. Das Ship sitzt auf dem R\xFCcken des Boost."],snowp:["The first one to fly. A small drone that takes off on four electric fans inside its body, fires a rocket in flight, lands, and repeats it on the same day.","Il primo a volare. Un piccolo drone che decolla con quattro ventole elettriche dentro il corpo, accende un razzo in volo, atterra e lo rif\xE0 nello stesso giorno.","Le premier \xE0 voler. Un petit drone qui d\xE9colle avec quatre turbines \xE9lectriques dans son corps, allume une fus\xE9e en vol, atterrit et recommence le m\xEAme jour.","El primero en volar. Un peque\xF1o dron que despega con cuatro turbinas el\xE9ctricas dentro del cuerpo, enciende un cohete en vuelo, aterriza y lo repite el mismo d\xEDa.","Das erste, das fliegt. Eine kleine Drohne, die mit vier Elektrogebl\xE4sen im Rumpf startet, im Flug eine Rakete z\xFCndet, landet und das am selben Tag wiederholt."],snowt:["Still open: the wing tips stall before the rest. The brakes are chosen but not built. The legs are there to test unfolding and a {30} cm drop, not to land vertically.","Da risolvere: le punte dell\u2019ala stallano prima del resto. I freni sono scelti ma non costruiti. Le zampe servono a provare l\u2019apertura e una caduta da {30} cm, non ad atterrare in verticale.","\xC0 r\xE9soudre : les bouts d\u2019aile d\xE9crochent avant le reste. Les freins sont choisis, mais pas construits. Les pieds servent \xE0 tester le d\xE9ploiement et une chute de {30} cm, pas \xE0 atterrir \xE0 la verticale.","Por resolver: las puntas del ala entran en p\xE9rdida antes que el resto. Los frenos est\xE1n elegidos, pero no construidos. Las patas sirven para probar el despliegue y una ca\xEDda de {30} cm, no para aterrizar en vertical.","Noch offen: Die Fl\xFCgelspitzen rei\xDFen zuerst ab. Die Bremsen sind gew\xE4hlt, aber nicht gebaut. Die Beine dienen dem Test von Ausklappen und einem Fall aus {30} cm, nicht der senkrechten Landung."],boostp:["The first stage. Its big wing lifts everything off the runway, seven rocket engines take the Ship to {2200} m/s, then it glides to a runway. Its balance when empty is not solved yet.","Il primo stadio. La sua ala grande solleva tutto dalla pista, sette motori a razzo portano la Ship a {2200} m/s, poi plana verso una pista. L\u2019equilibrio da vuoto non \xE8 ancora risolto.","Le premier \xE9tage. Sa grande aile soul\xE8ve l\u2019ensemble, sept moteurs-fus\xE9es am\xE8nent le Ship \xE0 {2200} m/s, puis il plane vers une piste. Son \xE9quilibre \xE0 vide n\u2019est pas encore r\xE9solu.","La primera etapa. Su ala grande levanta todo de la pista, siete motores cohete llevan la Ship a {2200} m/s y luego planea hasta una pista. Su equilibrio en vac\xEDo a\xFAn no est\xE1 resuelto.","Die erste Stufe. Ihr gro\xDFer Fl\xFCgel hebt alles von der Bahn, sieben Raketentriebwerke bringen das Ship auf {2200} m/s, dann gleitet sie zu einer Landebahn. Ihr Gleichgewicht im leeren Zustand ist noch nicht gel\xF6st."],shipp:["The stage that reaches orbit, with two engines and a bay that opens. It is wide and low: {7} m high and {40} m across.","Lo stadio che arriva in orbita, con due motori e un vano che si apre. \xC8 largo e basso: {7} m di altezza e {40} m di apertura.","L\u2019\xE9tage qui atteint l\u2019orbite, avec deux moteurs et une soute qui s\u2019ouvre. Il est large et bas : {7} m de haut et {40} m d\u2019envergure.","La etapa que llega a la \xF3rbita, con dos motores y una bodega que se abre. Es ancha y baja: {7} m de alto y {40} m de envergadura.","Die Stufe, die den Orbit erreicht, mit zwei Triebwerken und einem Laderaum, der sich \xF6ffnet. Sie ist breit und flach: {7} m hoch, {40} m Spannweite."],shipt:["The design payload is {6} t, margins included. The goal of {15} t needs a light structure and a light heat shield, and that is not proven. If one engine stops soon after separation, a loaded Ship may not reach orbit.","Il carico di progetto \xE8 {6} t, margini compresi. L\u2019obiettivo di {15} t chiede una struttura e uno scudo termico leggeri, e questo non \xE8 dimostrato. Se un motore si ferma poco dopo la separazione, la Ship carica potrebbe non arrivare in orbita.","La charge utile de conception est de {6} t, marges comprises. L\u2019objectif de {15} t demande une structure et un bouclier l\xE9gers, ce qui n\u2019est pas prouv\xE9. Si un moteur s\u2019arr\xEAte peu apr\xE8s la s\xE9paration, le Ship charg\xE9 pourrait ne pas atteindre l\u2019orbite.","La carga de dise\xF1o es de {6} t, m\xE1rgenes incluidos. El objetivo de {15} t exige una estructura y un escudo t\xE9rmico ligeros, y eso no est\xE1 demostrado. Si un motor se para poco despu\xE9s de la separaci\xF3n, la Ship cargada podr\xEDa no llegar a la \xF3rbita.","Die Auslegungsnutzlast betr\xE4gt {6} t, Reserven eingerechnet. Das Ziel von {15} t verlangt eine leichte Struktur und einen leichten Hitzeschild, und das ist nicht bewiesen. F\xE4llt kurz nach der Trennung ein Triebwerk aus, erreicht das beladene Ship den Orbit wom\xF6glich nicht."],mih:["Five jobs, one at a time","Cinque lavori, uno per volta","Cinq t\xE2ches, une \xE0 la fois","Cinco trabajos, uno a la vez","F\xFCnf Aufgaben, eine nach der anderen"],m1:["Return","Ritorno","Retour","Retorno","R\xFCckkehr"],m1h:["Bring things home","Riportare le cose a terra","Ramener des choses","Traer cosas a casa","Dinge nach Hause bringen"],m1p:["Medicines, crystals and materials made in orbit need a way back. Large cargo lands on a runway inside the Ship. Small samples come down in a capsule.","Farmaci, cristalli e materiali fatti in orbita devono poter tornare. I carichi grandi atterrano in pista dentro la Ship. I campioni piccoli scendono in capsula.","M\xE9dicaments, cristaux et mat\xE9riaux produits en orbite doivent revenir. Les grandes cargaisons atterrissent dans le Ship. Les petits \xE9chantillons descendent en capsule.","Los medicamentos, cristales y materiales hechos en \xF3rbita necesitan volver. La carga grande aterriza dentro de la Ship. Las muestras peque\xF1as bajan en c\xE1psula.","Medikamente, Kristalle und Materialien aus dem Orbit brauchen einen R\xFCckweg. Gro\xDFe Fracht landet im Ship auf der Bahn. Kleine Proben kommen in einer Kapsel."],m1t:["A capsule brings back one load. It does not open a bay, work outside or take off again from a runway.","Una capsula riporta un carico. Non apre un vano, non lavora all\u2019esterno e non riparte da una pista.","Une capsule ram\xE8ne une charge. Elle n\u2019ouvre pas de soute, ne travaille pas dehors et ne repart pas d\u2019une piste.","Una c\xE1psula trae una carga. No abre una bodega, no trabaja en el exterior y no vuelve a despegar de una pista.","Eine Kapsel bringt eine Ladung zur\xFCck. Sie \xF6ffnet keinen Laderaum, arbeitet nicht drau\xDFen und startet nicht erneut von einer Bahn."],m2:["Laboratory","Laboratorio","Laboratoire","Laboratorio","Labor"],m2h:["A lab with no crew","Un laboratorio senza equipaggio","Un labo sans \xE9quipage","Un laboratorio sin tripulaci\xF3n","Ein Labor ohne Besatzung"],m2p:["Long periods of weightlessness, with robots that prepare the samples, run the experiments and clean up.","Lunghi periodi in assenza di peso, con robot che preparano i campioni, fanno gli esperimenti e puliscono.","De longues p\xE9riodes d\u2019impesanteur, avec des robots qui pr\xE9parent les \xE9chantillons, m\xE8nent les exp\xE9riences et nettoient.","Largos periodos de ingravidez, con robots que preparan las muestras, hacen los experimentos y limpian.","Lange Phasen der Schwerelosigkeit, mit Robotern, die Proben vorbereiten, Versuche durchf\xFChren und aufr\xE4umen."],m3:["Redstar","Redstar","Redstar","Redstar","Redstar"],m3h:["Build a station","Costruire una stazione","Construire une station","Construir una estaci\xF3n","Eine Station bauen"],m3p:["With the goal of {15} t per flight, about {19} flights assemble Redstar, a station of inflatable modules. Later it can store propellant for the Moon and Mars.","Con l\u2019obiettivo di {15} t a volo, circa {19} voli assemblano Redstar, una stazione di moduli gonfiabili. In seguito pu\xF2 fare da deposito di propellente per Luna e Marte.","Avec l\u2019objectif de {15} t par vol, environ {19} vols assemblent Redstar, une station de modules gonflables. Plus tard, elle peut stocker des ergols pour la Lune et Mars.","Con el objetivo de {15} t por vuelo, unos {19} vuelos montan Redstar, una estaci\xF3n de m\xF3dulos inflables. M\xE1s tarde puede guardar propelente para la Luna y Marte.","Mit dem Ziel von {15} t pro Flug bauen etwa {19} Fl\xFCge Redstar auf, eine Station aus aufblasbaren Modulen. Sp\xE4ter kann sie Treibstoff f\xFCr Mond und Mars lagern."],m4:["Repair","Riparazione","R\xE9paration","Reparaci\xF3n","Reparatur"],m4h:["Fix or fetch satellites","Riparare o recuperare satelliti","R\xE9parer ou r\xE9cup\xE9rer","Reparar o recuperar sat\xE9lites","Satelliten reparieren oder holen"],m4p:["The arms take hold of a satellite, repair it in the open bay, or stow it for the journey home.","I bracci afferrano un satellite, lo riparano nel vano aperto oppure lo sistemano per riportarlo a terra.","Les bras saisissent un satellite, le r\xE9parent dans la soute ouverte ou le rangent pour le retour.","Los brazos sujetan un sat\xE9lite, lo reparan en la bodega abierta o lo guardan para volver.","Die Arme greifen einen Satelliten, reparieren ihn im offenen Laderaum oder verstauen ihn f\xFCr den Heimweg."],m5:["Observe","Osservare","Observer","Observar","Beobachten"],m5h:["Look out, stay out","Guardare fuori, stare fuori","Regarder et exposer","Mirar y exponer","Hinausschauen, drau\xDFen bleiben"],m5p:["With the bay open, telescopes and sensors look out while materials sit in the vacuum. Everything comes back with the Ship.","Con il vano aperto, telescopi e sensori guardano fuori e i materiali restano nel vuoto. Tutto torna a terra con la Ship.","Soute ouverte, t\xE9lescopes et capteurs observent pendant que des mat\xE9riaux restent dans le vide. Tout revient avec le Ship.","Con la bodega abierta, telescopios y sensores observan mientras los materiales est\xE1n en el vac\xEDo. Todo vuelve con la Ship.","Bei offenem Laderaum schauen Teleskope und Sensoren hinaus, w\xE4hrend Materialien im Vakuum liegen. Alles kehrt mit dem Ship zur\xFCck."],moon:["Moon","Luna","Lune","Luna","Mond"],mars:["Mars","Marte","Mars","Marte","Mars"],moonh:["Up from the Moon, alone","Dalla Luna, da sola","Depuis la Lune, seul","Desde la Luna, sola","Vom Mond, aus eigener Kraft"],moonp:["With {15} t of cargo and about {17}% of its propellant, the Ship can climb from the Moon to low orbit. Getting there is harder: it needs legs, engines that point down and refuelling on the way.","Con {15} t di carico e circa il {17}% del propellente, la Ship pu\xF2 risalire dalla Luna all\u2019orbita bassa. Arrivarci \xE8 pi\xF9 difficile: servono zampe, motori verso il basso e rifornimenti lungo la strada.","Avec {15} t de charge et environ {17} % de ses ergols, le Ship peut remonter de la Lune en orbite basse. Y arriver est plus difficile : il faut des pieds, des moteurs vers le bas et des ravitaillements en route.","Con {15} t de carga y cerca del {17} % del propelente, la Ship puede subir de la Luna a una \xF3rbita baja. Llegar es m\xE1s dif\xEDcil: hacen falta patas, motores hacia abajo y repostar por el camino.","Mit {15} t Fracht und etwa {17} % seines Treibstoffs kann das Ship vom Mond in einen niedrigen Orbit steigen. Hinzukommen ist schwerer: Es braucht Beine, nach unten gerichtete Triebwerke und Betankung unterwegs."],marsh:["Up from Mars, if fuel is there","Da Marte, se c\u2019\xE8 carburante","Depuis Mars, avec du carburant sur place","Desde Marte, si hay combustible","Vom Mars, wenn es dort Treibstoff gibt"],marsp:["The same Ship can climb from Mars to low orbit with {15} t of cargo and about {45}% of its propellant. The wing hardly helps: the air is so thin that it stalls below {300} m/s. The propellant must be made there.","La stessa Ship pu\xF2 risalire da Marte all\u2019orbita bassa con {15} t di carico e circa il {45}% del propellente. L\u2019ala serve a poco: l\u2019aria \xE8 cos\xEC rada che sotto i {300} m/s stalla. Il propellente va prodotto sul posto.","Le m\xEAme Ship peut remonter de Mars en orbite basse avec {15} t de charge et environ {45} % de ses ergols. L\u2019aile aide peu : l\u2019air est si t\xE9nu qu\u2019elle d\xE9croche sous {300} m/s. Les ergols doivent \xEAtre produits sur place.","La misma Ship puede subir de Marte a una \xF3rbita baja con {15} t de carga y cerca del {45} % del propelente. El ala ayuda poco: el aire es tan tenue que entra en p\xE9rdida por debajo de {300} m/s. El propelente debe producirse all\xED.","Dasselbe Ship kann vom Mars mit {15} t Fracht und etwa {45} % seines Treibstoffs in einen niedrigen Orbit steigen. Der Fl\xFCgel hilft kaum: In der d\xFCnnen Luft rei\xDFt die Str\xF6mung unter {300} m/s ab. Der Treibstoff muss dort hergestellt werden."],beyondt:["A long-term goal. Filling the tanks in Earth orbit would take about {17} flights of {15} t, the goal.","\xC8 un obiettivo a lungo termine. Riempire i serbatoi in orbita terrestre richiederebbe circa {17} voli da {15} t, il carico obiettivo.","Un objectif \xE0 long terme. Remplir les r\xE9servoirs en orbite terrestre demanderait environ {17} vols de {15} t, la charge vis\xE9e.","Un objetivo a largo plazo. Llenar los dep\xF3sitos en \xF3rbita terrestre exigir\xEDa unos {17} vuelos de {15} t, la carga objetivo.","Ein langfristiges Ziel. Die Tanks im Erdorbit zu f\xFCllen, w\xFCrde etwa {17} Fl\xFCge mit je {15} t, der Zielnutzlast, erfordern."],d1:["Two stages","Due stadi","Deux \xE9tages","Dos etapas","Zwei Stufen"],d1h:["Why not just one?","Perch\xE9 non uno solo?","Pourquoi pas un seul ?","\xBFPor qu\xE9 no una sola?","Warum nicht nur eine?"],d1p:["One vehicle alone never delivers useful cargo, whatever the mix of rockets, propellers and air-breathing engines. With two, the balance turns positive.","Un velivolo solo non porta mai un carico utile, con nessuna combinazione di razzi, eliche e motori ad aria. Con due, il conto diventa positivo.","Un seul v\xE9hicule ne livre jamais de charge utile, quel que soit le m\xE9lange de fus\xE9es, d\u2019h\xE9lices et de moteurs a\xE9robies. \xC0 deux, le bilan devient positif.","Un solo veh\xEDculo nunca lleva carga \xFAtil, con ninguna mezcla de cohetes, h\xE9lices y motores que respiran aire. Con dos, la cuenta sale positiva.","Ein Fahrzeug allein bringt nie Nutzlast in den Orbit, egal mit welcher Mischung aus Raketen, Propellern und luftatmenden Triebwerken. Mit zweien wird die Bilanz positiv."],d1c:["Payload in orbit, tonnes. Same {60} m shape and light structure for all. Below zero, the vehicle weighs more than what reaches orbit.","Carico in orbita, tonnellate. Stessa forma da {60} m e struttura leggera per tutti. Sotto zero, il velivolo pesa pi\xF9 di ci\xF2 che arriva in orbita.","Charge en orbite, tonnes. M\xEAme forme de {60} m et structure l\xE9g\xE8re pour tous. Sous z\xE9ro, le v\xE9hicule p\xE8se plus que ce qui atteint l\u2019orbite.","Carga en \xF3rbita, toneladas. Misma forma de {60} m y estructura ligera para todos. Por debajo de cero, el veh\xEDculo pesa m\xE1s que lo que llega a la \xF3rbita.","Nutzlast im Orbit, Tonnen. Gleiche {60}-m-Form und leichte Struktur f\xFCr alle. Unter null wiegt das Fahrzeug mehr, als den Orbit erreicht."],d1n:["With {25} kg/m\xB2 of structure instead of {18}, the last two cases drop to {-1} and {32} t. A later sizing used {31} to {40} kg/m\xB2 and a new, separate Ship.","Con {25} kg/m\xB2 di struttura invece di {18}, gli ultimi due casi scendono a {-1} e {32} t. Un dimensionamento successivo usava da {31} a {40} kg/m\xB2 e una Ship nuova e separata.","Avec {25} kg/m\xB2 de structure au lieu de {18}, les deux derniers cas tombent \xE0 {-1} et {32} t. Un dimensionnement ult\xE9rieur utilisait {31} \xE0 {40} kg/m\xB2 et un Ship nouveau, s\xE9par\xE9.","Con {25} kg/m\xB2 de estructura en vez de {18}, los dos \xFAltimos casos bajan a {-1} y {32} t. Un dimensionado posterior usaba de {31} a {40} kg/m\xB2 y una Ship nueva y separada.","Mit {25} kg/m\xB2 Struktur statt {18} fallen die letzten beiden F\xE4lle auf {-1} und {32} t. Eine sp\xE4tere Auslegung nutzte {31} bis {40} kg/m\xB2 und ein neues, eigenes Ship."],c1:["Rocket only","Solo razzo","Fus\xE9e seule","Solo cohete","Nur Rakete"],c2:["Rocket + propellers","Razzo + eliche","Fus\xE9e + h\xE9lices","Cohete + h\xE9lices","Rakete + Propeller"],c3:["Rocket + electric sled","Razzo + carrello elettrico","Fus\xE9e + chariot \xE9lectrique","Cohete + carro el\xE9ctrico","Rakete + Elektroschlitten"],c4:["Rocket + ATREX on board","Razzo + ATREX a bordo","Fus\xE9e + ATREX \xE0 bord","Cohete + ATREX a bordo","Rakete + ATREX an Bord"],c5:["Two stages, ATREX first","Due stadi, prima ATREX","Deux \xE9tages, ATREX d\u2019abord","Dos etapas, primero ATREX","Zwei Stufen, erst ATREX"],c6:["Two stages, rocket first","Due stadi, prima il razzo","Deux \xE9tages, fus\xE9e d\u2019abord","Dos etapas, primero cohete","Zwei Stufen, erst Rakete"],d2:["Runway","Pista","Piste","Pista","Bahn"],d2h:["Why {79.8} metres?","Perch\xE9 {79.8} metri?","Pourquoi {79.8} m\xE8tres ?","\xBFPor qu\xE9 {79.8} metros?","Warum {79.8} Meter?"],d2p:["At {60} metres none of the cases studied works: the tanks do not fit, or the take-off is too fast for the tyres. A wing as wide as an A380 solves both, if the structure is light enough.","A {60} metri nessuno dei casi studiati funziona: i serbatoi non entrano o il decollo \xE8 troppo veloce per le gomme. Un\u2019ala larga come un A380 risolve entrambi, se la struttura \xE8 abbastanza leggera.","\xC0 {60} m\xE8tres, aucun des cas \xE9tudi\xE9s ne fonctionne : les r\xE9servoirs n\u2019entrent pas ou le d\xE9collage est trop rapide pour les pneus. Une aile aussi large qu\u2019un A380 r\xE9sout les deux, si la structure est assez l\xE9g\xE8re.","Con {60} metros no funciona ninguno de los casos estudiados: los dep\xF3sitos no caben o el despegue es demasiado r\xE1pido para los neum\xE1ticos. Un ala tan ancha como un A380 resuelve ambos, si la estructura es bastante ligera.","Mit {60} Metern funktioniert keiner der untersuchten F\xE4lle: Die Tanks passen nicht hinein oder der Start ist zu schnell f\xFCr die Reifen. Ein Fl\xFCgel so breit wie beim A380 l\xF6st beides, wenn die Struktur leicht genug ist."],d2c:["Take-off speed, m/s. The line marks {115}, the limit used for the tyres.","Velocit\xE0 di stacco, m/s. La linea indica {115}, il limite usato per le gomme.","Vitesse de d\xE9collage, m/s. La ligne marque {115}, la limite retenue pour les pneus.","Velocidad de despegue, m/s. La l\xEDnea marca {115}, el l\xEDmite usado para los neum\xE1ticos.","Abhebegeschwindigkeit, m/s. Die Linie markiert {115}, den angesetzten Reifengrenzwert."],d2n:["The choice is hydrogen. With margins included, take-off is at {115} m/s, right at the limit, and the tanks fill {95}% of the space available. The weight of their insulation is only estimated. No airport has agreed to these figures: weight on the pavement is an open question.","La scelta \xE8 l\u2019idrogeno. Con i margini si stacca a {115} m/s, proprio al limite, e i serbatoi riempiono il {95}% dello spazio disponibile. Il peso del loro isolamento \xE8 solo stimato. Nessun aeroporto ha approvato questi numeri: il peso sulla pavimentazione \xE8 un punto aperto.","Le choix est l\u2019hydrog\xE8ne. Marges comprises, le d\xE9collage se fait \xE0 {115} m/s, juste \xE0 la limite, et les r\xE9servoirs occupent {95} % de l\u2019espace disponible. La masse de leur isolation est seulement estim\xE9e. Aucun a\xE9roport n\u2019a valid\xE9 ces chiffres : la charge sur la chauss\xE9e reste ouverte.","La elecci\xF3n es el hidr\xF3geno. Con los m\xE1rgenes se despega a {115} m/s, justo en el l\xEDmite, y los dep\xF3sitos llenan el {95} % del espacio disponible. El peso de su aislamiento es solo una estimaci\xF3n. Ning\xFAn aeropuerto ha aprobado estas cifras: el peso sobre el pavimento sigue abierto.","Gew\xE4hlt wurde Wasserstoff. Mit Reserven wird bei {115} m/s abgehoben, genau an der Grenze, und die Tanks f\xFCllen {95} % des verf\xFCgbaren Raums. Das Gewicht ihrer Isolierung ist nur gesch\xE4tzt. Kein Flughafen hat diese Zahlen best\xE4tigt: Die Last auf dem Belag ist offen."],r1:["Methane, {60} m","Metano, {60} m","M\xE9thane, {60} m","Metano, {60} m","Methan, {60} m"],r2:["Methane, {79.8} m","Metano, {79.8} m","M\xE9thane, {79.8} m","Metano, {79.8} m","Methan, {79.8} m"],r3:["Hydrogen, {79.8} m: chosen","Idrogeno, {79.8} m: scelto","Hydrog\xE8ne, {79.8} m : choisi","Hidr\xF3geno, {79.8} m: elegido","Wasserstoff, {79.8} m: gew\xE4hlt"],r4:["ATREX at half weight, {79.8} m","ATREX a met\xE0 peso, {79.8} m","ATREX \xE0 moiti\xE9 poids, {79.8} m","ATREX a mitad de peso, {79.8} m","ATREX mit halbem Gewicht, {79.8} m"],d3:["Tanks","Serbatoi","R\xE9servoirs","Dep\xF3sitos","Tanks"],d3h:["Tanks like bubbles","Serbatoi a bolle","Des r\xE9servoirs en bulles","Dep\xF3sitos en burbujas","Tanks wie Blasen"],d3p:["A tank under pressure wants to be round, but a wing is flat. Rows of joined cylinders hold the pressure and leave less empty space.","Un serbatoio in pressione vuole essere tondo, ma un\u2019ala \xE8 piatta. File di cilindri uniti reggono la pressione e lasciano meno spazio vuoto.","Un r\xE9servoir sous pression veut \xEAtre rond, mais une aile est plate. Des cylindres accol\xE9s tiennent la pression et laissent moins de vide.","Un dep\xF3sito a presi\xF3n quiere ser redondo, pero un ala es plana. Filas de cilindros unidos aguantan la presi\xF3n y dejan menos hueco.","Ein Drucktank will rund sein, ein Fl\xFCgel ist flach. Reihen verbundener Zylinder halten den Druck und lassen weniger Leerraum."],d3t:["In an earlier rocket case, filling {50}% of the Ship with tanks instead of {75}% raised take-off mass from {1089} to {1381} t.","In un caso a razzo precedente, riempire di serbatoi il {50}% della Ship invece del {75}% faceva salire il peso al decollo da {1089} a {1381} t.","Dans un cas pr\xE9c\xE9dent, remplir de r\xE9servoirs {50} % du Ship au lieu de {75} % faisait passer la masse au d\xE9collage de {1089} \xE0 {1381} t.","En un caso anterior, llenar de dep\xF3sitos el {50} % de la Ship en vez del {75} % sub\xEDa la masa al despegue de {1089} a {1381} t.","In einem fr\xFCheren Fall lie\xDF eine Tankf\xFCllung von {50} % des Ship statt {75} % die Startmasse von {1089} auf {1381} t steigen."],d4:["Engines","Motori","Moteurs","Motores","Triebwerke"],d4h:["Nothing hangs outside","Niente appeso fuori","Rien ne d\xE9passe","Nada cuelga fuera","Nichts h\xE4ngt au\xDFen"],d4p:["Pods under the wing would spoil the smooth shape, so the engines go inside. Hydrogen rockets fit. The air-breathing ATREX engines do not: {162} would be needed, and only {47} fit side by side.","Le gondole sotto l\u2019ala rovinerebbero la forma pulita, quindi i motori stanno dentro. I razzi a idrogeno entrano. I motori ad aria ATREX no: ne servirebbero {162} e, affiancati, ne entrano solo {47}.","Des nacelles sous l\u2019aile g\xE2cheraient la forme lisse, donc les moteurs sont \xE0 l\u2019int\xE9rieur. Les fus\xE9es \xE0 hydrog\xE8ne tiennent. Les moteurs ATREX, qui utilisent l\u2019air, non : il en faudrait {162} et seuls {47} tiennent c\xF4te \xE0 c\xF4te.","Unas g\xF3ndolas bajo el ala estropear\xEDan la forma limpia, as\xED que los motores van dentro. Los cohetes de hidr\xF3geno caben. Los motores ATREX, que usan aire, no: har\xEDan falta {162} y solo caben {47} uno al lado del otro.","Gondeln unter dem Fl\xFCgel w\xFCrden die glatte Form st\xF6ren, also sitzen die Triebwerke innen. Wasserstoffraketen passen hinein. Die luftatmenden ATREX-Triebwerke nicht: {162} w\xE4ren n\xF6tig, nur {47} passen nebeneinander."],d4t:["Both stages use engines of the RS-25 class, seven on the Boost and two on the Ship, in a tail that ends flat to let the jet out. An aerospike was studied and dropped: the one designed for the X-33\u2019s successor is {6.4} m tall, and the body of the Boost is {4.7} m.","Entrambi gli stadi usano motori della classe RS-25, sette sul Boost e due sulla Ship, in una coda che finisce piatta per lasciar uscire il getto. L\u2019aerospike \xE8 stato studiato e scartato: quello progettato per il successore dell\u2019X-33 \xE8 alto {6.4} m, e il corpo del Boost {4.7}.","Les deux \xE9tages utilisent des moteurs de la classe RS-25, sept sur le Boost et deux sur le Ship, dans un arri\xE8re plat qui laisse sortir le jet. L\u2019aerospike a \xE9t\xE9 \xE9tudi\xE9 puis \xE9cart\xE9 : celui du successeur du X-33 mesure {6.4} m de haut, le corps du Boost {4.7} m.","Ambas etapas usan motores de la clase RS-25, siete en el Boost y dos en la Ship, en una cola que acaba plana para dejar salir el chorro. El aerospike se estudi\xF3 y se descart\xF3: el del sucesor del X-33 mide {6.4} m de alto y el cuerpo del Boost {4.7} m.","Beide Stufen nutzen Triebwerke der RS-25-Klasse, sieben im Boost und zwei im Ship, in einem flachen Heck, das den Strahl frei austreten l\xE4sst. Ein Aerospike wurde untersucht und verworfen: Der f\xFCr den Nachfolger der X-33 ist {6.4} m hoch, der Rumpf des Boost {4.7} m."],d5:["Existing rockets","Razzi esistenti","Fus\xE9es existantes","Cohetes existentes","Vorhandene Raketen"],d5h:["Before the Boost exists","Prima che esista il Boost","Avant le Boost","Antes de que exista el Boost","Bevor es den Boost gibt"],d5p:["A smaller Ship could ride to orbit on a launcher that already exists, to prove the work in orbit and the landing.","Una Ship pi\xF9 piccola potrebbe andare in orbita su un lanciatore gi\xE0 esistente, per provare il lavoro in orbita e l\u2019atterraggio.","Un Ship plus petit pourrait partir sur un lanceur existant, pour valider le travail en orbite et l\u2019atterrissage.","Una Ship m\xE1s peque\xF1a podr\xEDa viajar en un lanzador que ya existe, para probar el trabajo en \xF3rbita y el aterrizaje.","Ein kleineres Ship k\xF6nnte auf einer vorhandenen Rakete starten, um die Arbeit im Orbit und die Landung zu erproben."],d5c:["Estimated cargo of a Ship carried by each launcher, tonnes.","Carico stimato della Ship portata da ogni lanciatore, tonnellate.","Charge estim\xE9e du Ship selon le lanceur, tonnes.","Carga estimada de la Ship con cada lanzador, toneladas.","Gesch\xE4tzte Fracht des Ship je Tr\xE4gerrakete, Tonnen."],d5n:["Hermes is the warning: {21} t for {3} t of cargo, cancelled in 1992.","Hermes \xE8 l\u2019avvertimento: {21} t per {3} t di carico, cancellato nel 1992.","Herm\xE8s sert d\u2019avertissement : {21} t pour {3} t de charge, annul\xE9 en 1992.","Hermes es la advertencia: {21} t para {3} t de carga, cancelado en 1992.","Hermes ist die Warnung: {21} t f\xFCr {3} t Fracht, 1992 eingestellt."],rh:["First, a small one","Prima, uno piccolo","D\u2019abord, un petit","Primero, uno peque\xF1o","Zuerst ein kleines"],rp:["Snowfinch sells nothing. It repeats the whole sequence in miniature: take off, fire, climb, land, fly again.","Snowfinch non vende niente. Ripete in piccolo tutta la sequenza: decolla, accende, sale, atterra, riparte.","Snowfinch ne vend rien. Il r\xE9p\xE8te toute la s\xE9quence en miniature : d\xE9coller, allumer, monter, atterrir, repartir.","Snowfinch no vende nada. Repite toda la secuencia en miniatura: despegar, encender, subir, aterrizar, volver a volar.","Snowfinch verkauft nichts. Es wiederholt den ganzen Ablauf im Kleinen: starten, z\xFCnden, steigen, landen, wieder fliegen."],s1:["June 2027","Giugno 2027","Juin 2027","Junio de 2027","Juni 2027"],s1p:["A 1:4 model completes {10} flights under control.","Un modello 1:4 completa {10} voli senza perdere il controllo.","Un mod\xE8le 1:4 r\xE9ussit {10} vols sous contr\xF4le.","Un modelo 1:4 completa {10} vuelos bajo control.","Ein 1:4-Modell absolviert {10} kontrollierte Fl\xFCge."],s2:["March 2028","Marzo 2028","Mars 2028","Marzo de 2028","M\xE4rz 2028"],s2p:["{10} repeatable firings in a laboratory, {20} electric flights.","{10} accensioni ripetibili in laboratorio, {20} voli elettrici.","{10} mises \xE0 feu r\xE9p\xE9tables en laboratoire, {20} vols \xE9lectriques.","{10} encendidos repetibles en laboratorio, {20} vuelos el\xE9ctricos.","{10} wiederholbare Z\xFCndungen im Labor, {20} elektrische Fl\xFCge."],s3:["July 2028","Luglio 2028","Juillet 2028","Julio de 2028","Juli 2028"],s3p:["{3} firings with the engine on the aircraft, still on the ground, with the permits in hand.","{3} accensioni con il motore montato, ancora a terra e con le autorizzazioni in mano.","{3} mises \xE0 feu moteur mont\xE9, encore au sol, autorisations en main.","{3} encendidos con el motor montado, a\xFAn en tierra y con los permisos en la mano.","{3} Z\xFCndungen mit eingebautem Motor, noch am Boden, mit den Genehmigungen in der Hand."],s4:["December 2028","Dicembre 2028","D\xE9cembre 2028","Diciembre de 2028","Dezember 2028"],s4p:["The rocket fires in flight. Second flight on the same day.","Il razzo si accende in volo. Secondo volo nello stesso giorno.","La fus\xE9e s\u2019allume en vol. Second vol le m\xEAme jour.","El cohete se enciende en vuelo. Segundo vuelo el mismo d\xEDa.","Die Rakete z\xFCndet im Flug. Zweiter Flug am selben Tag."],s5:["Next","Poi","Ensuite","Despu\xE9s","Danach"],s5p:["A vehicle of about {250} kg, up to {100} km: opening bay, robot, re-entry.","Un velivolo di circa {250} kg, fino a {100} km: vano che si apre, robot, rientro.","Un v\xE9hicule d\u2019environ {250} kg, jusqu\u2019\xE0 {100} km : soute, robot, rentr\xE9e.","Un veh\xEDculo de unos {250} kg, hasta {100} km: bodega, robot, reentrada.","Ein Fahrzeug von etwa {250} kg, bis {100} km: Laderaum, Roboter, Wiedereintritt."],s6:["Vision","Visione","Vision","Visi\xF3n","Vision"],s6p:["Fulvus Boost and Fulvus Ship.","Fulvus Boost e Fulvus Ship.","Fulvus Boost et Fulvus Ship.","Fulvus Boost y Fulvus Ship.","Fulvus Boost und Fulvus Ship."],rt:["These are goals. If a step fails, the rocket stops and the electric aircraft goes on.","Sono obiettivi. Se una tappa fallisce, il razzo si ferma e l\u2019aereo elettrico continua.","Ce sont des objectifs. Si une \xE9tape \xE9choue, la fus\xE9e s\u2019arr\xEAte et l\u2019avion \xE9lectrique continue.","Son objetivos. Si una etapa falla, el cohete se detiene y el avi\xF3n el\xE9ctrico sigue.","Das sind Ziele. Scheitert ein Schritt, ruht die Rakete und das Elektroflugzeug macht weiter."],span:["Span","Apertura","Envergure","Envergadura","Spannweite"],length:["Length","Lunghezza","Longueur","Longitud","L\xE4nge"],mass:["Take-off mass","Peso al decollo","Masse au d\xE9collage","Masa al despegue","Startmasse"],engines:["Engines","Motori","Moteurs","Motores","Triebwerke"],wheels:["Wheels","Ruote","Roues","Ruedas","R\xE4der"],payload:["Payload","Carico","Charge utile","Carga \xFAtil","Nutzlast"],bay:["Cargo bay","Vano di carico","Soute","Bodega","Laderaum"],empty:["Empty mass","Peso a vuoto","Masse \xE0 vide","Masa en vac\xEDo","Leermasse"],prop:["Propellant","Propellente","Ergols","Propelente","Treibstoff"],runstop:["Run plus stop","Corsa e arresto","Roulage et arr\xEAt","Carrera y parada","Rollen und Stoppen"],sepmass:["Ship at separation","Ship alla separazione","Ship \xE0 la s\xE9paration","Ship en la separaci\xF3n","Ship bei der Trennung"],crew:["Crew","Equipaggio","\xC9quipage","Tripulaci\xF3n","Besatzung"],rocket:["Rocket","Razzo","Fus\xE9e","Cohete","Rakete"],status:["Status","Stato","\xC9tat","Estado","Stand"],goal:["Goal","Obiettivo","Objectif","Objetivo","Ziel"],volume:["Station volume","Volume della stazione","Volume de la station","Volumen de la estaci\xF3n","Volumen der Station"],modv:["One module","Un modulo","Un module","Un m\xF3dulo","Ein Modul"],flights:["Flights","Voli","Vols","Vuelos","Fl\xFCge"],dv:["Speed to gain","Velocit\xE0 da raggiungere","Vitesse \xE0 gagner","Velocidad necesaria","N\xF6tige Geschwindigkeit"],share:["Share of a full tank","Quota del pieno","Part du plein","Parte del dep\xF3sito lleno","Anteil am vollen Tank"],landv:["Landing speed","Velocit\xE0 di atterraggio","Vitesse d\u2019atterrissage","Velocidad de aterrizaje","Landegeschwindigkeit"],fuel:["Fuel","Carburante","Carburant","Combustible","Brennstoff"],capref:["Reference capsule","Capsula di riferimento","Capsule de r\xE9f\xE9rence","C\xE1psula de referencia","Referenzkapsel"],weak:["Weak point","Punto debole","Point faible","Punto d\xE9bil","Schwachpunkt"],wing:["Wing area","Superficie alare","Surface alaire","Superficie alar","Fl\xFCgelfl\xE4che"],reserve:["Reserve","Riserva","R\xE9serve","Reserva","Reserve"],small:["0.5 m fan engine","Motore con ventola da 0,5 m","Moteur \xE0 soufflante de 0,5 m","Motor con ventilador de 0,5 m","Triebwerk mit 0,5-m-Fan"],tyre:["Tyre limit used","Limite usato per le gomme","Limite retenue pour les pneus","L\xEDmite usado para neum\xE1ticos","Angesetzter Reifengrenzwert"],lh2:["Liquid hydrogen","Idrogeno liquido","Hydrog\xE8ne liquide","Hidr\xF3geno l\xEDquido","Fl\xFCssiger Wasserstoff"],loxlh2:["oxygen and hydrogen","ossigeno e idrogeno","oxyg\xE8ne et hydrog\xE8ne","ox\xEDgeno e hidr\xF3geno","Sauerstoff und Wasserstoff"],loxch4:["oxygen and methane rockets","razzi a ossigeno e metano","fus\xE9es oxyg\xE8ne-m\xE9thane","cohetes de ox\xEDgeno y metano","Sauerstoff-Methan-Raketen"],vision:["Concept","Concetto","Concept","Concepto","Konzept"],indesign:["In design","In progetto","En conception","En dise\xF1o","Im Entwurf"],parach:["the parachute","il paracadute","le parachute","el paraca\xEDdas","der Fallschirm"],hybrid:["hybrid, {100} N for {3} s","ibrido, {100} N per {3} s","hybride, {100} N pendant {3} s","h\xEDbrido, {100} N durante {3} s","Hybrid, {100} N f\xFCr {3} s"],speed:["Speed","Velocit\xE0","Vitesse","Velocidad","Geschwindigkeit"],dist:["Run","Corsa","Roulage","Carrera","Rollstrecke"],alt:["Altitude","Quota","Altitude","Altitud","H\xF6he"],mach:["Mach","Mach","Mach","Mach","Mach"],mods:["Modules","Moduli","Modules","M\xF3dulos","Module"],person:["Person, {1.75} m","Persona, {1.75} m","Personne, {1.75} m","Persona, {1.75} m","Mensch, {1.75} m"],a380:["Airbus A380, {79.8} m","Airbus A380, {79.8} m","Airbus A380, {79.8} m","Airbus A380, {79.8} m","Airbus A380, {79.8} m"],hyd:["Hydrogen","Idrogeno","Hydrog\xE8ne","Hidr\xF3geno","Wasserstoff"],oxy:["Oxygen","Ossigeno","Oxyg\xE8ne","Ox\xEDgeno","Sauerstoff"],cargo:["Cargo bay","Vano di carico","Soute","Bodega","Laderaum"],gm:["Play","Gioca","Jouer","Jugar","Spielen"],go:["Start","Inizia","Commencer","Empezar","Starten"],retry:["Try again","Riprova","R\xE9essayer","Otra vez","Noch einmal"],exit:["Leave the game","Esci dal gioco","Quitter le jeu","Salir del juego","Spiel verlassen"],tryit:["Try it yourself","Prova tu","\xC0 vous de jouer","Pru\xE9balo t\xFA","Selbst versuchen"],g1n:["Landing","Atterraggio","Atterrissage","Aterrizaje","Landung"],g2n:["Hubble","Hubble","Hubble","Hubble","Hubble"],g3n:["Docking","Aggancio","Amarrage","Acoplamiento","Andocken"],g3h:["Reach Hubble","Raggiungi Hubble","Rejoignez Hubble","Alcanza Hubble","Erreiche Hubble"],g3p:["Bring the open bay to the ring under the telescope. In space nothing slows you down: every push has to be taken back.","Porta il vano aperto all\u2019anello sotto il telescopio. Nello spazio niente ti frena: ogni spinta va ripresa con una spinta contraria.","Amenez la soute ouverte \xE0 l\u2019anneau sous le t\xE9lescope. Dans l\u2019espace rien ne freine : chaque pouss\xE9e doit \xEAtre annul\xE9e.","Lleva la bodega abierta al anillo bajo el telescopio. En el espacio nada te frena: cada impulso hay que compensarlo.","Bringe die offene Ladebucht an den Ring unter dem Teleskop. Im All bremst nichts: Jeder Schub muss wieder aufgehoben werden."],g3c:["In 2009 astronauts fitted Hubble with a ring for a future vehicle to dock to. Shuttle pilots closed in at about a thousandth of the distance each second. Here everything is faster and simplified.","Nel 2009 gli astronauti hanno montato su Hubble un anello per l\u2019attracco di un futuro veicolo. I piloti dello Shuttle si avvicinavano di circa un millesimo della distanza al secondo. Qui tutto \xE8 pi\xF9 veloce e semplificato.","En 2009, des astronautes ont \xE9quip\xE9 Hubble d\u2019un anneau pour l\u2019amarrage d\u2019un futur v\xE9hicule. Les pilotes de la navette approchaient d\u2019environ un milli\xE8me de la distance par seconde. Ici, tout est plus rapide et simplifi\xE9.","En 2009 los astronautas montaron en Hubble un anillo para acoplar un futuro veh\xEDculo. Los pilotos del transbordador se acercaban cerca de una mil\xE9sima de la distancia por segundo. Aqu\xED todo es m\xE1s r\xE1pido y simplificado.","2009 bauten Astronauten an Hubble einen Ring f\xFCr ein k\xFCnftiges Raumfahrzeug an. Shuttle-Piloten n\xE4herten sich pro Sekunde um etwa ein Tausendstel des Abstands. Hier ist alles schneller und vereinfacht."],nextfix:["Now repair it","Ora riparalo","R\xE9parez-le maintenant","Ahora rep\xE1ralo","Jetzt reparieren"],kmv:["Move the Ship","Muovi la Ship","D\xE9placer le Ship","Mover la Ship","Ship bewegen"],vcl:["Closing speed","Velocit\xE0 di avvicinamento","Vitesse d\u2019approche","Velocidad de acercamiento","Ann\xE4herung"],tz2:["Off centre","Fuori centro","\xC9cart au centre","Fuera del centro","Neben der Mitte"],jets:["Thrusters on","Propulsori accesi","Propulseurs allum\xE9s","Propulsores encendidos","Triebwerke an"],q18:["Bring the ring to the centre of the gauge","Porta l\u2019anello al centro del mirino","Amenez l\u2019anneau au centre du viseur","Lleva el anillo al centro de la mira","Bring den Ring in die Mitte der Anzeige"],q19:["Lined up: move closer, gently","Allineata: avvicinati piano","Align\xE9 : approchez doucement","Alineada: ac\xE9rcate despacio","Ausgerichtet: sanft ann\xE4hern"],q21:["Too fast: brake","Troppo veloce: frena","Trop vite : freinez","Demasiado r\xE1pido: frena","Zu schnell: bremsen"],q22:["The bay touched the telescope: line up first","Il vano ha toccato il telescopio: prima allinea","La soute a touch\xE9 le t\xE9lescope : alignez d\u2019abord","La bodega toc\xF3 el telescopio: primero alinea","Die Ladebucht hat das Teleskop ber\xFChrt: erst ausrichten"],q23:["It bounced: below {0.15} m/s it holds","Ha rimbalzato: sotto {0.15} m/s si aggancia","Rebond : sous {0.15} m/s, il s\u2019accroche","Rebot\xF3: por debajo de {0.15} m/s se engancha","Abgeprallt: unter {0.15} m/s h\xE4lt es"],q24:["Captured","Agganciata","Amarr\xE9","Enganchada","Angedockt"],q25:["Stop and line up before going in","Fermati e allinea prima di entrare","Arr\xEAtez-vous et alignez avant d\u2019entrer","Para y alinea antes de entrar","Anhalten und vor dem Einfahren ausrichten"],esoft:["Perfect docking","Aggancio perfetto","Amarrage parfait","Acoplamiento perfecto","Perfekt angedockt"],esoftp:["Hubble barely noticed. Now the robot can work on it.","Hubble quasi non se n\u2019\xE8 accorto. Ora il robot pu\xF2 lavorarci.","Hubble l\u2019a \xE0 peine senti. Le robot peut maintenant travailler.","Hubble apenas lo not\xF3. Ahora el robot puede trabajar.","Hubble hat es kaum gemerkt. Jetzt kann der Roboter arbeiten."],eheld:["Docked","Agganciata","Amarr\xE9","Acoplada","Angedockt"],eheldp:["The rings hold. For a perfect one, touch at less than {0.08} m/s and without bumps.","Gli anelli tengono. Per un aggancio perfetto, tocca a meno di {0.08} m/s e senza urti.","Les anneaux tiennent. Pour la perfection, touchez \xE0 moins de {0.08} m/s, sans choc.","Los anillos aguantan. Para hacerlo perfecto, toca a menos de {0.08} m/s y sin golpes.","Die Ringe halten. Perfekt wird es unter {0.08} m/s und ohne St\xF6\xDFe."],ehit:["Collision","Collisione","Collision","Colisi\xF3n","Zusammensto\xDF"],ehitp:["Too fast. Begin to brake early: the closer you are, the slower you should go.","Troppo veloce. Comincia a frenare presto: pi\xF9 sei vicino, pi\xF9 devi andare piano.","Trop vite. Freinez t\xF4t : plus vous \xEAtes pr\xE8s, plus il faut aller lentement.","Demasiado r\xE1pido. Frena pronto: cuanto m\xE1s cerca, m\xE1s despacio.","Zu schnell. Fr\xFCh bremsen: Je n\xE4her, desto langsamer."],eaway:["Drifted away","Alla deriva","\xC0 la d\xE9rive","A la deriva","Abgetrieben"],eawayp:["Hubble is too far now. Use short pushes and take each one back.","Hubble ormai \xE8 troppo lontano. Usa spinte brevi e riprendi ognuna con una contraria.","Hubble est trop loin. Utilisez de courtes pouss\xE9es et annulez chacune.","Hubble ya est\xE1 demasiado lejos. Usa impulsos cortos y compensa cada uno.","Hubble ist jetzt zu weit weg. Kurze Sch\xFCbe geben und jeden wieder aufheben."],g1h:["Land the Ship","Fai atterrare la Ship","Posez le Ship","Aterriza la Ship","Lande das Ship"],g1p:["The engines are off, so there is only one try. Follow the yellow rings, raise the nose before the ground and touch down near the centre line.","I motori sono spenti, quindi il tentativo \xE8 uno solo. Segui gli anelli gialli, alza il muso prima del suolo e tocca vicino alla linea centrale.","Les moteurs sont \xE9teints : il n\u2019y a qu\u2019un essai. Suivez les anneaux jaunes, levez le nez avant le sol et posez-vous pr\xE8s de l\u2019axe de la piste.","Los motores est\xE1n apagados: solo hay un intento. Sigue los anillos amarillos, levanta el morro antes del suelo y toca cerca de la l\xEDnea central.","Die Triebwerke sind aus, es gibt also nur einen Versuch. Folge den gelben Ringen, hebe die Nase vor dem Boden und setze nahe der Mittellinie auf."],g1c:["The Space Shuttle also came home without engines, on a steep glide. Weight and touchdown speed are close to the study. Drag and handling are simplified.","Anche lo Space Shuttle tornava senza motori, con una planata ripida. Peso e velocit\xE0 di contatto sono vicini a quelli dello studio. Resistenza e comandi sono semplificati.","La navette spatiale rentrait aussi sans moteurs, en plan\xE9 raide. Le poids et la vitesse au toucher sont proches de l\u2019\xE9tude. Tra\xEEn\xE9e et pilotage sont simplifi\xE9s.","El transbordador espacial tambi\xE9n volv\xEDa sin motores, en un planeo empinado. El peso y la velocidad de contacto son cercanos a los del estudio. La resistencia y el manejo est\xE1n simplificados.","Auch das Space Shuttle kam ohne Triebwerke heim, in steilem Gleitflug. Gewicht und Aufsetzgeschwindigkeit liegen nahe an der Studie. Widerstand und Steuerung sind vereinfacht."],g2h:["Give Hubble a new camera","Una fotocamera nuova per Hubble","Une nouvelle cam\xE9ra pour Hubble","Una c\xE1mara nueva para Hubble","Eine neue Kamera f\xFCr Hubble"],g2p:["Hubble is held upright above the open bay. Take the new camera with the robot, slide it into its slot and tighten the bolt.","Hubble \xE8 fissato in piedi sopra il vano aperto. Prendi la fotocamera nuova con il robot, infilala nel suo alloggiamento e stringi il bullone.","Hubble est fix\xE9 debout au-dessus de la soute ouverte. Prenez la nouvelle cam\xE9ra avec le robot, glissez-la dans son logement et serrez le boulon.","Hubble est\xE1 sujeto en vertical sobre la bodega abierta. Toma la c\xE1mara nueva con el robot, m\xE9tela en su hueco y aprieta el perno.","Hubble steht senkrecht \xFCber dem offenen Laderaum. Nimm mit dem Roboter die neue Kamera, schiebe sie in ihren Schacht und zieh die Schraube fest."],g2c:["In 2005 NASA was studying this very job for a robot based on Dextre. In 2009 astronauts did it by hand. This robot joins the long arm of Canadarm, the hands of Dextre and the head of Robonaut, all simplified.","Nel 2005 la NASA studiava proprio questo lavoro per un robot derivato da Dextre. Nel 2009 lo fecero gli astronauti, a mano. Questo robot unisce il braccio lungo di Canadarm, le mani di Dextre e la testa di Robonaut, in forma semplificata.","En 2005, la NASA \xE9tudiait justement ce travail pour un robot d\xE9riv\xE9 de Dextre. En 2009, des astronautes l\u2019ont fait \xE0 la main. Ce robot r\xE9unit le long bras de Canadarm, les mains de Dextre et la t\xEAte de Robonaut, en version simplifi\xE9e.","En 2005 la NASA estudiaba justo este trabajo para un robot basado en Dextre. En 2009 lo hicieron astronautas, a mano. Este robot une el brazo largo de Canadarm, las manos de Dextre y la cabeza de Robonaut, simplificados.","2005 untersuchte die NASA genau diese Arbeit f\xFCr einen Roboter auf Basis von Dextre. 2009 machten es Astronauten von Hand. Dieser Roboter verbindet den langen Arm von Canadarm, die H\xE4nde von Dextre und den Kopf von Robonaut, alles vereinfacht."],cu:["Nose up","Naso su","Nez haut","Morro arriba","Nase hoch"],cd:["Nose down","Naso gi\xF9","Nez bas","Morro abajo","Nase runter"],cl:["Turn left","A sinistra","\xC0 gauche","A la izquierda","Nach links"],cr:["Turn right","A destra","\xC0 droite","A la derecha","Nach rechts"],cb:["Air brake","Aerofreno","A\xE9rofrein","Aerofreno","Luftbremse"],mu:["Up","Su","Haut","Arriba","Hoch"],md:["Down","Gi\xF9","Bas","Abajo","Runter"],ml:["Left","Sinistra","Gauche","Izquierda","Links"],mr:["Right","Destra","Droite","Derecha","Rechts"],mf:["Forward","Avanti","Avancer","Adelante","Vor"],mb:["Back","Indietro","Reculer","Atr\xE1s","Zur\xFCck"],rl:["Rotate left","Ruota a sinistra","Tourner \xE0 gauche","Girar a la izquierda","Links drehen"],rr:["Rotate right","Ruota a destra","Tourner \xE0 droite","Girar a la derecha","Rechts drehen"],tb:["Tighten","Stringi","Serrer","Apretar","Festziehen"],cv:["Change view","Cambia vista","Changer de vue","Cambiar vista","Ansicht wechseln"],kn:["Nose","Muso","Nez","Morro","Nase"],kt:["Turn","Direzione","Direction","Direcci\xF3n","Richtung"],km:["Move the hand","Muovi la mano","D\xE9placer la main","Mover la mano","Hand bewegen"],kf:["Forward, back","Avanti, indietro","Avancer, reculer","Adelante, atr\xE1s","Vor, zur\xFCck"],kr:["Rotate","Ruota","Tourner","Girar","Drehen"],ks:["space","spazio","espace","espacio","Leertaste"],sink:["Descent","Discesa","Descente","Descenso","Sinken"],ts:["Descent at touchdown","Discesa al contatto","Descente au toucher","Descenso al contacto","Sinken beim Aufsetzen"],tz:["From the centre line","Dalla linea centrale","\xC9cart \xE0 l\u2019axe","Desde la l\xEDnea central","Zur Mittellinie"],rings:["Rings","Anelli","Anneaux","Anillos","Ringe"],stepn:["Step","Passo","\xC9tape","Paso","Schritt"],time:["Time","Tempo","Temps","Tiempo","Zeit"],bumps:["Bumps","Urti","Chocs","Golpes","St\xF6\xDFe"],dist2:["Distance","Distanza","Distance","Distancia","Abstand"],q1:["Follow the rings: keep the circle inside them","Segui gli anelli: tieni il cerchio al loro interno","Suivez les anneaux : gardez le cercle \xE0 l\u2019int\xE9rieur","Sigue los anillos: mant\xE9n el c\xEDrculo dentro","Folge den Ringen: Halte den Kreis darin"],q2:["Nose up now: level off","Naso su adesso: raddrizza","Nez haut maintenant : redressez","Morro arriba ahora: nivela","Nase jetzt hoch: abflachen"],q3:["Gently: a little nose up","Piano: un po\u2019 di naso su","Doucement : un peu de nez haut","Suave: un poco de morro arriba","Sanft: Nase etwas hoch"],q4:["Too slow: nose down a little","Troppo lenta: naso un po\u2019 gi\xF9","Trop lent : nez un peu bas","Muy lenta: baja un poco el morro","Zu langsam: Nase etwas runter"],q5:["Wheels down. Brakes on","A terra. Freni","Au sol. Freins","En tierra. Frenos","Am Boden. Bremsen"],q6:["The runway is to the left","La pista \xE8 a sinistra","La piste est \xE0 gauche","La pista est\xE1 a la izquierda","Die Bahn liegt links"],q7:["The runway is to the right","La pista \xE8 a destra","La piste est \xE0 droite","La pista est\xE1 a la derecha","Die Bahn liegt rechts"],q8:["Bring the hands to the yellow handles","Porta le mani sulle maniglie gialle","Amenez les mains aux poign\xE9es jaunes","Lleva las manos a las asas amarillas","F\xFChre die H\xE4nde zu den gelben Griffen"],q9:["Carry the camera to the yellow frame","Porta la fotocamera davanti alla cornice gialla","Amenez la cam\xE9ra devant le cadre jaune","Lleva la c\xE1mara al marco amarillo","Bring die Kamera zum gelben Rahmen"],q10:["It is in the rails: push forward","\xC8 nelle guide: spingi in avanti","Elle est dans les rails : avancez","Est\xE1 en las gu\xEDas: empuja adelante","Sie sitzt in den Schienen: nach vorn schieben"],q11:["Position is right, now rotate","Posizione giusta, ora ruota","Bonne position, tournez maintenant","Posici\xF3n correcta, ahora gira","Position stimmt, jetzt drehen"],q12:["Not aligned: back off a little","Non allineata: torna un po\u2019 indietro","Pas align\xE9 : reculez un peu","No est\xE1 alineada: retrocede un poco","Nicht ausgerichtet: etwas zur\xFCck"],q13:["Too tight: the bolt was loosened, try again","Troppo stretto: bullone allentato, riprova","Trop serr\xE9 : boulon desserr\xE9, r\xE9essayez","Demasiado apretado: perno aflojado, prueba otra vez","Zu fest: Schraube gel\xF6st, noch einmal"],q14:["Hold to tighten, release in the yellow zone","Tieni premuto per stringere, rilascia nella zona gialla","Maintenez pour serrer, rel\xE2chez dans la zone jaune","Mant\xE9n para apretar, suelta en la zona amarilla","Halten zum Festziehen, im gelben Bereich loslassen"],q15:["Done. Hubble opens its door","Fatto. Hubble apre il portello","C\u2019est fait. Hubble ouvre son volet","Listo. Hubble abre su tapa","Fertig. Hubble \xF6ffnet die Klappe"],eperfect:["Perfect landing","Atterraggio perfetto","Atterrissage parfait","Aterrizaje perfecto","Perfekte Landung"],eperfectp:["Soft, centred and with runway to spare. The Ship can be prepared for the next flight.","Morbido, centrato e con pista d\u2019avanzo. La Ship pu\xF2 prepararsi al prossimo volo.","Doux, centr\xE9, avec de la piste en r\xE9serve. Le Ship peut \xEAtre pr\xE9par\xE9 pour le vol suivant.","Suave, centrado y con pista de sobra. La Ship puede prepararse para el pr\xF3ximo vuelo.","Sanft, mittig und mit Bahnreserve. Das Ship kann f\xFCr den n\xE4chsten Flug vorbereitet werden."],egood:["Good landing","Buon atterraggio","Bon atterrissage","Buen aterrizaje","Gute Landung"],egoodp:["The Ship is home. For a perfect one, touch down more gently and closer to the centre line.","La Ship \xE8 a casa. Per un atterraggio perfetto, tocca pi\xF9 piano e pi\xF9 vicino alla linea centrale.","Le Ship est rentr\xE9. Pour la perfection, touchez plus doucement et plus pr\xE8s de l\u2019axe.","La Ship est\xE1 en casa. Para hacerlo perfecto, toca m\xE1s suave y m\xE1s cerca de la l\xEDnea central.","Das Ship ist zu Hause. Perfekt wird es sanfter und n\xE4her an der Mittellinie."],efirm:["Down, but firmly","A terra, ma con un colpo","Au sol, mais durement","En tierra, pero con golpe","Unten, aber hart"],efirmp:["Wheels and legs need a check before the next flight. Raise the nose a little earlier.","Le ruote vanno controllate prima del prossimo volo. Alza il muso un po\u2019 prima.","Les roues doivent \xEAtre contr\xF4l\xE9es avant le prochain vol. Levez le nez un peu plus t\xF4t.","Hay que revisar las ruedas antes del pr\xF3ximo vuelo. Levanta el morro un poco antes.","Die R\xE4der m\xFCssen vor dem n\xE4chsten Flug gepr\xFCft werden. Hebe die Nase etwas fr\xFCher."],ehard:["Too hard","Troppo forte","Trop dur","Demasiado fuerte","Zu hart"],ehardp:["This Ship would not fly again soon. Level off when the prompt appears, then let it settle.","Questa Ship non rivolerebbe presto. Raddrizza quando compare l\u2019avviso, poi lasciala scendere.","Ce Ship ne revolerait pas de sit\xF4t. Redressez quand le message appara\xEEt, puis laissez-le se poser.","Esta Ship no volver\xEDa a volar pronto. Nivela cuando aparezca el aviso y d\xE9jala posarse.","Dieses Ship w\xFCrde so bald nicht wieder fliegen. Flache ab, wenn der Hinweis kommt, und lass es sinken."],eshort:["Short of the runway","Prima della pista","Avant la piste","Antes de la pista","Vor der Bahn"],eshortp:["The ground came too early. Stay on the rings and raise the nose when the prompt appears.","Il suolo \xE8 arrivato troppo presto. Resta sugli anelli e alza il muso quando compare l\u2019avviso.","Le sol est arriv\xE9 trop t\xF4t. Restez sur les anneaux et levez le nez quand le message appara\xEEt.","El suelo lleg\xF3 demasiado pronto. Sigue los anillos y levanta el morro cuando aparezca el aviso.","Der Boden kam zu fr\xFCh. Bleib auf den Ringen und hebe die Nase, wenn der Hinweis kommt."],eoff:["Off the runway","Fuori pista","Hors de la piste","Fuera de la pista","Neben der Bahn"],eoffp:["The runway is {45} m wide. Correct left and right early, while you are still high.","La pista \xE8 larga {45} m. Correggi a destra e a sinistra presto, quando sei ancora in alto.","La piste fait {45} m de large. Corrigez \xE0 gauche et \xE0 droite t\xF4t, encore en altitude.","La pista mide {45} m de ancho. Corrige a izquierda y derecha pronto, cuando a\xFAn est\xE1s alto.","Die Bahn ist {45} m breit. Korrigiere links und rechts fr\xFCh, solange du noch hoch bist."],elong:["Not enough runway","Pista finita","Piste trop courte","Se acab\xF3 la pista","Bahn zu kurz"],elongp:["You touched down too far along to stop. Use the air brake if you are too high.","Hai toccato troppo avanti per fermarti. Se sei troppo in alto, usa l\u2019aerofreno.","Vous avez touch\xE9 trop loin pour vous arr\xEAter. Utilisez l\u2019a\xE9rofrein si vous \xEAtes trop haut.","Tocaste demasiado adelante para parar. Usa el aerofreno si vas muy alto.","Du hast zu weit hinten aufgesetzt. Nutze die Luftbremse, wenn du zu hoch bist."],eclean:["Hubble sees again","Hubble vede di nuovo","Hubble voit \xE0 nouveau","Hubble vuelve a ver","Hubble sieht wieder"],ecleanp:["The camera is in place without a single bump. A clean job.","La fotocamera \xE8 al suo posto senza un solo urto. Lavoro pulito.","La cam\xE9ra est en place sans un seul choc. Du travail propre.","La c\xE1mara est\xE1 en su sitio sin un solo golpe. Trabajo limpio.","Die Kamera sitzt, ohne einen einzigen Sto\xDF. Saubere Arbeit."],edone:["Camera installed","Fotocamera montata","Cam\xE9ra install\xE9e","C\xE1mara instalada","Kamera eingebaut"],edonep:["It works, but there were some bumps. A telescope is delicate: line up first, then push.","Funziona, ma con qualche urto. Un telescopio \xE8 delicato: prima allinea, poi spingi.","Elle marche, mais avec quelques chocs. Un t\xE9lescope est fragile : alignez d\u2019abord, poussez ensuite.","Funciona, pero hubo algunos golpes. Un telescopio es delicado: primero alinea, luego empuja.","Sie l\xE4uft, aber es gab St\xF6\xDFe. Ein Teleskop ist empfindlich: erst ausrichten, dann schieben."],ab1:["Fulvus is a personal concept study by Giovanni Nicola D\u2019Aloisio. Nothing shown here has been built or flown.","Fulvus \xE8 uno studio di concetto personale di Giovanni Nicola D\u2019Aloisio. Niente di ci\xF2 che si vede qui \xE8 stato costruito o ha volato.","Fulvus est une \xE9tude de concept personnelle de Giovanni Nicola D\u2019Aloisio. Rien de ce qui est montr\xE9 ici n\u2019a \xE9t\xE9 construit ni n\u2019a vol\xE9.","Fulvus es un estudio conceptual personal de Giovanni Nicola D\u2019Aloisio. Nada de lo que se ve aqu\xED se ha construido ni ha volado.","Fulvus ist eine pers\xF6nliche Konzeptstudie von Giovanni Nicola D\u2019Aloisio. Nichts davon wurde gebaut oder ist geflogen."],ab2h:["How far to trust the numbers","Quanto fidarsi dei numeri","Quelle confiance accorder aux chiffres","Cu\xE1nto fiarse de los n\xFAmeros","Wie verl\xE4sslich sind die Zahlen?"],ab2:["The vehicle is treated as a point that climbs. Drag and structural weights are assumptions, and heating is only a first estimate. The ranking between solutions is more reliable than any single figure.","Il velivolo \xE8 trattato come un punto che sale. Resistenza e pesi di struttura sono ipotesi e il riscaldamento \xE8 solo una prima stima. L\u2019ordine tra le soluzioni \xE8 pi\xF9 affidabile dei singoli numeri.","Le v\xE9hicule est trait\xE9 comme un point qui monte. Tra\xEEn\xE9e et masses de structure sont des hypoth\xE8ses, et l\u2019\xE9chauffement n\u2019est qu\u2019une premi\xE8re estimation. Le classement des solutions est plus fiable que chaque chiffre.","El veh\xEDculo se trata como un punto que sube. La resistencia y los pesos de estructura son hip\xF3tesis, y el calentamiento es solo una primera estimaci\xF3n. El orden entre soluciones es m\xE1s fiable que cada cifra.","Das Fahrzeug wird als aufsteigender Punkt behandelt. Widerstand und Strukturgewichte sind Annahmen, die Erw\xE4rmung ist nur grob abgesch\xE4tzt. Die Reihenfolge der L\xF6sungen ist verl\xE4sslicher als jede einzelne Zahl."],ab3h:["What you see","Che cosa si vede","Ce que vous voyez","Lo que se ve","Was zu sehen ist"],ab3:["Snowfinch and the Boost use the outline of the CAD model, the Ship the outline of its latest study. Interiors and Redstar are schematic. The proportions of the Boost may still change. At Malpensa runways and summits are where they should be; buildings are simplified and the mountains are drawn {1.8} times taller. Distances in orbit and the pace of the flight are not to scale.","Snowfinch e il Boost usano la sagoma del modello CAD, la Ship quella del suo ultimo studio. Gli interni e Redstar sono schematici. Le proporzioni del Boost possono ancora cambiare. A Malpensa piste e cime sono al loro posto; gli edifici sono semplificati e le montagne disegnate {1.8} volte pi\xF9 alte. Le distanze in orbita e i tempi del volo non sono in scala.","Snowfinch et le Boost ont la silhouette du mod\xE8le CAO, le Ship celle de sa derni\xE8re \xE9tude. Les int\xE9rieurs et Redstar sont sch\xE9matiques. Les proportions du Boost peuvent encore changer. \xC0 Malpensa, pistes et sommets sont \xE0 leur place ; les b\xE2timents sont simplifi\xE9s et les montagnes dessin\xE9es {1.8} fois plus hautes. Les distances en orbite et le rythme du vol ne sont pas \xE0 l\u2019\xE9chelle.","Snowfinch y el Boost usan la silueta del modelo CAD, la Ship la de su \xFAltimo estudio. Los interiores y Redstar son esquem\xE1ticos. Las proporciones del Boost a\xFAn pueden cambiar. En Malpensa pistas y cumbres est\xE1n en su sitio; los edificios est\xE1n simplificados y las monta\xF1as dibujadas {1.8} veces m\xE1s altas. Las distancias en \xF3rbita y el ritmo del vuelo no est\xE1n a escala.","Snowfinch und der Boost haben den Umriss des CAD-Modells, das Ship den seiner neuesten Studie. Innenr\xE4ume und Redstar sind schematisch. Die Proportionen des Boost k\xF6nnen sich noch \xE4ndern. In Malpensa liegen Bahnen und Gipfel richtig; Geb\xE4ude sind vereinfacht, Berge {1.8}-mal h\xF6her gezeichnet. Abst\xE4nde im Orbit und das Flugtempo sind nicht ma\xDFst\xE4blich."],fansn:["{4} electric fans, {70} mm","{4} ventole elettriche, {70} mm","{4} turbines \xE9lectriques, {70} mm","{4} turbinas el\xE9ctricas, {70} mm","{4} Elektrogebl\xE4se, {70} mm"],engn:["{7}, oxygen and hydrogen","{7}, ossigeno e idrogeno","{7}, oxyg\xE8ne et hydrog\xE8ne","{7}, ox\xEDgeno e hidr\xF3geno","{7}, Sauerstoff und Wasserstoff"],tov:["Take-off speed","Velocit\xE0 di stacco","Vitesse de d\xE9collage","Velocidad de despegue","Abhebegeschwindigkeit"],nobody:["Nobody","Nessuno","Personne","Nadie","Niemand"],minv:["Lowest flight speed","Velocit\xE0 minima in volo","Vitesse minimale en vol","Velocidad m\xEDnima en vuelo","Geringste Fluggeschwindigkeit"],exp:["Falcon 9, not reused","Falcon 9, non riusato","Falcon 9, non r\xE9utilis\xE9","Falcon 9, sin reutilizar","Falcon 9, nicht wiederverwendet"],snow:["Snowfinch","Snowfinch","Snowfinch","Snowfinch","Snowfinch"],whyn:["Research","Ricerca","Recherche","Investigaci\xF3n","Forschung"],cards:["The first step. {2.2} m, by December 2028","Il primo passo. {2.2} m, entro dicembre 2028","Le premier pas. {2.2} m, d\u2019ici d\xE9cembre 2028","El primer paso. {2.2} m, antes de fin de 2028","Der erste Schritt. {2.2} m, bis Dezember 2028"],cardf:["The vision. Two stages, from a runway to orbit","La visione. Due stadi, da una pista all\u2019orbita","La vision. Deux \xE9tages, de la piste \xE0 l\u2019orbite","La visi\xF3n. Dos etapas, de la pista a la \xF3rbita","Die Vision. Zwei Stufen, von der Bahn in den Orbit"],w1:["The job","Il compito","La mission","La tarea","Die Aufgabe"],w1h:["Fire a rocket, land, do it again","Accendere un razzo, atterrare, rifarlo","Allumer une fus\xE9e, atterrir, recommencer","Encender un cohete, aterrizar, repetir","Rakete z\xFCnden, landen, wiederholen"],w1p:["Snowfinch takes off on electric power, fires a rocket in flight for {2} to {5} seconds, lands on a runway and flies again on the same day. The deadline is December 2028.","Snowfinch decolla in elettrico, accende un razzo in volo per {2}-{5} secondi, atterra in pista e rivola nello stesso giorno. Il traguardo \xE8 dicembre 2028.","Snowfinch d\xE9colle \xE0 l\u2019\xE9lectrique, allume une fus\xE9e en vol pendant {2} \xE0 {5} secondes, atterrit sur une piste et revole le m\xEAme jour. \xC9ch\xE9ance : d\xE9cembre 2028.","Snowfinch despega en el\xE9ctrico, enciende un cohete en vuelo de {2} a {5} segundos, aterriza en una pista y vuelve a volar el mismo d\xEDa. La meta es diciembre de 2028.","Snowfinch startet elektrisch, z\xFCndet im Flug {2} bis {5} Sekunden lang eine Rakete, landet auf einer Bahn und fliegt am selben Tag erneut. Ziel ist Dezember 2028."],w1c:["It sells nothing. It proves, small and slow, the sequence that Fulvus needs. It has not flown yet, and its engine has not been fired.","Non si vende. Dimostra, in piccolo e a bassa velocit\xE0, la sequenza che serve a Fulvus. Non ha ancora volato e il motore non \xE8 ancora stato acceso.","Il n\u2019est pas \xE0 vendre. Il prouve, en petit et lentement, la s\xE9quence dont Fulvus a besoin. Il n\u2019a pas encore vol\xE9 et son moteur n\u2019a pas \xE9t\xE9 allum\xE9.","No se vende. Demuestra, en peque\xF1o y despacio, la secuencia que Fulvus necesita. A\xFAn no ha volado y su motor no se ha encendido.","Es wird nicht verkauft. Es beweist klein und langsam den Ablauf, den Fulvus braucht. Es ist noch nicht geflogen, sein Triebwerk noch nie gez\xFCndet."],w2:["Inside","Dentro","Int\xE9rieur","Interior","Innen"],w2h:["Everything fits inside","Tutto sta dentro","Tout est \xE0 l\u2019int\xE9rieur","Todo va dentro","Alles steckt innen"],w2p:["Four fans, the rocket, the batteries and the electronics sit inside the body. Nothing hangs outside: pods would spoil the smooth shape.","Quattro ventole, il razzo, le batterie e l\u2019elettronica stanno dentro il corpo. Niente \xE8 appeso fuori: le gondole rovinerebbero la forma pulita.","Quatre turbines, la fus\xE9e, les batteries et l\u2019\xE9lectronique sont dans le corps. Rien ne pend \xE0 l\u2019ext\xE9rieur : des nacelles g\xE2cheraient la forme lisse.","Cuatro turbinas, el cohete, las bater\xEDas y la electr\xF3nica van dentro del cuerpo. Nada cuelga fuera: unas g\xF3ndolas estropear\xEDan la forma limpia.","Vier Gebl\xE4se, die Rakete, die Batterien und die Elektronik sitzen im Rumpf. Nichts h\xE4ngt au\xDFen: Gondeln w\xFCrden die glatte Form st\xF6ren."],w3:["Shape","Forma","Forme","Forma","Form"],w3h:["One wing, no fuselage","Una sola ala, niente fusoliera","Une seule aile, sans fuselage","Una sola ala, sin fuselaje","Ein einziger Fl\xFCgel, kein Rumpf"],w3p:["The whole aircraft is one wing, so everything on board also has to fit where the lift is made. Fulvus Boost uses the same outline, much larger.","Tutto il velivolo \xE8 un\u2019ala: quello che c\u2019\xE8 a bordo deve stare dove nasce la portanza. Fulvus Boost usa la stessa sagoma, molto pi\xF9 grande.","Tout l\u2019appareil est une aile : ce qu\u2019il emporte doit tenir l\xE0 o\xF9 na\xEEt la portance. Fulvus Boost reprend le m\xEAme contour, en bien plus grand.","Todo el aparato es un ala: lo que lleva a bordo debe caber donde nace la sustentaci\xF3n. Fulvus Boost usa el mismo contorno, mucho m\xE1s grande.","Das ganze Flugzeug ist ein Fl\xFCgel: Alles an Bord muss dort Platz finden, wo der Auftrieb entsteht. Fulvus Boost hat denselben Umriss, nur viel gr\xF6\xDFer."],w3c:["Lift coefficient at {4}\xB0 from three methods. It is a single point: more calculations are being prepared.","Coefficiente di portanza a {4}\xB0 con tre metodi. \xC8 un punto solo: altri calcoli sono in preparazione.","Coefficient de portance \xE0 {4}\xB0 selon trois m\xE9thodes. Un seul point : d\u2019autres calculs sont en pr\xE9paration.","Coeficiente de sustentaci\xF3n a {4}\xB0 con tres m\xE9todos. Es un solo punto: hay m\xE1s c\xE1lculos en preparaci\xF3n.","Auftriebsbeiwert bei {4}\xB0 aus drei Methoden. Nur ein Punkt: Weitere Rechnungen sind in Vorbereitung."],vlm:["Own vortex method","Metodo a vortici proprio","M\xE9thode tourbillonnaire maison","M\xE9todo de v\xF3rtices propio","Eigenes Wirbelverfahren"],w4:["Runway","Pista","Piste","Pista","Bahn"],w4h:["Quick to leave, hard to stop","Parte in poco spazio, fatica a fermarsi","D\xE9colle court, s\u2019arr\xEAte mal","Despega corto, frena mal","Schnell weg, schwer zu stoppen"],w4p:["It should leave the ground within {136} m of asphalt. Stopping is harder: without brakes it would roll for about {300} m. Electromagnetic brakes on the two main wheels are now part of the design, not yet built.","Dovrebbe staccarsi entro {136} m di asfalto. Fermarsi \xE8 pi\xF9 difficile: senza freni rotolerebbe per circa {300} m. Il progetto ora prevede freni elettromagnetici sulle due ruote principali, non ancora costruiti.","Il devrait quitter le sol en moins de {136} m d\u2019asphalte. S\u2019arr\xEAter est plus difficile : sans freins, il roulerait environ {300} m. Le projet pr\xE9voit d\xE9sormais des freins \xE9lectromagn\xE9tiques sur les deux roues principales, pas encore construits.","Deber\xEDa despegar en menos de {136} m de asfalto. Parar es m\xE1s dif\xEDcil: sin frenos rodar\xEDa unos {300} m. El dise\xF1o incluye ahora frenos electromagn\xE9ticos en las dos ruedas principales, a\xFAn sin construir.","Es sollte nach h\xF6chstens {136} m Asphalt abheben. Anhalten ist schwerer: Ohne Bremsen w\xFCrde es etwa {300} m rollen. Der Entwurf sieht nun elektromagnetische Bremsen an den zwei Hauptr\xE4dern vor, gebaut sind sie noch nicht."],w4c:["Longest estimate of the ground run, metres, at {15} kg and with no wind.","Stima pi\xF9 lunga della corsa a terra, metri, a {15} kg e senza vento.","Estimation la plus longue du roulage, en m\xE8tres, \xE0 {15} kg et sans vent.","Estimaci\xF3n m\xE1s larga de la carrera, metros, con {15} kg y sin viento.","L\xE4ngste Sch\xE4tzung der Rollstrecke in Metern, bei {15} kg und ohne Wind."],g1:["Take-off, asphalt","Decollo, asfalto","D\xE9collage, asphalte","Despegue, asfalto","Start, Asphalt"],g2:["Take-off, grass","Decollo, erba","D\xE9collage, herbe","Despegue, hierba","Start, Gras"],g3:["Landing with brakes","Atterraggio con freni","Atterrissage avec freins","Aterrizaje con frenos","Landung mit Bremsen"],g4:["Landing without brakes, asphalt","Atterraggio senza freni, asfalto","Atterrissage sans freins, asphalte","Aterrizaje sin frenos, asfalto","Landung ohne Bremsen, Asphalt"],w5:["Still open","Da risolvere","\xC0 r\xE9soudre","Por resolver","Noch offen"],w5h:["What can still go wrong","Che cosa pu\xF2 ancora andare storto","Ce qui peut encore mal tourner","Lo que a\xFAn puede salir mal","Was noch schiefgehen kann"],w5a:["The wing tips","Le punte dell\u2019ala","Les bouts d\u2019aile","Las puntas del ala","Die Fl\xFCgelspitzen"],w5b:["They stall before the rest, and the controls are there. This blocks the first flight.","Stallano prima del resto, e i comandi sono l\xEC. Questo blocca il primo volo.","Ils d\xE9crochent avant le reste, et les gouvernes s\u2019y trouvent. Cela bloque le premier vol.","Entran en p\xE9rdida antes que el resto, y ah\xED est\xE1n los mandos. Esto bloquea el primer vuelo.","Sie rei\xDFen zuerst ab, und dort sitzen die Ruder. Das blockiert den Erstflug."],w5d:["The weight","Il peso","Le poids","El peso","Das Gewicht"],w5e:["{15} kg is a target. With brakes the parts add up to {12.9} kg, or {15.5} with a margin: there is still weight to lose. Nothing has been weighed.","{15} kg sono un obiettivo. Con i freni la somma dei pezzi d\xE0 {12.9} kg, {15.5} con il margine: c\u2019\xE8 ancora peso da togliere. Niente \xE8 stato pesato.","{15} kg est un objectif. Avec les freins, les pi\xE8ces totalisent {12.9} kg, {15.5} avec une marge : il reste du poids \xE0 gagner. Rien n\u2019a \xE9t\xE9 pes\xE9.","{15} kg es un objetivo. Con los frenos, las piezas suman {12.9} kg, {15.5} con margen: a\xFAn hay peso que quitar. No se ha pesado nada.","{15} kg sind ein Ziel. Mit Bremsen ergeben die Teile {12.9} kg, mit Reserve {15.5}: Es muss noch Gewicht weg. Gewogen wurde noch nichts."],w5f:["The rocket","Il razzo","La fus\xE9e","El cohete","Die Rakete"],w5g:["It will be fired only with a laboratory that already tests hybrid engines. Without one, Snowfinch stays electric.","Si accender\xE0 solo con un laboratorio che prova gi\xE0 motori ibridi. Senza, Snowfinch resta elettrico.","Elle ne sera allum\xE9e qu\u2019avec un laboratoire qui teste d\xE9j\xE0 des moteurs hybrides. Sinon, Snowfinch reste \xE9lectrique.","Solo se encender\xE1 con un laboratorio que ya pruebe motores h\xEDbridos. Sin \xE9l, Snowfinch ser\xE1 solo el\xE9ctrico.","Sie wird nur mit einem Labor gez\xFCndet, das schon Hybridtriebwerke testet. Ohne eines bleibt Snowfinch elektrisch."],n1:["The gap","Il vuoto","Le vide","El hueco","Die L\xFCcke"],n1h:["Where do you find two minutes without gravity?","Dove si trovano due minuti senza gravit\xE0?","O\xF9 trouver deux minutes sans gravit\xE9 ?","\xBFD\xF3nde encontrar dos minutos sin gravedad?","Wo findet man zwei Minuten ohne Schwerkraft?"],n1p:["Medicines, crystals and new materials behave differently without gravity. Experiments get {30} seconds on a parabolic aircraft flight or over {6} minutes on a rocket that flies rarely. In between, the choice is thin.","Farmaci, cristalli e nuovi materiali si comportano in modo diverso senza gravit\xE0. Un esperimento ha {30} secondi su un aereo in volo parabolico, oppure oltre {6} minuti su un razzo che vola di rado. In mezzo c\u2019\xE8 poca scelta.","M\xE9dicaments, cristaux et nouveaux mat\xE9riaux se comportent autrement sans gravit\xE9. Une exp\xE9rience dispose de {30} secondes dans un avion en vol parabolique, ou de plus de {6} minutes sur une fus\xE9e qui vole rarement. Entre les deux, le choix est mince.","Medicinas, cristales y nuevos materiales se comportan de otra forma sin gravedad. Un experimento tiene {30} segundos en un avi\xF3n en vuelo parab\xF3lico o m\xE1s de {6} minutos en un cohete que vuela poco. En medio hay poca oferta.","Medikamente, Kristalle und neue Materialien verhalten sich ohne Schwerkraft anders. Experimente bekommen {30} Sekunden im Parabelflug oder \xFCber {6} Minuten auf einer Rakete, die selten fliegt. Dazwischen gibt es wenig Auswahl."],n1c:["Longest weightless time in one flight, seconds. Dawn Aurora is in flight test, with commercial flights planned for 2028.","Durata massima senza peso in un volo, secondi. Dawn Aurora \xE8 in prova, con voli commerciali previsti nel 2028.","Dur\xE9e maximale sans pesanteur par vol, en secondes. Dawn Aurora est en essais, avec des vols commerciaux pr\xE9vus en 2028.","Tiempo m\xE1ximo sin peso en un vuelo, segundos. Dawn Aurora est\xE1 en pruebas, con vuelos comerciales previstos en 2028.","L\xE4ngste Schwerelosigkeit pro Flug, Sekunden. Dawn Aurora ist in der Erprobung, kommerzielle Fl\xFCge sind f\xFCr 2028 geplant."],k1:["Bremen drop tower","Torre di Brema","Tour de Br\xEAme","Torre de Bremen","Fallturm Bremen"],k2:["Parabolic flight","Volo parabolico","Vol parabolique","Vuelo parab\xF3lico","Parabelflug"],k3:["Step two, goal","Passo intermedio, obiettivo","\xC9tape deux, objectif","Paso intermedio, objetivo","Zweiter Schritt, Ziel"],k5:["Sounding rocket","Razzo sonda","Fus\xE9e-sonde","Cohete de sondeo","H\xF6henforschungsrakete"],n2:["Step two","Passo intermedio","\xC9tape deux","Paso intermedio","Zweiter Schritt"],n2h:["What comes between Snowfinch and Fulvus?","Che cosa c\u2019\xE8 tra Snowfinch e Fulvus?","Qu\u2019y a-t-il entre Snowfinch et Fulvus ?","\xBFQu\xE9 hay entre Snowfinch y Fulvus?","Was liegt zwischen Snowfinch und Fulvus?"],n2p:["A vehicle of about {250} kg that climbs to about {100} km. It opens its bay, gives experiments about two minutes without gravity, and brings them back to the runway.","Un velivolo da circa {250} kg che sale fino a circa {100} km. Apre il vano, d\xE0 agli esperimenti circa due minuti senza gravit\xE0 e li riporta in pista.","Un appareil d\u2019environ {250} kg qui monte \xE0 environ {100} km. Il ouvre sa soute, offre environ deux minutes sans gravit\xE9 et ram\xE8ne les exp\xE9riences sur la piste.","Un veh\xEDculo de unos {250} kg que sube a unos {100} km. Abre su bodega, da a los experimentos unos dos minutos sin gravedad y los devuelve a la pista.","Ein Fahrzeug von etwa {250} kg, das auf etwa {100} km steigt. Es \xF6ffnet den Laderaum, bietet rund zwei Minuten Schwerelosigkeit und bringt die Experimente zur\xFCck zur Bahn."],n2c:["It has no design yet: the picture borrows Snowfinch\u2019s shape. First, researchers have to confirm that they need it.","Non ha ancora un disegno: l\u2019immagine prende in prestito la forma di Snowfinch. Prima i ricercatori devono confermare che serve.","Il n\u2019est pas encore dessin\xE9 : l\u2019image emprunte la forme de Snowfinch. D\u2019abord, des chercheurs doivent confirmer le besoin.","A\xFAn no tiene dise\xF1o: la imagen toma prestada la forma de Snowfinch. Primero, los investigadores deben confirmar que lo necesitan.","Es gibt noch keinen Entwurf: Das Bild leiht sich die Form von Snowfinch. Zuerst m\xFCssen Forschende den Bedarf best\xE4tigen."],d6:["Lessons","Lezioni","Le\xE7ons","Lecciones","Lehren"],d6h:["What the Shuttle taught","Che cosa insegna lo Shuttle","Ce que la navette a appris","Lo que ense\xF1\xF3 el transbordador","Was das Shuttle lehrte"],d6p:["The Space Shuttle was meant to fly about once a week. It flew about a tenth of that. Four rules follow.","Lo Space Shuttle doveva volare circa una volta a settimana. Ha volato circa un decimo. Da qui quattro regole.","La navette devait voler environ une fois par semaine. Elle a vol\xE9 dix fois moins. Quatre r\xE8gles en d\xE9coulent.","El transbordador deb\xEDa volar cerca de una vez por semana. Vol\xF3 una d\xE9cima parte. De ah\xED, cuatro reglas.","Das Shuttle sollte etwa einmal pro Woche fliegen. Es flog etwa ein Zehntel davon. Daraus folgen vier Regeln."],e1:["The vehicle does not change for a customer. Only the cargo bay does.","Il velivolo non cambia per un cliente. Si adatta solo il vano di carico.","L\u2019appareil ne change pas pour un client. Seule la soute s\u2019adapte.","El veh\xEDculo no cambia por un cliente. Solo se adapta la bodega.","Das Fahrzeug \xE4ndert sich nicht f\xFCr einen Kunden. Nur der Laderaum."],e2:["The sums must work with {25} flights a year, not with {100}.","I conti devono reggere con {25} voli l\u2019anno, non con {100}.","Les comptes doivent tenir avec {25} vols par an, pas avec {100}.","Las cuentas deben salir con {25} vuelos al a\xF1o, no con {100}.","Die Rechnung muss mit {25} Fl\xFCgen im Jahr aufgehen, nicht mit {100}."],e3:["Nobody on board.","Nessuna persona a bordo.","Personne \xE0 bord.","Nadie a bordo.","Niemand an Bord."],e4:["One mission at a time. The second starts when the first has a customer.","Una missione per volta. La seconda parte quando la prima ha un cliente.","Une mission \xE0 la fois. La deuxi\xE8me commence quand la premi\xE8re a un client.","Una misi\xF3n cada vez. La segunda empieza cuando la primera tiene cliente.","Eine Mission nach der anderen. Die zweite beginnt, wenn die erste einen Kunden hat."],d7:["Landing","Atterraggio","Atterrissage","Aterrizaje","Landung"],d7h:["Wheels always, legs when needed","Ruote sempre, zampe quando servono","Des roues toujours, des pieds au besoin","Ruedas siempre, patas si hacen falta","R\xE4der immer, Beine bei Bedarf"],d7p:["On Earth both stages land on a runway. On the Moon and Mars there is none: the Ship needs legs and engines that point down, about {3.8} t in all. They are fitted only for those trips.","Sulla Terra entrambi gli stadi atterrano in pista. Su Luna e Marte la pista non c\u2019\xE8: alla Ship servono zampe e motori rivolti verso il basso, circa {3.8} t in tutto. Si montano solo per quei viaggi.","Sur Terre, les deux \xE9tages atterrissent sur une piste. Sur la Lune et Mars, il n\u2019y en a pas : le Ship a besoin de pieds et de moteurs vers le bas, environ {3.8} t en tout. On ne les monte que pour ces voyages.","En la Tierra ambas etapas aterrizan en una pista. En la Luna y Marte no hay: la Ship necesita patas y motores hacia abajo, unas {3.8} t en total. Solo se montan para esos viajes.","Auf der Erde landen beide Stufen auf einer Bahn. Auf Mond und Mars gibt es keine: Das Ship braucht Beine und nach unten gerichtete Triebwerke, zusammen etwa {3.8} t. Sie werden nur f\xFCr diese Reisen montiert."],elec:["Batteries","Batterie","Batteries","Bater\xEDas","Batterien"],fan:["Fan","Ventola","Turbine","Turbina","Gebl\xE4se"],srch:["Sources","Fonti","Sources","Fuentes","Quellen"],back:["Back to the main site","Torna al sito principale","Retour au site principal","Volver al sitio principal","Zur\xFCck zur Hauptseite"]},tS=Object.keys(lu);var Tp=[["Hubble: chance of reentry and options, NASA notice of 2026 (IFLScience)","https://www.iflscience.com/nasa-is-looking-for-ways-to-save-the-hubble-space-telescope-from-an-uncontrolled-reentry-and-extend-its-mission-beyond-2032-85078"],["Hubble: no servicing mission approved as of December 2026 (Futura)","https://www.futura-sciences.com/en/since-january-2022-the-hubble-space-telescope-has-dropped-about-28-miles-toward-earth-nasa-has-asked-space-companies-how-to-save-it-with-a-50-chance-of-reentry-by-december-2033_904714/"],["Cargo returned by the Space Shuttle, NASA","https://ntrs.nasa.gov/citations/19790035845"],["Cargo returned by Dragon, SpaceX","https://www.spacex.com/vehicles/dragon"],["Space Station: retirement in 2030 and vote on 2032","https://newspaceeconomy.ca/2026/12/17/house-nasa-authorization-iss-operations-2032/"],["Margins in early studies, ESA","https://sci.esa.int/documents/34375/36249/1567260131067-Margin_philosophy_for_science_assessment_studies_1.3.pdf"],["Structural factors of safety, ECSS-E-ST-32-10C","https://ecss.nl/standard/ecss-e-st-32-10c-rev-2-corr-1-structural-factors-of-safety-for-spaceflight-hardware-1-august-2019/"],["Structural factors of safety, NASA-STD-5001B","https://standards.nasa.gov/standard/nasa/nasa-std-5001"],["Launch and reentry safety, FAA, 14 CFR 450","https://www.ecfr.gov/current/title-14/chapter-III/subchapter-C/part-450/subpart-C"],["Malpensa runways","https://www.milanomalpensa-airport.com/en/airport-regulations/malpensa-airport"],["Docking ring fitted to Hubble in 2009, NASA","https://asd.gsfc.nasa.gov/archive/sm4/technology/sm4_scrs.html"],["Closing speed used by Shuttle pilots, NASA","https://ntrs.nasa.gov/citations/19890019649"],["Bremen Drop Tower, ZARM","https://www.zarm.uni-bremen.de/en/research/labs-and-test-facilities"],["Parabolic flights, arXiv 2410.14922","https://arxiv.org/pdf/2410.14922"],["SubOrbital Express, SSC Space","https://sscspace.com/news/the-microgravity-goldrush-how-sounding-rockets-are-accelerating-rd-in-the-sky/"],["Aurora flights booked, Dawn Aerospace","https://www.dawnaerospace.com/latest-news/astral-materials-microgravity-flights"],["RS-25 engine","https://en.wikipedia.org/wiki/RS-25"],["RS-2200 linear aerospike, size","https://en.wikipedia.org/wiki/RS-2200"],["Orbiter weights per area, NASA CR-182226","https://www.pdas.com/refs/cr182226.pdf"],["ATREX engine data, AIAA 2003-7028","https://doi.org/10.2514/6.2003-7028"],["Two-stage vehicle with ATREX, AIAA 2003-7027","https://doi.org/10.2514/6.2003-7027"],["Hargis, The X-20 (Dyna-Soar) Progress Report, USAF Aeronautical Systems Division",""],["Steelant and colleagues on tanks, CEAS Space Journal","https://link.springer.com/article/10.1007/s12567-023-00486-z"],["Discoverer 14 recovery, Smithsonian National Air and Space Museum","https://airandspace.si.edu/multimedia-gallery/4281hjpg"],["Genesis capsule, NASA","https://solarsystem.nasa.gov/genesismission/gm2/spacecraft/sample.html"],["Genesis parachute failure, NASA","https://science.nasa.gov/?p=106068"],["Crew time on the Space Station, University of Maryland","https://drum.lib.umd.edu/items/027b23d5-8b7d-462c-bf09-c9c5551a10c4"],["TransHab inflatable module","https://en.wikipedia.org/wiki/TransHab"],["Mars ascent, NASA 2017","https://ntrs.nasa.gov/api/citations/20170003404/downloads/20170003404.pdf"],["ICAO aerodrome reference code, SKYbrary","https://www.skybrary.aero/index.php/ICAO_Aerodrome_Reference_Code"],["Ariane 6, ESA","https://www.esa.int/Enabling_Support/Space_Transportation/Launch_vehicles/Ariane_6_overview"],["Launcher capacities compared, 2026","https://newspaceeconomy.ca/2026/06/06/how-does-starship-compare-to-falcon-9-falcon-heavy-new-glenn-vulcan-nova-and-neutron.md"],["Hermes, ESA","https://www.esa.int/About_Us/ESA_history/History_Hermes_spaceplane_1987"],["Robotic servicing of Hubble, National Research Council 2005","https://www.nap.edu/read/11169/chapter/7"],["Position of the new camera in Hubble, NASA","https://wfc3.gsfc.nasa.gov/tech"],["Shuttle robot arm (Canadarm), IEEE Canada","https://ewh.ieee.org/reg/7/millennium/canadarm/canadarm_technical.html"],["Shuttle approach and landing, NASA 1985","https://ntrs.nasa.gov/api/citations/19850008596/downloads/19850008596.pdf"],["The Space Framework, Rev. 5 (Redstar)","../content/Report_DAloisio_Framework_Rev5.pdf"]],yy=(i,e="")=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg>`,Mn=i=>yy({play:'<path d="M7 4.5v15l12-7.5z" fill="currentColor" stroke="none"/>',pause:'<path d="M8 5v14M16 5v14" stroke-width="3.4"/>',flight:'<path d="M2 19Q4 5 18 5m-4-4 5 4-5 5"/><circle cx="3" cy="19" r="2"/>',vehicles:'<path d="M12 3 9.500 11 2 17.500l8-1.500 2 3.500 2-3.500 8 1.500L14.500 11z"/>',missions:'<path d="M4 20h16M12 3v12m-5-5 5 5 5-5"/>',beyond:'<path d="M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"/>',design:'<path d="M3 16 16 3l5 5L8 21zM7 12l2 2m1-5 2 2m1-5 2 2"/>',roadmap:'<path d="M5 21V4m0 1h12l-3 4 3 4H5"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.4"/>',full:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',close:'<path d="m5 5 14 14m0-14L5 19"/>',tip:'<path d="M9 18h6m-5 3h4M12 3a6 6 0 0 0-3.500 10.900c.6.500 1 1.200 1 2V16h5v-.1c0-.8.4-1.500 1-2A6 6 0 0 0 12 3z"/>',reset:'<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>',inside:'<path d="M12 2v20M12 5H6v14h6"/><path d="M12 5h6v14h-6" stroke-dasharray="2 3"/>',legs:'<path d="M8 4h8v7H8zM8 11l-4 8m12-8 4 8M2.500 19h4m11 0h4"/>',pad:'<path d="M7 7h10a5 5 0 0 1 5 5.500c0 4-1.500 6-3.500 6S15.500 16 14.500 16h-5c-1 0-2 2.500-4 2.500S2 16.500 2 12.500A5 5 0 0 1 7 7zM7 10v4m-2-2h4"/><path d="M16 11v.1m2 2v.1" stroke-width="2.400"/>',eye:'<path d="M2 12s4-6.500 10-6.500S22 12 22 12s-4 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="2.800"/>',up:'<path d="m5 15 7-7 7 7"/>',down:'<path d="m5 9 7 7 7-7"/>',left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',fwd:'<path d="M12 20V5m-6 6 6-6 6 6"/>',bwd:'<path d="M12 4v15m-6-6 6 6 6-6"/>',rl:'<path d="M5 5v5h5M5.500 10a7.500 7.500 0 1 1-1 5"/>',rr:'<path d="M19 5v5h-5m4.500 0a7.500 7.500 0 1 0 1 5"/>',brake:'<path d="M3 15h18M8 15l3-8m2 8 3-8"/>',bolt:'<path d="m12 3 8 4.500v9L12 21l-8-4.500v-9z"/><circle cx="12" cy="12" r="3"/>',next:'<path d="m9 6 6 6-6 6"/>'}[i]);var by=Math.PI*2,My={day:1,ridge:1,light:3.7,hemi:1.05},Ap=1950,ba=1,Ma=115,cu=670,hu=Ma*Ma/2/cu,rc=Ma/hu,ac=class{constructor(e){this.W=e,this.o={},this.time=0}get(e){return this.o[e]??=(()=>{let t=au(ou[e]());return t.visible=!1,this.W.fg.add(t),t})()}reset(){for(let e in this.o)this.o[e].visible=!1;for(let e in this.W.sets)this.W.sets[e].visible=!1;this.W.cl&&(this.W.cl.visible=!1);for(let e of ru())e.set(0,0);this.W.fg.fog=this.W.noFog,this.W.floor=null,this.W.far=0,this.W.shadow=null,this.pins=[]}use(e,{x:t=0,y:n=0,z:s=0,rx:r=0,ry:a=0,rz:o=0,gear:l=0,legs:c=0,inside:h=0,skin:d=1,k:u=1}={}){let f=this.get(e);return f.visible=!0,f.scale.setScalar(u),f.position.set(t,n,s),f.rotation.set(r,a,o,"YZX"),f.gear&&(f.gear.visible=l>.02,f.gear.scale.y=l,f.legs&&(f.legs.visible=c>.02,f.legs.scale.y=c),f.inside.visible=!!h,f.children[0].visible=!!d,e==="ship"&&(f.arm.visible=!1,f.open(0),f.doors[0].visible=!0,f.bay_=0)),f}stack(e={},t={}){let n=this.use("boost",e),s=this.use("ship",{...e,...t,k:ba}),r=new D(-2+(t.dx||0),5.8+(t.dy||0),0).applyEuler(n.rotation);return s.position.copy(n.position).add(r),s.gear.visible=s.legs.visible=!1,[n,s]}jets(e,t,n=this.time){for(let s of e.jets)s.set(t,n)}airfield(e=17){let t=this.W;t.field(e),t.fg.fog=t.fogDay,t.far=6e4,t.floor=1.2,t.look({...My,sun:e===17?[.6,.5,-.62]:[-.6,.5,.62]})}names(){let e=this.W,t=e.cam.position,n=e.bearing(297.3);this.pins.push([Z("rosa"),[t.x+2e4*Math.cos(n),t.y+2e4*.112,t.z+2e4*Math.sin(n)]])}space(e={}){this.W.look({day:0,earth:.26,spin:this.time*.004+2.2,lat:.75,near:0,light:3.8,hemi:.32,...e})}high(e,t,n={}){this.W.look({day:t,earth:e,near:1,spin:2.6+this.time*.002,lat:.8,zen:1855388,hor:11127014,light:3.6,hemi:.75,...n})}clouds(e,t){let n=this.W.clouds();n.visible=t>.01;for(let s of n.children){let r=s.userData;s.position.set(((r.x-e+800)%1600+1600)%1600-800,r.y,r.z),s.material.opacity=t*.8}}lift(){let t=Math.floor(this.time/21),n=this.time%21/21,s=this.takeoff(De(.1,.86,n));return this.names(),{...s,D:De(165,195,n),az:De(-.8,-1.12,vt(n)),el:.07,hud:null,cut:t%2?"b":"a"}}takeoff(e){this.airfield();let t=e*30,n=Math.max(0,t-rc),s=t<rc?hu*t*t/2:cu+Ma*n+1.2*n*n,r=1.5*n*n,a=vt(It(t,rc-2.2,rc+2))*.155,o=1-vt(It(n,2.6,5)),[l]=this.stack({x:s+Ap,y:4.38+r,rz:a,gear:Math.max(o,.001)});return this.jets(l,.35+.65*vt(It(t,0,2))),{F:[s+Ap-2,9+r,0],D:De(150,205,vt(e)),az:De(-.8,-2.2,vt(It(e,.05,1))),el:De(.085,.17,e),hud:[[Z("speed"),st(Math.min(hu*t,Ma+n*2.4),0)+" m/s"],[Z("dist"),st(Math.min(s,cu),0)+" m"]]}}climb(e){let t=vt(e),n=De(.0012,.018,t*t),s=1-vt(It(e,.3,.92))*.86;this.high(n,s),this.clouds(this.time*260,1-It(e,.12,.34));let[r]=this.stack({rz:De(.24,.07,t),rx:Math.sin(e*5)*.04});return this.jets(r,1),{F:[0,3,0],D:De(180,150,t),az:De(2.35,3.9,e),el:De(.12,.24,t),hud:[[Z("speed"),st(Math.round(De(120,2200,Math.pow(e,1.25))/10)*10,0)+" m/s"],[Z("alt"),st(De(.4,65,Math.pow(e,1.35)),0)+" km"]]}}split(e){this.high(.018,.14);let t=vt(It(e,.12,.42)),n=Math.pow(It(e,.42,1),2),s=this.use("boost",{y:-t*9-n*44,rz:.05-t*.03-n*.12,rx:n*.75}),r=this.use("ship",{x:-2+n*330,y:5.8+t*17+n*62,rz:.05+t*.05+n*.1,k:ba});this.jets(s,1-It(e,.1,.3)),this.jets(r,vt(It(e,.4,.5)));let a=vt(It(e,.45,.95));return{F:[De(0,r.position.x*.8,a),De(5,r.position.y*.8,a),0],D:De(150,175,e)+n*90,az:De(3.9,2.7,vt(e)),el:De(.2,.12,e),hud:[[Z("speed"),st(Math.round(De(2200,2800,n)/10)*10,0)+" m/s"],[Z("alt"),st(De(65,78,n),0)+" km"]]}}home(e){if(e<.42){let t=e/.42;this.high(De(.014,.004,t),De(.3,.9,t)),this.clouds(this.time*120,It(t,.55,1));let n=this.use("boost",{rx:-.55*Math.sin(t*Math.PI),rz:-.05});return{F:[0,0,0],D:135,az:De(5.4,4.3,t),el:.26,cut:"a",hud:[[Z("mach"),st(De(3.2,.6,t),1)],[Z("alt"),st(De(40,3,t),0)+" km"]]}}return this.touch((e-.42)/.58,"boost",4.38,86,{D:150,az:[1.9,2.7]})}touch(e,t,n,s,{D:r,az:a}){this.airfield(35);let o=.6,l=11,c=e*l/o*.72,h=l*.72,d,u=0,f;if(c<h){let x=h-c;d=330-s*x,u=x*s*.052*vt(x/2.2+.05)}else{let x=c-h,g=s/6.4;d=330+s*x-g*x*x/2,s=Math.max(s-g*x,18)}f=u>.05?.075:.075*(1-It(c,h,h+1.6));let p=this.use(t,{x:d,y:n+u,rz:f,gear:1,k:t==="ship"?ba:1});return{F:[d,n+u+1,0],D:r,az:De(a[0],a[1],vt(e)),el:.1,cut:"b",hud:[[Z("speed"),st(s,0)+" m/s"],[Z("alt"),st(u,0)+" m"]],o:p}}orbit(e,t={}){this.space(t.sky);let n=this.use("ship",{}),s=t.open??vt(It(e,.08,.45));n.open(s),n.arm.visible=s>.5;let r=vt(It(e,.45,1));n.pose(.4+r*1.2+Math.sin(this.time*.35)*.12*r,De(-1.5,-.35,r),De(-.02,-1.35,r)+Math.sin(this.time*.5)*.08*r);let a=this.get("module_");return t.noModule||(a.visible=!0,a.inflate(0),a.scale.set(.86,.98,.86),a.rotation.set(0,0,Math.PI/2),a.position.set(4.4,1.35,0)),{F:[1,1.2,0],D:70,az:De(1.05,1.75,vt(e)),el:De(.38,.62,vt(e)),s:n}}station(e){this.space({spin:1.2+this.time*.004,earth:.3});let t=this.get("redstar");t.visible=!0;let n=[-16,-9,78],s=this.use("ship",{x:n[0],y:n[1],z:n[2],rx:-Math.PI/2});return s.open(1),s.arm.visible=!0,s.pose(1.2,-.5,-1.1),t.from=[n[0]+4,n[1],n[2]-8],t.count(e),{F:[-6,0,18],D:370,az:1.15,el:.24,hud:[[Z("mods"),st(Math.min(19,Math.floor(e+.02)),0)+" / 19"]]}}redstar(e){let t=this.station(De(1,19,Math.pow(Et(e/.94),1.7)));return t.az=De(.7,1.5,e),t.el=De(.1,.34,e),t.D=De(230,370,vt(e)),t}drop(e){if(e<.33){let d=e/.33,u=this.orbit(1,{open:1,noModule:1}),f=this.get("capsule");return f.visible=!0,f.scale.setScalar(1.25),f.position.set(3.75-d*d*8,De(2.1,12,vt(d)),d*d*5),f.rotation.set(.2+d*.5,0,.3*d),u.s.pose(1.5,De(-.55,-.2,d),De(-1.6,-.7,d)),{F:[1,De(2,6,d),1],D:De(40,30,d),az:De(1.7,2.1,d),el:.42,cut:"a"}}let t=this.get("capsule");if(t.visible=!0,t.scale.setScalar(1),e<.55){let d=(e-.33)/.22;return this.high(De(.05,.012,d),De(0,.35,d)),t.position.set(0,0,0),t.rotation.set(0,0,-1.15+Math.sin(this.time*3)*.05),this.fire??=(()=>{let u=new wt;return u.p=ya(u,.95,10,0,0,0,["#ff7a2e","#ffc27a","#fff3df"]),this.W.fg.add(u),u})(),this.fire.rotation.z=Math.PI+(-1.15+Math.PI/2)+Math.PI,this.fire.position.set(0,0,0),this.fire.p.g.rotation.z=0,this.fire.p.set(vt(It(d,0,.18))*(1-vt(It(d,.75,1))),this.time),{F:[-1.5,1,0],D:15,az:De(1.2,1.75,d),el:.12,cut:"b",hud:[[Z("alt"),st(De(110,30,d),0)+" km"]]}}let n=(e-.55)/.45;this.high(.0011,1,{hor:12901100}),this.clouds(this.time*24,1);let s=.56,r=this.get("chute"),a=this.get("plane");r.visible=a.visible=!0;let o=n<s?De(9,0,n/s):Math.pow(n-s,2)*60,l=n<s?-170*(1-n/s)+6:6+(n-s)*170;a.position.set(l,o+19.2,0),a.rotation.set(0,0,.03);for(let d of a.props)d.rotation.x=this.time*31;let c=vt(It(n,s,s+.1));if(c<=0)r.position.set(0,o,0),r.rotation.set(0,0,Math.sin(this.time*1.1)*.05),r.scale.set(1,1,1),t.position.set(0,o,0),t.rotation.set(0,0,0);else{let d=De(0,-1.12,c),u=l-13,f=o+12;r.scale.set(De(1,.2,c),1,De(1,.2,c)),r.rotation.set(0,0,d),r.position.set(u+Math.sin(d)*11.6,f-Math.cos(d)*11.6,0),t.position.copy(r.position),t.rotation.set(0,0,d)}let h=vt(It(n,s-.1,s+.12));return{F:[De(-2,l-9,h),o+De(9,13,h),0],D:De(46,58,n),az:De(1.15,1.9,vt(n)),el:.07,cut:"c",hud:[[Z("alt"),st(De(2600,2350,Et(n/s))+Math.max(0,n-s)*160,0)+" m"]]}}land(e){return this.touch(e,"ship",4.3,72,{D:100,az:[2,2.75]})}vehicle(e,{inside:t,legs:n,sizes:s}){let r=this.W,a={snowfinch:2.4,boost:82,ship:42,stack:82}[e],o=r.sets.studio;o.visible=!0,o.scale.setScalar(a*1.15),r.look({day:0,stars:.45,light:3.3,hemi:.95}),r.shadow=a*.75,r.floor=a*.02;let l,c={gear:n?0:1,legs:n?1:0,inside:t,skin:!t};if(e==="stack")this.stack({y:4.38,gear:1,inside:t,skin:!t}),l=4.38;else{let h=this.get(e),d=e==="ship"?ba:1;l=(n&&h.groundL?h.groundL:h.ground)*d,this.use(e,{y:l,...c,k:d})}if(e==="ship"&&t&&(this.get("ship").children[1].visible=!0),t&&(e==="boost"&&this.pins.push([Z("hyd"),[2,l+1.6,12]],[Z("oxy"),[8,l+1.8,0]]),e==="stack"&&this.pins.push([Z("hyd"),[2,8.4,16]],[Z("cargo"),[2.4,15.2,0]]),e==="ship"&&this.pins.push([Z("hyd"),[-3,l+1,5.6]],[Z("oxy"),[9.5,l-1.6,1.4]],[Z("cargo"),[7,l+2.9,0]])),s){let h=this.get("person");h.visible=!0;let d={snowfinch:[.2,0,1.75],boost:[24,0,8],ship:[15,0,8],stack:[24,0,8]}[e];if(h.position.set(...d),this.pins.push([Z("person"),[d[0],2,d[2]]]),e==="boost"||e==="stack"){let u=this.get("a380");u.visible=!0,u.position.set(-4,.05,0),this.pins.push([Z("a380"),[31,.2,0]])}}return{F:[e==="ship"?0:e==="snowfinch"?-.05:-4,l*(e==="snowfinch"?1:.9),0],D:a*(e==="ship"?1.75:1.85),az:.72+this.time*.05,el:.3}}mission(e,t){let n=this.time;if(e>4)return this.beyond(e===5?"moon":"mars");if(e===0)return this.drop(n*.055%1);if(e===2)return this.station(t);let s=this.orbit(1,{open:1,noModule:1,sky:e===4?{earth:.16,spin:2.7+n*.006}:{}}),r=s.s;this.kits();for(let a in this.kit)this.kit[a].visible=!1;return this.kitted(e,s,r,n)}kits(){if(!this.kit){this.kit={};let e=this.kit.lab=new wt;for(let c=0;c<5;c++){let h=new tt(new Bt(1.5,1.5,2.6),ye.soft);h.position.set(c*2-1.4,.75,0);let d=new tt(new Bt(.9,.06,1.7),new Xn({color:9430271,emissive:4831206,emissiveIntensity:1.3}));d.position.set(c*2-1.4,1.53,0),e.add(h,d)}let t=this.kit.sat=new wt,n=new tt(new Bt(2,2,2.4),ye.gold);t.add(n);for(let c of[1,-1]){let h=new tt(new Bt(1.7,.06,5),ye.solar);h.position.z=c*4,t.add(h)}let s=new tt(new qt(1,22,10,0,by,0,1.05),ye.bay);s.position.y=-1.8,s.rotation.x=0,t.add(s);let r=this.kit.tel=new wt,a=new tt(new St(1.05,1.05,4.2,30,1,!0),ye.bay),o=new tt(new St(1,1,.1,30),ye.metal);o.position.y=-1.7;let l=new tt(new Bt(1.6,1.4,2.6),ye.grey);l.position.y=-2.8,r.add(a,o,l);for(let c=0;c<6;c++){let h=new tt(new Bt(.8,.08,.8),[ye.gold,ye.blue,ye.orange][c%3]);h.position.set(-5.4+c%3*1.05,-2,c<3?.5:-.5),r.add(h)}for(let c in this.kit)this.kit[c].traverse(h=>{h.isMesh&&(h.castShadow=h.receiveShadow=!0)}),this.W.fg.add(this.kit[c])}}kitted(e,t,n,s){if(e===1){this.kit.lab.visible=!0,this.kit.lab.position.set(1.35,.75,0);let r=Math.sin(s*.45);return n.pose(2+r*.35,-.72+Math.sin(s*.6)*.08,-1.75+r*.12),{...t,F:[1,3,0],D:36,az:1.25+Math.sin(s*.06)*.35,el:.88}}if(e===3){let r=this.kit.sat;r.visible=!0;let a=1.55+Math.sin(s*.25)*.35;n.pose(a,-.18,-.55),n.updateMatrixWorld(!0);let c=n.arm.userData.wr.localToWorld(new D(0,1.5,0));return r.position.copy(c),r.rotation.set(.2,a,.3),{...t,F:[0,6,0],D:52,az:1.9+Math.sin(s*.05)*.3,el:.34}}return this.kit.tel.visible=!0,this.kit.tel.position.set(5.4,5,0),this.kit.tel.rotation.z=-.25+Math.sin(s*.1)*.1,n.arm.visible=!1,{...t,F:[1,2,0],D:46,az:2.2+Math.sin(s*.05)*.3,el:.52}}*ahead(){for(let e of["snowfinch","module_","person","ship","boost","capsule","redstar","plane","chute","a380"])yield this.get(e);yield this.W.clouds();for(let e of["moon","mars"])yield this.W.terrain(e);this.kits(),yield this.kit}clearKit(){if(this.kit)for(let e in this.kit)this.kit[e].visible=!1;this.fire&&this.fire.p.set(0,0)}beyond(e){let t=this.W,n=t.terrain(e);n.visible=!0,t.far=9e3,t.floor=2,t.shadow=70,this.use("ship",{y:5.4,legs:1,k:ba}).open(0),e==="moon"?t.look({day:0,earth:0,disc:[-560,190,-420],spin:1.3+this.time*.01,lat:.5,sun:[.55,.36,.62],light:4.2,hemi:.1}):(t.look({day:1,zen:11038783,hor:14725763,sun:[.55,.5,.62],light:2.9,hemi:1}),t.fg.fog=this.dust??=new Fi(14462592,160,1900));let r=this.get("person");return r.visible=!0,r.position.set(17,0,15),this.pins.push([Z("person"),[17,2.1,15]]),{F:[0,7,0],D:88,az:.95+Math.sin(this.time*.04)*.22,el:.13}}plan(e){let t=this.W;if(e===5)return{...this.land(.86),hud:null,D:120,az:.8+Math.sin(this.time*.05)*.3};if(e===6)return this.vehicle("ship",{legs:1});if(e===0){let s=this.vehicle("stack",{});t.sets.studio.visible=!0;let r=this.get("ship");return r.position.y+=9+Math.sin(this.time*.5)*2,{...s,F:[-3,12,0],D:165,el:.22}}if(e===1)return this.airfield(),this.stack({x:700,y:4.38,gear:1}),{F:[700,4,0],D:235,az:Math.PI+.35+Math.sin(this.time*.06)*.1,el:.88};if(e===2){let s=this.vehicle("ship",{inside:1}),r=this.get("ship");return{...s,D:68,el:.34}}if(e===3){t.look({day:0,stars:.5,light:3.6,hemi:1.3,sun:[-.55,.55,.5]});let s=this.use("boost",{});return this.jets(s,.35),{F:[-12,0,0],D:62,az:2.72+Math.sin(this.time*.06)*.2,el:.2}}this.space({earth:.12});let n=this.use("ship",{});return this.jets(n,1),{F:[-4,0,0],D:78,az:2.2+Math.sin(this.time*.05)*.3,el:.18}}snow(e){if(e===0)return this.first();if(e===1){let n=this.vehicle("snowfinch",{inside:1});return this.pins.push([Z("fan"),[.15,.3,.27]],[Z("rocket"),[-.12,.29,0]],[Z("elec"),[.2,.27,-.18]]),{...n,D:3,el:.5}}if(e===3){this.airfield(35);let n=Math.floor(this.time/11),s=this.time%11/11,r=405+s*s*112,a=this.use("snowfinch",{x:r,y:.1845+.055,z:5.5,gear:1});return this.W.shadow=3,{F:[r,.28,5.5],D:4.6,az:2.25+Math.sin(this.time*.08)*.35,el:.14,cut:n%2?"b":"a"}}let t=this.vehicle("snowfinch",{});return{...t,D:e===2?3.6:4.1,el:e===2?.55:.2,az:t.az+(e===2?0:2.4)}}step(){return this.high(.02,.05,{hemi:.9}),this.use("snowfinch",{rz:.12,rx:Math.sin(this.time*.3)*.25}),this.W.shadow=3,{F:[0,0,0],D:4.4,az:2.3+this.time*.05,el:.24}}first(){this.airfield(35);let e=this.time%16,t=vt(It(e,5,5.4))*(1-vt(It(e,9.6,10.2))),n=Math.floor(this.time*32/2600),s=300+this.time*32%2600,r=26+Math.sin(It(e,5,14)*Math.PI)*9;return this.use("snowfinch",{x:s,y:r,rz:.05+t*.22,rx:Math.sin(this.time*.7)*.07}).rocket.set(t,this.time),this.W.shadow=3,{F:[s-.05,r,0],D:4.7,az:2.25+Math.sin(this.time*.1)*.5,el:.3,cut:n%2?"b":"a"}}},Sa=[["f1","takeoff",15],["f2","climb",12],["f3","split",12],["f4","home",17],["f5","orbit",13],["f6","redstar",17],["f7","drop",22],["f8","land",12]];var wa=9.81,Ai=Math.PI/180,an=(i,e,t)=>i+Et(e-i,-t,t),Ea=4.3,uu=71500,Sy=439,wy=.066,Ty=.095,Ay=.82,Ey=420,Ry=Math.tan(15*Ai),Ep=Math.tan(1.5*Ai),gu=-930,Rp=210,du=3820,vu=i=>Math.max(0,(Ey-i)*Ep+(Ry-Ep)*Rp*Math.log1p(Math.exp(Et((gu-i)/Rp,-30,30)))),cc=class{constructor(e){Object.assign(this,{id:"land",x:-3400,y:vu(-3400),z:e*80,v:112,ga:-15*Ai,ps:-e*.012,ph:0,n:1,brk:0,t:0,gear:0,touch:null,res:null,end:0,rings:0,eye:.35})}step(e,t){for(let n=Math.min(e,.1);n>1e-6;n-=.02)this.one(Math.min(n,.02),t)}one(e,t){this.t+=e;let n=this,s=u=>t.has(u)?1:0;if(n.ph=an(n.ph,s("r")-s("l")?(s("r")-s("l"))*24*Ai:Et(-n.ps*2.6,-.4,.4),e*.9),n.brk=an(n.brk,s("b"),e*2.5),n.gear=an(n.gear,n.y<110?1:0,e*.5),n.touch){n.end+=e,n.v=Math.max(0,n.v-3.2*e),n.ga=0,n.y=0,n.ps=Et(n.ps+(s("r")-s("l"))*.03*e,-.1,.1),!s("r")&&!s("l")&&(n.ps=an(n.ps,Et(-n.z*.004,-.04,.04),e*.05)),n.ph=0,n.x=Math.min(n.x+n.v*e,du+60),n.z+=n.v*Math.sin(n.ps)*e;return}let r=.5*1.225*n.v*n.v*Sy,a=r*Ay/(uu*wa),o=Math.cos(n.ga)/Math.cos(n.ph),l=o+(s("u")-s("d"))*.55;n.n+=(l-n.n)*Math.min(1,e/.3);let c=Et(n.n,-.2,a);n.cl=c*uu*wa/r,n.slow=a<o*1.06;let h=r*(wy+Ty*n.cl*n.cl*(n.y<20?.75:1)+.045*n.brk+.012*n.gear)/uu;n.v+=(-h-wa*Math.sin(n.ga))*e,n.ga+=wa/n.v*(c*Math.cos(n.ph)-Math.cos(n.ga))*e,n.ps+=wa*c*Math.sin(n.ph)/(n.v*Math.cos(n.ga))*e;let d=n.x;n.x+=n.v*Math.cos(n.ga)*Math.cos(n.ps)*e,n.z+=n.v*Math.cos(n.ga)*Math.sin(n.ps)*e,n.y+=n.v*Math.sin(n.ga)*e;for(let u of lc)d<u&&n.x>=u&&Math.hypot(n.z,n.y-vu(u))<36&&n.rings++;if(n.y<=0){n.y=0;let u={sink:-n.v*Math.sin(n.ga),v:n.v,x:n.x,z:n.z,stop:n.x+n.v*n.v/6.4};n.touch=u,n.res=u.x<-100?"short":Math.abs(u.z)>28?"off":u.sink>6?"hard":u.stop>du?"long":u.sink>3?"firm":u.sink<=1.5&&Math.abs(u.z)<=5&&u.x<1200?"perfect":"good"}else n.x>du&&(n.touch={sink:0,v:n.v,x:n.x,z:n.z,stop:1e9},n.res="long",n.end=3)}get over(){return this.touch&&this.end>3.2}get cue(){let e=this;return e.touch?e.res==="perfect"||e.res==="good"||e.res==="firm"?"q5":"":e.slow?"q4":e.y<20&&e.ga<-.6*Ai?"q3":e.x>gu-330&&e.ga<-4*Ai?"q2":Math.abs(e.z+e.ps*700)>30&&e.x>-3100?e.z>0?"q6":"q7":e.x<gu-330?"q1":""}get rows(){let e=this.touch;return[["ts",st(e.sink,1)+" m/s"],["tz",st(Math.abs(e.z),0)+" m"],["speed",st(e.v,0)+" m/s"],["rings",this.rings+" / "+lc.length]]}hud(){let e=this;return[[Z("speed"),st(e.v,0)+" m/s"],[Z("alt"),st(e.y,0)+" m"],[Z("sink"),st(Math.max(0,-e.v*Math.sin(e.ga)),0)+" m/s"]]}view(e,t){let n=this,s=e.W,r=n.touch?.13*(1-vt(It(n.end,0,2))):n.ga+Et((n.cl??.3)/3.2,-.05,.32);e.airfield(35);let a=e.use("ship",{x:n.x,y:n.y+Ea,z:n.z,rx:n.ph,ry:-n.ps,rz:r,gear:Math.max(n.gear,.001)});s.shadow=60;let o=Pp(s);if(o.visible=!n.touch,o.children.forEach((c,h)=>{let d=lc[h]-n.x;c.visible=d>-20,c.material.opacity=.95*Et((d+20)/120)*Et((2300-d)/1100,.2,1)}),n.eye+=((n.touch?.11:Et(-n.ga+.1,.07,.42))-n.eye)*.06,n.mark=t&&!n.touch?[n.x+1500*Math.cos(n.ga)*Math.cos(n.ps),n.y+Ea+9+1500*Math.sin(n.ga),n.z+1500*Math.cos(n.ga)*Math.sin(n.ps)]:null,!t)return{F:[n.x,n.y+Ea+2,n.z],D:105,az:Math.PI+.55+Math.sin(e.time*.09)*.35,el:.34,near:9};let l=s.w<s.h;return{F:[n.x,n.y+Ea+(l?15:11),n.z],D:l?84:100,az:Math.PI+n.ps*.8,el:n.eye,near:9,dx:0,dy:l?-.1:-.03,hud:n.hud()}}},lc=[-3e3,-2600,-2200,-1800,-1400,-1e3,-600,-200],Cy;function Pp(i){return Cy??=(()=>{let e=new wt;for(let t of lc){let n=new tt(new qn(33,.8,8,64).rotateY(Math.PI/2),new xn({color:16769280,transparent:!0,fog:!1,depthWrite:!1}));n.position.set(t,vu(t)+Ea,0),e.add(n)}return i.fg.add(e),i.sets.rings=e,e})()}var Iy=30,fu=2.2,pu=.15,Py=.08,Cp=.4,oc=new vn().setFromAxisAngle(new D(0,0,1),Math.PI/2),mu=new vn,Ly=new D(1,0,0),hc=class{constructor(e){Object.assign(this,{id:"dock",p:[Iy,-3.2*e,4.6*e],v:[-.1,.05*e,0],r:.42*e,w:0,t:0,jet:0,bumps:0,msg:0,res:null,end:0,ph:0,J:[0,0,0,0]})}get ok(){return{pos:Math.hypot(this.p[1],this.p[2])<(this.p[0]>fu?.35:.2),rot:Math.abs(this.r)<5*Ai}}step(e,t){for(let n=Math.min(e,.1);n>1e-6;n-=.02)this.one(Math.min(n,.02),t)}one(e,t){let n=this,s=x=>t.has(x)?1:0,r=n.p,a=n.v;if(n.msg=Math.max(0,n.msg-e),n.res){if(n.end+=e,n.res==="away"||n.res==="hit")for(let x=0;x<3;x++)r[x]+=a[x]*e;else{for(let x=0;x<3;x++)r[x]=an(r[x],0,e*.08);n.r=an(n.r,0,e*.06)}return}n.t+=e;let o=[s("b")-s("f"),s("u")-s("d"),s("l")-s("r")],l=[.22,.2,.2],c=[1.4,.7,.7];n.J=[...o,s("rl")-s("rr")],(o.some(Boolean)||n.J[3])&&(n.jet+=e);let h=Math.cos(n.r),d=Math.sin(n.r),u=[o[1]*h-o[2]*d,o[1]*d+o[2]*h];o[1]=u[0],o[2]=u[1];for(let x=0;x<3;x++)a[x]=Math.abs(o[x])>1e-6?Et(a[x]+o[x]*l[x]*e,-c[x],c[x]):x?an(a[x],0,.05*e):a[x],r[x]+=a[x]*e;n.w=n.J[3]?Et(n.w+n.J[3]*.25*e,-.3,.3):an(n.w,0,.12*e),n.r=Et(n.r+n.w*e,-1.2,1.2);let f=n.ok,p=-a[0];if(r[0]<=fu&&!(f.pos&&f.rot)&&p>0){if(p>Cp)return n.out("hit");n.bump("q22"),r[0]=fu+.01,a[0]=Math.max(.12,p*.5)}if(r[0]<=0){if(p>Cp)return n.out("hit");p>pu?(n.bump("q23"),r[0]=.01,a[0]=p*.6):(n.sp=p,n.off=Math.hypot(r[1],r[2]),r[0]=0,n.res=p<=Py&&!n.bumps?"soft":"held")}(r[0]>62||Math.hypot(r[1],r[2])>30)&&n.out("away")}out(e){this.res=e,this.sp=Math.max(0,-this.v[0]),this.off=Math.hypot(this.p[1],this.p[2]),e==="hit"&&(this.v[0]=.5,this.v[1]=.1)}bump(e){this.bumps++,this.msg=2.2,this.why=e}get over(){return this.res&&this.end>(this.res==="soft"||this.res==="held"?3.6:1.8)}get cue(){let e=this,t=e.p[0],n=-e.v[0],s=e.ok;return e.res?e.res==="soft"||e.res==="held"?"q24":"":e.msg>0?e.why:n>Math.max(pu,t*.09)+.02&&t<16?"q21":s.pos?s.rot?t<3&&n>pu?"q21":"q19":"q11":t<7&&n>.05?"q25":"q18"}get rows(){return[["vcl",st(this.sp??0,2)+" m/s"],["tz2",st(this.off??0,2)+" m"],["time",st(this.t,0)+" s"],["jets",st(this.jet,0)+" s"],["bumps",""+this.bumps]]}hud(){let e=this;return[[Z("dist2"),st(Math.max(0,e.p[0]),1)+" m"],[Z("vcl"),st(-e.v[0],2)+" m/s"],[Z("time"),st(e.t,0)+" s"]]}gauge(){if(this.res)return null;let e=this.ok,t=Math.cos(this.r),n=Math.sin(this.r),[s,r,a]=this.p;return{x:r*n-a*t,y:r*t+a*n,r:this.r,d:Math.max(0,s),pos:e.pos,rot:e.rot}}view(e,t){let n=this,s=e.W,r=yu(e);e.space({earth:.16,spin:2.7+e.time*.006,sun:[.12,.55,.8]});let a=e.use("ship",{});a.open(1),a.arm.visible=!1,r.bench(!1),r.g.visible=!0,r.g.quaternion.copy(oc),r.g.position.set(1.1-.2,.85,0).applyQuaternion(oc);let o=t||n.res?n.p:[11+Math.sin(e.time*.25)*2,0,0],l=t||n.res?n.r:0,c=new D(.2,0,0).applyQuaternion(oc);if(mu.setFromAxisAngle(Ly,l),a.quaternion.copy(mu).multiply(oc),a.position.set(...o).sub(c.applyQuaternion(mu)),s.shadow=17,r.jet(n.J,a,e.time,t&&!n.res),!t)return{F:[2.5,1,0],D:66,az:2+Math.sin(e.time*.07)*.35,el:.24};let h=s.w<s.h,d=o[0];if(n.behind||n.res&&n.end>.35||n.t<1.8)return{F:[d*.45,o[1]*.4,o[2]*.4],D:(h?74:52)+d*1,az:1.95,el:.22,dx:0,dy:h?-.06:0,cut:"a",hud:n.hud()};let f=Math.max(d+2.4,3.5);return a.visible=!1,{F:[f-8,o[1],o[2]],D:8,az:0,el:0,roll:l,k:h?1.0001:0,near:.05,dx:0,dy:h?-.07:-.05,cut:"b",hud:n.hud()}}},Ip={x:-.9,y:2},Ra=3.9,ps=.28,Dy=1.7,_u=1.27,Ta=_u+Dy+ps,Aa=_u+ps+.03,Yn=[5.6+ps,2.35,0],xu=30*Ai,uc=class{constructor(e){Object.assign(this,{id:"fix",p:[7.1,4.7,1.25*e],v:[0,0,0],r:-.25*e,w:0,ph:0,t:0,bumps:0,tq:0,res:null,end:0,msg:0,near:0,grip:0,hold:!1,turn:0})}get T(){return this.ph?[Aa,Ra,0]:Yn}get tr(){return this.ph?0:xu}err(){let e=this.T,t=this.p;return{y:t[1]-e[1],z:t[2]-e[2],x:t[0]-(this.ph===1?Ta:e[0]),r:this.r-this.tr}}get ok(){let e=this.err(),t=this.ph?[.11,6]:[.13,8];return{pos:Math.hypot(e.y,e.z)<t[0],rot:Math.abs(e.r)<t[1]*Ai}}step(e,t){for(let n=Math.min(e,.1);n>1e-6;n-=.02)this.one(Math.min(n,.02),t)}one(e,t){let n=this,s=p=>t.has(p)?1:0;if(n.ph<3)n.t+=e;else{n.end+=e,n.grip=an(n.grip,0,e*1.2),n.end>.8&&(n.p[0]=an(n.p[0],4.4,e*.6));return}n.msg=Math.max(0,n.msg-e);let r=n.ph===1,a=r?.75:1.1,o=r?.5:.6,l=n.p,c=n.v;if(n.ph===2){s("t")?(n.hold=!0,n.tq+=e/3.4,n.turn+=e*5,n.tq>1.06&&(n.tq=.4,n.hold=!1,n.bump("q13"),t.delete("t"))):n.hold&&(n.hold=!1,n.tq>=.8&&n.tq<=1&&(n.ph=3,n.res=n.bumps?"done":"clean"));return}let h=r&&l[0]<Ta-.02,d=[s("b")-s("f"),h?0:s("u")-s("d"),h?0:s("l")-s("r")];for(let p=0;p<3;p++)c[p]=an(c[p],d[p]*o,a*e),l[p]+=c[p]*e;n.w=an(n.w,h?0:(s("rl")-s("rr"))*.55,e*1.6),n.r=Et(n.r+n.w*e,-1.4,1.4),l[0]=Math.min(l[0],8.2),l[1]=Et(l[1],1.7,8.2),l[2]=Et(l[2],-2.8,2.8);let u=n.err(),f=n.ok;r?h?(l[1]=an(l[1],Ra,e*.12),l[2]=an(l[2],0,e*.12),n.r=an(n.r,0,e*.1),l[0]<=Aa&&(l[0]=Aa,l[1]=Ra,l[2]=0,n.r=0,n.v=[0,0,0],n.ph=2)):u.x<0&&!(f.pos&&f.rot)&&(c[0]<-.12&&n.bump("q12"),l[0]=Ta,c[0]=Math.max(c[0],.12)):u.x<.05&&(f.pos&&f.rot?(n.ph=1,n.v=[0,0,0],n.w=0,n.msg=0):(c[0]<-.12&&n.bump("q12"),l[0]=Yn[0]+.05,c[0]=Math.max(c[0],.12))),n.grip=an(n.grip,r?1:Et(1-Math.hypot(u.x,u.y,u.z)/.5)*.7,e*2)}bump(e){this.bumps++,this.msg=2,this.why=e}get over(){return this.ph===3&&this.end>5.5}get cue(){let e=this;return e.msg>0?e.why:e.ph===0?e.ok.pos&&!e.ok.rot?"q11":"q8":e.ph===1?e.p[0]<Ta?"q10":e.ok.pos&&!e.ok.rot?"q11":"q9":e.ph===2?"q14":"q15"}get rows(){return[["time",st(this.t,0)+" s"],["bumps",""+this.bumps]]}hud(){return[[Z("stepn"),Math.min(3,this.ph+1)+" / 3"],[Z("time"),st(this.t,0)+" s"],[Z("bumps"),""+this.bumps]]}gauge(){if(this.ph>1)return null;let e=this.err(),t=this.ok;return{x:-e.z,y:e.y,r:e.r,d:this.ph&&this.p[0]<Ta?this.p[0]-Aa:Math.max(0,e.x),pos:t.pos,rot:t.rot}}view(e,t){let n=this,s=e.W,r=yu(e);e.space({earth:.16,spin:2.7+e.time*.006});let a=e.use("ship",{});a.open(1),a.doors[0].visible=!t,s.shadow=11,r.bench(!0),r.jet(null),r.g.quaternion.identity(),r.g.visible=!0;let o=n.p,l=n.ph>=1,c=r.cam,h=[1.1,.85,0],d=m=>({...m,F:m.F.map((_,b)=>_+h[b])});r.g.position.set(...h),n.ph>=2?(c.position.set(Aa-ps,Ra,0),c.rotation.x=0):l?(c.position.set(o[0]-ps,o[1],o[2]),c.rotation.x=n.r):(c.position.set(Yn[0]-ps,Yn[1],Yn[2]),c.rotation.x=xu),r.robot(o,n.r,n.grip,n.ph===2,n.turn),r.door.rotation.z=-vt(It(n.end,1.2,4))*1.9,r.slot.visible=n.ph<2,r.glow.material.opacity=n.ph===1?.55+.3*Math.sin(e.time*4):.12;let u=n.T;if(!t)return d({F:[2.6,4.6,0],D:29,az:.75+Math.sin(e.time*.07)*.4,el:.3});let f=s.w<s.h;if(n.ph===3){let m=vt(It(n.end,.6,4));return d({F:[De(1.8,.5,m),De(4,7.2,m),0],D:De(9,31,m),az:.7+m*.35,el:.26,dx:0,dy:f?-.06:0,hud:n.hud()})}let p=f?.2:.42,x=Math.hypot(o[0]-u[0],o[1]-u[1],o[2]-u[2]);n.dist=De(n.dist??x,x,.05),n.side=an(n.side??0,n.behind?1:0,.03);let g=vt(n.side);return d({F:[De(o[0],u[0],p)-(n.ph===2?.2:.3)*(1-g),De(o[1],u[1],p)+.35,De(o[2],u[2],p)],D:(5.6+n.dist*.95)*De(1,1.05,g),az:De(.62,.03,g),el:De(n.ph?.34:.46,.32,g),dx:0,dy:f?-.1:-.02,hud:n.hud()})}};function Ny(){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),n=9,s=()=>(n=n*16807%2147483647)/2147483647;t.fillStyle="#808080",t.fillRect(0,0,512,512);for(let a=0;a<900;a++){let o=s()*512,l=s()*512,c=8+s()*34,h=s()*255|0;t.fillStyle=`rgba(${h},${h},${h},.22)`,t.beginPath();for(let d=0;d<3+s()*2;d++){let u=d*1.9+s();t.lineTo(o+Math.cos(u)*c,l+Math.sin(u)*c*.7)}t.fill()}let r=new yn(e);return r.wrapS=r.wrapT=_n,r.repeat.set(4,2),r.anisotropy=4,r}var Fy;function yu(i){return Fy??=(()=>{let e=new wt;i.W.fg.add(e),i.W.sets.hubble=e;let t=(se,Te,Y,le={})=>new Xn({color:se,roughness:Te,metalness:Y,...le}),n=Ny(),s=t(11450305,.24,1,{bumpMap:n,bumpScale:2.2,envMapIntensity:1.7}),r=t(9279395,.3,1,{bumpMap:n,bumpScale:1.6,envMapIntensity:1.6}),a=t(15778841,.5,.1),o=t(1316636,.7,.2),l=t(16053750,.5,.05),c=t(13146698,.35,.75),h=t(9279394,.45,.4),d=t(661552,.12,.6,{emissive:1194618,emissiveIntensity:.5}),u=(se,Te,Y,le=0,fe=0,Ee=0)=>{let pe=new tt(Te,Y);return pe.position.set(le,fe,Ee),pe.castShadow=pe.receiveShadow=!0,se.add(pe),pe},f=(se,Te,Y)=>new Bt(se,Te,Y),p=(se,Te,Y,le=40,fe=!1)=>new St(se,Te,Y,le,1,fe),x=new D(0,1,0),g=new D,m=new D,_=(se,Te,Y)=>{g.set(...Te),m.set(...Y);let le=g.distanceTo(m);se.position.copy(g).lerp(m,.5),se.quaternion.setFromUnitVectors(x,m.sub(g).divideScalar(le||1)),se.scale.set(1,le,1)},b=new wt;b.position.set(Ip.x,Ip.y,0),e.add(b),u(b,p(1.5,1.7,2.4),h,0,-1.2,0),u(b,p(2.1,2.1,3.6,56),s,0,1.8,0),u(b,p(2.12,2.12,.1,56),r,0,3.6,0),u(b,p(2.1,2.1,1.5,12),r,0,4.4,0),u(b,p(1.55,2.05,.35,48),s,0,5.3,0),u(b,p(1.53,1.53,7.7,48,!0),s,0,9.3,0).material=t(11450305,.24,1,{side:gt,bumpMap:n,bumpScale:2.2,envMapIntensity:1.7}),u(b,p(1.46,1.46,.05,48),o,0,7.2,0);for(let se=0;se<4;se++)u(b,new qn(1.55,.035,6,56).rotateX(Math.PI/2),r,0,6.2+se*2.1,0);for(let se=0;se<12;se++){let Te=(se+.5)/12*Math.PI*2;u(b,f(.03,1.25,.8),s,Math.cos(Te)*2.06,4.4,Math.sin(Te)*2.06).rotation.y=-Te}for(let se of[.75,2.2,-.75,-2.2])u(b,f(.05,2.7,.05),a,Math.cos(se)*2.2,1.8,Math.sin(se)*2.2);for(let se of[1,-1]){u(b,p(.07,.07,1.7,10).rotateX(Math.PI/2),h,0,6.3,se*2.3);let Te=u(b,f(.07,7.1,2.5),new Xn({color:1916806,roughness:.35,metalness:.5}),0,6.3,se*4.35);for(let Y=-3;Y<=3;Y++)u(Te,f(.09,.05,2.5),c,0,Y*1,0);u(Te,f(.09,7.1,.06),c)}for(let se of[1,-1])u(b,p(.04,.04,1.8,8).rotateZ(Math.PI/2),h,se*2.2,7.6,.6),u(b,p(.62,.62,.08,30).rotateZ(Math.PI/2),l,se*3.1,7.6,.6);let y=new wt;y.position.set(-1.55,13.17,0),b.add(y),u(y,p(1.56,1.56,.09,48),s,1.55,0,0);let A=new wt;A.position.set(_u,Ra,0),e.add(A);let M=1.95,v=.9;u(A,f(.6,.09,M+.32),h,-.28,v/2+.09,0),u(A,f(.6,.09,M+.32),h,-.28,-v/2-.09,0);for(let se of[1,-1])u(A,f(.6,v+.1,.09),h,-.28,0,se*(M/2+.09));let S=u(A,f(.02,v+.08,M+.1),o,-.02,0,0),I=new tt(new ct().setFromPoints([]),new xn),E=new xn({color:16769280,transparent:!0,opacity:.5,depthWrite:!1}),C=new wt;A.add(C);for(let[se,Te,Y,le]of[[.05,M+.3,v/2+.09,0],[.05,M+.3,-v/2-.09,0]])C.add(Object.assign(new tt(f(.03,se,Te),E)).translateY(Y).translateX(.04));for(let se of[1,-1])C.add(new tt(f(.03,v+.2,.05),E).translateZ(se*(M/2+.12)).translateX(.04));I.material=E;let L=new wt;L.position.set(Yn[0]-ps,Yn[1],0),L.rotation.x=xu,e.add(L),u(L,f(1.5,.07,1.7),h,-.95,-.5,0);for(let se of[1,-1])u(L,f(1.5,.5,.06),h,-.95,-.27,se*1.02);for(let se of[-1.75,-.7])u(e,f(.12,2.6,.12),h,Yn[0]+se,Yn[1]-1.95,-.28);for(let se of[-1.75,-.7])u(e,f(.12,1.7,.12),h,Yn[0]+se,Yn[1]-1.75,.62);let P=new wt;e.add(P);{let se=new dn([[-.42,.82],[.42,.82],[.42,-.82],[-.42,-.82]].map(Y=>new re(...Y)));u(P,new St(1.3,.86,1.58,4,1).rotateY(Math.PI/4).rotateZ(-Math.PI/2),l,-.86,0,0).scale.set(1,.48,1.02),u(P,f(.1,.88,1.92),s,-.04,0,0),u(P,f(.16,.5,.62),o,-1.62,0,0);for(let Y of[1,-1]){for(let le of[.13,-.13])u(P,f(.2,.04,.04),a,.1,le,Y*.4);u(P,f(.05,.32,.05),a,.2,0,Y*.4)}u(P,p(.15,.15,.02,28).rotateZ(Math.PI/2),o,.02,.26,0),u(P,f(.03,.24,.025),l,.022,.26,0),u(P,f(.03,.025,.24),l,.022,.26,0),u(P,p(.06,.06,.08,6).rotateZ(Math.PI/2),c,.05,-.24,0)}let k=6.4,O=7,V=[8.7,2.75,-2.3],B=[u(e,p(.19,.19,1,20),l),u(e,p(.17,.17,1,20),l),u(e,p(.13,.13,1,16),h)],j=[.3,.27,.24].map(se=>u(e,new qt(se,20,14),h));u(e,p(.3,.38,.9,24),h,V[0],V[1]-.45,V[2]);let H=new wt;e.add(H),u(H,f(.42,.52,.78),l,1.42,0,0),u(H,f(.1,.4,.6),o,1.18,0,0),u(H,p(.13,.13,.34,16).rotateZ(Math.PI/2),h,1.72,0,0),u(H,p(.07,.07,.22,12),h,1.4,.36,0);let Q=u(H,new Wn(.17,.2,6,18).rotateX(Math.PI/2),c,1.36,.58,0);for(let se of[1,-1])u(H,p(.065,.065,.1,18).rotateZ(Math.PI/2),o,1.2,.6,se*.11),u(H,p(.05,.05,.11,18).rotateZ(Math.PI/2),d,1.19,.6,se*.11);let me=[1,-1].map(se=>({d:se,u:u(H,p(.085,.085,1,14),l),f:u(H,p(.07,.07,1,14),c),j:[u(H,new qt(.13,16,12),h),u(H,new qt(.11,16,12),h),u(H,new qt(.09,16,12),h)],h:(()=>{let Te=new wt;return H.add(Te),u(Te,f(.12,.12,.16),o,.1,0,0),Te.a=u(Te,f(.17,.035,.09),h,-.03,.09,0),Te.b=u(Te,f(.17,.035,.09),h,-.03,-.09,0),Te})()})),G=(se,Te,Y)=>se.map((le,fe)=>le+(Te[fe]-le)*Y),K=(se,Te,Y,le,fe)=>{H.position.set(...se),H.rotation.x=Te;let Ee=[se[0]+1.88,se[1],se[2]],pe=[Ee[0]+.5,Ee[1]+.35,Ee[2]-.35],Ge=new D(...V),Ne=new D(...pe).sub(Ge),it=Et(Ne.length(),.8,k+O-.02);Ne.normalize();let at=(k*k-O*O+it*it)/(2*it),yt=Math.sqrt(Math.max(0,k*k-at*at)),F=new D(.25,1,-.75).addScaledVector(Ne,-new D(.25,1,-.75).dot(Ne)).normalize(),zt=Ge.clone().addScaledVector(Ne,at).addScaledVector(F,yt).toArray();_(B[0],V,zt),_(B[1],zt,pe),_(B[2],pe,Ee),j[0].position.set(...V),j[1].position.set(...zt),j[2].position.set(...pe);for(let qe of me){let Tt=[1.38,.05,qe.d*.5],ge=le&&qe.d<0,Pt=ge?[.02,-.24,-.02]:[0,0,qe.d*.4],We=[Pt[0]+.17,Pt[1],Pt[2]],$e=G(Tt,We,.5);$e[2]+=qe.d*(ge?.62:.34),$e[1]-=.22,_(qe.u,Tt,$e),_(qe.f,$e,We),qe.j[0].position.set(...Tt),qe.j[1].position.set(...$e),qe.j[2].position.set(...We),qe.h.position.set(...Pt),qe.h.rotation.x=ge?fe:0;let R=ge?.055:De(.13,.055,Y)*1;qe.h.a.position.y=R,qe.h.b.position.y=-R,qe.h.a.rotation.x=qe.h.b.rotation.x=0}},z=new wt;z.position.set(0,-2.42,0),b.add(z),u(z,new qn(.92,.1,12,48).rotateX(Math.PI/2),c,0,-.1,0);for(let se=0;se<3;se++){let Te=se/3*Math.PI*2+.5;u(z,f(.12,.34,.4),h,Math.cos(Te)*.92,-.12,Math.sin(Te)*.92).rotation.y=-Te}u(z,p(.62,.62,.05,40),o,0,-.03,0),u(z,f(.9,.03,.07),l,0,-.07,0),u(z,f(.07,.03,.9),l,0,-.07,0),u(z,p(.05,.05,.42,12),a,0,-.26,0);let J=new wt;u(J,new qn(.92,.1,12,48).rotateX(Math.PI/2),c,0,0,0),u(J,p(.98,1.15,.5,40),h,0,-.35,0),i.get("ship").getObjectByName("bay").add(J),J.position.set(.2,-1.07,0);let oe=new xn({color:14674687,transparent:!0,opacity:.55,depthWrite:!1,blending:Si}),we=[];for(let se=0;se<8;se++){let Te=new tt(new Hr(.55,3.4,14,1,!0).translate(0,-1.7,0),oe);Te.visible=!1,i.get("ship").add(Te),we.push(Te)}let de=(se,Te,Y)=>{se.visible=!0,se.position.set(...Te),se.quaternion.setFromUnitVectors(new D(0,-1,0),new D(...Y))},Le=(se,Te,Y,le)=>{for(let Ge of we)Ge.visible=!1;if(!se||!le)return;let fe=.75+.25*Math.sin(Y*50);oe.opacity=.5*fe;let Ee=0,pe=(Ge,Ne)=>{Ee<8&&de(we[Ee++],Ge,Ne)};if(se[0]<0)for(let Ge of[9,-9])pe([2,-1.6,Ge],[0,-1,0]);if(se[0]>0)for(let Ge of[9,-9])pe([2,1.9,Ge],[0,1,0]);if(se[1]&&pe([se[1]>0?-9:13,.6,0],[-se[1],0,0]),se[2]&&pe([4,.6,-se[2]*8],[0,0,-se[2]]),se[3])for(let Ge of[1,-1])pe([Ge*7,.8,Ge*se[3]*4],[0,0,-Ge*se[3]])},Ct=e.children.filter(se=>se!==b&&se!==A);return{g:e,cam:P,robot:K,door:y,slot:S,glow:I,bench:se=>{for(let Te of Ct)Te.visible=se},jet:Le}})()}function*Lp(i){yield yu(i),yield Pp(i.W)}var Iu=[cc,hc,uc],ft=i=>document.querySelector(i),Pa=matchMedia("(prefers-reduced-motion:reduce)").matches,te={mode:"home",i:0,u:0,play:!1,inside:!1,legs:!1,sizes:!1,az:0,el:0,zoom:1,more:!1,game:null},Tu=["stack","snowfinch","boost","ship"],Dp={stack:"Fulvus",snowfinch:"Snowfinch",boost:"Fulvus Boost",ship:"Fulvus Ship"},Uy=["snowfinch","flight","vehicles","missions","why","design","roadmap","play"],zp={snowfinch:5,flight:8,vehicles:4,missions:7,why:2,design:7,roadmap:1,play:3},Oy={snowfinch:"snow",why:"whyn",play:"gm"},By={snowfinch:"vehicles",vehicles:"inside",why:"tip",play:"pad"},dc=i=>Z(Oy[i]??i),zy=new Set,xt,Kt,Ri=!0,bu=0,fc="",ky=i=>i.replace(/\n/g,"<br>"),gs=(i,e,t="")=>`<button data-a="${i}" ${t}>${e}</button>`,Ca=(i,e,t)=>`<button class="lk" data-a="${i}">${Mn(e)}${t}</button>`,Mu=i=>`<dl>${i.map(([e,t])=>`<div><dt>${Z(e)}</dt><dd>${t}</dd></div>`).join("")}</dl>`,pc=i=>`<details ${te.more?"open":""}><summary>${Z("tech")}</summary><p>${Z(i)}</p></details>`,Np={stack:()=>[["mass",st(1300,0)+" t"],["payload","6 t"],["tov","115 m/s"],["runstop",st(3100,0)+" m"],["lh2","140 t"],["crew",Z("nobody")]],snowfinch:()=>[["span",st(2.2)+" m"],["mass","15 kg"],["engines",Z("fansn")],["rocket",Z("hybrid")],["minv","20 m/s"],["status",Z("indesign")]],boost:()=>[["span",st(79.8)+" m"],["wing",st(1501,0)+" m\xB2"],["engines",Z("engn")],["prop","710 t"],["status",Z("vision")]],ship:()=>[["span",st(40.1)+" m"],["height","7 m"],["sepmass","350 t"],["empty","74 t"],["payload","6 t"],["bay",`${st(4.4)} \xD7 ${st(4.4)} \xD7 11 m`],["landv","72 m/s"]]},hr=(i,e,t)=>`<div class="tabs" role="group">${e.map((n,s)=>gs(i+":"+s,n,`class="${s===t?"on":""}" aria-pressed="${s===t}"`)).join("")}</div>`;function ur(i,e,{lim:t,hi:n,d:s=1}={}){let r=i.map(c=>c[1]),a=Math.min(0,...r),o=Math.max(t??0,...r),l=c=>(c-a)/(o-a)*100;return`<div class="ch">${i.map(([c,h],d)=>`<div class="${d===n?"hi":h<0?"neg":""}"><span>${c}</span><b>${st(h,s)} ${e}</b><i><u style="left:${Math.min(l(h),l(0))}%;width:${Math.abs(l(h)-l(0))}%"></u>${t?`<s style="left:${l(t)}%"></s>`:a<0?`<s style="left:${l(0)}%"></s>`:""}</i></div>`).join("")}</div>`}var ms=i=>`<p class="cap">${Z(i)}</p>`,Gy={0:()=>`<p class="cap">${Z("d1c")}</p>`+ur([["c1",-27.4],["c2",-65.8],["c3",-19.7],["c4",-48],["c5",13],["c6",45]].map(([i,e])=>[Z(i),e]),"t")+`<p class="cap">${Z("d1n")}</p>`,1:()=>`<p class="cap">${Z("d2c")}</p>`+ur([["r1",150],["r2",121],["r3",108],["r4",96]].map(([i,e])=>[Z(i),e]),"m/s",{lim:115,hi:2})+`<p class="cap">${Z("d2n")}</p>`,2:()=>`<p class="cap">${Z("d3t")}</p>`,3:()=>`<p class="cap">${Z("d4t")}</p>`,4:()=>`<p class="cap">${Z("d5c")}</p>`+ur([["Ariane 62",1.7],["Ariane 64",4.5],[Z("exp"),4.9],["Vulcan VC6",6.1],["New Glenn",11.6]],"t")+`<p class="cap">${Z("d5n")}</p>`,5:()=>`<ul class="rules">${[1,2,3,4].map(i=>`<li>${Z("e"+i)}</li>`).join("")}</ul>`,6:()=>""},Vy={home:()=>`<h1>${ky(Z("homeh"))}</h1><p class="ask">${Z("homeq")}</p><details class="dt" ${te.more?"open":""}><summary>${Z("need")}</summary><div class="needs">${[["b1",0],["b4",3],["b2",1],["b3",2]].map(([i,e])=>gs("miss:"+e,`<b>${Z(i+"n")}</b><span><i>${Z(i)}</i>${Z(i+"p")}</span>`)).join("")}</div></details><div class="row"><button class="go" data-a="start">${Mn("play")}${Z("start")}</button>${Ca("go:play","pad",Z("hland"))}${Ca("try:1","pad",Z("hdock"))}</div><p class="by">${Z("concept")} \xB7 ${Z("by")} <a href="../">Giovanni Nicola D\u2019Aloisio</a> \xB7 <a href="../">${Z("back")}</a></p>`,snowfinch:()=>{let i="w"+(te.i+1),e={0:()=>Mu(Np.snowfinch())+ms("w1c"),1:()=>"",2:()=>ms("w3c")+ur([["OpenFOAM",.206],[Z("vlm"),.198],["AVL",.187]],"",{d:3}),3:()=>ms("w4c")+ur([["g1",136],["g2",182],["g3",93],["g4",302]].map(([t,n])=>[Z(t),n]),"m"),4:()=>`<ol class="steps">${["ab","de","fg"].map(t=>`<li><b>${Z("w5"+t[0])}</b><span>${Z("w5"+t[1])}</span></li>`).join("")}</ol>`}[te.i]();return hr("i",[1,2,3,4,5].map(t=>Z("w"+t)),te.i)+`<h1>${Z(i+"h")}</h1>${te.i<4?`<p>${Z(i+"p")}</p>`:""}${e}`},why:()=>hr("i",[Z("n1"),Z("n2")],te.i)+(te.i?`<h1>${Z("n2h")}</h1><p>${Z("n2p")}</p>${ms("n2c")}`:`<h1>${Z("n1h")}</h1><p>${Z("n1p")}</p>${ms("n1c")}`+ur([["k1",9.3],["k2",30],["k3",120],["Dawn Aurora",127],["k5",360]].map(([i,e])=>[i[1]>0?Z(i):i,e]),"s",{hi:2})),flight:()=>{let i=Sa[te.i][0],e=i+"t";return`<h1>${Z(i+"h")}</h1><p>${Z(i+"p")}</p>${Fp(e)?pc(e):""}${te.i===7?`<div class="row">${Ca("try:0","pad",Z("tryit"))}</div>`:""}`},vehicles:()=>{let i=Tu[te.i];return hr("i",Tu.map(e=>Dp[e].replace("Fulvus ","")),te.i)+`<h1>${Dp[i]}</h1><p>${Z({stack:"stackp",snowfinch:"snowp",boost:"boostp",ship:"shipp"}[i])}</p>${Mu(Np[i]())}${i==="snowfinch"?pc("snowt"):i==="ship"?pc("shipt"):""}`},missions:()=>{let i=["m1","m2","m3","m4","m5","moon","mars"][te.i];return hr("i",["m1","m2","m3","m4","m5","moon","mars"].map(e=>Z(e)),te.i)+`<h1>${Z(i+"h")}</h1>${te.i<5?`<p class="ask">${te.i<4?`<b>${Z("b"+(te.i+1)+"n")}</b>`:""}${Z("b"+(te.i+1)+"p")}</p>`:""}<p>${Z(i+"p")}</p>${Fp(i+"t")?pc(i+"t"):te.i>4?ms("beyondt"):te.i===3?`<div class="row">${Ca("try:1","pad",Z("tryit"))}</div>`:""}`},design:()=>{let i="d"+(te.i+1);return hr("i",[1,2,3,4,5,6,7].map(e=>Z("d"+e)),te.i)+`<h1>${Z(i+"h")}</h1><p>${Z(i+"p")}</p>${Gy[te.i]()}`},play:()=>{let i=["g1","g3","g2"][te.i],e=te.game==="end"?jt:null,t=(...s)=>s.map(r=>`<kbd>${r.length>1&&r!==".."?["up","down","left","right"].includes(r)?Mn(r):Z(r):r}</kbd>`).join(""),n=(s,r)=>`<div><dt>${Z(s)}</dt><dd>${r}</dd></div>`;return hr("i",[Z("g1n"),Z("g3n"),Z("g2n")],te.i)+(e?`<h1>${Z("e"+e.res)}</h1><p>${Z("e"+e.res+"p")}</p>${Mu(e.rows)}<div class="row"><button class="go" data-a="game">${Mn("reset")}${Z("retry")}</button>${te.i===1&&(e.res==="soft"||e.res==="held")?Ca("try:2","pad",Z("nextfix")):""}</div>`:`<h1>${Z(i+"h")}</h1><p>${Z(i+"p")}</p><div class="row"><button class="go" data-a="game">${Mn("play")}${Z("go")}</button></div><dl class="kb">${te.i===1?n("kmv",t("up","down","left","right"))+n("kf",t("W","S"))+n("kr",t("Q","E"))+n("cv",t("C")):te.i?n("km",t("up","down","left","right"))+n("kf",t("W","S"))+n("kr",t("Q","E"))+n("tb",t("ks"))+n("cv",t("C")):n("kn",t("up","down"))+n("kt",t("left","right"))+n("cb",t("B"))}</dl>${ms(i+"c")}`)},roadmap:()=>`<h1>${Z("rh")}</h1><p>${Z("rp")}</p><ol class="steps">${[1,2,3,4,5,6].map(i=>`<li><b>${Z("s"+i)}</b><span>${Z("s"+i+"p")}</span></li>`).join("")}</ol><p class="cap">${Z("rt")}</p>`},Hy=new Set(["f1t","f2t","f4t","f5t","f7t","m1t"]),Fp=i=>Hy.has(i);function $i(){document.documentElement.lang=Xi.lang,document.body.dataset.mode=te.mode;let i=te.game==="run";document.body.dataset.game=i?te.i+1:"",ft("nav").innerHTML=Uy.map(t=>gs("go:"+t,Mn(By[t]??t)+`<span>${dc(t)}</span>`,`class="${t===te.mode?"on":""}" ${t===te.mode?'aria-current="page"':""} aria-label="${dc(t)}" title="${dc(t)}"`)).join(""),ft("#actions").innerHTML=`<label class="lang"><span class="vh">${Z("language")}</span><select id="lang">${Object.entries(sc).map(([t,n])=>`<option value="${t}" ${t===Xi.lang?"selected":""}>${n}</option>`).join("")}</select></label>${gs("about",Mn("info"),`aria-label="${Z("about")}" title="${Z("about")}"`)}`,ft("#body").innerHTML=`<div class="in">${Vy[te.mode]()}</div>`,ft("#body").scrollTop=0;let e=[];te.mode==="vehicles"&&(e.push(["inside","inside",te.inside],["sizes","person",te.sizes]),(te.i===1||te.i===3)&&e.push(["legs","legs",te.legs])),i?(te.i&&e.push(["cv","eye",!1]),e.push(["exit","close",!1])):e.push(["reset","reset",!1]),ft("#tools").innerHTML=e.map(([t,n,s])=>gs(["reset","cv","exit"].includes(t)?t:"tog:"+t,t==="sizes"?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="5" r="2.500"/><path d="M12 8v7m0 0-3 6m3-6 3 6M8 11h8"/></svg>':Mn(n),`class="${s?"on":""}" aria-label="${Z(t)}" title="${Z(t)}" ${["reset","cv","exit"].includes(t)?"":`aria-pressed="${s}"`}`)).join(""),Wy(i),ft("footer").innerHTML=te.mode==="flight"?gs("play",Mn(te.play?"pause":"play"),`class="pl" aria-label="${Z(te.play?"pause":"play")}"`)+`<div class="rail">${Sa.map(([t],n)=>gs("i:"+n,`<b>${Z(t)}</b><i></i>`,`class="${n===te.i?"on":""}" aria-label="${n+1}. ${Z(t)}"`)).join("")}</div>`:"",document.title=(te.mode==="home"?"":dc(te.mode)+" \xB7 ")+"Fulvus",kp(),Ri=!0}function kp(){document.querySelectorAll(".rail button").forEach((i,e)=>i.style.setProperty("--f",e<te.i?1:e===te.i?te.u:0))}function di(i,e=0,t={}){let n=i===te.mode;Object.assign(te,{mode:i,i:e,u:0,az:0,el:0,zoom:1,more:!1,play:!1,game:null,...n?{}:{inside:!1,legs:!1,sizes:!1},...t}),i==="vehicles"&&e!==1&&e!==3&&(te.legs=!1),Zn.clear(),i==="play"&&(jt=new Iu[e](1)),dr();let s=i==="home"?"":`#${i}${e?"/"+(e+1):""}`;location.hash!==s&&history.pushState(null,"",s||location.pathname),$i()}function Au(){te.game=null,Zn.clear();let[i,e]=location.hash.slice(1).split("/"),t=zp[i];t?Object.assign(te,{mode:i,i:Et((+e||1)-1,0,t-1)|0,u:0,play:!1}):Object.assign(te,{mode:"home",i:0}),te.mode==="play"&&(jt=new Iu[te.i](1)),$i()}var ui=ft("#fade");function dr(){if(xt&&(xt.force=3),!(!xt||Pa))try{xt.draw(),ui.width=innerWidth,ui.height=innerHeight,ui.getContext("2d").drawImage(xt.r.domElement,0,0,ui.width,ui.height),ui.style.transition="none",ui.style.opacity=1,ui.offsetWidth,xt.fading=!0,xt.skip=50}catch{}}var Zn=new Set,Gp=[{ArrowUp:"u",ArrowDown:"d",ArrowLeft:"l",ArrowRight:"r",b:"b"},{ArrowUp:"u",ArrowDown:"d",ArrowLeft:"l",ArrowRight:"r",w:"f",s:"b",q:"rl",e:"rr"},{ArrowUp:"u",ArrowDown:"d",ArrowLeft:"l",ArrowRight:"r",w:"f",s:"b",q:"rl",e:"rr"," ":"t"}],jt=null,Su=1;function Wy(i){let e=ft("#pad");if(e.hidden=ft("#cue").hidden=!i,!i){e.innerHTML="",ft("#mark").hidden=!0;return}let t=(n,s,r,a="")=>`<button data-k="${n}" class="${a}" aria-label="${Z(r)}" title="${Z(r)}">${Mn(s)}</button>`;e.innerHTML=te.i?`<div class="cross">${t("u","up","mu","n")}${t("l","left","ml","w")}${t("r","right","mr","e")}${t("d","down","md","s")}</div><div class="mid"><svg id="gauge" viewBox="-66 -66 132 132" aria-hidden="true"><circle r="63" class="g0"/><circle r="30" class="g1"/><path d="M-63 0h126M0-63v126" class="g1"/><path d="M-20 0h40M0-20v40" class="g2"/><g id="hand"><circle r="13"/><path d="M-34 0h21M13 0h21M0-13v-9"/></g></svg><b id="gd"></b><div id="bolt" hidden><i></i><s></s></div><button data-k="t" id="tb" hidden>${Mn("bolt")}${Z("tb")}</button></div><div class="cross four">${t("f","fwd","mf","n")}${t("rl","rl","rl","w")}${t("rr","rr","rr","e")}${t("b","bwd","mb","s")}</div>`:`<div class="pair">${t("l","left","cl")}${t("r","right","cr")}</div><div class="mid"><button data-k="b" id="brk">${Mn("brake")}${Z("cb")}</button></div><div class="pair v">${t("u","up","cu")}${t("d","down","cd")}</div>`}function qy(){let i=ft("#cue"),e=jt.cue;i.hidden=!e,e&&i.dataset.c!==e+Xi.lang&&(i.dataset.c=e+Xi.lang,i.textContent=Z(e));for(let n of document.querySelectorAll("#pad [data-k]"))n.classList.toggle("on",Zn.has(n.dataset.k));let t=jt.mark&&xt.project(jt.mark);if(ft("#mark").hidden=!t,t&&(ft("#mark").style.transform=`translate(${(t[0]-30).toFixed(1)}px,${(t[1]-14).toFixed(1)}px)`),jt.gauge){let n=jt.gauge(),s=jt.ph===2;ft("#gauge").toggleAttribute("hidden",!n),ft("#gd").hidden=!n,ft("#bolt").hidden=ft("#tb").hidden=!s;for(let r of document.querySelectorAll("#pad .cross"))r.style.visibility=jt.ph<2&&!jt.res?"":"hidden";if(n){let r=o=>Math.sign(o)*Math.min(50,50*Math.sqrt(Math.abs(o)/3)),a=ft("#hand");a.setAttribute("transform",`translate(${r(n.x).toFixed(1)} ${(-r(n.y)).toFixed(1)}) rotate(${(-n.r*57.3).toFixed(1)})`),a.setAttribute("class",n.pos&&n.rot?"ok":n.pos?"half":""),ft("#gd").textContent=st(n.d,1)+" m"}s&&(ft("#bolt i").style.width=Et(jt.tq/1.1*100,0,100)+"%")}}ft("#pad").addEventListener("pointerdown",i=>{let e=i.target.closest("[data-k]");e&&(i.preventDefault(),e.setPointerCapture(i.pointerId),e._p=i.pointerId,Zn.add(e.dataset.k))});for(let i of["pointerup","pointercancel","lostpointercapture"])ft("#pad").addEventListener(i,e=>{let t=e.target.closest("[data-k]");t&&Zn.delete(t.dataset.k)});ft("#pad").addEventListener("contextmenu",i=>i.preventDefault());addEventListener("blur",()=>Zn.clear());var Eu=i=>i.key.length===1?i.key.toLowerCase():i.key;addEventListener("keyup",i=>{let e=Gp[te.i]?.[Eu(i)];e&&Zn.delete(e)});var Ia={go:i=>di(i),miss:i=>di("missions",+i),try:i=>di("play",+i),game:()=>{Su=-Su,jt=new Iu[te.i](Su),Zn.clear(),te.game="run",te.az=te.el=0,te.zoom=1,document.body.classList.remove("low"),dr(),$i(),document.activeElement?.blur()},exit:()=>di("play",te.i),cv:()=>{jt.behind=!jt.behind,te.az=te.el=0},start:()=>di("flight",0,{play:!Pa}),i:i=>di(te.mode,+i,{play:te.mode==="flight"&&te.play}),play:()=>{if(!te.play&&te.i===7&&te.u>=1)return di("flight",0,{play:!0});te.play=!te.play,$i()},tog:i=>{dr(),te[i]=!te[i],i==="inside"&&te.inside&&(te.legs=!1),$i()},reset:()=>{te.az=te.el=0,te.zoom=1,Ri=!0},about:()=>{let i=ft("#dialog");i.innerHTML=`<button class="x" data-a="close" aria-label="${Z("close")}">${Mn("close")}</button><h2>${Z("about")}</h2><p>${Z("ab1")}</p><h3>${Z("ab2h")}</h3><p>${Z("ab2")}</p><h3>${Z("ab3h")}</h3><p>${Z("ab3")}</p><h3>${Z("ab4h")}</h3><p>${Z("ab4")}</p><h3>${Z("srch")}</h3><ul>${Tp.map(([e,t])=>`<li>${t?`<a href="${t}" target="_blank" rel="noopener">${e}</a>`:e}</li>`).join("")}</ul><p><a href="../">${Z("back")}</a></p>`,i.showModal()},close:()=>ft("#dialog").close(),sheet:()=>document.body.classList.toggle("low")};document.addEventListener("click",i=>{let e=i.target.closest("[data-a]");if(e){let[t,n]=e.dataset.a.split(":");Ia[t]?.(n)}else i.target.id==="dialog"&&i.target.close()});document.addEventListener("change",i=>{i.target.id==="lang"&&(wp(i.target.value),$i(),ft("#lang").focus())});document.addEventListener("toggle",i=>{i.target.tagName==="DETAILS"&&(te.more=i.target.open)},!0);addEventListener("popstate",()=>{dr(),Au()});addEventListener("keydown",i=>{if(te.game==="run"&&!ft("#dialog").open){let t=Gp[te.i][Eu(i)];if(i.key==="Escape")return Ia.exit();if(Eu(i)==="c"&&te.i&&!i.repeat)return Ia.cv();t&&!i.ctrlKey&&!i.metaKey&&(i.preventDefault(),i.repeat||Zn.add(t));return}if(i.target.closest("select,dialog,button,a,summary")&&i.key===" "||i.target.closest("select")||ft("#dialog").open)return;let e=zp[te.mode];e>1&&(i.key==="ArrowRight"||i.key==="ArrowLeft")?Ia.i((te.i+(i.key==="ArrowRight"?1:e-1))%e):i.key===" "&&te.mode==="flight"?(i.preventDefault(),Ia.play()):i.key==="Escape"&&te.mode!=="home"&&di("home")});var Ci=ft("#gl"),Ei=new Map,Ru=0;Ci.addEventListener("pointerdown",i=>{if(Ci.setPointerCapture(i.pointerId),Ei.set(i.pointerId,[i.clientX,i.clientY]),Ci.classList.add("drag"),Ei.size===2){let[e,t]=[...Ei.values()];Ru=Math.hypot(e[0]-t[0],e[1]-t[1])}});Ci.addEventListener("pointermove",i=>{let e=Ei.get(i.pointerId);if(e){if(Ei.size===1&&(te.az-=(i.clientX-e[0])*.005,te.el=Et(te.el+(i.clientY-e[1])*.004,-1.2,1.2)),e[0]=i.clientX,e[1]=i.clientY,Ei.size===2){let[t,n]=[...Ei.values()],s=Math.hypot(t[0]-n[0],t[1]-n[1]);te.zoom=Et(te.zoom*Ru/s,.45,2.2),Ru=s}Ri=!0}});for(let i of["pointerup","pointercancel"])Ci.addEventListener(i,e=>{Ei.delete(e.pointerId),Ei.size||Ci.classList.remove("drag")});Ci.addEventListener("wheel",i=>{i.preventDefault(),te.zoom=Et(te.zoom*Math.exp(i.deltaY*.0011),.45,2.2),Ri=!0},{passive:!1});var Up=!1,wu=window.requestIdleCallback?i=>requestIdleCallback(i,{timeout:1500}):i=>setTimeout(i,120);function Xy(){let i=[Kt.ahead(),Lp(Kt)],e=()=>{if(xt.busy||xt.wait||xt.late_.length)return setTimeout(()=>wu(e),60);let t;for(;i.length&&(t=i[0].next()).done;)i.shift();if(!i.length)return;let n=[];for(let s of[xt.bg,xt.fg])for(let r of s.children)!r.isLight&&r!==xt.sun.target&&!xt.seen.has(r)&&n.push([r,s]);xt.prepare(n).then(()=>setTimeout(()=>wu(e),60))};setTimeout(()=>wu(e),700)}function $y(){Kt.reset(),Kt.clearKit();let i=te.i;switch(te.mode){case"flight":return Kt[Sa[i][1]](te.u);case"vehicles":return Kt.vehicle(Tu[i],te);case"missions":return Kt.mission(i,1+Kt.time*.55%20.5);case"snowfinch":return Kt.snow(i);case"why":return i?Kt.step():Kt.mission(1,1);case"design":return Kt.plan(i);case"roadmap":return Kt.first();case"play":return jt.view(Kt,te.game==="run");default:return Kt.lift()}}var Cu=0,Op=0;function Bp(){Cu=innerWidth,Op=innerHeight,xt.resize(Cu,Op,Math.min(devicePixelRatio||1,xt.touch?1.5:1.6)),Ri=!0}function Yy(){let i=ft("#pins"),e=Kt.pins;for(;i.children.length<e.length;){let t=document.createElement("span");i.append(t)}[...i.children].forEach((t,n)=>{let s=e[n],r=s&&xt.project(s[1]);t.hidden=!r,r&&(t.textContent!==s[0]&&(t.textContent=s[0]),t.style.transform=`translate(${r[0].toFixed(1)}px,${r[1].toFixed(1)}px)`)})}function Vp(i){if(requestAnimationFrame(Vp),xt.wait){bu=i;return}let e=(i-bu)/1e3||0,t=Math.min(e,.05);if(bu=i,document.hidden||Pa&&!Ri&&!te.play&&te.game!=="run")return;(!Pa||te.play)&&xt.pace(e),Ri=!1,(!Pa||te.play)&&(Kt.time+=t),te.mode==="flight"&&te.play&&!ft("#dialog").open&&(te.u+=t/Sa[te.i][2],te.u>=1&&(te.i<7?di("flight",te.i+1,{play:!0}):(te.u=1,te.play=!1,$i())),kp());let n=te.game==="run";te.mode==="play"&&te.game&&!ft("#dialog").open&&(jt.step(Math.min(e,.1),n?Zn:zy),n&&jt.over&&(te.game="end",Zn.clear(),dr(),$i()));let s=$y(),r=xt.missing();if(r.length){xt.wait=!0,xt.prepare(r).then(()=>{xt.wait=!1,Ri=!0});return}xt.late_.length&&xt.warm();let a=te.mode+te.i+(s.cut||"");fc&&fc!==a&&fc.slice(0,-1)===a.slice(0,-1)&&dr(),fc=a;let o=Cu<820,l=document.body.classList.contains("low");xt.render({...s,D:s.D*te.zoom,az:s.az+te.az,el:Et(s.el+te.el,-.5,1.45),dx:n?s.dx??0:o?0:.15,dy:n?s.dy??0:o?l?-.02:-.19:-.02}),Yy(),te.game==="run"&&qy(),xt.fading&&(xt.fading=!1,ui.style.transition="opacity .5s",ui.style.opacity=0),Up||(Up=!0,ft("#veil").classList.add("off"),Xy());let c=ft("#hud");if(c.hidden=!s.hud||te.mode==="play"&&!n,s.hud){let h=s.hud.map(([d,u])=>`<div><span>${d}</span><b>${u}</b></div>`).join("");c.innerHTML!==h&&(c.innerHTML=h)}}try{xt=new tc(Ci),xt.wake=()=>Ri=!0,Ci.addEventListener("webglcontextrestored",()=>location.reload()),addEventListener("fulvus",xt.wake),Kt=new ac(xt),window.__fulvus={S:te,Z:Kt,W:xt,go:di,GM:()=>jt},addEventListener("resize",Bp),Bp(),Au(),requestAnimationFrame(Vp)}catch(i){console.error(i),document.body.classList.add("nogl"),xt=null,Au(),ft("#toast").textContent=Z("nogl"),ft("#toast").classList.add("on")}setTimeout(()=>ft("#veil").classList.add("off"),6e3);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

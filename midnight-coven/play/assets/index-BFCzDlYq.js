(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const dd="187",Dx=0,Vp=1,Ux=2,xc=1,kx=2,ba=3,er=0,Hn=1,ni=2,mi=0,mo=1,ja=2,Wp=3,$p=4,pd=5,oo=100,Fx=101,Ox=102,zx=103,Bx=104,Ag=200,Hx=201,md=202,Gx=203,Rg=204,Cg=205,Vx=206,Wx=207,Lg=208,$x=209,Xx=210,qx=211,Zx=212,Yx=213,Kx=214,ef=0,zc=1,Bc=2,tl=3,nf=4,sf=5,rf=6,of=7,gd=0,Qx=1,Jx=2,Ts=0,Pg=1,Ig=2,Ng=3,Dg=4,Ug=5,kg=6,Fg=7,Xp="attached",jx="detached",Og=300,Ao=301,el=302,Zh=303,Yh=304,Cs=1e3,Qi=1001,Hc=1002,un=1003,zg=1004,Sa=1005,fn=1006,_c=1007,Ji=1008,ii=1009,Bg=1010,Hg=1011,nl=1012,vd=1013,is=1014,di=1015,ss=1016,xd=1017,_d=1018,Ro=1020,Gg=35902,Vg=35899,Wg=1021,$g=1022,Li=1023,nr=1026,Ws=1027,bh=1028,Md=1029,Ur=1030,yd=1031,bd=1033,Mc=33776,yc=33777,bc=33778,Sc=33779,af=35840,lf=35841,cf=35842,hf=35843,uf=36196,ff=37492,df=37496,pf=37488,mf=37489,Gc=37490,gf=37491,vf=37808,xf=37809,_f=37810,Mf=37811,yf=37812,bf=37813,Sf=37814,wf=37815,Tf=37816,Ef=37817,Af=37818,Rf=37819,Cf=37820,Lf=37821,Pf=36492,If=36494,Nf=36495,Df=36283,Uf=36284,Vc=36285,kf=36286,t_=2200,e_=2201,n_=2202,il=2300,sl=2301,Kh=2302,qp=2303,lo=2400,co=2401,Wc=2402,Sd=2500,i_=2501,s_=0,Xg=1,Ff=2,r_=3200,$c=0,o_=1,_s="",on="srgb",ai="srgb-linear",Xc="linear",Ue="srgb",Qh=7680,a_=519,l_=512,c_=513,h_=514,qg=515,u_=516,f_=517,Zg=518,Yg=519,Kg=35044,Co=35048,Zp="300 es",Pi=2e3,rl=2001;function d_(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function p_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ol(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function m_(){const i=ol("canvas");return i.style.display="block",i}const Yp={};function qc(...i){const t="THREE."+i.shift();console.log(t,...i)}function Qg(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Bt(...i){i=Qg(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=Qg(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function go(...i){const t=i.join(" ");t in Yp||(Yp[t]=!0,Bt(...i))}function g_(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const v_={[ef]:ef,[Bc]:rf,[nf]:nf,[tl]:sf,[zc]:zc,[rf]:Bc,[of]:of,[sf]:tl};class or{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Kp=1234567;const Ia=Math.PI/180,Lo=180/Math.PI;function Di(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[e&63|128]+Cn[e>>8&255]+"-"+Cn[e>>16&255]+Cn[e>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function wd(i,t){return(i%t+t)%t}function x_(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function __(i,t,e){return i!==t?(e-i)/(t-i):0}function Na(i,t,e){return(1-e)*i+e*t}function M_(i,t,e,n){return Na(i,t,1-Math.exp(-e*n))}function y_(i,t=1){return t-Math.abs(wd(i,t*2)-t)}function b_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function S_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function w_(i,t){return i+Math.floor(Math.random()*(t-i+1))}function T_(i,t){return i+Math.random()*(t-i)}function E_(i){return i*(.5-Math.random())}function A_(i){i!==void 0&&(Kp=i);let t=Kp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function R_(i){return i*Ia}function C_(i){return i*Lo}function L_(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function P_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Jg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function I_(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:Bt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Td(i,t){if(t.constructor===Float32Array)return i;const e=Sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ed(i,t){if(t.constructor===Float32Array)return i;const e=Sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const Jt={DEG2RAD:Ia,RAD2DEG:Lo,generateUUID:Di,clamp:fe,euclideanModulo:wd,mapLinear:x_,inverseLerp:__,lerp:Na,damp:M_,pingpong:y_,smoothstep:b_,smootherstep:S_,randInt:w_,randFloat:T_,randFloatSpread:E_,seededRandom:A_,degToRad:R_,radToDeg:C_,isPowerOfTwo:L_,ceilPowerOfTwo:P_,floorPowerOfTwo:Jg,setQuaternionFromProperEuler:I_,normalize:Ed,denormalize:Td},Rp=class Rp{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rp.prototype.isVector2=!0;let at=Rp;class cn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(u!==v||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){const x=Math.acos(m),y=Math.sin(x);g=Math.sin(g*x)/y,a=Math.sin(a*x)/y,l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+v*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+v*a;const x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Cp=class Cp{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qp.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Jh.copy(this).projectOnVector(t),this.sub(Jh)}reflect(t){return this.sub(Jh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Cp.prototype.isVector3=!0;let I=Cp;const Jh=new I,Qp=new cn,Lp=class Lp{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=s[0],m=s[3],g=s[6],x=s[1],y=s[4],M=s[7],b=s[2],w=s[5],_=s[8];return r[0]=o*v+a*x+l*b,r[3]=o*m+a*y+l*w,r[6]=o*g+a*M+l*_,r[1]=c*v+h*x+u*b,r[4]=c*m+h*y+u*w,r[7]=c*g+h*M+u*_,r[2]=f*v+d*x+p*b,r[5]=f*m+d*y+p*w,r[8]=f*g+d*M+p*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return go("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jh.makeScale(t,e)),this}rotate(t){return go("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jh.makeRotation(-t)),this}translate(t,e){return go("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Lp.prototype.isMatrix3=!0;let Qt=Lp;const jh=new Qt,Jp=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jp=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function N_(){const i={enabled:!0,workingColorSpace:ai,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ue&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ue&&(s.r=vo(s.r),s.g=vo(s.g),s.b=vo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?Xc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ai]:{primaries:t,whitePoint:n,transfer:Xc,toXYZ:Jp,fromXYZ:jp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:Ue,toXYZ:Jp,fromXYZ:jp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}const Me=N_();function Es(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Vr;class D_{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vr===void 0&&(Vr=ol("canvas")),Vr.width=t.width,Vr.height=t.height;const s=Vr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Vr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ol("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Es(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Es(e[n]/255)*255):e[n]=Es(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let U_=0;class Ad{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:U_++}),this.uuid=Di(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(tu(s[o].image)):r.push(tu(s[o]))}else r=tu(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function tu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?D_.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}let k_=0;const eu=new I;class Sn extends or{constructor(t=Sn.DEFAULT_IMAGE,e=Sn.DEFAULT_MAPPING,n=Qi,s=Qi,r=fn,o=Ji,a=Li,l=ii,c=Sn.DEFAULT_ANISOTROPY,h=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:k_++}),this.uuid=Di(),this.name="",this.source=new Ad(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eu).x}get height(){return this.source.getSize(eu).y}get depth(){return this.source.getSize(eu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Og)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cs:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case Hc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cs:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case Hc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Og;Sn.DEFAULT_ANISOTROPY=1;const Pp=class Pp{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,M=(d+1)/2,b=(g+1)/2,w=(h+f)/4,_=(u+v)/4,S=(p+m)/4;return y>M&&y>b?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=_/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=_/r,s=S/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(u-v)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Pp.prototype.isVector4=!0;let Ie=Pp;class F_ extends or{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ad(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gi extends F_{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class jg extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class t1 extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const yh=class yh{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,p,v,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,p,v,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yh().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Wr.setFromMatrixColumn(t,0).length(),r=1/Wr.setFromMatrixColumn(t,1).length(),o=1/Wr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f+v*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){const f=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(O_,t,z_)}lookAt(t,e,n){const s=this.elements;return Xn.subVectors(t,e),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),Ns.crossVectors(n,Xn),Ns.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),Ns.crossVectors(n,Xn)),Ns.normalize(),Cl.crossVectors(Xn,Ns),s[0]=Ns.x,s[4]=Cl.x,s[8]=Xn.x,s[1]=Ns.y,s[5]=Cl.y,s[9]=Xn.y,s[2]=Ns.z,s[6]=Cl.z,s[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],x=n[3],y=n[7],M=n[11],b=n[15],w=s[0],_=s[4],S=s[8],L=s[12],A=s[1],N=s[5],U=s[9],B=s[13],P=s[2],O=s[6],$=s[10],G=s[14],ot=s[3],Z=s[7],nt=s[11],st=s[15];return r[0]=o*w+a*A+l*P+c*ot,r[4]=o*_+a*N+l*O+c*Z,r[8]=o*S+a*U+l*$+c*nt,r[12]=o*L+a*B+l*G+c*st,r[1]=h*w+u*A+f*P+d*ot,r[5]=h*_+u*N+f*O+d*Z,r[9]=h*S+u*U+f*$+d*nt,r[13]=h*L+u*B+f*G+d*st,r[2]=p*w+v*A+m*P+g*ot,r[6]=p*_+v*N+m*O+g*Z,r[10]=p*S+v*U+m*$+g*nt,r[14]=p*L+v*B+m*G+g*st,r[3]=x*w+y*A+M*P+b*ot,r[7]=x*_+y*N+M*O+b*Z,r[11]=x*S+y*U+M*$+b*nt,r[15]=x*L+y*B+M*G+b*st,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],m=t[11],g=t[15],x=l*d-c*f,y=a*d-c*u,M=a*f-l*u,b=o*d-c*h,w=o*f-l*h,_=o*u-a*h;return e*(v*x-m*y+g*M)-n*(p*x-m*b+g*w)+s*(p*y-v*b+g*_)-r*(p*M-v*w+m*_)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],m=t[14],g=t[15],x=e*a-n*o,y=e*l-s*o,M=e*c-r*o,b=n*l-s*a,w=n*c-r*a,_=s*c-r*l,S=h*v-u*p,L=h*m-f*p,A=h*g-d*p,N=u*m-f*v,U=u*g-d*v,B=f*g-d*m,P=x*B-y*U+M*N+b*A-w*L+_*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/P;return t[0]=(a*B-l*U+c*N)*O,t[1]=(s*U-n*B-r*N)*O,t[2]=(v*_-m*w+g*b)*O,t[3]=(f*w-u*_-d*b)*O,t[4]=(l*A-o*B-c*L)*O,t[5]=(e*B-s*A+r*L)*O,t[6]=(m*M-p*_-g*y)*O,t[7]=(h*_-f*M+d*y)*O,t[8]=(o*U-a*A+c*S)*O,t[9]=(n*A-e*U-r*S)*O,t[10]=(p*w-v*M+g*x)*O,t[11]=(u*M-h*w-d*x)*O,t[12]=(a*L-o*N-l*S)*O,t[13]=(e*N-n*L+s*S)*O,t[14]=(v*y-p*b-m*x)*O,t[15]=(h*b-u*y+f*x)*O,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,v=o*h,m=o*u,g=a*u,x=l*c,y=l*h,M=l*u,b=n.x,w=n.y,_=n.z;return s[0]=(1-(v+g))*b,s[1]=(d+M)*b,s[2]=(p-y)*b,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(f+g))*w,s[6]=(m+x)*w,s[7]=0,s[8]=(p+y)*_,s[9]=(m-x)*_,s[10]=(1-(f+v))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Wr.set(s[0],s[1],s[2]).length();const a=Wr.set(s[4],s[5],s[6]).length(),l=Wr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),yi.copy(this);const c=1/o,h=1/a,u=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=u,yi.elements[9]*=u,yi.elements[10]*=u,e.setFromRotationMatrix(yi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Pi,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Pi)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===rl)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Pi,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Pi)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===rl)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};yh.prototype.isMatrix4=!0;let Zt=yh;const Wr=new I,yi=new Zt,O_=new I(0,0,0),z_=new I(1,1,1),Ns=new I,Cl=new I,Xn=new I,t0=new Zt,e0=new cn;class xi{constructor(t=0,e=0,n=0,s=xi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return t0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(t0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return e0.setFromEuler(this),this.setFromQuaternion(e0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xi.DEFAULT_ORDER="XYZ";class e1{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let B_=0;const n0=new I,$r=new cn,cs=new Zt,Ll=new I,jo=new I,H_=new I,G_=new cn,i0=new I(1,0,0),s0=new I(0,1,0),r0=new I(0,0,1),o0={type:"added"},V_={type:"removed"},Xr={type:"childadded",child:null},nu={type:"childremoved",child:null};class We extends or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:B_++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=We.DEFAULT_UP.clone();const t=new I,e=new xi,n=new cn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new Qt}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=We.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new e1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $r.setFromAxisAngle(t,e),this.quaternion.multiply($r),this}rotateOnWorldAxis(t,e){return $r.setFromAxisAngle(t,e),this.quaternion.premultiply($r),this}rotateX(t){return this.rotateOnAxis(i0,t)}rotateY(t){return this.rotateOnAxis(s0,t)}rotateZ(t){return this.rotateOnAxis(r0,t)}translateOnAxis(t,e){return n0.copy(t).applyQuaternion(this.quaternion),this.position.add(n0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(i0,t)}translateY(t){return this.translateOnAxis(s0,t)}translateZ(t){return this.translateOnAxis(r0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ll.copy(t):Ll.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cs.lookAt(jo,Ll,this.up):cs.lookAt(Ll,jo,this.up),this.quaternion.setFromRotationMatrix(cs),s&&(cs.extractRotation(s.matrixWorld),$r.setFromRotationMatrix(cs),this.quaternion.premultiply($r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(o0),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(V_),nu.child=t,this.dispatchEvent(nu),nu.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cs.multiply(t.parent.matrixWorld)),t.applyMatrix4(cs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(o0),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,t,H_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,G_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}We.DEFAULT_UP=new I(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class oi extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}}const W_={type:"move"};class iu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(W_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new oi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const n1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ds={h:0,s:0,l:0},Pl={h:0,s:0,l:0};function su(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class et{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Me.workingColorSpace){if(t=wd(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=su(o,r,t+1/3),this.g=su(o,r,t),this.b=su(o,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){const n=n1[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}copyLinearToSRGB(t){return this.r=vo(t.r),this.g=vo(t.g),this.b=vo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return Me.workingToColorSpace(Ln.copy(this),t),Math.round(fe(Ln.r*255,0,255))*65536+Math.round(fe(Ln.g*255,0,255))*256+Math.round(fe(Ln.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(Ln.copy(this),e);const n=Ln.r,s=Ln.g,r=Ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=on){Me.workingToColorSpace(Ln.copy(this),t);const e=Ln.r,n=Ln.g,s=Ln.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ds),this.setHSL(Ds.h+t,Ds.s+e,Ds.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ds),t.getHSL(Pl);const n=Na(Ds.h,Pl.h,e),s=Na(Ds.s,Pl.s,e),r=Na(Ds.l,Pl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new et;et.NAMES=n1;class wh extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const bi=new I,hs=new I,ru=new I,us=new I,qr=new I,Zr=new I,a0=new I,ou=new I,au=new I,lu=new I,cu=new Ie,hu=new Ie,uu=new Ie;class Ei{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bi.subVectors(t,e),s.cross(bi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bi.subVectors(s,e),hs.subVectors(n,e),ru.subVectors(t,e);const o=bi.dot(bi),a=bi.dot(hs),l=bi.dot(ru),c=hs.dot(hs),h=hs.dot(ru),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,us)===null?!1:us.x>=0&&us.y>=0&&us.x+us.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,us)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,us.x),l.addScaledVector(o,us.y),l.addScaledVector(a,us.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return cu.setScalar(0),hu.setScalar(0),uu.setScalar(0),cu.fromBufferAttribute(t,e),hu.fromBufferAttribute(t,n),uu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(cu,r.x),o.addScaledVector(hu,r.y),o.addScaledVector(uu,r.z),o}static isFrontFacing(t,e,n,s){return bi.subVectors(n,e),hs.subVectors(t,e),bi.cross(hs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),bi.cross(hs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ei.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ei.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Ei.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Ei.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ei.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;qr.subVectors(s,n),Zr.subVectors(r,n),ou.subVectors(t,n);const l=qr.dot(ou),c=Zr.dot(ou);if(l<=0&&c<=0)return e.copy(n);au.subVectors(t,s);const h=qr.dot(au),u=Zr.dot(au);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(qr,o);lu.subVectors(t,r);const d=qr.dot(lu),p=Zr.dot(lu);if(p>=0&&d<=p)return e.copy(r);const v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Zr,a);const m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return a0.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(a0,a);const g=1/(m+v+f);return o=v*g,a=f*g,e.copy(n).addScaledVector(qr,o).addScaledVector(Zr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ui{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Il.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Il.copy(n.boundingBox)),Il.applyMatrix4(t.matrixWorld),this.union(Il)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ta),Nl.subVectors(this.max,ta),Yr.subVectors(t.a,ta),Kr.subVectors(t.b,ta),Qr.subVectors(t.c,ta),Us.subVectors(Kr,Yr),ks.subVectors(Qr,Kr),ur.subVectors(Yr,Qr);let e=[0,-Us.z,Us.y,0,-ks.z,ks.y,0,-ur.z,ur.y,Us.z,0,-Us.x,ks.z,0,-ks.x,ur.z,0,-ur.x,-Us.y,Us.x,0,-ks.y,ks.x,0,-ur.y,ur.x,0];return!fu(e,Yr,Kr,Qr,Nl)||(e=[1,0,0,0,1,0,0,0,1],!fu(e,Yr,Kr,Qr,Nl))?!1:(Dl.crossVectors(Us,ks),e=[Dl.x,Dl.y,Dl.z],fu(e,Yr,Kr,Qr,Nl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const fs=[new I,new I,new I,new I,new I,new I,new I,new I],Si=new I,Il=new Ui,Yr=new I,Kr=new I,Qr=new I,Us=new I,ks=new I,ur=new I,ta=new I,Nl=new I,Dl=new I,fr=new I;function fu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fr.fromArray(i,r);const a=s.x*Math.abs(fr.x)+s.y*Math.abs(fr.y)+s.z*Math.abs(fr.z),l=t.dot(fr),c=e.dot(fr),h=n.dot(fr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const en=new I,Ul=new at;let $_=0;class Be extends or{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kg,this.updateRanges=[],this.gpuType=di,this.version=0,this._normalizationScale=t!==void 0?Sh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ul.fromBufferAttribute(this,e),Ul.applyMatrix3(t),this.setXY(e,Ul.x,Ul.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Td(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ed(t,this.array)}}class i1 extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class s1 extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class me extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}}const X_=new Ui,ea=new I,du=new I;class rs{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):X_.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ea.subVectors(t,this.center);const e=ea.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ea,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(du.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ea.copy(t.center).add(du)),this.expandByPoint(ea.copy(t.center).sub(du))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let q_=0;const hi=new Zt,pu=new We,Jr=new I,qn=new Ui,na=new Ui,_n=new I;class He extends or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q_++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(d_(t)?s1:i1)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,e,n){return hi.makeTranslation(t,e,n),this.applyMatrix4(hi),this}scale(t,e,n){return hi.makeScale(t,e,n),this.applyMatrix4(hi),this}lookAt(t){return pu.lookAt(t),pu.updateMatrix(),this.applyMatrix4(pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new me(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];na.setFromBufferAttribute(a),this.morphTargetsRelative?(_n.addVectors(qn.min,na.min),qn.expandByPoint(_n),_n.addVectors(qn.max,na.max),qn.expandByPoint(_n)):(qn.expandByPoint(na.min),qn.expandByPoint(na.max))}qn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)_n.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(_n));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)_n.fromBufferAttribute(a,c),l&&(Jr.fromBufferAttribute(t,c),_n.add(Jr)),s=Math.max(s,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Be(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new I,l[L]=new I;const h=new I,u=new I,f=new I,d=new at,p=new at,v=new at,m=new I,g=new I;function x(L,A,N){c[L]=c[A]=c[N]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,N),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,A),v.fromBufferAttribute(r,N),u.sub(h),f.sub(h),p.sub(d),v.sub(d);const U=1/(p.x*v.y-v.x*p.y);isFinite(U)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(U),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(U),a[L].add(m),a[A].add(m),a[N].add(m),l[L].add(g),l[A].add(g),l[N].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,A=y.length;L<A;++L){const N=y[L],U=N.start,B=N.count;for(let P=U,O=U+B;P<O;P+=3)x(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const M=new I,b=new I,w=new I,_=new I;function S(L){w.fromBufferAttribute(s,L),_.copy(w);const A=a[L];M.copy(A),M.sub(w.multiplyScalar(w.dot(A))).normalize(),b.crossVectors(_,A);const U=b.dot(l[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,U)}for(let L=0,A=n.count;L<A;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_n.fromBufferAttribute(t,e),_n.normalize(),t.setXYZ(e,_n.x,_n.y,_n.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new Be(f,h,u)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new He,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Z_{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Kg,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=l0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=l0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function l0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Di()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Fn=new I;class Rd{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Sh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix4(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyNormalMatrix(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.transformDirection(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){qc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Rd(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){qc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Td(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ed(t,this.data.array)}}const mu=new I,Y_=new I,K_=new Qt;class Bs{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=mu.subVectors(n,e).cross(Y_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(mu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||K_.getNormalMatrix(t),s=this.coplanarPoint(mu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Q_=0;class Ni extends or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q_++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=mo,this.side=er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rg,this.blendDst=Cg,this.blendEquation=oo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=tl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=a_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qh,this.stencilZFail=Qh,this.stencilZPass=Qh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new et().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Bs().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new at().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const ds=new I,gu=new I,kl=new I,Fl=new I;class Th{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ds)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ds.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ds.copy(this.origin).addScaledVector(this.direction,e),ds.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){gu.copy(t).add(e).multiplyScalar(.5),kl.copy(e).sub(t).normalize(),Fl.copy(this.origin).sub(gu);const r=t.distanceTo(e)*.5,o=-this.direction.dot(kl),a=Fl.dot(this.direction),l=-Fl.dot(kl),c=Fl.lengthSq(),h=Math.abs(1-o*o);let u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(gu).addScaledVector(kl,f),d}intersectSphere(t,e){if(t.radius<0)return null;ds.subVectors(t.center,this.origin);const n=ds.dot(this.direction),s=ds.dot(ds)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ds)!==null}intersectTriangle(t,e,n,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,v=e.y-o.y,m=e.z-o.z,g=n.x-o.x,x=n.y-o.y,y=n.z-o.z,M=Math.abs(l),b=Math.abs(c),w=Math.abs(h);let _,S,L,A,N,U,B,P,O,$,G,ot;if(M>=b&&M>=w?(L=l,U=u,O=p,ot=g,l>=0?(_=c,S=h,A=f,N=d,B=v,P=m,$=x,G=y):(_=h,S=c,A=d,N=f,B=m,P=v,$=y,G=x)):b>=w?(L=c,U=f,O=v,ot=x,c>=0?(_=h,S=l,A=d,N=u,B=m,P=p,$=y,G=g):(_=l,S=h,A=u,N=d,B=p,P=m,$=g,G=y)):(L=h,U=d,O=m,ot=y,h>=0?(_=l,S=c,A=u,N=f,B=p,P=v,$=g,G=x):(_=c,S=l,A=f,N=u,B=v,P=p,$=x,G=g)),L===0)return null;const Z=_/L,nt=S/L,st=1/L,Rt=A-Z*U,Ft=N-nt*U,Y=B-Z*O,bt=P-nt*O,Pt=$-Z*ot,Gt=G-nt*ot,wt=Pt*bt-Gt*Y,Wt=Rt*Gt-Ft*Pt,Ve=Y*Ft-bt*Rt;if(s){if(wt<0||Wt<0||Ve<0)return null}else if((wt<0||Wt<0||Ve<0)&&(wt>0||Wt>0||Ve>0))return null;const qt=wt+Wt+Ve;if(qt===0)return null;const ue=st*(wt*U+Wt*O+Ve*ot);return(qt>0?ue<0:ue>0)?null:this.at(ue/qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ii extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=gd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const c0=new Zt,dr=new Th,Ol=new rs,h0=new I,zl=new I,Bl=new I,Hl=new I,vu=new I,Gl=new I,u0=new I,Vl=new I;class Ne extends We{constructor(t=new He,e=new Ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Gl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(vu.fromBufferAttribute(u,t),o?Gl.addScaledVector(vu,h):Gl.addScaledVector(vu.sub(e),h))}e.add(Gl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ol.copy(n.boundingSphere),Ol.applyMatrix4(r),dr.copy(t.ray).recast(t.near),!(Ol.containsPoint(dr.origin)===!1&&(dr.intersectSphere(Ol,h0)===null||dr.origin.distanceToSquared(h0)>(t.far-t.near)**2))&&(c0.copy(r).invert(),dr.copy(t.ray).applyMatrix4(c0),!(n.boundingBox!==null&&dr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,dr)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=o[m.materialIndex],x=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=x,b=y;M<b;M+=3){const w=a.getX(M),_=a.getX(M+1),S=a.getX(M+2);s=Wl(this,g,t,n,c,h,u,w,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){const x=a.getX(m),y=a.getX(m+1),M=a.getX(m+2);s=Wl(this,o,t,n,c,h,u,x,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=o[m.materialIndex],x=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=x,b=y;M<b;M+=3){const w=M,_=M+1,S=M+2;s=Wl(this,g,t,n,c,h,u,w,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){const x=m,y=m+1,M=m+2;s=Wl(this,o,t,n,c,h,u,x,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function J_(i,t,e,n,s,r,o,a){let l;if(t.side===Hn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===er,a),l===null)return null;Vl.copy(a),Vl.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Vl);return c<e.near||c>e.far?null:{distance:c,point:Vl.clone(),object:i}}function Wl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,zl),i.getVertexPosition(l,Bl),i.getVertexPosition(c,Hl);const h=J_(i,t,e,n,zl,Bl,Hl,u0);if(h){const u=new I;Ei.getBarycoord(u0,zl,Bl,Hl,u),s&&(h.uv=Ei.getInterpolatedAttribute(s,a,l,c,u,new at)),r&&(h.uv1=Ei.getInterpolatedAttribute(r,a,l,c,u,new at)),o&&(h.normal=Ei.getInterpolatedAttribute(o,a,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new I,materialIndex:0};Ei.getNormal(zl,Bl,Hl,f.normal),h.face=f,h.barycoord=u}return h}const ia=new Ie,f0=new Ie,d0=new Ie,j_=new Ie,p0=new Zt,$l=new I,xu=new rs,m0=new Zt,_u=new Th;class t2 extends Ne{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xp,this.bindMatrix=new Zt,this.bindMatrixInverse=new Zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ui),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,$l),this.boundingBox.expandByPoint($l)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new rs),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,$l),this.boundingSphere.expandByPoint($l)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xu.copy(this.boundingSphere),xu.applyMatrix4(s),t.ray.intersectsSphere(xu)!==!1&&(m0.copy(s).invert(),_u.copy(t.ray).applyMatrix4(m0),!(this.boundingBox!==null&&_u.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,_u)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Ie,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Xp?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===jx?this.bindMatrixInverse.copy(this.bindMatrix).invert():Bt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;f0.fromBufferAttribute(s.attributes.skinIndex,t),d0.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(ia.copy(e),e.set(0,0,0,0)):(ia.set(e.x,e.y,e.z,1),e.set(0,0,0)),ia.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const o=d0.getComponent(r);if(o!==0){const a=f0.getComponent(r);p0.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(j_.copy(ia).applyMatrix4(p0),o)}}return e.isVector4&&(e.w=ia.w),e.applyMatrix4(this.bindMatrixInverse)}}class r1 extends We{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Eh extends Sn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=un,h=un,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const g0=new Zt,e2=new Zt;class Cd{constructor(t=[],e=[]){this.uuid=Di(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Bt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Zt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:e2;g0.multiplyMatrices(a,e[r]),g0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Cd(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Eh(e,t,t,Li,di);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const r=t.bones[n];let o=e[r];o===void 0&&(Bt("Skeleton: No bone found with UUID:",r),o=new r1),this.bones.push(o),this.boneInverses.push(new Zt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const o=e[s];t.bones.push(o.uuid);const a=n[s];t.boneInverses.push(a.toArray())}return t}}class Po extends Be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const jr=new Zt,v0=new Zt,Xl=[],x0=new Ui,n2=new Zt,sa=new Ne,ra=new rs;class Io extends Ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Po(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,n2)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,jr),x0.copy(t.boundingBox).applyMatrix4(jr),this.boundingBox.union(x0)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,jr),ra.copy(t.boundingSphere).applyMatrix4(jr),this.boundingSphere.union(ra)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(sa.geometry=this.geometry,sa.material=this.material,sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ra.copy(this.boundingSphere),ra.applyMatrix4(n),t.ray.intersectsSphere(ra)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,jr),v0.multiplyMatrices(n,jr),sa.matrixWorld=v0,sa.raycast(t,Xl);for(let o=0,a=Xl.length;o<a;o++){const l=Xl[o];l.instanceId=r,l.object=this,e.push(l)}Xl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Po(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Eh(new Float32Array(s*this.count),s,this.count,bh,di));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const pr=new rs,i2=new at(.5,.5),ql=new I;class No{constructor(t=new Bs,e=new Bs,n=new Bs,s=new Bs,r=new Bs,o=new Bs){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pi,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],x=r[12],y=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-o,d-h,g-p,b-x).normalize(),s[1].setComponents(c+o,d+h,g+p,b+x).normalize(),s[2].setComponents(c+a,d+u,g+v,b+y).normalize(),s[3].setComponents(c-a,d-u,g-v,b-y).normalize(),n)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,d-f,g-m,b-M).normalize();else if(s[4].setComponents(c-l,d-f,g-m,b-M).normalize(),e===Pi)s[5].setComponents(c+l,d+f,g+m,b+M).normalize();else if(e===rl)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(t){pr.center.set(0,0,0);const e=i2.distanceTo(t.center);return pr.radius=.7071067811865476+e,pr.applyMatrix4(t.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ql.x=s.normal.x>0?t.max.x:t.min.x,ql.y=s.normal.y>0?t.max.y:t.min.y,ql.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ql)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const _0=new Zt;class Ld{constructor(){this.coordinateSystem=Pi,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];_0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new No),n[s].setFromProjectionMatrix(_0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new No),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Ld().copy(this)}}class o1 extends Ni{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Zc=new I,Yc=new I,M0=new Zt,oa=new Th,Zl=new rs,Mu=new I,y0=new I;class Pd extends We{constructor(t=new He,e=new o1){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Zc.fromBufferAttribute(e,s-1),Yc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Zc.distanceTo(Yc);t.setAttribute("lineDistance",new me(n,1))}else Bt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zl.copy(n.boundingSphere),Zl.applyMatrix4(s),Zl.radius+=r,t.ray.intersectsSphere(Zl)===!1)return;M0.copy(s).invert(),oa.copy(t.ray).applyMatrix4(M0);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=c){const g=h.getX(v),x=h.getX(v+1),y=Yl(this,t,oa,l,g,x,v);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(p-1),m=h.getX(d),g=Yl(this,t,oa,l,v,m,p-1);g&&e.push(g)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=c){const g=Yl(this,t,oa,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){const v=Yl(this,t,oa,l,p-1,d,p-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Yl(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(Zc.fromBufferAttribute(a,s),Yc.fromBufferAttribute(a,r),e.distanceSqToSegment(Zc,Yc,Mu,y0)>n)return;Mu.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Mu);if(!(c<t.near||c>t.far))return{distance:c,point:y0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const b0=new I,S0=new I;class s2 extends Pd{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)b0.fromBufferAttribute(e,s),S0.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+b0.distanceTo(S0);t.setAttribute("lineDistance",new me(n,1))}else Bt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class r2 extends Pd{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class a1 extends Ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const w0=new Zt,Of=new Th,Kl=new rs,Ql=new I;class o2 extends We{constructor(t=new He,e=new a1){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kl.copy(n.boundingSphere),Kl.applyMatrix4(s),Kl.radius+=r,t.ray.intersectsSphere(Kl)===!1)return;w0.copy(s).invert(),Of.copy(t.ray).applyMatrix4(w0);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,v=d;p<v;p++){const m=c.getX(p);Ql.fromBufferAttribute(u,m),T0(Ql,m,l,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,v=d;p<v;p++)Ql.fromBufferAttribute(u,p),T0(Ql,p,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function T0(i,t,e,n,s,r,o){const a=Of.distanceSqToPoint(i);if(a<e){const l=new I;Of.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class l1 extends Sn{constructor(t=[],e=Ao,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class kr extends Sn{constructor(t,e,n=is,s,r,o,a=un,l=un,c,h=nr,u=1){if(h!==nr&&h!==Ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ad(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class c1 extends kr{constructor(t,e=is,n=Ao,s,r,o=un,a=un,l,c=nr){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class h1 extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Wo extends He{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(u,2));function p(v,m,g,x,y,M,b,w,_,S,L){const A=M/_,N=b/S,U=M/2,B=b/2,P=w/2,O=_+1,$=S+1;let G=0,ot=0;const Z=new I;for(let nt=0;nt<$;nt++){const st=nt*N-B;for(let Rt=0;Rt<O;Rt++){const Ft=Rt*A-U;Z[v]=Ft*x,Z[m]=st*y,Z[g]=P,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[m]=0,Z[g]=w>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(Rt/_),u.push(1-nt/S),G+=1}}for(let nt=0;nt<S;nt++)for(let st=0;st<_;st++){const Rt=f+st+O*nt,Ft=f+st+O*(nt+1),Y=f+(st+1)+O*(nt+1),bt=f+(st+1)+O*nt;l.push(Rt,Ft,bt),l.push(Ft,Y,bt),ot+=6}a.addGroup(d,ot,L),d+=ot,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wo(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Id extends He{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new I,h=new at;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(a,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Id(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ar extends He{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const v=[],m=n/2;let g=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(f,3)),this.setAttribute("uv",new me(d,2));function x(){const M=new I,b=new I;let w=0;const _=(e-t)/n;for(let S=0;S<=r;S++){const L=[],A=S/r,N=A*(e-t)+t;for(let U=0;U<=s;U++){const B=U/s,P=B*l+a,O=Math.sin(P),$=Math.cos(P);b.x=N*O,b.y=-A*n+m,b.z=N*$,u.push(b.x,b.y,b.z),M.set(O,_,$).normalize(),f.push(M.x,M.y,M.z),d.push(B,1-A),L.push(p++)}v.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){const A=v[L][S],N=v[L+1][S],U=v[L+1][S+1],B=v[L][S+1];(t>0||L!==0)&&(h.push(A,N,B),w+=3),(e>0||L!==r-1)&&(h.push(N,U,B),w+=3)}c.addGroup(g,w,0),g+=w}function y(M){const b=p,w=new at,_=new I;let S=0;const L=M===!0?t:e,A=M===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;const N=p;for(let U=0;U<=s;U++){const P=U/s*l+a,O=Math.cos(P),$=Math.sin(P);_.x=L*$,_.y=m*A,_.z=L*O,u.push(_.x,_.y,_.z),f.push(0,A,0),w.x=O*.5+.5,w.y=$*.5*A+.5,d.push(w.x,w.y),p++}for(let U=0;U<s;U++){const B=b+U,P=N+U;M===!0?h.push(P,P+1,B):h.push(P+1,P,B),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ar(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Nd extends ar{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Nd(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Dd extends He{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(r.slice(),3)),this.setAttribute("uv",new me(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const y=new I,M=new I,b=new I;for(let w=0;w<e.length;w+=3)d(e[w+0],y),d(e[w+1],M),d(e[w+2],b),l(y,M,b,x)}function l(x,y,M,b){const w=b+1,_=[];for(let S=0;S<=w;S++){_[S]=[];const L=x.clone().lerp(M,S/w),A=y.clone().lerp(M,S/w),N=w-S;for(let U=0;U<=N;U++)U===0&&S===w?_[S][U]=L:_[S][U]=L.clone().lerp(A,U/N)}for(let S=0;S<w;S++)for(let L=0;L<2*(w-S)-1;L++){const A=Math.floor(L/2);L%2===0?(f(_[S][A+1]),f(_[S+1][A]),f(_[S][A])):(f(_[S][A+1]),f(_[S+1][A+1]),f(_[S+1][A]))}}function c(x){const y=new I;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(x),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){const x=new I;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const M=m(x)/2/Math.PI+.5,b=g(x)/Math.PI+.5;o.push(M,1-b)}p(),u()}function u(){for(let x=0;x<o.length;x+=6){const y=o[x+0],M=o[x+2],b=o[x+4],w=Math.max(y,M,b),_=Math.min(y,M,b);w>.9&&_<.1&&(y<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),b<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,y){const M=x*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function p(){const x=new I,y=new I,M=new I,b=new I,w=new at,_=new at,S=new at;for(let L=0,A=0;L<r.length;L+=9,A+=6){x.set(r[L+0],r[L+1],r[L+2]),y.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),w.set(o[A+0],o[A+1]),_.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),b.copy(x).add(y).add(M).divideScalar(3);const N=m(b);v(w,A+0,x,N),v(_,A+2,y,N),v(S,A+4,M,N)}}function v(x,y,M,b){b<0&&x.x===1&&(o[y]=x.x-1),M.x===0&&M.z===0&&(o[y]=b/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dd(t.vertices,t.indices,t.radius,t.detail)}}class os{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Bt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new at:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,s=[],r=[],o=[],a=new I,l=new Zt;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(fe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(fe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Ud extends os{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new at){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class a2 extends Ud{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function kd(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const E0=new I,A0=new I,yu=new kd,bu=new kd,Su=new kd;class u1 extends os{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(A0.subVectors(s[0],s[1]).add(s[0]),c=A0);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(E0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=E0),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),yu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,v,m),bu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,v,m),Su.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(yu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),bu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Su.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(yu.calc(l),bu.calc(l),Su.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function R0(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function l2(i,t){const e=1-i;return e*e*t}function c2(i,t){return 2*(1-i)*i*t}function h2(i,t){return i*i*t}function Da(i,t,e,n){return l2(i,t)+c2(i,e)+h2(i,n)}function u2(i,t){const e=1-i;return e*e*e*t}function f2(i,t){const e=1-i;return 3*e*e*i*t}function d2(i,t){return 3*(1-i)*i*i*t}function p2(i,t){return i*i*i*t}function Ua(i,t,e,n,s){return u2(i,t)+f2(i,e)+d2(i,n)+p2(i,s)}class f1 extends os{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ua(t,s.x,r.x,o.x,a.x),Ua(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class m2 extends os{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ua(t,s.x,r.x,o.x,a.x),Ua(t,s.y,r.y,o.y,a.y),Ua(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class d1 extends os{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class g2 extends os{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class p1 extends os{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Da(t,s.x,r.x,o.x),Da(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class m1 extends os{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Da(t,s.x,r.x,o.x),Da(t,s.y,r.y,o.y),Da(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class g1 extends os{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(R0(a,l.x,c.x,h.x,u.x),R0(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new at().fromArray(s))}return this}}var Kc=Object.freeze({__proto__:null,ArcCurve:a2,CatmullRomCurve3:u1,CubicBezierCurve:f1,CubicBezierCurve3:m2,EllipseCurve:Ud,LineCurve:d1,LineCurve3:g2,QuadraticBezierCurve:p1,QuadraticBezierCurve3:m1,SplineCurve:g1});class v2 extends os{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Kc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class C0 extends v2{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new d1(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new p1(this.currentPoint.clone(),new at(t,e),new at(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new f1(this.currentPoint.clone(),new at(t,e),new at(n,s),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new g1(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Ud(t,e,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class v1 extends C0{constructor(t){super(t),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new C0().fromJSON(s))}return this}}function x2(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=x1(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=S2(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let f=e;f<s;f+=e){const d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return al(r,o,e,a,l,c,0),o}function x1(i,t,e,n,s){let r;if(s===D2(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=L0(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=L0(o/n|0,i[o],i[o+1],r);return r&&Do(r,r.next)&&(cl(r),r=r.next),r}function Fr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Do(e,e.next)||qe(e.prev,e,e.next)===0)){if(cl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function al(i,t,e,n,s,r,o){if(!i)return;!o&&r&&R2(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?M2(i,n,s,r):_2(i)){t.push(l.i,i.i,c.i),cl(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=y2(Fr(i),t),al(i,t,e,n,s,r,2)):o===2&&b2(i,t,e,n,s,r):al(Fr(i),t,e,n,s,r,1);break}}}function _2(i){const t=i.prev,e=i,n=i.next;if(qe(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&wa(s,a,r,l,o,c,p.x,p.y)&&qe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function M2(i,t,e,n){const s=i.prev,r=i,o=i.next;if(qe(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),v=Math.max(a,l,c),m=Math.max(h,u,f),g=zf(d,p,t,e,n),x=zf(v,m,t,e,n);let y=i.prevZ,M=i.nextZ;for(;y&&y.z>=g&&M&&M.z<=x;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&wa(a,h,l,u,c,f,y.x,y.y)&&qe(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&wa(a,h,l,u,c,f,M.x,M.y)&&qe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&wa(a,h,l,u,c,f,y.x,y.y)&&qe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=x;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&wa(a,h,l,u,c,f,M.x,M.y)&&qe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function y2(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Do(n,s)&&M1(n,e,e.next,s)&&ll(n,s)&&ll(s,n)&&(t.push(n.i,e.i,s.i),cl(e),cl(e.next),e=i=s),e=e.next}while(e!==i);return Fr(e)}function b2(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&P2(o,a)){let l=y1(o,a);o=Fr(o,o.next),l=Fr(l,l.next),al(o,t,e,n,s,r,0),al(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function S2(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=x1(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(L2(c))}s.sort(w2);for(let r=0;r<s.length;r++)e=T2(s[r],e);return e}function w2(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function T2(i,t){const e=E2(i,t);if(!e)return t;const n=y1(e,i);return Fr(n,n.next),Fr(e,e.next)}function E2(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Do(i,e))return e;do{if(Do(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&_1(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);ll(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&A2(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function A2(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}function R2(i,t,e,n){let s=i;do s.z===0&&(s.z=zf(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,C2(s)}function C2(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function zf(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function L2(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function _1(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function wa(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&_1(i,t,e,n,s,r,o,a)}function P2(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!I2(i,t)&&(ll(i,t)&&ll(t,i)&&N2(i,t)&&(qe(i.prev,i,t.prev)||qe(i,t.prev,t))||Do(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0)}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Do(i,t){return i.x===t.x&&i.y===t.y}function M1(i,t,e,n){const s=jl(qe(i,t,e)),r=jl(qe(i,t,n)),o=jl(qe(e,n,i)),a=jl(qe(e,n,t));return!!(s!==r&&o!==a||s===0&&Jl(i,e,t)||r===0&&Jl(i,n,t)||o===0&&Jl(e,i,n)||a===0&&Jl(e,t,n))}function Jl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function jl(i){return i>0?1:i<0?-1:0}function I2(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&M1(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ll(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function N2(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function y1(i,t){const e=Bf(i.i,i.x,i.y),n=Bf(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function L0(i,t,e,n){const s=Bf(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function cl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bf(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function D2(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class U2{static triangulate(t,e,n=2){return x2(t,e,n)}}class ho{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return ho.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];P0(t),I0(n,t);let o=t.length;e.forEach(P0);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,I0(n,e[l]);const a=U2.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function P0(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function I0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Fd extends He{constructor(t=new v1([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new me(s,3)),this.setAttribute("uv",new me(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:k2;let y,M=!1,b,w,_,S;if(g){y=g.getSpacedPoints(h),M=!0,f=!1;const rt=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(h,rt),w=new I,_=new I,S=new I}f||(m=0,d=0,p=0,v=0);const L=a.extractPoints(c);let A=L.shape;const N=L.holes;if(!ho.isClockWise(A)){A=A.reverse();for(let rt=0,pt=N.length;rt<pt;rt++){const ut=N[rt];ho.isClockWise(ut)&&(N[rt]=ut.reverse())}}function B(rt){const ut=10000000000000001e-36;let It=rt[0];for(let St=1;St<=rt.length;St++){const ne=St%rt.length,zt=rt[ne],_e=zt.x-It.x,ye=zt.y-It.y,Te=_e*_e+ye*ye,F=Math.max(Math.abs(zt.x),Math.abs(zt.y),Math.abs(It.x),Math.abs(It.y)),je=ut*F*F;if(Te<=je){rt.splice(ne,1),St--;continue}It=zt}}B(A),N.forEach(B);const P=N.length,O=A;for(let rt=0;rt<P;rt++){const pt=N[rt];A=A.concat(pt)}function $(rt,pt,ut){return pt||Kt("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(pt,ut)}const G=A.length;function ot(rt,pt,ut){let It,St,ne;const zt=rt.x-pt.x,_e=rt.y-pt.y,ye=ut.x-rt.x,Te=ut.y-rt.y,F=zt*zt+_e*_e,je=zt*Te-_e*ye;if(Math.abs(je)>Number.EPSILON){const ge=Math.sqrt(F),Oe=Math.sqrt(ye*ye+Te*Te),xt=pt.x-_e/ge,Ke=pt.y+zt/ge,$t=ut.x-Te/Oe,Yt=ut.y+ye/Oe,R=(($t-xt)*Te-(Yt-Ke)*ye)/(zt*Te-_e*ye);It=xt+zt*R-rt.x,St=Ke+_e*R-rt.y;const T=It*It+St*St;if(T<=2)return new at(It,St);ne=Math.sqrt(T/2)}else{let ge=!1;zt>Number.EPSILON?ye>Number.EPSILON&&(ge=!0):zt<-Number.EPSILON?ye<-Number.EPSILON&&(ge=!0):Math.sign(_e)===Math.sign(Te)&&(ge=!0),ge?(It=-_e,St=zt,ne=Math.sqrt(F)):(It=zt,St=_e,ne=Math.sqrt(F/2))}return new at(It/ne,St/ne)}const Z=[];for(let rt=0,pt=O.length,ut=pt-1,It=rt+1;rt<pt;rt++,ut++,It++)ut===pt&&(ut=0),It===pt&&(It=0),Z[rt]=ot(O[rt],O[ut],O[It]);const nt=[];let st,Rt=Z.concat();for(let rt=0,pt=P;rt<pt;rt++){const ut=N[rt];st=[];for(let It=0,St=ut.length,ne=St-1,zt=It+1;It<St;It++,ne++,zt++)ne===St&&(ne=0),zt===St&&(zt=0),st[It]=ot(ut[It],ut[ne],ut[zt]);nt.push(st),Rt=Rt.concat(st)}let Ft;if(m===0)Ft=ho.triangulateShape(O,N);else{const rt=[],pt=[];for(let ut=0;ut<m;ut++){const It=ut/m,St=d*Math.cos(It*Math.PI/2),ne=p*Math.sin(It*Math.PI/2)+v;for(let zt=0,_e=O.length;zt<_e;zt++){const ye=$(O[zt],Z[zt],ne);Wt(ye.x,ye.y,-St),It===0&&rt.push(ye)}for(let zt=0,_e=P;zt<_e;zt++){const ye=N[zt];st=nt[zt];const Te=[];for(let F=0,je=ye.length;F<je;F++){const ge=$(ye[F],st[F],ne);Wt(ge.x,ge.y,-St),It===0&&Te.push(ge)}It===0&&pt.push(Te)}}Ft=ho.triangulateShape(rt,pt)}const Y=Ft.length,bt=p+v;for(let rt=0;rt<G;rt++){const pt=f?$(A[rt],Rt[rt],bt):A[rt];M?(_.copy(b.normals[0]).multiplyScalar(pt.x),w.copy(b.binormals[0]).multiplyScalar(pt.y),S.copy(y[0]).add(_).add(w),Wt(S.x,S.y,S.z)):Wt(pt.x,pt.y,0)}for(let rt=1;rt<=h;rt++)for(let pt=0;pt<G;pt++){const ut=f?$(A[pt],Rt[pt],bt):A[pt];M?(_.copy(b.normals[rt]).multiplyScalar(ut.x),w.copy(b.binormals[rt]).multiplyScalar(ut.y),S.copy(y[rt]).add(_).add(w),Wt(S.x,S.y,S.z)):Wt(ut.x,ut.y,u/h*rt)}for(let rt=m-1;rt>=0;rt--){const pt=rt/m,ut=d*Math.cos(pt*Math.PI/2),It=p*Math.sin(pt*Math.PI/2)+v;for(let St=0,ne=O.length;St<ne;St++){const zt=$(O[St],Z[St],It);Wt(zt.x,zt.y,u+ut)}for(let St=0,ne=N.length;St<ne;St++){const zt=N[St];st=nt[St];for(let _e=0,ye=zt.length;_e<ye;_e++){const Te=$(zt[_e],st[_e],It);M?Wt(Te.x,Te.y+y[h-1].y,y[h-1].x+ut):Wt(Te.x,Te.y,u+ut)}}}Pt(),Gt();function Pt(){const rt=s.length/3;if(f){let pt=0,ut=G*pt;for(let It=0;It<Y;It++){const St=Ft[It];Ve(St[2]+ut,St[1]+ut,St[0]+ut)}pt=h+m*2,ut=G*pt;for(let It=0;It<Y;It++){const St=Ft[It];Ve(St[0]+ut,St[1]+ut,St[2]+ut)}}else{for(let pt=0;pt<Y;pt++){const ut=Ft[pt];Ve(ut[2],ut[1],ut[0])}for(let pt=0;pt<Y;pt++){const ut=Ft[pt];Ve(ut[0]+G*h,ut[1]+G*h,ut[2]+G*h)}}n.addGroup(rt,s.length/3-rt,0)}function Gt(){const rt=s.length/3;let pt=0;wt(O,pt),pt+=O.length;for(let ut=0,It=N.length;ut<It;ut++){const St=N[ut];wt(St,pt),pt+=St.length}n.addGroup(rt,s.length/3-rt,1)}function wt(rt,pt){let ut=rt.length;for(;--ut>=0;){const It=ut;let St=ut-1;St<0&&(St=rt.length-1);for(let ne=0,zt=h+m*2;ne<zt;ne++){const _e=G*ne,ye=G*(ne+1),Te=pt+It+_e,F=pt+St+_e,je=pt+St+ye,ge=pt+It+ye;qt(Te,F,je,ge)}}}function Wt(rt,pt,ut){l.push(rt),l.push(pt),l.push(ut)}function Ve(rt,pt,ut){ue(rt),ue(pt),ue(ut);const It=s.length/3,St=x.generateTopUV(n,s,It-3,It-2,It-1);xe(St[0]),xe(St[1]),xe(St[2])}function qt(rt,pt,ut,It){ue(rt),ue(pt),ue(It),ue(pt),ue(ut),ue(It);const St=s.length/3,ne=x.generateSideWallUV(n,s,St-6,St-3,St-2,St-1);xe(ne[0]),xe(ne[1]),xe(ne[3]),xe(ne[1]),xe(ne[2]),xe(ne[3])}function ue(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function xe(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return F2(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Kc[s.type]().fromJSON(s)),new Fd(n,t.options)}}const k2={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new at(r,o),new at(a,l),new at(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new at(o,1-l),new at(c,1-u),new at(f,1-p),new at(v,1-g)]:[new at(a,1-l),new at(h,1-u),new at(d,1-p),new at(m,1-g)]}};function F2(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ah extends Dd{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ah(t.radius,t.detail)}}class ci extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){const x=g*f-o;for(let y=0;y<c;y++){const M=y*u-r;p.push(M,-x,0),v.push(0,0,1),m.push(y/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){const y=x+c*g,M=x+c*(g+1),b=x+1+c*(g+1),w=x+1+c*g;d.push(y,M,w),d.push(M,b,w)}this.setIndex(d),this.setAttribute("position",new me(p,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ci(t.width,t.height,t.widthSegments,t.heightSegments)}}class Od extends He{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/s,d=new I,p=new at;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const g=r+m/n*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let v=0;v<s;v++){const m=v*(n+1);for(let g=0;g<n;g++){const x=g+m,y=x,M=x+n+1,b=x+n+2,w=x+1;a.push(y,M,w),a.push(M,b,w)}}this.setIndex(a),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Od(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Rh extends He{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new I,f=new I,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const x=[],y=g/n,M=o+y*a,b=t*Math.cos(M),w=Math.sqrt(t*t-b*b);let _=0;g===0&&o===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){const L=S/e,A=s+L*r;u.x=-w*Math.cos(A),u.y=b,u.z=w*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(L+_,1-y),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){const y=h[g][x+1],M=h[g][x],b=h[g+1][x],w=h[g+1][x+1];(g!==0||o>0)&&d.push(y,M,w),(g!==n-1||l<Math.PI)&&d.push(M,b,w)}this.setIndex(d),this.setAttribute("position",new me(p,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rh(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ir extends He{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],u=[],f=new I,d=new I,p=new I;for(let v=0;v<=n;v++){const m=o+v/n*a;for(let g=0;g<=s;g++){const x=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){const g=(s+1)*v+m-1,x=(s+1)*(v-1)+m-1,y=(s+1)*(v-1)+m,M=(s+1)*v+m;l.push(g,x,M),l.push(x,y,M)}this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ir(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class zd extends He{constructor(t=new m1(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,l=new I,c=new at;let h=new I;const u=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(f,3)),this.setAttribute("uv",new me(d,2));function v(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),x(),g()}function m(y){h=t.getPointAt(y/e,h);const M=o.normals[y],b=o.binormals[y];for(let w=0;w<=s;w++){const _=w/s*Math.PI*2,S=Math.sin(_),L=-Math.cos(_);l.x=L*M.x+S*b.x,l.y=L*M.y+S*b.y,l.z=L*M.z+S*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){const b=(s+1)*(y-1)+(M-1),w=(s+1)*y+(M-1),_=(s+1)*y+M,S=(s+1)*(y-1)+M;p.push(b,w,S),p.push(w,_,S)}}function x(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)c.x=y/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new zd(new Kc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Uo(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(N0(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(N0(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function zn(i){const t={};for(let e=0;e<i.length;e++){const n=Uo(i[e]);for(const s in n)t[s]=n[s]}return t}function N0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function O2(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function b1(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}const z2={clone:Uo,merge:zn};var B2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,H2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class dn extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B2,this.fragmentShader=H2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Uo(t.uniforms),this.uniformsGroups=O2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new et().setHex(s.value);break;case"v2":this.uniforms[n].value=new at().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Zt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class G2 extends dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Bd extends Ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$c,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ki extends Bd{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return fe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return go('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){go('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class S1 extends Ni{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$c,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=gd,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class V2 extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=r_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class W2 extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Hs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ta(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function $2(i){function t(s,r){return i[s]-i[r]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function D0(i,t,e){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=e[r]*t;for(let l=0;l!==t;++l)s[o++]=i[a+l]}return s}function X2(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}class $o{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){const a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class q2 extends $o{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lo,endingEnd:lo}}intervalChanged_(t,e,n){const s=this.parameterPositions;let r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case co:r=t,a=2*e-n;break;case Wc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case co:o=t,l=2*n-e;break;case Wc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),v=p*p,m=v*p,g=-f*m+2*f*v-f*p,x=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,y=(-1-d)*m+(1.5+d)*v+.5*p,M=d*m-d*v;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+x*o[c+b]+y*o[l+b]+M*o[u+b];return r}}class w1 extends $o{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}}class Z2 extends $o{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class Y2 extends $o{interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){const p=(n-e)/(s-e),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}const f=a*2,d=t-1;for(let p=0;p!==a;++p){const v=o[c+p],m=o[l+p],g=d*f+p*2,x=u[g],y=u[g+1],M=t*f+p*2,b=h[M],w=h[M+1],_=Q2(n,e,x,b,s);r[p]=T1(_,v,y,w,m)}return r}}function T1(i,t,e,n,s){const r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function K2(i,t,e,n,s){const r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Q2(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){const a=T1(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;const l=K2(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class Fi{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hs(e,this.TimeBufferType),this.values=Hs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Hs(t.times,Array),values:Hs(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ta(t.settings)&&(n.settings={inTangents:Hs(t.settings.inTangents,Array),outTangents:Hs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Z2(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new w1(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new q2(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){const e=new Y2(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case il:e=this.InterpolantFactoryMethodDiscrete;break;case sl:e=this.InterpolantFactoryMethodLinear;break;case Kh:e=this.InterpolantFactoryMethodSmooth;break;case qp:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return il;case this.InterpolantFactoryMethodLinear:return sl;case this.InterpolantFactoryMethodSmooth:return Kh;case this.InterpolantFactoryMethodBezier:return qp}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ta(this.settings)&&(U0(this.settings.inTangents,t),U0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ta(this.settings)&&(k0(this.settings.inTangents,t),k0(this.settings.outTangents,t))}return this}trim(t,e){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Kt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&p_(s))for(let a=0,l=s.length;a!==l;++a){const c=s[a];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Kh,r=t.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{const u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){const v=e[u+p];if(v!==e[f+p]||v!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ta(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function U0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function k0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Fi.prototype.ValueTypeName="";Fi.prototype.TimeBufferType=Float32Array;Fi.prototype.ValueBufferType=Float32Array;Fi.prototype.DefaultInterpolation=sl;class Xo extends Fi{constructor(t,e,n){super(t,e,n)}}Xo.prototype.ValueTypeName="bool";Xo.prototype.ValueBufferType=Array;Xo.prototype.DefaultInterpolation=il;Xo.prototype.InterpolantFactoryMethodLinear=void 0;Xo.prototype.InterpolantFactoryMethodSmooth=void 0;class E1 extends Fi{constructor(t,e,n,s){super(t,e,n,s)}}E1.prototype.ValueTypeName="color";class hl extends Fi{constructor(t,e,n,s){super(t,e,n,s)}}hl.prototype.ValueTypeName="number";class J2 extends $o{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e);let c=t*a;for(let h=c+a;c!==h;c+=4)cn.slerpFlat(r,0,o,c-a,o,c,l);return r}}class ul extends Fi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new J2(this.times,this.values,this.getValueSize(),t)}}ul.prototype.ValueTypeName="quaternion";ul.prototype.InterpolantFactoryMethodSmooth=void 0;class qo extends Fi{constructor(t,e,n){super(t,e,n)}}qo.prototype.ValueTypeName="string";qo.prototype.ValueBufferType=Array;qo.prototype.DefaultInterpolation=il;qo.prototype.InterpolantFactoryMethodLinear=void 0;qo.prototype.InterpolantFactoryMethodSmooth=void 0;class Qc extends Fi{constructor(t,e,n,s){super(t,e,n,s)}}Qc.prototype.ValueTypeName="vector";class fl{constructor(t="",e=-1,n=[],s=Sd){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Di(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(tM(n[o]).scale(s));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(Fi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=$2(l);l=D0(l,1,h),c=D0(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new hl(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let f=s[u];f||(s[u]=f=[]),f.push(c)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function j2(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return hl;case"vector":case"vector2":case"vector3":case"vector4":return Qc;case"color":return E1;case"quaternion":return ul;case"bool":case"boolean":return Xo;case"string":return qo}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function tM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=j2(i.type);if(i.times===void 0){const n=[],s=[];X2(i.keys,n,s,"value"),i.times=n,i.values=s}let e;return t.parse!==void 0?e=t.parse(i):e=new t(i.name,i.times,i.values,i.interpolation),Ta(i.settings)&&(e.settings={inTangents:Hs(i.settings.inTangents,Float32Array),outTangents:Hs(i.settings.outTangents,Float32Array)}),e}const Ss={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(F0(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!F0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function F0(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class eM{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const nM=new eM;class Zo{constructor(t){this.manager=t!==void 0?t:nM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Zo.DEFAULT_MATERIAL_NAME="__DEFAULT";const ps={};class iM extends Error{constructor(t,e){super(t),this.response=e}}class A1 extends Zo{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Ss.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(ps[t]!==void 0){ps[t].push({onLoad:e,onProgress:n,onError:s});return}ps[t]=[],ps[t].push({onLoad:e,onProgress:n,onError:s});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Bt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=ps[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let v=0;const m=new ReadableStream({start(g){x();function x(){u.read().then(({done:y,value:M})=>{if(y)g.close();else{v+=M.byteLength;const b=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let w=0,_=h.length;w<_;w++){const S=h[w];S.onProgress&&S.onProgress(b)}g.enqueue(M),x()}},y=>{g.error(y)})}}});return new Response(m)}else throw new iM(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Ss.add(`file:${t}`,c);const h=ps[t];delete ps[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=ps[t];if(h===void 0)throw this.manager.itemError(t),c;delete ps[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const to=new WeakMap;class sM extends Zo{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Ss.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=to.get(o);u===void 0&&(u=[],to.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=ol("img");function l(){h(),e&&e(this);const u=to.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}to.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Ss.remove(`image:${t}`);const f=to.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(u)}to.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ss.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}}class Ch extends Zo{constructor(t){super(t)}load(t,e,n,s){const r=new Sn,o=new sM(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Lh extends We{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new et(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class rM extends Lh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const wu=new Zt,O0=new I,z0=new I;class Hd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new No,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;O0.setFromMatrixPosition(t.matrixWorld),e.position.copy(O0),z0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(z0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){wu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(wu,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===rl||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(wu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const tc=new I,ec=new cn,Oi=new I;class Gd extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(tc,ec,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tc,ec,Oi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(tc,ec,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tc,ec,Oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Fs=new I,B0=new at,H0=new at;class jn extends Gd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ia*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lo*2*Math.atan(Math.tan(Ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z)}getViewSize(t,e){return this.getViewBounds(t,B0,H0),e.subVectors(H0,B0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ia*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class oM extends Hd{constructor(){super(new jn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Lo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class aM extends Lh{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new oM}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class lM extends Hd{constructor(){super(new jn(90,1,.5,500)),this.isPointLightShadow=!0}}class cM extends Lh{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new lM}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Sl extends Gd{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class hM extends Hd{constructor(){super(new Sl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class R1 extends Lh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new hM}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class ka{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}const Tu=new WeakMap;class uM extends Zo{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Bt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Bt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Ss.get(`image-bitmap:${t}`);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{Tu.has(o)===!0?(s&&s(Tu.get(o)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);return}const a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ss.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){s&&s(c),Tu.set(l,c),Ss.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Ss.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const eo=-90,no=1;class Hf extends We{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new jn(eo,no,t,e);s.layers=this.layers,this.add(s);const r=new jn(eo,no,t,e);r.layers=this.layers,this.add(r);const o=new jn(eo,no,t,e);o.layers=this.layers,this.add(o);const a=new jn(eo,no,t,e);a.layers=this.layers,this.add(a);const l=new jn(eo,no,t,e);l.layers=this.layers,this.add(l);const c=new jn(eo,no,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===rl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class fM extends jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class dM{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,r,o;switch(e){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,s=this.valueSize,r=t*s+s;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=e}else{o+=e;const a=e/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,s=t*e+e,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=e*this._origIndex;this._mixBufferRegion(n,s,l,1-r,e)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,s);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let r=n,o=s;r!==o;++r)e[r]=e[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)t[e+o]=t[n+o]}_slerp(t,e,n,s){cn.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,r){const o=this._workIndex*r;cn.multiplyQuaternionsFlat(t,o,t,e,t,n),cn.slerpFlat(t,e,t,e,t,o,s)}_lerp(t,e,n,s,r){const o=1-s;for(let a=0;a!==r;++a){const l=e+a;t[l]=t[l]*o+t[n+a]*s}}_lerpAdditive(t,e,n,s,r){for(let o=0;o!==r;++o){const a=e+o;t[a]=t[a]+t[n+o]*s}}}const Vd="\\[\\]\\.:\\/",pM=new RegExp("["+Vd+"]","g"),Wd="[^"+Vd+"]",mM="[^"+Vd.replace("\\.","")+"]",gM=/((?:WC+[\/:])*)/.source.replace("WC",Wd),vM=/(WCOD+)?/.source.replace("WCOD",mM),xM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wd),_M=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wd),MM=new RegExp("^"+gM+vM+xM+_M+"$"),yM=["material","materials","bones","map"];class bM{constructor(t,e,n){const s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Le{constructor(t,e,n){this.path=e,this.parsedPath=n||Le.parseTrackName(e),this.node=Le.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Le.Composite(t,e,n):new Le(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pM,"")}static parseTrackName(t){const e=MM.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);yM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let r=e.propertyIndex;if(t||(t=Le.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[s];if(o===void 0){const c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Le.Composite=bM;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class SM{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;const r=e.tracks,o=r.length,a=new Array(o),l={endingStart:lo,endingEnd:lo};for(let c=0;c!==o;++c){const h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=e_,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){const s=this._clip.duration,r=t._clip.duration,o=r/s,a=s/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const s=this._mixer,r=s.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}const r=this._startTime;if(r!==null){const l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);const o=this._updateTime(e),a=this._updateWeight(t);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case i_:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Sd:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let s=this.time+t,r=this._loopCount;const o=n===n_;if(t===0)return r===-1?s:o&&(r&1)===1?e-s:s;if(n===t_){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=e||s<0){const a=Math.floor(s/e);s-=e*a,r+=Math.abs(a);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){const c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return e-s}return s}_setEndings(t,e,n){const s=this._interpolantSettings;n?(s.endingStart=co,s.endingEnd=co):(t?s.endingStart=this.zeroSlopeAtStart?co:lo:s.endingStart=Wc,e?s.endingEnd=this.zeroSlopeAtEnd?co:lo:s.endingEnd=Wc)}_scheduleFading(t,e,n){const s=this._mixer,r=s.time;let o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=e,a[1]=r+t,l[1]=n,this}}const wM=new Float32Array(1);class TM extends or{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){const n=t._localRoot||this._root,s=t._clip.tracks,r=s.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){const f=s[u],d=f.name;let p=h[d];if(p!==void 0)++p.referenceCount,o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}const v=e&&e._propertyBindings[u].binding.parsedPath;p=new dM(Le.create(n,d,v),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,s=t._clip.uuid,r=this._actionsByClip[s];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,s,n)}const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const s=this._actions,r=this._actionsByClip;let o=r[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=o;else{const a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=s.length,s.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;const r=t._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;const u=a.actionByRoot,f=(t._localRoot||this._root).uuid;delete u[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){const s=this._bindingsByRootAndName,r=this._bindings;let o=s[e];o===void 0&&(o={},s[e]=o),o[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new w1(new Float32Array(2),new Float32Array(2),1,wM),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,r=e[s];t.__cacheIndex=s,e[s]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){const s=e||this._root,r=s.uuid;let o=typeof t=="string"?fl.findByName(s,t):t;const a=o!==null?o.uuid:t,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Sd),l!==void 0){const u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const h=new SM(this,o,e,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(t,e){const n=e||this._root,s=n.uuid,r=typeof t=="string"?fl.findByName(n,t):t,o=r?r.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,s=this.time+=t,r=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(s,t,r,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){const o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const s=this._bindingsByRootAndName,r=s[e];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const G0=new at;class EM{constructor(t=new at(1/0,1/0),e=new at(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=G0.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,G0).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}function V0(i,t,e,n){const s=AM(n);switch(e){case Wg:return i*t;case bh:return i*t/s.components*s.byteLength;case Md:return i*t/s.components*s.byteLength;case Ur:return i*t*2/s.components*s.byteLength;case yd:return i*t*2/s.components*s.byteLength;case $g:return i*t*3/s.components*s.byteLength;case Li:return i*t*4/s.components*s.byteLength;case bd:return i*t*4/s.components*s.byteLength;case Mc:case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bc:case Sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lf:case hf:return Math.max(i,16)*Math.max(t,8)/4;case af:case cf:return Math.max(i,8)*Math.max(t,8)/2;case uf:case ff:case pf:case mf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case df:case Gc:case gf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xf:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _f:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Mf:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yf:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bf:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sf:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case wf:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Tf:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ef:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Af:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Rf:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Cf:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Lf:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Pf:case If:case Nf:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Df:case Uf:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Vc:case kf:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function AM(i){switch(i){case ii:case Bg:return{byteLength:1,components:1};case nl:case Hg:case ss:return{byteLength:2,components:1};case xd:case _d:return{byteLength:2,components:4};case is:case vd:case di:return{byteLength:4,components:1};case Gg:case Vg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dd}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dd);function C1(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function RM(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],v=u[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var CM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,LM=`#ifdef USE_ALPHAHASH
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
#endif`,PM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,IM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,NM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,DM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,UM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,kM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,FM=`#ifdef USE_BATCHING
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
#endif`,OM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,BM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,HM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,GM=`#ifdef USE_IRIDESCENCE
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
#endif`,VM=`#ifdef USE_BUMPMAP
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
#endif`,WM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$M=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,XM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ZM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,YM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,KM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,QM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,JM=`#define PI 3.141592653589793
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
} // validated`,jM=`vec3 transformedNormal = objectNormal;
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
#endif`,ty=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ey=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ny=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sy="gl_FragColor = linearToOutputTexel( gl_FragColor );",ry=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,oy=`#ifdef USE_ENVMAP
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
#endif`,ay=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ly=`#ifdef USE_ENVMAP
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
#endif`,cy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hy=`#ifdef USE_ENVMAP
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
#endif`,uy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,py=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,my=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,gy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_y=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,My=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,yy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,by=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ty=`PhysicalMaterial material;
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
#endif`,Ey=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ay=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ry=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Cy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ly=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Py=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Iy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ny=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Uy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ky=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Oy=`#if defined( USE_POINTS_UV )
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
#endif`,zy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,By=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wy=`#ifdef USE_MORPHTARGETS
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
#endif`,$y=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ky=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qy=`#ifdef USE_NORMALMAP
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
#endif`,Jy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ib=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ob=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ab=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ub=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,db=`float getShadowMask() {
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
}`,pb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mb=`#ifdef USE_SKINNING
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
#endif`,gb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vb=`#ifdef USE_SKINNING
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
#endif`,xb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_b=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bb=`#ifdef USE_TRANSMISSION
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
#endif`,Sb=`#ifdef USE_TRANSMISSION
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
#endif`,wb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ab=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Rb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cb=`uniform sampler2D t2D;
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
}`,Lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pb=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Db=`#include <common>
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
}`,Ub=`#if DEPTH_PACKING == 3200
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
}`,kb=`#define DISTANCE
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
}`,Fb=`#define DISTANCE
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
}`,Ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bb=`uniform float scale;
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
}`,Hb=`uniform vec3 diffuse;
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
}`,Gb=`#include <common>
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
}`,Vb=`uniform vec3 diffuse;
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
}`,Wb=`#define LAMBERT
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
}`,$b=`#define LAMBERT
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
}`,Xb=`#define MATCAP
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
}`,qb=`#define MATCAP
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
}`,Zb=`#define NORMAL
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
}`,Yb=`#define NORMAL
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
}`,Kb=`#define PHONG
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
}`,Qb=`#define PHONG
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
}`,Jb=`#define STANDARD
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
}`,jb=`#define STANDARD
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
}`,tS=`#define TOON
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
}`,eS=`#define TOON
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
}`,nS=`uniform float size;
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
}`,iS=`uniform vec3 diffuse;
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
}`,sS=`#include <common>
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
}`,rS=`uniform vec3 color;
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
}`,oS=`uniform float rotation;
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
}`,aS=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:CM,alphahash_pars_fragment:LM,alphamap_fragment:PM,alphamap_pars_fragment:IM,alphatest_fragment:NM,alphatest_pars_fragment:DM,aomap_fragment:UM,aomap_pars_fragment:kM,batching_pars_vertex:FM,batching_vertex:OM,begin_vertex:zM,beginnormal_vertex:BM,bsdfs:HM,iridescence_fragment:GM,bumpmap_pars_fragment:VM,clipping_planes_fragment:WM,clipping_planes_pars_fragment:$M,clipping_planes_pars_vertex:XM,clipping_planes_vertex:qM,color_fragment:ZM,color_pars_fragment:YM,color_pars_vertex:KM,color_vertex:QM,common:JM,defaultnormal_vertex:jM,displacementmap_pars_vertex:ty,displacementmap_vertex:ey,emissivemap_fragment:ny,emissivemap_pars_fragment:iy,colorspace_fragment:sy,colorspace_pars_fragment:ry,envmap_fragment:oy,envmap_common_pars_fragment:ay,envmap_pars_fragment:ly,envmap_pars_vertex:cy,envmap_physical_pars_fragment:My,envmap_vertex:hy,fog_vertex:uy,fog_pars_vertex:fy,fog_fragment:dy,fog_pars_fragment:py,gradientmap_pars_fragment:my,lightmap_pars_fragment:gy,lights_lambert_fragment:vy,lights_lambert_pars_fragment:xy,lights_pars_begin:_y,lights_toon_fragment:yy,lights_toon_pars_fragment:by,lights_phong_fragment:Sy,lights_phong_pars_fragment:wy,lights_physical_fragment:Ty,lights_physical_pars_fragment:Ey,lights_fragment_begin:Ay,lights_fragment_maps:Ry,lights_fragment_end:Cy,lightprobes_pars_fragment:Ly,logdepthbuf_fragment:Py,logdepthbuf_pars_fragment:Iy,logdepthbuf_pars_vertex:Ny,logdepthbuf_vertex:Dy,map_fragment:Uy,map_pars_fragment:ky,map_particle_fragment:Fy,map_particle_pars_fragment:Oy,metalnessmap_fragment:zy,metalnessmap_pars_fragment:By,morphinstance_vertex:Hy,morphcolor_vertex:Gy,morphnormal_vertex:Vy,morphtarget_pars_vertex:Wy,morphtarget_vertex:$y,normal_fragment_begin:Xy,normal_fragment_maps:qy,normal_pars_fragment:Zy,normal_pars_vertex:Yy,normal_vertex:Ky,normalmap_pars_fragment:Qy,clearcoat_normal_fragment_begin:Jy,clearcoat_normal_fragment_maps:jy,clearcoat_pars_fragment:tb,iridescence_pars_fragment:eb,opaque_fragment:nb,packing:ib,premultiplied_alpha_fragment:sb,project_vertex:rb,dithering_fragment:ob,dithering_pars_fragment:ab,roughnessmap_fragment:lb,roughnessmap_pars_fragment:cb,shadowmap_pars_fragment:hb,shadowmap_pars_vertex:ub,shadowmap_vertex:fb,shadowmask_pars_fragment:db,skinbase_vertex:pb,skinning_pars_vertex:mb,skinning_vertex:gb,skinnormal_vertex:vb,specularmap_fragment:xb,specularmap_pars_fragment:_b,tonemapping_fragment:Mb,tonemapping_pars_fragment:yb,transmission_fragment:bb,transmission_pars_fragment:Sb,uv_pars_fragment:wb,uv_pars_vertex:Tb,uv_vertex:Eb,worldpos_vertex:Ab,background_vert:Rb,background_frag:Cb,backgroundCube_vert:Lb,backgroundCube_frag:Pb,cube_vert:Ib,cube_frag:Nb,depth_vert:Db,depth_frag:Ub,distance_vert:kb,distance_frag:Fb,equirect_vert:Ob,equirect_frag:zb,linedashed_vert:Bb,linedashed_frag:Hb,meshbasic_vert:Gb,meshbasic_frag:Vb,meshlambert_vert:Wb,meshlambert_frag:$b,meshmatcap_vert:Xb,meshmatcap_frag:qb,meshnormal_vert:Zb,meshnormal_frag:Yb,meshphong_vert:Kb,meshphong_frag:Qb,meshphysical_vert:Jb,meshphysical_frag:jb,meshtoon_vert:tS,meshtoon_frag:eS,points_vert:nS,points_frag:iS,shadow_vert:sS,shadow_frag:rS,sprite_vert:oS,sprite_frag:aS},At={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},$i={basic:{uniforms:zn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:zn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:zn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:zn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:zn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new et(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:zn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:zn([At.points,At.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:zn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:zn([At.common,At.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:zn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:zn([At.sprite,At.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:zn([At.common,At.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:zn([At.lights,At.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};$i.physical={uniforms:zn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};const nc={r:0,b:0,g:0},lS=new Zt,L1=new Qt;L1.set(-1,0,0,0,1,0,0,0,1);function cS(i,t,e,n,s,r){const o=new et(0);let a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){const M=x.backgroundBlurriness>0;y=t.get(y,M)}return y}function p(x){let y=!1;const M=d(x);M===null?m(o,a):M&&M.isColor&&(m(M,1),y=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,y){const M=d(y);M&&M.isCubeTexture?(c===void 0&&(c=new Ne(new Wo(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:Uo($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lS.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(L1),c.material.toneMapped=Me.getTransfer(M.colorSpace)!==Ue,(h!==M||u!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ne(new ci(2,2),new dn({name:"BackgroundMaterial",uniforms:Uo($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Me.getTransfer(M.colorSpace)!==Ue,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,y){x.getRGB(nc,b1(i)),e.buffers.color.setClear(nc.r,nc.g,nc.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),a=y,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(o,a)},render:p,addToRenderList:v,dispose:g}}function hS(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(N,U,B,P,O){let $=!1;const G=u(N,P,B,U);r!==G&&(r=G,c(r.object)),$=d(N,P,B,O),$&&p(N,P,B,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,M(N,U,B,P),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function u(N,U,B,P){const O=P.wireframe===!0;let $=n[U.id];$===void 0&&($={},n[U.id]=$);const G=N.isInstancedMesh===!0?N.id:0;let ot=$[G];ot===void 0&&(ot={},$[G]=ot);let Z=ot[B.id];Z===void 0&&(Z={},ot[B.id]=Z);let nt=Z[O];return nt===void 0&&(nt=f(l()),Z[O]=nt),nt}function f(N){const U=[],B=[],P=[];for(let O=0;O<e;O++)U[O]=0,B[O]=0,P[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:B,attributeDivisors:P,object:N,attributes:{},index:null}}function d(N,U,B,P){const O=r.attributes,$=U.attributes;let G=0;const ot=B.getAttributes();for(const Z in ot)if(ot[Z].location>=0){const st=O[Z];let Rt=$[Z];if(Rt===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(Rt=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(Rt=N.instanceColor)),st===void 0||st.attribute!==Rt||Rt&&st.data!==Rt.data)return!0;G++}return r.attributesNum!==G||r.index!==P}function p(N,U,B,P){const O={},$=U.attributes;let G=0;const ot=B.getAttributes();for(const Z in ot)if(ot[Z].location>=0){let st=$[Z];st===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(st=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(st=N.instanceColor));const Rt={};Rt.attribute=st,st&&st.data&&(Rt.data=st.data),O[Z]=Rt,G++}r.attributes=O,r.attributesNum=G,r.index=P}function v(){const N=r.newAttributes;for(let U=0,B=N.length;U<B;U++)N[U]=0}function m(N){g(N,0)}function g(N,U){const B=r.newAttributes,P=r.enabledAttributes,O=r.attributeDivisors;B[N]=1,P[N]===0&&(i.enableVertexAttribArray(N),P[N]=1),O[N]!==U&&(i.vertexAttribDivisor(N,U),O[N]=U)}function x(){const N=r.newAttributes,U=r.enabledAttributes;for(let B=0,P=U.length;B<P;B++)U[B]!==N[B]&&(i.disableVertexAttribArray(B),U[B]=0)}function y(N,U,B,P,O,$,G){G===!0?i.vertexAttribIPointer(N,U,B,O,$):i.vertexAttribPointer(N,U,B,P,O,$)}function M(N,U,B,P){v();const O=P.attributes,$=B.getAttributes(),G=U.defaultAttributeValues;for(const ot in $){const Z=$[ot];if(Z.location>=0){let nt=O[ot];if(nt===void 0&&(ot==="instanceMatrix"&&N.instanceMatrix&&(nt=N.instanceMatrix),ot==="instanceColor"&&N.instanceColor&&(nt=N.instanceColor)),nt!==void 0){const st=nt.normalized,Rt=nt.itemSize,Ft=t.get(nt);if(Ft===void 0)continue;const Y=Ft.buffer,bt=Ft.type,Pt=Ft.bytesPerElement,Gt=bt===i.INT||bt===i.UNSIGNED_INT||nt.gpuType===vd;if(nt.isInterleavedBufferAttribute){const wt=nt.data,Wt=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,Ve=nt.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let qt=0;qt<Z.locationSize;qt++)g(Z.location+qt,wt.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let qt=0;qt<Z.locationSize;qt++)m(Z.location+qt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let qt=0;qt<Z.locationSize;qt++)y(Z.location+qt,Rt/Z.locationSize,bt,st,Wt*Pt,(Ve+Rt/Z.locationSize*qt)*Pt,Gt)}else{if(nt.isInstancedBufferAttribute){for(let wt=0;wt<Z.locationSize;wt++)g(Z.location+wt,nt.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let wt=0;wt<Z.locationSize;wt++)m(Z.location+wt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let wt=0;wt<Z.locationSize;wt++)y(Z.location+wt,Rt/Z.locationSize,bt,st,Rt*Pt,Rt/Z.locationSize*wt*Pt,Gt)}}else if(G!==void 0){const st=G[ot];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(Z.location,st);break;case 3:i.vertexAttrib3fv(Z.location,st);break;case 4:i.vertexAttrib4fv(Z.location,st);break;default:i.vertexAttrib1fv(Z.location,st)}}}}x()}function b(){L();for(const N in n){const U=n[N];for(const B in U){const P=U[B];for(const O in P){const $=P[O];for(const G in $)h($[G].object),delete $[G];delete P[O]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;const U=n[N.id];for(const B in U){const P=U[B];for(const O in P){const $=P[O];for(const G in $)h($[G].object),delete $[G];delete P[O]}}delete n[N.id]}function _(N){for(const U in n){const B=n[U];for(const P in B){const O=B[P];if(O[N.id]===void 0)continue;const $=O[N.id];for(const G in $)h($[G].object),delete $[G];delete O[N.id]}}}function S(N){for(const U in n){const B=n[U],P=N.isInstancedMesh===!0?N.id:0,O=B[P];if(O!==void 0){for(const $ in O){const G=O[$];for(const ot in G)h(G[ot].object),delete G[ot];delete O[$]}delete B[P],Object.keys(B).length===0&&delete n[U]}}}function L(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function uS(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function fS(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Li&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const S=_===ss&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==ii&&_!==di&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,maxSamples:b,samples:w}}function dS(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Bs,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{const x=r?0:n,y=x*4;let M=g.clippingState||null;l.value=M,M=h(p,f,y,d);for(let b=0;b!==y;++b)M[b]=e[b];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=d+v*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,M=d;y!==v;++y,M+=4)o.copy(u[y]).applyMatrix4(x,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}class $d extends gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new l1(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wo(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:Uo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Hn,blending:mi});r.uniforms.tEquirect.value=e;const o=new Ne(s,r),a=e.minFilter;return e.minFilter===Ji&&(e.minFilter=fn),new Hf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const W0=256,pS=3,mS=20,P1=256,I1=16,gS=3,vS=new I,xS=new et;class Jc{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Hf(1,10,null),this._boxMesh=new Ne(new Wo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=vS}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(xS));const m=new Hf(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=q0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=X0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(W0,Jg(t))}_fromTexture(t,e){t.mapping===Ao||t.mapping===el?this._setSize(t.image.length===0?W0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=$0(t,!1,!1),n=Math.log2(t)-pS;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ao||t.mapping===el?(this._cubemapMaterial===null&&(this._cubemapMaterial=q0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=X0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_S(),this._integrationMaterial=MS());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/I1);for(let o=0;o<=n;o++){const a=Jc.lodToRoughness(o,n);if(o>n-gS)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{const l=a>0?Math.log2(e)+.5*Math.log2(6/(P1*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=yS());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}}function $0(i,t,e){return new $d(i,{minFilter:Ji,generateMipmaps:t,type:ss,colorSpace:ai,depthBuffer:e})}function wl(i,t,e){return new dn({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:Hn,blending:mi,depthTest:!1,depthWrite:!1})}function _S(){return wl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${P1}u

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
	`)}function MS(){return wl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:I1}},`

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
	`)}function yS(){return wl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mS}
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
	`)}function X0(){return wl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function q0(){return wl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function bS(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===Zh||d===Yh)if(t.has(f)){const p=t.get(f).texture;return a(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const v=new $d(p.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,p=d===Zh||d===Yh,v=d===Ao||d===el;if(p||v){let m=e.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Jc(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{const x=f.image;return p&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new Jc(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===Zh?f.mapping=Ao:d===Yh&&(f.mapping=el),f}function l(f){let d=0;const p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){const d=f.target;d.removeEventListener("dispose",c);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function SS(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&go("WebGLRenderer: "+n+" extension not supported."),s}}}function wS(i,t,e,n){const s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);const v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(p){const v=p.attributes;for(const m in v)t.update(v[m],i.ARRAY_BUFFER)}function u(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const x=v!==null?v.array.length:m.array.length/3-1,y=m.count>=65535?s1:i1,M=new y(Math.ceil(x/3)*6,1),b=M.array;if(v!==null){const _=v.array;g=v.version;for(let S=0,L=0;S<x;S+=3){const A=_[S+0],N=_[S+1],U=_[S+2];b[L++]=A,b[L++]=N,b[L++]=N,b[L++]=U,b[L++]=U,b[L++]=A}}else{g=m.version;for(let _=0,S=0;_<x;_+=3){const L=_+0,A=_+1,N=_+2;b[S++]=L,b[S++]=A,b[S++]=A,b[S++]=N,b[S++]=N,b[S++]=L}}M.version=g;const w=r.get(p);w&&t.remove(w),r.set(p,M)}function f(p){const v=r.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(const p in s){const v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function TS(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ES(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function AS(i,t,e){const n=new WeakMap,s=new Ie;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let L=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;d===!0&&(y=1),p===!0&&(y=2),v===!0&&(y=3);let M=a.attributes.position.count*y,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const w=new Float32Array(M*b*4*u),_=new jg(w,M,b,u);_.type=di,_.needsUpdate=!0;const S=y*4;for(let A=0;A<u;A++){const N=m[A],U=g[A],B=x[A],P=M*b*4*A;for(let O=0;O<N.count;O++){const $=O*S;d===!0&&(s.fromBufferAttribute(N,O),w[P+$+0]=s.x,w[P+$+1]=s.y,w[P+$+2]=s.z,w[P+$+3]=0),p===!0&&(s.fromBufferAttribute(U,O),w[P+$+4]=s.x,w[P+$+5]=s.y,w[P+$+6]=s.z,w[P+$+7]=0),v===!0&&(s.fromBufferAttribute(B,O),w[P+$+8]=s.x,w[P+$+9]=s.y,w[P+$+10]=s.z,w[P+$+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new at(M,b)},n.set(a,f),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function RS(i,t,e,n,s){let r=new WeakMap;function o(c){const h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}const CS={[Pg]:"LINEAR_TONE_MAPPING",[Ig]:"REINHARD_TONE_MAPPING",[Ng]:"CINEON_TONE_MAPPING",[Dg]:"ACES_FILMIC_TONE_MAPPING",[kg]:"AGX_TONE_MAPPING",[Fg]:"NEUTRAL_TONE_MAPPING",[Ug]:"CUSTOM_TONE_MAPPING"};function LS(i,t,e,n,s,r){const o=new gi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new He;h.setAttribute("position",new me([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new me([0,2,0,0,2,0],2));const u=new G2({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ne(h,u),d=new Sl(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,x=null,y=[],M=!1;this.setSize=function(b,w){o.setSize(b,w),a!==null&&a.setSize(b,w),l!==null&&l.setSize(b,w);for(let _=0;_<y.length;_++){const S=y[_];S.setSize&&S.setSize(b,w)}},this.setEffects=function(b){y=b,M=y.length>0&&y[0].isRenderPass===!0;const w=o.width,_=o.height;y.length>0&&a===null&&(a=new gi(w,_,{type:ss,depthBuffer:!1,stencilBuffer:!1}),l=new gi(w,_,{type:ss,depthBuffer:!1,stencilBuffer:!1}));const S=s===!0&&y.some(L=>L.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new kr(w,_),r===!0&&(c.format=Ws,c.type=Ro)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let L=0;L<y.length;L++){const A=y[L];A.setSize&&A.setSize(w,_),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(b,w){if(m||b.toneMapping===Ts&&y.length===0)return!1;if(x=w,w!==null){const _=w.width,S=w.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return M===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=Ts,!0},this.hasRenderPass=function(){return M},this.end=function(b,w){b.toneMapping=g,m=!0;let _=o,S=a;for(let L=0;L<y.length;L++){const A=y[L];A.enabled!==!1&&(A.render(b,S,_,w),A.needsSwap!==!1&&(_=S,S=S===a?l:a))}if(p!==b.outputColorSpace||v!==b.toneMapping){p=b.outputColorSpace,v=b.toneMapping,u.defines={},Me.getTransfer(p)===Ue&&(u.defines.SRGB_TRANSFER="");const L=CS[v];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(x),b.render(f,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const N1=new Sn,D1=new kr(1,1),U1=new c1(1),k1=new jg,F1=new t1,O1=new l1,Z0=[],Y0=[],K0=new Float32Array(16),Q0=new Float32Array(9),J0=new Float32Array(4);function Yo(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Z0[s];if(r===void 0&&(r=new Float32Array(s),Z0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ph(i,t){let e=Y0[t];e===void 0&&(e=new Int32Array(t),Y0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function PS(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function IS(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2fv(this.addr,t),mn(e,t)}}function NS(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;i.uniform3fv(this.addr,t),mn(e,t)}}function DS(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4fv(this.addr,t),mn(e,t)}}function US(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;J0.set(n),i.uniformMatrix2fv(this.addr,!1,J0),mn(e,n)}}function kS(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Q0.set(n),i.uniformMatrix3fv(this.addr,!1,Q0),mn(e,n)}}function FS(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;K0.set(n),i.uniformMatrix4fv(this.addr,!1,K0),mn(e,n)}}function OS(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function zS(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2iv(this.addr,t),mn(e,t)}}function BS(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3iv(this.addr,t),mn(e,t)}}function HS(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4iv(this.addr,t),mn(e,t)}}function GS(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function VS(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2uiv(this.addr,t),mn(e,t)}}function WS(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3uiv(this.addr,t),mn(e,t)}}function $S(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4uiv(this.addr,t),mn(e,t)}}function Ih(i){return i.version===0&&(i.compareFunction=Yg,i.needsUpdate=!0),i}function XS(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ih(D1):r=N1,e.setTexture2D(t||r,s)}function qS(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||F1,s)}function ZS(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ih(U1):r=O1,e.setTextureCube(t||r,s)}function YS(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||k1,s)}function KS(i){switch(i){case 5126:return PS;case 35664:return IS;case 35665:return NS;case 35666:return DS;case 35674:return US;case 35675:return kS;case 35676:return FS;case 5124:case 35670:return OS;case 35667:case 35671:return zS;case 35668:case 35672:return BS;case 35669:case 35673:return HS;case 5125:return GS;case 36294:return VS;case 36295:return WS;case 36296:return $S;case 35678:case 36198:case 36298:case 36306:case 35682:return XS;case 35679:case 36299:case 36307:return qS;case 35680:case 36300:case 36308:case 36293:return ZS;case 36289:case 36303:case 36311:case 36292:return YS}}function QS(i,t){i.uniform1fv(this.addr,t)}function JS(i,t){const e=Yo(t,this.size,2);i.uniform2fv(this.addr,e)}function jS(i,t){const e=Yo(t,this.size,3);i.uniform3fv(this.addr,e)}function t3(i,t){const e=Yo(t,this.size,4);i.uniform4fv(this.addr,e)}function e3(i,t){const e=Yo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function n3(i,t){const e=Yo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function i3(i,t){const e=Yo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function s3(i,t){i.uniform1iv(this.addr,t)}function r3(i,t){i.uniform2iv(this.addr,t)}function o3(i,t){i.uniform3iv(this.addr,t)}function a3(i,t){i.uniform4iv(this.addr,t)}function l3(i,t){i.uniform1uiv(this.addr,t)}function c3(i,t){i.uniform2uiv(this.addr,t)}function h3(i,t){i.uniform3uiv(this.addr,t)}function u3(i,t){i.uniform4uiv(this.addr,t)}function f3(i,t,e){const n=this.cache,s=t.length,r=Ph(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ih(D1):o=N1;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function d3(i,t,e){const n=this.cache,s=t.length,r=Ph(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||F1,r[o])}function p3(i,t,e){const n=this.cache,s=t.length,r=Ph(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ih(U1):o=O1;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function m3(i,t,e){const n=this.cache,s=t.length,r=Ph(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||k1,r[o])}function g3(i){switch(i){case 5126:return QS;case 35664:return JS;case 35665:return jS;case 35666:return t3;case 35674:return e3;case 35675:return n3;case 35676:return i3;case 5124:case 35670:return s3;case 35667:case 35671:return r3;case 35668:case 35672:return o3;case 35669:case 35673:return a3;case 5125:return l3;case 36294:return c3;case 36295:return h3;case 36296:return u3;case 35678:case 36198:case 36298:case 36306:case 35682:return f3;case 35679:case 36299:case 36307:return d3;case 35680:case 36300:case 36308:case 36293:return p3;case 36289:case 36303:case 36311:case 36292:return m3}}class v3{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=KS(e.type)}}class x3{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=g3(e.type)}}class _3{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Eu=/(\w+)(\])?(\[|\.)?/g;function j0(i,t){i.seq.push(t),i.map[t.id]=t}function M3(i,t,e){const n=i.name,s=n.length;for(Eu.lastIndex=0;;){const r=Eu.exec(n),o=Eu.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){j0(e,c===void 0?new v3(a,i,t):new x3(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new _3(a),j0(e,u)),e=u}}}class wc{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);M3(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function tm(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const y3=37297;let b3=0;function S3(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const em=new Qt;function w3(i){Me._getMatrix(em,Me.workingColorSpace,i);const t=`mat3( ${em.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case Xc:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function nm(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+S3(i.getShaderSource(t),a)}else return r}function T3(i,t){const e=w3(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const E3={[Pg]:"Linear",[Ig]:"Reinhard",[Ng]:"Cineon",[Dg]:"ACESFilmic",[kg]:"AgX",[Fg]:"Neutral",[Ug]:"Custom"};function A3(i,t){const e=E3[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ic=new I;function R3(){Me.getLuminanceCoefficients(ic);const i=ic.x.toFixed(4),t=ic.y.toFixed(4),e=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function L3(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function P3(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ea(i){return i!==""}function im(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const I3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gf(i){return i.replace(I3,N3)}function N3(i,t){const e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Gf(e)}const D3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rm(i){return i.replace(D3,U3)}function U3(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function om(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const k3={[xc]:"SHADOWMAP_TYPE_PCF",[ba]:"SHADOWMAP_TYPE_VSM"};function F3(i){return k3[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const O3={[el]:"ENVMAP_MODE_REFRACTION"};function z3(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":O3[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const B3={[gd]:"ENVMAP_BLENDING_MULTIPLY",[Qx]:"ENVMAP_BLENDING_MIX",[Jx]:"ENVMAP_BLENDING_ADD"};function H3(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":B3[i.combine]||"ENVMAP_BLENDING_NONE"}function G3(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=F3(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=z3(e),u=H3(e),f=C3(e),d=L3(r),p=s.createProgram();let v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ea).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ea).join(`
`),m.length>0&&(m+=`
`)):(v=[om(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),m=[om(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ts?"#define TONE_MAPPING":"",e.toneMapping!==Ts?le.tonemapping_pars_fragment:"",e.toneMapping!==Ts?A3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,T3("linearToOutputTexel",e.outputColorSpace),R3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ea).join(`
`)),o=Gf(o),o=im(o,e),o=sm(o,e),a=Gf(a),a=im(a,e),a=sm(a,e),o=rm(o),a=rm(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Zp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=g+v+o,y=g+m+a,M=tm(s,s.VERTEX_SHADER,x),b=tm(s,s.FRAGMENT_SHADER,y);s.attachShader(p,M),s.attachShader(p,b),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(A){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(M)||"",B=s.getShaderInfoLog(b)||"",P=N.trim(),O=U.trim(),$=B.trim();let G=!0,ot=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,b);else{const Z=nm(s,M,"vertex"),nt=nm(s,b,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+Z+`
`+nt)}else P!==""?Bt("WebGLProgram: Program Info Log:",P):(O===""||$==="")&&(ot=!1);ot&&(A.diagnostics={runnable:G,programLog:P,vertexShader:{log:O,prefix:v},fragmentShader:{log:$,prefix:m}})}s.deleteShader(M),s.deleteShader(b),_=new wc(s,p),S=P3(s,p)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,y3)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=b3++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=b,this}let V3=0;class W3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new $3(t),e.set(t,n)),n}}class $3{constructor(t){this.id=V3++,this.code=t,this.usedTimes=0}}function X3(i){return i===Ur||i===Gc||i===Vc}function q3(i,t,e,n,s,r){const o=new e1,a=new W3,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,S,L,A,N,U){const B=A.fog,P=N.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=t.get(_.envMap||O,$),ot=f[_.type];let Z=n.precision;_.precision!==null&&(Z=n.getMaxPrecision(_.precision),Z!==_.precision&&Bt("WebGLProgram.getParameters:",_.precision,"not supported, using",Z,"instead."));const nt=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,st=nt!==void 0?nt.length:0;let Rt=0;P.morphAttributes.position!==void 0&&(Rt=1),P.morphAttributes.normal!==void 0&&(Rt=2),P.morphAttributes.color!==void 0&&(Rt=3);let Ft,Y,bt,Pt;if(ot){const Tt=$i[ot];Ft=Tt.vertexShader,Y=Tt.fragmentShader}else{Ft=_.vertexShader,Y=_.fragmentShader;const Tt=a.getVertexShaderStage(_),De=a.getFragmentShaderStage(_);a.update(_,Tt,De),bt=Tt.id,Pt=De.id}const Gt=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Wt=N.isInstancedMesh===!0,Ve=N.isBatchedMesh===!0,qt=!!_.map,ue=!!_.matcap,xe=!!G,rt=xe&&G.isPMREMTexture===!0,pt=!!_.aoMap,ut=!!_.lightMap,It=!!_.bumpMap&&_.wireframe===!1,St=!!_.normalMap,ne=!!_.displacementMap,zt=!!_.emissiveMap,_e=!!_.metalnessMap,ye=!!_.roughnessMap,Te=_.anisotropy>0,F=_.clearcoat>0,je=_.diffuseRoughness>0,ge=_.dispersion>0,Oe=_.retroreflectivity>0,xt=_.iridescence>0,Ke=_.sheen>0,$t=_.transmission>0,Yt=Te&&!!_.anisotropyMap,R=F&&!!_.clearcoatMap,T=F&&!!_.clearcoatNormalMap,W=F&&!!_.clearcoatRoughnessMap,lt=je&&!!_.diffuseRoughnessMap,it=xt&&!!_.iridescenceMap,ft=xt&&!!_.iridescenceThicknessMap,_t=Ke&&!!_.sheenColorMap,Q=Ke&&!!_.sheenRoughnessMap,j=!!_.specularMap,mt=!!_.specularColorMap,D=!!_.specularIntensityMap,tt=$t&&!!_.transmissionMap,K=$t&&!!_.thicknessMap,gt=!!_.gradientMap,ht=!!_.alphaMap,dt=_.alphaTest>0,Ht=!!_.alphaHash,ae=!!_.extensions;let ct=Ts;_.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(ct=i.toneMapping);const Vt=rt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,ie={shaderID:ot,shaderType:_.type,shaderName:_.name,vertexShader:Ft,fragmentShader:Y,defines:_.defines,customVertexShaderID:bt,customFragmentShaderID:Pt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Z,batching:Ve,batchingColor:Ve&&N._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&N.instanceColor!==null,instancingMorph:Wt&&N.morphTexture!==null,outputColorSpace:Gt===null?i.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:qt,matcap:ue,envMap:xe,envMapMode:xe&&G.mapping,envMapPMREM:rt,envMapMaxLod:rt?Vt.length-1:null,envMapSize:rt?Vt[0].width:null,aoMap:pt,lightMap:ut,bumpMap:It,normalMap:St,displacementMap:ne,emissiveMap:zt,normalMapObjectSpace:St&&_.normalMapType===o_,normalMapTangentSpace:St&&_.normalMapType===$c,packedNormalMap:St&&_.normalMapType===$c&&X3(_.normalMap.format),metalnessMap:_e,roughnessMap:ye,anisotropy:Te,anisotropyMap:Yt,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:je,diffuseRoughnessMap:lt,dispersion:ge,retroreflection:Oe,iridescence:xt,iridescenceMap:it,iridescenceThicknessMap:ft,sheen:Ke,sheenColorMap:_t,sheenRoughnessMap:Q,specularMap:j,specularColorMap:mt,specularIntensityMap:D,transmission:$t,transmissionMap:tt,thicknessMap:K,gradientMap:gt,opaque:_.transparent===!1&&_.blending===mo&&_.alphaToCoverage===!1,alphaMap:ht,alphaTest:dt,alphaHash:Ht,combine:_.combine,mapUv:qt&&d(_.map.channel),aoMapUv:pt&&d(_.aoMap.channel),lightMapUv:ut&&d(_.lightMap.channel),bumpMapUv:It&&d(_.bumpMap.channel),normalMapUv:St&&d(_.normalMap.channel),displacementMapUv:ne&&d(_.displacementMap.channel),emissiveMapUv:zt&&d(_.emissiveMap.channel),metalnessMapUv:_e&&d(_.metalnessMap.channel),roughnessMapUv:ye&&d(_.roughnessMap.channel),anisotropyMapUv:Yt&&d(_.anisotropyMap.channel),clearcoatMapUv:R&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:it&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(_.sheenRoughnessMap.channel),specularMapUv:j&&d(_.specularMap.channel),specularColorMapUv:mt&&d(_.specularColorMap.channel),specularIntensityMapUv:D&&d(_.specularIntensityMap.channel),transmissionMapUv:tt&&d(_.transmissionMap.channel),thicknessMapUv:K&&d(_.thicknessMap.channel),alphaMapUv:ht&&d(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(St||Te),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!P.attributes.uv&&(qt||ht),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&St===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:wt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:Rt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:U.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:qt&&_.map.isVideoTexture===!0&&Me.getTransfer(_.map.colorSpace)===Ue,decodeVideoTextureEmissive:zt&&_.emissiveMap.isVideoTexture===!0&&Me.getTransfer(_.emissiveMap.colorSpace)===Ue,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ni,flipSided:_.side===Hn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ae&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&_.extensions.multiDraw===!0||Ve)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie}function v(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const L in _.defines)S.push(L),S.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(m(S,_),g(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function x(_){const S=f[_.type];let L;if(S){const A=$i[S];L=z2.clone(A.uniforms)}else L=_.uniforms;return L}function y(_,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new G3(i,S,_,s),c.push(L),h.set(S,L)),L}function M(_){if(--_.usedTimes===0){const S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:y,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:w}}function Z3(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Y3(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function am(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function lm(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,v,m,g){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},i[t]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=p,x.materialVariant=o(f),x.groupOrder=v,x.renderOrder=f.renderOrder,x.z=m,x.group=g),t++,x}function l(f,d,p,v,m,g,x){x.reversedDepth===!0&&(m=-m);const y=a(f,d,p,v,m,g);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):e.push(y)}function c(f,d,p,v,m,g){const x=a(f,d,p,v,m,g);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(f,d){e.length>1&&e.sort(f||Y3),n.length>1&&n.sort(d||am),s.length>1&&s.sort(d||am)}function u(){for(let f=t,d=i.length;f<d;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function K3(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new lm,i.set(n,[o])):s>=r.length?(o=new lm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Q3(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new et};break;case"SpotLight":e={position:new I,direction:new I,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new et,groundColor:new et};break;case"RectAreaLight":e={color:new et,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function J3(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let j3=0;function tw(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ew(i){const t=new Q3,e=J3(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const s=new I,r=new Zt,o=new Zt;function a(c){let h=0,u=0,f=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let d=0,p=0,v=0,m=0,g=0,x=0,y=0,M=0,b=0,w=0,_=0,S=0,L=0,A=0;c.sort(tw);for(let U=0,B=c.length;U<B;U++){const P=c[U],O=P.color,$=P.intensity,G=P.distance;let ot=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ur?ot=P.shadow.map.texture:ot=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=O.r*$,u+=O.g*$,f+=O.b*$;else if(P.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(P.sh.coefficients[Z],$);A++}else if(P.isSunLight){const Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const nt=P.shadow,st=e.get(P);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),n.sunShadow[p]=st,n.sunShadowMap[p]=ot;const Rt=nt.getViewportCount();for(let Ft=0;Ft<Rt;Ft++)n.sunShadowMatrix[v+Ft]=nt.getMatrix(Ft),n.sunShadowCascade[v+Ft]=nt._cascadeData[Ft];v+=Rt,p++}n.sun[d]=Z,d++}else if(P.isDirectionalLight){const Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const nt=P.shadow,st=e.get(P);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,n.directionalShadow[m]=st,n.directionalShadowMap[m]=ot,n.directionalShadowMatrix[m]=P.shadow.matrix,b++}n.directional[m]=Z,m++}else if(P.isSpotLight){const Z=t.get(P);Z.position.setFromMatrixPosition(P.matrixWorld),Z.color.copy(O).multiplyScalar($),Z.distance=G,Z.coneCos=Math.cos(P.angle),Z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Z.decay=P.decay,n.spot[x]=Z;const nt=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,nt.updateMatrices(P),P.castShadow&&L++),n.spotLightMatrix[x]=nt.matrix,P.castShadow){const st=e.get(P);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,n.spotShadow[x]=st,n.spotShadowMap[x]=ot,_++}x++}else if(P.isRectAreaLight){const Z=t.get(P);Z.color.copy(O).multiplyScalar($),Z.halfWidth.set(P.width*.5,0,0),Z.halfHeight.set(0,P.height*.5,0),n.rectArea[y]=Z,y++}else if(P.isPointLight){const Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),Z.distance=P.distance,Z.decay=P.decay,P.castShadow){const nt=P.shadow,st=e.get(P);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,st.shadowCameraNear=nt.camera.near,st.shadowCameraFar=nt.camera.far,n.pointShadow[g]=st,n.pointShadowMap[g]=ot,n.pointShadowMatrix[g]=P.shadow.matrix,w++}n.point[g]=Z,g++}else if(P.isHemisphereLight){const Z=t.get(P);Z.skyColor.copy(P.color).multiplyScalar($),Z.groundColor.copy(P.groundColor).multiplyScalar($),n.hemi[M]=Z,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const N=n.hash;(N.sunLength!==d||N.directionalLength!==m||N.pointLength!==g||N.spotLength!==x||N.rectAreaLength!==y||N.hemiLength!==M||N.numSunShadows!==p||N.numDirectionalShadows!==b||N.numPointShadows!==w||N.numSpotShadows!==_||N.numSpotMaps!==S||N.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=x,n.rectArea.length=y,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-L,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=A,N.sunLength=d,N.directionalLength=m,N.pointLength=g,N.spotLength=x,N.rectAreaLength=y,N.hemiLength=M,N.numSunShadows=p,N.numDirectionalShadows=b,N.numPointShadows=w,N.numSpotShadows=_,N.numSpotMaps=S,N.numLightProbes=A,n.version=j3++)}function l(c,h){let u=0,f=0,d=0,p=0,v=0,m=0;const g=h.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){const M=c[x];if(M.isSunLight){const b=n.sun[u];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),u++}else if(M.isDirectionalLight){const b=n.directional[f];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(M.isSpotLight){const b=n.spot[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),p++}else if(M.isRectAreaLight){const b=n.rectArea[v];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){const b=n.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){const b=n.hemi[m];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function cm(i){const t=new ew(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function nw(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new cm(i),t.set(s,[a])):r>=o.length?(a=new cm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const iw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sw=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,rw=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],ow=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],hm=new Zt,aa=new I,Au=new I;function aw(i,t,e){let n=new No;const s=new at,r=new at,o=new Ie,a=new V2,l=new W2,c={},h=e.maxTextureSize,u={[er]:Hn,[Hn]:er,[ni]:ni},f=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:iw,fragmentShader:sw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new He;p.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ne(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xc;let g=this.type;this.render=function(w,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===kx&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xc);const L=i.getRenderTarget(),A=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),U=i.state;U.setBlending(mi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const B=g!==this.type;B&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(O=>O.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,O=w.length;P<O;P++){const $=w[P],G=$.shadow;if(G===void 0){Bt("WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const ot=G.getFrameExtents();s.multiply(ot),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,G.mapSize.y=r.y));const Z=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=Z,G.map===null||B===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ba){if($.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new gi(s.x,s.y,{format:Ur,type:ss,minFilter:fn,magFilter:fn,generateMipmaps:!1}),G.map.texture.name=$.name+".shadowMap",G.map.depthTexture=new kr(s.x,s.y,di),G.map.depthTexture.name=$.name+".shadowMapDepth",G.map.depthTexture.format=nr,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=un,G.map.depthTexture.magFilter=un}else $.isPointLight?(G.map=new $d(s.x),G.map.depthTexture=new c1(s.x,is)):(G.map=new gi(s.x,s.y),G.map.depthTexture=new kr(s.x,s.y,is)),G.map.depthTexture.name=$.name+".shadowMap",G.map.depthTexture.format=nr,this.type===xc?(G.map.depthTexture.compareFunction=Z?Zg:qg,G.map.depthTexture.minFilter=fn,G.map.depthTexture.magFilter=fn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=un,G.map.depthTexture.magFilter=un);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);const nt=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();$.isPointLight!==!0&&G.updateMatrices($,S);const st=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let Rt=0;Rt<nt;Rt++){const Ft=G.getCamera(Rt);if($.isPointLight){const Y=G.camera,bt=G.matrix,Pt=$.distance||Y.far;Pt!==Y.far&&(Y.far=Pt,Y.updateProjectionMatrix()),aa.setFromMatrixPosition($.matrixWorld),Y.position.copy(aa),Au.copy(Y.position),Au.add(rw[Rt]),Y.up.copy(ow[Rt]),Y.lookAt(Au),Y.updateMatrixWorld(),bt.makeTranslation(-aa.x,-aa.y,-aa.z),hm.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),G._frustum.setFromProjectionMatrix(hm,Y.coordinateSystem,Y.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Rt),i.clear();else{Rt===0&&(i.setRenderTarget(G.map),i.clear());const Y=G.getViewport(Rt);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),U.viewport(o)}n=G.getFrustum(Rt),M(_,S,Ft,$,st,this.type)}G.isPointLightShadow!==!0&&this.type===ba&&x(G,S),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(L,A,N)};function x(w,_){const S=t.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new gi(s.x,s.y,{format:Ur,type:ss}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,S,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,S,d,v,null)}function y(w,_,S,L){let A=null;const N=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)A=N;else if(A=S.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const U=A.uuid,B=_.uuid;let P=c[U];P===void 0&&(P={},c[U]=P);let O=P[B];O===void 0&&(O=A.clone(),P[B]=O,_.addEventListener("dispose",b)),A=O}if(A.visible=_.visible,A.wireframe=_.wireframe,L===ba?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const U=i.properties.get(A);U.light=S}return A}function M(w,_,S,L,A,N){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===ba)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const P=t.update(w),O=w.material;if(Array.isArray(O)){const $=P.groups;for(let G=0,ot=$.length;G<ot;G++){const Z=$[G],nt=O[Z.materialIndex];if(nt&&nt.visible){const st=y(w,nt,L,N);w.onBeforeShadow(i,w,_,S,P,st,Z),i.renderBufferDirect(S,null,P,st,w,Z),w.onAfterShadow(i,w,_,S,P,st,Z)}}}else if(O.visible){const $=y(w,O,L,N);w.onBeforeShadow(i,w,_,S,P,$,null),i.renderBufferDirect(S,null,P,$,w,null),w.onAfterShadow(i,w,_,S,P,$,null)}}const B=w.children;for(let P=0,O=B.length;P<O;P++)M(B[P],_,S,L,A,N)}function b(w){w.target.removeEventListener("dispose",b);for(const S in c){const L=c[S],A=w.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}}function lw(i,t){function e(){let D=!1;const tt=new Ie;let K=null;const gt=new Ie(0,0,0,0);return{setMask:function(ht){K!==ht&&!D&&(i.colorMask(ht,ht,ht,ht),K=ht)},setLocked:function(ht){D=ht},setClear:function(ht,dt,Ht,ae,ct){ct===!0&&(ht*=ae,dt*=ae,Ht*=ae),tt.set(ht,dt,Ht,ae),gt.equals(tt)===!1&&(i.clearColor(ht,dt,Ht,ae),gt.copy(tt))},reset:function(){D=!1,K=null,gt.set(-1,0,0,0)}}}function n(){let D=!1,tt=!1,K=null,gt=null,ht=null;return{setReversed:function(dt){if(tt!==dt){const Ht=t.get("EXT_clip_control");dt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),tt=dt;const ae=ht;ht=null,this.setClear(ae)}},getReversed:function(){return tt},setTest:function(dt){dt?wt(i.DEPTH_TEST):Wt(i.DEPTH_TEST)},setMask:function(dt){K!==dt&&!D&&(i.depthMask(dt),K=dt)},setFunc:function(dt){if(tt&&(dt=v_[dt]),gt!==dt){switch(dt){case ef:i.depthFunc(i.NEVER);break;case zc:i.depthFunc(i.ALWAYS);break;case Bc:i.depthFunc(i.LESS);break;case tl:i.depthFunc(i.LEQUAL);break;case nf:i.depthFunc(i.EQUAL);break;case sf:i.depthFunc(i.GEQUAL);break;case rf:i.depthFunc(i.GREATER);break;case of:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=dt}},setLocked:function(dt){D=dt},setClear:function(dt){ht!==dt&&(ht=dt,tt&&(dt=1-dt),i.clearDepth(dt))},reset:function(){D=!1,K=null,gt=null,ht=null,tt=!1}}}function s(){let D=!1,tt=null,K=null,gt=null,ht=null,dt=null,Ht=null,ae=null,ct=null;return{setTest:function(Vt){D||(Vt?wt(i.STENCIL_TEST):Wt(i.STENCIL_TEST))},setMask:function(Vt){tt!==Vt&&!D&&(i.stencilMask(Vt),tt=Vt)},setFunc:function(Vt,ie,Tt){(K!==Vt||gt!==ie||ht!==Tt)&&(i.stencilFunc(Vt,ie,Tt),K=Vt,gt=ie,ht=Tt)},setOp:function(Vt,ie,Tt){(dt!==Vt||Ht!==ie||ae!==Tt)&&(i.stencilOp(Vt,ie,Tt),dt=Vt,Ht=ie,ae=Tt)},setLocked:function(Vt){D=Vt},setClear:function(Vt){ct!==Vt&&(i.clearStencil(Vt),ct=Vt)},reset:function(){D=!1,tt=null,K=null,gt=null,ht=null,dt=null,Ht=null,ae=null,ct=null}}}const r=new e,o=new n,a=new s;let l={};const c=new WeakMap;let h={},u={},f={},d=new WeakMap,p=[],v=null,m=!1,g=null,x=null,y=null,M=null,b=null,w=null,_=null,S=new et(0,0,0),L=0,A=!1,N=null,U=null,B=null,P=null,O=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,ot=0;const Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Z)[1]),G=ot>=1):Z.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),G=ot>=2);let nt=null,st={};const Rt=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),Y=new Ie().fromArray(Rt),bt=new Ie().fromArray(Ft);function Pt(D,tt,K,gt){const ht=new Uint8Array(4),dt=i.createTexture();i.bindTexture(D,dt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<K;Ht++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(tt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return dt}const Gt={};Gt[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),Gt[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Gt[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),wt(i.DEPTH_TEST),o.setFunc(tl),It(!1),St(Vp),wt(i.CULL_FACE),pt(mi);function wt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Wt(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Ve(D,tt){return f[D]!==tt?(i.bindFramebuffer(D,tt),f[D]=tt,D===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=tt),D===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function qt(D,tt){let K=p,gt=!1;if(D){K=d.get(tt),K===void 0&&(K=[],d.set(tt,K));const ht=D.textures;if(K.length!==ht.length||K[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Ht=ht.length;dt<Ht;dt++)K[dt]=i.COLOR_ATTACHMENT0+dt;K.length=ht.length,gt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,gt=!0);gt&&i.drawBuffers(K)}function ue(D){return v!==D?(i.useProgram(D),v=D,!0):!1}const xe={[oo]:i.FUNC_ADD,[Fx]:i.FUNC_SUBTRACT,[Ox]:i.FUNC_REVERSE_SUBTRACT};xe[zx]=i.MIN,xe[Bx]=i.MAX;const rt={[Ag]:i.ZERO,[Hx]:i.ONE,[md]:i.SRC_COLOR,[Rg]:i.SRC_ALPHA,[Xx]:i.SRC_ALPHA_SATURATE,[Lg]:i.DST_COLOR,[Vx]:i.DST_ALPHA,[Gx]:i.ONE_MINUS_SRC_COLOR,[Cg]:i.ONE_MINUS_SRC_ALPHA,[$x]:i.ONE_MINUS_DST_COLOR,[Wx]:i.ONE_MINUS_DST_ALPHA,[qx]:i.CONSTANT_COLOR,[Zx]:i.ONE_MINUS_CONSTANT_COLOR,[Yx]:i.CONSTANT_ALPHA,[Kx]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(D,tt,K,gt,ht,dt,Ht,ae,ct,Vt){if(D===mi){m===!0&&(Wt(i.BLEND),m=!1);return}if(m===!1&&(wt(i.BLEND),m=!0),D!==pd){if(D!==g||Vt!==A){if((x!==oo||b!==oo)&&(i.blendEquation(i.FUNC_ADD),x=oo,b=oo),Vt)switch(D){case mo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ja:i.blendFunc(i.ONE,i.ONE);break;case Wp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $p:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",D);break}else switch(D){case mo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ja:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wp:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $p:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",D);break}y=null,M=null,w=null,_=null,S.set(0,0,0),L=0,g=D,A=Vt}return}ht=ht||tt,dt=dt||K,Ht=Ht||gt,(tt!==x||ht!==b)&&(i.blendEquationSeparate(xe[tt],xe[ht]),x=tt,b=ht),(K!==y||gt!==M||dt!==w||Ht!==_)&&(i.blendFuncSeparate(rt[K],rt[gt],rt[dt],rt[Ht]),y=K,M=gt,w=dt,_=Ht),(ae.equals(S)===!1||ct!==L)&&(i.blendColor(ae.r,ae.g,ae.b,ct),S.copy(ae),L=ct),g=D,A=!1}function ut(D,tt){D.side===ni?Wt(i.CULL_FACE):wt(i.CULL_FACE);let K=D.side===Hn;tt&&(K=!K),It(K),D.blending===mo&&D.transparent===!1?pt(mi):pt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);const gt=D.stencilWrite;a.setTest(gt),gt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),zt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?wt(i.SAMPLE_ALPHA_TO_COVERAGE):Wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function It(D){N!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),N=D)}function St(D){D!==Dx?(wt(i.CULL_FACE),D!==U&&(D===Vp?i.cullFace(i.BACK):D===Ux?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Wt(i.CULL_FACE),U=D}function ne(D){D!==B&&(G&&i.lineWidth(D),B=D)}function zt(D,tt,K){D?(wt(i.POLYGON_OFFSET_FILL),(P!==tt||O!==K)&&(P=tt,O=K,o.getReversed()&&(tt=-tt,K=-K),i.polygonOffset(tt,K))):Wt(i.POLYGON_OFFSET_FILL)}function _e(D){D?wt(i.SCISSOR_TEST):Wt(i.SCISSOR_TEST)}function ye(D){D===void 0&&(D=i.TEXTURE0+$-1),nt!==D&&(i.activeTexture(D),nt=D)}function Te(D,tt,K){K===void 0&&(nt===null?K=i.TEXTURE0+$-1:K=nt);let gt=st[K];gt===void 0&&(gt={type:void 0,texture:void 0},st[K]=gt),(gt.type!==D||gt.texture!==tt)&&(nt!==K&&(i.activeTexture(K),nt=K),i.bindTexture(D,tt||Gt[D]),gt.type=D,gt.texture=tt)}function F(){const D=st[nt];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function je(){try{i.compressedTexImage2D(...arguments)}catch(D){Kt("WebGLState:",D)}}function ge(){try{i.compressedTexImage3D(...arguments)}catch(D){Kt("WebGLState:",D)}}function Oe(){try{i.texSubImage2D(...arguments)}catch(D){Kt("WebGLState:",D)}}function xt(){try{i.texSubImage3D(...arguments)}catch(D){Kt("WebGLState:",D)}}function Ke(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Kt("WebGLState:",D)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Kt("WebGLState:",D)}}function Yt(){try{i.texStorage2D(...arguments)}catch(D){Kt("WebGLState:",D)}}function R(){try{i.texStorage3D(...arguments)}catch(D){Kt("WebGLState:",D)}}function T(){try{i.texImage2D(...arguments)}catch(D){Kt("WebGLState:",D)}}function W(){try{i.texImage3D(...arguments)}catch(D){Kt("WebGLState:",D)}}function lt(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function it(D,tt){u[D]!==tt&&(i.pixelStorei(D,tt),u[D]=tt)}function ft(D){Y.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Y.copy(D))}function _t(D){bt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),bt.copy(D))}function Q(D,tt){let K=c.get(tt);K===void 0&&(K=new WeakMap,c.set(tt,K));let gt=K.get(D);gt===void 0&&(gt=i.getUniformBlockIndex(tt,D.name),i.uniformBlockBinding(tt,gt,gt),K.set(D,gt))}function j(D,tt,K){const ht=c.get(tt).get(D);l[ht]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,ht,K),l[ht]=K)}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},nt=null,st={},f={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,x=null,y=null,M=null,b=null,w=null,_=null,S=new et(0,0,0),L=0,A=!1,N=null,U=null,B=null,P=null,O=null,Y.set(0,0,i.canvas.width,i.canvas.height),bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:wt,disable:Wt,bindFramebuffer:Ve,drawBuffers:qt,useProgram:ue,setBlending:pt,setMaterial:ut,setFlipSided:It,setCullFace:St,setLineWidth:ne,setPolygonOffset:zt,setScissorTest:_e,activeTexture:ye,bindTexture:Te,unbindTexture:F,compressedTexImage2D:je,compressedTexImage3D:ge,texImage2D:T,texImage3D:W,pixelStorei:it,getParameter:lt,updateUBOMapping:Q,uniformBlockBinding:j,texStorage2D:Yt,texStorage3D:R,texSubImage2D:Oe,texSubImage3D:xt,compressedTexSubImage2D:Ke,compressedTexSubImage3D:$t,scissor:ft,viewport:_t,reset:mt}}function cw(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap,u=new Set;let f;const d=new WeakMap,p=new Set,v=new FinalizationRegistry(R=>p.delete(R));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return m?new OffscreenCanvas(R,T):ol("canvas")}function x(R,T,W){let lt=1;const it=Yt(R);if((it.width>W||it.height>W)&&(lt=W/Math.max(it.width,it.height)),lt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ft=Math.floor(lt*it.width),_t=Math.floor(lt*it.height);f===void 0&&(f=g(ft,_t));const Q=T?g(ft,_t):f;return Q.width=ft,Q.height=_t,Q.getContext("2d").drawImage(R,0,0,ft,_t),Bt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ft+"x"+_t+")."),Q}else return"data"in R&&Bt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),R;return R}function y(R){return R.generateMipmaps}function M(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,T,W,lt,it,ft=!1){if(R!==null){if(i[R]!==void 0)return i[R];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let _t;lt&&(_t=t.get("EXT_texture_norm16"),_t||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=T;if(T===i.RED&&(W===i.FLOAT&&(Q=i.R32F),W===i.HALF_FLOAT&&(Q=i.R16F),W===i.UNSIGNED_BYTE&&(Q=i.R8),W===i.UNSIGNED_SHORT&&_t&&(Q=_t.R16_EXT),W===i.SHORT&&_t&&(Q=_t.R16_SNORM_EXT)),T===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.R8UI),W===i.UNSIGNED_SHORT&&(Q=i.R16UI),W===i.UNSIGNED_INT&&(Q=i.R32UI),W===i.BYTE&&(Q=i.R8I),W===i.SHORT&&(Q=i.R16I),W===i.INT&&(Q=i.R32I)),T===i.RG&&(W===i.FLOAT&&(Q=i.RG32F),W===i.HALF_FLOAT&&(Q=i.RG16F),W===i.UNSIGNED_BYTE&&(Q=i.RG8),W===i.UNSIGNED_SHORT&&_t&&(Q=_t.RG16_EXT),W===i.SHORT&&_t&&(Q=_t.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RG8UI),W===i.UNSIGNED_SHORT&&(Q=i.RG16UI),W===i.UNSIGNED_INT&&(Q=i.RG32UI),W===i.BYTE&&(Q=i.RG8I),W===i.SHORT&&(Q=i.RG16I),W===i.INT&&(Q=i.RG32I)),T===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),W===i.UNSIGNED_INT&&(Q=i.RGB32UI),W===i.BYTE&&(Q=i.RGB8I),W===i.SHORT&&(Q=i.RGB16I),W===i.INT&&(Q=i.RGB32I)),T===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),W===i.UNSIGNED_INT&&(Q=i.RGBA32UI),W===i.BYTE&&(Q=i.RGBA8I),W===i.SHORT&&(Q=i.RGBA16I),W===i.INT&&(Q=i.RGBA32I)),T===i.RGB&&(W===i.UNSIGNED_SHORT&&_t&&(Q=_t.RGB16_EXT),W===i.SHORT&&_t&&(Q=_t.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),T===i.RGBA){const j=ft?Xc:Me.getTransfer(it);W===i.FLOAT&&(Q=i.RGBA32F),W===i.HALF_FLOAT&&(Q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Q=j===Ue?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&_t&&(Q=_t.RGBA16_EXT),W===i.SHORT&&_t&&(Q=_t.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(R,T){let W;return R?T===null||T===is||T===Ro?W=i.DEPTH24_STENCIL8:T===di?W=i.DEPTH32F_STENCIL8:T===nl&&(W=i.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===is||T===Ro?W=i.DEPTH_COMPONENT24:T===di?W=i.DEPTH_COMPONENT32F:T===nl&&(W=i.DEPTH_COMPONENT16),W}function S(R,T){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==un&&R.minFilter!==fn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function L(R){const T=new WeakRef(R);n.get(R).__ref=T,p.add(T),v.register(R,T,T)}function A(R){const T=n.get(R).__ref;T!==void 0&&(p.delete(T),v.unregister(T))}function N(R){B(R.target)}function U(R){P(R.target)}function B(R){R.removeEventListener("dispose",N),A(R),$(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function P(R){R.removeEventListener("dispose",U),A(R),ot(R)}function O(){for(const R of p){const T=R.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):B(T))}p.clear(),u.clear()}function $(R){const T=n.get(R);if(T.__webglInit===void 0)return;const W=R.source,lt=d.get(W);if(lt){const it=lt[T.__cacheKey];it.usedTimes--,it.usedTimes===0&&G(R),Object.keys(lt).length===0&&d.delete(W)}n.remove(R)}function G(R){const T=n.get(R);i.deleteTexture(T.__webglTexture);const W=R.source,lt=d.get(W);delete lt[T.__cacheKey],o.memory.textures--}function ot(R){const T=n.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();const W=R.depthTexture;if(W&&W.renderTarget===R&&B(W),R.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(T.__webglFramebuffer[it]))for(let ft=0;ft<T.__webglFramebuffer[it].length;ft++)i.deleteFramebuffer(T.__webglFramebuffer[it][ft]);else i.deleteFramebuffer(T.__webglFramebuffer[it]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[it])}else{if(Array.isArray(T.__webglFramebuffer))for(let it=0;it<T.__webglFramebuffer.length;it++)i.deleteFramebuffer(T.__webglFramebuffer[it]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let it=0;it<T.__webglColorRenderbuffer.length;it++)T.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[it]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const lt=R.textures;for(let it=0,ft=lt.length;it<ft;it++){const _t=n.get(lt[it]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),o.memory.textures--),n.remove(lt[it])}n.remove(R)}let Z=0;function nt(){Z=0}function st(){return Z}function Rt(R){Z=R}function Ft(){const R=Z;return R>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,R}function Y(R){const T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function bt(R,T){const W=n.get(R);if(R.isVideoTexture&&Ke(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){const lt=R.image;if(lt===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(W,R,T);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+T)}function Pt(R,T){const W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){ut(W,R,T);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+T)}function Gt(R,T){const W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){ut(W,R,T);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+T)}function wt(R,T){const W=n.get(R);if(R.version>0&&W.__version!==R.version){It(W,R,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+T)}const Wt={[Cs]:i.REPEAT,[Qi]:i.CLAMP_TO_EDGE,[Hc]:i.MIRRORED_REPEAT},Ve={[un]:i.NEAREST,[zg]:i.NEAREST_MIPMAP_NEAREST,[Sa]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[_c]:i.LINEAR_MIPMAP_NEAREST,[Ji]:i.LINEAR_MIPMAP_LINEAR},qt={[l_]:i.NEVER,[Yg]:i.ALWAYS,[c_]:i.LESS,[qg]:i.LEQUAL,[h_]:i.EQUAL,[Zg]:i.GEQUAL,[u_]:i.GREATER,[f_]:i.NOTEQUAL};function ue(R,T){if(T.type===di&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===fn||T.magFilter===_c||T.magFilter===Sa||T.magFilter===Ji||T.minFilter===fn||T.minFilter===_c||T.minFilter===Sa||T.minFilter===Ji)&&Bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Wt[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Wt[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Wt[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ve[T.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ve[T.minFilter]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,qt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===un||T.minFilter!==Sa&&T.minFilter!==Ji||T.type===di&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function xe(R,T){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",N),L(T));const lt=T.source;let it=d.get(lt);it===void 0&&(it={},d.set(lt,it));const ft=Y(T);if(ft!==R.__cacheKey){it[ft]===void 0&&(it[ft]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),it[ft].usedTimes++;const _t=it[R.__cacheKey];_t!==void 0&&(it[R.__cacheKey].usedTimes--,_t.usedTimes===0&&G(T)),R.__cacheKey=ft,R.__webglTexture=it[ft].texture}return W}function rt(R,T,W){return Math.floor(Math.floor(R/W)/T)}function pt(R,T,W,lt){const ft=R.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,W,lt,T.data);else{ft.sort((D,tt)=>D.start-tt.start);let _t=0;for(let D=1;D<ft.length;D++){const tt=ft[_t],K=ft[D],gt=tt.start+tt.count,ht=rt(K.start,T.width,4),dt=rt(tt.start,T.width,4);K.start<=gt+1&&ht===dt&&rt(K.start+K.count-1,T.width,4)===ht?tt.count=Math.max(tt.count,K.start+K.count-tt.start):(++_t,ft[_t]=K)}ft.length=_t+1;const Q=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let D=0,tt=ft.length;D<tt;D++){const K=ft[D],gt=Math.floor(K.start/4),ht=Math.ceil(K.count/4),dt=gt%T.width,Ht=Math.floor(gt/T.width),ae=ht,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ht),e.texSubImage2D(i.TEXTURE_2D,0,dt,Ht,ae,ct,W,lt,T.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function ut(R,T,W){let lt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(lt=i.TEXTURE_3D);const it=xe(R,T),ft=T.source;e.bindTexture(lt,R.__webglTexture,i.TEXTURE0+W);const _t=n.get(ft);if(ft.version!==_t.__version||it===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ct=Me.getPrimaries(Me.workingColorSpace),Vt=T.colorSpace===_s?null:Me.getPrimaries(T.colorSpace),ie=T.colorSpace===_s||ct===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let j=x(T.image,!1,s.maxTextureSize);j=$t(T,j);const mt=r.convert(T.format,T.colorSpace),D=r.convert(T.type);let tt=w(T.internalFormat,mt,D,T.normalized,T.colorSpace,T.isVideoTexture);ue(lt,T);let K;const gt=T.mipmaps,ht=T.isVideoTexture!==!0,dt=_t.__version===void 0||it===!0,Ht=ft.dataReady,ae=S(T,j);if(T.isDepthTexture)tt=_(T.format===Ws,T.type),dt&&(ht?e.texStorage2D(i.TEXTURE_2D,1,tt,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,tt,j.width,j.height,0,mt,D,null));else if(T.isDataTexture)if(gt.length>0){ht&&dt&&e.texStorage2D(i.TEXTURE_2D,ae,tt,gt[0].width,gt[0].height);for(let ct=0,Vt=gt.length;ct<Vt;ct++)K=gt[ct],ht?Ht&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,mt,D,K.data):e.texImage2D(i.TEXTURE_2D,ct,tt,K.width,K.height,0,mt,D,K.data);T.generateMipmaps=!1}else ht?(dt&&e.texStorage2D(i.TEXTURE_2D,ae,tt,j.width,j.height),Ht&&pt(T,j,mt,D)):e.texImage2D(i.TEXTURE_2D,0,tt,j.width,j.height,0,mt,D,j.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ht&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,tt,gt[0].width,gt[0].height,j.depth);for(let ct=0,Vt=gt.length;ct<Vt;ct++)if(K=gt[ct],T.format!==Li)if(mt!==null)if(ht){if(Ht)if(T.layerUpdates.size>0){const ie=V0(K.width,K.height,T.format,T.type);for(const Tt of T.layerUpdates){const De=K.data.subarray(Tt*ie/K.data.BYTES_PER_ELEMENT,(Tt+1)*ie/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Tt,K.width,K.height,1,mt,De)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,j.depth,mt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,tt,K.width,K.height,j.depth,0,K.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,j.depth,mt,D,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,tt,K.width,K.height,j.depth,0,mt,D,K.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ht&&dt&&e.texStorage2D(i.TEXTURE_2D,ae,tt,gt[0].width,gt[0].height);for(let ct=0,Vt=gt.length;ct<Vt;ct++)K=gt[ct],T.format!==Li?mt!==null?ht?Ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,mt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,tt,K.width,K.height,0,K.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Ht&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,mt,D,K.data):e.texImage2D(i.TEXTURE_2D,ct,tt,K.width,K.height,0,mt,D,K.data)}else if(T.isDataArrayTexture)if(ht){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,tt,j.width,j.height,j.depth),Ht)if(T.layerUpdates.size>0){const ct=V0(j.width,j.height,T.format,T.type);for(const Vt of T.layerUpdates){const ie=j.data.subarray(Vt*ct/j.data.BYTES_PER_ELEMENT,(Vt+1)*ct/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,j.width,j.height,1,mt,D,ie)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,mt,D,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,j.width,j.height,j.depth,0,mt,D,j.data);else if(T.isData3DTexture)ht?(dt&&e.texStorage3D(i.TEXTURE_3D,ae,tt,j.width,j.height,j.depth),Ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,mt,D,j.data)):e.texImage3D(i.TEXTURE_3D,0,tt,j.width,j.height,j.depth,0,mt,D,j.data);else if(T.isFramebufferTexture){if(dt)if(ht)e.texStorage2D(i.TEXTURE_2D,ae,tt,j.width,j.height);else{let ct=j.width,Vt=j.height;for(let ie=0;ie<ae;ie++)e.texImage2D(i.TEXTURE_2D,ie,tt,ct,Vt,0,mt,D,null),ct>>=1,Vt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){const ct=i.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),j.parentNode!==ct){ct.appendChild(j),u.add(T),ct.onpaint=Vt=>{const ie=Vt.changedElements;for(const Tt of u)ie.includes(Tt.image)&&(Tt.needsUpdate=!0)},ct.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{const ie=i.RGBA,Tt=i.RGBA,De=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ie,Tt,De,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(gt.length>0){if(ht&&dt){const ct=Yt(gt[0]);e.texStorage2D(i.TEXTURE_2D,ae,tt,ct.width,ct.height)}for(let ct=0,Vt=gt.length;ct<Vt;ct++)K=gt[ct],ht?Ht&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,mt,D,K):e.texImage2D(i.TEXTURE_2D,ct,tt,mt,D,K);T.generateMipmaps=!1}else if(ht){if(dt){const ct=Yt(j);e.texStorage2D(i.TEXTURE_2D,ae,tt,ct.width,ct.height)}Ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,D,j)}else e.texImage2D(i.TEXTURE_2D,0,tt,mt,D,j);y(T)&&T.mipmapsAutoUpdate===!0&&M(lt),_t.__version=ft.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function It(R,T,W){if(T.image.length!==6)return;const lt=xe(R,T),it=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);const ft=n.get(it);if(it.version!==ft.__version||lt===!0){e.activeTexture(i.TEXTURE0+W);const _t=Me.getPrimaries(Me.workingColorSpace),Q=T.colorSpace===_s?null:Me.getPrimaries(T.colorSpace),j=T.colorSpace===_s||_t===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const mt=T.isCompressedTexture||T.image[0].isCompressedTexture,D=T.image[0]&&T.image[0].isDataTexture,tt=[];for(let Tt=0;Tt<6;Tt++)!mt&&!D?tt[Tt]=x(T.image[Tt],!0,s.maxCubemapSize):tt[Tt]=D?T.image[Tt].image:T.image[Tt],tt[Tt]=$t(T,tt[Tt]);const K=tt[0],gt=r.convert(T.format,T.colorSpace),ht=r.convert(T.type);let dt=w(T.internalFormat,gt,ht,T.normalized,T.colorSpace);const Ht=T.isVideoTexture!==!0,ae=ft.__version===void 0||lt===!0,ct=it.dataReady;let Vt=S(T,K);ue(i.TEXTURE_CUBE_MAP,T);let ie;if(T.isDepthTexture){if(dt=_(T.format===Ws,T.type),ae)if(Ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,dt,K.width,K.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,dt,K.width,K.height,0,gt,ht,null)}else if(mt){Ht&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,dt,K.width,K.height);for(let Tt=0;Tt<6;Tt++){ie=tt[Tt].mipmaps;for(let De=0;De<ie.length;De++){const vn=ie[De];T.format!==Li?gt!==null?Ht?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,De,0,0,vn.width,vn.height,gt,vn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,De,dt,vn.width,vn.height,0,vn.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,De,0,0,vn.width,vn.height,gt,ht,vn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,De,dt,vn.width,vn.height,0,gt,ht,vn.data)}}}else{if(ie=T.mipmaps,Ht&&ae){ie.length>0&&Vt++;const Tt=Yt(tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,dt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(D){Ht?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,tt[Tt].width,tt[Tt].height,gt,ht,tt[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,dt,tt[Tt].width,tt[Tt].height,0,gt,ht,tt[Tt].data);for(let De=0;De<ie.length;De++){const Ps=ie[De].image[Tt].image;Ht?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,De+1,0,0,Ps.width,Ps.height,gt,ht,Ps.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,De+1,dt,Ps.width,Ps.height,0,gt,ht,Ps.data)}}else{Ht?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,gt,ht,tt[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,dt,gt,ht,tt[Tt]);for(let De=0;De<ie.length;De++){const vn=ie[De];Ht?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,De+1,0,0,gt,ht,vn.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,De+1,dt,gt,ht,vn.image[Tt])}}}y(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ft.__version=it.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function St(R,T,W,lt,it,ft){const _t=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),j=w(W.internalFormat,_t,Q,W.normalized,W.colorSpace),mt=n.get(T),D=n.get(W);if(D.__renderTarget=T,!mt.__hasExternalTextures){const tt=Math.max(1,T.width>>ft),K=Math.max(1,T.height>>ft);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,ft,j,tt,K,T.depth,0,_t,Q,null):e.texImage2D(it,ft,j,tt,K,0,_t,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),xt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,it,D.__webglTexture,0,Oe(T)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,it,D.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(R,T,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){const lt=T.depthTexture,it=lt&&lt.isDepthTexture?lt.type:null,ft=_(T.stencilBuffer,it),_t=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(T),ft,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(T),ft,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ft,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,R)}else{const lt=T.textures;for(let it=0;it<lt.length;it++){const ft=lt[it],_t=r.convert(ft.format,ft.colorSpace),Q=r.convert(ft.type),j=w(ft.internalFormat,_t,Q,ft.normalized,ft.colorSpace);xt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(T),j,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(T),j,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,j,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(R,T,W){const lt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const it=n.get(T.depthTexture);it.__renderTarget=T;const ft=lt?T.depthTexture.image[0]:T.depthTexture.image;(!it.__webglTexture||ft.width!==T.width||ft.height!==T.height)&&(ft.width=T.width,ft.height=T.height,T.depthTexture.needsUpdate=!0),lt?wt(T.depthTexture,0):bt(T.depthTexture,0);const _t=it.__webglTexture,Q=Oe(T),j=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,mt=T.depthTexture.format===Ws?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===nr)xt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,j,_t,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,mt,j,_t,0);else if(T.depthTexture.format===Ws)xt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,j,_t,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,mt,j,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _e(R){const T=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){const lt=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),lt){const it=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,lt.removeEventListener("dispose",it)};lt.addEventListener("dispose",it),T.__depthDisposeCallback=it}T.__boundDepthTexture=lt}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let lt=0;lt<6;lt++)zt(T.__webglFramebuffer[lt],R,lt);else R.texture.mipmaps.length>0?zt(T.__webglFramebuffer[0],R,0):zt(T.__webglFramebuffer,R,0);else if(W){T.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[lt]),T.__webglDepthbuffer[lt]===void 0)T.__webglDepthbuffer[lt]=i.createRenderbuffer(),ne(T.__webglDepthbuffer[lt],R,!1);else{const it=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ft)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ne(T.__webglDepthbuffer,R,!1);else{const it=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(R,T,W){const lt=n.get(R);T!==void 0&&St(lt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&_e(R)}function Te(R){const T=R.texture,W=n.get(R),lt=n.get(T);R.addEventListener("dispose",U),L(R);const it=R.textures,ft=R.isWebGLCubeRenderTarget===!0,_t=it.length>1;if(_t||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=T.version,o.memory.textures++),ft){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let j=0;j<T.mipmaps.length;j++)W.__webglFramebuffer[Q][j]=i.createFramebuffer()}else W.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)W.__webglFramebuffer[Q]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(_t)for(let Q=0,j=it.length;Q<j;Q++){const mt=n.get(it[Q]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&xt(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<it.length;Q++){const j=it[Q];W.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);const mt=r.convert(j.format,j.colorSpace),D=r.convert(j.type),tt=w(j.internalFormat,mt,D,j.normalized,j.colorSpace,R.isXRRenderTarget===!0),K=Oe(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,tt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ne(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),ue(i.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)St(W.__webglFramebuffer[Q][j],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else St(W.__webglFramebuffer[Q],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);y(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let Q=0,j=it.length;Q<j;Q++){const mt=it[Q],D=n.get(mt);let tt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,D.__webglTexture),ue(tt,mt),St(W.__webglFramebuffer,R,mt,i.COLOR_ATTACHMENT0+Q,tt,0),y(mt)&&M(tt)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,lt.__webglTexture),ue(Q,T),T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)St(W.__webglFramebuffer[j],R,T,i.COLOR_ATTACHMENT0,Q,j);else St(W.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,Q,0);y(T)?M(Q):T.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&_e(R)}function F(R){const T=R.textures;for(let W=0,lt=T.length;W<lt;W++){const it=T[W];if(y(it)&&it.mipmapsAutoUpdate===!0){const ft=b(R),_t=n.get(it).__webglTexture;e.bindTexture(ft,_t),M(ft),e.unbindTexture()}}}const je=[];function ge(R){if(R.samples>0){if(xt(R)===!1){const T=R.textures,W=R.width,lt=R.height;let it=i.COLOR_BUFFER_BIT;const ft=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(R),Q=T.length>1;if(Q)for(let mt=0;mt<T.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let mt=0;mt<T.length;mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[mt]);const D=n.get(T[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,W,lt,0,0,W,lt,it,i.NEAREST),l===!0&&(je.length=0,je.push(i.COLOR_ATTACHMENT0+mt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&je.push(ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,je))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let mt=0;mt<T.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[mt]);const D=n.get(T[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,D,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Oe(R){return Math.min(s.maxSamples,R.samples)}function xt(R){const T=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ke(R){const T=o.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function $t(R,T){const W=R.colorSpace,lt=R.format,it=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==ai&&W!==_s&&(Me.getTransfer(W)===Ue?(lt!==Li||it!==ii)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",W)),T}function Yt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ft,this.resetTextureUnits=nt,this.getTextureUnits=st,this.setTextureUnits=Rt,this.setTexture2D=bt,this.setTexture2DArray=Pt,this.setTexture3D=Gt,this.setTextureCube=wt,this.rebindTextures=ye,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=St,this.useMultisampledRTT=xt,this.dispose=O}function hw(i,t){function e(n,s=_s){let r;const o=Me.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===xd)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_d)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gg)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vg)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bg)return i.BYTE;if(n===Hg)return i.SHORT;if(n===nl)return i.UNSIGNED_SHORT;if(n===vd)return i.INT;if(n===is)return i.UNSIGNED_INT;if(n===di)return i.FLOAT;if(n===ss)return i.HALF_FLOAT;if(n===Wg)return i.ALPHA;if(n===$g)return i.RGB;if(n===Li)return i.RGBA;if(n===nr)return i.DEPTH_COMPONENT;if(n===Ws)return i.DEPTH_STENCIL;if(n===bh)return i.RED;if(n===Md)return i.RED_INTEGER;if(n===Ur)return i.RG;if(n===yd)return i.RG_INTEGER;if(n===bd)return i.RGBA_INTEGER;if(n===Mc||n===yc||n===bc||n===Sc)if(o===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===af||n===lf||n===cf||n===hf)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===af)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uf||n===ff||n===df||n===pf||n===mf||n===Gc||n===gf)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===uf||n===ff)return o===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===df)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===pf)return r.COMPRESSED_R11_EAC;if(n===mf)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Gc)return r.COMPRESSED_RG11_EAC;if(n===gf)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===vf||n===xf||n===_f||n===Mf||n===yf||n===bf||n===Sf||n===wf||n===Tf||n===Ef||n===Af||n===Rf||n===Cf||n===Lf)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_f)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ef)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Af)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pf||n===If||n===Nf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Pf)return o===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===If)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Df||n===Uf||n===Vc||n===kf)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Df)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ro?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const uw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fw=`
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

}`;class dw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new h1(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new dn({vertexShader:uw,fragmentShader:fw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class pw extends or{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null;const v=typeof XRWebGLBinding<"u",m=new dw,g={},x=e.getContextAttributes();let y=null,M=null;const b=[],w=[],_=new at;let S=null,L=null;const A=new jn;A.viewport=new Ie;const N=new jn;N.viewport=new Ie;const U=[A,N],B=new fM;let P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let bt=b[Y];return bt===void 0&&(bt=new iu,b[Y]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(Y){let bt=b[Y];return bt===void 0&&(bt=new iu,b[Y]=bt),bt.getGripSpace()},this.getHand=function(Y){let bt=b[Y];return bt===void 0&&(bt=new iu,b[Y]=bt),bt.getHandSpace()};function $(Y){const bt=w.indexOf(Y.inputSource);if(bt===-1)return;const Pt=b[bt];Pt!==void 0&&(Pt.update(Y.inputSource,Y.frame,c||o),Pt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ot);for(let Y=0;Y<b.length;Y++){const bt=w[Y];bt!==null&&(w[Y]=null,b[Y].disconnect(bt))}P=null,O=null,m.reset();for(const Y in g)delete g[Y];if(t.setRenderTarget(y),d=null,f=null,u=null,s=null,M=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),L!==null){const Y=L.camera;Y.fov=L.fov,Y.zoom=L.zoom,Y.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ot),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,Gt=null,wt=null;x.depth&&(wt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=x.stencil?Ws:nr,Gt=x.stencil?Ro:is);const Wt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Wt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new gi(f.textureWidth,f.textureHeight,{format:Li,type:ii,depthTexture:new kr(f.textureWidth,f.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Pt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new gi(d.framebufferWidth,d.framebufferHeight,{format:Li,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ft.setContext(s),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ot(Y){for(let bt=0;bt<Y.removed.length;bt++){const Pt=Y.removed[bt],Gt=w.indexOf(Pt);Gt>=0&&(w[Gt]=null,b[Gt].disconnect(Pt))}for(let bt=0;bt<Y.added.length;bt++){const Pt=Y.added[bt];let Gt=w.indexOf(Pt);if(Gt===-1){for(let Wt=0;Wt<b.length;Wt++)if(Wt>=w.length){w.push(Pt),Gt=Wt;break}else if(w[Wt]===null){w[Wt]=Pt,Gt=Wt;break}if(Gt===-1)break}const wt=b[Gt];wt&&wt.connect(Pt)}}function Z(Y,bt){bt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(bt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let bt=Y.near,Pt=Y.far;m.texture!==null&&(m.depthNear>0&&(bt=m.depthNear),m.depthFar>0&&(Pt=m.depthFar)),B.near=N.near=A.near=bt,B.far=N.far=A.far=Pt,(P!==B.near||O!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),P=B.near,O=B.far),B.layers.mask=Y.layers.mask|6,A.layers.mask=B.layers.mask&-5,N.layers.mask=B.layers.mask&-3;const Gt=Y.parent,wt=B.cameras;Z(B,Gt);for(let Wt=0;Wt<wt.length;Wt++)Z(wt[Wt],Gt);B.projectionMatrix.copy(A.projectionMatrix),B.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&Y.isPerspectiveCamera&&(L={camera:Y,fov:Y.fov,zoom:Y.zoom}),nt(Y,B,Gt)};function nt(Y,bt,Pt){Pt===null?Y.matrix.copy(bt.matrixWorld):(Y.matrix.copy(Pt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(bt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(bt.projectionMatrix),Y.projectionMatrixInverse.copy(bt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Lo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(Y){return g[Y]};let st=null;function Rt(Y,bt){if(h=bt.getViewerPose(c||o),p=bt,h!==null){const Pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Gt=!1;Pt.length!==B.cameras.length&&(B.cameras.length=0,Gt=!0);for(let qt=0;qt<Pt.length;qt++){const ue=Pt[qt];let xe=null;if(d!==null)xe=d.getViewport(ue);else{const pt=u.getViewSubImage(f,ue);xe=pt.viewport,qt===0&&(t.setRenderTargetTextures(M,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(M))}let rt=U[qt];rt===void 0&&(rt=new jn,rt.layers.enable(qt),rt.viewport=new Ie,U[qt]=rt),rt.matrix.fromArray(ue.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(ue.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(xe.x,xe.y,xe.width,xe.height),qt===0&&(B.matrix.copy(rt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Gt===!0&&B.cameras.push(rt)}const wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const qt=u.getDepthInformation(Pt[0]);qt&&qt.isValid&&qt.texture&&m.init(qt,s.renderState)}if(wt&&wt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let qt=0;qt<Pt.length;qt++){const ue=Pt[qt].camera;if(ue){let xe=g[ue];xe||(xe=new h1,g[ue]=xe);const rt=u.getCameraImage(ue);xe.sourceTexture=rt}}}}for(let Pt=0;Pt<b.length;Pt++){const Gt=w[Pt],wt=b[Pt];Gt!==null&&wt!==void 0&&wt.update(Gt,bt,c||o)}st&&st(Y,bt),bt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:bt}),p=null}const Ft=new C1;Ft.setAnimationLoop(Rt),this.setAnimationLoop=function(Y){st=Y},this.dispose=function(){}}}const mw=new Zt,z1=new Qt;z1.set(-1,0,0,0,1,0,0,0,1);function gw(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,b1(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,x,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Hn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Hn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const x=t.get(g),y=x.envMap,M=x.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(mw.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(z1),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=y*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Hn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vw(i,t,e,n){let s={},r={};function o(x,y){const M=y.program;n.uniformBlockBinding(x,M,s[x.id])}function a(x,y){let M=s[x.id];M===void 0&&(p(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",m));const b=y.program;n.updateUBOMapping(x,b);const w=t.render.frame;r[x.id]!==w&&(c(x),r[x.id]=w)}function l(x){const y=i.createBuffer(),M=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(x){const y=s[x.id],M=x.uniforms,b=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,_=M.length;w<_;w++){const S=M[w];if(Array.isArray(S))for(let L=0,A=S.length;L<A;L++)h(S[L],w,L,b);else h(S,w,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,y,M,b){if(f(x,y,M,b)===!0){const w=x.__offset,_=x.value;if(Array.isArray(_)){let S=0;for(let L=0;L<_.length;L++){const A=_[L],N=v(A,!0);u(A,x.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,x.__data)}}function u(x,y,M){typeof x=="number"||typeof x=="boolean"?y[M]=x:x.isMatrix3?(y[M]=x.elements[0],y[M+1]=x.elements[1],y[M+2]=x.elements[2],y[M+3]=0,y[M+4]=x.elements[3],y[M+5]=x.elements[4],y[M+6]=x.elements[5],y[M+7]=0,y[M+8]=x.elements[6],y[M+9]=x.elements[7],y[M+10]=x.elements[8],y[M+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-M),M):x.toArray(y,M)}function f(x,y,M,b){const w=x.value,_=y+"_"+M;if(Array.isArray(w)){b[_]===void 0&&(b[_]=[]);const S=b[_];let L=!1;for(let A=0;A<w.length;A++)d(w[A],S,A)===!0&&(L=!0);return L}return d(w,b,_)}function d(x,y,M){if(y[M]===void 0)return typeof x=="number"||typeof x=="boolean"?y[M]=x:ArrayBuffer.isView(x)?y[M]=x.slice():y[M]=x.clone(),!0;{const b=y[M];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return y[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function p(x){const y=x.uniforms;let M=0;const b=16;for(let _=0,S=y.length;_<S;_++){const L=Array.isArray(y[_])?y[_]:[y[_]];for(let A=0,N=L.length;A<N;A++){const U=L[A],B=Array.isArray(U.value)?U.value:[U.value],P=Array.isArray(y[_])||Array.isArray(U.value);let O=M;for(let G=0,ot=B.length;G<ot;G++){const Z=B[G],nt=v(Z,P),st=M%b,Rt=st%nt.boundary,Ft=st+Rt;M+=Rt,Ft!==0&&b-Ft<nt.storage&&(M+=b-Ft),G===0&&(O=M),M+=nt.storage}const $=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new $((M-O)/Float32Array.BYTES_PER_ELEMENT),U.__offset=O}}const w=M%b;return w>0&&(M+=b-w),x.__size=M,x.__cache={},this}function v(x,y){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(x){const y=x.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}const xw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let zi=null;function _w(){return zi===null&&(zi=new Eh(xw,16,16,Ur,ss),zi.name="DFG_LUT",zi.minFilter=fn,zi.magFilter=fn,zi.wrapS=Qi,zi.wrapT=Qi,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}class Mw{constructor(t={}){const{canvas:e=m_(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ii}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const v=d,m=new Set([bd,yd,Md]),g=new Set([ii,is,nl,Ro,xd,_d]),x=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let b=null,w=null;const _=[],S=[];let L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let N=!1,U=null,B=null,P=null,O=null;this._outputColorSpace=on;let $=0,G=0,ot=null,Z=-1,nt=null;const st=new Ie,Rt=new Ie;let Ft=null;const Y=new et(0);let bt=0,Pt=e.width,Gt=e.height,wt=1,Wt=null,Ve=null;const qt=new Ie(0,0,Pt,Gt),ue=new Ie(0,0,Pt,Gt);let xe=!1;const rt=new No,pt=new Ld;let ut=!1,It=!1;const St=new Zt,ne=new I,zt=new Ie,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ye=!1;function Te(){return ot===null?wt:1}let F=n;function je(E,k){return e.getContext(E,k)}let ge,Oe,xt,Ke,$t,Yt,R,T,W,lt,it,ft,_t,Q,j,mt,D,tt,K,gt,ht,dt,Ht;try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${dd}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",ie,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),F===null){const k="webgl2";if(F=je(k,E),F===null)throw je(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(E){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Kt("WebGLRenderer: "+E.message),E}function ae(){ge=new SS(F),ge.init(),ht=new hw(F,ge),Oe=new fS(F,ge,t,ht),xt=new lw(F,ge),Oe.reversedDepthBuffer&&f&&xt.buffers.depth.setReversed(!0),B=F.createFramebuffer(),P=F.createFramebuffer(),O=F.createFramebuffer(),Ke=new ES(F),$t=new Z3,Yt=new cw(F,ge,xt,$t,Oe,ht,Ke),R=new bS(A),T=new RM(F),dt=new hS(F,T),W=new wS(F,T,Ke,dt),lt=new RS(F,W,T,dt,Ke),tt=new AS(F,Oe,Yt),j=new dS($t),it=new q3(A,R,ge,Oe,dt,j),ft=new gw(A,$t),_t=new K3,Q=new nw(ge),D=new cS(A,R,xt,lt,p,l),mt=new aw(A,lt,Oe),Ht=new vw(F,Ke,Oe,xt),K=new uS(F,ge,Ke),gt=new TS(F,ge,Ke),Ke.programs=it.programs,A.capabilities=Oe,A.extensions=ge,A.properties=$t,A.renderLists=_t,A.shadowMap=mt,A.state=xt,A.info=Ke}v!==ii&&(L=new LS(v,e.width,e.height,a,s,r));const ct=new pw(A,F);this.xr=ct,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const E=ge.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ge.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(E){E!==void 0&&(wt=E,this.setSize(Pt,Gt,!1))},this.getSize=function(E){return E.set(Pt,Gt)},this.setSize=function(E,k,q=!0){if(ct.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=E,Gt=k,e.width=Math.floor(E*wt),e.height=Math.floor(k*wt),q===!0&&(e.style.width=E+"px",e.style.height=k+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(Pt*wt,Gt*wt).floor()},this.setDrawingBufferSize=function(E,k,q){Pt=E,Gt=k,wt=q,e.width=Math.floor(E*q),e.height=Math.floor(k*q),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(v===ii){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(st)},this.getViewport=function(E){return E.copy(qt)},this.setViewport=function(E,k,q,V){E.isVector4?qt.set(E.x,E.y,E.z,E.w):qt.set(E,k,q,V),xt.viewport(st.copy(qt).multiplyScalar(Te()).round())},this.getScissor=function(E){return E.copy(ue)},this.setScissor=function(E,k,q,V){E.isVector4?ue.set(E.x,E.y,E.z,E.w):ue.set(E,k,q,V),xt.scissor(Rt.copy(ue).multiplyScalar(Te()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(E){xt.setScissorTest(xe=E)},this.setOpaqueSort=function(E){Wt=E},this.setTransparentSort=function(E){Ve=E},this.getClearColor=function(E){return E.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,q=!0){let V=0;if(E){let X=!1;if(ot!==null){const Mt=ot.texture.format;X=m.has(Mt)}if(X){const Mt=ot.texture.type,Nt=g.has(Mt),vt=D.getClearColor(),Ct=D.getClearAlpha(),Ot=vt.r,jt=vt.g,be=vt.b;Nt?(x[0]=Ot,x[1]=jt,x[2]=be,x[3]=Ct,F.clearBufferuiv(F.COLOR,0,x)):(y[0]=Ot,y[1]=jt,y[2]=be,y[3]=Ct,F.clearBufferiv(F.COLOR,0,y))}else V|=F.COLOR_BUFFER_BIT}k&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),D.dispose(),_t.dispose(),Q.dispose(),Yt.dispose(),$t.dispose(),R.dispose(),lt.dispose(),W.dispose(),dt.dispose(),Ht.dispose(),it.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Np),ct.removeEventListener("sessionend",Dp),lr.stop()};function Vt(E){E.preventDefault(),qc("WebGLRenderer: Context Lost."),N=!0}function ie(){qc("WebGLRenderer: Context Restored."),N=!1;const E=Ke.autoReset,k=mt.enabled,q=mt.autoUpdate,V=mt.needsUpdate,X=mt.type;ae(),Ke.autoReset=E,mt.enabled=k,mt.autoUpdate=q,mt.needsUpdate=V,mt.type=X}function Tt(E){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function De(E){const k=E.target;k.removeEventListener("dispose",De),vn(k)}function vn(E){Ps(E),$t.remove(E)}function Ps(E){const k=$t.get(E).programs;k!==void 0&&(k.forEach(function(q){it.releaseProgram(q)}),E.isShaderMaterial&&it.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,q,V,X,Mt){k===null&&(k=_e);const Nt=X.isMesh&&X.matrixWorld.determinantAffine()<0,vt=Px(E,k,q,V,X);xt.setMaterial(V,Nt);let Ct=q.index,Ot=1;if(V.wireframe===!0){if(Ct=W.getWireframeAttribute(q),Ct===void 0)return;Ot=2}const jt=q.drawRange,be=q.attributes.position;let Dt=jt.start*Ot,Se=(jt.start+jt.count)*Ot;Mt!==null&&(Dt=Math.max(Dt,Mt.start*Ot),Se=Math.min(Se,(Mt.start+Mt.count)*Ot)),Ct!==null?(Dt=Math.max(Dt,0),Se=Math.min(Se,Ct.count)):be!=null&&(Dt=Math.max(Dt,0),Se=Math.min(Se,be.count));const tn=Se-Dt;if(tn<0||tn===1/0)return;dt.setup(X,V,vt,q,Ct);let Ge,ze=K;if(Ct!==null&&(Ge=T.get(Ct),ze=gt,ze.setIndex(Ge)),X.isMesh)V.wireframe===!0?(xt.setLineWidth(V.wireframeLinewidth*Te()),ze.setMode(F.LINES)):ze.setMode(F.TRIANGLES);else if(X.isLine){let An=V.linewidth;An===void 0&&(An=1),xt.setLineWidth(An*Te()),X.isLineSegments?ze.setMode(F.LINES):X.isLineLoop?ze.setMode(F.LINE_LOOP):ze.setMode(F.LINE_STRIP)}else X.isPoints?ze.setMode(F.POINTS):X.isSprite&&ze.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))ze.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const An=X._multiDrawStarts,Ut=X._multiDrawCounts,kn=X._multiDrawCount,Re=Ct?T.get(Ct).bytesPerElement:1,cr=$t.get(V).currentProgram.getUniforms();for(let Rn=0;Rn<kn;Rn++)cr.setValue(F,"_gl_DrawID",Rn),ze.render(An[Rn]/Re,Ut[Rn])}else if(X.isInstancedMesh)ze.renderInstances(Dt,tn,X.count);else if(q.isInstancedBufferGeometry){const An=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ut=Math.min(q.instanceCount,An);ze.renderInstances(Dt,tn,Ut)}else ze.render(Dt,tn)};function Ip(E,k,q,V){U!==null&&E.isNodeMaterial&&U.setObject(V,E),ut===!0&&j.setState(E,q,!1),E.transparent===!0&&E.side===ni&&E.forceSinglePass===!1?(E.side=Hn,E.needsUpdate=!0,Jo(E,k,V),E.side=er,E.needsUpdate=!0,Jo(E,k,V),E.side=ni):Jo(E,k,V)}this.compile=function(E,k,q=null){q===null&&(q=E),U!==null&&U.renderStart(E,k,q),w=Q.get(q),w.init(k),S.push(w),q.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),E!==q&&E.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),It=this.localClippingEnabled,ut=j.init(this.clippingPlanes,It),ut===!0&&j.setGlobalState(this.clippingPlanes,k),U!==null&&mt.render(w.state.shadowsArray,q,k);const V=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Mt=X.material;if(Mt)if(Array.isArray(Mt))for(let Nt=0;Nt<Mt.length;Nt++){const vt=Mt[Nt];Ip(vt,q,k,X),V.add(vt)}else Ip(Mt,q,k,X),V.add(Mt)}),w=S.pop(),U!==null&&U.renderEnd(),V},this.compileAsync=function(E,k,q=null){const V=this.compile(E,k,q);return new Promise(X=>{function Mt(){if(V.forEach(function(Nt){const Ct=$t.get(Nt).currentProgram;(Ct===void 0||Ct.isReady())&&V.delete(Nt)}),V.size===0){X(E);return}setTimeout(Mt,10)}ge.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Xh=null;function Cx(E){Xh&&Xh(E)}function Np(){lr.stop()}function Dp(){lr.start()}const lr=new C1;lr.setAnimationLoop(Cx),typeof self<"u"&&lr.setContext(self),this.setAnimationLoop=function(E){Xh=E,ct.setAnimationLoop(E),E===null?lr.stop():lr.start()},ct.addEventListener("sessionstart",Np),ct.addEventListener("sessionend",Dp),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(E,k);const q=ct.enabled===!0&&ct.isPresenting===!0,V=L!==null&&(ot===null||q)&&L.begin(A,ot);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(k),k=ct.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,k,ot),w=Q.get(E,S.length),w.init(k),w.state.textureUnits=Yt.getTextureUnits(),S.push(w),St.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?pt.setFromArrayCamera(k):rt.setFromProjectionMatrix(St,Pi,k.reversedDepth),It=this.localClippingEnabled,ut=j.init(this.clippingPlanes,It),b=_t.get(E,_.length),b.init(),_.push(b),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){const Nt=A.xr.getDepthSensingMesh();Nt!==null&&qh(Nt,k,-1/0,A.sortObjects)}qh(E,k,0,A.sortObjects),b.finish(),U!==null&&U.updateLights(w.state.lightsArray),A.sortObjects===!0&&b.sort(Wt,Ve),ye=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,ye&&D.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),ut===!0&&j.beginShadows();const X=w.state.shadowsArray;if(mt.render(X,E,k),ut===!0&&j.endShadows(),(V&&L.hasRenderPass())===!1){const Nt=b.opaque,vt=b.transmissive;if(w.setupLights(),k.isArrayCamera){const Ct=k.cameras;if(vt.length>0)for(let Ot=0,jt=Ct.length;Ot<jt;Ot++){const be=Ct[Ot];kp(Nt,vt,E,be)}ye&&D.render(E);for(let Ot=0,jt=Ct.length;Ot<jt;Ot++){const be=Ct[Ot];Up(b,E,be,be.viewport)}}else vt.length>0&&kp(Nt,vt,E,k),ye&&D.render(E),Up(b,E,k)}ot!==null&&G===0&&(Yt.updateMultisampleRenderTarget(ot),Yt.updateRenderTargetMipmap(ot)),V&&L.end(A),E.isScene===!0&&E.onAfterRender(A,E,k),dt.resetDefaultState(),Z=-1,nt=null,S.pop(),S.length>0?(w=S[S.length-1],Yt.setTextureUnits(w.state.textureUnits),ut===!0&&j.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,U!==null&&U.renderEnd()};function qh(E,k,q,V){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){const Nt=k.isArrayCamera?pt:rt;if(!E.frustumCulled||E.intersectsFrustum(Nt)){V&&zt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(St);const vt=lt.update(E),Ct=E.material;Ct.visible&&b.push(E,vt,Ct,q,zt.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){const Nt=k.isArrayCamera?pt:rt;if(!E.frustumCulled||E.intersectsFrustum(Nt)){const vt=lt.update(E),Ct=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),zt.copy(E.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),zt.copy(vt.boundingSphere.center)),zt.applyMatrix4(E.matrixWorld).applyMatrix4(St)),Array.isArray(Ct)){const Ot=vt.groups;for(let jt=0,be=Ot.length;jt<be;jt++){const Dt=Ot[jt],Se=Ct[Dt.materialIndex];Se&&Se.visible&&b.push(E,vt,Se,q,zt.z,Dt,k)}}else Ct.visible&&b.push(E,vt,Ct,q,zt.z,null,k)}}}const Mt=E.children;for(let Nt=0,vt=Mt.length;Nt<vt;Nt++)qh(Mt[Nt],k,q,V)}function Up(E,k,q,V){const{opaque:X,transmissive:Mt,transparent:Nt}=E;w.setupLightsView(q),ut===!0&&j.setGlobalState(A.clippingPlanes,q),V&&xt.viewport(st.copy(V)),X.length>0&&Al(X,k,q),Mt.length>0&&Al(Mt,k,q),Nt.length>0&&Al(Nt,k,q),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function kp(E,k,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){const Dt=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new gi(1,1,{generateMipmaps:!0,type:Dt?ss:ii,minFilter:Ji,samples:Math.max(4,Oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}const Mt=w.state.transmissionRenderTarget[V.id],Nt=V.viewport||st;Mt.setSize(Nt.z*A.transmissionResolutionScale,Nt.w*A.transmissionResolutionScale);const vt=A.getRenderTarget(),Ct=A.getActiveCubeFace(),Ot=A.getActiveMipmapLevel();A.setRenderTarget(Mt),A.getClearColor(Y),bt=A.getClearAlpha(),bt<1&&A.setClearColor(16777215,.5),A.clear(),ye&&D.render(q);const jt=A.toneMapping;A.toneMapping=Ts;const be=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),ut===!0&&j.setGlobalState(A.clippingPlanes,V),Al(E,q,V),Yt.updateMultisampleRenderTarget(Mt),Yt.updateRenderTargetMipmap(Mt),ge.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let Se=0,tn=k.length;Se<tn;Se++){const Ge=k[Se],{object:ze,geometry:An,material:Ut,group:kn}=Ge;if(Ut.side===ni&&ze.layers.test(V.layers)){const Re=Ut.side;Ut.side=Hn,Ut.needsUpdate=!0,Fp(ze,q,V,An,Ut,kn),Ut.side=Re,Ut.needsUpdate=!0,Dt=!0}}Dt===!0&&(Yt.updateMultisampleRenderTarget(Mt),Yt.updateRenderTargetMipmap(Mt))}A.setRenderTarget(vt,Ct,Ot),A.setClearColor(Y,bt),be!==void 0&&(V.viewport=be),A.toneMapping=jt}function Al(E,k,q){const V=k.isScene===!0?k.overrideMaterial:null;for(let X=0,Mt=E.length;X<Mt;X++){const Nt=E[X],{object:vt,geometry:Ct,group:Ot}=Nt;let jt=Nt.material;jt.allowOverride===!0&&V!==null&&(jt=V),vt.layers.test(q.layers)&&Fp(vt,k,q,Ct,jt,Ot)}}function Fp(E,k,q,V,X,Mt){U!==null&&X.isNodeMaterial&&U.setObject(E,X),E.onBeforeRender(A,k,q,V,X,Mt),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(A,k,q,V,E,Mt),X.transparent===!0&&X.side===ni&&X.forceSinglePass===!1?(X.side=Hn,X.needsUpdate=!0,A.renderBufferDirect(q,k,V,X,E,Mt),X.side=er,X.needsUpdate=!0,A.renderBufferDirect(q,k,V,X,E,Mt),X.side=ni):A.renderBufferDirect(q,k,V,X,E,Mt),E.onAfterRender(A,k,q,V,X,Mt)}function Op(E){let k=0;for(const q of E)q.texture!==null&&k++;return k}function Jo(E,k,q){k.isScene!==!0&&(k=_e);const V=$t.get(E),X=w.state.lights,Mt=w.state.shadowsArray,Nt=X.state.version,vt=it.getParameters(E,X.state,Mt,k,q,w.state.lightProbeGridArray),Ct=it.getProgramCacheKey(vt);let Ot=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,V.fog=k.fog;const jt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=R.get(E.envMap||V.environment,jt),V.envMapRotation=V.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Ot===void 0&&(E.addEventListener("dispose",De),Ot=new Map,V.programs=Ot,V.programVariants=new Map);let be=Ot.get(Ct);if(be!==void 0){if(V.currentProgram===be&&V.lightsStateVersion===Nt)return Bp(E,vt),be}else vt.uniforms=it.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,q,vt),E.onBeforeCompile(vt,A),be=it.acquireProgram(vt,Ct),Ot.set(Ct,be),V.uniforms=vt.uniforms;const Dt=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Dt.clippingPlanes=j.uniform),Bp(E,vt),V.needsLights=Nx(E),V.lightsStateVersion=Nt,V.needsLights&&(Dt.ambientLightColor.value=X.state.ambient,Dt.lightProbe.value=X.state.probe,Dt.sunLights.value=X.state.sun,Dt.sunLightShadows.value=X.state.sunShadow,Dt.directionalLights.value=X.state.directional,Dt.directionalLightShadows.value=X.state.directionalShadow,Dt.spotLights.value=X.state.spot,Dt.spotLightShadows.value=X.state.spotShadow,Dt.rectAreaLights.value=X.state.rectArea,Dt.ltc_1.value=X.state.rectAreaLTC1,Dt.ltc_2.value=X.state.rectAreaLTC2,Dt.pointLights.value=X.state.point,Dt.pointLightShadows.value=X.state.pointShadow,Dt.hemisphereLights.value=X.state.hemi,Dt.sunShadowMatrix.value=X.state.sunShadowMatrix,Dt.sunShadowCascade.value=X.state.sunShadowCascade,Dt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Dt.spotLightMatrix.value=X.state.spotLightMatrix,Dt.spotLightMap.value=X.state.spotLightMap,Dt.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=Op(w.state.lightProbeGridArray),V.currentProgram=be,V.uniformsList=null,be}function Lx(E,k,q,V,X){const Mt=$t.get(E),Nt=Mt.currentProgram.id+","+V+","+X;let vt=Mt.programVariants.get(Nt);return vt===void 0?(vt=Jo(E,k,q),Mt.programVariants.set(Nt,vt)):(Mt.currentProgram=vt,Mt.uniformsList=null,Mt.outputColorSpace=V,Mt.toneMapping=X),vt}function zp(E){if(E.uniformsList===null){const k=E.currentProgram.getUniforms();E.uniformsList=wc.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function Bp(E,k){const q=$t.get(E);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function Px(E,k,q,V,X){k.isScene!==!0&&(k=_e),Yt.resetTextureUnits();const Mt=k.fog,Nt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?k.environment:null,vt=ot===null?A.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Me.workingColorSpace,Ct=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ot=R.get(V.envMap||Nt,Ct),jt=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,be=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Dt=!!q.morphAttributes.position,Se=!!q.morphAttributes.normal,tn=!!q.morphAttributes.color;let Ge=Ts;V.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Ge=A.toneMapping);const ze=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,An=ze!==void 0?ze.length:0,Ut=$t.get(V),kn=w.state.lights;if(ut===!0&&(It===!0||E!==nt)){const $e=E===nt&&V.id===Z;j.setState(V,E,$e)}let Re=!1,cr=!1;V.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==kn.state.version||X.isBatchedMesh&&Ut.batching===!1||!X.isBatchedMesh&&Ut.batching===!0||X.isBatchedMesh&&Ut.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ut.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ut.instancing===!1||!X.isInstancedMesh&&Ut.instancing===!0||X.isSkinnedMesh&&Ut.skinning===!1||!X.isSkinnedMesh&&Ut.skinning===!0||X.isInstancedMesh&&Ut.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ut.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ut.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ut.instancingMorph===!1&&X.morphTexture!==null||Ut.envMap!==Ot||V.fog===!0&&Ut.fog!==Mt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==j.numPlanes||Ut.numIntersection!==j.numIntersection)||Ut.vertexAlphas!==jt||Ut.vertexTangents!==be||Ut.morphTargets!==Dt||Ut.morphNormals!==Se||Ut.morphColors!==tn||Ut.morphTargetsCount!==An||Ut.numLightProbeGrids!==Op(w.state.lightProbeGridArray)?Re=!0:(Ut.outputColorSpace!==vt||Ut.toneMapping!==Ge)&&(cr=!0):(Re=!0,Ut.__version=V.version);let Rn=Ut.currentProgram;(Re===!0||cr===!0)&&(Rn=cr===!0?Lx(V,k,X,vt,Ge):Jo(V,k,X),U&&V.isNodeMaterial&&U.onUpdateProgram(V,Rn,Ut));let Rl=!1,Is=!1,hr=!1;const we=Rn.getUniforms(),wn=Ut.uniforms;if(xt.useProgram(Rn.program)&&(Rl=!0,Is=!0,hr=!0),V.id!==Z&&(Z=V.id,Is=!0),Rl||nt!==E){xt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),we.setValue(F,"projectionMatrix",E.projectionMatrix),we.setValue(F,"viewMatrix",E.matrixWorldInverse);const xn=we.map.cameraPosition;xn!==void 0&&xn.setValue(F,ne.setFromMatrixPosition(E.matrixWorld)),Oe.logarithmicDepthBuffer&&we.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&we.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),nt!==E&&(nt=E,Is=!0,hr=!0)}if(Ut.needsLights&&(kn.state.sunShadowMap.length>0&&we.setValue(F,"sunShadowMap",kn.state.sunShadowMap,Yt),kn.state.directionalShadowMap.length>0&&we.setValue(F,"directionalShadowMap",kn.state.directionalShadowMap,Yt),kn.state.spotShadowMap.length>0&&we.setValue(F,"spotShadowMap",kn.state.spotShadowMap,Yt),kn.state.pointShadowMap.length>0&&we.setValue(F,"pointShadowMap",kn.state.pointShadowMap,Yt)),X.isSkinnedMesh){we.setOptional(F,X,"bindMatrix"),we.setOptional(F,X,"bindMatrixInverse");const $e=X.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),we.setValue(F,"boneTexture",$e.boneTexture,Yt))}X.isBatchedMesh&&(we.setOptional(F,X,"batchingTexture"),we.setValue(F,"batchingTexture",X._matricesTexture,Yt),we.setOptional(F,X,"batchingIdTexture"),we.setValue(F,"batchingIdTexture",X._indirectTexture,Yt),we.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&we.setValue(F,"batchingColorTexture",X._colorsTexture,Yt));const Mi=q.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&tt.update(X,q,Rn),(Is||Ut.receiveShadow!==X.receiveShadow)&&(Ut.receiveShadow=X.receiveShadow,we.setValue(F,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&k.environment!==null&&(wn.envMapIntensity.value=k.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=_w()),Is){if(we.setValue(F,"toneMappingExposure",A.toneMappingExposure),Ut.needsLights&&Ix(wn,hr),Mt&&V.fog===!0&&ft.refreshFogUniforms(wn,Mt),ft.refreshMaterialUniforms(wn,V,wt,Gt,w.state.transmissionRenderTarget[E.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){const $e=M;let xn=0;for(const ls of w.state.lightProbeGridArray)ls.texture!==null&&($e.textures[xn]=ls.texture,$e.min[xn]=ls.boundingBox.min,$e.max[xn]=ls.boundingBox.max,$e.resolution[xn]=ls.resolution,xn++);for(const ls in $e)$e[ls].length=xn;wn.probesSH.value=$e.textures,wn.probesMin.value=$e.min,wn.probesMax.value=$e.max,wn.probesResolution.value=$e.resolution}wc.upload(F,zp(Ut),wn,Yt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(wc.upload(F,zp(Ut),wn,Yt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&we.setValue(F,"center",X.center),we.setValue(F,"modelViewMatrix",X.modelViewMatrix),we.setValue(F,"normalMatrix",X.normalMatrix),we.setValue(F,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){const $e=V.uniformsGroups;for(let xn=0,ls=$e.length;xn<ls;xn++){const Gp=$e[xn];Ht.update(Gp,Rn),Ht.bind(Gp,Rn)}}return Rn}function Ix(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Nx(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(E,k,q){const V=$t.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),$t.get(E.texture).__webglTexture=k,$t.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){const q=$t.get(E);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,q=0){ot=E,$=k,G=q;let V=null,X=!1,Mt=!1;if(E){const vt=$t.get(E);if(vt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(F.FRAMEBUFFER,vt.__webglFramebuffer),st.copy(E.viewport),Rt.copy(E.scissor),Ft=E.scissorTest,xt.viewport(st),xt.scissor(Rt),xt.setScissorTest(Ft),Z=-1;return}else if(vt.__webglFramebuffer===void 0)Yt.setupRenderTarget(E);else if(vt.__hasExternalTextures)Yt.rebindTextures(E,$t.get(E.texture).__webglTexture,$t.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const jt=E.depthTexture;if(vt.__boundDepthTexture!==jt){if(jt!==null&&$t.has(jt)&&(E.width!==jt.image.width||E.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(E)}}const Ct=E.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(Mt=!0);const Ot=$t.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ot[k])?V=Ot[k][q]:V=Ot[k],X=!0):E.samples>0&&Yt.useMultisampledRTT(E)===!1?V=$t.get(E).__webglMultisampledFramebuffer:Array.isArray(Ot)?V=Ot[q]:V=Ot,st.copy(E.viewport),Rt.copy(E.scissor),Ft=E.scissorTest}else st.copy(qt).multiplyScalar(wt).floor(),Rt.copy(ue).multiplyScalar(wt).floor(),Ft=xe;if(q!==0&&(V=B),xt.bindFramebuffer(F.FRAMEBUFFER,V)&&xt.drawBuffers(E,V),xt.viewport(st),xt.scissor(Rt),xt.setScissorTest(Ft),X){const vt=$t.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+k,vt.__webglTexture,q)}else if(Mt){const vt=k;for(let Ct=0;Ct<E.textures.length;Ct++){const Ot=$t.get(E.textures[Ct]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ct,Ot.__webglTexture,q,vt)}}else if(E!==null&&q!==0){const vt=$t.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,vt.__webglTexture,q)}Z=-1};function Hp(E){const k=$t.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=Oe.textureFormatReadable(E.format),k.__typeReadable=Oe.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,q,V,X,Mt,Nt,vt=0){if(!(E&&E.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=$t.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ct=Ct[Nt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct){xt.bindFramebuffer(F.FRAMEBUFFER,Ct);try{const Ot=E.textures[vt],jt=Ot.format,be=Ot.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+vt);const Dt=Hp(Ot);if(Dt.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-V&&q>=0&&q<=E.height-X&&F.readPixels(k,q,V,X,ht.convert(jt),ht.convert(be),Mt)}finally{const Ot=ot!==null?$t.get(ot).__webglFramebuffer:null;xt.bindFramebuffer(F.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(E,k,q,V,X,Mt,Nt,vt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=$t.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ct=Ct[Nt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct)if(k>=0&&k<=E.width-V&&q>=0&&q<=E.height-X){xt.bindFramebuffer(F.FRAMEBUFFER,Ct);const Ot=E.textures[vt],jt=Ot.format,be=Ot.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+vt);const Dt=Hp(Ot);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Se=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Se),F.bufferData(F.PIXEL_PACK_BUFFER,Mt.byteLength,F.STREAM_READ),F.readPixels(k,q,V,X,ht.convert(jt),ht.convert(be),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const tn=ot!==null?$t.get(ot).__webglFramebuffer:null;xt.bindFramebuffer(F.FRAMEBUFFER,tn);const Ge=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await g_(F,Ge,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Se),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Mt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Se),F.deleteSync(Ge),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,q=0){const V=Math.pow(2,-q),X=Math.floor(E.image.width*V),Mt=Math.floor(E.image.height*V),Nt=k!==null?k.x:0,vt=k!==null?k.y:0;Yt.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Nt,vt,X,Mt),xt.unbindTexture()},this.copyTextureToTexture=function(E,k,q=null,V=null,X=0,Mt=0){let Nt,vt,Ct,Ot,jt,be,Dt,Se,tn;const Ge=E.isCompressedTexture?E.mipmaps[Mt]:E.image;if(q!==null)Nt=q.max.x-q.min.x,vt=q.max.y-q.min.y,Ct=q.isBox3?q.max.z-q.min.z:1,Ot=q.min.x,jt=q.min.y,be=q.isBox3?q.min.z:0;else{const we=Math.pow(2,-X);Nt=Math.floor(Ge.width*we),vt=Math.floor(Ge.height*we),E.isDataArrayTexture?Ct=Ge.depth:E.isData3DTexture?Ct=Math.floor(Ge.depth*we):Ct=1,Ot=0,jt=0,be=0}V!==null?(Dt=V.x,Se=V.y,tn=V.z):(Dt=0,Se=0,tn=0);const ze=ht.convert(k.format),An=ht.convert(k.type);let Ut;k.isData3DTexture?(Yt.setTexture3D(k,0),Ut=F.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Yt.setTexture2DArray(k,0),Ut=F.TEXTURE_2D_ARRAY):(Yt.setTexture2D(k,0),Ut=F.TEXTURE_2D),xt.activeTexture(F.TEXTURE0),xt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,k.flipY),xt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),xt.pixelStorei(F.UNPACK_ALIGNMENT,k.unpackAlignment);const kn=xt.getParameter(F.UNPACK_ROW_LENGTH),Re=xt.getParameter(F.UNPACK_IMAGE_HEIGHT),cr=xt.getParameter(F.UNPACK_SKIP_PIXELS),Rn=xt.getParameter(F.UNPACK_SKIP_ROWS),Rl=xt.getParameter(F.UNPACK_SKIP_IMAGES);xt.pixelStorei(F.UNPACK_ROW_LENGTH,Ge.width),xt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ge.height),xt.pixelStorei(F.UNPACK_SKIP_PIXELS,Ot),xt.pixelStorei(F.UNPACK_SKIP_ROWS,jt),xt.pixelStorei(F.UNPACK_SKIP_IMAGES,be);const Is=E.isDataArrayTexture||E.isData3DTexture,hr=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){const we=$t.get(E),wn=$t.get(k),Mi=$t.get(we.__renderTarget),$e=$t.get(wn.__renderTarget);xt.bindFramebuffer(F.READ_FRAMEBUFFER,Mi.__webglFramebuffer),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let xn=0;xn<Ct;xn++)Is&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$t.get(E).__webglTexture,X,be+xn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$t.get(k).__webglTexture,Mt,tn+xn)),F.blitFramebuffer(Ot,jt,Ot+Nt,jt+vt,Dt,Se,Dt+Nt,Se+vt,F.DEPTH_BUFFER_BIT,F.NEAREST);xt.bindFramebuffer(F.READ_FRAMEBUFFER,null),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||$t.has(E)){const we=$t.get(E),wn=$t.get(k);xt.bindFramebuffer(F.READ_FRAMEBUFFER,P),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,O);for(let Mi=0;Mi<Ct;Mi++)Is?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,we.__webglTexture,X,be+Mi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,we.__webglTexture,X),hr?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,wn.__webglTexture,Mt,tn+Mi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,wn.__webglTexture,Mt),X!==0?F.blitFramebuffer(Ot,jt,Ot+Nt,jt+vt,Dt,Se,Dt+Nt,Se+vt,F.COLOR_BUFFER_BIT,F.NEAREST):hr?F.copyTexSubImage3D(Ut,Mt,Dt,Se,tn+Mi,Ot,jt,Nt,vt):F.copyTexSubImage2D(Ut,Mt,Dt,Se,Ot,jt,Nt,vt);xt.bindFramebuffer(F.READ_FRAMEBUFFER,null),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else hr?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Ut,Mt,Dt,Se,tn,Nt,vt,Ct,ze,An,Ge.data):k.isCompressedArrayTexture?F.compressedTexSubImage3D(Ut,Mt,Dt,Se,tn,Nt,vt,Ct,ze,Ge.data):F.texSubImage3D(Ut,Mt,Dt,Se,tn,Nt,vt,Ct,ze,An,Ge):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Mt,Dt,Se,Nt,vt,ze,An,Ge.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Mt,Dt,Se,Ge.width,Ge.height,ze,Ge.data):F.texSubImage2D(F.TEXTURE_2D,Mt,Dt,Se,Nt,vt,ze,An,Ge);xt.pixelStorei(F.UNPACK_ROW_LENGTH,kn),xt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Re),xt.pixelStorei(F.UNPACK_SKIP_PIXELS,cr),xt.pixelStorei(F.UNPACK_SKIP_ROWS,Rn),xt.pixelStorei(F.UNPACK_SKIP_IMAGES,Rl),Mt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&F.generateMipmap(Ut),xt.unbindTexture()},this.initRenderTarget=function(E){$t.get(E).__webglFramebuffer===void 0&&Yt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Yt.setTextureCube(E,0):E.isData3DTexture?Yt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Yt.setTexture2DArray(E,0):Yt.setTexture2D(E,0),xt.unbindTexture()},this.resetState=function(){$=0,G=0,ot=null,xt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}}function as(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new He;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=um(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);const p=um(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function um(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Be(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){const v=h.getComponent(f,p);a.setComponent(f+u,p,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function fm(i,t){if(t===s_)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===Ff||t===Xg){let e=i.getIndex();if(e===null){const r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=e.count-2,s=[];if(t===Ff)for(let r=1;r<=n;r++)s.push(e.getX(0)),s.push(e.getX(r)),s.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(e.getX(r)),s.push(e.getX(r+1)),s.push(e.getX(r+2))):(s.push(e.getX(r+2)),s.push(e.getX(r+1)),s.push(e.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}function yw(i){const t=new Map,e=new Map,n=i.clone();return B1(i,n,function(s,r){t.set(r,s),e.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,o=t.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return e.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function B1(i,t,e){e(i,t);for(let n=0;n<i.children.length;n++)B1(i.children[n],t.children[n],e)}class H1 extends Zo{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Ew(e)}),this.register(function(e){return new Aw(e)}),this.register(function(e){return new Rw(e)}),this.register(function(e){return new Fw(e)}),this.register(function(e){return new Ow(e)}),this.register(function(e){return new zw(e)}),this.register(function(e){return new Lw(e)}),this.register(function(e){return new Pw(e)}),this.register(function(e){return new Iw(e)}),this.register(function(e){return new Nw(e)}),this.register(function(e){return new Tw(e)}),this.register(function(e){return new Dw(e)}),this.register(function(e){return new Cw(e)}),this.register(function(e){return new kw(e)}),this.register(function(e){return new Uw(e)}),this.register(function(e){return new Sw(e)}),this.register(function(e){return new dm(e,de.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new dm(e,de.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Bw(e)})}load(t,e,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=ka.extractUrlBase(t);o=ka.resolveURL(c,this.path)}else o=ka.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){s?s(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new A1(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r;const o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===G1){try{o[de.KHR_BINARY_GLTF]=new Hw(t)}catch(u){s&&s(u);return}r=JSON.parse(o[de.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new tT(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case de.KHR_MATERIALS_UNLIT:o[u]=new ww;break;case de.KHR_DRACO_MESH_COMPRESSION:o[u]=new Gw(r,this.dracoLoader);break;case de.KHR_TEXTURE_TRANSFORM:o[u]=new Vw;break;case de.KHR_MESH_QUANTIZATION:o[u]=new Ww;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(t,e){const n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}}function bw(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}function Ye(i,t,e){const n=i.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}const de={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Sw{constructor(t){this.parser=t,this.name=de.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){const r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let s=e.cache.get(n);if(s)return s;const r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t];let c;const h=new et(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],ai);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new R1(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new cM(h),c.distance=u;break;case"spot":c=new aM(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Vi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),s=Promise.resolve(c),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class ww{constructor(){this.name=de.KHR_MATERIALS_UNLIT}getMaterialType(){return Ii}extendParams(t,e,n){const s=[];t.color=new et(1,1,1),t.opacity=1;const r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],ai),t.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,on))}return Promise.all(s)}}class Tw{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const n=Ye(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class Ew{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?ki:null}extendMaterialParams(t,e){const n=Ye(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new at(r,r)}return Promise.all(s)}}class Aw{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?ki:null}extendMaterialParams(t,e){const n=Ye(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class Rw{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?ki:null}extendMaterialParams(t,e){const n=Ye(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class Cw{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?ki:null}extendMaterialParams(t,e){const n=Ye(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class Lw{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_SHEEN}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?ki:null}extendMaterialParams(t,e){const n=Ye(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];if(e.sheenColor=new et(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],ai)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,on)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class Pw{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?ki:null}extendMaterialParams(t,e){const n=Ye(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class Iw{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_VOLUME}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?ki:null}extendMaterialParams(t,e){const n=Ye(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return e.attenuationColor=new et().setRGB(r[0],r[1],r[2],ai),Promise.all(s)}}class Nw{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_IOR}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?ki:null}extendMaterialParams(t,e){const n=Ye(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}}class Dw{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?ki:null}extendMaterialParams(t,e){const n=Ye(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return e.specularColor=new et().setRGB(r[0],r[1],r[2],ai),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,on)),Promise.all(s)}}class Uw{constructor(t){this.parser=t,this.name=de.EXT_MATERIALS_BUMP}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?ki:null}extendMaterialParams(t,e){const n=Ye(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(s)}}class kw{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?ki:null}extendMaterialParams(t,e){const n=Ye(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class Fw{constructor(t){this.parser=t,this.name=de.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}}class Ow{constructor(t){this.parser=t,this.name=de.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}}class zw{constructor(t){this.parser=t,this.name=de.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}}class dm{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}}class Bw{constructor(t){this.name=de.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=e.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==ui.TRIANGLES&&c.mode!==ui.TRIANGLE_STRIP&&c.mode!==ui.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const p of u){const v=new Zt,m=new I,g=new cn,x=new I(1,1,1),y=new Io(p.geometry,p.material,f);for(let b=0;b<f;b++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,b),l.SCALE&&x.fromBufferAttribute(l.SCALE,b),y.setMatrixAt(b,v.compose(m,g,x));let M=null;for(const b in l)if(b==="_COLOR_0"){const w=l[b];y.instanceColor=new Po(w.array,w.itemSize,w.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(M===null){const _=y.geometry;M=new He,M.name=_.name;for(const S in _.attributes)M.setAttribute(S,_.attributes[S]);for(const S in _.morphAttributes)M.morphAttributes[S]=_.morphAttributes[S];_.index!==null&&M.setIndex(_.index),M.morphTargetsRelative=_.morphTargetsRelative;for(const S of _.groups)M.addGroup(S.start,S.count,S.materialIndex);_.boundingBox!==null&&(M.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(M.boundingSphere=_.boundingSphere.clone()),M.drawRange.start=_.drawRange.start,M.drawRange.count=_.drawRange.count,M.userData=Object.assign({},_.userData),y.geometry=M}const w=l[b];M.setAttribute(b,new Po(w.array,w.itemSize,w.normalized))}We.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const G1="glTF",la=12,pm={JSON:1313821514,BIN:5130562};class Hw{constructor(t){this.name=de.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,la),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==G1)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-la,r=new DataView(t,la);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===pm.JSON){const c=new Uint8Array(t,la+o,a);this.content=n.decode(c)}else if(l===pm.BIN){const c=la+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Gw{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=de.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=Vf[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=Vf[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[t.attributes[h]],d=xo[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(const p in d.attributes){const v=d.attributes[p],m=l[p];m!==void 0&&(v.normalized=m)}u(d)},a,c,ai,f)})})}}class Vw{constructor(){this.name=de.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){const n=Math.cos(t.rotation),s=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*s,t.offset.x,-t.repeat.x*s,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}}class Ww{constructor(){this.name=de.KHR_MESH_QUANTIZATION}}class V1 extends $o{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let o=0;o!==s;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-e,u=(n-e)/h,f=u*u,d=f*u,p=t*c,v=p-c,m=-2*d+3*f,g=d-f,x=1-m,y=g-f+u;for(let M=0;M!==a;M++){const b=o[v+M+a],w=o[v+M+l]*h,_=o[p+M+a],S=o[p+M]*h;r[M]=x*b+y*w+m*_+g*S}return r}}const $w=new cn;class Xw extends V1{interpolate_(t,e,n,s){const r=super.interpolate_(t,e,n,s);return $w.fromArray(r).normalize().toArray(r),r}}const ui={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},xo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},mm={9728:un,9729:fn,9984:zg,9985:_c,9986:Sa,9987:Ji},gm={33071:Qi,33648:Hc,10497:Cs},Ru={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Os={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},qw={CUBICSPLINE:void 0,LINEAR:sl,STEP:il},Cu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Zw(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Bd({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:er})),i.DefaultMaterial}function mr(i,t,e){for(const n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Vi(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Yw(i,t,e){let n=!1,s=!1,r=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){const f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){const f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Kw(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Qw(i){let t;const e=i.extensions&&i.extensions[de.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Lu(e.attributes):t=i.indices+":"+Lu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+Lu(i.targets[n]);return t}function Lu(i){let t="";const e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function Wf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Jw(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const jw=new Zt;class tT{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new bw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Ch(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new uM(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new A1(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return mr(r,a,s),Vi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){const o=e[s].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let s=0,r=t.length;s<r;s++){const o=t[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const s=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const s=t(e[n]);if(s)return s}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let s=0;s<e.length;s++){const r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){const n=t+":"+e;let s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[de.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(ka.resolveURL(e.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){const e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){const o=Ru[s.type],a=xo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Be(c,o,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Ru[s.type],c=xo[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let v,m;if(d&&d!==u){const g=Math.floor(f/d),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count;let y=e.cache.get(x);y||(v=new c(a,g*d,s.count*d/h),y=new Z_(v,d/h),e.cache.add(x,y)),m=new Rd(y,l,f%d/h,p)}else a===null?v=new c(s.count*l):v=new c(a,f,s.count*l),m=new Be(v,l,p);if(s.sparse!==void 0){const g=Ru.SCALAR,x=xo[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,b=new x(o[1],y,s.sparse.count*g),w=new c(o[2],M,s.sparse.count*l);a!==null&&(m=new Be(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let _=0,S=b.length;_<S;_++){const L=b[_];if(m.setX(L,w[_*l]),l>=2&&m.setY(L,w[_*l+1]),l>=3&&m.setZ(L,w[_*l+2]),l>=4&&m.setW(L,w[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(t){const e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){const s=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return h.magFilter=mm[f.magFilter]||fn,h.minFilter=mm[f.minFilter]||Ji,h.wrapS=gm[f.wrapS]||Cs,h.wrapT=gm[f.wrapT]||Cs,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==un&&h.minFilter!==fn,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(f=>f.clone());const o=s.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1,h;if(e.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,p){e.parse(f,d,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;const d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let v=d;e.isImageBitmapLoader===!0&&(v=function(m){const g=new Sn(m);g.needsUpdate=!0,d(g)}),e.load(ka.resolveURL(f,r.path),v,void 0,p)})})}const u=h.then(function(f){return c===!0&&a.revokeObjectURL(l),Vi(f,o),f.userData.mimeType=o.mimeType||Jw(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[t]=u,u}assignTexture(t,e,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[de.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[de.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[de.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new a1,Ni.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new o1,Ni.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Bd}loadMaterial(t){const e=this,n=this.json,s=this.extensions,r=n.materials[t];let o;const a={},l=r.extensions||{},c=[];if(l[de.KHR_MATERIALS_UNLIT]){const u=s[de.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,e))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new et(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],ai),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,on)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=ni);const h=r.alphaMode||Cu.OPAQUE;if(h===Cu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Cu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ii&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new at(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ii&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ii){const u=r.emissiveFactor;a.emissive=new et().setRGB(u[0],u[1],u[2],ai)}return r.emissiveTexture!==void 0&&o!==Ii&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,on)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),Vi(u,r),e.associations.set(u,{materials:t}),r.extensions&&mr(s,u,r),u})}createUniqueName(t){const e=Le.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[de.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return vm(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=Qw(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[de.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=vm(new He,c,e),c.mode===ui.TRIANGLE_STRIP?f=f.then(d=>fm(d,Xg)):c.mode===ui.TRIANGLE_FAN&&(f=f.then(d=>fm(d,Ff))),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,s=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?Zw(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){const v=h[d],m=o[d];let g;const x=c[d];if(m.mode===ui.TRIANGLES||m.mode===ui.TRIANGLE_STRIP||m.mode===ui.TRIANGLE_FAN||m.mode===void 0){const y=r.isSkinnedMesh===!0,M=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");y&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=y&&M?new t2(v,x):new Ne(v,x),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===ui.LINES)g=new s2(v,x);else if(m.mode===ui.LINE_STRIP)g=new Pd(v,x);else if(m.mode===ui.LINE_LOOP)g=new r2(v,x);else if(m.mode===ui.POINTS)g=new o2(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&Kw(g,r),g.name=e.createUniqueName(r.name||"mesh_"+t),Vi(g,r),m.extensions&&mr(s,g,m),e.assignFinalMaterial(g),u.push(g)}for(let d=0,p=u.length;d<p;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&mr(s,u[0],r),u[0];const f=new oi;r.extensions&&mr(s,f,r),e.associations.set(f,{meshes:t});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(t){let e;const n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new jn(Jt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new Sl(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Vi(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const f=new Zt;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Cd(a,l)})}loadAnimation(t){const e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){const d=s.channels[u],p=s.samplers[d.sampler],v=d.target,m=v.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,x=s.parameters!==void 0?s.parameters[p.output]:p.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",x)),c.push(p),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],p=u[2],v=u[3],m=u[4],g=[];for(let y=0,M=f.length;y<M;y++){const b=f[y],w=d[y],_=p[y],S=v[y],L=m[y];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();const A=n._createAnimationTracks(b,w,_,S,L);if(A)for(let N=0;N<A.length;N++)g.push(A[N])}const x=new fl(r,void 0,g);return Vi(x,s),x})}createNodeMesh(t){const e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(t){const e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,jw)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){const d=h.userData.pivot,p=u[0];h.pivot=new I().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const r=e.nodes[t],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new r1:c.length>1?h=new oi:c.length===1?h=c[0]:h=new We,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Vi(h,r),r.extensions&&mr(n,h,r),r.matrix!==void 0){const u=new Zt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],s=this,r=new oi;n.name&&(r.name=s.createUniqueName(n.name)),Vi(r,n),n.extensions&&mr(e,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){const f=l[h];f.parent!==null?r.add(yw(f)):r.add(f)}const c=h=>{const u=new Map;for(const[f,d]of s.associations)(f instanceof Ni||f instanceof Sn)&&u.set(f,d);return h.traverse(f=>{const d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(t,e,n,s,r){const o=[],a=t.name?t.name:t.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Os[r.path]===Os.weights?(c(t),t.isGroup&&t.children.forEach(c)):l.push(a);let h;switch(Os[r.path]){case Os.weights:h=hl;break;case Os.rotation:h=ul;break;case Os.translation:case Os.scale:h=Qc;break;default:n.itemSize===1?h=hl:h=Qc;break}const u=s.interpolation!==void 0?qw[s.interpolation]:sl,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){const v=new h(l[d]+"."+Os[r.path],e.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=Wf(e.constructor),s=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const s=this instanceof ul?Xw:V1;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function eT(i,t,e){const n=t.attributes,s=new Ui;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),a.normalized){const h=Wf(xo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=t.targets;if(r!==void 0){const a=new I,l=new I;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const f=e.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const v=Wf(xo[f.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new rs;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function vm(i,t,e){const n=t.attributes,s=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(const o in n){const a=Vf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(t.indices!==void 0&&!i.index){const o=e.getDependency("accessor",t.indices).then(function(a){i.setIndex(a)});s.push(o)}return Me.workingColorSpace!==ai&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Me.workingColorSpace}" not supported.`),Vi(i,t),eT(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?Yw(i,t.targets,e):i})}const W1=""+new URL("luna-Dat4Ef9a.glb",import.meta.url).href,nT=""+new URL("luna-faces-CRXyAaOR.webp",import.meta.url).href,iT=""+new URL("ember-BD12DRq_.glb",import.meta.url).href,sT=""+new URL("ember-faces-BY_urhM0.webp",import.meta.url).href,rT=""+new URL("fern-BTArVjds.glb",import.meta.url).href,oT=""+new URL("fern-faces-C956DVQV.webp",import.meta.url).href,yr="#241129",xm="#c99a4a",$1="#7f5a1d",sc="#ffe9a8",Pu="#f3c25e",Ms=(i,t,e,n,s=0)=>`<path transform="rotate(${s} ${i} ${t})" d="M${i} ${t-4*e}Q${i+e*.9} ${t-e*.9} ${i+4*e} ${t}Q${i+e*.9} ${t+e*.9} ${i} ${t+4*e}Q${i-e*.9} ${t+e*.9} ${i-4*e} ${t}Q${i-e*.9} ${t-e*.9} ${i} ${t-4*e}Z" fill="${n}" stroke="${yr}" stroke-width=".9"/>`,aT=`<svg viewBox="0 0 64 64" aria-hidden="true">
<defs>
<linearGradient id="luna-moon" x1="10" y1="6" x2="44" y2="56" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="${sc}"/><stop offset=".55" stop-color="${Pu}"/><stop offset="1" stop-color="${$1}"/>
</linearGradient>
<radialGradient id="luna-halo" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(26 30) scale(22)">
<stop offset="0" stop-color="#8a63c9" stop-opacity=".32"/><stop offset="1" stop-color="#8a63c9" stop-opacity="0"/>
</radialGradient>
</defs>
<circle cx="24" cy="36" r="22" fill="url(#luna-halo)"/>
<g transform="translate(3 9) scale(1.95)" stroke-linejoin="round">
<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" fill="url(#luna-moon)" stroke="${yr}" stroke-width="1.1"/>
<path d="M12.1 4.2A7 7 0 0 0 10.2 17.7 9 9 0 0 1 9.4 5 8.9 8.9 0 0 1 12.1 4.2Z" fill="${sc}" opacity=".8"/>
</g>
${Ms(48,12,5,sc,-10)}
${Ms(48,12,2.5,"#fff6da",-10)}
${Ms(14,52,2.6,Pu,8)}
${Ms(52,34,1.8,sc,16)}
${Ms(11,14,1.4,Pu,0)}
</svg>`,lT="#4a3417",Iu="#211725",_m="#9c2d1f",rc="#ef7a2c",gr="#ffd872",cT="#ffb14d",hT=`<svg viewBox="0 0 64 64" aria-hidden="true">
<defs>
<radialGradient id="ember-blaze" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32 34) scale(27)">
<stop offset="0" stop-color="${gr}"/><stop offset=".45" stop-color="${rc}"/><stop offset="1" stop-color="${_m}" stop-opacity="0"/>
</radialGradient>
<linearGradient id="ember-brass" x1="18" y1="20" x2="46" y2="54" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="${xm}"/><stop offset="1" stop-color="${lT}"/>
</linearGradient>
</defs>
<circle cx="32" cy="34" r="25" fill="url(#ember-blaze)"/>
<path d="M13 19C9 25 13 31 11 37C19 33 20 23 13 19Z" fill="${rc}" stroke="${yr}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M14 23C12 27 14 31 13 35C17 32 18 25 14 23Z" fill="${gr}"/>
<path d="M51 19C55 25 51 31 53 37C45 33 44 23 51 19Z" fill="${rc}" stroke="${yr}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M50 23C52 27 50 31 51 35C47 32 46 25 50 23Z" fill="${gr}"/>
<g stroke="${yr}" stroke-width="2.4" stroke-linejoin="round">
<path d="M24 24L21 20L24 17H40L43 20L40 24Z" fill="${Iu}"/>
<path d="M22 24H42L45 29L40 31H24L19 29Z" fill="url(#ember-brass)"/>
<path d="M24 31H40L38 48H26Z" fill="${Iu}"/>
<path d="M27 34H37L35.5 45H28.5Z" fill="${cT}" stroke="${_m}" stroke-width="1.4"/>
<path d="M24 48H40L38 54H26Z" fill="url(#ember-brass)"/>
<path d="M28 54H36L34 58H30Z" fill="${Iu}"/>
</g>
<path d="M30 36H34L33 43H31Z" fill="${gr}"/>
<path d="M32 5C29 10 35 13 32 18C37 15 36 9 32 5Z" fill="${rc}" stroke="${yr}" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M32 9C31 12 34 13 33 16C35 14 35 11 32 9Z" fill="${gr}"/>
<circle cx="32" cy="12" r="2" fill="${xm}" stroke="${yr}" stroke-width="1.3"/>
${Ms(50,14,2,gr,10)}
${Ms(12,44,1.6,gr,-6)}
</svg>`,uT="#fdf6e4",fT="#e7d6ab",dT="#9c7a4a",ca="#1c4d31",pT="#6fbf7f",mT=`<svg viewBox="0 0 64 64" aria-hidden="true">
<defs>
<linearGradient id="fern-petal" x1="18" y1="18" x2="40" y2="40" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="${fT}"/>
</linearGradient>
<linearGradient id="fern-leaf" x1="18" y1="28" x2="42" y2="58" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="${pT}"/><stop offset="1" stop-color="${ca}"/>
</linearGradient>
<radialGradient id="fern-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(30 26) scale(22)">
<stop offset="0" stop-color="#ffe9c4" stop-opacity=".4"/><stop offset="1" stop-color="#ffe9c4" stop-opacity="0"/>
</radialGradient>
</defs>
<circle cx="30" cy="30" r="23" fill="url(#fern-glow)"/>
<path d="M28 54C20 59 9 62 6 61C11 58 13 51 12 44C11 36 16 29 23 30C30 31 32 39 27 44C24 47 20 46 20 42"
  fill="none" stroke="url(#fern-leaf)" stroke-width="3.6" stroke-linecap="round"/>
<path d="M18 42C14 45 8 46 4 43C9 44 14 41 17 37Z" fill="url(#fern-leaf)" stroke="${ca}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M13 53C9 57 3 58 0 55C5 56 10 53 12 49Z" fill="url(#fern-leaf)" stroke="${ca}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M30 11L28 6L25 9ZM30 11L32 5L35 9Z" fill="${ca}" stroke="${ca}" stroke-width="1.4" stroke-linejoin="round"/>
<g stroke="${dT}" stroke-width="2.1" stroke-linejoin="round">
<path d="M30 10C25 10 21 15 19 22C17 29 14 33 13 37C12 41 16 43 20 40C22 44 26 47 30 47C34 47 38 44 40 40C44 43 48 41 47 37C46 33 43 29 41 22C39 15 35 10 30 10Z" fill="url(#fern-petal)"/>
<path d="M13 37C18 35 24 34 30 34C36 34 42 35 47 37C44 40 38 43 34 43C33 43 32 41 30 41C28 41 27 43 26 43C22 43 16 40 13 37Z" fill="${uT}" opacity=".9"/>
<path d="M30 10V47M24 15C20 23 18 31 20 40M36 15C40 23 42 31 40 40" stroke-width="1" opacity=".6"/>
</g>
<path d="M13 37Q30 44 47 37" fill="none" stroke="${$1}" stroke-width=".9" opacity=".55"/>
${Ms(47,13,1.9,"#fff4da",8)}
${Ms(13,16,1.5,"#fff4da",-10)}
</svg>`,gT={luna:aT,ember:hT,fern:mT},vT={turf:["#2c4468","#4a2f48","#24505c","#3c2c62","#7a5a7c"],turfLight:["#34557a","#5a3850","#2c606a","#483474","#93708a"],turfDark:["#26385c","#3c2741","#1f434f","#312452","#634a70"],fringe:["#1f2f50","#2f1e36","#193843","#271b45","#523c62"],blade:["#4a7690","#8a5a52","#4a9080","#5f5aa0","#a9a08e"],soil:["#1d2646","#2a1a30","#17303c","#221839","#4f395c"],slab:["#62689a","#8c6a66","#66769e","#6d6c9c","#c0a39c"],slabAlt:["#6d6fa2","#987570","#7080a8","#7776a6","#ccb0a6"],slabEdge:["#9095c6","#c89f8c","#9ab0d2","#a2a4d2","#f4e0c8"],slabFace:["#393f6c","#543538","#36456c","#3e3a68","#86687a"],petal:["#a9bfe6","#e08a4e","#a8e6d4","#d86fb0","#ffd0bd"],roseTint:["#ffffff","#ffd9cc","#cdf3ee","#e6ccff","#fff0dd"],ink:["#1a1736","#23121f","#10222b","#1b0f30","#3a2347"],tintLit:["#b6b6b6","#edbda2","#a8b3b8","#b0a8b6","#ffd3a8"],tintBase:["#999bad","#c8968c","#8a9ca4","#938aa6","#e4b2a0"],tintShade:["#636489","#845a62","#586c7e","#5e5080","#a4788a"],leafLit:["#58989e","#c08a4c","#7cbb86","#5f8fb4","#b2bb8c"],leafBase:["#417787","#95603f","#4f9276","#456d9c","#8f9c88"],leafShade:["#2a4f6d","#623a3c","#2f6560","#34477e","#6c7280"],crownLit:["#a9668f","#e58d45","#d6a0b6","#b355a8","#f7b7b4"],crownBase:["#834d7d","#bd6237","#ad7a9b","#85408f","#d98f9f"],crownShade:["#573663","#7f3d3c","#6c567e","#582c6b","#a0698a"],bloom:["#ccd7f2","#e8a888","#f0cdd8","#ea8cb8","#fff0da"],bloomShade:["#93a0d2","#b46a62","#bd8fb2","#a8549a","#e0ae9f"],pool:["#a49a7c","#aab07e","#b0987c","#b2b682","#8c8680"],poolCore:["#ffcc6c","#e2ea76","#ffb67a","#e8e884","#a49184"],lamp:["#ffa95e","#ffb458","#ffcf7c","#ffb87e","#7a4a30"],glaze:["#8e8fc4","#957f9d","#86a4b4","#8d76b8","#a58cb8"]},X1=Object.entries(vT).map(([i,t])=>({name:i,shades:t.map(e=>{const n=parseInt(e.slice(1),16);return new et().setRGB((n>>16)/255,(n>>8&255)/255,(n&255)/255)})})),sr=Object.fromEntries(X1.map(({name:i,shades:t})=>[i,{value:t[0].clone()}]));let Mm=0;function q1(i){if(i===Mm)return;Mm=i;const t=Math.floor(i);for(const{name:e,shades:n}of X1)sr[e].value.copy(n[t]).lerp(n[Math.ceil(i)],i-t)}const dl=24,ym=dl-2,bm=1.01;function Sm(){return{target:new gi(1,1,{depthBuffer:!1,wrapS:Cs,wrapT:Cs}),hour:-1,west:0,north:0}}const qi=[Sm(),Sm()],Nn=new at,Z1={sheet:{value:qi[0].target.texture},nextSheet:{value:qi[1].target.texture},turnover:{value:0},sheetAnchor:{value:new Ie},sheetsPerUnit:{value:new at}},xT=`
  uniform sampler2D sheet, nextSheet;
  uniform float turnover;
  uniform vec4 sheetAnchor;
  uniform vec2 sheetsPerUnit;
  // Catmull-Rom in five lookups. Linear filtering would blur the ink lines
  // whenever the camera comes to rest between two texels.
  vec3 crisp(sampler2D map, vec2 at) {
    vec2 size = vec2(textureSize(map, 0));
    vec2 middle = floor(at * size - .5) + .5, f = at * size - middle;
    vec2 before = f * (-.5 + f * (1. - .5 * f));
    vec2 after = f * f * (-.5 + .5 * f);
    vec2 inner = 1. - before - after;
    vec2 near = (middle - 1.) / size, far = (middle + 2.) / size;
    vec2 core = (middle + f * (.5 + f * (2. - 1.5 * f)) / inner) / size;
    vec4 sum = vec4(textureLod(map, core, 0.).rgb, 1.) * inner.x * inner.y
      + vec4(textureLod(map, vec2(near.x, core.y), 0.).rgb, 1.) * before.x * inner.y
      + vec4(textureLod(map, vec2(far.x, core.y), 0.).rgb, 1.) * after.x * inner.y
      + vec4(textureLod(map, vec2(core.x, near.y), 0.).rgb, 1.) * inner.x * before.y
      + vec4(textureLod(map, vec2(core.x, far.y), 0.).rgb, 1.) * inner.x * after.y;
    return sum.rgb / sum.a;
  }
  vec3 paintedGround(vec2 p) {
    vec2 at = sheetAnchor.zw + (p - sheetAnchor.xy) * sheetsPerUnit;
    vec3 color = crisp(sheet, at);
    return turnover > 0. ? mix(color, crisp(nextSheet, at), turnover) : color;
  }`,Y1={value:new Ie},Xd=new wh,K1=new Gd;function _T(i,t){const e=new dn({uniforms:{...t,area:Y1},vertexShader:`uniform vec4 area;
      varying vec2 ground;
      void main() {
        ground = mix(area.xy, area.zw, uv);
        gl_Position = vec4(position.xy, 0., 1.);
      }`,fragmentShader:i,depthTest:!1,depthWrite:!1}),n=new Ne(new ci(2,2),e);n.frustumCulled=!1,Xd.add(n)}function MT(i){i.setRenderTarget(qi[0].target),i.compileAsync(Xd,K1),i.setRenderTarget(null)}function Nu(i,t,e,n,s,r){const{width:o,height:a}=t,l=e+s,c=n+r;for(let h=e,u=0;h<l;h+=u){const f=Jt.euclideanModulo(h,o);u=Math.min(l-h,o-f);for(let d=n,p=0;d<c;d+=p){const v=Jt.euclideanModulo(d,a);p=Math.min(c-d,a-v),t.viewport.set(f,v,u,p),Y1.value.set(h/Nn.x,d/Nn.y,(h+u)/Nn.x,(d+p)/Nn.y),i.setRenderTarget(t),i.render(Xd,K1)}}}function wm(i,t,e,n){const{target:s}=t,{width:r,height:o}=s,a=Math.round(((n.min.x+n.max.x)*Nn.x-r)/2),l=Math.round(((n.min.y+n.max.y)*Nn.y-o)/2),c=a-t.west,h=l-t.north;if(!(t.hour===e&&Math.abs(c)<=ym&&Math.abs(h)<=ym)){if(q1(e),t.hour!==e||Math.abs(c)>=r||Math.abs(h)>=o)Nu(i,s,a,l,r,o);else{Nu(i,s,c>0?t.west+r:a,l,Math.abs(c),o);const u=r-Math.abs(c);Nu(i,s,Math.max(a,t.west),h>0?t.north+o:l,u,Math.abs(h))}Object.assign(t,{hour:e,west:a,north:l})}}const Tm=[-1,1],ha=new I,Du=new I,yT=new at,Uu=new EM;function bT(i){i.getWorldDirection(Du),Uu.makeEmpty();for(const t of Tm)for(const e of Tm)ha.set(t,e,-1).unproject(i),ha.addScaledVector(Du,-ha.y/Du.y),Uu.expandByPoint(yT.set(ha.x,ha.z));return Uu}function ST(i,t){Nn.set(0,0);for(const e of qi)e.target.setSize(i+2*dl,t+2*dl)}function Q1(){for(const i of qi)i.hour=-1}const ua=new at;function wT(i,t,e){const n=bT(t),s=n.max.x-n.min.x,r=n.max.y-n.min.y,{width:o,height:a}=qi[0].target;i.getDrawingBufferSize(ua),(ua.x>s*Nn.x*bm||ua.y>r*Nn.y*bm||Math.floor(s*Nn.x)+2*dl>o||Math.floor(r*Nn.y)+2*dl>a)&&(Nn.set(ua.x/s,ua.y/r),Q1());const l=Math.floor(e),c=Math.ceil(e),{autoClear:h}=i;i.autoClear=!1,wm(i,qi[l%2],l,n),c!==l&&wm(i,qi[c%2],c,n),i.setRenderTarget(null),i.autoClear=h,q1(e);const{sheet:u,nextSheet:f,turnover:d,sheetAnchor:p,sheetsPerUnit:v}=Z1;u.value=qi[l%2].target.texture,f.value=qi[c%2].target.texture,d.value=e-l,v.value.set(Nn.x/o,Nn.y/a);const m=Math.round(n.min.x),g=Math.round(n.min.y);p.value.set(m,g,Jt.euclideanModulo(m*Nn.x/o,1),Jt.euclideanModulo(g*Nn.y/a,1))}const TT=""+new URL("moonveil-D1CimTXL.glb",import.meta.url).href,ko=72,Tl=88,_o=1.6,jc=new at,th=new Uint8Array(ko*Tl),Fo=new Eh(th,ko,Tl,bh);Fo.minFilter=Fo.magFilter=fn;Fo.unpackAlignment=1;Fo.needsUpdate=!0;const ET={crowd:{value:Fo},crowdOrigin:{value:jc}},J1=`
  uniform sampler2D crowd;
  uniform vec2 crowdOrigin;
  float crowdAt(vec2 ground) {
    return texture2D(crowd, (ground * ${_o} - crowdOrigin + .5) / vec2(${ko}., ${Tl}.)).r;
  }`;function AT(i,t){jc.set(Math.floor(i*_o)-ko/2,Math.floor(t*_o)-Tl/2),th.fill(0),Fo.needsUpdate=!0}function Em(i,t,e){const n=i*_o-jc.x,s=t*_o-jc.y,r=e*_o,o=Math.max(1,Math.ceil(n-r)),a=Math.min(ko-2,Math.floor(n+r)),l=Math.max(1,Math.ceil(s-r)),c=Math.min(Tl-2,Math.floor(s+r));for(let h=l;h<=c;h++)for(let u=o;u<=a;u++){const f=255*(1-((u-n)**2+(h-s)**2)/(r*r)),d=h*ko+u;f>th[d]&&(th[d]=f)}}const ji=56,qd=8,wr=1.5,Fa=new I,Gs=new Uint8Array(ji*ji*qd*4),Oo=new t1(Gs,ji,ji,qd);Oo.minFilter=Oo.magFilter=fn;Oo.needsUpdate=!0;let eh=!1;const Nh={spellRadiance:{value:Oo},spellOrigin:{value:Fa}},El=`
  uniform highp sampler3D spellRadiance;
  uniform vec3 spellOrigin;
  vec3 spellAt(vec3 world) {
    vec3 cell = world.xzy * ${wr} - spellOrigin;
    return texture(spellRadiance, (cell + .5) / vec3(textureSize(spellRadiance,0))).rgb;
  }
  vec3 reflectedSpell(vec3 viewPoint) {
    return spellAt(cameraPosition + viewPoint * mat3(viewMatrix));
  }`;function RT(i,t){Fa.set(Math.floor(i*wr)-ji/2,Math.floor(t*wr)-ji/2,-1),eh&&(Gs.fill(0),eh=!1,Oo.needsUpdate=!0)}function CT(i,t,e,n,s,r){const o=Math.min(1,n*2-.85)*r;if(o<.015||r<=0)return;const a=i*wr-Fa.x,l=e*wr-Fa.y,c=t*wr-Fa.z,h=Math.min(3.3,.78+n*1.18)*wr,u=1/(h*h),f=(s>>16)**2/255,d=(s>>8&255)**2/255,p=(s&255)**2/255,v=Math.max(1,Math.ceil(a-h)),m=Math.min(ji-2,Math.floor(a+h)),g=Math.max(1,Math.ceil(l-h)),x=Math.min(ji-2,Math.floor(l+h)),y=Math.max(0,Math.ceil(c-h)),M=Math.min(qd-1,Math.floor(c+h));eh||(Oo.needsUpdate=!0,eh=!0);for(let b=y;b<=M;b++){const w=(b-c)**2;for(let _=g;_<=x;_++){const S=w+(_-l)**2;let L=4*(v+ji*(_+b*ji));for(let A=v;A<=m;A++,L+=4){const N=1-(S+(A-a)**2)*u;if(N<=0)continue;const U=N*N*o;Gs[L]=Math.min(255,Gs[L]+f*U),Gs[L+1]=Math.min(255,Gs[L+1]+d*U),Gs[L+2]=Math.min(255,Gs[L+2]+p*U)}}}}const Aa=new I(-6,12,6).normalize(),$s={x:-Aa.x/Aa.y,z:-Aa.z/Aa.y},j1={value:new at},Zd={value:0},tv={...ET,visitor:j1,breeze:Zd},Am={ink:0,bloom:.55},ev=`
  attribute vec3 anchor;
  uniform vec2 visitor;
  uniform float breeze;
  ${J1}
  vec3 stir(vec3 p) {
    if (anchor.z > 0.) {
      float gust = sin(breeze * 1.7 + anchor.x * .55 + anchor.y * .31) + .5 * sin(breeze * 3.1 + anchor.x * 1.3);
      p.x += anchor.z * (.07 + .075 * gust);
      vec2 step = vec2(.45, 0.);
      vec2 slope = vec2(crowdAt(anchor.xy + step) - crowdAt(anchor.xy - step),
                        crowdAt(anchor.xy + step.yx) - crowdAt(anchor.xy - step.yx));
      p.xz -= slope * anchor.z * .9;
      p.y *= 1. - .5 * crowdAt(anchor.xy) * min(1., anchor.z * 3.);
    } else if (anchor.z < 0.) {
      float reach = distance(anchor.xy, visitor) / -anchor.z;
      float spring = smoothstep(.85, 1., reach) * (1. - smoothstep(1., 1.3, reach));
      p.y *= .07 + .93 * smoothstep(.45, 1., reach) + .07 * spring;
    }
    return p;
  }`,LT={vertexShader:`
    attribute vec4 color, relief;
    varying vec4 dye;
    varying vec3 facing, spot;
    varying float warmth;
    varying vec3 spell;
    ${ev}
    ${El}
    void main() {
      // No two copies of a prop are quite the same shade.
      vec2 lot = fract(sin(anchor.xy * mat2(12.99, 78.23, 39.35, 11.14)) * 43758.5);
      dye = vec4(color.rgb * mix(vec3(.93, .95, 1.03), vec3(1.07, 1.02, .97), lot.x) * mix(.94, 1.05, lot.y), color.a);
      facing = relief.xyz;
      warmth = relief.w;
      spot = stir(position);
      spell = spellAt(spot);
      gl_Position = projectionMatrix * viewMatrix * vec4(spot, 1.);
    }`,fragmentShader:`
    varying vec4 dye;
    varying vec3 facing, spot, spell;
    varying float warmth;
    uniform vec3 key, ink, tintLit, tintBase, tintShade, leafLit, leafBase, leafShade,
      crownLit, crownBase, crownShade, bloom, bloomShade, lamp;
    ${J1}
    float weave(vec2 p) {
      p = floor(p);
      return fract(p.x * .5 + p.y * p.y * .75);
    }
    // The camera looks down at a slant, so a fragment hides whoever stands as far
    // behind it as it is tall. Leaves thin out there. Low things hide nobody.
    float thinned() {
      return .84 * smoothstep(.55, 1., spot.y) * smoothstep(.12, .5, crowdAt(vec2(spot.x, spot.z - spot.y + .8)));
    }
    void main() {
      if (thinned() > weave(gl_FragCoord.xy * .5) * .25 + weave(gl_FragCoord.xy) + .03) discard;
      // Ink faces nowhere and a flat face has no gradient. Neither may divide by zero.
      float tone = dot(facing, key) / max(length(facing), .001);
      float soft = fwidth(tone) * .8 + .001;
      float base = smoothstep(.02 - soft, .02 + soft, tone);
      float lit = smoothstep(.62 - soft, .62 + soft, tone);
      // Everything sits a shade deeper where it meets the ground.
      float ground = mix(.8, 1., smoothstep(0., .42, spot.y));
      vec3 color;
      if (dye.a < .2) color = ink;
      else if (dye.a < .5) color = dye.rgb;
      else if (dye.a < .63) color = dye.rgb * mix(bloomShade, bloom, base);
      else if (dye.a < .78) color = dye.rgb * mix(crownShade, mix(crownBase, crownLit, lit), base);
      else if (dye.a < .93) color = dye.rgb * mix(leafShade, mix(leafBase, leafLit, lit), base) * ground;
      else color = dye.rgb * 1.4 * mix(tintShade, mix(tintBase, tintLit, lit), base) * ground;
      if (dye.a > .5) {
        float edge = fwidth(warmth) + .004;
        float glow = .5 * smoothstep(.2 - edge, .2 + edge, warmth) + .5 * smoothstep(.46 - edge, .46 + edge, warmth);
        // Pale things catch less, or a tablecloth by a candle burns out to white.
        color += (lamp * glow + spell) * (.1 + .5 * color) * (1. - .6 * color);
      }
      gl_FragColor = vec4(color, 1.);
    }`},PT={...sr,...Nh,...tv,key:{value:Aa}};function nv(){return new dn({...LT,uniforms:PT})}const IT=.034,NT=.021,DT=2,UT=2.4,kT=new Set(["lantern","candles"]);function FT(i){i.updateWorldMatrix(!0,!1);const{position:t,normal:e,color:n,_sway:s}=i.geometry.attributes,r=i.geometry.index,o=[],a=[],l=[],c=[],h=new Map,u=[],f=new I,d=new I,p=new Qt().getNormalMatrix(i.matrixWorld),v={wide:0,tall:0,front:0};for(let x=0;x<t.count;x++){f.fromBufferAttribute(t,x).applyMatrix4(i.matrixWorld),d.fromBufferAttribute(e,x).applyMatrix3(p).normalize(),v.wide=Math.max(v.wide,2*Math.abs(f.x)),v.tall=Math.max(v.tall,f.y),v.front=Math.max(v.front,f.z);const y=Math.max(0,s.getX(x));o.push(f.x,f.y,f.z),a.push(d.x*127,d.y*127,d.z*127);for(let w=0;w<4;w++)l.push(Math.round(n.getComponent(x,w)*255));c.push(y);const M=`${Math.round(f.x*2e3)},${Math.round(f.y*2e3)},${Math.round(f.z*2e3)}`;u.push(M);const b=h.get(M);if(b)b.facing.add(d);else{const w=y>0||l.at(-1)===Math.round(Am.bloom*255);h.set(M,{facing:d.clone(),at:f.clone(),fine:w,sway:y})}}const m=[],g=new Map;for(let x=0;x<r.count;x+=3)if(!(s.getX(r.getX(x))<0))for(const y of[r.getX(x),r.getX(x+2),r.getX(x+1)]){const M=u[y];let b=g.get(M);if(b===void 0){const w=h.get(M);w.at.addScaledVector(w.facing.normalize(),w.fine?NT:IT),g.set(M,b=c.length),o.push(w.at.x,w.at.y,w.at.z),a.push(0,0,0),l.push(0,0,0,Am.ink*255),c.push(w.sway)}m.push(b)}return{position:new Float32Array(o),normal:new Int8Array(a),color:new Uint8Array(l),sway:new Float32Array(c),body:new Uint16Array(r.array),shell:new Uint16Array(m),shaded:!kT.has(i.name),...v}}async function OT(){const{scene:i}=await new H1().loadAsync(TT),t=new Map;return i.traverse(e=>{e instanceof Ne&&t.set(e.name,FT(e))}),t}function zT(i,t,e,n,s,r,o){let a=0;for(const l of i){const c=l.x-t,h=l.y-e,u=l.z-n,f=Math.sqrt(c*c+h*h+u*u)+.001;if(f>l.reach)continue;const d=Math.max(0,(s*c+r*h+o*u)/f);a=Math.max(a,(1-f/l.reach)*(.15+.85*d))}return a}function ku(i,t){const e=i.reduce((r,{faces:o})=>r+o.length,0),n=t>65535?new Uint32Array(e):new Uint16Array(e);let s=0;for(const{faces:r,first:o,mirrored:a}of i){const l=a?2:1;for(let c=0;c<r.length;c+=3)n[s++]=o+r[c],n[s++]=o+r[c+l],n[s++]=o+r[c+3-l]}return new Be(n,1)}function BT(i,t,e){const n=[...i,...t],s=n.reduce((v,{model:m})=>v+m.sway.length,0),r=new Float32Array(s*3),o=new Int8Array(s*4),a=new Uint8Array(s*4),l=new Float32Array(s*3),c={body:[],ink:[],leaf:[],leafInk:[],shaded:[]};let h=0;n.forEach(({model:v,x:m,z:g,turn:x,scale:y,mirrored:M},b)=>{const w=v.sway.length,_=Math.cos(x),S=Math.sin(x),L=e.filter(O=>Math.hypot(O.x-m,O.z-g)<O.reach+v.wide*y),N=v.tall*y<DT&&v.wide*y<UT?-(.5+v.wide*y/2):0,U=M?-1:1;for(let O=0;O<w;O++){const $=O*3,G=(h+O)*3,ot=(h+O)*4,Z=v.position[$]*U,nt=v.position[$+2];r[G]=m+(Z*_+nt*S)*y,r[G+1]=v.position[$+1]*y,r[G+2]=g+(nt*_-Z*S)*y;const st=v.normal[$]*U*_+v.normal[$+2]*S,Rt=v.normal[$+1],Ft=v.normal[$+2]*_-v.normal[$]*U*S;o[ot]=st,o[ot+1]=Rt,o[ot+2]=Ft,L.length&&(o[ot+3]=127*zT(L,r[G],r[G+1],r[G+2],st/127,Rt/127,Ft/127)),l[G]=m,l[G+1]=g,l[G+2]=v.sway[O]*y||N}a.set(v.color,h*4);const B={faces:v.body,first:h,mirrored:M},P=b>=i.length;c[P?"leaf":"body"].push(B),c[P?"leafInk":"ink"].push({faces:v.shell,first:h,mirrored:M}),v.shaded&&c.shaded.push(B),h+=w});const u={position:new Be(r,3),anchor:new Be(l,3)},f={...u,relief:new Be(o,4,!0),color:new Be(a,4,!0)},d={props:new He,undergrowth:new He,silhouette:new He};Object.assign(d.props.attributes,f),Object.assign(d.undergrowth.attributes,f),Object.assign(d.silhouette.attributes,u),d.props.setIndex(ku([...c.body,...c.ink],s)),d.undergrowth.setIndex(ku([...c.leaf,...c.leafInk],s)),d.silhouette.setIndex(ku(c.shaded,s));const p=new Ui().setFromBufferAttribute(u.position);return p.max.x+=p.max.y*$s.x,p.min.z+=p.max.y*$s.z,{...d,bounds:p}}const nh=[-1.08,1.08],Fu=.36,Rm=Math.SQRT1_2,HT=3,Ou=[1e6,1e6,1],$f=new dn({uniforms:{breeze:Zd,pool:sr.pool,poolCore:sr.poolCore},vertexShader:`
    attribute vec3 lamp, near0, near1, near2;
    varying vec2 ground;
    varying vec3 own, other0, other1, other2;
    void main() {
      ground = position.xz;
      own = lamp;
      other0 = near0;
      other1 = near1;
      other2 = near2;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }`,fragmentShader:`
    varying vec2 ground;
    varying vec3 own, other0, other1, other2;
    uniform float breeze;
    uniform vec3 pool, poolCore;
    float from(vec3 lamp) {
      vec2 at = (ground - lamp.xy) / lamp.z;
      // The middle of a pool has no angle, so look just beside it.
      float turn = atan(at.y, at.x + .0001), lot = lamp.x * 3.1 + lamp.y;
      float edge = 1. + .03 * sin(turn * 3. + lot) + .025 * sin(turn * 5. - lot * 2.);
      return length(at) * edge * (1. + .02 * sin(breeze * 2.3 + lot));
    }
    void main() {
      float r = from(own);
      if (min(from(other0), min(from(other1), from(other2))) < r) discard;
      // The rim fades a little. Only the brighter step inside it is cut clean.
      float soft = fwidth(r) + .0001;
      vec3 tint = mix(pool, vec3(.5), smoothstep(.82, 1., r));
      // Half strength means unchanged. The blend below doubles whatever arrives here.
      gl_FragColor = vec4(mix(poolCore, tint, smoothstep(.55 - soft, .55 + soft, r)), 1.);
    }`,blending:pd,blendSrc:Lg,blendDst:md,depthWrite:!1,depthTest:!1}),GT=new dn({uniforms:{lamp:sr.lamp},vertexShader:`
    attribute vec2 corner;
    varying vec2 at;
    void main() {
      at = corner;
      gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.);
    }`,fragmentShader:`
    varying vec2 at;
    uniform vec3 lamp;
    void main() {
      // Air has no edge to cut, so this is the one light that fades evenly.
      float r = min(1., length(at));
      gl_FragColor = vec4(lamp * .34 * (1. - r) * (1. - r), 1.);
    }`,blending:ja,transparent:!0,depthWrite:!1});function iv(i){const t=[];for(let e=0;e<i*4;e+=4)t.push(e,e+1,e+3,e,e+3,e+2);return t}function sv(i){const t=[],e=[[],[],[],[]];for(const s of i){const{x:r,z:o,reach:a}=s,l=i.filter(h=>h!==s&&Math.hypot(h.x-r,h.z-o)<h.reach+a).slice(0,HT).map(h=>[h.x,h.z,h.reach]),c=[[r,o,a],...l,Ou,Ou,Ou];for(const h of nh)for(const u of nh)t.push(r+u*a,.006,o-h*a),e.forEach((f,d)=>f.push(...c[d]))}const n=new He;return n.setAttribute("position",new me(t,3)),e.forEach((s,r)=>n.setAttribute(r?`near${r-1}`:"lamp",new me(s,3))),n.setIndex(iv(i.length)),n}function VT(i){const t=[],e=[];for(const{x:s,y:r,z:o,reach:a}of i)for(const l of nh)for(const c of nh)t.push(s+c*a*Fu,r+l*a*Fu*Rm,o-l*a*Fu*Rm),e.push(c,l);const n=new He;return n.setAttribute("position",new me(t,3)),n.setAttribute("corner",new me(e,2)),n.setIndex(iv(i.length)),n}function WT(i){const t=$f.clone();return t.uniforms=$f.uniforms,t.transparent=t.depthTest=!0,new Ne(sv([{x:0,y:0,z:0,reach:i}]),t)}function $T(i){const t=new Ne(sv(i),$f);t.renderOrder=-4;const e=new Ne(VT(i),GT);return e.renderOrder=5,[t,e]}const XT=""+new URL("slabs-BfWw6Mc1.webp",import.meta.url).href,qT=""+new URL("rose-BPXPAiC_.svg",import.meta.url).href,hn=38,rv=1.5,ov=1.95,Mo=19.5,av=13.3,lv=7.5,cv=1.02,{abs:ih,floor:ZT,hypot:Cm,imul:fa,max:hv,min:YT,PI:yo,round:Xf,sin:KT,cos:QT,sqrt:JT}=Math;function zo(i,t,e){let n=fa(i,668265261)^fa(t,374761393)^fa(e,2654435769);return n=fa(n^n>>>15,1|n),n^=n+fa(n^n>>>7,61|n),(n^n>>>14)>>>0}function Lm(i,t,e){const n=YT(1,hv(0,(e-i)/(t-i)));return n*n*(3-2*n)}function uv(i,t,e){const n=ZT(i/hn),s=i/hn-n,r=zo(t,n,e),o=t===0&&(n===0||n===-1),a=o?0:((r&1023)/1023-.5)*17,l=o?0:((r>>>10&1023)/1023-.5)*15,c=(r>>>20&1023)/1023,h=KT(yo*s),u=QT(yo*s),f=h*h*(a+2*l*h*u),d=yo/hn*(2*h*u*a+2*l*(3*h*h*u*u-h**4));let p=rv*(c<.42?.2+.8*Lm(.2,.44,ih(s-.5)):1);return o&&(p+=(ov-p)*(1-Lm(Mo-5,Mo,ih(i)))),{bend:f,slope:d,half:p}}function Pm(i,t,e){const n=Xf(t/hn),{bend:s,slope:r,half:o}=uv(i,n,e);return o-ih(t-n*hn-s)/JT(1+r*r)}const sh=1,Yd=2;function zu(i,t,e){const{bend:n,half:s}=uv(i,t,e);return{center:t*hn+n,half:s}}function fv(i,t){if(!i&&!t)return"none";const e=zo(i,t,5)%10;return e<4?"well":e<7?"green":"none"}const qf={none:0,green:3.1,well:4.5};function Tr(i,t){const e=Xf(i/hn),n=Xf(t/hn),s=Cm(i-e*hn,t-n*hn),r=e||n?qf[fv(e,n)]:lv;return hv(Pm(i,t,sh),i>-hn/2&&i<hn/2&&t<-Mo&&t>-hn+4?-hn:Pm(t,i,Yd),r-s,cv-ih(Cm(i,t)-av))}const jT=`
  const float crossing = ${hn.toFixed(1)};
  uint scramble(ivec3 q) {
    uint h = uint(q.x) * 0x27d4eb2du ^ uint(q.y) * 0x165667b1u ^ uint(q.z) * 0x9e3779b9u;
    h = (h ^ (h >> 15)) * (h | 1u);
    h ^= h + (h ^ (h >> 7)) * (h | 61u);
    return h ^ (h >> 14);
  }
  float lane(float along, float across, int family) {
    float row = floor(across / crossing + .5);
    float segment = floor(along / crossing);
    float t = along / crossing - segment;
    uint h = scramble(ivec3(int(row), int(segment), family));
    vec3 roll = vec3(h & 1023u, (h >> 10) & 1023u, (h >> 20) & 1023u) / 1023.;
    bool straight = row == 0. && (segment == 0. || segment == -1.);
    vec2 bends = straight ? vec2(0.) : (roll.xy - .5) * vec2(17., 15.);
    float s = sin(${yo} * t), c = cos(${yo} * t);
    float bend = s * s * (bends.x + 2. * bends.y * s * c);
    float slope = ${yo/hn} * (2. * s * c * bends.x + 2. * bends.y * (3. * s * s * c * c - s * s * s * s));
    float distance = abs(across - row * crossing - bend) / sqrt(1. + slope * slope);
    float width = ${rv.toFixed(2)} * (roll.z < .42 ? .2 + .8 * smoothstep(.2, .44, abs(t - .5)) : 1.);
    if (straight) width = mix(width, ${ov.toFixed(2)}, 1. - smoothstep(${(Mo-5).toFixed(1)}, ${Mo.toFixed(1)}, abs(along)));
    return width - distance;
  }
  // x: radius of the paved circle at a crossing. y: whether a rose is inlaid there.
  vec2 plaza(vec2 node) {
    if (node == vec2(0.)) return vec2(${lv.toFixed(1)}, 0.);
    uint roll = scramble(ivec3(ivec2(node), 5)) % 10u;
    return roll < 4u ? vec2(${qf.well.toFixed(1)}, 1.) : roll < 7u ? vec2(${qf.green.toFixed(1)}, 0.) : vec2(0.);
  }
  float roads(vec2 p) {
    vec2 node = floor(p / crossing + .5);
    float inside = plaza(node).x - distance(p, node * crossing);
    inside = max(inside, lane(p.x, p.y, ${sh}));
    if (!(abs(p.x) < ${(hn/2).toFixed(1)} && p.y < ${(-Mo).toFixed(1)} && p.y > ${(4-hn).toFixed(1)}))
      inside = max(inside, lane(p.y, p.x, ${Yd}));
    return max(inside, ${cv.toFixed(2)} - abs(length(p) - ${av.toFixed(1)}));
  }`,oc=96,tE=`
  uniform sampler2D slabs, rose;
  uniform vec3 turf, turfLight, turfDark, fringe, blade, soil, slab, slabAlt, slabEdge, slabFace, petal, roseTint;
  varying vec2 ground;
  // Set once in main. Texture detail is chosen by hand because lookups sit inside branches.
  float pixel, detail;
  const float tile = 16.;
  // How far from a road a lone slab may lie.
  const float stray = 1.7;
  ${jT}

  float chance(vec2 cell) {
    ivec2 q = ivec2(cell);
    return float(scramble(ivec3(q, 11)) & 4095u) / 4095.;
  }
  // Broad overlapping terraces. The wavelengths share no period, so the meadow never repeats.
  float terrace(vec2 p) {
    return .4 * sin(p.x * .153 + p.y * .067 + 1.7) + .32 * sin(p.y * .191 - p.x * .083 + .4)
      + .27 * sin(p.x * .31 + p.y * .273 + 4.1) + .22 * sin(p.y * .47 - p.x * .39)
      + .13 * sin(p.x * .83 + p.y * .61 + 2.2) + .05 * sin(p.y * 1.27 - p.x * 1.03 + 5.);
  }
  // A hem of cut grass. Blades vary in width and height, and in places it lies almost flat.
  float hem(vec2 p) {
    float run = p.x * 2.5 + 1.25 * sin(p.x * .9 + p.y * .5) + .8 * sin(p.y * .7 + 2.) + .45 * sin(p.x * 2.3);
    float cell = floor(run), t = fract(run);
    float lot = chance(vec2(cell, 3.));
    float peak = mix(.22, .78, fract(lot * 7.));
    float rise = t < peak ? t / peak : (1. - t) / (1. - peak);
    float tended = smoothstep(-.75, .5, sin(p.x * .47 + p.y * .39) + .6 * sin(p.x * .21 - p.y * .53 + 1.));
    // Neighbors grow tall together. One lone spike turns a clearing into a speech bubble.
    return rise * rise * mix(.16, .42, lot) * tended;
  }
  // Filtering would blend the centers of two slabs along every seam, so read them raw.
  vec2 centerAt(vec2 p) {
    vec2 toCenter = texelFetch(slabs, ivec2(fract(p / tile) * vec2(textureSize(slabs, 0))), 0).gb;
    return (floor((p + (toCenter - .5) * 2.5) * 4.) + .5) * .25;
  }
  // Signed distance to the edge of whichever slab this is, positive inside.
  float edgeAt(vec2 p) {
    return textureLod(slabs, p / tile, detail).r - .5;
  }
  float lotOf(vec2 center) {
    return chance(center * 4.);
  }
  bool laid(vec2 center, float lot) {
    float inside = roads(center);
    return inside + (lot - .5) * .7 > 0. || (inside > -stray && lot > .9);
  }
  float spark(vec2 q, float size) {
    q = sqrt(abs(q) / size);
    return 1. - q.x - q.y;
  }
  // How much of a pixel a shape fills, from the distance to its edge. Negative is
  // inside. Swapping the edges of smoothstep looks the same on a desktop, but GLSL
  // leaves that undefined and a phone may disagree.
  float covered(float distance, float soft) {
    return smoothstep(-soft, soft, -distance);
  }

  // Each terrace hangs over the one below as a row of cut blades.
  vec3 lawn(vec2 p, float level, float rise, float soft) {
    vec3 color = level < -.46 ? turfDark : level < .34 ? turf : turfLight;
    // Only ground this close to a ledge can fall under its hem.
    if (min(abs(level + .46), abs(level - .34)) < rise / pixel * .8 + .03) {
      float cut = hem(p);
      float here = terrace(p - vec2(0., cut)), above = terrace(p - vec2(0., cut * 1.35 + .13));
      float middle = smoothstep(-rise, rise, here + .46), top = smoothstep(-rise, rise, here - .34);
      color = mix(mix(turfDark, turf, middle), turfLight, top);
      float lip = smoothstep(-rise, rise, above - .34) * (1. - top);
      lip = max(lip, smoothstep(-rise, rise, above + .46) * (1. - middle));
      color = mix(color, fringe, lip);
    }

    // A few pen strokes of grass, each rooted in its own bit of shade.
    vec2 cell = p * .78 + 7.31;
    vec2 center = centerAt(cell);
    vec2 q = p - (center - 7.31) / .78;
    if (dot(q, q) < .16 && edgeAt(cell) > -.04) {
      float lot = lotOf(center);
      if (lot > .66 - .3 * terrace(p * 1.9 + 31.)) {
        float mark = 0., spread = mix(.8, 1.35, fract(lot * 19.));
        for (float k = -1.; k < 2.; k++) {
          float tall = mix(.15, .3, fract(lot * 37. + k * .31));
          float t = -q.y / tall;
          float bend = spread * k * (.05 + .13 * t * t);
          mark = max(mark, covered(abs(q.x - bend) - .036 * (1. - t) * (.6 + t), soft) * step(0., t) * step(t, 1.));
        }
        color = mix(color, fringe, .55 * covered(length(q * vec2(1., 2.4)) - .1 * spread, soft));
        color = mix(color, blade, mark);
      }
    }
    return color;
  }

  // Raised paving. The face of a slab shows below its lower edge.
  vec3 paving(vec3 color, vec2 p, vec2 center, float lot, float edge, bool topLaid, float soft) {
    if (topLaid) color = mix(color, soil, smoothstep(-.073, -.05, edge));
    vec2 below = p - vec2(0., .15);
    vec2 faceCenter = centerAt(below);
    if (laid(faceCenter, lotOf(faceCenter))) {
      float face = edgeAt(below);
      color = mix(color, soil, smoothstep(-.073, -.05, face));
      color = mix(color, slabFace, smoothstep(-soft, soft, face));
    }
    if (!topLaid) return color;
    vec3 stone = mix(slab, slabAlt, step(.5, fract(lot * 7.)) * .85);
    float lit = edgeAt(p - vec2(.055, .085));
    float shade = edgeAt(p + vec2(.05, .07));
    stone = mix(stone, slabFace, .32 * covered(shade, soft));
    stone = mix(stone, slabEdge, covered(lit, soft));
    vec2 r = p - center;
    // Now and then a star, cut into the stone. A bright one would pass for loot.
    if (lot > .955) {
      stone = mix(stone, slabEdge, .6 * smoothstep(-.12, .12, spark(r - vec2(.02, .03), .27) / (pixel * 9.)));
      stone = mix(stone, slabFace, smoothstep(-.12, .12, spark(r, .27) / (pixel * 9.)));
    }
    // One slab in six is cracked across.
    if (fract(lot * 13.) > .84) {
      float turn = lot * 40.;
      vec2 along = vec2(cos(turn), sin(turn));
      float run = dot(r, along);
      float crack = abs(dot(r, vec2(-along.y, along.x)) + .05 * sin(run * 11. + turn)) - .016;
      stone = mix(stone, soil, .75 * covered(crack, soft) * smoothstep(-.1, .02, run));
    }
    return mix(color, stone, smoothstep(-soft, soft, edge));
  }

  void main() {
    // Everything below may branch, so take what depends on neighboring pixels first.
    vec2 p = ground, stepX = dFdx(p), stepY = dFdy(p);
    pixel = abs(stepX.x) + abs(stepY.x);
    detail = log2(pixel * float(textureSize(slabs, 0).x) / tile);
    float level = terrace(p);
    float rise = max(fwidth(level), .0001);
    float soft = pixel * 1.1;

    bool paved = roads(p) > -stray - .9;
    vec2 center;
    float lot, edge = -1.;
    bool topLaid = false;
    if (paved) {
      center = centerAt(p);
      lot = lotOf(center);
      edge = edgeAt(p);
      topLaid = laid(center, lot);
    }
    // Well inside a slab there is no grass to see.
    vec3 color = topLaid && edge > soft ? slab : lawn(p, level, rise, soft);
    if (paved) color = paving(color, p, center, lot, edge, topLaid, soft);

    // Stained glass set into the floor of the sanctuary and the moon wells.
    vec2 node = floor(p / crossing + .5);
    vec2 kind = plaza(node);
    float radius = node == vec2(0.) ? 7.3 : kind.y * 3.25;
    vec2 at = p - node * crossing;
    if (max(abs(at.x), abs(at.y)) < radius) {
      vec2 toGlass = vec2(.5, -.5) / radius;
      vec4 glass = textureGrad(rose, .5 + toGlass * at, toGlass * stepX, toGlass * stepY);
      color = color * (1. - glass.a) + glass.rgb * roseTint * .92;
    }

    // Fallen petals gather in a few drifts and leave the rest of the lawn bare.
    vec2 fall = p * 2.05 + 3.7;
    vec2 leaf = centerAt(fall);
    vec2 u = p - (leaf - 3.7) / 2.05;
    if (dot(u, u) < .012 && edgeAt(fall) > -.04) {
      float chosen = lotOf(leaf);
      float shed = terrace(p * .8 + 90.) + .7 * terrace(p * 2.2 - 40.);
      if (chosen > 1.4 - .58 * shed) {
        float a = chosen * 80.;
        u = mat2(cos(a), sin(a), -sin(a), cos(a)) * u;
        float d = length(u * vec2(1., 1.8 + 6. * u.x)) - mix(.05, .085, fract(chosen * 29.));
        color = mix(color, petal, .62 * covered(d, soft));
      }
    }
    gl_FragColor = vec4(color, 1.);
  }`,dv=`
  uniform vec3 veil;
  varying vec2 ground;
  varying vec3 spell;
  ${xT}
  void main() {
    vec3 color = paintedGround(ground);
    gl_FragColor = vec4(color * veil + spell * (.05 + .55 * color), 1.);
  }`,pv={...Z1,...Nh};function eE(){return new dn({uniforms:{...pv,...tv,veil:sr.glaze},vertexShader:`varying vec2 ground;
      varying vec3 spell;
      ${ev}
      ${El}
      void main() {
        vec3 p = stir(position);
        ground = p.xz + max(0., p.y) * vec2(${$s.x.toFixed(4)}, ${$s.z.toFixed(4)});
        spell = spellAt(vec3(ground.x, .1, ground.y));
        gl_Position = projectionMatrix * viewMatrix * vec4(ground.x, .004, ground.y, 1.);
      }`,fragmentShader:dv,side:ni,depthFunc:Bc})}function nE(){return new dn({uniforms:{...pv,veil:{value:new I(1,1,1)}},vertexShader:`varying vec2 ground;
      varying vec3 spell;
      ${El}
      void main() {
        vec4 point = modelMatrix * vec4(position, 1.);
        ground = point.xz;
        spell = spellAt(vec3(ground.x, .1, ground.y));
        gl_Position = projectionMatrix * viewMatrix * point;
      }`,fragmentShader:dv})}function iE(i,t,e){i.position.set(Math.round(t),0,Math.round(e))}async function sE(){const i=new Ch,[t,e]=await Promise.all([i.loadAsync(XT),i.loadAsync(qT)]);t.colorSpace=e.colorSpace=_s,t.wrapS=t.wrapT=Cs,t.flipY=!1,e.premultiplyAlpha=!0,e.anisotropy=t.anisotropy=4,_T(tE,{...sr,slabs:{value:t},rose:{value:e}});const n=new Ne(new ci(oc,oc,oc,oc).rotateX(-Math.PI/2),nE());return n.renderOrder=-10,n.frustumCulled=!1,n}const Ee=hn/2,Im=[[["fence",-1.5,-2.5,.04],["fence",1.42,-2.42,-.05],["grave_moon",-2.2,-.9,.1],["grave_heart",.05,-1.15,-.04],["grave_broken",2.3,-.7,.12],["grave_cat",-1.25,1.35,.14],["candles",.75,.95]],[["tree_blossom",-1.7,-1.3,.2],["tree_blossom",2.5,-2.7,2.4,.86],["birdbath",1,.8,.2],["toadstools",-3.5,.9,.3]],[["cauldron",0,0],["potions",2.35,-.2,-.18],["hat_stand",-2.5,-.9,.1],["rocks",-.5,-2.3,.4]],[["bush",-.8,-.4,.2],["rocks",1.7,.4,-.3]],[["tomb",0,-.7,.1],["obelisk",-2.9,-1.7,.08],["obelisk",2.9,-1.9,-.1],["candles",-1.7,1.2],["rosebush",2.3,.9,.2,.9]],[["tree_cypress",-2.4,-1.2,.3],["tree_cypress",-.3,-2.6,1.7,1.08],["tree_cypress",2.2,-1.5,.9,.9],["grave_bat",.4,.8,.08]],[["tea_table",0,0,.2],["lamppost",-3,-1.6,.15],["rosebush",2.9,-1.4,-.2]],[["toadstools",0,-2.1,.2],["toadstools",1.95,-.9,1.3,.8],["toadstools",1.7,1.2,2.4,.9],["toadstools",-1.85,1,4.2,.86],["toadstools",-1.9,-.95,5.1,.74]],[["lantern",.1,-1.4],["grave_moon",-2.1,-.3,.14],["grave_bat",2.2,-.2,-.12]],[["bench",0,0,.12],["bush",-2.6,-.8,-.2,.9]],[["tree_bare",-.4,-1.3,.1],["grave_cat",2.3,-.4,-.16],["bush",-2.8,.1,.4,.9]],[["telescope",-1.7,-.6,.1],["books",1,.4,-.1],["stump",3,-1,-.3]],[["grave_star",-2.6,-1.4,.12],["grave_moon",-.4,-1.7,-.06],["grave_broken",2,-1.3,.1],["grave_heart",-1.4,1,.16]],[["tree_blossom",.3,-2.1,1.1],["tree_cypress",-3,-2.7,.5,.94],["bush",2.6,-.5,.1],["grave_cat",-1.5,.8,.12]],[["signpost",.2,-.9,.1],["stump",2.1,.5,.4],["rocks",-2,.1,.2]],[["birdbath",-.4,-.3],["toadstools",1.7,.6,.2],["rosebush",-2.6,.2,.3,.85]]],rE=[["moon_gate",0,-22.3],["lantern",-3.1,-10.1],["lantern",3.1,-10.1],["lantern",-3.1,10.3],["lantern",3.1,10.3],["lantern",-10.2,-3],["lantern",10.2,3],["grave_cat",-5.4,-8.7,.14],["grave_bat",-7.6,-7.2,.18],["candles",-6.4,-6,0,.9],["tree_blossom",-5.6,-16.9,.4],["tree_cypress",-8.6,-15.2,.2,.94],["fence",-12.9,-11.2,.3],["bush",-15.6,-6.4,.2],["grave_star",5.4,-8.8,-.1],["grave_heart",7.8,-7,-.14],["tree_cypress",5.2,-17.2,.7,1.04],["tree_cypress",7.3,-15.9,1.4,.9],["tomb",12.4,-12.6,-.14],["obelisk",15.4,-8.6,-.1],["cauldron",-6.6,8,.1],["potions",-8.7,6.1,.2],["toadstools",-4.6,9.7,.3,.8],["stump",-4.8,17.1,.2],["tree_blossom",-9.2,15.6,1.8],["signpost",-15.6,4.6,.1],["rosebush",5.7,8.9,-.1],["bench",8.6,6.5,-.3],["tree_blossom",6.8,17.6,.9,.94],["grave_cat",4.3,16.6,-.12],["tree_bare",12.6,13.4,.3],["telescope",15.9,6,-.14],["books",17.7,8.4,.2]],oE=25,aE={candles:[{x:0,y:.95,z:0,reach:2}],lantern:[{x:0,y:1.4,z:0,reach:3.5}],lamppost:[{x:.66,y:1.94,z:0,reach:3.4}],cauldron:[{x:0,y:.35,z:.2,reach:2.5}],tea_table:[{x:-.46,y:1.2,z:.38,reach:2.4}],books:[{x:.1,y:1.25,z:-.07,reach:2.1}],moon_gate:[{x:-3.18,y:.95,z:1.4,reach:2.6},{x:3.18,y:.95,z:1.4,reach:2.6}]};class mv{state;constructor(t){this.state=t}roll(){this.state=this.state+1831565813|0;let t=Math.imul(this.state^this.state>>>15,1|this.state);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}between(t,e){return t+(e-t)*this.roll()}pick(t){return t[Math.floor(this.roll()*t.length)]}}function As(i,[t,e,n,s=0,r=1],o,a,l=!1){return{model:i.get(t),x:o+e,z:a+n,turn:s,scale:r,mirrored:l}}function lE(i,t,e){const n={x:0,z:0,room:-1/0},s=e.between(-1,1),r=e.between(-1,1);for(let o=0;o<5;o++)for(let a=0;a<5;a++){const l=i+Ee*(.3+.1*o)+s,c=t+Ee*(.3+.1*a)+r,h=-Math.max(Tr(l,c-2.6),Tr(l-3,c),Tr(l+3,c),Tr(l,c+2)),u=Math.min(h,1.6)-.05*Math.hypot(o-2,a-2);u>n.room&&Object.assign(n,{x:l,z:c,room:u})}return n}function cE(i,t){return(i%t+t)%t}function hE(i,{model:t,x:e,z:n,scale:s}){for(const r of i)if(Math.hypot(r.x-e,r.z-n)<.45*(t.wide*s+r.model.wide*r.scale))return!1;return!0}function Tc(i,t){hE(i,t)&&i.push(t)}function uE(i,t,e){const n=t*Ee,s=e*Ee,r=[],o=Math.hypot(Math.max(n,Math.min(0,n+Ee)),Math.max(s,Math.min(0,s+Ee)));if(o<oE){for(const h of rE)Math.floor(h[1]/Ee)===t&&Math.floor(h[2]/Ee)===e&&r.push(As(i,h,0,0,h[1]>0));if(o<Ee/2)return r}const a=zo(t,e,31),l=new mv(a),c=lE(n,s,l);if(c.room>.2){const h=Im[cE(t*5+e*7+(a&1),Im.length)],u=a&2?-1:1;for(const[f,d,p,v=0,m=1]of h){const g=[f,d*u+l.between(-.18,.18),p+l.between(-.15,.15),v*u+l.between(-.06,.06),m*l.between(.93,1.07)];r.push(As(i,g,c.x,c.z,u<0))}}return mE(i,t,e,r),vE(i,t,e,r),pE(i,n,s,l,r),r}const fE=["grave_moon","grave_broken","bush","rocks","grave_star","grave_bat","grave_heart"],dE=5;function pE(i,t,e,n,s){for(let r=0;r<6;r++){const o=t+n.between(1.5,Ee-1.5),a=e+n.between(1.5,Ee-1.5);if(Tr(o,a)>-1.4||s.some(c=>Math.hypot(c.x-o,c.z-a)<dE))continue;const l=[n.pick(fE),o,a,n.between(-.2,.2),n.between(.86,1)];s.push(As(i,l,0,0,n.roll()<.5));return}}const Bu=.85;function mE(i,t,e,n){const s=(t+.5)*Ee,r=(e+.5)*Ee,o=Math.ceil(t/2),a=t%2===0,l=zo(o,e,21);if(!!(l&1)===a&&l%7<3){const{center:v,half:m}=zu(r,o,Yd);Tc(n,As(i,["lamppost",v+(a?1:-1)*(m+Bu),r,a?Math.PI:0],0,0))}const c=Math.ceil(e/2),h=e%2===0,u=zo(t,c,22);if(!!(u&1)===h||u%7>3)return;const{center:f,half:d}=zu(s,c,sh),p=h?1:-1;if(h&&u%3===0)Tc(n,As(i,["lantern",s,f+p*(d+Bu+.1)],0,0));else if(!h)for(const v of[-1.45,1.45]){const m=zu(s+v,c,sh);Tc(n,As(i,["fence",s+v,m.center-m.half-Bu],0,0))}}const gE={well:[["lantern",-3.8,-3.7],["candles",3.7,3.7]],green:[["moon_statue",0,0]],none:[["signpost",2.7,-2.5,-.1],["rocks",-2.8,-2.6,.3,.9]]};function vE(i,t,e,n){if(!(t%2||e%2||!t&&!e))for(const s of gE[fv(t/2,e/2)])Tc(n,As(i,s,t*Ee,e*Ee))}function xE(i,t){const e=[];for(const[n,s]of Object.entries(aE)){const r=i.get(n);for(const{x:o,z:a,turn:l,scale:c,mirrored:h}of t.filter(u=>u.model===r))for(const u of s){const f=h?-u.x:u.x;e.push({x:o+(f*Math.cos(l)+u.z*Math.sin(l))*c,y:u.y*c,z:a+(u.z*Math.cos(l)-f*Math.sin(l))*c,reach:u.reach*c})}}return e}function Nm(i,t,e){for(const{model:n,x:s,z:r,scale:o}of i){if(Math.abs(t-s)>n.wide/2*o+.25)continue;const a=e-r;if(a<n.front*o+.15&&a>-n.tall*o-.5)return!0}return!1}const _E=4,ME=.32,yE=2.1,bE=["tuft_0","tuft_1","tuft_0","tuft_2"],SE=[["daisies","daisies","clover"],["crocus","crocus","tuft_2"],["clover","button_shrooms","daisies"]];function wE(i,t,e,n){const s=t*Ee,r=e*Ee,o=new mv(zo(t,e,47)),a=[],l=o.pick(SE);for(let c=0;c<_E;c++){const h=s+o.between(1,Ee-1),u=r+o.between(1,Ee-1),f=o.between(.9,2),d=Math.round(f*5);for(let p=0;p<d;p++){const v=o.between(0,2*Math.PI),m=f*o.roll(),g=h+Math.cos(v)*m,x=u+Math.sin(v)*m,y=c%2&&m<f*.6?o.pick(l):o.pick(bE),M=[y,g,x,o.between(-.5,.5),o.between(.85,1.2)],b=y.startsWith("tuft")?ME:yE;Tr(g,x)<-b&&!Nm(n,g,x)&&a.push(As(i,M,0,0,o.roll()<.5))}}for(let c=0;c<40;c++){const h=s+o.between(0,Ee),u=r+o.between(0,Ee),f=[o.pick(["tuft_0","tuft_2","tuft_2","pebbles"]),h,u,o.between(-.6,.6)],d=Tr(h,u);d<-.2&&d>-.62&&!Nm(n,h,u)&&a.push(As(i,f,0,0))}return a}const Hu=30,Gu=38,Dm=Ee,TE=2.5,Zf=new oi,gv=new oi,EE=eE(),AE=nv(),Kd=nv();Kd.transparent=!0;Kd.blending=mi;const Oa=new Map,Yf=new Map;let za=[],rh,Kf,Um=0,km=0;function Fm(i,t){const e=`${i},${t}`;let n=Yf.get(e);return n||Yf.set(e,n=uE(rh,i,t)),n}function RE(i,t){const e=Fm(i,t),n=[e];for(const[c,h]of[[-1,0],[1,0],[-1,1],[0,1],[1,1]])n.push(Fm(i+c,t+h));const s=xE(rh,e),r=BT(e,wE(rh,i,t,n.flat()),s),o=new Ne(r.silhouette,EE);o.renderOrder=-5;const a=new Ne(r.undergrowth,Kd);a.renderOrder=10.2;const l=[a,o,new Ne(r.props,AE)];s.length&&l.push(...$T(s));for(const c of l)c.frustumCulled=!1;return gv.add(a),Zf.add(...l.slice(1)),{x:(i+.5)*Ee,z:(t+.5)*Ee,bounds:r.bounds,meshes:l}}function vv(i,t){za=[];for(let e=Math.floor((i-Hu)/Ee);e<=Math.floor((i+Hu)/Ee);e++)for(let n=Math.floor((t-Gu)/Ee);n<=Math.floor((t+Gu)/Ee);n++){const s=`${e},${n}`;if(Oa.has(s))continue;const r=Math.hypot((e+.5)*Ee-i,(n+.5)*Ee-t);za.push({key:s,column:e,row:n,distance:r})}za.sort((e,n)=>n.distance-e.distance);for(const[e,n]of Oa)if(!(Math.abs(n.x-i)<Hu+Dm&&Math.abs(n.z-t)<Gu+Dm)){for(const s of n.meshes)s.removeFromParent(),s.geometry.dispose();Oa.delete(e)}Yf.clear()}function xv(i){for(;za.length&&performance.now()<i;){const{key:t,column:e,row:n}=za.pop();Oa.set(t,RE(e,n))}}const Om=new No,CE=new Zt;function LE(i,t,e,n,s,r,o){iE(Kf,e,n),j1.value.set(r.x,r.z),Zd.value=o;const a=Math.max(Math.abs(e-Um),Math.abs(n-km));a>Ee/4&&(vv(e,n),Um=e,km=n),xv(a>Ee?1/0:performance.now()+TE),t.updateMatrixWorld(),wT(i,t,s),Om.setFromProjectionMatrix(CE.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));for(const{bounds:l,meshes:c}of Oa.values()){const h=Om.intersectsBox(l);for(const u of c)u.visible=h}}async function PE(){return[Kf,rh]=await Promise.all([sE(),OT()]),Zf.add(Kf),vv(0,0),xv(1/0),Zf}const oh=5.2,ac=oh/2,ah=512,_v=new kr(ah,ah),Mv=new gi(ah,ah,{colorSpace:on,depthTexture:_v}),Er=new Sl(-ac,ac,ac,-ac,.1,120),yv=44,bv=new I(yv-Er.near,Er.far-Er.near,0),Sv=new dn({uniforms:{...Nh,figure:{value:Mv.texture},relief:{value:_v},depthRange:{value:bv},pixel:{value:0},moon:{value:new et("#ffdb9b")}},vertexShader:`varying vec2 vUv;
    varying vec3 surface;
    void main() {
      vUv = uv;
      vec4 center = modelViewMatrix * vec4(0., 0., 0., 1.);
      surface = center.xyz + vec3(position.xy, 0.);
      gl_Position = projectionMatrix * vec4(surface, 1.);
    }`,fragmentShader:`varying vec2 vUv;
    varying vec3 surface;
    ${El}
    uniform sampler2D figure, relief;
    uniform float pixel;
    uniform vec3 moon, depthRange;
    void main(){
      vec2 d = vec2(0.25, -0.25) * pixel;
      vec4 s = (texture2D(figure, vUv + d.xx) + texture2D(figure, vUv + d.xy)
              + texture2D(figure, vUv + d.yx) + texture2D(figure, vUv + d.yy)) * 0.25;
      // At duel zoom a fixed texture offset can fall between adjacent screen pixels.
      float reach = max(0.005, pixel * 1.23);
      float top = texture2D(figure, vUv + vec2(.68, -.94) * reach).a;
      float edge = max(texture2D(figure, vUv + vec2(-.91, -.31) * reach).a,
                       texture2D(figure, vUv + vec2(0., .84) * reach).a);
      float rim = max(0.95 * top, 0.67 * edge) * (1. - s.a);
      float coverage = s.a + rim;
      if (coverage == 0.) discard;
      // Reproject the nearest covered surface from the portrait lens. Both
      // cameras are orthographic and parallel, so depth differs only by scale
      // and origin. Ink outside the mesh sits at the center of the figure.
      float nearest = min(min(texture2D(relief,vUv + d.xx).r, texture2D(relief,vUv + d.xy).r),
                          min(texture2D(relief,vUv + d.yx).r, texture2D(relief,vUv + d.yy).r));
      float reliefZ = nearest < 1. ? depthRange.x - nearest*depthRange.y : 0.;
      gl_FragDepth = gl_FragCoord.z - reliefZ*depthRange.z;
      vec3 bounce = reflectedSpell(surface + vec3(0.,0.,reliefZ));
      // Filtering the transparent target gives premultiplied linear color.
      vec3 color = (s.rgb + moon * rim) / coverage;
      gl_FragColor = vec4(color + bounce * (.09 + color * .36), coverage);
      #include <colorspace_fragment>
    }`,transparent:!0,depthFunc:zc}),ns=new Ne(new ci(oh,oh),Sv);ns.renderOrder=10;ns.frustumCulled=!1;function IE(i,t,e,n,s){ns.position.copy(n.position),ns.position.y+=1.35,Er.quaternion.copy(e.quaternion),Er.position.set(0,0,yv).applyQuaternion(Er.quaternion).add(ns.position),bv.z=1/(e.far-e.near),Sv.uniforms.pixel.value=1/(s*oh),i.setRenderTarget(Mv),i.setClearAlpha(0),i.render(t,Er),i.setClearAlpha(1),i.setRenderTarget(null)}const NE="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='560'%20height='896'%20viewBox='0%200%20280%20448'%3e%3cdefs%3e%3clinearGradient%20id='rim'%20x1='0'%20y1='1'%20x2='0.65'%20y2='0'%3e%3cstop%20stop-color='%237c2940'/%3e%3cstop%20offset='.44'%20stop-color='%23ef8740'/%3e%3cstop%20offset='.6'%20stop-color='%23ffdf8c'/%3e%3cstop%20offset='.74'%20stop-color='%23cb5c35'/%3e%3cstop%20offset='.94'%20stop-color='%23ffdc7b'/%3e%3cstop%20offset='1'%20stop-color='%23ffffcf'/%3e%3c/linearGradient%3e%3clinearGradient%20id='ember'%20x1='0'%20y1='1'%20x2='.8'%20y2='0'%3e%3cstop%20stop-color='%23341438'/%3e%3cstop%20offset='.37'%20stop-color='%23851738'/%3e%3cstop%20offset='.73'%20stop-color='%23ff4b32'/%3e%3cstop%20offset='1'%20stop-color='%23ffbf55'/%3e%3c/linearGradient%3e%3clinearGradient%20id='wine'%20x1='0'%20y1='0'%20x2='0'%20y2='1'%3e%3cstop%20stop-color='%233e122b'/%3e%3cstop%20offset='.5'%20stop-color='%23aa1f3f'/%3e%3cstop%20offset='1'%20stop-color='%23fa5d35'/%3e%3c/linearGradient%3e%3cpath%20id='flare'%20d='M0-20Q2-2%2013%200%202%202%200%2020-2%202-13%200-2-2%200-20'/%3e%3c/defs%3e%3cg%20stroke-linejoin='round'%3e%3cpath%20fill='url(%23rim)'%20stroke='%2330102e'%20stroke-width='6'%20d='M26%20173Q141%20137%20154%2040L171%2079Q225%2058%20258%209Q254%2070%20209%20103L232%20104Q212%20147%20153%20158L165%20172Q110%20192%2041%20196Z'/%3e%3cpath%20fill='url(%23ember)'%20stroke='%235c1930'%20stroke-width='5'%20d='M68%20175Q143%20144%20167%2094Q207%2080%20243%2044Q219%2094%20173%20116L209%20114Q184%20148%20124%20155L137%20167Q111%20175%2068%20175Z'/%3e%3cpath%20d='M100%20160Q170%20125%20238%2049Q179%20128%20158%20132L180%20128Q159%20145%20100%20160'%20fill='%23ffb55c'/%3e%3cpath%20d='M150%2070L177%2099L157%20133L131%20110Z'%20fill='%23621632'%20stroke='url(%23rim)'%20stroke-width='7'/%3e%3cpath%20d='M152%2085L164%20100L156%20117L143%20108Z'%20fill='%23ff5251'/%3e%3cpath%20d='M152%2085L164%20100L148%20102Z'%20fill='%23fff7b2'/%3e%3cpath%20d='M244%2016Q237%2031%20215%2043L210%2032Q228%2029%20244%2016ZM250%2099L270%2069Q268%20100%20240%20122Z'%20fill='%23ffce70'/%3e%3cpath%20d='M197%20146Q213%20149%20229%20132Q210%20159%20184%20159Z'%20fill='%23ff743f'/%3e%3cuse%20href='%23flare'%20x='195'%20y='48'%20fill='%23fff3af'/%3e%3cg%20transform='translate(0%20224)'%3e%3cpath%20d='M26%2061Q153%2077%20261%2017Q241%2074%20165%2094L221%2095Q198%20125%20140%20122Q153%20138%20164%20140Q102%20151%2062%2094Z'%20fill='url(%23wine)'%20stroke='%23310d26'%20stroke-width='6'/%3e%3cpath%20d='M55%2067Q159%2080%20257%2021Q236%2071%20151%2093Q206%2074%20229%2048Q161%2084%2055%2082ZM124%20105L219%2096Q194%20123%20150%20119L184%20107Z'%20fill='url(%23rim)'/%3e%3cpath%20d='M105%2078Q142%20112%20197%2076Q180%20128%20155%20125Q123%20126%20105%2078Z'%20fill='%23571835'%20stroke='%23feb852'%20stroke-width='4'/%3e%3cpath%20d='M120%20102Q134%20142%20165%20148Q183%20135%20187%20103M164%20148V172'%20stroke='%23ffbb60'%20stroke-width='4'%20fill='none'/%3e%3cpath%20d='M164%20159L181%20179L165%20206L148%20179Z'%20fill='%23b21a45'%20stroke='%23ffba58'%20stroke-width='5'/%3e%3cpath%20d='M164%20159L174%20175L157%20183Z'%20fill='%23fff1a5'/%3e%3cuse%20href='%23flare'%20x='229'%20y='82'%20fill='%23ffe99f'/%3e%3cuse%20href='%23flare'%20x='144'%20y='101'%20fill='%23ffe481'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e",Nr=1.34,bo=1.45,Or=1.18,Wn=1.12,Bo=.54,Zi=1.2,wi=.29,wv=wi+.16,Gn=2.4,Dh=1.15,Ho=1.3,Uh=60,ln=[{name:"Briar Matriarch",health:1490,arrival:240,phases:[["charge"],["charge","slam"]],wheelCount:[0,0],wheelSpeed:[0,0],chargeReach:2.8,slamRadius:2.3,sealsName:"",chargeName:"Root charge",wheelName:"",slamName:"Bramble slam"},{name:"Ashen Marshal",health:3400,arrival:540,phases:[["slam","charge"],["wheel","slam","charge"]],wheelCount:[0,14],wheelSpeed:[0,5.6],chargeReach:3.6,slamRadius:2.8,sealsName:"",chargeName:"Marshal's charge",wheelName:"Ember volley",slamName:"Ground slam"},{name:"Veil Warden",health:5350,arrival:840,phases:[["seals"],["seals","wheel"],["wheel","seals","slam"]],wheelCount:[0,12,16],wheelSpeed:[0,5,5.8],chargeReach:0,slamRadius:3,sealsName:"Veil barrage",chargeName:"",wheelName:"Spirit wheel",slamName:"Warden's collapse"},{name:"Hollow King",health:8200,arrival:1140,phases:[["seals","charge"],["wheel","charge","seals"],["charge","wheel","seals","wheel"]],wheelCount:[18,14,18],wheelSpeed:[6.1,5.2,6.1],chargeReach:3.3,slamRadius:0,sealsName:"Royal barrage",chargeName:"Royal charge",wheelName:"Cinder wheel",slamName:""}],da=ln.map(i=>i.arrival);class zm{index=3;phase=1;transition=0;pattern="approach";age=0;casts=0;sequence=0;cooldown=1.6;hitByCharge=!1;seals=Array.from({length:6},()=>({x:0,z:0}));sealTime=0;sealBurst=-1/0;slamBurst=-1/0;slamX=0;slamZ=0;get slamRadius(){return ln[this.index].slamRadius}get name(){return ln[this.index].name}get maxHp(){return ln[this.index].health}embers=Array.from({length:18},()=>({x:0,z:0,vx:0,vz:0,active:!1}));lane={x:0,z:0,dx:0,dz:0};wheelAngle=0;wheelCount=0;start(t){this.index=t,this.phase=1,this.transition=0,this.wheelCount=0,this.sequence=0,this.cooldown=1.6,this.hitByCharge=!1,this.sealTime=0,this.sealBurst=this.slamBurst=-1/0,this.casts=0;for(const e of this.embers)e.active=!1;this.rest()}prepare(t,e,n,s){const r=ln[this.index];if(this.sequence++,this.pattern=s,this.casts++,this.age=0,t.launchX=t.x,t.launchZ=t.z,this.pattern==="seals"){this.sealTime=bo;const o=Math.atan2(n-t.z,e-t.x);for(let a=0;a<this.seals.length;a++){const l=o+a*Math.PI/3;this.seals[a].x=e+(a?Math.cos(l)*3.9:0),this.seals[a].z=n+(a?Math.sin(l)*3.9:0)}}else if(this.pattern==="charge"){this.hitByCharge=!1;const o=this.lane;o.x=t.x,o.z=t.z;const a=Math.atan2(n-t.z,e-t.x);o.dx=e-t.x+Math.cos(a)*r.chargeReach,o.dz=n-t.z+Math.sin(a)*r.chargeReach}else if(this.pattern==="wheel"){const o=Math.atan2(n-t.z,e-t.x),a=r.wheelCount[this.phase-1];this.wheelAngle=o,this.wheelCount=a;const l=r.wheelSpeed[this.phase-1];for(let c=0;c<this.embers.length;c++){const h=this.embers[c];if(c>=a){h.active=!1;continue}const u=o+c*Math.PI*2/a;h.x=t.x,h.z=t.z,h.vx=Math.cos(u)*l,h.vz=Math.sin(u)*l,h.active=c!==2&&c!==a-2}}else this.slamX=t.x,this.slamZ=t.z}rest(){this.pattern="approach";const t=ln[this.index];this.cooldown=this.phase===t.phases.length?1.05:1.55,this.age=0}update(t,e,n,s,r){const o=ln[this.index],a=o.phases.length,l=t.hp/o.health;let c=a;for(let d=1;d<a;d++)if(l>(a-d)/a){c=d;break}if(this.phase!==c){this.phase=c,this.transition=Dh,this.sequence=0,this.sealTime=0;for(const d of this.embers)d.active=!1;this.rest(),this.cooldown=.2}if(this.transition>0)return this.transition=Math.max(0,this.transition-s),null;this.age+=s;const h=e-t.x,u=n-t.z,f=Math.hypot(h,u);if(this.pattern==="approach"){this.cooldown-=s;const d=o.phases[this.phase-1],p=d[this.sequence%d.length],v=p==="slam",m=v?o.slamRadius*.66:3.15;if(f>m){const x=v?9.8:Math.min(11,2.6+Math.max(0,f-3.8)*2.65),y=Math.min(f-m,x*s)/f;t.x+=y*h,t.z+=y*u}const g=v?o.slamRadius*.9:6.1;this.cooldown<=0&&f<=g&&this.prepare(t,e,n,p)}else if(this.pattern==="seals"){if(this.sealTime=Math.max(0,bo-this.age),!this.sealTime){this.sealBurst=r,this.rest();for(const d of this.seals)if((d.x-e)**2+(d.z-n)**2<Nr**2)return o.sealsName}}else if(this.pattern==="charge"){if(this.age<Wn)return null;const d=Math.min(1,(this.age-Wn)/Bo),p=this.lane;return t.x=p.x+d*p.dx,t.z=p.z+d*p.dz,d===1&&this.rest(),!this.hitByCharge&&(t.x-e)**2+(t.z-n)**2<Or**2?(this.hitByCharge=!0,o.chargeName):null}else if(this.pattern==="slam"){if(this.age>=Ho&&(this.rest(),this.slamBurst=r,(this.slamX-e)**2+(this.slamZ-n)**2<o.slamRadius**2))return o.slamName}else if(this.age>=Zi){let d=!1;for(const p of this.embers)p.active&&(p.x+=p.vx*s,p.z+=p.vz*s,(p.x-e)**2+(p.z-n)**2<wv**2&&(p.active=!1,d=!0));if(this.age>=Zi+2.46){for(const p of this.embers)p.active=!1;this.rest()}if(d)return o.wheelName}return f<Or?o.name:null}}const zr=1200,Tv=2.5,ao=1.37,ee=1/60,kh=18,Kn=384,Ec=.29,Ba=40,ys=2.2,lc=90,Ha=30,DE=.32,Bm=1.75,Hm=3,pl=.22,Ga=1.75,UE=6.4,kE=3.4,FE=5.6,an={slice:["Crescent Slice","Replace the third bolt with a wide, piercing slice.",1],volley:["Split Star","Add two angled shots to every bolt cast.",4],pierce:["Ghostlight","Each bolt passes through one more enemy.",5],ricochet:["Star Skip","Bolts jump to a nearby enemy after their last hit.",4],return:["Moonrise","Your slice returns to you, striking enemies again.",1],meteor:["Starfall","Every third cast marks the target’s ground for a delayed star strike.",1],eclipse:["Eclipse","Catch a returning slice to spin twin blades around you.",1],loom:["Star Loom","Bend volleys inward and chain lightning through the pack.",1],nova:["Supernova","Starfall pulls enemies in, then explodes a second time.",1],broadside:["Broadside","Add two angled shots to each twin volley.",4],cinder:["Cinder Rounds","Shots scorch nearby foes. +3 splash damage per rank.",5],keg:["Powder Keg","Firebombs leave burning ground. +3 damage per pulse.",5],hook:["Boarding Hook","Reel in a foe. Each rank hits harder and reels faster.",4],wildfire:["Wildfire","All shots spread fire. Flames burn hotter and longer.",1],maelstrom:["Maelstrom","Drag foes together, then detonate the hook.",1],seedling:["Wild Seeding","Fire two more seeds on the second cast.",4],thornlash:["Thornlash","Seeds pierce one more foe, planting blooms on hit.",5],overgrowth:["Overgrowth","Link blooms with thorns. +3 bloom damage per pulse.",5],tangle:["Tangle Vine","Pull foes into a ring of whips. Add two whips per rank.",4],wildwood:["Wildwood","Double the lifetime of blooms and their thorn links.",1],thicket:["Thicket","Your third cast also detonates every active bloom.",1],afterglow:["Afterglow","Also fire two stars behind you on the third cast per rank.",4],flashpoint:["Flashpoint","Firebombs explode in a wider circle. +9 blast damage per rank.",4],quickbloom:["Quickbloom","Blooms and thorn links pulse faster with every rank.",4],force:["Fervor","Add damage to every attack and spell.",8],magnet:["Lodestone","Pull crystals in from farther away.",4],boots:["Swift Step","Move 10% faster.",6],ward:["Ward","Restore 25 HP and block the next hit.",6]},Gm=Object.keys(an),vi={eclipse:["slice","return"],loom:["volley","pierce"],nova:["meteor","force"],wildfire:["cinder","keg"],maelstrom:["broadside","hook"],wildwood:["seedling","overgrowth"],thicket:["thornlash","tangle"]},lh={luna:["eclipse","loom","nova"],ember:["wildfire","maelstrom"],fern:["wildwood","thicket"]},OE={luna:["slice","volley","pierce","ricochet","return","meteor"],ember:["broadside","cinder","keg","hook"],fern:["seedling","thornlash","overgrowth","tangle"]},Vu=["force","magnet","boots","ward"],zE={luna:"afterglow",ember:"flashpoint",fern:"quickbloom"},Vm=18,Wm={luna:"slice",ember:"hook",fern:"tangle"},$m={luna:"return",ember:"keg",fern:"thornlash"},Qd=12,Qf=2.55,Ev=.97,Jd=1.32,Ac=1.28,Jf=4.45,Ar=1.18,jf=.46,pa=.21,Av=28,BE=Array.from({length:Av-1},(i,t)=>3+4*t+Math.floor(.7*t*t)),jd=96,tp=3,ep=7,np=8,ip=9,HE=[ep,np,ip,tp];function Xi(i){return i===tp||i===ep||i===np||i===ip}const ch=1.2,Va=1.45,Wa=.22,uo=.72,Rv=2.25,Lt=4,kt=5,Xt=6,hh=.83,uh=.72,Fh=1.45,Cv=.68,Lv=.34,fh=.57,td=1.1,cc=8.8,hc=12,xs=[.39,.34,.61,1.05,.55,.42,.52,.95,1.15,.9],GE=Math.max(...xs),Pv=.13,Iv=1.12,Nv=2,VE=Iv*Nv-xs[1]-Pv,Dv=Array.from({length:17},(i,t)=>t-8).filter(i=>Math.abs(i)>=Nv).map(i=>i*Iv),WE=[18,12,60,ln[3].health,104,58,156,ln[0].health,ln[1].health,ln[2].health],$E=[1.26,2.68,.91,0,2.04,1.58,1.2,0,0,0],XE=["Wisp","Bat","Pumpkin knight","Hollow King","Briar ram","Thorn archer","Bell cantor",ln[0].name,ln[1].name,ln[2].name],qE=[[32,Lt],[49,Lt],[65,kt],[77,kt,Lt],[96,Xt],[107,kt,kt],[123,Lt,Xt],[133,Lt,Lt],[151,kt,Xt],[160,Lt,kt],[171,Lt,Lt],[185,kt,kt,Xt],[195,Lt,kt,Lt],[203,Xt,Lt],[215,Lt,kt,Xt],[222,Lt,Lt],[309,Lt,Lt],[320,kt],[334,Lt,Xt],[352,Lt,Lt],[366,kt,kt],[376,Lt],[393,Lt,kt,Lt],[416,Xt],[422,kt,Lt],[438,Lt,Lt],[449,kt,kt],[464,Lt,kt],[478,Lt,Xt],[487,Lt,Lt,kt],[503,Xt,Lt,kt],[517,Lt,Lt],[524,kt,kt],[606,Xt,kt],[622,Xt,Xt],[634,kt,kt],[649,Lt,Xt],[663,Xt,kt,Xt],[674,kt],[688,Xt,Xt],[696,Lt,kt],[718,Xt,kt],[729,kt,kt,Xt],[743,Lt,Lt],[758,Xt,Xt],[770,kt,Xt],[783,kt,Lt,kt],[794,Xt,Xt],[808,kt,kt],[821,kt,Xt,Xt],[905,Lt,kt,Xt],[916,kt,kt],[927,Lt,Lt],[939,kt,Xt,kt],[952,Lt,Xt],[967,Xt,Xt,Lt],[978,kt,Lt,Lt],[988,kt,kt],[1009,Lt,kt,Xt],[1021,Lt,Lt],[1034,Xt,Xt,kt],[1042,Lt,kt],[1055,kt,kt,Xt],[1066,Xt,Lt,Lt],[1077,kt,Xt],[1090,Lt,Lt,Xt],[1103,kt,Lt],[1113,Xt,kt,kt],[1123,Lt,kt,Xt]],Wu=[24,54,84,114,147,178,208,225,315,342,358,383,402,431,455,471,495,513,613,629,644,653,681,702,713,735,751,764,789,814,910,922,944,958,973,995,1014,1028,1048,1060,1071,1084,1096,1118],$u=[12,15,25],Uv=1.6,ms=Math.ceil(2*kh/Uv)+1,uc=kh+14;function Bi(i,t){return Math.max(0,Math.min(ms-1,Math.floor((i-t+kh)/Uv)))}class ZE{x=0;z=0;kind=0;hp=0;hit=0;dying=0;pushX=0;pushZ=0;next=-1;warning=0;markX=0;markZ=0;launchX=0;launchZ=0;burst=-1/0;cooldown=0;flight=0;intent=0;dash=0;released=-1/0;silenced=-1/0;originX=0;originZ=0;aimX=0;aimZ=0}class YE{trailX=new Float32Array(12);trailZ=new Float32Array(12);samples=0;retired=-1/0;heading=0;launchX=0;launchY=0;launchZ=0;anchored=!1;struck=new Uint8Array(Kn);pierces=0;skips=0;returning=!1;guided=!1;woven=!1;flare=!1;seed=!1;conduct=!1;aimX=0;aimZ=0;x=0;z=0;angle=0;age=0;kind="bolt";id=0}class KE{kind="bolt";count=1;angle=0;x=0;z=0;amount=0;age=1;killed=!1}function Xu(i,t,e){let n=i[0];for(const s of i){if(s.ticks===0&&(s.x-t)**2+(s.z-e)**2<.25)return;s.ticks>n.ticks&&(n=s)}n.x=t,n.z=e,n.ticks=0}class QE{witch="luna";flare={x:0,z:0,age:1/0,radius:Bm};blooms=Array.from({length:3},()=>({x:0,z:0,ticks:1/0}));kegs=Array.from({length:3},()=>({x:0,z:0,ticks:1/0}));hookCooldown=0;hook={toX:0,toZ:0,age:1/0};crystals=[];choices=[];ranks={slice:0,volley:0,pierce:0,ricochet:0,return:0,meteor:0,eclipse:0,loom:0,nova:0,broadside:0,cinder:0,keg:0,hook:0,wildfire:0,maelstrom:0,seedling:0,thornlash:0,overgrowth:0,tangle:0,wildwood:0,thicket:0,afterglow:0,flashpoint:0,quickbloom:0,force:0,magnet:0,boots:0,ward:0};evolution;evolvedAt=-1/0;focus;seenThisCycle=new Set;orbit={age:1/0,angle:0,x:0,z:0};cut=new Uint8Array(Kn);links=Array.from({length:5},()=>({x:0,z:0,toX:0,toZ:0,age:1/0}));linked=new Uint8Array(Kn);crown=new zm;nextChoice=0;boss;rush;chapter=1;slain=0;get bossArrival(){return da[this.chapter-1]}get bossMaxHp(){return ln[this.chapter-1].health}get currentBossName(){return ln[this.chapter-1].name}surge=0;flightDirection=0;flightGap=0;flightOrigin=0;flightWarning=0;nextSurge=0;nextCourt=0;nextIntent=0;thorns=Array.from({length:8},()=>({x:0,z:0,vx:0,vz:0,life:0}));signal=0;signalKind=0;introduction=0;introducedAt=-1/0;sweepTime=0;star={x:0,z:0,age:1/0,nova:!1};grace=0;triumph=0;lastWound="";lastCast;collected=0;hits=0;shields=0;level=1;xp=0;get required(){return BE[this.level-1]??0}foes=Array.from({length:Kn},()=>new ZE);shots=Array.from({length:Math.max(2*(2+2*an.broadside[2]),2*(1+2*an.volley[2])+2*an.afterglow[2])},()=>new YE);impacts=Array.from({length:96},()=>new KE);heads=new Int16Array(ms*ms);impactIndex=0;serial=0;spawnCredit=0;target;seed=0;tick=0;hp=100;x=0;z=0;kills=0;hurt=0;angle=0;moving=!1;casting=!1;get time(){return this.tick*ee}get releaseIn(){return $u[this.attack]-this.tick%Ba}get attack(){return Math.floor(this.tick/Ba)%3}get atDawn(){return this.rush!==void 0&&this.tick>=zr*60}get ended(){return this.atDawn?this.triumph>=Tv:this.hp===0||this.tick>=zr*60}clearGroundSpells(){this.flare.age=this.hook.age=1/0;for(const t of this.blooms)t.ticks=1/0;for(const t of this.kegs)t.ticks=1/0}reset(t,e="luna"){this.witch=e,this.clearGroundSpells(),this.hookCooldown=0,this.seed=t,this.star.nova=!1,this.focus=this.evolution=void 0,this.seenThisCycle.clear(),this.evolvedAt=-1/0,this.orbit.age=1/0;for(const n of this.links)n.age=1/0;this.boss=void 0,this.rush=void 0,this.chapter=1,this.slain=0,this.star.age=1/0,this.grace=0,this.nextChoice=0,this.triumph=0,this.crown=new zm,this.lastWound="",this.flightWarning=0,this.nextCourt=this.nextIntent=this.signal=this.signalKind=this.introduction=0,this.introducedAt=-1/0;for(const n of this.thorns)n.life=0;this.surge=this.nextSurge=this.sweepTime=0,this.lastCast=void 0,this.collected=this.hits=0,this.level=1,this.xp=this.shields=this.crystals.length=this.choices.length=0;for(const n of Gm)this.ranks[n]=0;this.tick=this.x=this.z=this.kills=this.hurt=this.spawnCredit=0,this.hp=100,this.angle=0,this.moving=this.casting=!1,this.target=void 0;for(const n of this.foes)n.hp=n.dying=n.warning=n.intent=n.dash=0,n.burst=n.released=n.silenced=-1/0;for(const n of this.shots)n.id=n.samples=0,n.flare=n.seed=!1,n.retired=-1/0;for(const n of this.impacts)n.age=1;for(let n=0;n<8;n++)this.spawn(5.4+this.random()*3.5,(n+.3)*Math.PI/4)}random(){return this.seed=Math.imul(1664525,this.seed)+1013904223>>>0,this.seed/4294967296}levelUp(){if(this.tick<this.nextChoice||!this.required||this.xp<this.required||this.ended)return;this.xp-=this.required,this.level++,this.required||(this.crystals.length=this.xp=0);const t=OE[this.witch],e=zE[this.witch],n=Gm.filter(r=>(Vu.includes(r)||t.includes(r)||this.level>=Vm&&r===e)&&this.ranks[r]<an[r][2]&&(r!=="return"||this.ranks.slice>0)&&(r!=="magnet"||this.level<Av&&this.time<da[3]-10));if(this.level===2&&n.includes(Wm[this.witch])&&this.choices.push(...n.splice(n.indexOf(Wm[this.witch]),1)),this.level===4&&n.includes($m[this.witch])&&this.choices.push(...n.splice(n.indexOf($m[this.witch]),1)),!this.evolution){if(this.level>=Qd)for(const r of lh[this.witch])vi[r].every(o=>this.ranks[o]===an[o][2])&&this.choices.push(r);this.focus&&this.choices.length<3&&n.includes(this.focus)&&this.choices.push(...n.splice(n.indexOf(this.focus),1))}this.level===Vm&&this.choices.length<3&&this.choices.push(...n.splice(n.indexOf(e),1));let s=this.seenThisCycle.size?n.filter(r=>!this.seenThisCycle.has(r)):n;for(;n.length&&this.choices.length<3;){s.length||(this.seenThisCycle.clear(),s=n);let r=s;if(this.choices.length===2&&this.choices.every(a=>Vu.includes(a))){const a=n.filter(l=>!Vu.includes(l));a.length&&(r=a)}const o=r[Math.floor(this.random()*r.length)];if(n.splice(n.indexOf(o),1),s!==n){const a=s.indexOf(o);a!==-1&&s.splice(a,1)}this.evolution&&this.seenThisCycle.add(o),this.choices.push(o)}}choose(t){if(this.choices.includes(t)){if(this.ranks[t]++,this.focus=void 0,t in vi)this.evolution=t,this.evolvedAt=this.time;else if(!this.evolution)for(const e of lh[this.witch]){const n=vi[e];n.includes(t)&&(this.focus=n.find(s=>this.ranks[s]<an[s][2]))}this.grace=.45,t==="ward"&&(this.hp=Math.min(100,this.hp+25),this.shields++),this.choices.length=0,this.nextChoice=this.tick+9/ee}}collect(){const t=this.sweepTime>0?1/0:4+this.ranks.magnet*2;this.sweepTime=Math.max(0,this.sweepTime-ee);for(let e=this.crystals.length-1;e>=0;e--){const n=this.crystals[e],s=this.x-n.x,r=this.z-n.z,o=s*s+r*r;if(!(o>t*t))if(o<.25){this.xp+=n.value,this.collected++;const a=this.crystals.pop();e<this.crystals.length&&(this.crystals[e]=a)}else{const a=Math.min(1,this.sweepTime>0?Math.max(ee*2,ee*32/Math.sqrt(o)):ee*15/Math.sqrt(o));n.x+=s*a,n.z+=r*a}}this.levelUp()}hurtPlayer(t,e){this.grace>0||(this.shields?this.shields--:(this.hp=Math.max(0,this.hp-t),this.lastWound=e),this.hurt=.85)}spawn(t,e,n){const s=n!==void 0&&Xi(n),r=s?Kn-1:this.foes.findIndex(JE);if(r===Kn-1&&!s||r<0)return;const o=this.foes[r],a=this.random();o.kind=n??(this.time>38&&a<.14?2:this.time>14&&a>.76?1:0),s&&(this.boss=o),o.x=this.x+t*Math.sin(e),o.z=this.z+t*Math.cos(e),o.hp=WE[o.kind],o.warning=0,o.burst=o.released=o.silenced=-1/0,o.intent=o.dash=0,o.cooldown=o.kind>=Lt&&o.kind<=Xt?.28:2,o.hit=o.pushX=o.pushZ=0;for(const l of this.shots)l.id&&(l.struck[r]=0);return o.flight=0,this.cut[r]=0,o}damage(t,e,n,s,r){if(Xi(t.kind)&&this.crown.transition>0)return;if(this.hits++,t.hp=Math.max(0,t.hp-e),t.hit=1,s&&(t.pushX=s*Math.sin(n),t.pushZ=s*Math.cos(n)),Xi(t.kind)&&t.hp){const a=this.impacts[(this.impactIndex+this.impacts.length-1)%this.impacts.length];if(a.age<=.075&&a.kind===r){a.amount+=e;return}}const o=this.impacts[(this.impactIndex+this.impacts.length-1)%this.impacts.length];if(r==="meteor"&&o.kind===r&&o.age===0)o.count++,o.killed||=!t.hp;else{const a=this.impacts[this.impactIndex++%this.impacts.length];a.age=0,a.count=1,a.x=r==="meteor"?this.star.x:t.x,a.z=r==="meteor"?this.star.z:t.z,a.amount=e,a.angle=n,a.kind=r,a.killed=!t.hp}if(!t.hp){if(t.dying=Ec,t.kind===Xt&&t.intent>0&&(t.silenced=this.time),this.kills++,Xi(t.kind)){const a=this.chapter===4;this.slain|=1<<this.chapter-1,this.chapter=Math.min(4,this.chapter+1),this.crown.sealTime=0,this.crown.pattern="approach",this.boss=void 0,a?(this.rush={x:t.x,z:t.z,start:this.time,score:this.kills},this.hurt=0):(this.hp=Math.min(100,this.hp+15),this.required&&this.drop(t.x,t.z,20));return}this.required&&!this.rush&&this.drop(t.x,t.z,t.kind===Xt?5:t.kind===2||t.kind>=Lt?3:1)}}drop(t,e,n){let s=this.crystals.length>=jd?1/0:1.5625,r;for(const o of this.crystals){const a=(o.x-t)**2+(o.z-e)**2;a<s&&(r=o,s=a)}if(!r){this.crystals.push({x:t,z:e,value:n});return}r.value+=n,r.x+=(t-r.x)*n/r.value,r.z+=(e-r.z)*n/r.value}fire(t,e,n=0){const s=this.shots.find(jE);s&&(s.id=++this.serial,s.struck.fill(0),s.skips=this.ranks.ricochet,s.returning=!1,s.woven=t==="bolt"&&this.evolution==="loom",s.flare=this.witch==="ember"&&n===0&&this.attack===2,s.seed=this.witch==="fern"&&this.attack===1,s.pierces=this.ranks.pierce+(s.seed?this.ranks.thornlash:0),s.guided=s.woven&&n<2&&!!this.target,s.conduct=s.woven&&n===0,s.guided&&this.target&&(s.aimX=this.target.x,s.aimZ=this.target.z),this.lastCast=t,s.age=0,s.kind=t,s.x=this.x,s.z=this.z,s.angle=e,s.samples=0,s.heading=e,s.anchored=!1)}redirect(t){let e=30.25,n;for(let s=0;s<Kn;s++){const r=this.foes[s];if(!r.hp||t.struck[s])continue;const o=(r.x-t.x)**2+(r.z-t.z)**2;o<e&&(e=o,n=r)}return n?(t.skips--,t.angle=Math.atan2(n.x-t.x,n.z-t.z),!0):!1}lightning(t){this.linked.fill(0);let e=t;for(const n of this.links){let s=23.04,r=-1;for(let a=0;a<Kn;a++){const l=this.foes[a];if(!l.hp||l===t||this.linked[a])continue;const c=(l.x-e.x)**2+(l.z-e.z)**2;c<s&&(r=a,s=c)}if(r<0)return;const o=this.foes[r];this.linked[r]=1,n.age=0,n.x=e.x,n.z=e.z,n.toX=o.x,n.toZ=o.z,this.damage(o,18+4*this.ranks.force,Math.atan2(o.x-e.x,o.z-e.z),3,"arc"),e=o}}spinBlades(){const t=this.orbit;if(t.age>=Ac)return;const e=Ac/2;t.age<e&&t.age+ee>=e&&this.cut.fill(0),t.age+=ee,t.angle+=ee*2*Math.PI/Ac,t.x=Qf*Math.sin(t.angle),t.z=Qf*Math.cos(t.angle);for(let n=0;n<Kn;n++){const s=this.foes[n];if(!s.hp||this.cut[n])continue;const r=s.x-this.x,o=s.z-this.z;if(r*r+o*o>25)continue;const a=(Ev+xs[s.kind])**2;(r-t.x)**2+(o-t.z)**2>a&&(r+t.x)**2+(o+t.z)**2>a||(this.cut[n]=1,this.damage(s,28+4*this.ranks.force,Math.atan2(r,o),5,"slice"))}}get bloomDuration(){return this.evolution==="wildwood"?lc*2:lc}get bloomInterval(){return Ha-4*this.ranks.quickbloom}brambles(){const t=this.bloomDuration,e=this.bloomInterval,n=this.ranks.overgrowth;for(const s of this.blooms)if(s.ticks!==1/0){if(++s.ticks>=t){s.ticks=1/0;continue}if(s.ticks%e===e/2)for(const r of this.foes){if(!r.hp)continue;const o=r.x-s.x,a=r.z-s.z;o*o+a*a<=ys*ys&&this.damage(r,7+3*n+this.ranks.force,Math.atan2(o,a),0,"bloom")}}if(!(!n||this.tick%e!==0))for(let s=0;s<this.blooms.length;s++){const r=this.blooms[s];if(!(r.ticks>=t))for(let o=s+1;o<this.blooms.length;o++){const a=this.blooms[o];if(a.ticks>=t)continue;const l=a.x-r.x,c=a.z-r.z,h=l*l+c*c;if(!(h<.01))for(const u of this.foes){if(!u.hp)continue;const f=Math.max(0,Math.min(1,((u.x-r.x)*l+(u.z-r.z)*c)/h)),d=r.x+l*f,p=r.z+c*f,v=u.x-d,m=u.z-p;v*v+m*m<=.65*.65&&this.damage(u,6+this.ranks.force,Math.atan2(v,m),2,"bloom")}}}}get kegDuration(){return this.evolution==="wildfire"?lc*1.6:lc}hearth(){if(!this.ranks.keg)return;const t=this.evolution==="wildfire";for(const e of this.kegs)if(e.ticks!==1/0){if(++e.ticks>=this.kegDuration){e.ticks=1/0;continue}if(e.ticks%Ha===Ha/2)for(const n of this.foes){if(!n.hp)continue;const s=n.x-e.x,r=n.z-e.z;s*s+r*r<=Ga*Ga&&this.damage(n,(t?8:4)+3*this.ranks.keg+this.ranks.force,Math.atan2(s,r),0,"keg")}}}grapple(){const t=this.ranks.hook;if(!t||(this.hook.age<pl&&(this.hook.age+=ee,this.hook.age>=pl&&this.evolution==="maelstrom"&&this.blast(this.hook.toX,this.hook.toZ,Hm,20+6*this.ranks.force)),this.hookCooldown-=ee,this.hookCooldown>0))return;let e=UE**2,n;for(const r of this.foes){if(!r.hp)continue;const o=(r.x-this.x)**2+(r.z-this.z)**2;o<e&&(e=o,n=r)}if(!n)return;this.hookCooldown=kE-(t-1)*.5,this.hook.toX=n.x,this.hook.toZ=n.z,this.hook.age=0;const s=this.evolution==="maelstrom";for(const r of this.foes){if(!r.hp)continue;const o=r.x-n.x,a=r.z-n.z;if(r!==n&&(!s||o*o+a*a>Hm**2))continue;const l=s?Math.atan2(-o,-a):Math.atan2(this.x-r.x,this.z-r.z);this.damage(r,10+6*t+5*this.ranks.force,l,s&&n===r?0:9,"bolt")}}blast(t,e,n,s,r){this.flare.x=t,this.flare.z=e,this.flare.radius=n,this.flare.age=0;for(const o of this.foes){if(!o.hp||o===r)continue;const a=o.x-t,l=o.z-e;a*a+l*l<=n*n&&this.damage(o,s,Math.atan2(a,l),4,"bolt")}}advance(t){const e=t.kind==="slice";t.age+=ee;const n=t.samples++%t.trailX.length;t.trailX[n]=t.x,t.trailZ[n]=t.z;const s=e?Jd:.2;if(e&&this.ranks.return&&t.age>=.51){t.returning||(t.returning=!0,t.struck.fill(0));const h=this.x-t.x,u=this.z-t.z;if(h*h+u*u<.16){this.evolution==="eclipse"&&(this.orbit.age=0,this.orbit.angle=t.angle,this.cut.fill(0)),t.id=0;return}t.angle=Math.atan2(h,u)}if(t.guided&&t.age>.09&&t.age<.38){const h=t.aimX-t.x,u=t.aimZ-t.z,f=Math.atan2(h,u)-t.angle;Math.cos(f)>0?t.angle+=Math.max(-.087,Math.min(.087,Math.atan2(Math.sin(f),Math.cos(f)))):t.guided=!1}const r=t.angle-t.heading;t.heading+=Math.atan2(Math.sin(r),Math.cos(r))*(e?.36:1);const o=ee*(e&&!t.returning?13:20);t.x+=Math.sin(t.angle)*o,t.z+=Math.cos(t.angle)*o;const a=s+GE,l=Bi(t.x+a,this.x),c=Bi(t.z+a,this.z);for(let h=Bi(t.z-a,this.z);h<=c;h++)for(let u=Bi(t.x-a,this.x);u<=l;u++){let f=this.heads[h*ms+u];for(;f!==-1;){const d=f,p=this.foes[d];if(f=p.next,!p.hp||t.struck[d])continue;const v=p.x-t.x,m=p.z-t.z,g=s+xs[p.kind];if(v*v+m*m>g*g)continue;t.struck[d]=1,t.guided=!1,t.conduct&&(t.conduct=!1,this.lightning(p));let x=(e?24:this.witch==="luna"?18:15)+8*this.ranks.force;if(t.seed&&Xu(this.blooms,p.x,p.z),t.flare){t.flare=!1,x+=12;const y=this.ranks.flashpoint;this.blast(p.x,p.z,Bm+.45*y,18+2*this.ranks.force+9*y,p),this.ranks.keg&&Xu(this.kegs,p.x,p.z)}if(this.damage(p,x,t.angle,6,t.kind),this.witch==="ember"&&this.ranks.cinder&&t.kind==="bolt"){const y=1.2100000000000002;for(const M of this.foes){if(M===p||!M.hp)continue;const b=M.x-p.x,w=M.z-p.z;b*b+w*w>y||this.damage(M,3+3*this.ranks.cinder+2*this.ranks.force,Math.atan2(b,w),2,"bolt")}this.evolution==="wildfire"&&Xu(this.kegs,p.x,p.z)}if(!e){if(t.pierces>0){t.pierces--;continue}if(t.skips&&t.age<.94&&this.redirect(t))return;t.id=0;return}}}t.age>=(t.returning?1.52:.96)&&(t.id=0)}starfall(){const t=this.star,e=t.nova;if(t.age>(e?Ar:uo)+.5)return;const n=t.age;t.age+=ee;const s=e&&t.age<uo,r=e&&n<Ar&&t.age>=Ar;if(!(!s&&!r&&!(n<uo&&t.age>=uo)))for(const o of this.foes){if(!o.hp)continue;const a=o.x-t.x,l=o.z-t.z,c=a*a+l*l;s?!Xi(o.kind)&&!o.flight&&c<Jf**2&&(o.pushX=-a*1.9,o.pushZ=-l*1.9):c<=((r?Jf:Rv)+xs[o.kind])**2&&this.damage(o,(r?26:42)+8*this.ranks.force,Math.atan2(a,l),10,"meteor")}}launchBats(){const t=this.flightDirection;for(const e of Dv){const n=this.flightGap+e;if(Math.abs(n-this.z)>kh)continue;const s=this.spawn(0,0,1);if(!s)break;s.x=this.flightOrigin,s.z=n,s.flight=t}}court(t,e){const n=qE[this.nextCourt];if(!n||this.tick!==n[0]*60)return;this.nextCourt++;const s=Math.atan2(t,e)+(this.random()>.5?1:-1)*1.14;for(let r=1;r<n.length;r++){const o=n[r];let a=0;for(const h of this.foes)h.hp&&h.kind===o&&a++;if(a>=2)continue;const l=o>this.introduction,c=this.spawn(l?4.1:5.25,s+(r-1)*2.4,o);c&&l&&(c.cooldown=.1,this.introduction=o,this.introducedAt=this.time)}}arrows(){for(const t of this.thorns)t.life<=0||(t.x+=t.vx*ee,t.z+=t.vz*ee,t.life-=ee,Math.abs(t.x-this.x)>uc||Math.abs(t.z-this.z)>uc?t.life=0:(this.x-t.x)**2+(this.z-t.z)**2<Lv**2&&(t.life=0,this.hurt||this.hurtPlayer(9,"Thorn arrow")))}releaseIntent(t){if(t.released=this.time,t.kind===Lt)t.dash=fh,t.cooldown=3.8;else if(t.kind===kt){for(const e of this.thorns)if(!(e.life>0)){e.x=t.x,e.z=t.z,e.vx=(t.aimX-t.x)*cc/hc,e.vz=(t.aimZ-t.z)*cc/hc,e.life=hc/cc;break}t.cooldown=3.15}else{for(let e=0;e<3;e++){const n=e*2*Math.PI/3,s=t.x+Math.sin(n)*td,r=t.z+Math.cos(n)*td;if((s-this.x)**2+(r-this.z)**2<2.25)continue;const o=this.spawn(0,0,0);if(!o)break;o.x=s,o.z=r}t.cooldown=5.2}}prepare(t,e,n,s){if(t.cooldown-=ee,t.intent>0){t.intent=Math.max(0,t.intent-ee),t.intent||this.releaseIntent(t);return}if(t.cooldown>0||this.time<this.nextIntent||this.flightWarning||this.time>=this.bossArrival-4||e<1.3||e>(t.kind===Xt?6:5.65))return;const r=this.time<90||t.kind===Xt?0:t.kind===Lt?hh+.36:uh+e/cc,o=this.x+n*r-t.x,a=this.z+s*r-t.z,l=Math.sqrt(o*o+a*a);if(l<.6)return;const c=o/l,h=a/l,u=t.kind===Lt?Math.min(8.5,l+2.8):hc;t.originX=t.x,t.originZ=t.z,t.aimX=t.x+c*u,t.aimZ=t.z+h*u,t.intent=t.kind===Lt?hh:t.kind===kt?uh:Fh,this.nextIntent=this.time+.58,this.signalKind=t.kind,this.signal++}waves(t,e){if(this.rush){const h=this.time-this.rush.start;if(h>.6&&this.tick%12===0){const u=h*.88;for(let f=0;f<3;f++){const d=u+f*(Math.PI*2/3);this.spawn(7.8,d,0),this.tick%24===0&&this.spawn(10,-d,1)}}return}const n=this.chapter-1,s=da[n];if(!this.boss&&this.tick===s*60){this.clearGroundSpells();for(const h of this.foes)h.hp&&(h.hp=h.warning=h.intent=h.dash=0,h.dying=Ec);for(const h of this.thorns)h.life=0;this.crystals.length=0;for(const h of this.impacts)h.age=1;this.hp=Math.min(100,this.hp+20),this.spawn(6.6,Math.PI,HE[n]),this.crown.start(n)}if(this.boss){this.boss.hp&&n<3&&this.time>=s+Uh&&(this.boss.hp=this.boss.warning=this.boss.intent=this.boss.dash=0,this.boss.dying=Ec,this.crown.pattern="approach",this.boss=void 0,this.chapter=Math.min(4,this.chapter+1));return}this.arrows(),this.court(t,e);const r=s-10;if(this.tick===r*60&&(this.sweepTime=s-r),this.time>=r)return;if(this.surge=Math.max(0,this.surge-ee),this.flightWarning>0&&--this.flightWarning===0&&this.launchBats(),this.tick===Wu[this.nextSurge]*60)if(this.nextSurge++,this.nextSurge%2)this.flightWarning=60,this.flightDirection=t>0?-1:t<0||this.random()<.5?1:-1,this.flightGap=this.z+(this.random()>.5?2:-2),this.flightOrigin=this.x-this.flightDirection*8;else{this.surge=1.7;const h=10+4*(this.nextSurge/2-1),u=this.random()*Math.PI*2;for(let f=0;f<h;f++){const d=n===1&&f%8===0,p=n>=2&&f%(n===2?5:4)===0;this.spawn(d?8.2:p?10:9,u+f*Math.PI*2/h,d?2:p?1:0)}}const o=this.nextSurge?this.time-Wu[this.nextSurge-1]:1/0;this.nextSurge&&this.tick===(Wu[this.nextSurge-1]+5)*60&&(this.sweepTime=2.5);const a=s-this.time,l=o>=5&&o<10||a>95&&a<=103,c=1.2+6.4*this.time/da[3];for(this.spawnCredit+=ee*c*(l?.22:1);this.spawnCredit>=1;)this.spawnCredit--,this.spawn(8+this.random()*6,this.random()*Math.PI*2)}steer(t,e,n,s,r){const o=this.x-t.x,a=this.z-t.z,l=Math.sqrt(o*o+a*a)||.001;if(Xi(t.kind)){const x=this.crown.update(t,this.x,this.z,ee,this.time);x&&!this.hurt&&this.hurtPlayer(12,x);const y=Bi(t.z,this.z)*ms+Bi(t.x,this.x);return t.next=this.heads[y],this.heads[y]=e,l}if(l>uc)return t.hp=0,1/0;if(this.rush&&l<ao+xs[t.kind])return this.damage(t,t.hp,Math.atan2(-o,-a),6,"arc"),1/0;t.kind>=Lt&&this.prepare(t,l,s,r);const c=t.warning>ch-Wa,h=t.kind===kt?4.25:t.kind===Xt?3.8:0;let u=c||l<h?0:$E[t.kind]*n/l;if(this.witch==="fern"&&u){for(const x of this.blooms)if(x.ticks<this.bloomDuration&&(t.x-x.x)**2+(t.z-x.z)**2<=ys**2){u*=DE;break}}let f=o*u+t.pushX,d=a*u+t.pushZ;const p=Bi(t.x,this.x),v=Bi(t.z,this.z);for(let x=Math.max(0,v-1);x<=Math.min(ms-1,v+1);x++)for(let y=Math.max(0,p-1);y<=Math.min(ms-1,p+1);y++){let M=this.heads[x*ms+y];for(;M!==-1;){const b=this.foes[M];M=b.next;const w=t.x-b.x,_=t.z-b.z,S=xs[t.kind]+xs[b.kind]+.18,L=w*w+_*_;if(L>=S*S)continue;const A=14*(S/Math.sqrt(L+1e-4)-1);f+=w*A,d+=_*A,b.pushX-=w*A*.13,b.pushZ-=_*A*.13}}const m=t.dash>0;if(m){t.dash=Math.max(0,t.dash-ee);const x=1-t.dash/fh;t.x=t.originX+(t.aimX-t.originX)*x,t.z=t.originZ+(t.aimZ-t.originZ)*x,!this.hurt&&(this.x-t.x)**2+(this.z-t.z)**2<Cv**2&&this.hurtPlayer(13,"Briar charge")}else if(t.intent)t.pushX=t.pushZ=0;else if(t.flight){if(t.x+=t.flight*ee*6.4,Math.abs(t.x-this.x)>uc)return t.hp=0,1/0}else t.x+=f*ee,t.z+=d*ee;const g=Bi(t.z,this.z)*ms+Bi(t.x,this.x);if(t.next=this.heads[g],this.heads[g]=e,c&&(t.launchX=t.x,t.launchZ=t.z),t.kind===2){if(t.cooldown-=ee,t.warning>0)t.warning=Math.max(0,t.warning-ee),t.warning||(t.burst=this.time),!t.warning&&!this.hurt&&(this.x-t.markX)**2+(this.z-t.markZ)**2<Va**2&&this.hurtPlayer(12,"Pumpkin bomb");else if(l<7&&t.cooldown<=0){const x=this.time>90&&e%3===1?1.05:0;t.markX=this.x+s*x,t.markZ=this.z+r*x,t.launchX=t.x,t.launchZ=t.z,t.warning=ch,t.cooldown=6}}return!m&&!this.hurt&&l<Pv+xs[t.kind]&&(this.hurtPlayer(t.kind===2?7:4,t.flight?"Bat flight":XE[t.kind]),t.pushX=-o/l*14,t.pushZ=-a/l*14),l}update(t,e){if(this.ended||this.choices.length)return;if(this.atDawn){this.triumph+=ee,this.lastCast=void 0;for(const h of this.impacts)h.age<1&&(h.age+=ee);return}this.moving=t*t+e*e>.001;const n=FE*(1+.1*this.ranks.boots),s=t*n,r=e*n;this.x+=s*ee,this.z+=r*ee,this.hurt=Math.max(0,this.hurt-ee),this.grace=Math.max(0,this.grace-ee),this.lastCast=void 0,this.waves(s,r),this.flare.age<1&&(this.flare.age+=ee);for(const h of this.links)h.age<jf&&(h.age+=ee);const o=this.time/da[3];for(const h of this.impacts)h.age<1&&(h.age+=ee);this.heads.fill(-1);let a=12,l;for(let h=0;h<Kn;h++){const u=this.foes[h];if(!u.hp&&!u.dying)continue;if(u.hit=Math.max(0,u.hit-ee*6),u.pushX*=.87,u.pushZ*=.87,u.dying){u.dying=Math.max(0,u.dying-ee),u.x+=u.pushX*ee,u.z+=u.pushZ*ee;continue}const f=this.steer(u,h,1+o*.62,s,r),d=u.kind===Xt&&u.intent>0&&f<4?f*.37:f;d<a&&(a=d,l=u)}const c=this.tick%Ba;if(c||(this.target=l,this.casting=!!l),this.casting&&c<=$u[this.attack]){if(this.target?.hp||(this.target=l),this.target&&(this.angle=Math.atan2(this.target.x-this.x,this.target.z-this.z)),c===$u[this.attack]){if(this.attack===2&&this.witch==="luna"&&this.ranks.meteor&&this.target&&(this.star.x=this.target.x,this.star.z=this.target.z,this.star.age=0,this.star.nova=this.evolution==="nova"),this.attack===2)for(let h=0;h<this.ranks.afterglow;h++){const u=(h+.5)*pa*1.5;this.fire("bolt",this.angle+Math.PI+u,h+2),this.fire("bolt",this.angle+Math.PI-u,h+2)}if(this.attack===2&&this.witch==="fern")if(this.ranks.tangle){for(const u of this.foes){if(!u.hp)continue;const f=u.x-this.x,d=u.z-this.z,p=f*f+d*d;p>16||p<.04||(u.pushX-=f*2.6,u.pushZ-=d*2.6)}const h=2+2*this.ranks.tangle;for(let u=0;u<h;u++)this.fire("slice",this.angle+u*Math.PI*2/h);if(this.evolution==="thicket"){for(const u of this.blooms)if(!(u.ticks>=this.bloomDuration))for(const f of this.foes){if(!f.hp)continue;const d=f.x-u.x,p=f.z-u.z;d*d+p*p<=ys*ys&&this.damage(f,22+3*this.ranks.force,Math.atan2(d,p),4,"bloom")}}}else this.fire("slice",this.angle);else if(this.attack===2&&this.witch==="luna"&&this.ranks.slice)this.fire("slice",this.angle);else if(this.attack===2&&this.witch==="ember")this.fire("bolt",this.angle);else if(this.witch==="ember"){this.fire("bolt",this.angle-.075),this.fire("bolt",this.angle+.075,1);for(let h=1;h<=this.ranks.broadside;h++)this.fire("bolt",this.angle-pa*(h+1),h+1),this.fire("bolt",this.angle+pa*(h+1),h+1)}else{this.fire("bolt",this.angle);const h=this.witch==="fern"&&this.attack===1?this.ranks.seedling:this.ranks.volley;for(let u=1;u<=h;u++)this.fire("bolt",this.angle-pa*u,u),this.fire("bolt",this.angle+pa*u,u)}}}else!this.casting&&this.moving&&(this.angle=Math.atan2(t,e));if(this.hp){this.witch==="fern"?this.brambles():this.witch==="ember"&&(this.hearth(),this.grapple());for(const h of this.shots)h.id&&(this.advance(h),h.id||(h.retired=this.time));this.starfall(),this.spinBlades()}this.tick++,this.atDawn?this.casting=this.moving=!1:this.required&&!this.boss&&!this.rush&&this.collect()}}function JE(i){return!i.hp&&!i.dying}function jE(i){return!i.id}const sp=new et(2762320),tA=new et(11444966),Xm=new et(6963054),Vn=new et(15777888),li=new et(16770720),ml=new et(15524560),ma=new et(6637186),eA=new et(14574734),kv=new et(14254635),Rc=new et(11887388),So=new et(3352632),nA=new I(0,1,0);function H(i,t,e,n=0,s=0,r=[0,0,0]){const o=i.clone();o.applyMatrix4(t);const a=o.attributes.position.count,l=new Float32Array(a*3),c=new Float32Array(a),h=new Float32Array(a),u=new Float32Array(a*3),f=i.attributes.position;for(let d=0;d<a;d++)l[d*3]=e.r,l[d*3+1]=e.g,l[d*3+2]=e.b,c[d]=n,h[d]=typeof s=="function"?s(f.getX(d),f.getY(d),f.getZ(d)):s,u[d*3]=r[0],u[d*3+1]=r[1],u[d*3+2]=r[2];return o.setAttribute("color",new Be(l,3)),o.setAttribute("glow",new Be(c,1)),o.setAttribute("flexWeight",new Be(h,1)),o.setAttribute("flexAxis",new Be(u,3)),o.attributes.normal||o.computeVertexNormals(),o}const Cc=new Zt,Rr=new cn,Ai=new xi,Ri=new I,Bn=new I;function z(i,t,e,n=0,s=0,r=0,o=1,a=o,l=o){return Ai.set(n,s,r),Rr.setFromEuler(Ai),Ri.set(i,t,e),Bn.set(o,a,l),Cc.compose(Ri,Rr,Bn)}const pe=new Rh(1,8,6),Ze=new Rh(1,6,4),Mn=new Nd(1,1,8),Xe=new ar(1,1,1,8),bn=new Wo(1,1,1),ce=new Ah(1);ce.setIndex(Array.from({length:ce.attributes.position.count},(i,t)=>t));function iA(){const i=[],t=new et(9014757);i.push(H(pe,z(0,1.04,0,0,0,0,.47,.46,.44),t)),i.push(H(pe,z(0,1.06,.24,-.38,0,0,.38,.345,.28),sp)),i.push(H(Xe,z(0,.61,0,0,0,0,.345,.53,.32),t)),i.push(H(Mn,z(0,1.49,-.04,-.45,0,.22,.28,.37,.28),t)),i.push(H(bn,z(-.05,1.68,-.12,.6,0,.75,.13,.13,.13),Vn,1)),i.push(H(Ze,z(0,.76,.38,0,0,0,.074,.09,.065),Vn,.4));for(const e of[-1,1])i.push(H(Ze,z(.143*e,1.15,.49,0,0,0,.062,.109,.052),li,1)),i.push(H(Ze,z(.39*e,.68,.12,.36,0,.65*e,.115,.21,.14),tA,0,1,[1,0,0]));for(let e=0;e<5;e++){const n=e*Math.PI*2/5;i.push(H(Ze,z(.245*Math.sin(n),.385,.23*Math.cos(n),-.3,0,0,.165,.22,.16),t,0,1,[1,0,0]))}return as(i,!1)}function sA(){const i=[];i.push(H(pe,z(0,.42,0,0,0,0,.26,.24,.22),ma)),i.push(H(pe,z(0,.72,.02,0,0,0,.22,.2,.2),ma)),i.push(H(Mn,z(-.14,1,-.02,0,0,-.3,.08,.26,.05),ma)),i.push(H(Mn,z(.14,1,-.02,0,0,.3,.08,.26,.05),ma)),i.push(H(Mn,z(-.14,.97,.02,0,0,-.3,.045,.16,.03),Xm)),i.push(H(Mn,z(.14,.97,.02,0,0,.3,.045,.16,.03),Xm)),i.push(H(Ze,z(-.09,.76,.16,0,0,0,.05,.06,.04),li,1)),i.push(H(Ze,z(.09,.76,.16,0,0,0,.05,.06,.04),li,1)),i.push(H(Mn,z(-.05,.6,.19,Math.PI,0,0,.02,.05,.02),ml)),i.push(H(Mn,z(.05,.6,.19,Math.PI,0,0,.02,.05,.02),ml)),i.push(H(Ze,z(0,.56,.18,0,0,0,.045,.045,.045),Vn,2));for(const t of[-1,1]){const e=new v1;e.moveTo(0,0),e.quadraticCurveTo(t*.25,.52,t*.62,.36),e.lineTo(t*.49,.02),e.quadraticCurveTo(t*.34,.13,t*.26,-.08),e.quadraticCurveTo(t*.16,.03,0,-.16);const n=new Fd(e,{depth:.049,bevelEnabled:!1,curveSegments:4}),s=new Uint16Array(n.attributes.position.count);for(let r=0;r<s.length;r++)s[r]=r;n.setIndex(new Be(s,1)),i.push(H(n,z(t*.16,.62,0,-.62),eA,0,r=>Math.abs(r),[0,.63,.25]))}return i.push(H(Mn,z(0,.02,0,0,0,0,.1,.12,.1),ma)),as(i,!1)}function rA(){const i=[];for(let e=0;e<7;e++){const n=e/7*Math.PI*2;i.push(H(pe,z(Math.sin(n)*.1,1,Math.cos(n)*.1,0,n,0,.5,.58,.16),e%2===0?kv:Rc))}i.push(H(bn,z(0,1.02,.48,0,0,0,.56,.16,.08),So)),i.push(H(bn,z(-.14,1.02,.52,0,0,0,.1,.1,.03),li,1)),i.push(H(bn,z(.14,1.02,.52,0,0,0,.1,.1,.03),li,1)),i.push(H(Xe,z(0,1.56,0,0,0,.15,.08,.22,.08),Rc)),i.push(H(bn,z(0,1.74,0,.3,.6,0,.1,.1,.1),Vn,2));for(const e of[-1,1])i.push(H(Xe,z(e*.56,.62,0,0,0,e*.5,.13,.4,.13),Rc)),i.push(H(Ze,z(e*.74,.42,0,0,0,.14,.14,.14),So));i.push(H(bn,z(-.86,.5,0,0,.2,0,.04,.24,.2),Vn,2));for(const e of[-1,1])i.push(H(Xe,z(e*.22,.14,0,0,0,0,.17,.3,.17),So));return as(i,!1)}function oA(){const i=[0,.12,.34,.54,.76,.84,.85,.91,.92,1],t=25,e=H(new ci(1,1,t-1,i.length-1),z(0,0,0),sp,0,0,[0,.29,1]),{position:n,color:s,flexWeight:r}=e.attributes,o=new et(7868466),a=new et(15153749),l=new et(16758086),c=new et;for(let h=0;h<n.count;h++){const u=i[Math.floor(h/t)],f=1-2*(h%t)/(t-1),d=Math.cos(f*Math.PI*4),p=f*f;n.setXYZ(h,f*(.42+u*.32),.93-u*(.84-.18*p),-.56+.29*p-.49*u*u-.067*d*u),u>=.85&&u<=.91||p===1?c.copy(l):c.lerpColors(o,a,.39+.33*d),s.setXYZ(h,c.r,c.g,c.b),r.setX(h,u*u)}return e.computeVertexNormals(),e}function aA(){const i=[],t=new et(9048893),e=new et(15607369),n=new et(12742950),s=new et(16496972),r=new et(2166310),o=new et(5379630),a=new et(16741418),l=new ar(.39,.56,.64,10);i.push(H(l,z(0,.47,-.08),o)),i.push(H(Xe,z(0,.18,-.08,0,0,0,.57,.066,.57),n)),i.push(oA()),i.push(H(pe,z(0,.82,-.36,0,0,0,.55,.15,.29),o)),i.push(H(ce,z(0,.74,-.674,0,0,0,.13,.221,.076),s)),i.push(H(ce,z(0,.74,-.725,0,0,0,.082,.137,.045),e,.31));for(const h of[-1,1])i.push(H(pe,z(h*.23,.13,.11,0,h*.21,0,.22,.14,.38),So)),i.push(H(pe,z(h*.61,.56,.06,0,0,.31*h,.19,.31,.24),o)),i.push(H(Ze,z(h*.71,.44,.18,0,0,0,.16,.17,.19),sp)),i.push(H(pe,z(h*.6,.77,0,0,0,-.36*h,.3,.17,.35),n)),i.push(H(pe,z(h*.592,.825,0,0,0,-.36*h,.289,.17,.35),t)),i.push(H(ce,z(h*.66,.97,.04,0,0,-.36*h,.12,.065,.19),s)),i.push(H(ce,z(h*.66,1.015,.04,0,0,-.36*h,.075,.052,.121),e,.35));i.push(H(Ze,z(0,.58,.51,0,0,0,.15,.14,.076),n)),i.push(H(ce,z(0,.58,.57,0,0,0,.083,.115,.066),e,.4));for(let h=0;h<9;h++){const u=h*2*Math.PI/9;i.push(H(pe,z(Math.sin(u)*.27,1.1,Math.cos(u)*.27,0,u,0,.24,.46,.3),h%2?kv:Rc))}i.push(H(pe,z(0,1.16,.443,-.32,0,0,.498,.3,.225),r));for(const h of[-1,1])i.push(H(Ze,z(h*.196,1.24,.62,-.33,h*.34,h*.4,.087,.138,.059),a,.63)),i.push(H(ce,z(h*.196,1.26,.66,-.33,h*.34,h*.4,.061,.102,.05),li,.42)),i.push(H(bn,z(h*.204,1.377,.565,-.42,h*.33,h*.33,.355,.066,.11),n));i.push(H(Xe,z(0,1.538,-.065,0,0,0,.464,.155,.464),n)),i.push(H(Xe,z(0,1.488,-.065,0,0,0,.473,.044,.473),s)),i.push(H(pe,z(0,1.623,-.065,0,0,0,.414,.234,.414),t));const c=new Zt;for(let h=0;h<8;h++){c.makeRotationY(h*Math.PI/4).setPosition(0,0,-.065);const u=h%2===0,f=u?.286:.155;i.push(H(ce,z(0,1.64,.41,.28,0,0,.173,f,.096).premultiply(c),s)),u&&(i.push(H(ce,z(0,1.65,.495,.28,0,0,.084,.131,.042).premultiply(c),e,.32)),i.push(H(Ze,z(0,1.9,.486,0,0,0,.047).premultiply(c),li,.13)))}return i.push(H(ce,z(0,1.882,-.065,0,0,0,.123,.205,.123),s)),as(i,!1).scale(1.78,1.78,1.78)}function lA(){const i=[],t=new et(4347543),e=new et(7445734),n=new et(4863791),s=new et(13605442),r=new et(16043654),o=new et(15350084),a=new et(11871293),l=new et(13497343);i.push(H(pe,z(0,.56,-.12,.08,0,0,.4,.4,.56),t)),i.push(H(pe,z(0,.46,-.62,0,0,0,.27,.3,.26),t)),i.push(H(pe,z(0,.66,.36,0,0,0,.4,.37,.3),e)),i.push(H(pe,z(0,.84,.58,-.15,0,0,.26,.27,.27),t)),i.push(H(pe,z(0,.96,.9,-.08,0,0,.27,.25,.3),t)),i.push(H(pe,z(0,.86,1.16,-.05,0,0,.16,.14,.18),n)),i.push(H(bn,z(0,1,1.08,-.05,0,0,.28,.09,.07),e));for(const h of[-1,1])i.push(H(Ze,z(h*.13,.98,1.1,0,0,0,.046,.042,.03),l,1.3));const c=new ir(.24,.088,6,14,Math.PI*1.3);for(const h of[-1,1])i.push(H(c,z(h*.33,1.06,.8,.22,h>0?Math.PI:0,0,1,1,1),s)),i.push(H(Ze,z(h*.33,1.06,.8,0,0,0,.065,.065,.065),r,.4));for(const h of[-1,1])i.push(H(Xe,z(h*.24,.17,.42,0,0,0,.11,.34,.11),t)),i.push(H(bn,z(h*.24,0,.47,0,0,0,.11,.06,.15),So)),i.push(H(Xe,z(h*.26,.16,-.48,0,0,0,.13,.32,.13),t)),i.push(H(bn,z(h*.26,0,-.48,0,0,0,.12,.06,.16),So));for(const h of[-1,1])i.push(H(bn,z(h*.32,.72,.1,.2,h*.95,0,.095,.05,.42),o,0,(u,f,d)=>Math.max(0,d+.5),[.15,.55,0])),i.push(H(bn,z(h*.46,.62,-.08,.3,h*1.3,0,.08,.045,.3),a,0,(u,f,d)=>Math.max(0,d+.5),[.2,.5,0]));return i.push(H(Ze,z(0,.82,.46,0,0,0,.075,.075,.075),s,.4)),as(i,!1)}function cA(){const i=[],t=new et(14960483),e=new et(9709634),n=new et(15760478),s=new et(16757145),r=new et(2560025),o=new et(16508584),a=new et(16769218);i.push(H(pe,z(0,.98,0,0,0,0,.3,.38,.27),t)),i.push(H(Xe,z(0,.55,0,0,0,0,.27,.48,.25),t)),i.push(H(pe,z(0,1.21,.14,-.28,0,0,.24,.22,.2),r));for(const h of[-1,1])i.push(H(Ze,z(h*.085,1.21,.31,0,0,0,.046,.058,.036),a,1.4));i.push(H(pe,z(0,1.26,0,0,0,0,.27,.055,.24),n)),i.push(H(Mn,z(0,1.4,-.07,-.4,0,.14,.16,.2,.16),n));const l=new ir(.17,.024,5,10,Math.PI*1.3);i.push(H(l,z(.03,1.44,-.24,.9,.3,.5,1,1,1),s,.35,1,[.4,.5,.15]));for(const h of[-1,1])i.push(H(Mn,z(h*.3,.98,0,0,0,h*.35,.045,.12,.045),n));for(const h of[-1,1])i.push(H(Xe,z(.17+h*.07,.72,.1,.3,0,h*.3-.3,.048,.26,.048),t)),i.push(H(Ze,z(.17+h*.03,.54,.4,0,0,0,.048,.048,.048),n));const c=new ir(.32,.04,6,14,Math.PI);i.push(H(c,z(.17,.54,.44,0,0,Math.PI/2+.2,1,1,1),o,.6)),i.push(H(bn,z(.2,.54,.42,0,0,.2,.013,.32,.013),o,.4));for(let h=0;h<4;h++){const u=h*Math.PI*2/4+.4;i.push(H(Ze,z(.2*Math.sin(u),.33,.18*Math.cos(u),-.3,0,0,.14,.19,.13),h%2===0?t:e,0,1,[1,0,0]))}return as(i,!1)}function hA(){const i=[],t=new et(5618336),e=new et(1851987),n=new et(6874301),s=new et(2591608),r=new et(12751407),o=new et(15912318),a=new et(13483936);i.push(H(pe,z(0,1.22,0,0,0,0,.36,.56,.33),t)),i.push(H(Xe,z(0,.6,0,0,0,0,.4,.72,.36),t)),i.push(H(pe,z(0,1.66,.16,-.3,0,0,.27,.25,.22),e));for(const h of[-1,1])i.push(H(Ze,z(h*.085,1.64,.3,0,0,0,.04,.05,.03),a,1.3));const l=new ir(.32,.054,5,10,Math.PI*.53);for(const h of[-1,1])i.push(H(l,z(h*.17,2.01,.08,.1,0,h>0?-Math.PI/2:Math.PI,1,1,1),a,.23)),i.push(H(Mn,z(h*.487,2.09,.08,0,0,h*.21,.06,.26,.06),a,.27)),i.push(H(Mn,z(h*.51,1.97,.08,0,0,-h*.77,.051,.25,.05),a,.27));i.push(H(Xe,z(.24,1.02,.2,0,0,.2,.032,.2,.032),r));const c=new ar(.1,.28,.38,10);i.push(H(c,z(.27,.74,.24,0,0,.2,1,1,1),r)),i.push(H(new ir(.28,.034,6,12),z(.27,.56,.24,Math.PI/2,0,.2,1,1,1),o,.6)),i.push(H(pe,z(.27,.45,.24,0,0,0,.062,.062,.062),o,.65));for(const[h,u,f]of[[-.58,n,0],[-.44,s,.1],[.46,n,.05],[.6,s,-.05]])i.push(H(bn,z(h,1.42+f,-.05,.35,0,-h*.3,.1,.05,.4),u,0,(d,p,v)=>Math.max(0,v+.5),[.15,.6,0]));for(let h=0;h<3;h++){const u=h*Math.PI*2/3,f=.5;i.push(H(Xe,z(f*Math.sin(u),1,f*Math.cos(u),0,0,0,.035,.12,.035),a,0,1,[0,.5,0])),i.push(H(Mn,z(f*Math.sin(u),1.1,f*Math.cos(u),0,0,0,.03,.08,.03),li,1.4,1,[0,.5,0]))}for(let h=0;h<5;h++){const u=h*Math.PI*2/5;i.push(H(Ze,z(.28*Math.sin(u),.26,.26*Math.cos(u),-.3,0,0,.19,.24,.18),t,0,1,[1,0,0]))}return as(i,!1)}function ga(i,t,e,n,s,r){const o=z(t,e,n,-.83,0,r,s).clone(),a=new et(14688600),l=new et(16745107);for(let c=0;c<5;c++){const h=c*Math.PI*.4;i.push(H(Ze,z(Math.sin(h)*.53,Math.cos(h)*.53,0,.25,0,-h,.47,.55,.29).premultiply(o),a,.12)),i.push(H(ce,z(Math.sin(h+.4)*.32,Math.cos(h+.4)*.32,.23,-.1,0,-h,.32,.51,.22).premultiply(o),l,.15))}i.push(H(Ze,z(0,0,.43,0,0,0,.31).premultiply(o),li,.48))}function uA(){const i=[],t=new et(5841997),e=new et(11024742),n=new et(4425859),s=new et(3174760),r=new et(2494257),o=new et(16730466),a=new et(16759975),l=new ar(.24,.6,.74,10);i.push(H(l,z(0,.61,-.07),t));for(let c=0;c<8;c++){const h=c*Math.PI/4,u=new Zt().makeRotationY(h).setPosition(0,0,-.07);i.push(H(pe,z(0,.49,.46,-.45,0,-.12,.239,.44,.132).premultiply(u),c%2?e:t)),i.push(H(ce,z(0,.35,.644,-.33,0,0,.079,.17,.055).premultiply(u),c%2?a:Vn,.2)),i.push(H(ce,z(0,.91,.42,.95,0,.34,.18,.31,.085).premultiply(u),n))}i.push(H(pe,z(0,1.26,-.02,0,0,0,.56,.51,.52),e)),i.push(H(pe,z(0,1.34,.292,-.49,0,0,.48,.37,.3),a)),i.push(H(pe,z(0,1.347,.35,-.49,0,0,.436,.333,.287),r)),i.push(H(ce,z(0,1.59,.538,-.65,0,0,.086,.133,.065),Vn,.25)),i.push(H(ce,z(0,.92,.55,-.31,0,0,.18,.209,.075),Vn)),i.push(H(ce,z(0,.935,.6,-.31,0,0,.125,.17,.062),o,.36));for(const c of[-1,1]){i.push(H(Ze,z(c*.159,1.43,.606,-.56,c*.18,c*.26,.078,.131,.052),o,.8)),i.push(H(ce,z(c*.159,1.454,.648,-.55,0,c*.24,.053,.095,.038),li,.35));const h=new u1([new I(.36*c,.92,.04),new I(.79*c,.63,.13),new I(1.03*c,.83,.23),new I(1.06*c,1.21,.26),new I(.87*c,1.36,.38),new I(.771*c,1.2,.45)]);i.push(H(new zd(h,16,.075,6),z(0,0,0),s)),i.push(H(ce,z(1.14*c,1.17,.27,-.38,0,-c*.85,.093,.2,.08),n)),i.push(H(Mn,z(.94*c,.62,.21,0,0,c*2.67,.091,.26,.091),ml)),i.push(H(ce,z(.56*c,1.65,-.195,0,0,-c*.85,.119,.493,.139),n)),i.push(H(ce,z(.57*c,1.66,-.072,0,0,-c*.85,.047,.41,.046),Vn)),i.push(H(Mn,z(.61*c,1.926,-.14,-.16,0,-c*.22,.092,.49,.09),ml)),i.push(H(Mn,z(.87*c,1.938,-.18,0,0,-c*.51,.065,.345,.072),li)),ga(i,.79*c,1.166,.43,.19,c*.73),ga(i,.47*c,1.59,-.2,.22,c*.51)}return ga(i,-.146,1.76,.105,.3,.45),ga(i,.214,1.698,.126,.182,-.74),ga(i,0,1.316,-.487,.287,-.22),as(i,!1)}function fA(){const i=[],t=new et(4277087),e=new et(1972784),n=new et(7566746),s=new et(12345650),r=new et(16140310),o=new et(16756022),a=new et(16360513);i.push(H(pe,z(0,.85,-.04,0,0,0,.62,.59,.45),e)),i.push(H(Xe,z(0,.63,0,0,0,0,.53,.18,.39),s)),i.push(H(Xe,z(0,.67,0,0,0,0,.54,.046,.4),a)),i.push(H(pe,z(0,1.02,.211,0,0,0,.586,.346,.37),n)),i.push(H(ce,z(0,.938,.563,-.2,0,0,.327,.336,.1),s)),i.push(H(ce,z(0,.938,.608,-.2,0,0,.18,.23,.078),o,.58));for(const[l,c,h,u,f]of[[1.396,.423,.324,e,0],[1.535,.44,.112,r,.76],[1.627,.473,.11,s,0],[1.688,.473,.052,a,.065]])i.push(H(Xe,z(0,l,.115,-.25,0,0,c,h,c),u,f));i.push(H(pe,z(0,1.695,.093,0,0,0,.463,.301,.43),t)),i.push(H(pe,z(0,1.581,.476,-.55,0,0,.438,.276,.193),e));for(const l of[-1,1]){i.push(H(bn,z(.19*l,1.666,.63,-.45,.35*l,l*.24,.28,.116,.08),o,.7)),i.push(H(bn,z(.19*l,1.761,.574,-.45,.35*l,l*.24,.403,.094,.08),a)),i.push(H(pe,z(.302*l,.291,0,0,0,.11*l,.25,.33,.268),t)),i.push(H(pe,z(.326*l,.145,.141,0,-.23*l,0,.277,.16,.365),e)),i.push(H(bn,z(.326*l,.193,.35,-.22,-.23*l,0,.38,.09,.25),s)),i.push(H(Xe,z(.739*l,.956,0,0,0,.19*l,.234,.86,.23),t));for(const[h,u,f]of[[1.19,.436,e],[1.254,.444,a],[1.352,.425,n],[1.406,.39,t]])i.push(H(pe,z(.701*l,h,0,0,0,-.21*l,u,.203,u*1.1),f));i.push(H(ce,z(.725*l,1.619,.074,-.27,0,-l*.15,.157,.082,.219),a)),i.push(H(Mn,z(.966*l,1.53,-.155,-.29,0,-.68*l,.12,.46,.12),ml));const c=z(.881*l,.629,.307,-.63,0,-.09*l).clone();for(const[h,u,f,d,p]of[[0,.76,.327,e,0],[-.27,.21,.346,n,0],[.28,.123,.378,s,0],[.21,.063,.37,a,0],[-.13,.083,.33,r,.75]])i.push(H(Xe,z(0,h,0,0,0,0,f,u,f).premultiply(c),d,p));for(const h of[-.14,0,.14])i.push(H(bn,z(h,.046,.311,0,0,0,.069,.19,.067).premultiply(c),o,.27));i.push(H(Xe,z(l*.434,1.254,-.401,0,0,-l*.13,.15,.917,.15),s)),i.push(H(Xe,z(l*.49,1.674,-.401,0,0,-l*.13,.181,.13,.183),e)),i.push(H(Xe,z(l*.5,1.74,-.401,0,0,-l*.13,.124,.035,.124),o,.37))}i.push(H(ce,z(0,1.649,.672,-.48,0,0,.116,.289,.076),s));for(let l=-2;l<=2;l++){const c=.023+l*.153,h=1.958-.028*l*l;i.push(H(ce,z(0,h,c,-.63+l*.18,0,0,.143,.305,.143),r,.1)),i.push(H(ce,z(0,h+.075,c-.03,-.63+l*.18,0,0,.09,.245,.132),o,.11))}return as(i,!1)}function dA(){const i=[],t=new et(1415069),e=new et(1462904),n=new et(1122365),s=new et(11337715),r=new et(4646362),o=new et(16762233);i.push(H(new ar(.215,.413,1.18,10),z(0,.9,-.04),e));for(let l=0;l<8;l++){const c=l*Math.PI/4,h=new Zt().makeRotationY(c).setPosition(0,0,-.04),u=l%2===0;i.push(H(ce,z(0,.75,.328,-.205,0,0,.203,u?.73:.585,.114).premultiply(h),u?t:e,0,.5,[1,0,0])),i.push(H(ce,z(0,.54,.488,-.24,0,0,.08,u?.23:.123,.055).premultiply(h),u?r:li,.14,.5,[1,0,0]))}const a=new ir(.81,.047,6,32);i.push(H(a,z(0,1.627,-.314,-.74),Vn,.14));for(let l=0;l<13;l++){const c=(l-6)*Math.PI/10,h=l%2?.131:.225;i.push(H(ce,z(.883*Math.sin(c),1.627+.652*Math.cos(c),-.314-.595*Math.cos(c),-.74,0,-c,.058,h,.056),l%2?s:Vn,.22))}i.push(H(pe,z(0,1.553,0,0,0,0,.509,.595,.493),t)),i.push(H(pe,z(0,1.667,.288,-.64,0,0,.428,.445,.261),s)),i.push(H(pe,z(0,1.67,.335,-.64,0,0,.374,.391,.24),n)),i.push(H(ce,z(0,1.958,.41,-.74,0,0,.143,.219,.108),Vn)),i.push(H(ce,z(0,1.998,.485,-.74,0,0,.08,.119,.072),r,.3)),i.push(H(ce,z(0,1.151,.447,-.43,0,0,.155,.265,.098),Vn)),i.push(H(ce,z(0,1.18,.516,-.43,0,0,.107,.2,.05),s,.19));for(const l of[-1,1]){i.push(H(ce,z(l*.143,1.759,.552,-.55,0,l*.17,.066,.154,.067),r,.48)),i.push(H(ce,z(l*.14,1.622,.586,-.35,0,0,.039,.076,.043),li,.25)),i.push(H(ce,z(l*.456,1.251,.008,.213,0,l*.278,.207,.857,.222),t,.02,.49,[l,0,0])),i.push(H(ce,z(l*.613,1.28,.031,.094,0,l*.631,.095,.536,.2),r,.02,.24,[0,1,0]));for(let c=0;c<2;c++){const h=z(l*(c?.842:.684),c?1.047:.9,c?.429:-.484,0,0,0,c?1:.74).clone();i.push(H(ce,z(0,0,0,0,0,0,.196,.376,.178).premultiply(h),o,.37,1,[0,.32,0]));for(const u of[-1,1])i.push(H(Mn,z(0,u*.26,0,u>0?0:Math.PI,0,0,.186,.226,.17).premultiply(h),e,.07,1,[0,.32,0]));i.push(H(Xe,z(0,.166,0,0,0,0,.199,.058,.193).premultiply(h),Vn,.18,1,[0,.32,0])),i.push(H(ce,z(0,-.425,0,0,0,0,.061,.14,.063).premultiply(h),r,.34,1,[0,.32,0]))}}return as(i,!1)}const Fv=[iA,sA,rA,aA,lA,cA,hA,uA,fA,dA],qm=[{bobRate:1.6,bobAmp:.1,breatheRate:1.6,breatheAmp:.05,flexRate:1.6,flexAmp:.22},{bobRate:9,bobAmp:.06,breatheRate:2.4,breatheAmp:.03,flexRate:9,flexAmp:.9},{bobRate:1.1,bobAmp:.03,breatheRate:1.1,breatheAmp:.04,flexRate:0,flexAmp:0},{bobRate:2.2,bobAmp:.09,breatheRate:2.2,breatheAmp:.03,flexRate:3.6,flexAmp:.12},{bobRate:3.2,bobAmp:.045,breatheRate:3.2,breatheAmp:.02,flexRate:5,flexAmp:.4},{bobRate:1.8,bobAmp:.12,breatheRate:1.8,breatheAmp:.05,flexRate:2.2,flexAmp:.32},{bobRate:1.3,bobAmp:.14,breatheRate:1.3,breatheAmp:.045,flexRate:1.7,flexAmp:.45},{bobRate:1.2,bobAmp:.1,breatheRate:1.2,breatheAmp:.04,flexRate:2,flexAmp:.3},{bobRate:.9,bobAmp:.025,breatheRate:.9,breatheAmp:.025,flexRate:1.4,flexAmp:.18},{bobRate:1,bobAmp:.12,breatheRate:1,breatheAmp:.035,flexRate:1.3,flexAmp:.4}],pA=.042,Ov=`
attribute vec3 anim;
attribute float flexWeight;
attribute vec3 flexAxis;
attribute float glow;
varying float vHit;
varying float vDeath;
varying float vGlow;
uniform float flexRate;
uniform float flexAmp;
`,zv=`
float wave = sin(anim.x * flexRate + flexWeight * 6.2831) * flexAmp;
transformed += flexAxis * flexWeight * wave;
vHit = anim.y;
vDeath = anim.z;
vGlow = glow;
`,Bv=`
varying float vHit;
varying float vDeath;
varying float vGlow;
`,Hv=`
if (vDeath > 0.001) {
  float hash = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  if (hash < vDeath) discard;
}
`;function mA(i){const t=new S1({vertexColors:!0});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,Nh),e.uniforms.flexRate={value:i.flexRate},e.uniforms.flexAmp={value:i.flexAmp},e.vertexShader=e.vertexShader.replace("#include <common>",`${Ov}
#include <common>`).replace("#include <begin_vertex>",`#include <begin_vertex>
${zv}`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`${Bv}
${El}
#include <common>`).replace("#include <opaque_fragment>",`outgoingLight += reflectedSpell(-vViewPosition + normal * .16) * (.14 + .42 * diffuseColor.rgb);
         #include <opaque_fragment>`).replace("#include <dithering_fragment>",`
        float flash = smoothstep(0.42, 1.0, vHit);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0,0.78,0.53), flash * 0.38);
        gl_FragColor.rgb += gl_FragColor.rgb * vGlow * 1.6;
        ${Hv}
        #include <dithering_fragment>`)},t.customProgramCacheKey=()=>"horde-body",t}function gA(i){const t=new Ii({color:1182750,side:Hn});return t.onBeforeCompile=e=>{e.uniforms.flexRate={value:i.flexRate},e.uniforms.flexAmp={value:i.flexAmp},e.vertexShader=e.vertexShader.replace("#include <common>",`${Ov}
#include <common>`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += normal * ${pA};
${zv}`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`${Bv}
#include <common>`).replace("#include <dithering_fragment>",`
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.,0.64,0.26), smoothstep(0.12,0.86,vHit));
        ${Hv}
        #include <dithering_fragment>`)},t.customProgramCacheKey=()=>"horde-outline",t}function gl(i,t){t&&(i.clearUpdateRanges(),i.addUpdateRange(0,t*i.itemSize),i.needsUpdate=!0)}function vA(i,t,e){const{age:n,pattern:s}=i,r=Jt.smoothstep;if(i.transition){const o=Math.sin(Math.PI*i.transition/Dh);Ri.y+=.36*o,Ai.set(-.1*o,t,0,"YXZ")}else if(s==="charge"){const o=r(n,0,Wn-.15),a=r(n,Wn-.15,Wn+.06),l=a*(1-r(n-Wn,Bo*.56,Bo)),c=o*(1-a);Bn.y*=1-.18*c,Bn.z*=1+.14*l,Ri.y+=.16*l,Ai.set(-.13*c+.29*l,t,0,"YXZ")}else if(s==="wheel"){const o=r(n,0,Zi)*(1-r(n,Zi,Zi+.45)),a=r(n,Zi-.32,Zi+.37);Ri.y+=.38*o,Ai.set(0,t+2*Math.PI*a,.08*o,"YXZ")}else if(s==="slam"||e-i.slamBurst<.4){const o=s==="slam"?n-Ho:e-i.slamBurst,a=r(o,-Ho,-.14)*(1-r(o,-.14,0)),l=r(o,-.14,0)*(1-r(o,0,.31));Bn.y*=1-.3*a+.22*l,Bn.x*=1+.12*a,Bn.z*=1+.12*a,Ri.y-=.22*l,Ai.set(0,t,0,"YXZ")}else return;Rr.setFromEuler(Ai)}class xA extends oi{rays=[];constructor(){super(),this.rotation.x=-Math.PI/4;const t=new Ch().load(NE);t.colorSpace=on;const e=new Ii({map:t,transparent:!0,depthTest:!1,depthWrite:!1});for(let n=0;n<2;n++){const s=new ci(1,.8);s.translate(.5,n?-.16:.26,0);const r=s.getAttribute("uv");for(let o=0;o<r.count;o++)r.setY(o,(r.getY(o)+1-n)*.5);for(let o=0;o<2;o++){const a=new Ne(s,e);a.renderOrder=n?1.4:1.5,this.add(a),this.rays.push(a)}}}pose(t,e,n,s){this.visible=!0,this.position.set(0,1.91,-.15).applyMatrix4(t);const r=Jt.smoothstep(1-e.transition/Dh,.12,.75),o=e.phase===3?r:0,a=e.pattern==="charge"?Jt.smoothstep(e.age,0,Wn)*(1-Jt.smoothstep(e.age,Wn,Wn+Bo)):0,l=Math.sin(n*3.3)*.05;for(let c=0;c<this.rays.length;c++){const h=this.rays[c],u=c%2?1:-1,f=c>=2,d=f?o:e.phase===2?r:1;if(h.visible=d>0,!h.visible)continue;const p=(1-s)*d*(f?2.32:2.04+.53*o);h.scale.set(p*u,p,1),h.rotation.z=u*(l+.29*a+.52*(1-d)+(f?-.16:-.05+.14*o))}}}class _A{body;outline;mantle;animArray=new Float32Array(Kn*3);animAttr;count=0;constructor(t){const e=Fv[t]();t===Lt&&e.scale(1.18,1.23,1),t===kt&&e.scale(1.44,1.26,1.32),t===Xt&&e.scale(1.22,1.14,1.22),t===ep&&e.scale(1.51,1.54,1.51),t===np&&e.scale(1.53,1.49,1.53),t===ip&&e.scale(1.52,1.43,1.52);const n=qm[t];if(this.body=new Io(e,mA(n),Kn),this.body.instanceMatrix.setUsage(Co),this.outline=new Io(e,gA(n),0),t===tp&&(this.mantle=new xA),Xi(t))for(const s of[this.body,this.outline]){const r=s.material;r.transparent=!0,r.blending=mi,s.renderOrder=2}this.body.count=0,this.outline.count=0,this.body.frustumCulled=!1,this.outline.frustumCulled=!1,this.animAttr=new Po(this.animArray,3),this.animAttr.setUsage(Co),e.setAttribute("anim",this.animAttr),this.outline.instanceMatrix=this.body.instanceMatrix}begin(){this.count=0,this.mantle&&(this.mantle.visible=!1)}add(t,e,n,s,r){const{x:o,z:a,hit:l}=t,c=qm[t.kind],h=this.count++,u=Math.sin(n*c.bobRate)*c.bobAmp,f=Math.sin(n*c.breatheRate)*c.breatheAmp,d=Xi(t.kind)?l*.28:l,p=1-.25*d,v=1+.14*d,m=s*.35,g=Math.max(1e-4,(1+f)*p*Math.pow(1-s,1.6)),x=Math.max(1e-4,(1-f*.5)*v*Math.pow(1-s,.6));if(Ri.set(o,u-m,a),Rr.setFromAxisAngle(nA,e),Bn.set(x,g,x),Xi(t.kind)&&!s){const y=r.time-r.bossArrival;if(y<.6){const M=Jt.smoothstep(y,0,.4),b=Jt.smoothstep(y,.4,.6);Bn.y*=.18+.92*M-.1*b,Bn.x*=.62+.38*M,Bn.z*=.62+.38*M}vA(r.crown,e,r.time)}if(t.kind>=Lt&&t.kind<=Xt&&!s){const y=Math.max(0,1-(r.time-t.released)/.24);if(t.kind===Lt){const M=t.intent?1-t.intent/hh:0;Bn.y*=1-.25*M,Bn.z*=1+.21*y,Ri.y+=.13*Math.sin(Math.PI*t.dash/fh),Ai.set(.19*M,e,0,"YXZ"),Rr.setFromEuler(Ai)}else if(t.kind===kt){const M=t.intent?1-t.intent/uh:0;Ai.set(.2*y-.16*M,e,.23*M,"YXZ"),Rr.setFromEuler(Ai),Ri.y+=.17*M}else{const M=t.intent?1-t.intent/Fh:y;Ri.y+=.42*M,Bn.y*=1+.1*M}}Cc.compose(Ri,Rr,Bn),this.body.setMatrixAt(h,Cc),this.mantle&&r.crown.phase>=2&&this.mantle.pose(Cc,r.crown,r.time,s),this.animArray[h*3]=n,this.animArray[h*3+1]=l,this.animArray[h*3+2]=s}finish(){this.body.count=this.count,this.outline.count=this.count,gl(this.body.instanceMatrix,this.count),gl(this.animAttr,this.count)}}class MA extends oi{batches;constructor(){super(),this.batches=Fv.map((t,e)=>new _A(e));for(const t of this.batches)this.add(t.outline,t.body),t.mantle&&this.add(t.mantle)}begin(){for(const t of this.batches)t.begin()}addFoe(t,e,n,s,r){this.batches[t.kind].add(t,e,n,s,r)}finish(){for(const t of this.batches)t.finish()}}const yA=22,Zm=2.4,Ym=.82,bA=.045;function SA(){const i=new Id(1,yA).rotateX(-Math.PI/2),t=i.attributes.position;for(let e=0;e<t.count;e++){const n=t.getX(e),s=t.getZ(e);n*$s.x+s*$s.z<=.001||t.setXYZ(e,n*Ym+$s.x*Zm,0,s*Ym+$s.z*Zm)}return i}class wA extends Io{constructor(t){const e=new dn({uniforms:{glaze:sr.glaze},vertexShader:`void main() {
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.);
      }`,fragmentShader:`uniform vec3 glaze;
        void main() {
          gl_FragColor = vec4(glaze, 1.);
        }`,transparent:!0,depthWrite:!1,blending:pd,blendSrc:Ag,blendDst:md});super(SA(),e,t),this.frustumCulled=!1,this.instanceMatrix.setUsage(Co),this.count=0}begin(){this.count=0}drop(t,e,n){const s=this.count++*16,r=this.instanceMatrix.array;r[s]=r[s+5]=r[s+10]=n,r[s+12]=t,r[s+13]=bA,r[s+14]=e,r[s+15]=1}finish(){gl(this.instanceMatrix,this.count)}}const Lc=new dn({transparent:!0,depthWrite:!1,uniforms:{distanceLeft:{value:0},radius:{value:Or},charge:{value:0},age:{value:0}},vertexShader:`varying vec2 lane;
    void main() {
      lane = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }`,fragmentShader:`varying vec2 lane;
    uniform float distanceLeft, radius, charge, age;
    void main() {
      float x = lane.x * (distanceLeft + 2. * radius) - radius;
      float y = abs(lane.y * 2. - 1.) * radius;
      float cap = max(0., max(x - distanceLeft, -x));
      float dist = length(vec2(cap, y));
      float edge = radius - dist;
      float aa = max(fwidth(dist), .015);
      if (edge < 0.) discard;
      float end = smoothstep(.72, 1., charge);
      float inset = radius * charge - dist;
      float tide = smoothstep(-aa, aa, inset);
      vec3 ink = mix(vec3(.56,.025,.16), vec3(.89,.056,.16), tide);
      ink += vec3(.26,.08,.015) * (1. - smoothstep(0., .34, edge));
      // Feathered arrowheads scroll toward a fixed destination, even during travel.
      float along = x - distanceLeft - age * 3.4;
      float quill = abs(mod(along + y * .88, 1.36) - .68);
      float width = max(0., .118 - .17 * y);
      float arrow = (1. - smoothstep(width, width + aa, quill)) * (1. - smoothstep(.48,.67,y));
      arrow *= smoothstep(-.16,.13,min(x,distanceLeft - x));
      float ticks = abs(mod(along + .34, .68) - .34) + 1.2 * abs(y - .85);
      float leaf = (1. - smoothstep(.077,.077 + aa,ticks)) * step(cap,0.);
      float rim = 1. - smoothstep(.078,.078 + aa, edge);
      float shine = (1. - smoothstep(.022,.022 + aa,abs(inset))) * charge;
      ink = mix(ink, vec3(1.,.54,.28), max(shine,leaf));
      ink = mix(ink, vec3(1.,.59,.34) + vec3(0.,.33,.29)*end, rim);
      ink = mix(ink, vec3(1.,.94,.72), arrow);
      float opacity = max(.66 + .16 * tide + .08 * end, max(rim,max(arrow,leaf)));
      gl_FragColor = vec4(ink,opacity * smoothstep(0.,aa,edge));
    }`}),Js=new Ne(new ci(1,1).rotateX(-Math.PI/2),Lc);Js.renderOrder=1;function TA(i){const{x:t,z:e,dx:n,dz:s}=i.lane,r=Math.max(0,(i.age-Wn)/Bo),o=Math.hypot(n,s)*(1-r),a=(1+r)*.5;Js.position.set(t+n*a,.018,e+s*a),Js.rotation.y=-Math.atan2(s,n),Js.scale.set(o+2*Or,1,2*Or),Lc.uniforms.distanceLeft.value=o,Lc.uniforms.age.value=i.age,Lc.uniforms.charge.value=Math.min(1,i.age/Wn)}const Km=.36,Pc=new dn({transparent:!0,depthWrite:!1,uniforms:{windup:{value:0},impact:{value:0},danger:{value:0}},vertexShader:`varying vec2 stone;
    void main() {
      stone = uv * 2. - 1.;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }`,fragmentShader:`varying vec2 stone;
    uniform float windup, impact, danger;
    void main() {
      float r = length(stone);
      float aa = max(.004, fwidth(r));
      if (r > 1.) discard;
      // Fold eight compass points into one wedge. The outer mark stays fixed;
      // the inner arrowheads reach it on the damage frame.
      vec2 p = abs(stone);
      p = vec2(max(p.x, p.y), min(p.x, p.y));
      if (p.y > .41421356 * p.x) p = vec2(p.x+p.y,p.x-p.y)*.70710678;
      float rim = smoothstep(.955 - .015 * danger - aa, .955 - .015 * danger, r);
      float band = 1. - smoothstep(.006, .006 + aa, abs(r - .862));
      float jewel = 1. - smoothstep(.054, .054 + aa, abs(p.x - .85) * .53 + p.y);
      float tide = 1. - smoothstep(windup-aa, windup+aa, r);
      float glow = 1. - smoothstep(.01, .02 + aa, abs(r - windup));
      float head = abs(p.x + .78*p.y - (.28 + .67 * windup));
      float arrows = (1. - smoothstep(.019,.019+aa,head)) * (1. - smoothstep(.07,.115,p.y));
      float ink = max(max(rim, jewel), max(arrows, max(.62 * band, glow * windup)));
      vec3 base = mix(vec3(.51,.014,.18), vec3(.98,.03,.14), tide);
      vec3 foil = mix(vec3(1.,.23,.34),vec3(1.,.86,.84), max(danger, windup));
      float flare = 1. - smoothstep(.035,.25,1.-r);
      vec3 color = mix(base + vec3(.34,.05,.12)*flare, foil, ink);
      float opacity = max(ink, .51 + .17 * tide + .14 * danger + .15*flare);
      if (impact > 0.) {
        float vein = abs(p.y - .03 - .035 * sin(23. * p.x) - .012 * sin(62. * p.x));
        float cracks = 1. - smoothstep(.005, .01+aa, vein);
        float edge = 1. - smoothstep(.02,.12,abs(r-impact));
        color = mix(vec3(1.,.27,.055),vec3(1.,.95,.71),max(edge,cracks));
        opacity = impact * max(max(rim,cracks),max(edge,.34*impact));
      }
      gl_FragColor = vec4(color, opacity * (1. - smoothstep(1.-aa,1.,r)));
    }`}),fo=new Ne(new ci(2,2).rotateX(-Math.PI/2),Pc);fo.renderOrder=1;function EA(i){const{crown:t}=i,e=t.pattern==="slam"&&t.age<Ho,n=i.time-t.slamBurst;if(fo.visible=!!i.boss?.hp&&(e||n<Km),!fo.visible)return;const{slamX:s,slamZ:r,slamRadius:o}=t;fo.position.set(s,.018,r),fo.scale.set(o,1,o),Pc.uniforms.windup.value=Math.min(1,t.age/Ho),Pc.uniforms.impact.value=e?0:1-n/Km,Pc.uniforms.danger.value=+((i.x-s)**2+(i.z-r)**2<o**2)}const Gv=new at,Vv=new at,Wv={value:0},AA=new Zt,RA=new dn({transparent:!0,depthWrite:!1,uniforms:{player:{value:Gv},spin:{value:Vv},charge:Wv,radius:{value:Nr}},vertexShader:`uniform vec2 player, spin;
    uniform float radius;
    varying vec2 mark;
    varying float danger;
    void main() {
      vec2 offset = player - instanceMatrix[3].xz;
      danger = 1. - step(radius * radius, dot(offset, offset));
      mark = mat2(spin.x, spin.y, -spin.y, spin.x) * (2. * uv - 1.);
      gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.);
    }`,fragmentShader:`uniform float charge;
    varying vec2 mark;
    varying float danger;
    void main() {
      float r = length(mark);
      float aa = max(.01, fwidth(r));
      if (r > 1.) discard;
      // Five chords inscribed in the inner ring form the rotating star.
      vec2 p = vec2(abs(mark.x), mark.y);
      float upper = abs(.95106 * p.x - abs(.2287 - .30902 * p.y));
      float lower = abs(.58779 * p.x - abs(.2287 + .80902 * p.y));
      float chord = min(abs(p.y - .2287), min(upper, lower));
      float star = (1. - smoothstep(.017, .017 + aa, chord)) * (1. - smoothstep(.74, .74 + aa, r));
      float stud = max(dot(p, vec2(.95106,.30902)), max(dot(p,vec2(.58779,-.80902)), p.y));
      float jewel = (1. - smoothstep(.005, .005 + aa*.27, abs(stud - r))) * (1. - smoothstep(.02,.02 + aa,abs(r - .86)));
      float pen = mix(.061, .098, danger);
      float rim = smoothstep(1. - pen - aa, 1. - pen, r);
      float line = 1. - smoothstep(.009,.009 + aa,abs(r - .74));
      float fill = 1. - smoothstep(charge - aa, charge + aa, r);
      float shine = (1. - smoothstep(.018, .018 + aa, abs(r - charge))) * charge;
      vec3 red = mix(vec3(.54,.014,.13),vec3(.96,.075,.13),fill);
      vec3 foil = mix(vec3(1.,.46,.32),vec3(1.,.94,.72),max(danger, .65 * charge));
      float ink = max(rim, max(jewel, max(line * .58, star * (.74 + .26 * danger))));
      vec3 color = mix(mix(red, foil, ink),vec3(1.,.86,.48),shine);
      float alpha = max(max(ink, shine), .59 + .18 * fill + .13 * danger);
      gl_FragColor = vec4(color, alpha * (1. - smoothstep(1. - aa,1.,r)));
    }`});class CA extends Io{constructor(t){super(new ci(2*Nr,2*Nr).rotateX(-Math.PI/2),RA,t),this.visible=!1,this.frustumCulled=!1,this.renderOrder=1}frame(t){const{sealTime:e,seals:n}=t.crown;if(!e){this.visible=!1;return}if(!this.visible){for(let s=0;s<n.length;s++)this.setMatrixAt(s,AA.makeTranslation(n[s].x,.018,n[s].z));this.instanceMatrix.needsUpdate=!0,this.visible=!0}Wv.value=1-e/bo,Vv.set(Math.cos(e),Math.sin(e)),Gv.set(t.x,t.z)}}const $a=2*Math.PI,rp=5,Qm=Math.cos($a/rp),Jm=Math.sin($a/rp),LA=`
  attribute vec4 paint;
  varying vec4 ink;
  varying vec3 surface;
  varying vec2 falloff;
  void main() {
    ink = paint;
    falloff = uv;
    vec4 point = modelViewMatrix * vec4(position, 1.);
    surface = point.xyz;
    gl_Position = projectionMatrix * point;
  }`,PA=`
  varying vec4 ink;
  varying vec3 surface;
  uniform vec3 key;
  void main() {
    vec3 normal = normalize(cross(dFdx(surface), dFdy(surface)));
    float incidence = dot(normal, key);
    float day = smoothstep(.08,.24,incidence);
    float edge = 1. - smoothstep(.14,.48,normal.z);
    vec3 shade = mix(vec3(.59,.49,.67),vec3(.97,.92,.96),day);
    float sun = smoothstep(.76,.93,incidence);
    vec3 lit = ink.rgb * mix(shade,vec3(1.),ink.a);
    lit += (sun*.16 + edge*.13) * vec3(1.,.88,.65);
    gl_FragColor = vec4(lit,1.);
  }`,IA=`
  varying vec4 ink;
  varying vec2 falloff;
  void main() {
    float t = max(0.,1. - dot(falloff,falloff));
    gl_FragColor = vec4(ink.rgb,ink.a*t*t*t);
  }`;function io(i,t){return new Be(i,t,!(i instanceof Float32Array)).setUsage(Co)}function qu(i,t){i.clearUpdateRanges(),i.addUpdateRange(0,t*i.itemSize),i.needsUpdate=!0}class fc extends Ne{points;pigment;falloff;count=0;constructor(t,e,n){super(new He,new dn({vertexShader:LA,fragmentShader:e===mi?PA:IA,uniforms:{key:{value:new I}},transparent:!0,side:ni,forceSinglePass:!0,depthWrite:e===mi,blending:e})),this.renderOrder=n,this.frustumCulled=!1;const s=t*3;this.points=io(new Float32Array(s*3),3),this.pigment=io(new Uint8Array(s*4),4),e!==mi&&(this.falloff=io(new Int8Array(s*2),2)),this.bindStreams()}bindStreams(){this.geometry.setAttribute("position",this.points),this.geometry.setAttribute("paint",this.pigment),this.falloff&&this.geometry.setAttribute("uv",this.falloff)}expand(){this.geometry.dispose();const t=new Float32Array(this.count*6),e=new Uint8Array(this.count*8);if(t.set(this.points.array),e.set(this.pigment.array),this.points=io(t,3),this.pigment=io(e,4),this.falloff){const n=new Int8Array(this.count*4);n.set(this.falloff.array),this.falloff=io(n,2)}this.bindStreams()}point(t,e,n,s,r,o=0,a=0){this.count===this.points.count&&this.expand();const l=this.count++;this.points.setXYZ(l,t,e,n);const c=this.pigment.array,h=l*4;c[h]=s>>>16,c[h+1]=s>>>8,c[h+2]=s,c[h+3]=Math.round(255*Math.min(1,Math.max(0,r))),this.falloff&&this.falloff.setXY(l,o,a)}strip(t,e,n,s,r,o,a,l,c,h,u,f,d,p,v=0){this.point(t-s,e-r,n-o,d,p,-1,-v),this.point(t+s,e+r,n+o,d,p,1,-v),this.point(a-h,l-u,c-f,d,p,-1,v),this.point(a-h,l-u,c-f,d,p,-1,v),this.point(t+s,e+r,n+o,d,p,1,-v),this.point(a+h,l+u,c+f,d,p,1,v)}finish(){this.visible=this.count>0,this.visible&&(this.geometry.setDrawRange(0,this.count),qu(this.points,this.count),qu(this.pigment,this.count),this.falloff&&qu(this.falloff,this.count),this.count=0)}}class NA extends oi{facets=new fc(4096,mi,11);gleams=new fc(3072,ja,12);ground=new fc(256,ja,.5);haze=new fc(1024,mo,11.5);across=new I;viewUp=new I;toward=new I;centerX=0;centerZ=0;extentX=0;extentZ=0;energy=1;constructor(){super(),this.add(this.ground,this.haze,this.facets,this.gleams)}begin(t,e,n){RT(e,n),this.centerX=e,this.centerZ=n,this.extentX=t.right,this.extentZ=t.top*Math.SQRT2+5,this.across.set(1,0,0).applyQuaternion(t.quaternion),this.viewUp.set(0,1,0).applyQuaternion(t.quaternion),this.toward.set(0,0,1).applyQuaternion(t.quaternion);const s=this.facets.material.uniforms.key.value;s.set(-1,2,1).normalize(),s.set(s.dot(this.across),s.dot(this.viewUp),s.dot(this.toward)),this.energy=1}inView(t,e,n){return Math.abs(t-this.centerX)<this.extentX+n&&Math.abs(e-this.centerZ)<this.extentZ+n}finish(){this.ground.finish(),this.haze.finish(),this.facets.finish(),this.gleams.finish()}facet(t,e,n,s,r,o,a,l,c,h,u=0){const f=u*this.energy;this.facets.point(t,e,n,h,f),this.facets.point(s,r,o,h,f),this.facets.point(a,l,c,h,f)}veil(t,e,n,s,r,o,a,l,c,h,u){const f=u*this.energy;f<.002||(this.haze.point(t,e,n,h,f),this.haze.point(s,r,o,h,f),this.haze.point(a,l,c,h,f))}rod(t,e,n,s,r,o,a,l,c,h=0){this.section(t,e,n,s,r,o,a,l,!1,c,h)}shard(t,e,n,s,r,o,a,l,c=0){this.section(t,e,n,s,r,o,a,a,!0,l,c)}section(t,e,n,s,r,o,a,l,c,h,u){const f=s-t,d=r-e,p=o-n,v=Math.sqrt(f*f+p*p),m=Math.sqrt(v*v+d*d);if(m<1e-4||Math.max(a,l)<1e-4)return;const g=v?p/v:1,x=v?-f/v:0,y=d*x/m,M=v/m,b=-d*g/m;let w=1,_=0;const S=c?t+f*.58:t,L=c?e+d*.58:e,A=c?n+p*.58:n;let N=S+a*g,U=L,B=A+a*x,P=s+l*g,O=r,$=o+l*x;for(let G=0;G<rp;G++){const ot=w*Qm-_*Jm;_=_*Qm+w*Jm,w=ot;const Z=g*w+y*_,nt=M*_,st=x*w+b*_,Rt=S+Z*a,Ft=L+nt*a,Y=A+st*a;if(c)this.facet(t,e,n,N,U,B,Rt,Ft,Y,h,u),this.facet(s,r,o,Rt,Ft,Y,N,U,B,h,u);else{const bt=s+Z*l,Pt=r+nt*l,Gt=o+st*l;a>0&&this.facet(N,U,B,Rt,Ft,Y,P,O,$,h,u),l>0&&this.facet(P,O,$,Rt,Ft,Y,bt,Pt,Gt,h,u),P=bt,O=Pt,$=Gt}N=Rt,U=Ft,B=Y}}gem(t,e,n,s,r,o,a,l=0,c=0){const h=Math.cos(l),u=Math.sin(l);let f=t+h*s,d=n+u*s,p=t+.78*h*s,v=n+.78*u*s;const m=e-.19*r,g=e+.56*r;for(let x=1;x<=7;x++){const y=x*$a/7,M=s*Math.cos(y),b=o*Math.sin(y),w=t+h*M-u*b,_=n+u*M+h*b,S=t+.78*(w-t),L=n+.78*(_-n);this.facet(t,e-r,n,f,m,d,w,m,_,a,c),this.facet(w,m,_,f,m,d,p,g,v,a,c),this.facet(w,m,_,S,g,L,p,g,v,a,c),this.facet(t,e+r,n,p,g,v,S,g,L,a,c),f=w,d=_,p=S,v=L}}flower(t,e,n,s,r=0){for(let o=0;o<5;o++){const a=r+$a*o/5,l=Math.cos(a)*s,c=Math.sin(a)*s,h=t+l*.59,u=n+c*.59,f=e+s*.38,d=h-c*.37,p=u+l*.37,v=h+c*.37,m=u-l*.37,g=e+s*.14,x=e+s*.42;this.facet(t,e,n,d,f,p,h,g,u,16750199,.63),this.facet(t,e,n,h,g,u,v,f,m,16760459,.75),this.facet(t+l,x,n+c,d,f,p,h,g,u,16772532,.74),this.facet(t+l,x,n+c,h,g,u,v,f,m,16775393,.78)}this.gem(t,e+.36*s,n,.32*s,.33*s,.32*s,16760110,r,.61)}beam(t,e,n,s,r,o,a,l,c,h=1){const u=h*this.energy;if(u<.002)return;const f=s-t,d=r-e,p=o-n,v=this.toward,m=d*v.z-p*v.y,g=p*v.x-f*v.z,x=f*v.y-d*v.x,y=Math.sqrt(m*m+g*g+x*x);if(y<1e-4)return;const M=a*1.45/y,b=l*1.45/y;this.gleams.strip(t,e,n,m*M,g*M,x*M,s,r,o,m*b,g*b,x*b,c,u)}halo(t,e,n,s,r,o,a){if(r<=0||a<=0)return;const l=this.across,c=this.viewUp,h=l.x*r,u=l.y*r,f=l.z*r;t.strip(e-c.x*r,n-c.y*r,s-c.z*r,h,u,f,e+c.x*r,n+c.y*r,s+c.z*r,h,u,f,o,a,1)}light(t,e,n,s,r,o){const a=o*this.energy;this.halo(this.gleams,t,e,n,s,r,a),CT(t,e,n,s,r,a)}ribbon(t,e,n,s,r,o){this.gleams.strip(t.x,t.y,t.z,n.x,n.y,n.z,e.x,e.y,e.z,s.x,s.y,s.z,r,o*this.energy)}shadow(t,e,n,s,r){this.haze.strip(t,.026,e-n,n,0,0,t,.026,e+n,n,0,0,s,r,1)}smoke(t,e,n,s,r,o){this.halo(this.haze,t,e,n,s,r,o)}pool(t,e,n,s,r){n<=0||r<=0||this.ground.strip(t,.021,e-n,n,0,0,t,.021,e+n,n,0,0,s,r*this.energy,1)}ring(t,e,n,s,r,o,a,l=0,c=$a){const h=a*this.energy;if(h<.002||s<=0||r<=0||!c)return;const u=Math.max(2,Math.ceil(Math.abs(c)*Math.min(14,5+s*1.25))),f=Math.cos(c/u),d=Math.sin(c/u);let p=Math.cos(l),v=Math.sin(l);for(let m=0;m<u;m++){const g=p*f-v*d,x=v*f+p*d;this.gleams.strip(t+p*s,e,n+v*s,p*r,0,v*r,t+g*s,e,n+x*s,g*r,0,x*r,o,h),p=g,v=x}}}const ed=Math.PI*2,si=16775385,op=16758059,Oh=16725112,ap=4250111,$v=11369215,Xa=16738580,qa=16767059,Ci=4652986,Xv=14679941,Ra=493410,DA=.14,UA=5;function nd(i,t,e){if(t==="bolt")return .95+Math.sin(e*7)*.05;const n=Math.sin(Math.min(e,.9)*Math.PI/.9);return(i==="fern"?.76:.94)+n*.32}function jm(i){return Math.max(0,1-i/7)**2}const rr=new I,lp=new I,cp=new I,qv=new I;function Zv(i,t,e,n,s){const r=Math.sin(n),o=Math.cos(n),a=Math.cos(s),l=Math.sin(s);rr.set(i,t,e),lp.set(r,0,o),cp.set(a*o,l,-a*r),qv.set(-l*o,a,l*r)}function Ae(i,t,e,n){i.copy(rr).addScaledVector(cp,t).addScaledVector(qv,e).addScaledVector(lp,n)}function fi(i,t,e,n,s,r){i.facet(t.x,t.y,t.z,e.x,e.y,e.z,n.x,n.y,n.z,s,r)}function ts(i,t,e,n,s,r){i.shard(t.x,t.y,t.z,e.x,e.y,e.z,n,s,r)}const re=new I,sn=new I,ti=new I,ei=new I,Je=new I,br=new I;function kA(i,t,e){const{x:n,y:s,z:r}=rr,o=e?6:4,a=e?$v:op,l=e?t*3:.19*Math.sin(t*12),c=Math.min(1,.42+t*3.7);Ae(Je,0,.206*c,.02),Ae(br,0,-.174*c,0),Ae(ti,.47*c*Math.sin(l),0,.47*c*Math.cos(l));for(let h=1;h<=2*o;h++){const u=l+h*Math.PI/o,f=c*(h%2?.142:.47);Ae(ei,f*Math.sin(u),0,f*Math.cos(u)),fi(i,ti,ei,Je,h%2?a:e?15720447:16772486,h%2?.47:.83),fi(i,br,ei,ti,e?5391549:14771733,.29),ti.copy(ei)}Ae(ti,0,-.3*c,0),Ae(ei,0,.36*c,0),ts(i,ti,ei,.128*c,si,.96),i.light(n,s+.18*c,r,.355*c,si,.77),i.light(n,s,r,.79*c,a,.46),i.pool(n,r,.86,a,.19)}class Yv{edge=new I;rim=new I;bevel=new I;spine=new I;lip=new I;belly=new I;set(t,e){const n=1.39*t,s=e*Math.sin(n),r=e*(Math.cos(n)-.57),o=e*(1-t*t);Ae(this.edge,s,0,r),this.rim.copy(cp).multiplyScalar(s*.174).addScaledVector(lp,.174*e*Math.cos(n)),Ae(this.bevel,s,.069*o,r-.076*o),Ae(this.spine,s,.137*o,r-.235*o),Ae(this.lip,s,-.023*o,r-.42*o),Ae(this.belly,s,-.107*o,r-.22*o)}}const FA=new Yv,OA=new Yv;function va(i,t,e,n,s,r,o){fi(i,t,e,n,r,o),fi(i,t,n,s,r,o)}function Kv(i,t,e){const{x:n,y:s,z:r}=rr,o=e?ap:Oh,a=e?11663871:16749482,l=e?3229850:9376598;let c=FA,h=OA;c.set(-1,t);for(let u=1;u<=18;u++){h.set(u/9-1,t),va(i,c.edge,h.edge,h.bevel,c.bevel,si,.99),va(i,c.bevel,h.bevel,h.spine,c.spine,a,.66),va(i,c.spine,h.spine,h.lip,c.lip,o,.4),va(i,c.lip,h.lip,h.belly,c.belly,l,.24),va(i,c.belly,h.belly,h.edge,c.edge,o,.62),i.ribbon(c.edge,h.edge,c.rim,h.rim,o,.43);const f=c;c=h,h=f}for(let u=-1;u<=1;u+=2)Ae(re,u*t*.97,0,-.39*t),i.light(re.x,re.y,re.z,.32*t,a,.69),i.shard(re.x,re.y-.13*t,re.z,re.x,re.y+.14*t,re.z,.052*t,si,1);Ae(Je,0,.15*t,.17*t),Ae(ti,-.19*t,.15*t,.17*t),Ae(ei,.19*t,.15*t,.17*t),ts(i,ti,ei,.088*t,si,.94),Ae(sn,0,.15*t,-.09*t),Ae(re,0,.15*t,.41*t),ts(i,sn,re,.104*t,si,.96),i.light(Je.x,Je.y,Je.z,.48*t,si,.54),i.light(n,s,r,1.36*t,o,.26),i.pool(n,r,t*1.34,o,.29)}function zA(i,t,e){const{x:n,y:s,z:r}=rr,o=t?1.21:1;Ae(re,0,.07,.53*o),Ae(sn,0,-.04,-.39*o),Ae(Je,0,.18*o,.03),Ae(br,0,-.126*o,.03),Ae(ti,-.245*o,0,-.06),Ae(ei,.245*o,0,-.06),fi(i,Je,re,ti,Ci,.65),fi(i,Je,ei,re,Xv,.64),fi(i,Je,ti,sn,1748856,.37),fi(i,Je,sn,ei,Ci,.6),fi(i,br,re,ti,Ra,.32),fi(i,br,ei,re,Ra,.32),fi(i,br,ti,sn,Ra,.29),fi(i,br,sn,ei,Ra,.29),ts(i,Je,re,.042,si,.94),ts(i,Je,sn,.042,si,.94),t&&i.flower(n,s+.16,r,.25,e*5),i.light(n,s,r,.68,Ci,.48),i.pool(n,r,.81,Ci,.18)}function BA(i,t,e,n){const{x:s,y:r,z:o}=rr,a=e*8+n,l=t/Jd;for(let c=-1;c<=1;c+=2){sn.copy(rr);for(let h=1;h<=8;h++){const u=h/8,f=u*7+a,d=c*u*t*.91,p=Math.sin(f)*.162*c*u,v=.24*Math.sin(u*5)-.13*u+.082*Math.cos(f)*u;Ae(re,d,p,v);const m=t*(.09-.041*u);if(i.rod(sn.x,sn.y,sn.z,re.x,re.y,re.z,m+.012,m,h%3?416845:Ra,.37),i.beam(sn.x,sn.y+m,sn.z,re.x,re.y+m,re.z,m*.74,m*.66,Ci,.77),h%2){const g=h%4===1?1:-1;Ae(Je,d+c*.165,p+.12,v+g*.314),ts(i,re,Je,.096,g>0?Xv:Ci,.58)}sn.copy(re)}i.flower(re.x,re.y,re.z,.204*l,n+c*e*3),i.light(re.x,re.y,re.z,.4*l,Ci,.56)}i.flower(s,r+.095,o,.358*l,a*.43),i.light(s,r,o,.95*l,Ci,.58),i.pool(s,o,t*1.25,Ci,.35)}function HA(i,t,e,n){const{x:s,y:r,z:o}=rr,a=n?.343:.205;i.gem(s,r,o,a,a,a,16740889,e+t*6,.43);for(let l=0;l<5;l++){const c=e+l*ed/5+t*6,h=Math.cos(c),u=Math.sin(c),f=2.23+.66*Math.sin(c+t*17);Ae(re,h*a*.43,u*a*.43,a*.88),Ae(Je,h*a,u*a,-a*.34),Ae(sn,h*.64*a,u*.64*a+.4*a,-a*f),ts(i,re,Je,a*.53,l%2?qa:si,.89),ts(i,Je,sn,a*.44,l%2?Xa:qa,.73)}if(n){Ae(re,0,0,a*1.02),Ae(sn,0,0,-a*1.13);for(let l=0;l<4;l++){const c=e+t*9+l*ed/4;Ae(Je,Math.cos(c)*a*1.49,Math.sin(c)*a*1.49,-a*.18),ts(i,re,Je,a*.212,12530963,.25),ts(i,Je,sn,a*.273,16760121,.47)}}Ae(re,0,0,a),i.light(re.x,re.y+.085,re.z,a*1.5,qa,.88),i.light(s,r,o,a*3.81,Xa,.53),i.pool(s,o,a*4.15,Xa,.24)}function GA(i,t,e,n,s,r){const o=t.id*2.7,a=t.age,l=t.kind==="slice",c=(l?.22:.4)*Math.sin(a*8+o);if(Zv(n,s,r,t.heading,c),l){const h=Jd*Math.min(1,.25+a*10);e==="fern"?BA(i,h,a,o):Kv(i,h,t.returning)}else e==="ember"?HA(i,a,o,t.flare):e==="fern"?zA(i,t.seed,a):kA(i,a,t.woven)}function VA(i,t,e,n){const s=e==="ember",r=t.kind==="slice",o=s&&!t.flare,a=t.trailX.length,l=Math.min(o?6:a,t.samples),c=e==="fern"?Ci:s?Xa:r?t.returning?ap:Oh:t.woven?$v:op,h=jm(t.samples),u=t.x+t.launchX*h,f=nd(e,t.kind,t.age)+t.launchY*h,d=t.z+t.launchZ*h,p=r?.235:t.flare?.26:o?.139:.111;let v=u,m=f,g=d;for(let x=0;x<l;x++){const y=t.samples-x-1,M=y%a,b=jm(y),w=t.trailX[M]+t.launchX*b,_=nd(e,t.kind,y*ee)+t.launchY*b,S=t.trailZ[M]+t.launchZ*b,L=p*(1-x/l)*n,A=p*(1-(x+1)/l)*n,N=(1-x/l)*n;if(i.beam(v,m,g,w,_,S,L*1.35,A*1.35,c,.59*N),i.beam(v,m,g,w,_,S,L*.43,A*.43,s?qa:si,.82*N),y%3===1){const U=y%2?1:-1,B=w+U*.125,P=_+.104*Math.sin(y),O=S-.092*U,$=.066*N;i.shard(B,P-$,O,B,P+$,O,$*.58,s?qa:si,.92)}v=w,m=_,g=S}t.id&&(i.shadow(u+.1,d-.09,p*4.5,1378593,r?.44:.32),GA(i,t,e,u,f,d))}function WA(i,t){const e=t.orbit,n=e.age/Ac;if(n>=1)return;const s=Math.min(1,(1-n)*9,n*16);if(!(s<=0))for(let r=0;r<2;r++){const o=r?-1:1,a=e.angle+r*Math.PI,l=.96+Math.sin(a*2)*.19;Zv(t.x+o*e.x,l,t.z+o*e.z,a+Math.PI/2,o*.19),Kv(i,Ev*s,!!r);for(let c=0;c<5;c++){const h=(1-c/5)*s;i.ring(t.x,l,t.z,Qf,.188*h,r?ap:Oh,.62*h,Math.PI/2-a+c*.21,.211)}}}function $A(i){const t=i.releaseIn;return!i.casting||t>12||t<-6?0:t>0?(1-t/12)**2:1+t/6}function XA(i,t,e){const n=$A(t);if(n<=0)return;const{x:s,y:r,z:o}=e,a=t.attack===2,l=t.witch==="fern"?Ci:t.witch==="ember"?Xa:a&&t.ranks.slice?Oh:op,c=(a?.246:.178)*Math.sqrt(n);i.light(s,r,o,4.8*c,l,.79*n),i.gem(s,r,o,c,c*1.14,c,si,t.time*8,.86);for(let h=0;h<4;h++){const u=t.time*7+h*ed/4,f=c*(2.8-n);i.shard(s,r,o,s+Math.cos(u)*f,r+Math.sin(u)*f,o+.108*Math.cos(u),c*.26,l,.92)}}function qA(i,t,e){t.evolution==="eclipse"&&WA(i,t),XA(i,t,e);const n=i.energy;for(const s of t.shots){const r=s.id?1:1-(t.time-s.retired)/DA;r<=0||i.inView(s.x,s.z,UA)&&(s.anchored||(s.samples>s.trailX.length?s.launchX=s.launchY=s.launchZ=0:(s.launchX=e.x-s.trailX[0],s.launchZ=e.z-s.trailZ[0],s.launchY=e.y-nd(t.witch,s.kind,0)),s.anchored=!0),i.energy=n*Math.min(1,.24+s.age*5.4),VA(i,s,t.witch,r))}i.energy=n}const Dn=Math.PI*2,ZA=1510162,id=16729120,Qv=2820626,tg=16738898,YA=2.6,KA=.26,eg=.51,QA=1.34,JA=2363430,Xs=16764522,jA=1705490,t4=16727406,e4=3.6,n4=.3,ng=.5,i4=2.16,dc=16730670,s4=4853532,sd=7212834,Cr=16734780,Jv=16770736,pc=1828243,jv=16768132,ig=8912860,zs=16726570,r4=3399876,Hi=8.5,Ic=16747082,o4=16738874,sg=.45;function Rs(i){return i<0?0:i>1?1:i}function js(i,t,e){const n=Rs(e),s=i>>16&255,r=i>>8&255,o=i&255,a=t>>16&255,l=t>>8&255,c=t&255,h=s+(a-s)*n|0,u=r+(l-r)*n|0,f=o+(c-o)*n|0;return h<<16|u<<8|f}function rg(i,t,e,n){return(e+.48)*(1-i)+n*i+4*t*i*(1-i)}function tx(i,t,e,n,s,r,o,a,l,c,h,u,f,d,p){i.veil(t,e,n,s,r,o,a,l,c,d,p),i.veil(t,e,n,a,l,c,h,u,f,d,p)}function hp(i,t,e,n,s,r,o=0,a=Dn){let l=t+n*Math.cos(o),c=e+n*Math.sin(o);const h=Math.ceil(32*a/Dn);for(let u=1;u<=h;u++){const f=o+a*u/h,d=t+n*Math.cos(f),p=e+n*Math.sin(f);i.veil(t,.018,e,l,.018,c,d,.018,p,s,r),l=d,c=p}}function a4(i,t,e,n){const s=Va;hp(i,t,e,s,12129591,.38+.27*n);const r=n*n;i.pool(t,e,s*1.22,id,.31+.27*r),i.ring(t,.022,e,s-.034,.092,tg,.93),i.ring(t,.024,e,s*.87,.034,16759178,.73),i.ring(t,.025,e,s*n,.081,js(tg,16772537,n),.97);for(let o=0;o<8;o++){const a=o*Dn/8,l=t+Math.cos(a)*s*.87,c=e+Math.sin(a)*s*.87,h=.08+r*(o%2?.09:.21);i.shard(l,.013,c,l,h,c,.075,16760979,.72)}for(let o=0;o<4;o++){const a=o*Math.PI/2+n*.3,l=Math.cos(a),c=Math.sin(a),h=-c*s*.1,u=l*s*.1,f=s*(.61-.24*n),d=f+.27;i.facet(t+l*d+h,.03,e+c*d+u,t+l*f,.13,e+c*f,t+l*d-h,.03,e+c*d-u,16764084,.6)}}function ex(i,t,e,n,s,r,o,a,l,c,h,u){const f=Rs((o-r)/Wa),d=Rs((o-r-Wa)/(o-Wa)),p=n-t,v=s-e;if(!f)return;const m=t+p*d,g=e+v*d,x=d?rg(d,a,u,l):u+.48*f,y=l*Math.sqrt(f),M=f*3+d*9;let b=m,w=x,_=g;for(let L=1;L<=8&&d>0;L++){const A=Math.max(0,d-L*.026),N=t+p*A,U=e+v*A,B=rg(A,a,u,l),P=1-L/8;if(i.beam(b,w,_,N,B,U,y*(P+.125)*.83,y*P*.83,16731171,.71),i.beam(b,w,_,N,B,U,y*(P+.125)*.32,y*P*.32,16764805,.93),L%3===0&&i.smoke(N,B,U,y*1.66,Qv,.42*P),b=N,w=B,_=U,!A)break}i.gem(m,x,g,y,y*1.09,y,c,M,.17);for(let L=0;L<4;L++){const A=M+L*Dn/4,N=m+Math.cos(A)*y*1.2,U=g+Math.sin(A)*y*1.2;i.rod(m,x-y,g,N,x,U,.12*y,.2*y,h,.9),i.rod(N,x,U,m,x+y,g,.2*y,.14*y,h,.9)}i.shard(m,x+y*.58,g,m,x+1.85*y,g,y*.55,16771740,1),i.light(m,x,g,y*3.12,h,.61);const S=1-Rs(x/(u+a));i.pool(m,g,y*3.6,h,S*.53),i.shadow(m,g,y*(2.62-S),721696,.22+S*.52)}function nx(i,t,e,n,s,r,o,a){const l=n/s,c=Math.max(0,1-l/.38),h=1-(1-Rs(l/.39))**3,u=o===Xs,f=u?16753452:16733727;c>0&&i.light(t,.48,e,r*1.77,f,c*(u?.74:.94)),i.ring(t,.02,e,r*(.3+.7*h),r*.13*(1-l),js(f,a,l),.93*(1-l)),i.pool(t,e,r*1.3,f,.66*(1-l)**2),i.shadow(t,e,r*1.21,1050390,.61*l*(1-l));const d=6;for(let v=0;v<d;v++){const m=v/d*Dn+t*3+e*7,g=r*(.16+.86*(1-(1-l)**3)),x=Math.cos(m),y=Math.sin(m),M=t+x*g,b=e+y*g,w=.12+(.63+.35*(v%3))*4*l*(1-l),_=r*.59*(1-l),S=Math.max(.03,g-_),L=t+x*S,A=e+y*S;if(i.shard(L,.05,A,M,w,b,_*.34,js(f,a,l),.41),i.shard(L,.13,A,M,w+_*.32,b,_*.19,js(16773576,o,l),.86),i.light(M,w,b,_*.68,o,.39*(1-l)),v%2){const N=(1-l)*(.14+.041*Math.sin(m*7)),U=M+x*N*1.4,B=b+y*N*1.4,P=w+N*(1.89+Math.sin(m*3.7+l*7)),O=m+l*8;i.shard(U,P,B,U+N*Math.cos(O)*2,P+N*Math.sin(O)*2,B-N,N*.69,u?12211482:6561845,.53)}}const p=3;for(let v=0;v<p;v++){const m=n-v*.08;if(m<0)continue;const g=Rs(m/.55),x=v/p*Dn+.7,y=r*(.3+.9*g),M=t+Math.cos(x)*y,b=e+Math.sin(x)*y,w=.1+g*r*1.6,_=r*(.35+.3*g);i.smoke(M,w,b,_*1.36,a,.65*(1-l))}}function l4(i,t,e){const n=t.aimX-t.originX,s=t.aimZ-t.originZ,r=Math.hypot(n,s);if(r<.1)return;const o=n/r,a=s/r,l=-a,c=o,h=t.intent>0,u=h?1-t.intent/hh:1,f=h?0:1-t.dash/fh,d=Cv,p=r*f,v=t.originX+o*p,m=t.originZ+a*p,g=t.aimX,x=t.aimZ,y=h?.25+.6*u:.9,M=js(s4,dc,y),b=h?.3+.3*u:.5;tx(i,v+l*d,.02,m+c*d,g+l*d,.02,x+c*d,g-l*d,.02,x-c*d,v-l*d,.02,m-c*d,M,b);const w=Math.atan2(a,o);for(let A=-1;A<=1;A+=2){const N=A>0?g:v,U=A>0?x:m,B=w-A*Math.PI*.5;hp(i,N,U,d,M,b,B,Math.PI),i.ring(N,.042,U,d,.078,dc,.87,B,Math.PI);const P=l*d*A,O=c*d*A;i.beam(v+P,.042,m+O,g+P,.042,x+O,.064,.064,dc,.8)}const _=.78,S=h?2.4:6.5,L=r-p;for(let A=e*S%_;A<L;A+=_){const N=Math.max(0,A-.22),U=v+o*A,B=m+a*A,P=v+o*N,O=m+a*N,$=d*(.7+.3*u);i.facet(P+l*$*.58,.05,O+c*$*.58,U,.06,B,P-l*$*.58,.05,O-c*$*.58,h?16760458:16774882,.84)}if(!h){i.light(t.x,.5,t.z,.9,dc,.7);for(let A=0;A<3;A++){const N=A*.37+e*3%.37,U=Math.sin(A*2.6+t.originX)*d*.8,B=t.x-o*N+l*U,P=t.z-a*N+c*U,O=.22-A*.03;i.smoke(B,.17,P,O*1.8,16760714,.4-A*.1),i.beam(B,.25,P,B-o*1.4,.18,P-a*1.4,O*.55,O*.1,16760714,.5-A*.12)}}}function c4(i,t,e){const n=1-t.intent/uh,s=t.aimX-t.x,r=t.aimZ-t.z,o=Math.hypot(s,r);if(o<.1)return;const a=s/o,l=r/o,c=.9,h=js(Cr,16758359,n);i.beam(t.x,c,t.z,t.aimX,c,t.aimZ,.126,.044,Cr,.4+.28*n),i.beam(t.x,c,t.z,t.aimX,c,t.aimZ,.049,.034,h,.67+.29*n);for(let p=0;p<4;p++){const v=(e*1.23+p*.25)%1,m=Dn*v*2.33,g=Math.sin(v*Math.PI),x=.102*Math.sin(m)*g,y=t.x+s*v+l*x,M=t.z+r*v-a*x,b=c+Math.cos(m)*.1*g;i.shard(y-a*.35,b,M-l*.35,y,b,M,.071*g,Jv,.78)}const u=t.x+a*.4,f=t.z+l*.4,d=.12+.3*n*n;i.gem(u,.95,f,d,d,d,js(sd,Cr,n),n*8,.6+.4*n),i.light(u,.95,f,d*2.6,Cr,.3+.7*n)}function h4(i,t){const e=Math.hypot(t.vx,t.vz);if(e<.01)return;const n=t.vx/e,s=t.vz/e,r=-s,o=n,a=Lv,l=.9,c=t.x+n*a,h=t.z+s*a,u=t.x-n*a*2.2,f=t.z-s*a*2.2;i.shard(u,l,f,c,l,h,a*.85,sd,.2);for(let d=-1;d<=1;d+=2)i.shard(t.x-n*a+d*r*a*.79,l,t.z-s*a+d*o*a*.79,c,l+a*.18,h,a*.38,d===1?Cr:Jv,.77);i.light(c,l,h,a*2.2,Cr,.5),i.pool(t.x,t.z,a*1.62,Cr,.36),i.beam(u,l,f,t.x,l,t.z,a*.1,a*.5,sd,.3)}function u4(i,t,e){const n=1-t.intent/Fh;for(let s=0;s<2;s++){const r=(.5+s*.42)*(.55+.45*n)+.08*Math.sin(e*5+s*2);i.ring(t.x,.03,t.z,r,.045,pc,(.48-s*.14)*(.35+.65*n))}i.light(t.x,.3,t.z,1.1,pc,.25+.5*n);for(let s=0;s<3;s++){const o=s*Dn/3+(1-n)*2.3*(s%2?1:-1),a=td*n,l=t.x+Math.sin(o)*a,c=t.z+Math.cos(o)*a,h=.3*n;i.gem(l,.1+.4*n,c,h,h*1.3,h,pc,e*2,.7),i.light(l,.2,c,h*2.4,pc,n*n),i.shard(l,.02,c,l,.11+h*2.1,c,h*.5,jv,n)}}function f4(i,t,e){const n=e-t.silenced,s=1-n/.29,r=5;for(let o=0;o<r;o++){const a=o/r*Dn+n*3,l=.38+n*3.3;i.gem(t.x+Math.cos(a)*l,1.3,t.z+Math.sin(a)*l,.1*s,.18*s,.1*s,ig,a,1)}i.light(t.x,1.3,t.z,.6*s,ig,s)}function d4(i,t){const e=t.boss;if(!e)return;const n=t.crown;if(n.sealTime>0){const r=1-n.sealTime/bo;for(let o=0;o<n.seals.length;o++){const a=n.seals[o];for(let l=0;l<5;l++){const c=n.sealTime+l*Dn/5,h=a.x+Math.sin(c)*Nr*.86,u=a.z-Math.cos(c)*Nr*.86;i.shard(h,.02,u,h,.08+.29*r,u,.073,Xs,.72)}(o===0||n.sealTime<bo-Wa)&&ex(i,e.launchX,e.launchZ,a.x,a.z,n.sealTime,bo,e4,n4,JA,Xs,i4)}}const s=t.time-n.sealBurst;if(s>=0&&s<ng)for(const r of n.seals)i.inView(r.x,r.z,3)&&nx(i,r.x,r.z,s,ng,Nr,Xs,jA)}function p4(i,t){const e=t.boss;if(!e||!e.hp)return;const n=t.crown;if(n.pattern!=="wheel"||!i.inView(e.x,e.z,Hi))return;const s=Rs(n.age/Zi);if(s<1){const r=Dn/n.wheelCount;hp(i,e.x,e.z,Gn,9964591,.21+.17*s);for(let o=0;o<n.wheelCount;o++){const a=n.embers[o],l=Math.hypot(a.vx,a.vz);if(l<.01)continue;const c=a.vx/l,h=a.vz/l,u=-h,f=c,d=!a.active,p=d?r-Math.asin(wv/Gn):r*.46,v=Math.tan(p)*Gn,m=Math.tan(p)*Hi,g=d?r4:zs;if(tx(i,e.x+c*Gn-u*v,.02,e.z+h*Gn-f*v,e.x+c*Gn+u*v,.02,e.z+h*Gn+f*v,e.x+c*Hi+u*m,.02,e.z+h*Hi+f*m,e.x+c*Hi-u*m,.02,e.z+h*Hi-f*m,g,d?.32:.22),d)for(let x=-1;x<=1;x+=2){i.beam(e.x+c*Gn+x*u*v,.05,e.z+h*Gn+x*f*v,e.x+c*Hi+x*u*m,.05,e.z+h*Hi+x*f*m,.064,.08,6684661,.93);for(let y=0;y<4;y++){const M=3.1+y*1.25+.22*s;i.beam(e.x+c*M+x*u*.32,.06,e.z+h*M+x*f*.32,e.x+c*(M+.32),.07,e.z+h*(M+.32),.05,.098,9699317,.94)}}else{const x=Math.min(1,(1-s)*6),y=.43+.47*s*x,M=(Gn-.58*s)*x,b=e.x+c*M,w=e.z+h*M,_=wi*(.16+.48*s);i.shard(b-c*_,y-_,w-h*_,b+c*_,y+_,w+h*_,_,zs,.74),i.light(b,y,w,_*2.32,zs,.57*s*x),i.beam(e.x+c*Gn,.1,e.z+h*Gn,e.x+c*Hi,.1,e.z+h*Hi,.04,.015,zs,.5)}}i.ring(e.x,.03,e.z,Gn,.08,zs,.6,0,Dn*s);return}for(const r of n.embers){if(!r.active||!i.inView(r.x,r.z,1))continue;const o=Math.hypot(r.vx,r.vz),a=.43+.09*Math.sin(n.age*13);i.gem(r.x,a,r.z,wi,wi*1.22,wi,14554678,n.age*9,.26),i.shard(r.x,a-.39,r.z,r.x,a+.47,r.z,.147,16764770,.86);const l=Rs((n.age-Zi)*o/Gn);i.light(r.x,a,r.z,wi*3,zs,.7*l),i.beam(r.x-r.vx/o*wi*2.4,a*.6,r.z-r.vz/o*wi*2.4,r.x,a,r.z,wi*.2,wi*.9,zs,.55),i.pool(r.x,r.z,wi*2.2,zs,.4*l)}}function m4(i,t){const e=t.boss;if(!e||!e.hp)return;const n=t.crown;if(n.pattern!=="charge")return;const s=Rs((n.age-Wn)/Bo),r=n.lane,o=Math.hypot(r.dx,r.dz);if(o<.1)return;const a=r.dx/o,l=r.dz/o,c=-l,h=a;if(!s){const u=n.age/Wn;for(let f=-1;f<=1;f+=2)for(let d=0;d<5;d++){const p=o*(.21+.174*d),v=Math.max(0,Math.min(1,u*3-d*.42)),m=r.x+a*p+c*Or*.94*f,g=r.z+l*p+h*Or*.94*f;i.shard(m,.014,g,m+a*.16,.05+.36*v,g+l*.16,.096*v,n.index===0?16736392:Ic,.64)}return}i.light(e.x,1.2,e.z,2.4,Ic,.8);for(let u=0;u<5;u++){const f=.4+u*.5+s*6%.5,d=(u%2?1:-1)*(.3+.15*u),p=e.x-a*f+c*d,v=e.z-l*f+h*d,m=e.x-a*(f+1.1)+c*d,g=e.z-l*(f+1.1)+h*d,x=.4+.9*(u%3);i.beam(p,x,v,m,x,g,.08,.02,Ic,.5-u*.07)}}function g4(i,t){const e=t.crown;if(!t.boss)return;const n=t.time-e.slamBurst,s=e.slamRadius;if(n<0||n>=sg||!i.inView(e.slamX,e.slamZ,s+1))return;const r=n/sg;i.light(e.slamX,.5,e.slamZ,s*1.43,o4,(1-r)*.87);const o=7;for(let l=0;l<o;l++){const c=l/o*Dn+e.slamX,h=s*(.3+.9*r),u=e.slamX+Math.cos(c)*h,f=e.slamZ+Math.sin(c)*h,d=.1+(1.04+.35*(l%3))*Math.sin(r*Math.PI),p=.26*(1-r*r);i.gem(u,d,f,p,.78*p,1.16*p,js(9790569,3418430,r),c+r*5,.15),i.shard(u,d,f,u-p*Math.cos(c),d+p*1.52,f-p*Math.sin(c),p*.49,Ic,.71)}const a=4;for(let l=0;l<a;l++){const c=l/a*Dn+.4,h=s*.5*r,u=e.slamX+Math.cos(c)*h,f=e.slamZ+Math.sin(c)*h,d=.2+r*s*.7,p=s*(.2+.25*r);i.smoke(u,d,f,p,4204601,.59*(1-r))}}function v4(i,t){const e=t.boss;if(!e||!i.inView(e.x,e.z,4))return;const n=t.crown,s=t.time-t.bossArrival;if(s>=0&&s<.75){const r=s/.75;i.light(e.x,2+2*r,e.z,3*(1-r)+1.2,Xs,(1-r)*1.4),i.ring(e.x,.04,e.z,1.4+2*r,.12*(1-r)+.04,Xs,1-r);for(let o=0;o<8;o++){const a=o*Dn/8+s*3,l=e.x+Math.cos(a)*1.3,c=e.z+Math.sin(a)*1.3;i.shard(l,.05+r,c,l,.05+1.6*r,c,.13*(1-r),jv,1-r)}}else if(n.transition>0){const r=1-n.transition/Dh,o=Math.min(1,(1-r)*3);i.light(e.x,1.6,e.z,2.2,Xs,o),i.ring(e.x,.04,e.z,1.5,.05,t4,o*.7);for(let a=0;a<6;a++){const l=r*1.3+a*Dn/6,c=e.x+Math.cos(l)*1.5,h=e.z+Math.sin(l)*1.5;i.shard(c,.05,h,c,.05+1.2*(1-r),h,.13*(1-r),Xs,1-r)}}}function x4(i,t){const e=t.time;for(const n of t.foes){e-n.silenced<.29&&i.inView(n.x,n.z,2)&&f4(i,n,e),n.hp&&(n.kind===Lt?(n.intent>0||n.dash>0)&&l4(i,n,e):n.kind===kt?n.intent>0&&c4(i,n,e):n.kind===Xt&&n.intent>0&&i.inView(n.x,n.z,4)&&u4(i,n,e),n.warning>0&&(i.inView(n.markX,n.markZ,Va)&&a4(i,n.markX,n.markZ,1-n.warning/ch),ex(i,n.launchX,n.launchZ,n.markX,n.markZ,n.warning,ch,YA,KA,ZA,id,QA)));const r=e-n.burst;r>=0&&r<eg&&i.inView(n.markX,n.markZ,Va*2)&&nx(i,n.markX,n.markZ,r,eg,Va,id,Qv)}for(const n of t.thorns)n.life>0&&i.inView(n.x,n.z,1)&&h4(i,n);d4(i,t),p4(i,t),m4(i,t),g4(i,t),v4(i,t)}const qs=Math.PI*2,_4=863002,og=2059071,xa=4849588,ag=13499778,M4=4854794,ix=11680274,Yi=16736026,Zs=16771496,y4=8006928,b4=1841216,po=4864672,Ki=12449279,Sr=12877311,ws=9425151;function S4(i,t){const e=t.bloomDuration,n=t.bloomInterval;for(let s=0;s<t.blooms.length;s++){const r=t.blooms[s];if(r.ticks>=e||!i.inView(r.x,r.z,ys))continue;const o=Math.min(1,(e-r.ticks)/9),a=o*(1-Math.max(0,1-(r.ticks+1)/11)**3),l=r.ticks%n/n,c=Math.max(0,1-Math.abs(l-.5)*4)**2,h=Math.sin(r.x*3.1+r.z*1.7+s)*.12,u=(.62+.3*c)*a,f=r.x+h*u;i.rod(r.x,0,r.z,f,u,r.z,.07*a,.025*a,_4);for(let d=-1;d<=1;d+=2){const p=r.x+d*.22*a,v=r.z+d*.05;i.shard(r.x,u*.42,r.z,p,u*.76,v,.17*a,og,.15)}i.flower(f,u,r.z,(.3+.14*c)*a,r.ticks*.012),i.pool(r.x,r.z,ys*(.45+.4*a),xa,(.22+.5*c)*o),i.ring(r.x,.04,r.z,ys,.048,xa,(.23+c*.54)*o);for(let d=0;d<6;d++){const p=d*qs/6+s*2.4,v=a*(.8+.2*c);let m=r.x,g=r.z;for(let M=1;M<=4;M++){const b=M*.25,w=p+b*.63,_=ys*b*v,S=r.x+Math.cos(w)*_,L=r.z+Math.sin(w)*_;i.beam(m,.079,g,S,.079,L,.044,.038,xa,(.28+.38*c)*o),m=S,g=L}const x=Math.cos(p+.96)*v,y=Math.sin(p+.96)*v;i.shard(m-x*.23,.055,g-y*.23,m+x*.18,.14+c*.16,g+y*.18,.083*v,d%2?xa:ag,.46)}}if(t.ranks.overgrowth)for(let s=0;s<t.blooms.length;s++){const r=t.blooms[s];if(!(r.ticks>=e))for(let o=s+1;o<t.blooms.length;o++){const a=t.blooms[o];if(a.ticks>=e)continue;const l=a.x-r.x,c=a.z-r.z,h=Math.hypot(l,c);if(h<.1||!i.inView(r.x+l*.5,r.z+c*.5,h*.5))continue;const u=Math.max(4,Math.ceil(h*2)),f=Math.max(0,1-t.tick%n/10);let d=r.x,p=.16,v=r.z;for(let m=1;m<=u;m++){const g=m/u,x=Math.sin(g*Math.PI),y=x*Math.sin(g*9)*.15/h,M=r.x+l*g-c*y,b=r.z+c*g+l*y,w=.16+(.27+.11*Math.sin(g*13+t.time*3))*x;if(i.rod(d,p,v,M,w,b,.052,.042,og,.34),i.beam(d,p+.032,v,M,w+.032,b,.041,.041,xa,.37+.5*f),m!==u){const _=m%2?1:-1;i.shard(M,w,b,M+_*c*.18/h,w+.19,b-_*l*.18/h,.063,ag,.37)}d=M,p=w,v=b}}}}function w4(i,t){const e=t.kegDuration,n=t.evolution==="wildfire"?1.3:1;for(let s=0;s<t.kegs.length;s++){const r=t.kegs[s];if(r.ticks>=e||!i.inView(r.x,r.z,Ga))continue;const o=r.ticks%Ha/Ha,a=Math.max(0,1-Math.abs(o-.5)*4)**2,l=Math.min(1,(e-r.ticks)/10),c=r.ticks/60;i.gem(r.x,.05,r.z,.38*l,.18*l,.38*l,M4,0,.2);for(let h=0;h<7;h++){const u=h*2.4,f=h?.23+h%3*.31:0,d=r.x+Math.cos(u)*f,p=r.z+Math.sin(u)*f,v=(.68+.36*a+.19*Math.sin(c*12+h))*(1-.51*f)*n*l,m=.12*Math.sin(c*9+h),g=.07*Math.cos(c*8+h),x=.19*(1-f*.42)*l,y=d-m*.5,M=p-g*.5;i.rod(d,.025,p,y,v*.42,M,x,x*.9,ix,.56),i.rod(y,v*.42,M,d+m,v,p+g,x*.9,0,Yi,.83),i.shard(d,.012,p,d-m,v*.73,p-g,x*1.05,Zs,.86);const b=(c*1.82+h*.37)%1;i.shard(d,v*.68+b*.53,p,d+m*.4,v*.68+b*.53+.16,p,x*.24*(1-b),Zs,.92)}i.light(r.x,.41,r.z,1.18*l,Yi,.38+.26*a),i.pool(r.x,r.z,Ga*1.1,Yi,(.31+.32*a)*l),i.ring(r.x,.04,r.z,Ga,.062,Yi,(.41+.34*a)*l)}}const Lr=.85;function T4(i,t,e){const{age:n,toX:s,toZ:r}=t.hook;if(n>=pl)return;const o=s-e.x,a=r-e.z,l=Math.hypot(o,a);if(l<.01)return;const c=o/l,h=a/l,u=1-n/pl,f=1-Math.max(0,1-2.36*u)**2,d=Math.min(1,u*5);let p=e.x,v=e.y,m=e.z;const g=Math.max(1,Math.ceil(l/.28));for(let x=1;x<=g;x++){const y=f*x/g,M=e.x+o*y,b=e.z+a*y,w=e.y+(Lr-e.y)*y-.23*Math.sin(Math.PI*y)*(1-u),_=.066*d,S=(M+p)*.5,L=(w+v)*.5,A=(b+m)*.5,N=x%2?h*_:0,U=x%2?-c*_:0,B=x%2?0:_;for(let P=-1;P<=1;P+=2){const O=S+P*N,$=L+P*B,G=A+P*U;i.rod(p,v,m,O,$,G,.035*d,.032*d,P>0?Zs:15239478,.5),i.rod(O,$,G,M,w,b,.032*d,.035*d,P>0?16224817:y4,.38)}p=M,v=w,m=b}i.shard(p-.58*c,v,m-.58*h,p+.16*c,v,m+.16*h,.143*d,7030369,.3);for(let x=-1;x<=1;x+=2){const y=p+x*h*.32,M=m-x*c*.32;i.rod(p,v,m,y-.21*c,v+.12,M-.21*h,.13*d,.088*d,16760162,.42),i.shard(y-.12*c,v+.12,M-.12*h,y-.47*c,v+.27,M-.47*h,.122*d,Zs,.68)}i.light(s,Lr,r,1.2,Zs,u),i.ring(s,.02,r,.25*(1-.4*u),.05,Yi,u);for(let x=0;x<4;x++){const y=x*1.571+.4,M=s+Math.cos(y)*.18,b=r+Math.sin(y)*.18;i.shard(s,Lr,r,M,Lr+.12,b,.03,Zs,.8*u)}}function E4(i,t){if(t.evolution==="loom")for(const e of t.links){if(e.age>=jf)continue;const{x:n,z:s,toX:r,toZ:o}=e,a=r-n,l=o-s,c=Math.hypot(a,l);if(!c||!i.inView(n+a*.5,s+l*.5,c*.5+1))continue;const h=e.age/jf,u=1-h,f=u*u,d=Math.min(.3,c*.14)/c;let p=n,v=Lr,m=s;for(let g=1;g<=6;g++){const x=g/6,y=Math.sin(g*1.9+n+s+h*5)*.39+(g%2?.64:-.64),M=g===6?0:y*d,b=n+a*x-l*M,w=s+l*x+a*M,_=Lr+Math.sin(x*Math.PI)*(.46+.24*Math.cos(n+g*4+h*5));if(i.rod(p,v,m,b,_,w,.048*u,.041*u,Ki,.92),i.beam(p,v,m,b,_,w,.203*u,.17*u,Sr,.83*f),g===2||g===5){const S=b+.124*a-1.82*l*M,L=w+.124*l+1.82*a*M;i.shard(b,_,w,S,_-.36,L,.046*u,ws,.96)}p=b,v=_,m=w}i.light(r,Lr,o,1.18,ws,.56*f),i.pool(r,o,.94,ws,.45*f)}}function A4(i,t){const e=t.flare.age;if(e>=.95)return;const n=t.flare.x,s=t.flare.z,r=t.flare.radius;if(!i.inView(n,s,r))return;const o=Math.max(0,1-e/.32),a=Math.min(1,e/.41),l=1-(1-a)**3;if(o>0){i.light(n,.6,s,r*(.65+.52*o),Yi,.79*o);for(let h=0;h<8;h++){const u=h*qs/8+.22*a,f=Math.cos(u),d=Math.sin(u),p=r*(.21+.66*l),v=(.38+.44*(h%3))*o,m=.193*o;i.shard(n+f*p*.65,.064,s+d*p*.65,n+f*p,v,s+d*p,m,Yi,.64),i.shard(n+f*p*.58,.13,s+d*p*.58,n+f*p*.94,v+.14,s+d*p*.94,m*.52,Zs,.94)}}i.ring(n,.02,s,r*(.2+.8*l),.3*(1-a)+.08,Yi,(1-a)**1.4),i.pool(n,s,r*(.3+.9*l),ix,.7*(1-a));const c=8;for(let h=0;h<c;h++){const u=e-h/c*.45;if(u<0||u>.6)continue;const f=u/.6,d=h*2.39996,p=r*(.2+.95*(1-(1-f)**2)),v=n+Math.cos(d)*p,m=s+Math.sin(d)*p,g=.1+r*.6*Math.sin(f*Math.PI),x=.091*(1-f);i.shard(v,g-x,m,v+x*Math.cos(d),g+2.16*x,m+x*Math.sin(d),x,h%2?Zs:Yi,.82),i.light(v,g,m,x*3,Yi,.4)}}const R4=7.5;function C4(i,t){const e=t.star.age-uo;if(e>.38)return;const n=t.star.x,s=t.star.z,r=Rv;if(i.inView(n,s,r))if(e<0){const o=1+e/uo,a=.42+R4*(1-o**2),l=o*3.4,c=Math.cos(l)*.14,h=Math.sin(l)*.14;i.ring(n,.02,s,r*(.3+.6*o),.08,Ki,.25+.4*o),i.pool(n,s,r*.6,po,.1+.35*o),i.gem(n,a,s,.49,.58,.49,po,l,.31),i.shard(n-c,a-.62,s-h,n+c,a+.45,s+h,.44,b4,.08);for(let u=0;u<5;u++){const f=l+u*qs/5,d=n+Math.cos(f)*.38,p=s+Math.sin(f)*.38;i.shard(n,a-.6,s,d,a+.16,p,.13,Ki,.87),i.shard(d,a+.1,p,n+Math.cos(f+.5)*.61,a+.94,p,.127,u%2?Sr:ws,.68)}i.light(n,a,s,.98,ws,.45),i.beam(n,a+.15,s,n,a+2.51,s,.46,.035,ws,.43+.48*o)}else{const o=e/.38,a=1-(1-o)**3;i.light(n,.4,s,r*(1-o)+.7,Ki,.72*(1-o)**2),i.ring(n,.02,s,r*(.2+a*.8),.23*(1-o)+.04,Ki,1-o),i.pool(n,s,r*(.3+a),po,(1-o)*.64);for(let l=0;l<6;l++){const c=l*(qs/6)+.3,h=r*(.2+.9*a),u=n+Math.cos(c)*h,f=s+Math.sin(c)*h,d=.08+r*.45*Math.sin(o*Math.PI),p=.21*(1-o*o);i.gem(u,d,f,p,p*1.38,p*.81,po,c+5*o,.14),i.shard(u,d,f,u+p*Math.cos(c),d+p*2,f+p*Math.sin(c),p*.58,Ki,.78),i.beam(u,d,f,n+(u-n)*.68,d*.77,s+(f-s)*.68,p*.7,.024,ws,.61*(1-o))}}}function L4(i,t){if(!t.star.nova)return;const e=t.star.age;if(e>Ar+.5)return;const n=t.star.x,s=t.star.z,r=Jf;if(i.inView(n,s,r))if(e<Ar){const o=e/Ar,a=-e*2.3;for(let l=0;l<3;l++){const c=l/2,h=.3+c*(1.6+1.2*o),u=r*(.75-.4*c)*(.3+.7*o);for(let f=0;f<3;f++){const d=a+c*1.3+f*qs/3;i.ring(n,h,s,u,.091,l%2?Sr:ws,.36+.21*o,d,qs*.24);const p=n+Math.cos(d)*u,v=s+Math.sin(d)*u;i.shard(p,h-.16,v,p,h+.16,v,.079,Ki,.73)}}for(let l=0;l<6;l++){const c=(o*2+l*.42)%1,h=a-l*1.0472,u=r*.5*(1-c),f=n+Math.cos(h)*u,d=s+Math.sin(h)*u,p=.3+(1-c)*1.6,v=.091*Math.sin(Math.PI*c);i.gem(f,p,d,v,v*1.58,v,Ki,c*qs,.85)}i.beam(n,.1,s,n,2+1.4*o,s,.08+.1*o,.02,Sr,.3+.5*o)}else{const o=(e-Ar)/.5,a=1-(1-o)**4;i.light(n,.6,s,r*(.3+a),Sr,.7*(1-o)**2),i.ring(n,.056,s,r*(.19+.81*a),.21,Ki,(1-o)**2),i.pool(n,s,r*(.4+.8*a),po,(1-o)*.53);for(let l=0;l<8;l++){const c=l*(qs/8),h=r*(l%2?.55:.82)*(.35+.65*a),u=n+Math.cos(c)*h,f=s+Math.sin(c)*h,d=.39+(.83+1.4*(l%2))*Math.sin(o*Math.PI),p=o*o,v=n+(u-n)*p,m=s+(f-s)*p;i.shard(v,.1+(d-.1)*p,m,u,d,f,.32*(1-o)**2,l%2?po:Sr,.42)}for(let l=0;l<10;l++){const c=l*2.39996,h=r*.8*a,u=n+Math.cos(c)*h,f=s+Math.sin(c)*h,d=.1+r*.4*Math.sin(o*Math.PI),p=(1-o)*.118,v=.68+.28*o;i.shard(n+(u-n)*v,d*.7,s+(f-s)*v,u,d,f,p,l%2?Ki:Sr,.8),i.light(u,d,f,p*3,ws,.5*(1-o))}}}function P4(i,t,e){if(t.witch==="fern")return S4(i,t);if(t.witch==="ember"){w4(i,t),T4(i,t,e),A4(i,t);return}E4(i,t),C4(i,t),L4(i,t)}const up=Math.PI*2,I4="#fffbea",N4="#75ffd1",pi=16775117,tr=16758852,D4=8579327,fp=16732551;function U4(i,t,e){const{x:n,z:s,age:r,kind:o,angle:a,killed:l}=t;if(r>=.4||o==="arc"||o==="meteor"||!i.inView(n,s,2))return;const c=e==="fern",h=o==="slice",u=c?4652988:e==="ember"?16741153:h?fp:tr,f=r/.4,d=1-f;if(o==="bloom"||o==="keg"){const b=.46+Math.sqrt(f);i.shard(n,b,s,n,b+.51*d,s,.096*d,c?14811030:tr,.88),i.light(n,b,s,.53*d,u,.6*d);return}const p=l?1.18:.86,v=Math.max(0,1-r/.145),m=Math.sin(a),g=Math.cos(a),x=n-.32*m,y=s-.32*g;if(v)if(i.pool(n,s,p*1.36,u,.41*v),i.light(x,1,y,p,u,.73*v),h){const b=p*(1.39-.93*v),w=x-g*b,_=y+m*b,S=x+g*b,L=y-m*b;i.shard(w,.58,_,S,1.59,L,.12*v,pi,1),i.beam(w,.58,_,S,1.59,L,.19*v,.19*v,u,v)}else i.shard(x,.52,y,x,1.56,y,.15*v,pi,1),i.shard(x-.45,.93,y,x+.45,1.12,y,.092*v,pi,1);const M=l?7:4;for(let b=0;b<M;b++){const w=a+b*2.4+n*.47,_=Math.cos(w),S=Math.sin(w),L=p*(.8+.21*Math.sin(b*3.7+s))*(1-d*d),A=n+_*L,N=s+S*L,U=.96+(.67+.37*(b%3))*f*(2-2*f)-.88*f*f,B=.31*p*d,P=U+B*(.92-2*f);i.shard(A,U,N,A+B*_,P,N+B*S,B*(c?.28:.19),b%3?u:pi,.66),b%3||i.light(A,U,N,B,u,.58*d)}}function k4(i,t){const e=(t.time-t.evolvedAt)/.85;if(e>=1)return;const n=t.witch==="fern"?8126423:t.witch==="ember"?16741923:t.evolution==="eclipse"?fp:D4,s=1-e,r=1.1+3.25*(1-s**3);i.pool(t.x,t.z,r,n,.55*s),i.ring(t.x,.12,t.z,r,.12*s,tr,s);for(let o=0;o<14;o++){const a=up*o/14+e*.38,l=r*(o%2?.64:.91),c=t.x+l*Math.cos(a),h=t.z+l*Math.sin(a),u=.17+e*(2+o%3);i.shard(c,u,h,c,u+s*.88,h,.14*s,o%2?n:pi,.75),i.beam(c,.1,h,c,u,h,.02,.083*s,n,.51*s)}}function F4(i,t,e,n){const s=n/.4,r=1-s,o=.85+1.12*(1-r**3);i.pool(t,e,o*1.2,fp,.37*r),i.ring(t,.1,e,o,.082,16750024,r);for(let a=0;a<9;a++){const l=a*up/9+.31*s,c=t+Math.cos(l)*o,h=e+Math.sin(l)*o,u=.19+(1+a%3*.57)*(1-s*s);i.gem(c,u,h,.115*r,.31*r,.17*r,a%2?16749756:pi,l+s*4,.43)}}function O4(i,t){const{x:e,z:n,time:s}=t;i.ring(e,.15,n,ao,.085,tr,.78),i.ring(e,.08,n,ao*.91,.039,pi,.7),i.pool(e,n,ao*1.24,16749080,.4);for(let r=0;r<12;r++){const o=up*r/12+s*2,a=Math.sin(o),l=Math.cos(o),c=e+a*ao,h=n+l*ao,u=r%3?.18:.4;i.shard(c,.13,h,c+a*u,.16+u,h+l*u,u*.26,pi,.73)}}function z4(i,t,e,n){const s=Math.max(0,(n-.22)/.7),r=s*s,o=Math.min(1,(1-s)*3),a=1.82+1.95*Math.sin(Math.PI*s)-.64*r,l=.69*o;for(let c=-1;c<=1;c+=2){const h=t+c*1.73*r;for(let u=0;u<5;u++){const f=u*Math.PI/5+r*1.2,d=f+Math.PI/5,p=h+c*l*Math.sin(f),v=e+l*Math.cos(f),m=h+c*l*Math.sin(d),g=e+l*Math.cos(d),x=a+r*c*Math.cos(f),y=a+r*c*Math.cos(d),M=o*(u%2?.56:.84),b=(p+m-h*.4)*.625,w=(v+g-e*.4)*.625,_=(x+y)*.5+M;i.rod(p,x,v,m,y,g,.116*o,.116*o,14183710,.33),i.rod(p,x+.11*o,v,m,y+.11*o,g,.046*o,.046*o,pi,.8),i.facet(p,x,v,b,_,w,m,y,g,u%2?16755509:16766060,.53),i.gem(b,_,w,.083*o,.13*o,.083*o,u%2?pi:16722276,f,.44)}i.light(h,a,e,1.22*o,tr,.23*o)}}function B4(i,t,e){const{x:n,z:s}=t;if(e>=2.35||!i.inView(n,s,7))return;e<.92&&z4(i,n,s,e);const o=1-e/2.35;i.pool(n,s,5,tr,.51*o*o),i.ring(n,.14,s,.5+e*5,.1*o,pi,o);for(let a=0;a<20;a++){const l=e/(1.32+.21*(a%5));if(l>=1)continue;const c=a*2.4,h=.62+(1-(1-l)**3)*(1.52+a%5),u=n+h*Math.cos(c),f=s+h*Math.sin(c),d=1.53+l*(4+a%4)-5.3*l*l,p=.12*(1-l);i.shard(u,d,f,u+p,d+p*3.8,f,p,a%3?tr:pi,.7),i.light(u,d,f,p*3.1,tr,.38*(1-l))}}function H4(i,t,e,n,s,r){if(t.rush&&B4(i,t.rush,t.time-t.rush.start+r),t.atDawn)return;const o=t.boss&&(t.crown.pattern!=="approach"||t.crown.transition>0);i.energy=o?.45:1,t.rush&&O4(i,t),t.evolution&&k4(i,t),s<.4&&F4(i,t.x,t.z,s),P4(i,t,n),qA(i,t,e);for(const a of t.impacts)U4(i,a,t.witch);i.energy=1,x4(i,t)}function G4(i,t,e){i.textAlign="center",i.lineJoin="round";const n=Math.max(14,e*.49),s=t.x*e,r=(t.z-1.52)*Math.SQRT1_2*e;i.font=`700 ${n}px "Nunito Sans",sans-serif`;let o=0;for(const a of t.impacts){if(o===vr.length)break;if(a.age>=.56||a.kind==="arc")continue;const l=a.age/.56,c=a.x*e+Math.sin(a.angle)*l*.32*e,h=((a.z-1)*Math.SQRT1_2-.52-1.33*Math.sqrt(l))*e,u=n*(a.count>1?2:1.15);if(Math.abs(c-s)<u+.7*e&&Math.abs(h-n*.4-r)<.85*e+n*.65)continue;let f=!1;for(let p=0;p<o;p+=3)if(Math.abs(c-vr[p])<u+vr[p+2]&&Math.abs(h-vr[p+1])<n*1.28){f=!0;break}if(f)continue;vr[o++]=c,vr[o++]=h,vr[o++]=u,i.globalAlpha=Math.min(1,(1-l)*2.4);const d=a.count>1?`${a.amount} × ${a.count}`:String(a.amount);i.lineWidth=3,i.strokeStyle="#251532",i.strokeText(d,c,h),i.fillStyle=a.kind==="bloom"?N4:a.killed?"#ffdf85":I4,i.fillText(d,c,h)}i.globalAlpha=1}const vr=new Float32Array(24),lg=Math.PI*2;function V4(i,t,e,n){const s=e*Math.SQRT1_2,r=1-t.intent/Fh;i.save(),i.translate(t.x*e,(t.z-3.23)*s);const o=Math.max(11,e*.4);i.fillStyle="#152436",i.beginPath(),i.arc(0,0,o,0,lg),i.fill(),i.lineWidth=2,i.strokeStyle="#66ffbc",i.beginPath(),i.arc(0,0,o,-Math.PI/2,r*lg-Math.PI/2),i.stroke(),i.scale(o/12,o/12),i.rotate(.2*Math.sin(n*15)),i.fillStyle="#ffdc84",i.beginPath(),i.moveTo(-7,4),i.bezierCurveTo(-3,1,-7,-6,0,-6),i.bezierCurveTo(7,-6,3,1,7,4),i.fill(),i.beginPath(),i.arc(0,5,1.8,0,Math.PI),i.fill(),i.restore()}function W4(i,t,e,n,s){const r=(t.x-n)*e,o=(t.z-s-.75)*e*Math.SQRT1_2,a=innerWidth/2-17,l=Math.max(32,innerHeight/2-(o<0?100:22));if(Math.abs(r)<a&&Math.abs(o)<l)return;const c=Math.min(a/Math.abs(r),l/Math.abs(o));i.save(),i.translate(n*e+r*c,s*e*Math.SQRT1_2+o*c),i.rotate(Math.atan2(o,r)),i.beginPath(),i.moveTo(12,0),i.lineTo(-7,9),i.lineTo(-3,0),i.lineTo(-7,-9),i.closePath(),i.fillStyle="#f33641",i.strokeStyle="#ffdf93",i.lineWidth=1.7,i.fill(),i.stroke(),i.restore()}function $4(i,t,e,n,s){for(const r of t.foes)!r.hp||r.kind<Lt||!(r.intent||r.dash)||(r.kind===Xt?V4(i,r,e,t.time):W4(i,r,e,n,s))}const X4=""+new URL("luna-voice-CeIqU98j.mp3",import.meta.url).href,q4=""+new URL("ember-voice-DI6qo7Zc.mp3",import.meta.url).href,Z4=""+new URL("fern-voice-CvmyCDte.mp3",import.meta.url).href,Y4={luna:X4,ember:q4,fern:Z4},K4={start:0,avoid:1,recover:2,evolve:3,king:4,win:5,lose:6},cg=2,Q4=10,J4={bolt:.05,slice:.05,hit:.04,kill:.07,hurt:.08,xp:.03,choose:.05};class j4{ctx;master;limiter;noiseBuffer;spoken;banks={};witch="luna";request=0;lastRemark=-1/0;voices=0;muted=!1;last={};unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window,e=window.AudioContext??t.webkitAudioContext;if(!e)return;const n=new e;this.ctx=n;const s=n.createDynamicsCompressor();s.threshold.value=-12,s.knee.value=6,s.ratio.value=16,s.attack.value=.002,s.release.value=.12,s.connect(n.destination);const r=n.createGain();r.gain.value=.7,r.connect(s),this.master=r,this.limiter=s,this.noiseBuffer=this.makeNoise(n);const o=n.createBuffer(1,1,n.sampleRate),a=n.createBufferSource();a.buffer=o,a.connect(n.destination),a.start()}silence(){this.request++,this.spoken?.stop(),this.spoken=void 0}prepare(t=this.witch){return this.witch=t,this.banks[t]??=fetch(Y4[t]).then(e=>{if(!e.ok)throw new Error(`Voice bank: ${e.status}`);return e.arrayBuffer()}).then(e=>new OfflineAudioContext(1,1,24e3).decodeAudioData(e)).catch(e=>{console.warn("Voice unavailable",e),delete this.banks[t]})}speak(t,e=0){const n=this.ctx,s=this.master;if(!n||!s||this.muted)return;const r=n.currentTime;if((t==="avoid"||t==="recover")&&r-this.lastRemark<36)return;this.lastRemark=r,this.silence();const o=this.request;this.prepare().then(a=>{if(!a||this.request!==o||n.currentTime-r>1.5)return;const l=n.createBufferSource();l.buffer=a,l.connect(s),l.start(Math.max(n.currentTime,r+e),K4[t]*cg,cg),this.spoken=l})}mute(t){this.muted=t,t&&this.silence(),this.master&&(this.master.gain.value=t?0:.7)}play(t){const e=this.ctx;if(!e||this.muted)return;e.state==="suspended"&&e.resume();const n=e.currentTime,s=J4[t];if(s!==void 0){const o=this.last[t];if(o!==void 0&&n-o<s)return;this.last[t]=n}if(this.voices>=Q4)return;const r=t==="bolt"?yR[this.witch]:bR[t];this.voices++,r(this,e,n,this.release)}release=()=>{this.voices--};makeNoise(t){const e=t.createBuffer(1,t.sampleRate,t.sampleRate),n=e.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;return e}bus(t){const e=t.createGain();return e.connect(this.master),e}noise(){return this.noiseBuffer}}function $n(i,t,e,n,s){i.frequency.setValueAtTime(e,t),i.frequency.exponentialRampToValueAtTime(Math.max(1,n),t+s)}function Un(i,t,e,n,s){i.gain.setValueAtTime(0,t),i.gain.linearRampToValueAtTime(e,t+n),i.gain.exponentialRampToValueAtTime(8e-4,t+s)}function gn(i,t,e,n,s,r,o,a,l){const c=t.createBufferSource();c.buffer=i.noise();const h=t.createBiquadFilter();h.type=o,h.frequency.value=a,h.Q.value=l;const u=t.createGain();return Un(u,n,r,.002,s),c.connect(h),h.connect(u),u.connect(e),c.start(n),c.stop(n+s+.02),c}function tR(i,t,e,n){const s=i.bus(t),r=.16,o=t.createOscillator();o.type="sine",$n(o,e,520,1180,r);const a=t.createGain();Un(a,e,.5,.004,r),o.connect(a),a.connect(s),o.start(e),o.stop(e+r+.02);const l=t.createOscillator();l.type="triangle",$n(l,e,1560,2600,r*.7);const c=t.createGain();Un(c,e,.14,.002,r*.7),l.connect(c),c.connect(s),l.start(e),l.stop(e+r),l.onended=()=>{s.disconnect(),n()}}function eR(i,t,e,n){const s=i.bus(t),r=.14,o=t.createBufferSource();o.buffer=i.noise();const a=t.createBiquadFilter();a.type="bandpass",a.Q.value=1.4,a.frequency.setValueAtTime(3400,e),a.frequency.exponentialRampToValueAtTime(900,e+r);const l=t.createGain();Un(l,e,.42,.001,r),o.connect(a),a.connect(l),l.connect(s),o.start(e),o.stop(e+r+.02),o.onended=()=>{s.disconnect(),n()}}function nR(i,t,e,n){const s=i.bus(t),r=.12,o=t.createOscillator();o.type="sine",$n(o,e,170,60,r);const a=t.createGain();Un(a,e,.55,.001,r),o.connect(a),a.connect(s),o.start(e),o.stop(e+r+.02),gn(i,t,s,e,.03,.22,"highpass",2200,.8),o.onended=()=>{s.disconnect(),n()}}function iR(i,t,e,n){const s=i.bus(t),r=t.createOscillator();r.type="sine",$n(r,e,220,55,.14);const o=t.createGain();Un(o,e,.5,.001,.14),r.connect(o),o.connect(s),r.start(e),r.stop(e+.16);const a=e+.05,l=gn(i,t,s,a,.22,.3,"lowpass",1600,.6);l.playbackRate.setValueAtTime(1,a),l.playbackRate.exponentialRampToValueAtTime(.4,a+.22),l.onended=()=>{s.disconnect(),n()}}function sR(i,t,e,n){const s=i.bus(t),r=.09,o=t.createOscillator();o.type="sine",$n(o,e,900,1500,r);const a=t.createGain();Un(a,e,.26,.003,r),o.connect(a),a.connect(s),o.start(e),o.stop(e+r+.02),o.onended=()=>{s.disconnect(),n()}}function rR(i,t,e,n){const s=i.bus(t),r=[640,860,1180];r.forEach((o,a)=>{const l=e+a*.07,c=.22,h=t.createOscillator();h.type="triangle",h.frequency.setValueAtTime(o,l);const u=t.createGain();Un(u,l,.3,.006,c),h.connect(u),u.connect(s),h.start(l),h.stop(l+c+.02),a===r.length-1&&(h.onended=()=>{s.disconnect(),n()})}),gn(i,t,s,e,.3,.1,"highpass",5e3,.5)}function oR(i,t,e,n){const s=i.bus(t),r=.18,o=t.createOscillator();o.type="sawtooth",$n(o,e,140,50,r);const a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=900;const l=t.createGain();Un(l,e,.4,.002,r),o.connect(a),a.connect(l),l.connect(s),o.start(e),o.stop(e+r+.02),o.onended=()=>{s.disconnect(),n()}}function aR(i,t,e,n){const s=i.bus(t),r=1.1,o=t.createOscillator();o.type="triangle",$n(o,e,320,520,.5);const a=t.createGain();a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(.4,e+.1),a.gain.setValueAtTime(.4,e+.6),a.gain.exponentialRampToValueAtTime(8e-4,e+r),o.connect(a),a.connect(s),o.start(e),o.stop(e+r+.05);const l=t.createOscillator();l.type="sine",l.frequency.setValueAtTime(520*1.5,e);const c=t.createGain();c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(.16,e+.25),c.gain.exponentialRampToValueAtTime(6e-4,e+r*.9),l.connect(c),c.connect(s),l.start(e+.08),l.stop(e+r),gn(i,t,s,e+.05,r-.1,.1,"highpass",4500,.4),o.onended=()=>{s.disconnect(),n()}}function lR(i,t,e,n){const s=i.bus(t),r=1,o=t.createOscillator();o.type="sawtooth",$n(o,e,260,60,r);const a=t.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(1400,e),a.frequency.exponentialRampToValueAtTime(140,e+r);const l=t.createGain();l.gain.setValueAtTime(0,e),l.gain.linearRampToValueAtTime(.42,e+.08),l.gain.exponentialRampToValueAtTime(7e-4,e+r),o.connect(a),a.connect(l),l.connect(s),o.start(e),o.stop(e+r+.05),gn(i,t,s,e,r*.6,.12,"lowpass",600,.6),o.onended=()=>{s.disconnect(),n()}}function cR(i,t,e,n){const s=i.bus(t),o=gn(i,t,s,e,.05,.22,"bandpass",2600,1.2);o.onended=()=>{s.disconnect(),n()}}function hR(i,t,e,n){const s=i.bus(t),r=gn(i,t,s,e,.56,.38,"bandpass",480,1.3),o=t.createOscillator();o.type="triangle",$n(o,e,155,380,.44);const a=t.createGain();Un(a,e,.34,.16,.53),o.connect(a).connect(s),o.start(e),o.stop(e+.55),r.onended=()=>{s.disconnect(),n()}}function uR(i,t,e,n){const s=i.bus(t);gn(i,t,s,e,.16,.22,"highpass",2100,.8);const r=gn(i,t,s,e,.29,.75,"bandpass",1480,10);r.onended=()=>{s.disconnect(),n()}}function fR(i,t,e,n){const s=i.bus(t),r=t.createOscillator(),o=t.createGain();$n(r,e,140,1510,.29),Un(o,e,.35,.19,.45),r.connect(o).connect(s),r.start(e),r.stop(e+.5);const a=gn(i,t,s,e+.22,.68,.44,"bandpass",3280,3);a.playbackRate.exponentialRampToValueAtTime(.35,e+.87),a.onended=()=>{s.disconnect(),n()}}function dR(i,t,e,n){const s=gn(i,t,i.bus(t),e,.48,.57,"bandpass",370,2.8);s.playbackRate.exponentialRampToValueAtTime(.43,e+.45),s.onended=n}function pR(i,t,e,n){const s=gn(i,t,i.bus(t),e,.55,.33,"bandpass",1360,16);s.playbackRate.exponentialRampToValueAtTime(2.8,e+.55),s.onended=n}function mR(i,t,e,n){const s=i.bus(t);Un(s,e,.22,.005,1.19);for(const r of[396,1054,1911]){const o=t.createOscillator();o.frequency.value=r,o.connect(s),o.start(e),o.stop(e+1.2),r===396&&(o.onended=n)}}function gR(i,t,e,n){const s=i.bus(t);gn(i,t,s,e,.061,.31,"bandpass",2400,.84);const r=gn(i,t,s,e,.34,.65,"lowpass",880,1.3);r.playbackRate.setValueAtTime(1.35,e),r.playbackRate.exponentialRampToValueAtTime(.34,e+.26),r.onended=()=>{s.disconnect(),n()}}function vR(i,t,e,n){const s=i.bus(t);gn(i,t,s,e,.31,.22,"bandpass",2400,2).playbackRate.exponentialRampToValueAtTime(.42,e+.28);const o=t.createOscillator(),a=t.createGain();$n(o,e,1450,878,.083),Un(a,e,.084,.008,.48),o.connect(a).connect(s),o.start(e),o.stop(e+.51),o.onended=()=>{s.disconnect(),n()}}function xR(i,t,e,n){const s=i.bus(t);gn(i,t,s,e,.11,.4,"highpass",1900,.9),gn(i,t,s,e+.036,.44,.76,"lowpass",620,2.1);const r=t.createOscillator();$n(r,e,192,48,.28);const o=t.createGain();Un(o,e,.64,.006,.52),r.connect(o).connect(s),r.start(e),r.stop(e+.54),r.onended=n}function _R(i,t,e,n){const s=i.bus(t);gn(i,t,s,e,.065,.39,"highpass",3200,.7);const r=t.createOscillator(),o=t.createGain();r.type="triangle",$n(r,e,390,83,.125),Un(o,e,.56,.003,.2),r.connect(o).connect(s),r.start(e),r.stop(e+.21),r.onended=n}function MR(i,t,e,n){const s=i.bus(t);gn(i,t,s,e,.13,.39,"bandpass",3150,2.4).playbackRate.exponentialRampToValueAtTime(.49,e+.11);const o=t.createOscillator(),a=t.createGain();$n(o,e,980,430,.055),Un(a,e,.29,.002,.16),o.connect(a).connect(s),o.start(e),o.stop(e+.17),o.onended=n}const yR={luna:tR,ember:_R,fern:MR},bR={slice:eR,hit:nR,kill:iR,xp:sR,level:rR,hurt:oR,win:aR,lose:lR,choose:cR,warning:hR,ward:uR,evolve:fR,snort:dR,draw:pR,knell:mR,flare:gR,slam:xR,bloom:vR},hg={calm:24,hit:46,joy:19,resolve:33,cheer:11,shock:45,wink:25,down:52},SR=new Ii({color:5385010,side:ni});function ug(i){const t=[],e=[];for(let r=0;r<=20;r++){const o=r/20,a=.121+.417*o,l=1-(2*o-1)**2,c=.56+(i?.088:-.039)*l,h=.582-.64*a*a,u=.008+.023*Math.pow(l,.6);t.push(a,c+u,h,a,c-u*.75,h);const f=r*2;r&&e.push(f-2,f-1,f,f,f-1,f+1)}const n=new He;n.setAttribute("position",new me(t,3)),n.setIndex(e);const s=new Ne(n,SR);return s.visible=!1,s}function wR(i,t){const e=i.geometry,n=e.getAttribute("position"),s=e.getAttribute("uv"),r=new Be(new Float32Array(n.count*3),3),o=new Be(new Float32Array(n.count*3),3),a=new Be(new Float32Array(n.count*3),3);for(let l=0;l<n.count;l++){const c=n.getX(l),h=n.getY(l),u=n.getZ(l),f=Math.abs(c);if(f<.065||f>.632||u<.235||h<3.5||h>4.22)continue;const d=!t&&s.getX(l)>.9,p=Math.min(1,Math.abs(f-.329)/.206),v=t||d?1:Jt.smoothstep(h,3.52,3.72)*(1-Jt.smoothstep(h,4,4.19))*Jt.smoothstep(f,.068,.14)*(1-Jt.smoothstep(f,.51,.61)),g=3.81+(h-3.83)*(t?.018:d?.17:.08)-h,x=t?-.015:d?.009:0,y=v*(g-.039*(1-p*p)),M=v*(g+.088*(1-p*p));r.setXYZ(l,0,y,x),o.setXYZ(l,0,M,x),c<0&&a.setXYZ(l,0,M,x)}e.morphTargetsRelative=!0,e.morphAttributes.position=[r,o,a],i.updateMorphTargets()}class TR{lids=[];left;right;mouth;cell=-1;relaxed=ug(!1);relaxedRight=this.relaxed.clone();smiling=ug(!0);smilingRight=this.smiling.clone();constructor(t){this.relaxedRight.scale.x=this.smilingRight.scale.x=-1,t.getObjectByName("Head").add(this.relaxed,this.relaxedRight,this.smiling,this.smilingRight),this.left=t.getObjectByName("BrowL"),this.right=t.getObjectByName("BrowR"),t.traverse(e=>{if(!(e instanceof Ne))return;const n=e.material;n.name==="mouth"&&(this.mouth=n.map),(n.name==="face"||n.name==="material")&&(wR(e,n.name==="material"),this.lids.push(e.morphTargetInfluences))})}pose(t,e,n,s=1){const r=t==="joy"||t==="cheer"||t==="hit",o=t==="wink",a=r||o?e:0,l=o?a*s:0;for(const u of this.lids)u[0]=n*(1-a),u[1]=a-l,u[2]=l;this.relaxed.visible=this.relaxedRight.visible=n>.76&&a<.2,this.smiling.visible=a-l>.75,this.smilingRight.visible=a>.75;const c=(t==="resolve"?-.36:t==="down"||t==="hit"?.29:0)*e;this.left.rotation.z=c,this.right.rotation.z=-c;const h=e>.3?hg[t]:hg.calm;h!==this.cell&&(this.cell=h,this.mouth.offset.set(h%8/8,(Math.floor(h/8)-3)/8-(h===24?0:.006)))}}const Za=2,se=Jt.smoothstep,ER=new xi,fg=new cn;class On{saved=new cn;active=!1;joint;constructor(t,e){this.joint=t.getObjectByName(e)}turn(t,e,n){this.active||this.saved.copy(this.joint.quaternion),this.active=!0,fg.setFromEuler(ER.set(t,e,n)),this.joint.quaternion.premultiply(fg)}restore(){this.active&&(this.joint.quaternion.copy(this.saved),this.active=!1)}}class AR{face;spine;head;right;left;elbow;wrist;wand;thigh;tail;lock;calf;brim;wings;scarf;entrance=0;pose="calm";start=-1/0;duration=0;expression="calm";witch;constructor(t,e){this.witch=e,this.face=new TR(t),this.spine=new On(t,"Spine"),this.head=new On(t,"Head"),this.right=new On(t,"UpperArmR"),this.left=new On(t,"UpperArmL"),this.elbow=new On(t,"ForearmR"),this.wrist=new On(t,"HandR"),this.wand=new On(t,"GripL"),this.thigh=new On(t,"ThighR"),this.tail=new On(t,"HairTipL"),this.lock=new On(t,"HairTipR"),this.calf=new On(t,"ShinR"),e==="luna"&&(this.brim=new On(t,"Hat")),e==="ember"&&(this.scarf=new On(t,"Scarf")),e==="fern"&&(this.wings=[new On(t,"FanL"),new On(t,"FanR")])}restore(){this.spine.restore(),this.head.restore(),this.right.restore(),this.left.restore(),this.elbow.restore(),this.wrist.restore(),this.wand.restore(),this.thigh.restore(),this.tail.restore(),this.lock.restore(),this.calf.restore(),this.brim?.restore(),this.scarf?.restore(),this.wings?.[0].restore(),this.wings?.[1].restore()}fan(t,e){this.wings&&(this.wings[0].turn(0,t,e),this.wings[1].turn(0,-t,-e))}react(t,e,n){this.pose=t,this.start=e,this.duration=n}salute(t,e){this.right.turn(-1.56*t+.42*e,-.34*t+.18*e,-.74*t-.06*e),this.elbow.turn(-.72*t-.08*e,.19*t+.29*e,-.45*t+.47*e),this.wrist.turn(-.36*t-.05*e,.36*t-.15*e,.13*t-.12*e)}poseForPlayer(t){const e=se(t,0,.14)*(1-se(t,.14,.36)),n=se(t,.09,.45)*(1-se(t,1.35,1.86)),s=n*se(t,.54,.82),r=n-s,o=Math.sin((t-.49)*9)*s;if(this.spine.turn(.1*e-.032*s,-.042*n,-.055*r+.031*s),this.tail.turn(.16*n,0,.15*s+.05*o),this.lock.turn(.12*n,0,-.16*s-.06*o),this.witch==="luna")this.right.turn(-.47*r-.02*s,.62*r-.33*s,-.71*r-.91*s),this.elbow.turn(-.33*r-.42*s,-.2*r-.05*s,.93*r+.73*s),this.wrist.turn(.45*s,-.46*r-.13*s,-.44*s+.09*o),this.head.turn(.06*r-.04*s,-.17*r,.11*r+.16*s),this.brim?.turn(.07*e,-.13*s,-.094*s),this.thigh.turn(-.14*s,0,-.2*s),this.calf.turn(.82*s+.07*o,0,0);else if(this.witch==="ember")this.salute(n,s),this.right.turn(-.12*r-.29*s,-.029*n,.05*n),this.wrist.turn(0,.36*n,.06*n),this.head.turn(.16*n,.03*n,.25*n-.04*o),this.scarf?.turn(.22*n,-.23*s,.21*o),this.left.turn(-.17*s,-.09*n,-.26*n),this.wand.turn(-.19*s,0,.14*n),this.thigh.turn(-.12*r,0,-.071*n),this.calf.turn(.36*r,0,0);else{this.right.turn(-.42*r-.47*s,.34*r-.04*s,-.42*r-.27*s),this.elbow.turn(-.19*r+.25*s,.22*r-.15*s,.1*r+.12*s),this.wrist.turn(-.59*r+.62*s,.21*r-.42*s,-.21*r-.29*s),this.wrist.turn(.85*s,-.035*s,.02*s),this.right.turn(.075*s,0,-.024*s);const a=s*(1-se(t,1.12,1.58));this.head.turn(.08*r+.18*a-.04*o,-.13*r-.32*a,.09*r-.23*a),this.fan(.35*r-.09*s+.15*o,-.12*r+.11*s)}}animate(t,e,n=1/0){const s=t%8.6,r=t-this.start,o=e&&n<Za,a=s-2.12,l=e&&a>0&&s<2.92&&(n<a||n-a>=Za);let c=l?"wink":r<this.duration?this.pose:"calm",h=l?se(s,2.12,2.27)*(1-se(s,2.74,2.92)):se(r,0,.06)*(1-se(r,this.duration-.15,this.duration));const u=o?se(n,0,.18)*(1-se(n,1.68,Za)):0,f=l?h*(1-u):0;let d=1;o&&u>.01&&(h=u,this.witch==="luna"?(c=n<.56?"shock":"wink",c==="wink"&&(h*=se(n,.56,.67))):this.witch==="ember"?(c=n<.62?"cheer":"wink",d=se(n,.62,.76)):(c="joy",h*=1-se(n,.55,.7)+se(n,1.32,1.5)));const p=Math.min(Math.abs(s-1.08),Math.abs(s-4.91),Math.abs(s-5.17),Math.abs(s-7.77));if(this.expression=h>.3?c:"calm",this.face.pose(c,h,(1-u)*(1-se(p,.012,.088)),d),this.scarf){const v=t*(e?3.3:8.4);this.scarf.turn(-.09+.09*Math.cos(v),.16*Math.sin(v*.63),.1*Math.sin(v))}if(this.wings){const v=t*(e?3.8:7.9);this.fan(.05+.18*Math.sin(v),.053*Math.cos(v))}if(e){const v=Math.sin(t*2.3);if(this.witch==="ember")this.left.turn(-.283,.088,.031+v*.045),this.wand.turn(-.173,-.191,-.139+.05*v),this.right.turn(-.687,-.038,.752-f*.29),this.elbow.turn(.065,.246,-.053+f*.87),this.wrist.turn(.196,1.209-f*.6,-.555+f*.43);else if(this.witch==="fern"){const m=f;this.left.turn(-.14,.22,.08+.06*v),this.wand.turn(-.42+.04*v,.06,-.425+.065*m),this.right.turn(-.39-.13*m,-.07,.22),this.elbow.turn(-.855,.041,.605),this.wrist.turn(.232,.036,.457),this.head.turn(-.04,-.13,.14-.18*m),this.spine.turn(.146*m,-.045,-.058)}else this.right.turn(-.69,.17,.29),this.left.turn(-.08,-.21,.02);this.spine.turn(.014*v,0,.021*v),this.tail.turn(.029*v,0,.081*Math.sin(t*2.3-.54)),this.lock.turn(-.023*v,0,.066*Math.sin(t*2.3-.88)),this.brim?.turn(.032*Math.sin(t*2.3-.41),0,0)}if(o&&this.poseForPlayer(n),l)this.head.turn(-.04*f,0,.16*f);else{if(o)return;c==="hit"?(this.spine.turn(-.21*h,0,-.08*h),this.head.turn(-.08*h,0,.12*h)):(c==="joy"||c==="wink")&&this.head.turn(-.055*h,0,.09*h)}}cast(t,e,n,s){if(this.witch==="luna")return;const r=se(e,0,n*.55)*(1-se(e,n*.55,n)),o=se(e,n*.58,n)*(1-se(e,n,1)),a=s*(o-r*.62);if(this.witch==="fern"){const l=t===1,c=s*r;if(this.fan(.19*c-.16*a,(t===2?.2:.069)*a),t===2){const h=s*se(e,.05,n)*(1-se(e,n,1));this.spine.turn(-.22*h,-.48*r*s,.16*h),this.head.turn(.15*h,.34*r*s,-.19*h),this.right.turn(-.36*h,0,.54*h),this.wrist.turn(0,.57*h,-.36*h)}this.left.turn((l?.49:-.22)*a,.16*a,(l?-.43:.37)*a),this.wand.turn((l?-.58:.39)*a,.21*a,(l?-.46:.54)*a),this.right.turn(-.29*c,.22*c,(l?-.71:.43)*a),this.elbow.turn(-.27*a,.17*a,.43*c);return}if(t===2){const l=s*se(e,n,n+.1)*(1-se(e,n+.1,1));this.scarf?.turn(.18*a-.28*l,.27*l,0),this.spine.turn(.16*a-.54*l,.26*a,-.12*l),this.head.turn(.23*l,-.14*a,.08*a),this.left.turn(-.52*a-.37*l,.24*a,.3*a),this.wand.turn(.71*a,0,-.17*a),this.right.turn(-.13*a,0,-.44*a)}else{const l=t?-a:a;this.scarf?.turn(.1*a,-.28*l,0),this.spine.turn(.04*a,.25*l,.11*l),this.head.turn(0,-.16*l,-.09*l),this.left.turn(-.16*a,.37*l,.25*l),this.wand.turn(.33*a,0,.49*l),this.right.turn(.21*a,-.29*l,-.23*l)}}celebrate(t){this.entrance=Math.atan2(Math.sin(t),Math.cos(t))}victory(t,e){const n=se(e,.03,.42),s=se(e,.19,.41)*(1-se(e,.41,.56)),r=Jt.clamp((e-.48)/.67,0,1),o=4*r*(1-r),a=se(e,.45,1.12),l=se(e,1.09,1.2)*(1-se(e,1.2,1.43)),c=se(e,1.22,1.58),h=c*Math.sin((e-1.56)*15)*Math.exp(-Math.max(0,e-1.8)*2.7),u=Math.sin(Math.max(0,e-1.16)*17)*Math.exp(-Math.max(0,e-1.16)*4);if(t.rotation.y=this.entrance*(1-n)+Math.PI*2*a-.18*c,t.position.y=.62*o,t.scale.y=t.scale.x*(1-.072*s-.09*l+.028*u),this.spine.turn(.29*s-.14*o+.25*l,.12*o,-.08*c),this.head.turn(.16*s-.1*o+.15*l-.08*c,.13*c,.105*c+.09*u),this.brim?.turn(.14*u,0,.16*o),this.witch==="ember"){const v=se(e,1.26,1.52)*(1-se(e,1.7,2.14));this.scarf?.turn(.11*o-.28*l,.48*o,.18*u),this.left.turn(-.38*s,.26*c,.86*o+.68*c+.66*v),this.wand.turn(.2*o+.1*c+.3*v-.14*u,-.66*o-.7*c,.77*o+.48*c+.83*v),this.right.turn(-.31*s-.69*c,-.04*c,-1.41*o+.75*c),this.elbow.turn(.065*c,.25*c,-.05*c),this.wrist.turn(.2*c,1.2*c,-.56*c),this.salute(c,se(e,1.67,1.95))}else if(this.witch==="fern"){const v=se(e,1.32,1.73)*(1-se(e,1.82,2.32));this.fan(.4*s-.23*o+.35*v,.24*o-.14*v),this.spine.turn(.39*v,-.17*c,.13*c),this.head.turn(-.06*c,.09*c,-.14*c),this.right.turn(-.39*c,-.07*c,-1.24*o+.22*c),this.elbow.turn(-.85*c,.04*c,.61*c),this.wrist.turn(.23*c,.04*c,.46*c),this.right.turn(-.39*c,-.04*c,-.29*c),this.elbow.turn(.25*c,-.15*c,.12*c),this.wrist.turn(1.47*c,-.45*c,-.27*c),this.left.turn(-.36*s,.18*c,.47*o+.31*c+.11*v),this.wand.turn(-.55*c,-.32*c,.07*c-.38*v),t.scale.y*=1-.064*v}else this.right.turn(-.36*s-.27*c,0,-.93*o-1.08*c+.06*h),this.elbow.turn(-.16*c,0,1.09*c-.26*h),this.wrist.turn(0,.93*c,.19*c-.25*h),this.left.turn(-.44*s,-.15*c,.48*o+.21*c),this.wand.turn(.5*c-.21*u,-.05*c,-.18*c);const f=(this.witch==="fern"?.34:1)*se(e,1.28,1.64)*(1-se(e,2.04,2.42));this.thigh.turn(-.22*f,0,-.16*f),this.calf.turn(1.02*o+.95*f,0,0),this.tail.turn(.36*o-.23*u,0,.48*o-.13*f),this.lock.turn(.24*o-.17*u,0,.33*o+.16*f);const d=e<.42?"shock":e<1.27?"joy":this.witch==="fern"?e<2.09?"joy":"calm":e<1.77?"cheer":"wink",p=this.witch==="ember"?1:1-se(e,2.26,2.5);this.expression=d,this.face.pose(d,p,0,se(e,1.77,1.9))}}const Ca=Jt.smoothstep,RR=new Path2D("M0 19C-5 14 -21 5 -21 -7C-21 -20 -7 -23 0 -13C7 -23 21 -20 21 -7C21 5 5 14 0 19Z"),CR=new Path2D("M-18 -6C-18 -17 -6 -20 0 -9Q9 -19 16 -10Q5 -8 -1 3Q-9 -2 -16 0Z"),LR=new Path2D("M15 0Q23 0 34 -14Q36 -5 30 -1L33 -1Q32 4 26 5L29 6Q28 11 18 10L12 6Z"),PR=new Path2D("M0 -27L6 -8L21 -17L12 -3L30 2L10 7L17 20L3 12L-3 29L-7 11L-22 17L-13 3L-29 -1L-10 -6L-16 -21L-4 -12Z"),zh=new Path2D("M1 -20Q3 -3 17 0Q3 3 -1 21Q-3 4 -18 0Q-3 -3 1 -20Z"),IR=new Path2D("M1 3Q8 -17 23 -21C29 -23 26 -5 17 0Q24 9 12 17Q8 20 1 3Z"),NR=new Path2D("M3 1Q10 -13 22 -17Q22 -5 15 -2ZM5 3Q19 0 15 9Q10 18 5 3Z"),DR=new Path2D("M8 -4Q13 -12 20 -14Q18 -9 8 -4M7 5Q17 1 13 8Q11 12 7 5"),UR=new Path2D("M0 3Q-1 -9 -7 -10M0 3Q1 -9 7 -10"),kR=new Path2D("M0 -11Q5 -14 7 -9Q9 0 0 12Q-9 0 -7 -9Q-5 -14 0 -11"),sx={luna:"#ff6495",ember:"#ff973d",fern:"#ffaca0"},rx={luna:.62,ember:.45,fern:.68},mc=new I,Zu=new I;function vl(i,t,e,n){i.strokeStyle=n,i.stroke(t),i.fillStyle=e,i.fill(t)}function FR(i,t){i.rotate(-.16+.14*Math.sin(7*t));for(let e=-1;e<=1;e+=2)i.save(),i.scale(e,1),i.rotate(.18*Math.sin(15*t)),vl(i,LR,"#fff5da","#d67e71"),i.restore();vl(i,RR,"#db245d","#ffe396"),i.fillStyle="#ff81a1",i.fill(CR),i.fillStyle="#fff9dd",i.beginPath(),i.ellipse(-11,-11,4,2.4,-.48,0,Math.PI*2),i.fill(),i.translate(10,-5),i.scale(.35,.38),i.fill(zh)}function OR(i,t){i.rotate(.83*t-.32),vl(i,PR,"#ff6533","#ffcc5b"),i.rotate(-1.2*t),vl(i,zh,"#fffbd2","#ffad2a")}function zR(i,t){i.rotate(-.22+.34*Math.sin(7*t));for(let e=-1;e<=1;e+=2)i.save(),i.scale(e*(.74+.26*Math.cos(t*22)),1),vl(i,IR,"#74234e","#ffe7a1"),i.fillStyle="#ff8b84",i.fill(NR),i.fillStyle="#c1fff1",i.fill(DR),i.restore();i.strokeStyle="#fff6b0",i.lineWidth=1.7,i.stroke(UR),i.beginPath(),i.ellipse(0,2,2.1,6.5,0,0,Math.PI*2),i.fillStyle="#ffe999",i.fill()}const BR={luna:FR,ember:OR,fern:zR};function HR(i,t,e,n){const s=1-(1-Math.min(1,e*2.5))**3;for(let r=0;r<11;r++){const o=r*2.39996+.39*e,a=(32+r%4*6)*s,l=Math.max(0,Math.sin(e*6.5-r*.71)),c=t==="fern"&&r%3===0,h=(c?.4:.085+.21*l)*(1-n)*s;i.save(),i.translate(Math.cos(o)*a,Math.sin(o)*a+(c?105*e*e:-e*8)),i.scale(h,h),i.fillStyle=r%2?"#fff5bb":sx[t],c&&i.rotate(o+6*e),i.fill(c?kR:zh),i.restore()}}function GR(i,t){for(let e=1;e<=5;e++){const n=(.33-.04*e)*Ca(t,.04*e,.04*e+.14);i.save(),i.translate(6*e+13*Math.sin(5*t-e*.6),e*16),i.scale(n,n),i.fillStyle=e%2?"#ffadc6":"#fff2bd",i.fill(zh),i.restore()}}function VR(i,t,e,n,s,r,o){const a=o-rx[t],l=t==="ember",c=t==="fern",h=l?.83:1.28;if(a<=0||a>=h)return;const u=Ca(a,h-.38,h);l?mc.set(-.49,1.28,.77).applyMatrix4(n.matrixWorld).project(s):mc.set(-.09,c?.32:.21,-.035).applyMatrix4(e.matrixWorld).project(s);let f=(1+mc.x)*innerWidth*.5,d=(1-mc.y)*innerHeight*.5;if(l){const m=Ca(a,.05,.45);f-=r*.35*m,d-=r*(.07+.19*m+.12*u)}else{Zu.set(0,.28,.55).applyMatrix4(n.matrixWorld).project(s);const m=Ca(a,c?.26:.12,.66),g=c?.67+.08*Math.sin(9*a):.81+.08*Math.cos(6*a),x=c?.25+.13*Math.sin(7*a):.38;f=Jt.lerp(f,(1+Zu.x)*innerWidth*.5-g*r,m),d=Jt.lerp(d-.11*r,(1-Zu.y)*innerHeight*.5-x*r,m),d-=(u*.32+(c?.04:.12)*Math.sin(a*3.5))*r}const p=r/148*(l?.73:c?.95:.88);i.save(),i.translate(f,d),i.scale(p,p),i.lineJoin="round",i.lineWidth=3.4,i.globalAlpha=1-u,HR(i,t,a,u),t==="luna"&&GR(i,a);const v=Ca(a,0,.15)*(1+.2*Math.sin(a*20-1.5)*Math.exp(-a*3))*(1-u*.72);i.scale(v,v),i.shadowColor=sx[t],i.shadowBlur=8*p,BR[t](i,a),i.restore()}const WR=""+new URL("daybreak-i7T-yWTK.svg",import.meta.url).href,ox=new Ch().load(WR);ox.colorSpace=on;const dh=new at,ax=new at,ph=new Ii({map:ox,transparent:!0,depthTest:!1,depthWrite:!1}),Ko=new Ne(new ci(2,2),ph);Ko.frustumCulled=!1;Ko.renderOrder=1e3;Ko.visible=!1;ph.onBeforeCompile=i=>{i.uniforms.stageCenter={value:dh},i.uniforms.stageScale={value:ax},i.vertexShader=`uniform vec2 stageCenter;
    uniform vec2 stageScale;
    varying vec2 vMapUv;
    void main() {
      vMapUv = (uv - stageCenter) * stageScale + .5;
      gl_Position = vec4(position.xy, 0., 1.);
    }`};function $R(i,t,e,n,s){const r=Jt.smootherstep(s,1.75,2.5),o=e>t,a=o?.5:.5-.25*r,l=o?.5-.211*r:.5;dh.set(a,1-l),ax.set(t/(10*n),e/(5*n)),ph.opacity=Jt.smoothstep(s,.58,1.14),Ko.visible=ph.opacity>0,i.setViewOffset(t,e,t*(.5-a),e*(.5-l),t,e)}const XR=2*Math.PI,qR=["#fff4c4","#ffbd65","#ff8e90","#fbe4fd"];function ZR(i,t,e,n,s){const r=Math.min(e,n);i.save(),i.translate(e*dh.x,n*(1-dh.y));for(let o=0;o<76;o++){const a=o*.618034%1,l=t-.56-a*.77;if(l<=0)continue;const c=o*2.39996,u=(1-(1-Math.min(1,l*1.7))**3)*(.3+.45*(o*.376%1)),f=Math.cos(c)*u*e,d=Math.sin(c)*u*n-.18*n+(l-.3)**2*.14*n,p=Jt.smoothstep(Math.abs(f)/r,.13,.26),v=Math.max(1.9,r*.006)*(1+a);i.save(),i.translate(f,d),i.globalAlpha=s*p*Math.min(1,l*7,Math.max(0,(2.3-l)*2)),i.fillStyle=qR[o%4],o%3===0?(i.scale(v,v),i.beginPath(),i.moveTo(0,-2.8),i.quadraticCurveTo(.1,-.17,1.7,0),i.quadraticCurveTo(.1,.17,0,2.8),i.quadraticCurveTo(-.1,.17,-1.7,0),i.quadraticCurveTo(-.1,-.17,0,-2.8),i.fill()):(i.rotate(c+l*4),i.beginPath(),i.ellipse(0,0,v*.78*Math.abs(Math.cos(c+l*6)),v*1.65,0,0,XR),i.fill()),i.restore()}i.restore()}const YR=`<svg viewBox="0 0 400 165" role="img" aria-label="Midnight Coven" class="wordmark">
  <defs>
    <linearGradient id="moon-metal" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#ffedb1"/><stop offset=".48" stop-color="#e69859"/><stop offset="1" stop-color="#ffa787"/>
    </linearGradient>
    <linearGradient id="moon-type" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#fff9dc"/><stop offset=".57" stop-color="#ffedbb"/><stop offset="1" stop-color="#ffc682"/>
    </linearGradient>
    <path id="mc-ray" d="M0-12Q1-1 8 0Q1 1 0 12Q-1 1-8 0Q-1-1 0-12"/>
    <g id="mc-wing" fill="none" stroke="#e4a572" stroke-linecap="round">
      <path d="M19 104Q36 132 96 122L72 116Q45 121 19 104Z" fill="#d38461" stroke="none"/>
      <path d="M46 123Q79 140 113 124M48 128Q53 140 62 137C69 134 60 129 60 134M73 132Q85 134 99 131"/>
      <path d="M99 127L107 122L117 123L108 127Z" fill="#ffdd8a"/>
      <path d="M65 128V147" stroke-width=".8"/><use href="#mc-ray" transform="translate(65 146) scale(.52)" fill="#fcb27b"/>
      <path d="M38 114Q26 99 19 102Q24 112 38 114M44 117Q32 119 30 124Q38 125 44 117" fill="#f7be84"/>
    </g>
  </defs>
  <g fill="url(#moon-metal)" transform="translate(-3 -13)">
    <path d="M228 9A44 44 0 1 0 249 73C192 97 167 24 228 9Z" stroke="#6e3741" stroke-width="2"/>
    <path d="M219 13A41 41 0 0 0 171 61Q174 23 219 13" fill="#fff2b3"/>
    <path d="M221 15L225 33L239 39L225 43L220 62L216 43L202 39L216 34Z" fill="#ef6380"/>
    <use href="#mc-ray" x="220" y="39" fill="#fff6b7"/>
    <path d="M78 52Q107 24 157 35C170 39 148 47 149 36Q152 26 179 26M250 33C272 42 250 48 249 39Q244 23 325 48" stroke="#f4b574" fill="none"/>
    <use href="#mc-ray" x="112" y="32"/><use href="#mc-ray" x="300" y="36"/>
    <use href="#mc-ray" transform="translate(137 22) scale(.45)"/><use href="#mc-ray" transform="translate(278 25) scale(.42)"/>
  </g>
  <g text-anchor="middle" font-family="'Cormorant Garamond',serif" font-weight="600">
    <text x="199" y="103" font-size="89" textLength="355" lengthAdjust="spacingAndGlyphs" stroke-linejoin="round" stroke="#24112f" stroke-width="9" paint-order="stroke" fill="#773645">Midnight</text>
    <text x="199" y="100" font-size="89" textLength="355" lengthAdjust="spacingAndGlyphs" fill="url(#moon-type)" stroke="#ffedbe" stroke-width=".48">Midnight</text>
    <text x="203" y="137" font-size="28" letter-spacing="8" fill="#ffedb6" stroke="#24112f" stroke-width="4" paint-order="stroke">COVEN</text>
    <use href="#mc-wing"/><use href="#mc-wing" transform="translate(400 0) scale(-1 1)"/>
    <path d="M136 144Q191 144 200 151Q209 144 264 144Q216 147 200 156Q184 147 136 144" fill="#f4ac6e"/>
    <use href="#mc-ray" transform="translate(200 152) scale(.8)" fill="#fff1bf"/>
  </g>
</svg>`,KR=`<svg class="clock-ribbon" viewBox="0 0 108 84" aria-hidden="true" preserveAspectRatio="none">
  <path d="M8 -6H100L98 52L85 51L82 61L54 70L26 61L23 51L10 52Z" fill="#20142f" stroke="#422035" stroke-width="3"/>
  <path d="M11 -6H97L95 49L84 48L80 58L54 67L28 58L24 48L13 49Z" fill="#481f43" stroke="#e9a357" stroke-width="1.6"/>
  <path d="M16 -6H92L91 44L81 44L77 54L54 62L31 54L27 44L17 44Z" fill="#241431" stroke="#a56a5c" stroke-width=".8"/>
  <path d="M27 54L54 62L81 54L54 66Z" fill="#ffd583"/>
  <path d="M54 53L58 63L67 65L58 68L54 81L50 68L41 65L50 63Z" fill="#fcca77" stroke="#5a3345"/>
  <path d="M54 57L56 65L54 74L52 65Z" fill="#fff0bb"/>
  <path d="M9 37L13 41L17 37L13 32ZM99 37L95 41L91 37L95 32Z" fill="#ffce78"/>
</svg>`,dg=`<svg class="compass" viewBox="0 0 68 68" aria-hidden="true">
  <path d="M5 34L0 38L7 41L3 47L12 46Q24 67 53 52L62 55L59 46L67 42L62 37L65 32L58 29Q55 8 36 5L28 1L22 7L14 6L13 12L4 15L8 20ZM32 6a26 26 0 1 0 .01 0Z" fill-rule="evenodd" fill="#2e1936" stroke="#ba7149"/>
  <circle cx="32" cy="32" r="26.5" stroke="#ffe596" fill="none" stroke-width="2.3"/>
  <path d="M9 34A24 24 0 0 0 52 45Q34 62 12 38Z" fill="#faac50"/>
  <path d="M17 49C18 55 26 61 32 54C38 61 46 55 47 49L34 52L32 50L30 52Z" fill="#a93959" stroke="#f7b961"/>
  <path d="M32 45L35 52L41 54L35 56L32 66L29 56L23 54L29 52Z" fill="#ffeea6" stroke="#a45b47"/>
  <path d="M32 50L34 54L32 60L30 54Z" fill="#ee5464"/>
</svg>`,yt="#2b1333",QR="#f9e9c6",_a="#38213d",Yu="#241023",nn="#932743",xr="#5c1529",so="#c84f6e",ro="#1d1028",_r="#3a2548",ke="#c99a4a",Zn="#8a641f",Ce="#f3d68c",Tn="#33c9d4",Ma="#1b8891",te="#b4f4f0",Gi="#fff6da",Et=(i,t,e,n=Gi)=>`<path d="M${i} ${t-4*e}Q${i+e} ${t-e} ${i+4*e} ${t}Q${i+e} ${t+e} ${i} ${t+4*e}Q${i-e} ${t+e} ${i-4*e} ${t}Q${i-e} ${t-e} ${i} ${t-4*e}Z" stroke="${Zn}" stroke-width=".9" fill="${n}"/>`,Fe='<svg viewBox="-5 -5 74 74" aria-hidden="true">',rd={afterglow:`${Fe}
<path fill="${_r}" stroke="${yt}" stroke-width="2.8" d="M9 27Q14 6 40 5Q24 15 24 25Q30 40 58 34Q40 51 18 42Z"/>
<path d="M11 26Q18 9 34 8Q15 24 27 33Q36 40 50 38Q21 51 11 26" fill="${Ce}"/>
<path d="M29 30 9 48M33 31 25 56M38 34 47 51" fill="none" stroke="${yt}" stroke-width="6" stroke-linecap="round"/>
<path d="M29 30 9 48M33 31 25 56M38 34 47 51" fill="none" stroke="#ef729a" stroke-width="2.7"/>
<g stroke="${yt}" stroke-width="1.7" stroke-linejoin="round">${Et(9,48,2.3,Ce)}${Et(25,55,2.8,Gi)}${Et(47,51,2.2,Ce)}${Et(41,18,3.2,"#f66797")}${Et(56,10,1.25,Gi)}</g>
${Et(41,18,1.41)}
</svg>`,flashpoint:`${Fe}
<path d="M8 18 23 23 17 4Q30 9 34 19L45 3 43 23 59 15 51 33 63 39 44 44 52 58 33 51 19 61 20 47 3 49 12 36 1 30 13 29Z" fill="#de3f26" stroke="${yt}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M12 27 25 31 22 13 34 25 41 13 40 30 54 24 46 34 54 38 39 39 43 51 34 45 25 54 24 42 10 44 19 36Z" fill="#ffad3f"/>
<circle cx="32" cy="34" r="13" fill="${ro}" stroke="${yt}" stroke-width="2.7"/>
<path d="M24 28 32 24 41 29 40 39 32 44 24 39Z" fill="${nn}" stroke="${Ce}" stroke-width="2"/>
${Et(32,34,2.2,Gi)}${Et(11,10,1.34,nn)}${Et(58,50,1.2,nn)}
</svg>`,quickbloom:`${Fe}
<path d="M32 61Q3 54 4 26Q17 26 33 47Q44 24 61 22Q62 51 32 61Z" fill="#247867" stroke="${yt}" stroke-width="2.5"/>
<path fill="none" d="M10 33 32 57 55 30M47 40 56 38M24 50 12 46" stroke="#9adba1" stroke-width="2.2"/>
<circle cx="32" cy="27" r="22" fill="${Ce}" stroke="${yt}" stroke-width="2.2"/>
<circle cx="32" cy="27" r="18" fill="#267d77" stroke="${yt}" stroke-width="2.2"/>
<g stroke="${yt}" stroke-width="1.8" fill="#ffa69d">${[0,72,144,216,288].map(i=>`<path d="M32 26Q17 15 32 4Q47 15 32 26" transform="rotate(${i} 32 27)"/>`).join("")}</g>
<path fill="none" stroke="${yt}" stroke-linecap="round" stroke-width="4.5" d="M32 13V27L42 32"/>
<circle cx="32" cy="27" r="4" fill="${Ce}" stroke="${yt}" stroke-width="1.9"/>
</svg>`,slice:`${Fe}
<g transform="rotate(-24 32 32)">
<path d="M14 10 C8 8 6 16 10 18 C4 24 2 36 10 46 C20 56 38 54 46 44 C34 50 18 44 14 32 C11 23 18 14 26 12 C21 8 17 9 14 10Z" fill="${nn}" stroke="${yt}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M12 16 C8 24 8 34 14 42 C11 32 12 23 18 16Z" fill="${xr}"/>
<path d="M18 13 C28 11 36 18 40 28 C35 20 27 15 19 16Z" fill="${so}"/>
<path d="M44 42 L50 48 L45 50 L41 46Z" fill="${ke}" stroke="${yt}" stroke-width="2"/>
<path d="M46 44 L50 48" stroke="${Ce}" stroke-width="1.6"/>
</g>
<path d="M49 9Q38 29 18 33Q40 32 49 9" fill="${ke}"/>
${Et(50,10,2.4)}
${Et(22,50,1.8,te)}
</svg>`,return:`${Fe}
<path d="M22 8C56 0 69 46 44 55M43 55C6 68-4 17 22 8Z" fill="none" stroke="${Zn}" stroke-width="1.7" stroke-dasharray="1 4" stroke-linecap="round"/>
<g transform="translate(12 8) rotate(14)">
<path d="M18 4 A11 11 0 1 0 18 24 A8 8 0 1 1 18 4Z" fill="${nn}" stroke="${yt}" stroke-width="2.4"/>
<path d="M17 6A8 8 0 0 0 17 21 A5.5 5.5 0 0 1 17 6Z" fill="${so}"/>
<path d="M4 14L-6 10M4 14L-7 16M4 14L-5 19" stroke="${ke}" stroke-width="2" stroke-linecap="round"/>
</g>
<g transform="translate(52 56) rotate(-166)">
<path d="M18 4 A11 11 0 1 0 18 24 A8 8 0 1 1 18 4Z" fill="${Tn}" stroke="${yt}" stroke-width="2.4"/>
<path d="M17 6A8 8 0 0 0 17 21 A5.5 5.5 0 0 1 17 6Z" fill="${te}"/>
<path d="M4 14L-6 10M4 14L-7 16M4 14L-5 19" stroke="${ke}" stroke-width="2" stroke-linecap="round"/>
</g>
${Et(34,12,1.3)}
${Et(52,44,1.6,te)}
</svg>`,volley:`${Fe}
<g transform="translate(32 54)">
<path d="M0 0 L-5 -38 L2 -30 L7 -40 L0 0Z" fill="${Tn}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M0 0 L2 -30 L-2 -24Z" fill="${Ma}"/>
<path d="M0 0 L-18 -30 L-9 -24 L-7 -34 L0 0Z" fill="${nn}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round" transform="rotate(-8)"/>
<path d="M0 0 L22 -28 L12 -22 L12 -32 L0 0Z" fill="${nn}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round" transform="rotate(8)"/>
<path d="M0 0 L-9 -24 L-5 -20Z" fill="${so}" transform="rotate(-8)"/>
<path d="M0 0 L12 -22 L7 -18Z" fill="${so}" transform="rotate(8)"/>
<path d="M-6 2 Q0 -6 6 2 Q0 8 -6 2Z" fill="${ke}" stroke="${yt}" stroke-width="2"/>
</g>
${Et(16,10,2,te)}
${Et(48,14,2.3)}
${Et(32,6,1.6,te)}
</svg>`,loom:`${Fe}
<path d="M32 6 L56 32 L32 58 L8 32Z" fill="${_a}" stroke="${ke}" stroke-width="3.6" stroke-linejoin="round"/>
<path d="M32 6 L56 32 L32 32Z" fill="${_r}" opacity="0.45"/>
<path d="M8 32 L32 32 L32 58Z" fill="${Yu}" opacity="0.4"/>
<path d="M16 34 L28 46 M36 22 L50 30 M22 20 L42 44" stroke="${Tn}" stroke-width="2.2" stroke-linecap="round" opacity="0.9"/>
${Et(32,6,1.7,Ce)}
${Et(56,32,1.7,Ce)}
${Et(32,58,1.7,Ce)}
${Et(8,32,1.7,Ce)}
${Et(16,34,1.8,Gi)}
${Et(28,46,1.8,Gi)}
${Et(36,22,1.8,Gi)}
${Et(50,30,1.8,Gi)}
${Et(22,20,1.8,Gi)}
${Et(42,44,1.8,Gi)}
</svg>`,nova:`${Fe}
<g>
<path d="M32 4L37 24L32 32L27 24Z" fill="${nn}" stroke="${yt}" stroke-width="2"/>
<path d="M60 32L40 37L32 32L40 27Z" fill="${ke}" stroke="${yt}" stroke-width="2"/>
<path d="M32 60L27 40L32 32L37 40Z" fill="${nn}" stroke="${yt}" stroke-width="2"/>
<path d="M4 32L24 27L32 32L24 37Z" fill="${ke}" stroke="${yt}" stroke-width="2"/>
<path d="M14 14L26 25L32 32L24 27Z" fill="${xr}" stroke="${yt}" stroke-width="1.8"/>
<path d="M50 14L38 25L32 32L40 27Z" fill="${Zn}" stroke="${yt}" stroke-width="1.8"/>
<path d="M50 50L38 39L32 32L40 37Z" fill="${xr}" stroke="${yt}" stroke-width="1.8"/>
<path d="M14 50L26 39L32 32L24 37Z" fill="${Zn}" stroke="${yt}" stroke-width="1.8"/>
</g>
<circle cx="32" cy="32" r="10.5" fill="${Tn}" stroke="${yt}" stroke-width="2.4"/>
<path d="M32 22.5 L37 30 L32 36 L27 30Z" fill="${te}"/>
<path d="M27 37A9 9 0 0 1 24 29Z" fill="${Ma}"/>
${Et(50,50,2)}
${Et(14,50,1.8,te)}
${Et(14,14,1.8,te)}
</svg>`,meteor:`${Fe}
<g transform="rotate(32 32 32)">
<path d="M30 2C20 18 8 26 6 42C14 36 20 32 24 36C20 48 22 54 30 58C28 44 34 36 44 36C38 44 40 50 46 54C44 40 46 30 38 20C34 24 30 24 28 18C32 12 32 6 30 2Z" fill="${nn}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M30 6C24 16 16 24 12 36C18 32 22 30 24 34C28 24 28 16 30 6Z" fill="${ke}"/>
<circle cx="24" cy="18" r="6.5" fill="${te}" stroke="${yt}" stroke-width="2"/>
<path d="M21 14A6.5 6.5 0 0 0 21 22Z" fill="${Tn}"/>
</g>
${Et(48,14,2)}
${Et(12,44,1.8,te)}
${Et(50,40,1.6)}
</svg>`,pierce:`${Fe}
<g transform="rotate(-18 32 32)">
<path d="M4 34C14 30 16 36 24 32C28 42 20 46 10 44C18 50 30 50 36 40" fill="none" stroke="${_a}" stroke-width="3.2" stroke-linecap="round" opacity="0.5"/>
<path d="M4 30C16 28 26 30 34 30L34 24L60 30L34 36L34 30" fill="${QR}" stroke="${yt}" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M34 24L52 30L34 36Z" fill="${ke}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M34 24L46 29L34 30Z" fill="${Ce}"/>
<path d="M4 30C16 29 24 30 30 30" stroke="${te}" stroke-width="1.6" opacity="0.8"/>
</g>
${Et(16,16,2.2,te)}
${Et(44,48,1.8)}
</svg>`,force:`${Fe}
<path d="M32 4C22 18 14 26 16 38C17 46 23 52 32 52C41 52 47 46 48 38C49 30 44 26 42 20C42 28 38 30 36 26C38 18 34 10 32 4Z" fill="${nn}" stroke="${yt}" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M30 12C24 22 19 28 20 37C21 43 25 47 30 47C24 44 22 38 23 32C25 24 28 18 30 12Z" fill="${xr}"/>
<path d="M32 16C27 25 23 31 24 38C25 43 28 46 32 46C36 46 39 43 39 38C40 32 35 28 34 22C34 27 31 28 30 24C32 21 33 18 32 16Z" fill="${ke}" stroke="${yt}" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M31 24C28 30 26 34 27 38C27 41 29 43 31 44C28 40 28 35 29 31Z" fill="${Zn}"/>
<path d="M32 30C29 35 28 38 29 41C30 43 32 44 32 44C32 42 30 39 31 36Z" fill="${te}"/>
${Et(46,16,2)}
${Et(16,44,1.8,te)}
</svg>`,ward:`${Fe}
<path d="M32 4L54 12C54 32 48 50 32 60C16 50 10 32 10 12Z" fill="${ro}" stroke="${yt}" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M32 4L54 12C54 32 48 50 32 60Z" fill="${_r}" opacity="0.6"/>
<path d="M32 8L50 15C49.5 32 45 46 32 55Z" fill="none" stroke="${ke}" stroke-width="2.2"/>
<path d="M14 15L32 8L32 55C19 46 14.5 32 14 15Z" fill="none" stroke="${Zn}" stroke-width="2.2"/>
<g transform="translate(32 30)">
<path d="M0-13Q10-23 13-9Q24-5 15 6Q14 18 1 13Q-7 21-13 10Q-24 6-15-5Q-14-18 0-13Z" stroke="${Ce}" stroke-width="1.9" fill="#dc496a"/>
<path d="M-14-4Q-5-12 6-7Q11-5 13-10M14 6Q11-5 1-6M-6 13Q4 11 7 4M-13 8Q-2 6-5-8" stroke="${xr}" stroke-width="2" fill="none"/>
<circle r="5.6" fill="${ke}" stroke="${yt}" stroke-width="1.8"/>
<circle r="2.3" fill="${Ce}"/>
</g>
${Et(46,14,1.8,te)}
${Et(18,46,1.6,te)}
</svg>`,boots:`${Fe}
<g transform="translate(6 6) rotate(-6)">
<path d="M10 10L10 34Q10 42 18 44L44 44L44 36L30 34L28 20L18 16Z" fill="${ro}" stroke="${yt}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M10 10L10 30Q13 26 18 26L18 16Z" fill="${_r}"/>
<path d="M18 44L44 44L44 50L14 50Z" fill="${Yu}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M10 20L18 18M10 26L18 24" stroke="${ke}" stroke-width="2" stroke-linecap="round"/>
<rect x="9" y="12" width="10" height="5" rx="1.5" fill="${ke}" stroke="${yt}" stroke-width="1.6" transform="rotate(-10 14 14)"/>
</g>
<g transform="translate(34 16)">
<path d="M0 10C6 2 16 -2 24 2C17 2 12 6 9 12C14 10 19 12 22 18C15 15 9 16 5 20C8 24 7 28 2 30C3 24 0 20 -4 18C-2 14 -2 11 0 10Z" fill="${nn}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M2 12C7 6 14 3 20 4C14 5 9 9 7 14Z" fill="${xr}"/>
</g>
<path d="M12 50Q4 54 -2 50M12 54Q2 58 -4 52" fill="none" stroke="${Tn}" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
${Et(50,50,2,te)}
${Et(54,20,1.6)}
</svg>`,magnet:`${Fe}
<path d="M46 8A26 26 0 1 0 46 56L46 44A14 14 0 1 1 46 20Z" fill="${_a}" stroke="${yt}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M44 10A24 24 0 0 0 44 30Z" fill="${_r}" opacity="0.7"/>
<path d="M46 8L46 20L38 20L38 8Z" fill="${ke}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M46 44L46 56L38 56L38 44Z" fill="${ke}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M39 10L39 18" stroke="${Ce}" stroke-width="1.6"/>
<path d="M39 46L39 54" stroke="${Ce}" stroke-width="1.6"/>
<path d="M6 22Q16 30 18 32" stroke="${Tn}" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
<path d="M4 34Q15 34 18 34" stroke="${Tn}" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
<path d="M6 46Q16 38 18 36" stroke="${Tn}" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
${Et(6,22,2,te)}
${Et(4,34,2,te)}
${Et(6,46,2,te)}
</svg>`,ricochet:`${Fe}
<path d="M6 46L22 28L34 43L58 12" fill="none" stroke="${_a}" stroke-width="4.8" stroke-linejoin="round"/>
<path d="M6 46L22 28L34 43L58 12" fill="none" stroke="${te}" stroke-width="1.8"/>
<g transform="translate(22 28)">
<path d="M0 -10L4 -2L10 0L4 2L0 10L-4 2L-10 0L-4 -2Z" fill="${Tn}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M0 -10L-4 -2L-10 0Z" fill="${Ma}"/>
<path d="M0 -10L4 -2L0 0Z" fill="${te}"/>
</g>
<g transform="translate(58 12)">
<path d="M0 -9L3.6 -1.8L9 0L3.6 1.8L0 9L-3.6 1.8L-9 0L-3.6 -1.8Z" fill="${ke}" stroke="${yt}" stroke-width="2" stroke-linejoin="round"/>
<path d="M0 -9L-3.6 -1.8L-9 0Z" fill="${Zn}"/>
</g>
<g transform="translate(6 46)">
<path d="M0 -7L2.8 -1.4L7 0L2.8 1.4L0 7L-2.8 1.4L-7 0L-2.8 -1.4Z" fill="${ke}" stroke="${yt}" stroke-width="1.8" stroke-linejoin="round"/>
</g>
${Et(40,20,1.8,te)}
</svg>`,eclipse:`${Fe}
<path d="M32 10L32 3M32 54L32 61M10 32L3 32M54 32L61 32M17 17L12 12M47 17L52 12M17 47L12 52M47 47L52 52" stroke="${ke}" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/>
<circle cx="27" cy="32" r="18" fill="${nn}" stroke="${yt}" stroke-width="2.4"/>
<circle cx="37" cy="32" r="18" fill="${Tn}" stroke="${yt}" stroke-width="2.4"/>
<circle cx="32" cy="32" r="15.5" fill="${Yu}" stroke="${yt}" stroke-width="2.4"/>
<path d="M16 24A15.5 15.5 0 0 0 16 40A20 20 0 0 1 16 24Z" fill="${so}" opacity="0.9"/>
<path d="M48 24A15.5 15.5 0 0 1 48 40A20 20 0 0 0 48 24Z" fill="${te}" opacity="0.9"/>
<path d="M23 32Q32 23 41 32Q32 41 23 32Z" fill="${Ce}"/>
<path d="M32 28L34 32L32 36L30 32Z" fill="${_a}"/>
${Et(32,3,1.8)}
${Et(32,61,1.8,te)}
</svg>`,broadside:`${Fe}
<g transform="rotate(18 32 32)">
<path d="M8 40L30 30L34 34L14 46Z" fill="${ro}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M30 30L42 24L46 28L34 34Z" fill="${ke}" stroke="${yt}" stroke-width="2" stroke-linejoin="round"/>
<path d="M44 26L54 22L52 30L46 28Z" fill="${nn}" stroke="${yt}" stroke-width="2" stroke-linejoin="round"/>
</g>
<g transform="rotate(-18 32 32) translate(0 6)">
<path d="M8 40L30 30L34 34L14 46Z" fill="${_r}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M30 30L42 24L46 28L34 34Z" fill="${Ce}" stroke="${yt}" stroke-width="2" stroke-linejoin="round"/>
<path d="M44 26L54 22L52 30L46 28Z" fill="${so}" stroke="${yt}" stroke-width="2" stroke-linejoin="round"/>
</g>
${Et(52,16,2,Ce)}
${Et(50,42,1.8)}
${Et(16,54,1.6,te)}
</svg>`,cinder:`${Fe}
<circle cx="32" cy="32" r="12" fill="${nn}" stroke="${yt}" stroke-width="2.4"/>
<circle cx="32" cy="32" r="7" fill="${Ce}"/>
<g fill="${nn}" stroke="${yt}" stroke-width="1.8">
<circle cx="14" cy="16" r="5.4"/>
<circle cx="50" cy="14" r="4.6"/>
<circle cx="52" cy="46" r="5.2"/>
<circle cx="12" cy="48" r="4.4"/>
</g>
<g fill="${Ce}">
<circle cx="14" cy="16" r="2.3"/>
<circle cx="50" cy="14" r="2"/>
<circle cx="52" cy="46" r="2.2"/>
<circle cx="12" cy="48" r="1.9"/>
</g>
${Et(32,6,1.8)}
${Et(58,30,1.6,te)}
</svg>`,keg:`${Fe}
<path d="M18 16Q32 10 46 16L46 48Q32 54 18 48Z" fill="${ro}" stroke="${yt}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M18 16Q32 10 46 16L46 22Q32 28 18 22Z" fill="${_r}"/>
<path d="M18 24L46 24M18 32L46 32M18 40L46 40" stroke="${ke}" stroke-width="2.4"/>
<path d="M30 10L26 2L34 4L30 10Z" fill="${Zn}"/>
<path d="M30 10C24 2 34-2 30-6" fill="none" stroke="${nn}" stroke-width="2.4" stroke-linecap="round"/>
${Et(30,-6,2)}
${Et(52,20,1.8,te)}
${Et(12,42,1.6)}
</svg>`,hook:`${Fe}
<g transform="rotate(-18 32 32)">
<path d="M10 50Q18 42 14 34Q22 38 20 28Q28 32 26 22" fill="none" stroke="${ke}" stroke-width="2.6" stroke-linecap="round"/>
<circle cx="10" cy="50" r="2.6" fill="${Ce}" stroke="${yt}" stroke-width="1.4"/>
<circle cx="14" cy="34" r="2.6" fill="${Ce}" stroke="${yt}" stroke-width="1.4"/>
<circle cx="20" cy="28" r="2.6" fill="${Ce}" stroke="${yt}" stroke-width="1.4"/>
<path d="M26 22C22 14 32 6 42 10C36 8 30 14 32 20Z" fill="${nn}" stroke="${yt}" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M42 10C48 12 50 20 46 26L40 20Z" fill="${xr}" stroke="${yt}" stroke-width="2" stroke-linejoin="round"/>
</g>
${Et(50,46,2,te)}
${Et(14,14,1.6)}
</svg>`,wildfire:`${Fe}
<path d="M32 4C22 18 14 26 16 38C17 46 23 52 32 52C41 52 47 46 48 38C49 30 44 26 42 20C42 28 38 30 36 26C38 18 34 10 32 4Z" fill="${nn}" stroke="${yt}" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M32 16C27 25 23 31 24 38C25 43 28 46 32 46C36 46 39 43 39 38C40 32 35 28 34 22C34 27 31 28 30 24C32 21 33 18 32 16Z" fill="${ke}" stroke="${yt}" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M18 44Q32 50 46 44L46 56Q32 62 18 56Z" fill="${ro}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M18 48L46 48" stroke="${Zn}" stroke-width="2"/>
${Et(50,20,1.8)}
${Et(12,50,1.8,te)}
</svg>`,maelstrom:`${Fe}
<circle cx="32" cy="32" r="13" fill="${nn}" stroke="${yt}" stroke-width="2.4"/>
<circle cx="32" cy="32" r="7" fill="${Ce}"/>
<path d="M32 19C20 19 16 30 22 37" fill="none" stroke="${ke}" stroke-width="2.6" stroke-linecap="round"/>
<path d="M22 37L15 35L19 42Z" fill="${Ce}" stroke="${yt}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M32 45C44 45 48 34 42 27" fill="none" stroke="${ke}" stroke-width="2.6" stroke-linecap="round"/>
<path d="M42 27L49 29L45 22Z" fill="${Ce}" stroke="${yt}" stroke-width="1.6" stroke-linejoin="round"/>
${Et(52,48,2,te)}
${Et(10,14,1.8)}
${Et(32,6,1.6,te)}
</svg>`,seedling:`${Fe}
<g transform="translate(32 50)">
<path d="M0 0C-10 -16 -8 -30 0 -40C8 -30 10 -16 0 0Z" fill="${Tn}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round" transform="rotate(-26)"/>
<path d="M0 0C-7 -14 -6 -24 0 -32C6 -24 7 -14 0 0Z" fill="${Ma}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M0 0C-10 -16 -8 -30 0 -40C8 -30 10 -16 0 0Z" fill="${Tn}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round" transform="rotate(26)"/>
</g>
${Et(14,14,1.8,te)}
${Et(50,16,1.8,te)}
${Et(32,6,1.6)}
</svg>`,thornlash:`${Fe}
<path d="M8 50C20 46 18 36 10 32C22 30 24 20 16 12" fill="none" stroke="${Zn}" stroke-width="2.6" stroke-linecap="round"/>
<path d="M14 42L8 44M18 38L12 40M14 24L8 24M18 20L12 18" stroke="${ke}" stroke-width="2.2" stroke-linecap="round"/>
<circle cx="28" cy="44" r="6.5" fill="${Tn}" stroke="${yt}" stroke-width="2.2"/>
<circle cx="44" cy="28" r="6.5" fill="${Tn}" stroke="${yt}" stroke-width="2.2"/>
<circle cx="54" cy="52" r="5.5" fill="${Ma}" stroke="${yt}" stroke-width="2"/>
<path d="M28 44L44 28" stroke="${Zn}" stroke-width="2"/>
${Et(28,44,1.9,te)}
${Et(44,28,1.9,te)}
</svg>`,overgrowth:`${Fe}
<g transform="translate(16 44) scale(0.85)">
<path d="M0 0C-6 -10 -5 -16 0 -20C5 -16 6 -10 0 0Z" fill="#14bb8a"/>
<circle r="5" fill="${Ce}"/>
</g>
<g transform="translate(48 20) scale(0.85)">
<path d="M0 0C-6 -10 -5 -16 0 -20C5 -16 6 -10 0 0Z" fill="#14bb8a"/>
<circle r="5" fill="${Ce}"/>
</g>
<path d="M18 36Q32 30 44 22" fill="none" stroke="${Zn}" stroke-width="2.6" stroke-linecap="round"/>
<path d="M22 34L18 30M28 31L24 27M34 27L30 23" stroke="${ke}" stroke-width="2" stroke-linecap="round"/>
${Et(16,50,1.8,te)}
${Et(50,12,1.8,te)}
</svg>`,tangle:`${Fe}
<g transform="translate(32 32)">
<path d="M0 0C-4 -12 -2 -22 2-30" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M0 0C10 -6 20 -6 28-2" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M0 0C8 8 16 14 26 18" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M0 0C-8 8 -14 16 -18 26" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M0 0C-10 -4 -20 -2 -28 4" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<circle r="9" fill="${Tn}" stroke="${yt}" stroke-width="2.2"/>
<circle r="4" fill="${te}"/>
</g>
${Et(32,4,1.8,te)}
${Et(58,34,1.6)}
${Et(6,54,1.6,te)}
</svg>`,wildwood:`${Fe}
<g stroke="${Zn}" stroke-width="2.4" fill="none">
<path d="M22 20Q32 32 42 20"/>
<path d="M42 20Q32 32 42 44"/>
<path d="M42 44Q32 32 22 44"/>
<path d="M22 44Q32 32 22 20"/>
</g>
<g fill="#14bb8a">
<circle cx="22" cy="20" r="7" stroke="${yt}" stroke-width="2"/>
<circle cx="42" cy="20" r="7" stroke="${yt}" stroke-width="2"/>
<circle cx="42" cy="44" r="7" stroke="${yt}" stroke-width="2"/>
<circle cx="22" cy="44" r="7" stroke="${yt}" stroke-width="2"/>
</g>
<circle cx="32" cy="32" r="4" fill="${Ce}"/>
${Et(32,6,1.8,te)}
${Et(32,58,1.8,te)}
</svg>`,thicket:`${Fe}
<g transform="translate(32 32)">
<path d="M0 0C-5 -14 -3 -24 2-32" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M0 0C11-6 21-6 29 0" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M0 0C9 9 17 15 27 19" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M0 0C-9 9 -15 17 -19 27" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M0 0C-11 -4 -21 -2 -29 4" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M0 0C9-10 19-10 27-2" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
</g>
<circle cx="32" cy="32" r="10" fill="${Tn}" stroke="${yt}" stroke-width="2.4"/>
<path d="M32 23Q38 32 32 41Q26 32 32 23Z" fill="${Ce}"/>
${Et(50,12,1.8)}
${Et(14,52,1.8,te)}
</svg>`},_i={luna:{name:"Luna",gift:"Moonlight",detail:"Three bolts. Learn Crescent Slice.",model:W1,portrait:nT,tip:[.085,1.231,.011],gleam:"#ffecce"},ember:{name:"Ember",gift:"Kindle",detail:"Twin volleys, then a firebomb.",model:iT,portrait:sT,tip:[0,.965,0],gleam:"#ffb542"},fern:{name:"Fern",gift:"Briar",detail:"Plant, slow and lash with vines.",model:rT,portrait:oT,tip:[.491,1.051,0],gleam:"#aaffbe"}},mh=Object.keys(_i);document.body.innerHTML=`<canvas id="world"></canvas><div class="shade"></div><canvas id="effects"></canvas><div id="hurt"></div>
<header><div id="vitals">${dg}<img id="portrait" alt=""><span id="witch">Luna</span><b id="hp">100</b><div><i id="bar"></i></div></div>${KR}
<time>${Ks(zr)}</time><div id="seals" role="img">${ln.map(()=>"<i></i>").join("")}</div>
<div id="right"><div id="score" aria-label="Defeated"><span id="kills">0</span></div><button id="pause" aria-label="Pause" disabled></button></div></header>
<div id="hint" class="summoning">${YR}
<div id="threshold">
  <svg viewBox="-120 -25 240 50" aria-hidden="true">
    <path d="M-115 0H-27Q0 6 27 0H115M-88 3H-38M38 3H88" fill="none" stroke="#ce8859" stroke-width=".7"/>
    <g fill="#ffdb97"><path d="m-100 0 3-2 3 2-3 2ZM94 0l3-2 3 2-3 2Z"/>
    <path d="M2-15A15 15 0 1 0 9 12 14 14 0 0 1 2-15" />
    <path d="M6-11Q7-3 13-2 7-1 6 7 5-1-1-2 5-3 6-11" fill="#ff9b99"/></g>
    <ellipse rx="24" ry="7" stroke="#d0985a" stroke-width=".8" fill="none" transform="rotate(-26)"/>
    <g class="orbit"><path d="M0-25Q1-21 5-20 1-19 0-15-1-19-5-20-1-21 0-25" fill="#fff3c8"/></g>
  </svg>
  <span role="status">Preparing the grounds…</span>
  <button type="button" class="ribbon" hidden>Retry</button>
</div>
<div class="invitation">
<div id="roster" role="group" aria-label="Choose a witch">${mh.map(i=>`<button value="${i}" disabled aria-pressed="false">${gT[i]}<strong>${_i[i].name}</strong></button>`).join("")}</div>
<div id="gift" aria-live="polite"></div>
<button class="ribbon" id="enter" disabled>Enter the night</button><div>Four bosses · ${zr/60} minutes · Endless grounds</div>
<span class="controls"></span></div></div>
<div id="encounter" hidden><b></b><span><progress aria-label="Boss health"></progress></span><strong></strong></div>
<div id="banner" hidden></div>
<section id="dialog" hidden><article>
<aside id="locket" aria-hidden="true"><img alt="">${dg}</aside>
<span>Moonveil Cemetery</span><strong></strong><div></div><div id="hunt"></div><ul id="build"></ul>
<div id="actions"><button class="ribbon"></button><button id="audio" aria-pressed="true">Sound on</button></div><small></small></article></section>`;document.body.insertAdjacentHTML("beforeend",`
<div id="progress"><b></b><progress aria-label="Experience"></progress><span></span></div>
<section id="level" role="dialog" aria-label="Choose an upgrade" hidden>
  <article><small></small><strong>Choose a blessing</strong><div></div><footer></footer></article>
</section>`);const gs=document.querySelector("#progress progress"),pg=gs.parentElement,Br=document.querySelector("#encounter"),Ku=Br.querySelector("progress"),JR=Br.querySelector("b"),mg=Br.querySelector("strong"),Qu=document.querySelector("#seals"),lx=["I","II","III"],ya=document.querySelector("#banner"),Ju=document.querySelector("#build"),gc=document.querySelector("#audio"),ve=new j4,od=document.querySelector("#vitals"),cx=document.querySelector("#portrait"),dp=document.querySelectorAll("#roster button");document.querySelector(".invitation").addEventListener("touchstart",i=>{const t=i.target.closest("#roster button");if(!t)return;const e=i.changedTouches[0],n=t.getBoundingClientRect();(e.clientX<n.left||e.clientX>n.right||e.clientY<n.top||e.clientY>n.bottom)&&i.preventDefault()},{passive:!1});const pp=document.querySelector("#gift");let Qe="luna";const mp=document.querySelector("#enter");mp.onclick=Gh;let gp=-1/0,Go=-1/0,yn;gc.onclick=()=>{const i=gc.getAttribute("aria-pressed")==="true";gc.setAttribute("aria-pressed",String(!i)),gc.textContent=i?"Sound off":"Sound on",ve.mute(i),i||(ve.unlock(),ve.play("choose"))};const Vs=document.querySelector("#level"),Ya=Vs.querySelector("div"),C=new QE,Vo=document.querySelector("#world"),ad=document.querySelector("#effects"),J=ad.getContext("2d"),Hr=document.querySelector("#hint"),Pn=document.querySelector("#dialog"),Gr=document.querySelector("#pause"),hx=Pn.querySelector("button"),jR=document.querySelector("time"),gg=document.querySelector("#hp"),tC=document.querySelector("#bar"),vg=document.querySelector("#kills"),eC=document.querySelector("#hurt"),Bh=new wh,oe=new Sl(-1,1,1,-1,.1,130);let rn;const vp=new R1(16767920,1.75);vp.position.set(-6,12,6);const ux=new rM(16773119,7890838,1.65);Bh.add(vp,ux);const Hh=new wh;Hh.add(vp.clone(),ux.clone());const Nc=new MA,Qn=new Io(new Ah(.16),new S1({emissive:2314867,flatShading:!0}),jd);Qn.frustumCulled=!1;Qn.instanceMatrix.setUsage(Co);Qn.instanceColor=new Po(new Float32Array(3*jd),3).setUsage(Co);const nC=[new et(6553595),new et(14457855),new et(16766823)];Bh.add(Qn);const La=new wA(Kn+1),vc=new Zt,iC=1.5,sC=.7,Ls=new Ne(new Od(.78,.86,48).rotateX(-Math.PI/2),new Ii({color:16768911,transparent:!0,depthWrite:!1}));Ls.renderOrder=3;const fx=WT(1.9);fx.renderOrder=4;Ls.add(fx);const dx=new CA(C.crown.seals.length),bs=new NA;Bh.add(Nc,La,gv,Ko,Ls,ns,Js,fo,dx,bs);let Wi=0,Dc=0,Pr=1,Ka=1,wo=0,Pe=0,es=1,In=0,Yn=0;function xp(i){Pe=i,oe.right=innerWidth/(2*Pe),oe.left=-oe.right,oe.top=innerHeight/(2*Pe),oe.bottom=-oe.top,oe.updateProjectionMatrix()}const _p=/Android/.test(navigator.userAgent),rC=!_p||"deviceMemory"in navigator&&Number(navigator.deviceMemory)>=8;function Mp(){const i=_p&&he==="ready"?Math.min(devicePixelRatio*1.5,3,2520/Math.max(innerWidth,innerHeight)):es;(Vo.width!==Math.floor(innerWidth*i)||Vo.height!==Math.floor(innerHeight*i))&&rn.setDrawingBufferSize(innerWidth,innerHeight,i)}function xg(){es=Math.min(devicePixelRatio,2,1500/Math.max(innerWidth,innerHeight)),Mp(),ad.width=Math.round(innerWidth*es),ad.height=Math.round(innerHeight*es),Pr=Math.max(innerWidth/31,innerHeight/25,Math.min(innerWidth/13,innerHeight/15));const i=parseFloat(getComputedStyle(Br).top)+17;wo=matchMedia("(max-height: 520px) and (orientation: landscape)").matches?i:Math.max(i+36,innerHeight*.13+32),Ka=Math.min(Pr,innerWidth/14.5,(innerHeight-wo)/11.8),xp(Jt.lerp(Pr,Ka,Wi));const t=es*Math.min(1.5,Pr/Ka);ST(Math.ceil(innerWidth*t),Math.ceil(innerHeight*t)),he==="ready"&&wp()}const Jn=new Set;let he="loading",Dr=-1,xl=0,_l=0,Ml=0,yl=0,ld=0,cd=0;const Ys=49,ju=.09;function Qo(){Dr=-1,Ml=yl=0}function px(){Eo=Mr=vs=Wi=Dc=ri.rotation.y=0,xp(Pr),xh=-1/0,ve.silence(),Qo(),Go=-1/0,yn.react("calm",0,0),ri.scale.y=ri.scale.x,oe.clearViewOffset(),Ko.visible=!1,Ls.scale.setScalar(1),document.body.classList.remove("dawn"),Pn.classList.remove("won","lost"),C.reset(Date.now(),Qe),Wh=-1/0,_x(),Vs.dataset.witch=Qe,$h=-1/0,he="ready",Ls.visible=!1,Gr.disabled=!0,Hr.hidden=!1,Pn.hidden=!0,document.body.classList.add("intro");const i=navigator.maxTouchPoints||_p;Hr.querySelector(".controls").textContent=i?`Tap ${_i[Qe].name} to pose · Drag to move`:`Click ${_i[Qe].name} to pose · WASD or drag to move`,mp.disabled=!1,rn&&(Mp(),wp())}function Gh(){he==="ready"&&(ve.unlock(),ve.speak("start",.12),yn.react("joy",0,.86),he="playing",Ls.visible=!0,Hr.hidden=!0,document.body.classList.remove("intro"),oe.clearViewOffset(),bp(1),ri.rotation.y=0,Gr.disabled=!1,rn&&(Mp(),Ex(0),Ep(0),bl=performance.now()))}function oC(i){if(C.evolution)return"";if(i in vi)return`<em>${vi[i].map(t=>an[t][0]).join(" + ")}</em>`;for(const t of lh[C.witch]){const e=vi[t];if(!e.includes(i))continue;const n=e[0]===i?e[1]:e[0];return C.ranks[n]===an[n][2]&&C.ranks[i]+1===an[i][2]?`<em>Completes ${an[t][0]} pair</em>`:`<em>${an[t][0]} · ${an[n][0]} ${C.ranks[n]}/${an[n][2]}</em>`}return""}function aC(i){return vi[i].map(t=>`${an[t][0]} ${C.ranks[t]}/${an[t][2]}`).join(" + ")}function lC(){he="choosing",ve.play("level"),Gr.disabled=!0,Qo(),Eo=0,Vs.hidden=!1;const i=C.choices.some(t=>t in vi);if(Vs.querySelector("small").textContent=`${_i[Qe].name} · Level ${C.level}`,Vs.querySelector("strong").textContent=i?"Evolution available":"Choose a blessing",Ya.replaceChildren(),Vs.querySelector("footer").textContent=`${C.hp} HP  ·  ${C.shields} wards  ·  ${Ks(Math.ceil(zr-C.time))} left`,!C.evolution){const t=document.createElement("div");t.textContent=i?"One evolution per run. You can wait.":`Max a spell pair to evolve at level ${Qd}+`,Vs.querySelector("footer").append(t)}for(const t of C.choices){const[e,n,s]=an[t],r=document.createElement("button");r.value=t;const o=C.ranks[t],a=t in vi;a&&(r.className="evolve");const l=a?"Evolve":s===1?"Unlock":`${o+1} / ${s}`;r.innerHTML=`<span class="miniature">${rd[t]}</span><span><b>${e}<small>${l}</small></b>${n}${oC(t)}</span><i aria-hidden="true">${Ya.childElementCount+1}</i>`,Ya.append(r)}}Ya.onclick=i=>{const t=i.target.closest("button");!t||he!=="choosing"||(C.choose(t.value),ve.play(t.value in vi?"evolve":"choose"),t.value in vi&&ve.speak("evolve",.18),yn.react(t.value in vi?"wink":"joy",C.time,.68),Vs.hidden=!0,he="playing",Gr.disabled=!1,Ax())};function Vh(){if(he!=="playing")return;he=C.ended?"over":"paused",Gr.disabled=!0,Jn.clear(),Qo(),Pn.hidden=!1,Pn.querySelector("strong").textContent=C.ended?C.atDawn?"Dawn breaks":C.hp?"Time ran out":`${_i[Qe].name} fell`:"Paused",Pn.querySelector("div").textContent=`${Ks(Math.floor(C.time))} survived · ${C.kills} defeated`;const i=Pn.querySelector("#hunt");if(i.hidden=C.ended,C.ended)C.atDawn||(Pn.classList.add("lost"),Pn.dataset.witch=Qe,Pn.querySelector("#locket img").src=cx.src,ve.play("lose"),ve.speak("lose",.26));else if(ve.silence(),C.rush)i.textContent=`Dawn rush · ${Ks(Math.ceil(zr-C.time))} of immunity`;else{const t=C.bossArrival+(C.boss?Uh:0),e=C.boss?C.chapter===4?"wins":"escapes":"arrives";i.textContent=`${C.currentBossName} ${e} in ${Ks(Math.ceil(t-C.time))}`}Pn.querySelector("span").textContent=C.ended&&!C.atDawn&&C.hp?"The Hollow King survived":C.hp?`Chapter ${C.chapter} of 4 · Lv. ${C.level}`:`Defeated by ${C.lastWound}`,Ju.replaceChildren();for(const t of Object.keys(rd)){if(!C.ranks[t])continue;const e=document.createElement("li");t===C.evolution&&(e.className="evolve"),e.innerHTML=`${rd[t]}${an[t][0]} ${t===C.evolution?"":`<b>${C.ranks[t]}</b>`}`,Ju.append(e)}if(he==="paused"&&!C.evolution&&!C.boss&&!C.rush){const t=document.createElement("li");t.className="recipes",t.innerHTML=`<b>Max a pair · Evolve at level ${Qd}+</b>`+lh[C.witch].map(e=>`<div>${an[e][0]}<span>${aC(e)}</span></div>`).join(""),Ju.append(t)}C.ended&&C.atDawn&&(Pn.classList.add("won"),Pn.querySelector("span").textContent=`${_i[Qe].name} · Level ${C.level} · ${Uc}/4 bosses`,Pn.querySelector("div").textContent=`${Ks(Math.floor(C.time))} clear · ${C.kills} defeated`),hx.textContent=C.ended?"Play again":"Resume"}function mx(){if(he==="over")px();else if(he==="paused")Pn.hidden=!0,he="playing",Gr.disabled=!1;else return;Ax()}Gr.onclick=Vh;hx.onclick=mx;function gx(){ve.silence(),Qo(),Jn.clear(),Vh()}window.addEventListener("blur",gx);document.addEventListener("visibilitychange",()=>{document.hidden&&gx()});window.addEventListener("keydown",i=>{if(!i.repeat){if(he==="choosing"&&["1","2","3"].includes(i.key)){Ya.querySelectorAll("button")[Number(i.key)-1]?.click();return}if(i.key==="Escape"){he==="paused"?mx():Vh();return}["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&(Gh(),(he==="playing"||he==="choosing")&&Jn.add(i.code))}});window.addEventListener("keyup",i=>Jn.delete(i.code));function vx(){En-Go<Za||(ve.unlock(),ve.play("choose"),Go=En)}window.addEventListener("pointerdown",i=>{if(Dr!==-1||i.button!==0||i.target.closest("button,#dialog,.invitation"))return;const t=he==="ready"&&Math.abs(i.clientY-To)<Ir*1.43&&Math.abs(i.clientX-Sp())<Ir*1.04;t||Gh(),!(he!=="playing"&&!t)&&(Dr=i.pointerId,xl=i.clientX,_l=i.clientY,document.body.setPointerCapture(Dr))});window.addEventListener("pointermove",i=>{if(i.pointerId!==Dr)return;const t=i.clientX-xl,e=i.clientY-_l,n=Math.hypot(t,e);if(he==="ready"){if(n<9)return;Gh()}const s=Math.max(Ys,n);Ml=t/s,yl=e/s,n>Ys&&i.pointerType!=="mouse"&&(xl=i.clientX-Ml*Ys,_l=i.clientY-yl*Ys)});for(const i of["pointerup","pointercancel","lostpointercapture"])document.body.addEventListener(i,t=>{t.pointerId===Dr&&(he==="ready"&&i==="pointerup"&&vx(),Qo())});function cC(){const i=Ml+Number(Jn.has("KeyD")||Jn.has("ArrowRight"))-Number(Jn.has("KeyA")||Jn.has("ArrowLeft")),t=yl+Number(Jn.has("KeyS")||Jn.has("ArrowDown"))-Number(Jn.has("KeyW")||Jn.has("ArrowUp")),e=Math.min(1,Math.hypot(i,t));if(e<=ju){ld=cd=0;return}const n=t*Math.SQRT2,s=(e-ju)/((1-ju)*Math.hypot(i,n));ld=i*s,cd=n*s}function Ks(i){return`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`}let Uc=0,Wh=-1/0,xx="",Pa=0,hd=-1;function _x(){Uc=0;for(let i=0;i<Qu.childElementCount;i++){const t=Qu.children[i],e=!!(C.slain&1<<i);e&&Uc++,t.className=e?"broken":i+1<C.chapter?"escaped":i+1===C.chapter?"current":""}Qu.setAttribute("aria-label",`${Uc} of 4 bosses defeated`),Pa=hd=-1}function hC(){if(!C.boss?.hp)return;Pa!==C.crown.phase&&(Pa=C.crown.phase,JR.textContent=`${C.currentBossName} · ${lx[Pa-1]}`,Pa===1&&(Ku.max=C.bossMaxHp,Br.style.setProperty("--phases",String(ln[C.crown.index].phases.length)))),Ku.value!==C.boss.hp&&(Ku.value=C.boss.hp);const i=Math.ceil(C.bossArrival+Uh-C.time);hd!==i&&(hd=i,mg.textContent=Ks(i),mg.classList.toggle("urgent",i<=10))}function uC(){if(C.atDawn)return"";if(C.rush)return C.time-C.rush.start<3?"Crown broken · Ram the horde":`Dawn rush · ${C.kills-C.rush.score} bonus kills`;if(C.flightWarning)return"Bats · Find the teal gap";if(C.time-Wh<2.6)return xx;if(C.time>=C.bossArrival-6&&!C.boss)return`${C.currentBossName} approaches`;if(C.boss){const i=C.crown;if(i.transition){const t=ln[i.index],e=t.phases[i.phase-1][0];return`Phase ${lx[i.phase-1]} · ${t[`${e}Name`]}`}if(i.pattern==="slam"&&i.age<Ho)return"Slam · Leave the ring";if(i.pattern==="charge"&&i.age<Wn)return"Charge · Sidestep";if(i.pattern==="wheel"&&i.age<Zi)return"Move into the teal gap";if(i.pattern==="seals"&&i.casts===1)return"Dodge the red seals";if(C.time-C.bossArrival<1.6)return`Duel ${C.chapter} of 4`;if(C.time>C.bossArrival+Uh-10)return C.chapter===4?"Last chance":"Escaping soon"}if(C.evolution&&C.time-C.evolvedAt<2)return`${an[C.evolution][0]} awakened`;if(C.time-C.introducedAt<2.4){if(C.introduction===Lt)return"Briar ram · Sidestep the charge";if(C.introduction===kt)return"Thorn archer · Dodge the arrow";if(C.introduction===Xt)return"Close in to silence the bell"}return C.surge>0?"Horde incoming":""}let _g=-1,Mg=-1;const fC=new et(16738462),dC=new et(16767879);function tf(){(gs.max!==(C.required||1)||gs.value!==(C.required?Math.min(C.xp,C.required):1)||gs.dataset.level!==String(C.level))&&(gs.dataset.level=String(C.level),gs.max=C.required||1,gs.value=C.required?C.xp:1,gs.previousElementSibling.textContent=`Lv. ${C.level}`,gs.nextElementSibling.textContent=C.required?C.xp>=C.required?"Ready":`${C.xp} / ${C.required}`:"MAX"),Ls.material.color.copy(C.shields?fC:dC);const i=!!C.boss||!!C.rush;pg.hidden!==i&&(pg.hidden=i),Br.hidden===!!C.boss?.hp&&(Br.hidden=!C.boss?.hp),hC();const t=uC();ya.textContent!==t&&(ya.textContent=t,ya.classList.toggle("phase",!!C.boss?.hp&&C.crown.transition>0),ya.classList.toggle("rush",!!C.rush),ya.hidden=!t);const e=Math.ceil(zr-C.time);_g!==e&&(jR.textContent=Ks(e),_g=e),gg.textContent!==String(C.hp)&&(gg.textContent=String(C.hp),tC.style.transform=`scaleX(${C.hp/100})`),vg.textContent!==String(C.kills)&&(vg.textContent=String(C.kills));const n=C.time-$h<.45?0:Math.max(0,C.hurt-.48)*2;Mg!==n&&(eC.style.opacity=String(n),Mg=n)}const ri=new oi,gh=new wh;gh.add(ri);const Mx=1;oe.layers.enable(Mx);let yx,bx=1,Sx,kc,Fc,ud,Oc,Mr=0,vs=0,En=0;const yg=[0,15,29,54],pC=[5,21,40],mC=[5,6,10];let Ti,Qs,vh;const bg=new I,Sg=new I,gC=new cn().setFromAxisAngle(new I(1,0,0),-.03),vC=new cn().setFromAxisAngle(new I(1,0,0),-.64),Qa=new cn,Ja=new cn,xC=new cn().setFromEuler(new xi(-.28,.12,.05));let yp;function wx(i){i<0||i>=Za||VR(J,Qe,yp,Qs,oe,Pe*oe.zoom,i)}function fd(i,t,e,n){const s=t?1:0,r=Jt.damp(i,s,e,n);return Math.abs(r-s)<5e-4?s:r}function Tx(){return C.atDawn?Math.min(Tv,C.triumph+Eo):0}function Ex(i){yn.restore();const t=he==="playing"&&!C.atDawn;if(Mr=fd(Mr,t&&C.moving,20,i),vs=fd(vs,t&&C.casting,28,i),he==="ready"){const d=Go+rx[Qe];En<d&&En+i>=d&&ve.play(Qe==="luna"?"bolt":Qe==="ember"?"xp":"bloom")}En+=i;const e=C.tick%Ba/Ba;kc.time=En%kc.getClip().duration,Fc.time=e*Fc.getClip().duration,Oc.time=(C.attack+e)*Oc.getClip().duration/3;const n=C.attack,s=yg[n],r=pC[n],o=yg[n+1],a=mC[n]/16;ud.time=(e<a?s+(r-s)*e/a:r+(o-r)*(e-a)/(1-a))/24,kc.weight=(1-Mr)*(1-vs),Fc.weight=Mr*(1-vs),ud.weight=(1-Mr)*vs,Oc.weight=Mr*vs,Qs.quaternion.copy(Qa),Ti?.quaternion.copy(Ja),Sx.update(0),Qa.copy(Qs.quaternion),Ti&&Ja.copy(Ti.quaternion),Qs.quaternion.multiply(he==="ready"?xC:vC),he!=="ready"&&Ti?.quaternion.multiply(gC);const l=Tx(),c=Jt.smoothstep(l,.33,1.17),h=he==="ready"?0:1-c;ri.scale.setScalar(bx*(1+.12*h)),vh.scale.set(1+.3*h,1+.04*h,1+.3*h),Qe==="fern"&&vh.scale.multiplyScalar(.82),Qe!=="ember"&&yx.setScalar(1-.24*h),Ti?.scale.setScalar(he==="ready"?1:.69+.29*c),Ti?.position.set(0,1.72-.1*c,-.12);const u=he==="ready"?1-Jt.smoothstep(En-gp,0,.54):0,f=(he==="ready"?-.21+.11*Math.sin(En*1.1)+.48*u:C.angle)-ri.rotation.y;ri.rotation.y+=Math.atan2(Math.sin(f),Math.cos(f))*(1-Math.exp(-20*i)),ri.position.set(C.x,.042*Math.sin(u*Math.PI),C.z),Ls.position.set(C.x,.065,C.z),C.atDawn?(yn.victory(ri,l),Qs.quaternion.slerp(Qa,.54*Jt.smoothstep(l,.2,1)),Ti?.quaternion.slerp(Ja,.76*c),Ls.scale.setScalar(1-Jt.smoothstep(l,.66,1.08))):(yn.animate(he==="ready"?En:C.time,he==="ready",En-Go),vs>.001&&yn.cast(n,e,a,vs)),od.dataset.mood!==yn.expression&&(od.dataset.mood=yn.expression)}let $h=-1/0;function _C(){J.save(),J.translate(innerWidth/2+(C.x-In)*Pe,innerHeight/2+(C.z-Yn)*Pe*Math.SQRT1_2),J.strokeStyle="#ff78aa",J.fillStyle="#fff2c5",J.lineWidth=1.6;for(let i=0;i<C.shields;i++){const t=(i-(C.shields-1)*.5)*.27*Pe,e=.57*Pe,n=.12*Pe;J.beginPath(),J.moveTo(t,e-n),J.lineTo(t+n,e),J.lineTo(t,e+n),J.lineTo(t-n,e),J.closePath(),J.fill(),J.stroke()}J.restore()}let xh=-1/0,_h=0;function MC(){const i=C.boss,t=C.time-xh;if(!i?.hp||t>=.54)return;const e=t/.54,n=i.x*Pe,s=((i.z-3.9)*Math.SQRT1_2-.36-e*.67)*Pe;J.save(),J.globalAlpha=Math.min(1,(1-e)*3),J.font=`700 ${Math.max(15,Pe*.66)}px "Nunito Sans",sans-serif`,J.textAlign="center",J.lineJoin="round",J.lineWidth=3,J.strokeStyle="#251532",J.fillStyle=_h>=100?"#ffe695":"#fff4dc";const r=String(_h);J.strokeText(r,n,s),J.fillText(r,n,s),J.restore()}function yC(){const i=C.boss;if(!i?.hp)return;const t=(i.x-In)*Pe,e=(i.z-Yn-1.4)*Pe*Math.SQRT1_2,n=(innerHeight+wo)/2,s=e-wo/2,r=(innerHeight-wo)/2;if(Math.abs(t)<=innerWidth/2&&Math.abs(s)<=r)return;const o=Math.min((innerWidth/2-22)/Math.abs(t),(r-22)/Math.abs(s));if(J.save(),J.translate(innerWidth/2+t*o,n+s*o),C.crown.sealTime>0){const a=1+Math.cos(C.crown.sealTime*12);J.strokeStyle="#ff6246",J.lineWidth=2,J.beginPath(),J.arc(0,0,15+a*2,0,Math.PI*2),J.stroke()}J.fillStyle="#411631",J.strokeStyle="#ffbb68",J.lineWidth=1.6,J.beginPath(),J.arc(0,0,13,0,Math.PI*2),J.fill(),J.stroke(),J.fillStyle="#ffe6a0",J.beginPath(),J.moveTo(-7,-4),J.lineTo(-3,0),J.lineTo(0,-6),J.lineTo(3,0),J.lineTo(7,-4),J.lineTo(5,5),J.lineTo(-5,5),J.fill(),J.rotate(Math.atan2(s,t)),J.beginPath(),J.moveTo(15,-4),J.lineTo(20,0),J.lineTo(15,4),J.fill(),J.restore()}const wg=new Path2D("M-11 -9Q0 -9 7 0Q0 9 -11 9Q-3 5 -7 2Q-3 0 -7 -2Q-3 -5 -11 -9Z"),bC=new Path2D("M-2 -5L6 0L-2 5L1 0Z");function SC(i){const t=C.flightDirection,e=t*(C.x-i);if(e<=-1.2)return;const n=t*Math.max(t*(In-t*(oe.right-17/Pe)),t*i),s=Math.min(11,t*(In-n)+oe.right);if(s<.1)return;const r=C.flightGap,o=n+t*s,a=Math.min(1,(e+1.2)/2),l=.5+.5*Math.cos(C.time*12);for(let c=-1;c<=1;c+=2){const h=r+c*VE,u=h-c*(.26+l*.13),f=n+t*Math.min(1.4,s*.4);bs.veil(n,.04,r,n,.04,h,o,.04,h,2288552,.16*a),bs.veil(n,.04,r,o,.04,h,o,.04,r,2288552,.16*a),bs.beam(n,.05,h,o,.05,h,.066,.008,7929822,a),bs.gem(n,.14,h,.12,.2,.12,16769954,C.time,.85);for(let d=-1;d<=1;d+=2)bs.beam(f+d*.32,.09,u,f,.09,u-c*.31,.047,.094,11075567,a)}}function wC(){const i=C.flightDirection,t=Pe*Math.SQRT1_2;J.save(),J.translate(In*Pe-i*(innerWidth/2-17),C.flightGap*t),J.scale(i,1),J.translate(3.5*(1+Math.cos(C.time*12)),0),J.strokeStyle="#380d28",J.lineWidth=3;for(const e of Dv)J.save(),J.translate(0,e*t),J.scale(.9,Math.min(.9,t/20)),J.stroke(wg),J.fillStyle="#fb455c",J.fill(wg),J.fillStyle="#ffcc8c",J.fill(bC),J.restore();J.restore()}function bp(i){oe.zoom!==i&&(oe.zoom=i,oe.updateProjectionMatrix())}let Ir=0,To=0;function Sp(){return innerWidth*(innerHeight>=innerWidth?.5:.265)}function wp(){const i=innerHeight>=innerWidth,t=i?Hr.querySelector(".wordmark").getBoundingClientRect().bottom:0,e=i?pp.parentElement.getBoundingClientRect().top:innerHeight;To=t+(e-t)*.529,Ir=Math.min((e-t)*(i?.94:.91)/2.85,innerWidth*(i?.388:.201)),Vo.style.backgroundSize=`${Ir*7.2}px`,Vo.style.backgroundPosition=`${Sp()-Ir*3.6}px calc(50% + ${To-innerHeight/2}px)`,bp(Ir/Pe),oe.setViewOffset(innerWidth,innerHeight,0,innerHeight/2-To,innerWidth,innerHeight)}const Tp=new ResizeObserver(()=>{rn&&he==="ready"&&wp()});Tp.observe(Hr);Tp.observe(pp.parentElement);Tp.observe(Hr.querySelector(".wordmark"));function TC(){const i=innerHeight>=innerWidth,t=Ir,e=(i?0:innerWidth*.235/t)+(Qe==="luna"?0:.1);oe.position.set(e,17.5,39),oe.lookAt(e,1.38,0),rn.setClearAlpha(0),rn.render(gh,oe),rn.setClearAlpha(1),J.setTransform(es,0,0,es,0,0),J.clearRect(0,0,innerWidth,innerHeight);const n=Sp(),s=(En-gp)/.7;if(s<1){J.save(),J.translate(n,To+1.17*t),J.globalCompositeOperation="lighter",J.fillStyle=_i[Qe].gleam;for(let r=0;r<17;r++){const o=r*2.39996+s*.63,a=Math.max(0,s-.18*(r%3)),l=Math.cos(o)*(1.03+a*.37),c=Math.sin(o)*.31-a*(1.25+r%5*.52),h=t*(.019+.009*(r%4))*Math.sin(a*Math.PI);J.globalAlpha=1-s*s,J.beginPath(),J.ellipse(l*t,c*t,h*.43,h*1.5,o*.05,0,Math.PI*2),J.ellipse(l*t,c*t,h,h*.31,o*.05,0,Math.PI*2),J.fill()}J.restore()}J.fillStyle="#ffdfa6";for(let r=0;r<26;r++){const o=(r*.618+En*.09)%1,a=(r%2?1:-1)*(.74+r*.371%1)+.12*Math.sin(r+En),l=n+a*t,c=To+(1.35-2.8*o)*t;J.globalAlpha=Math.sin(Math.PI*o)*.8;const h=.7+r%4*.32;J.beginPath(),J.ellipse(l,c,h,h*1.6,0,0,Math.PI*2),J.fill()}J.globalAlpha=1,wx(En-Go)}function EC(i,t){ns.visible=i<=.22,ns.visible&&(IE(rn,gh,oe,ri,Pe*es),bg.fromArray(_i[Qe].tip).applyMatrix4(vh.matrixWorld),C.hook.age<pl&&Sg.setFromMatrixPosition(yp.matrixWorld)),bs.begin(oe,In,Yn),H4(bs,C,bg,Sg,C.time-$h,i),t!==void 0&&!C.atDawn&&SC(t),bs.finish(),rn.render(Hh,oe),rn.autoClear=!1,rn.clearDepth(),rn.render(Bh,oe),ns.visible||(rn.clearDepth(),rn.render(gh,oe)),rn.autoClear=!0}function Ep(i){if(he==="ready"){TC(),tf();return}const t=C.boss;if(Wi!==(t?1:0)&&(Wi=fd(Wi,!!t,4,i),Pr!==Ka&&xp(Jt.lerp(Pr,Ka,Wi))),t){const d=wo*Math.SQRT2/Pe,p=oe.right-2.05,v=oe.top*Math.SQRT2-d/2-3,m=C.x+Jt.clamp((t.x-C.x)*.49,-p,p),g=C.z+Jt.clamp((t.z-C.z)*.49,-v,v)-1.47-d/2,x=Jt.damp(In,Jt.lerp(C.x,m,Wi),13,i),y=Jt.damp(Yn,Jt.lerp(C.z,g,Wi),13,i),M=oe.top*Math.SQRT2;In=Jt.clamp(x,C.x-oe.right+1.7,C.x+oe.right-1.7),Yn=Jt.clamp(y,C.z-M+1.14,C.z+M-d-3.4)}else In=Wi?Jt.damp(In,C.x,11,i):C.x,Yn=Wi?Jt.damp(Yn,C.z,11,i):C.z;const n=Tx(),s=Jt.smootherstep(n,.22,1.4);if(s){const d=Jt.smootherstep(n,1.75,2.5),p=Qe==="luna"?2.64:2.92,v=Math.min(innerWidth/p,innerHeight/4.14),m=innerHeight>innerWidth?Math.min(innerWidth/(p+.08),innerHeight/5.64):Math.min(innerWidth/4.9,innerHeight/3.8),g=Jt.lerp(v,m,d);bp(Jt.lerp(1,g/Pe,s)),$R(oe,innerWidth,innerHeight,g,n)}const r=(1-s)/oe.zoom,o=C.x+(In-C.x)*r+(Qe==="luna"?0:.12*s),a=C.z+(Yn-C.z)*r;oe.position.set(o,39-23*s,a+39),oe.lookAt(o,1.38*s,a);const l=C.rush?ln.length:C.chapter-1,c=Jt.smootherstep(C.time-Wh,0,C.rush?2.2:5);if(LE(rn,oe,o,a,l-1+c,C,En),La.begin(),La.drop(C.x,C.z,.5),AT(o,a),Em(C.x,C.z,iC),Js.visible=!!t?.hp&&C.crown.pattern==="charge",Js.visible&&TA(C.crown),dx.frame(C),EA(C),t?.hp){const d=C.crown.lane,v=(Js.visible?Math.atan2(d.dx,d.dz):Math.atan2(C.x-t.x,C.z-t.z))-Dc;Dc+=Math.atan2(Math.sin(v),Math.cos(v))*(1-Math.exp(-14*i))}let h=C.flightWarning?C.flightOrigin:void 0;Nc.begin();for(let d=0;d<C.foes.length;d++){const p=C.foes[d];if(!p.hp&&!p.dying||(p.flight&&p.hp&&(h=p.x),Math.abs(p.x-In)>oe.right+1.2||Math.abs(p.z-Yn)>oe.top*Math.SQRT2+2.4))continue;const v=Xi(p.kind),m=Math.max(p.dying?1-p.dying/Ec:0,Math.min(1,n/.5)),g=v?Dc:p.flight?p.flight*Math.PI/2:p.intent||p.dash?Math.atan2(p.aimX-p.originX,p.aimZ-p.originZ):Math.atan2(C.x-p.x,C.z-p.z);Nc.addFoe(p,g,C.time+d*1.36,m,C);const x=v?1.22:p.kind===2||p.kind>=Lt?.68:.42;La.drop(p.x,p.z,x*(1-m)),p.dying||Em(p.x,p.z,x+sC)}Nc.finish(),Qn.count=0;for(const d of C.crystals){if(Math.abs(d.x-In)>oe.right+.4||Math.abs(d.z-Yn)>oe.top*Math.SQRT2+.8)continue;const p=d.value>=6?2:d.value>1?1:0,v=.8+p*.22,m=C.time*2+d.x;vc.makeRotationY(m),vc.elements[5]=1.7*v,vc.setPosition(d.x,.37+.05*Math.sin(C.time*4+d.z),d.z),Qn.setMatrixAt(Qn.count,vc),Qn.setColorAt(Qn.count++,nC[p])}if(gl(Qn.instanceMatrix,Qn.count),gl(Qn.instanceColor,Qn.count),La.finish(),EC(n,h),J.setTransform(es,0,0,es,0,0),J.clearRect(0,0,innerWidth,innerHeight),n>.22&&ZR(J,n,innerWidth,innerHeight,s),n>.22){wx((n-1.12)*1.46),tf();return}J.save(),J.translate(innerWidth/2-In*Pe,innerHeight/2-Yn*Pe*Math.SQRT1_2),C.boss?MC():C.atDawn||(G4(J,C,Pe),C.introduction&&$4(J,C,Pe,In,Yn),C.flightWarning&&wC()),J.restore(),C.shields&&_C();const u=innerWidth/2+(C.x-In)*Pe,f=innerHeight/2+(C.z-Yn-1.52)*Pe*Math.SQRT1_2;if(J.save(),J.globalCompositeOperation="destination-out",J.fillStyle="rgba(0,0,0,.8)",J.beginPath(),J.ellipse(u,f,.69*Pe,.84*Pe,0,0,Math.PI*2),J.fill(),J.restore(),yC(),Dr!==-1){const d=u-xl,p=f-_l,v=d*d+p*p<(Ys+Pe*2)**2,m=t||h!==void 0;J.save(),J.translate(xl,_l),J.globalAlpha=m?v?.17:.29:v?.31:.54,J.strokeStyle="#f0edff",J.lineWidth=1.5,J.lineCap="round";for(let g=0;g<4;g++){const x=g*Math.PI/2;J.beginPath(),J.arc(0,0,Ys,x-.44,x+.44),J.stroke()}J.translate(Ml*Ys,yl*Ys),J.beginPath(),J.arc(0,0,19,0,Math.PI*2),J.fillStyle="#716889",J.fill(),J.stroke(),J.beginPath(),J.arc(0,0,6,0,Math.PI*2),J.fillStyle="#e6e3ff",J.fill(),J.restore()}tf()}let bl=0,Eo=0,Mh=0;function Ax(){bl=performance.now(),Mh||(Mh=requestAnimationFrame(Ap))}function AC(i){return i.ticks===0}function Ap(i){if(Mh=0,he!=="playing"&&he!=="ready")return;const t=Math.max(0,Math.min(.5,(i-bl)/1e3));if(bl=i,he==="playing"){cC(),Eo+=t;const{kills:e,hits:n,collected:s,hurt:r,shields:o,flightWarning:a,atDawn:l}=C,{casts:c,sealBurst:h,slamBurst:u}=C.crown,f=!!C.boss,d=C.currentBossName,p=C.slain,v=C.boss?.hp??C.bossMaxHp,m=C.signal;for(;Eo>=ee&&!C.ended&&!C.choices.length;)C.update(ld,cd),C.lastCast&&ve.play(C.lastCast),C.flare.age===0&&ve.play("flare"),C.witch==="fern"&&C.blooms.some(AC)&&ve.play("bloom"),Eo-=ee;if(C.boss&&C.boss.hp<v&&(C.time-xh>.28&&(_h=0),_h+=v-C.boss.hp,xh=C.time),f&&!C.boss){const g=C.slain!==p;xx=`${d} ${g?"slain":"escaped"}`,Wh=C.time,_x(),g&&(ve.play("evolve"),yn.react("cheer",C.time,.88))}C.atDawn&&!l?(Qo(),Jn.clear(),ve.play("win"),yn.celebrate(ri.rotation.y),ve.speak("win",1.05),document.body.classList.add("dawn")):!f&&C.boss&&(C.chapter===4?ve.speak("king",.4):ve.play("knell"),yn.react("resolve",C.time,1.6)),(C.crown.casts>c||C.flightWarning>a)&&ve.play("warning"),C.crown.slamBurst>u&&ve.play("slam"),C.signal!==m&&ve.play(C.signalKind===Lt?"snort":C.signalKind===kt?"draw":"knell"),C.shields<o?($h=C.time,ve.play("ward"),yn.react("shock",C.time,.54),ve.speak("avoid")):C.hurt>r&&(ve.play("hurt"),yn.react("hit",C.time,.42),C.hp>0&&C.hp<=40&&ve.speak("recover",.15)),C.kills>e?ve.play("kill"):(C.hits>n||C.crown.sealBurst!==h)&&ve.play("hit"),C.collected>s&&ve.play("xp")}Ex(t),Ep(t),C.ended?Vh():C.choices.length?lC():Mh=requestAnimationFrame(Ap)}function RC(i){try{rn=new Mw({canvas:Vo,alpha:!0,antialias:rC,powerPreference:"high-performance"})}catch(t){he="loading",mp.disabled=!0,Rx("WebGL 2 is unavailable. Enable hardware acceleration to play.",t);return}Hr.classList.remove("summoning"),rn.setClearColor(2432832),rn.compileAsync(Hh,oe),MT(rn),Vo.addEventListener("webglcontextrestored",Q1),xg(),window.addEventListener("resize",()=>{xg(),he!=="playing"&&Ep(0)}),bl=i,Ap(i)}function Tg({id:i,rig:t,height:e,performance:n,animator:s,actions:r}){yn&&(yn.restore(),Qs.quaternion.copy(Qa),Ti?.quaternion.copy(Ja)),Qe=i;const o=_i[i];for(const a of dp)a.setAttribute("aria-pressed",String(a.value===i));pp.innerHTML=`<b>${o.gift}</b> ${o.detail}`,od.querySelector("#witch").textContent=o.name,cx.src=o.portrait,ve.prepare(i),ri.clear().add(t),bx=2.85/e,ns.material.uniforms.moon.value.set(o.gleam),t.traverse(a=>{a instanceof Ne&&(a.material.name==="outline"&&a.layers.set(Mx),a.material.name==="hair"&&(yx=a.material.color))}),vh=t.getObjectByName("GripL"),yp=t.getObjectByName("HandR"),Ti=i==="luna"?t.getObjectByName("Hat"):void 0,Qs=t.getObjectByName("Head"),Qa.copy(Qs.quaternion),Ti&&Ja.copy(Ti.quaternion),yn=n,Sx=s,[kc,Fc,ud,Oc]=r,px()}function Eg(i,t,e){const n=new Ui().setFromObject(t,!0).getSize(new I).y,s=new TM(t),r=["Idle","Run","Cast","Run + Combo"].map(l=>{const c=fl.findByName(e,l);if(i==="luna"||l==="Idle"||l==="Run")return s.clipAction(c).play();const h=c.tracks.filter(u=>u.name!=="Root.quaternion");return s.clipAction(new fl(l,c.duration,h)).play()}),o={id:i,rig:t,height:n,performance:new AR(t,i),animator:s,actions:r},a=dp[mh.indexOf(i)];a.disabled=!1,a.onclick=()=>{if(he==="ready"){if(i===Qe)return vx();Tg(o),gp=En,ve.unlock(),ve.play("choose"),yn.react("wink",En,.68)}},i===Qe&&Tg(o)}async function CC(){const i=new H1;ve.prepare();const[t,e]=await Promise.all([i.loadAsync(W1),PE()]);Hh.add(e),Pn.querySelector("small").textContent=`Mari remix · ${t.asset.extras.author.split(" (")[0]} · CC BY 4.0`,Eg("luna",t.scene,t.animations),requestAnimationFrame(RC);for(const n of mh)n!=="luna"&&i.loadAsync(_i[n].model).then(s=>Eg(n,s.scene,t.animations)).catch(s=>{console.warn(`${_i[n].name} unavailable`,s),dp[mh.indexOf(n)].querySelector("strong").textContent="Offline"})}function Rx(i,t){console.error(t);const e=document.querySelector("#threshold");e.querySelector("span").textContent=i,e.classList.add("failed");const n=e.querySelector("button");n.onclick=()=>location.reload(),n.hidden=!1}CC().catch(i=>Rx("Could not load the cemetery.",i));

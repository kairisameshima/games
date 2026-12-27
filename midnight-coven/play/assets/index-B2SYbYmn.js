(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Kf="187",O2=0,wp=1,z2=2,bc=1,B2=2,Ia=3,gr=0,Xn=1,yi=2,Gi=0,Po=1,Ps=2,Tp=3,Ep=4,H2=5,So=100,G2=101,V2=102,W2=103,$2=104,X2=200,q2=201,Z2=202,Y2=203,Ym=204,Km=205,K2=206,Q2=207,J2=208,j2=209,t_=210,e_=211,n_=212,i_=213,s_=214,Ou=0,Gc=1,zu=2,al=3,Bu=4,Hu=5,Gu=6,Vu=7,Qf=0,r_=1,o_=2,Fs=0,Qm=1,Jm=2,jm=3,tg=4,eg=5,ng=6,ig=7,Ap="attached",a_="detached",sg=300,Vo=301,ll=302,Hh=303,Gh=304,Kr=1e3,as=1001,Vc=1002,gn=1003,rg=1004,Na=1005,An=1006,Sc=1007,ls=1008,di=1009,og=1010,ag=1011,cl=1012,Jf=1013,fs=1014,bi=1015,ds=1016,jf=1017,td=1018,Wo=1020,lg=35902,cg=35899,hg=1021,ug=1022,Bi=1023,_r=1026,sr=1027,ed=1028,nd=1029,Qr=1030,id=1031,sd=1033,wc=33776,Tc=33777,Ec=33778,Ac=33779,Wu=35840,$u=35841,Xu=35842,qu=35843,Zu=36196,Yu=37492,Ku=37496,Qu=37488,Ju=37489,Wc=37490,ju=37491,tf=37808,ef=37809,nf=37810,sf=37811,rf=37812,of=37813,af=37814,lf=37815,cf=37816,hf=37817,uf=37818,ff=37819,df=37820,pf=37821,mf=36492,gf=36494,_f=36495,vf=36283,xf=36284,$c=36285,Mf=36286,l_=2200,c_=2201,h_=2202,hl=2300,ul=2301,Vh=2302,Rp=2303,To=2400,Eo=2401,Xc=2402,rd=2500,u_=2501,f_=0,fg=1,yf=2,d_=3200,qc=0,p_=1,er="",We="srgb",gi="srgb-linear",Zc="linear",Ue="srgb",Wh=7680,m_=519,g_=512,__=513,v_=514,dg=515,x_=516,M_=517,pg=518,mg=519,gg=35044,$o=35048,Cp="300 es",Hi=2e3,fl=2001;function y_(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function b_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function dl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function S_(){const i=dl("canvas");return i.style.display="block",i}const Lp={};function Yc(...i){const t="THREE."+i.shift();console.log(t,...i)}function _g(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Bt(...i){i=_g(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=_g(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Io(...i){const t=i.join(" ");t in Lp||(Lp[t]=!0,Bt(...i))}function w_(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const T_={[Ou]:Ou,[zu]:Gu,[Bu]:Bu,[al]:Hu,[Gc]:Gc,[Gu]:zu,[Vu]:Vu,[Hu]:al};class Mr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Pp=1234567;const Ga=Math.PI/180,Xo=180/Math.PI;function $i(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[t&255]+Dn[t>>8&255]+"-"+Dn[t>>16&15|64]+Dn[t>>24&255]+"-"+Dn[e&63|128]+Dn[e>>8&255]+"-"+Dn[e>>16&255]+Dn[e>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function od(i,t){return(i%t+t)%t}function E_(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function A_(i,t,e){return i!==t?(e-i)/(t-i):0}function Va(i,t,e){return(1-e)*i+e*t}function R_(i,t,e,n){return Va(i,t,1-Math.exp(-e*n))}function C_(i,t=1){return t-Math.abs(od(i,t*2)-t)}function L_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function P_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function I_(i,t){return i+Math.floor(Math.random()*(t-i+1))}function N_(i,t){return i+Math.random()*(t-i)}function D_(i){return i*(.5-Math.random())}function U_(i){i!==void 0&&(Pp=i);let t=Pp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function k_(i){return i*Ga}function F_(i){return i*Xo}function O_(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function z_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function vg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function B_(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:Bt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ad(i,t){if(t.constructor===Float32Array)return i;const e=yh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ld(i,t){if(t.constructor===Float32Array)return i;const e=yh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const se={DEG2RAD:Ga,RAD2DEG:Xo,generateUUID:$i,clamp:de,euclideanModulo:od,mapLinear:E_,inverseLerp:A_,lerp:Va,damp:R_,pingpong:C_,smoothstep:L_,smootherstep:P_,randInt:I_,randFloat:N_,randFloatSpread:D_,seededRandom:U_,degToRad:k_,radToDeg:F_,isPowerOfTwo:O_,ceilPowerOfTwo:z_,floorPowerOfTwo:vg,setQuaternionFromProperEuler:B_,normalize:ld,denormalize:ad},cp=class cp{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};cp.prototype.isVector2=!0;let lt=cp;class pn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(u!==_||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*_;m<0&&(f=-f,d=-d,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){const v=Math.acos(m),y=Math.sin(v);g=Math.sin(g*v)/y,a=Math.sin(a*v)/y,l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+_*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+_*a;const v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const hp=class hp{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ip.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ip.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $h.copy(this).projectOnVector(t),this.sub($h)}reflect(t){return this.sub($h.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hp.prototype.isVector3=!0;let P=hp;const $h=new P,Ip=new pn,up=class up{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],v=s[1],y=s[4],M=s[7],b=s[2],w=s[5],x=s[8];return r[0]=o*_+a*v+l*b,r[3]=o*m+a*y+l*w,r[6]=o*g+a*M+l*x,r[1]=c*_+h*v+u*b,r[4]=c*m+h*y+u*w,r[7]=c*g+h*M+u*x,r[2]=f*_+d*v+p*b,r[5]=f*m+d*y+p*w,r[8]=f*g+d*M+p*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Io("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xh.makeScale(t,e)),this}rotate(t){return Io("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xh.makeRotation(-t)),this}translate(t,e){return Io("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};up.prototype.isMatrix3=!0;let Qt=up;const Xh=new Qt,Np=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dp=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function H_(){const i={enabled:!0,workingColorSpace:gi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ue&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ue&&(s.r=No(s.r),s.g=No(s.g),s.b=No(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===er?Zc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gi]:{primaries:t,whitePoint:n,transfer:Zc,toXYZ:Np,fromXYZ:Dp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:n,transfer:Ue,toXYZ:Np,fromXYZ:Dp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),i}const Me=H_();function Os(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function No(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ro;class G_{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ro===void 0&&(ro=dl("canvas")),ro.width=t.width,ro.height=t.height;const s=ro.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ro}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=dl("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Os(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Os(e[n]/255)*255):e[n]=Os(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let V_=0;class cd{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:V_++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qh(s[o].image)):r.push(qh(s[o]))}else r=qh(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function qh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?G_.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}let W_=0;const Zh=new P;class _n extends Mr{constructor(t=_n.DEFAULT_IMAGE,e=_n.DEFAULT_MAPPING,n=as,s=as,r=An,o=ls,a=Bi,l=di,c=_n.DEFAULT_ANISOTROPY,h=er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W_++}),this.uuid=$i(),this.name="",this.source=new cd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zh).x}get height(){return this.source.getSize(Zh).y}get depth(){return this.source.getSize(Zh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sg)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Kr:t.x=t.x-Math.floor(t.x);break;case as:t.x=t.x<0?0:1;break;case Vc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Kr:t.y=t.y-Math.floor(t.y);break;case as:t.y=t.y<0?0:1;break;case Vc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=sg;_n.DEFAULT_ANISOTROPY=1;const fp=class fp{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,M=(d+1)/2,b=(g+1)/2,w=(h+f)/4,x=(u+_)/4,S=(p+m)/4;return y>M&&y>b?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=x/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fp.prototype.isVector4=!0;let ze=fp;class $_ extends Mr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new cd(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vi extends $_{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class xg extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Mg extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Mh=class Mh{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,p,_,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,p,_,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mh().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/oo.setFromMatrixColumn(t,0).length(),r=1/oo.setFromMatrixColumn(t,1).length(),o=1/oo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,p=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,p=c*h,_=c*u;e[0]=f+_*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,p=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,p=a*h,_=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-_*u}else if(t.order==="XZY"){const f=o*l,d=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(X_,t,q_)}lookAt(t,e,n){const s=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),$s.crossVectors(n,ni),$s.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),$s.crossVectors(n,ni)),$s.normalize(),Ul.crossVectors(ni,$s),s[0]=$s.x,s[4]=Ul.x,s[8]=ni.x,s[1]=$s.y,s[5]=Ul.y,s[9]=ni.y,s[2]=$s.z,s[6]=Ul.z,s[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],y=n[7],M=n[11],b=n[15],w=s[0],x=s[4],S=s[8],C=s[12],A=s[1],N=s[5],U=s[9],O=s[13],I=s[2],B=s[6],q=s[10],$=s[14],ot=s[3],Y=s[7],nt=s[11],rt=s[15];return r[0]=o*w+a*A+l*I+c*ot,r[4]=o*x+a*N+l*B+c*Y,r[8]=o*S+a*U+l*q+c*nt,r[12]=o*C+a*O+l*$+c*rt,r[1]=h*w+u*A+f*I+d*ot,r[5]=h*x+u*N+f*B+d*Y,r[9]=h*S+u*U+f*q+d*nt,r[13]=h*C+u*O+f*$+d*rt,r[2]=p*w+_*A+m*I+g*ot,r[6]=p*x+_*N+m*B+g*Y,r[10]=p*S+_*U+m*q+g*nt,r[14]=p*C+_*O+m*$+g*rt,r[3]=v*w+y*A+M*I+b*ot,r[7]=v*x+y*N+M*B+b*Y,r[11]=v*S+y*U+M*q+b*nt,r[15]=v*C+y*O+M*$+b*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],_=t[7],m=t[11],g=t[15],v=l*d-c*f,y=a*d-c*u,M=a*f-l*u,b=o*d-c*h,w=o*f-l*h,x=o*u-a*h;return e*(_*v-m*y+g*M)-n*(p*v-m*b+g*w)+s*(p*y-_*b+g*x)-r*(p*M-_*w+m*x)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],_=t[13],m=t[14],g=t[15],v=e*a-n*o,y=e*l-s*o,M=e*c-r*o,b=n*l-s*a,w=n*c-r*a,x=s*c-r*l,S=h*_-u*p,C=h*m-f*p,A=h*g-d*p,N=u*m-f*_,U=u*g-d*_,O=f*g-d*m,I=v*O-y*U+M*N+b*A-w*C+x*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/I;return t[0]=(a*O-l*U+c*N)*B,t[1]=(s*U-n*O-r*N)*B,t[2]=(_*x-m*w+g*b)*B,t[3]=(f*w-u*x-d*b)*B,t[4]=(l*A-o*O-c*C)*B,t[5]=(e*O-s*A+r*C)*B,t[6]=(m*M-p*x-g*y)*B,t[7]=(h*x-f*M+d*y)*B,t[8]=(o*U-a*A+c*S)*B,t[9]=(n*A-e*U-r*S)*B,t[10]=(p*w-_*M+g*v)*B,t[11]=(u*M-h*w-d*v)*B,t[12]=(a*C-o*N-l*S)*B,t[13]=(e*N-n*C+s*S)*B,t[14]=(_*y-p*b-m*v)*B,t[15]=(h*b-u*y+f*v)*B,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,_=o*h,m=o*u,g=a*u,v=l*c,y=l*h,M=l*u,b=n.x,w=n.y,x=n.z;return s[0]=(1-(_+g))*b,s[1]=(d+M)*b,s[2]=(p-y)*b,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(f+g))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(p+y)*x,s[9]=(m-v)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=oo.set(s[0],s[1],s[2]).length();const a=oo.set(s[4],s[5],s[6]).length(),l=oo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ci.copy(this);const c=1/o,h=1/a,u=1/l;return Ci.elements[0]*=c,Ci.elements[1]*=c,Ci.elements[2]*=c,Ci.elements[4]*=h,Ci.elements[5]*=h,Ci.elements[6]*=h,Ci.elements[8]*=u,Ci.elements[9]*=u,Ci.elements[10]*=u,e.setFromRotationMatrix(Ci),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Hi,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===Hi)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===fl)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Hi,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===Hi)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===fl)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Mh.prototype.isMatrix4=!0;let Vt=Mh;const oo=new P,Ci=new Vt,X_=new P(0,0,0),q_=new P(1,1,1),$s=new P,Ul=new P,ni=new P,Up=new Vt,kp=new pn;class Ti{constructor(t=0,e=0,n=0,s=Ti.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Up.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Up,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kp.setFromEuler(this),this.setFromQuaternion(kp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ti.DEFAULT_ORDER="XYZ";class yg{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Z_=0;const Fp=new P,ao=new pn,vs=new Vt,kl=new P,fa=new P,Y_=new P,K_=new pn,Op=new P(1,0,0),zp=new P(0,1,0),Bp=new P(0,0,1),Hp={type:"added"},Q_={type:"removed"},lo={type:"childadded",child:null},Yh={type:"childremoved",child:null};class Ze extends Mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Z_++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ze.DEFAULT_UP.clone();const t=new P,e=new Ti,n=new pn,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new Qt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=Ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ao.setFromAxisAngle(t,e),this.quaternion.multiply(ao),this}rotateOnWorldAxis(t,e){return ao.setFromAxisAngle(t,e),this.quaternion.premultiply(ao),this}rotateX(t){return this.rotateOnAxis(Op,t)}rotateY(t){return this.rotateOnAxis(zp,t)}rotateZ(t){return this.rotateOnAxis(Bp,t)}translateOnAxis(t,e){return Fp.copy(t).applyQuaternion(this.quaternion),this.position.add(Fp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Op,t)}translateY(t){return this.translateOnAxis(zp,t)}translateZ(t){return this.translateOnAxis(Bp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?kl.copy(t):kl.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vs.lookAt(fa,kl,this.up):vs.lookAt(kl,fa,this.up),this.quaternion.setFromRotationMatrix(vs),s&&(vs.extractRotation(s.matrixWorld),ao.setFromRotationMatrix(vs),this.quaternion.premultiply(ao.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hp),lo.child=t,this.dispatchEvent(lo),lo.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Q_),Yh.child=t,this.dispatchEvent(Yh),Yh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vs.multiply(t.parent.matrixWorld)),t.applyMatrix4(vs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hp),lo.child=t,this.dispatchEvent(lo),lo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,t,Y_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,K_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ze.DEFAULT_UP=new P(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Kn extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const J_={type:"move"};class Kh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(J_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Kn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const bg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xs={h:0,s:0,l:0},Fl={h:0,s:0,l:0};function Qh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class X{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Me.workingColorSpace){if(t=od(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Qh(o,r,t+1/3),this.g=Qh(o,r,t),this.b=Qh(o,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){const n=bg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}copyLinearToSRGB(t){return this.r=No(t.r),this.g=No(t.g),this.b=No(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return Me.workingToColorSpace(Un.copy(this),t),Math.round(de(Un.r*255,0,255))*65536+Math.round(de(Un.g*255,0,255))*256+Math.round(de(Un.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(Un.copy(this),e);const n=Un.r,s=Un.g,r=Un.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(Un.copy(this),e),t.r=Un.r,t.g=Un.g,t.b=Un.b,t}getStyle(t=We){Me.workingToColorSpace(Un.copy(this),t);const e=Un.r,n=Un.g,s=Un.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xs),this.setHSL(Xs.h+t,Xs.s+e,Xs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xs),t.getHSL(Fl);const n=Va(Xs.h,Fl.h,e),s=Va(Xs.s,Fl.s,e),r=Va(Xs.l,Fl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Un=new X;X.NAMES=bg;class hd extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Li=new P,xs=new P,Jh=new P,Ms=new P,co=new P,ho=new P,Gp=new P,jh=new P,tu=new P,eu=new P,nu=new ze,iu=new ze,su=new ze;class Ui{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Li.subVectors(t,e),s.cross(Li);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Li.subVectors(s,e),xs.subVectors(n,e),Jh.subVectors(t,e);const o=Li.dot(Li),a=Li.dot(xs),l=Li.dot(Jh),c=xs.dot(xs),h=xs.dot(Jh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ms)===null?!1:Ms.x>=0&&Ms.y>=0&&Ms.x+Ms.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ms)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ms.x),l.addScaledVector(o,Ms.y),l.addScaledVector(a,Ms.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return nu.setScalar(0),iu.setScalar(0),su.setScalar(0),nu.fromBufferAttribute(t,e),iu.fromBufferAttribute(t,n),su.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(nu,r.x),o.addScaledVector(iu,r.y),o.addScaledVector(su,r.z),o}static isFrontFacing(t,e,n,s){return Li.subVectors(n,e),xs.subVectors(t,e),Li.cross(xs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),xs.subVectors(this.a,this.b),Li.cross(xs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ui.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ui.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Ui.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Ui.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ui.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;co.subVectors(s,n),ho.subVectors(r,n),jh.subVectors(t,n);const l=co.dot(jh),c=ho.dot(jh);if(l<=0&&c<=0)return e.copy(n);tu.subVectors(t,s);const h=co.dot(tu),u=ho.dot(tu);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(co,o);eu.subVectors(t,r);const d=co.dot(eu),p=ho.dot(eu);if(p>=0&&d<=p)return e.copy(r);const _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(ho,a);const m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Gp.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Gp,a);const g=1/(m+_+f);return o=_*g,a=f*g,e.copy(n).addScaledVector(co,o).addScaledVector(ho,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ps{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pi):Pi.fromBufferAttribute(r,o),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ol.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ol.copy(n.boundingBox)),Ol.applyMatrix4(t.matrixWorld),this.union(Ol)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(da),zl.subVectors(this.max,da),uo.subVectors(t.a,da),fo.subVectors(t.b,da),po.subVectors(t.c,da),qs.subVectors(fo,uo),Zs.subVectors(po,fo),Tr.subVectors(uo,po);let e=[0,-qs.z,qs.y,0,-Zs.z,Zs.y,0,-Tr.z,Tr.y,qs.z,0,-qs.x,Zs.z,0,-Zs.x,Tr.z,0,-Tr.x,-qs.y,qs.x,0,-Zs.y,Zs.x,0,-Tr.y,Tr.x,0];return!ru(e,uo,fo,po,zl)||(e=[1,0,0,0,1,0,0,0,1],!ru(e,uo,fo,po,zl))?!1:(Bl.crossVectors(qs,Zs),e=[Bl.x,Bl.y,Bl.z],ru(e,uo,fo,po,zl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ys[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ys[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ys[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ys[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ys[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ys[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ys[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ys[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ys),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ys=[new P,new P,new P,new P,new P,new P,new P,new P],Pi=new P,Ol=new ps,uo=new P,fo=new P,po=new P,qs=new P,Zs=new P,Tr=new P,da=new P,zl=new P,Bl=new P,Er=new P;function ru(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Er.fromArray(i,r);const a=s.x*Math.abs(Er.x)+s.y*Math.abs(Er.y)+s.z*Math.abs(Er.z),l=t.dot(Er),c=e.dot(Er),h=n.dot(Er);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const cn=new P,Hl=new lt;let j_=0;class qe extends Mr{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:j_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gg,this.updateRanges=[],this.gpuType=bi,this.version=0,this._normalizationScale=t!==void 0?yh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hl.fromBufferAttribute(this,e),Hl.applyMatrix3(t),this.setXY(e,Hl.x,Hl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ad(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):ld(t,this.array)}}class Sg extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class wg extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class oe extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}}const tv=new ps,pa=new P,ou=new P;class ms{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):tv.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pa.subVectors(t,this.center);const e=pa.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(pa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ou.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pa.copy(t.center).add(ou)),this.expandByPoint(pa.copy(t.center).sub(ou))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let ev=0;const vi=new Vt,au=new Ze,mo=new P,ii=new ps,ma=new ps,Sn=new P;class Ye extends Mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(y_(t)?wg:Sg)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,e,n){return vi.makeTranslation(t,e,n),this.applyMatrix4(vi),this}scale(t,e,n){return vi.makeScale(t,e,n),this.applyMatrix4(vi),this}lookAt(t){return au.lookAt(t),au.updateMatrix(),this.applyMatrix4(au.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ps);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ma.setFromBufferAttribute(a),this.morphTargetsRelative?(Sn.addVectors(ii.min,ma.min),ii.expandByPoint(Sn),Sn.addVectors(ii.max,ma.max),ii.expandByPoint(Sn)):(ii.expandByPoint(ma.min),ii.expandByPoint(ma.max))}ii.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Sn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Sn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Sn.fromBufferAttribute(a,c),l&&(mo.fromBufferAttribute(t,c),Sn.add(mo)),s=Math.max(s,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new P,l[C]=new P;const h=new P,u=new P,f=new P,d=new lt,p=new lt,_=new lt,m=new P,g=new P;function v(C,A,N){c[C]=c[A]=c[N]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,N),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),_.fromBufferAttribute(r,N),u.sub(h),f.sub(h),p.sub(d),_.sub(d);const U=1/(p.x*_.y-_.x*p.y);isFinite(U)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(U),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(U),a[C].add(m),a[A].add(m),a[N].add(m),l[C].add(g),l[A].add(g),l[N].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,A=y.length;C<A;++C){const N=y[C],U=N.start,O=N.count;for(let I=U,B=U+O;I<B;I+=3)v(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const M=new P,b=new P,w=new P,x=new P;function S(C){w.fromBufferAttribute(s,C),x.copy(w);const A=a[C];M.copy(A),M.sub(w.multiplyScalar(w.dot(A))).normalize(),b.crossVectors(x,A);const U=b.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,U)}for(let C=0,A=n.count;C<A;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Sn.fromBufferAttribute(t,e),Sn.normalize(),t.setXYZ(e,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new qe(f,h,u)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ye,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nv{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gg,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Vp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Vp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Vp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=$i()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Gn=new P;class ud{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?yh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix4(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyNormalMatrix(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.transformDirection(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Yc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ud(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Yc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ad(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):ld(t,this.data.array)}}const lu=new P,iv=new P,sv=new Qt;class Js{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=lu.subVectors(n,e).cross(iv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(lu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||sv.getNormalMatrix(t),s=this.coplanarPoint(lu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let rv=0;class Wi extends Mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=Po,this.side=gr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ym,this.blendDst=Km,this.blendEquation=So,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new X(0,0,0),this.blendAlpha=0,this.depthFunc=al,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=m_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wh,this.stencilZFail=Wh,this.stencilZPass=Wh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new X().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Js().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new lt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const bs=new P,cu=new P,Gl=new P,Vl=new P;class bh{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=bs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bs.copy(this.origin).addScaledVector(this.direction,e),bs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){cu.copy(t).add(e).multiplyScalar(.5),Gl.copy(e).sub(t).normalize(),Vl.copy(this.origin).sub(cu);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Gl),a=Vl.dot(this.direction),l=-Vl.dot(Gl),c=Vl.lengthSq(),h=Math.abs(1-o*o);let u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(cu).addScaledVector(Gl,f),d}intersectSphere(t,e){if(t.radius<0)return null;bs.subVectors(t.center,this.origin);const n=bs.dot(this.direction),s=bs.dot(bs)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bs)!==null}intersectTriangle(t,e,n,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,_=e.y-o.y,m=e.z-o.z,g=n.x-o.x,v=n.y-o.y,y=n.z-o.z,M=Math.abs(l),b=Math.abs(c),w=Math.abs(h);let x,S,C,A,N,U,O,I,B,q,$,ot;if(M>=b&&M>=w?(C=l,U=u,B=p,ot=g,l>=0?(x=c,S=h,A=f,N=d,O=_,I=m,q=v,$=y):(x=h,S=c,A=d,N=f,O=m,I=_,q=y,$=v)):b>=w?(C=c,U=f,B=_,ot=v,c>=0?(x=h,S=l,A=d,N=u,O=m,I=p,q=y,$=g):(x=l,S=h,A=u,N=d,O=p,I=m,q=g,$=y)):(C=h,U=d,B=m,ot=y,h>=0?(x=l,S=c,A=u,N=f,O=p,I=_,q=g,$=v):(x=c,S=l,A=f,N=u,O=_,I=p,q=v,$=g)),C===0)return null;const Y=x/C,nt=S/C,rt=1/C,Ct=A-Y*U,Ot=N-nt*U,K=O-Y*B,bt=I-nt*B,Pt=q-Y*ot,Gt=$-nt*ot,wt=Pt*bt-Gt*K,$t=Ct*Gt-Ot*Pt,Xe=K*Ot-bt*Ct;if(s){if(wt<0||$t<0||Xe<0)return null}else if((wt<0||$t<0||Xe<0)&&(wt>0||$t>0||Xe>0))return null;const Zt=wt+$t+Xe;if(Zt===0)return null;const ue=rt*(wt*U+$t*B+Xe*ot);return(Zt>0?ue<0:ue>0)?null:this.at(ue/Zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class mn extends Wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new X(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=Qf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Wp=new Vt,Ar=new bh,Wl=new ms,$p=new P,$l=new P,Xl=new P,ql=new P,hu=new P,Zl=new P,Xp=new P,Yl=new P;class Te extends Ze{constructor(t=new Ye,e=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Zl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(hu.fromBufferAttribute(u,t),o?Zl.addScaledVector(hu,h):Zl.addScaledVector(hu.sub(e),h))}e.add(Zl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wl.copy(n.boundingSphere),Wl.applyMatrix4(r),Ar.copy(t.ray).recast(t.near),!(Wl.containsPoint(Ar.origin)===!1&&(Ar.intersectSphere(Wl,$p)===null||Ar.origin.distanceToSquared($p)>(t.far-t.near)**2))&&(Wp.copy(r).invert(),Ar.copy(t.ray).applyMatrix4(Wp),!(n.boundingBox!==null&&Ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ar)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,b=y;M<b;M+=3){const w=a.getX(M),x=a.getX(M+1),S=a.getX(M+2);s=Kl(this,g,t,n,c,h,u,w,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){const v=a.getX(m),y=a.getX(m+1),M=a.getX(m+2);s=Kl(this,o,t,n,c,h,u,v,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,b=y;M<b;M+=3){const w=M,x=M+1,S=M+2;s=Kl(this,g,t,n,c,h,u,w,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){const v=m,y=m+1,M=m+2;s=Kl(this,o,t,n,c,h,u,v,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function ov(i,t,e,n,s,r,o,a){let l;if(t.side===Xn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===gr,a),l===null)return null;Yl.copy(a),Yl.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Yl);return c<e.near||c>e.far?null:{distance:c,point:Yl.clone(),object:i}}function Kl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,$l),i.getVertexPosition(l,Xl),i.getVertexPosition(c,ql);const h=ov(i,t,e,n,$l,Xl,ql,Xp);if(h){const u=new P;Ui.getBarycoord(Xp,$l,Xl,ql,u),s&&(h.uv=Ui.getInterpolatedAttribute(s,a,l,c,u,new lt)),r&&(h.uv1=Ui.getInterpolatedAttribute(r,a,l,c,u,new lt)),o&&(h.normal=Ui.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new P,materialIndex:0};Ui.getNormal($l,Xl,ql,f.normal),h.face=f,h.barycoord=u}return h}const ga=new ze,qp=new ze,Zp=new ze,av=new ze,Yp=new Vt,Ql=new P,uu=new ms,Kp=new Vt,fu=new bh;class lv extends Te{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ap,this.bindMatrix=new Vt,this.bindMatrixInverse=new Vt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ps),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ql),this.boundingBox.expandByPoint(Ql)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ms),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ql),this.boundingSphere.expandByPoint(Ql)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uu.copy(this.boundingSphere),uu.applyMatrix4(s),t.ray.intersectsSphere(uu)!==!1&&(Kp.copy(s).invert(),fu.copy(t.ray).applyMatrix4(Kp),!(this.boundingBox!==null&&fu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,fu)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new ze,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ap?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===a_?this.bindMatrixInverse.copy(this.bindMatrix).invert():Bt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;qp.fromBufferAttribute(s.attributes.skinIndex,t),Zp.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(ga.copy(e),e.set(0,0,0,0)):(ga.set(e.x,e.y,e.z,1),e.set(0,0,0)),ga.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const o=Zp.getComponent(r);if(o!==0){const a=qp.getComponent(r);Yp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(av.copy(ga).applyMatrix4(Yp),o)}}return e.isVector4&&(e.w=ga.w),e.applyMatrix4(this.bindMatrixInverse)}}class Tg extends Ze{constructor(){super(),this.isBone=!0,this.type="Bone"}}class fd extends _n{constructor(t=null,e=1,n=1,s,r,o,a,l,c=gn,h=gn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Qp=new Vt,cv=new Vt;class dd{constructor(t=[],e=[]){this.uuid=$i(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Bt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Vt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Vt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:cv;Qp.multiplyMatrices(a,e[r]),Qp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new dd(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new fd(e,t,t,Bi,bi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const r=t.bones[n];let o=e[r];o===void 0&&(Bt("Skeleton: No bone found with UUID:",r),o=new Tg),this.bones.push(o),this.boneInverses.push(new Vt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const o=e[s];t.bones.push(o.uuid);const a=n[s];t.boneInverses.push(a.toArray())}return t}}class qo extends qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const go=new Vt,Jp=new Vt,Jl=[],jp=new ps,hv=new Vt,_a=new Te,va=new ms;class Zo extends Te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ps),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,go),jp.copy(t.boundingBox).applyMatrix4(go),this.boundingBox.union(jp)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ms),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,go),va.copy(t.boundingSphere).applyMatrix4(go),this.boundingSphere.union(va)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(_a.geometry=this.geometry,_a.material=this.material,_a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(n),t.ray.intersectsSphere(va)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,go),Jp.multiplyMatrices(n,go),_a.matrixWorld=Jp,_a.raycast(t,Jl);for(let o=0,a=Jl.length;o<a;o++){const l=Jl[o];l.instanceId=r,l.object=this,e.push(l)}Jl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new qo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fd(new Float32Array(s*this.count),s,this.count,ed,bi));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Rr=new ms,uv=new lt(.5,.5),jl=new P;class pl{constructor(t=new Js,e=new Js,n=new Js,s=new Js,r=new Js,o=new Js){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hi,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],y=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-o,d-h,g-p,b-v).normalize(),s[1].setComponents(c+o,d+h,g+p,b+v).normalize(),s[2].setComponents(c+a,d+u,g+_,b+y).normalize(),s[3].setComponents(c-a,d-u,g-_,b-y).normalize(),n)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,d-f,g-m,b-M).normalize();else if(s[4].setComponents(c-l,d-f,g-m,b-M).normalize(),e===Hi)s[5].setComponents(c+l,d+f,g+m,b+M).normalize();else if(e===fl)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rr)}intersectsSprite(t){Rr.center.set(0,0,0);const e=uv.distanceTo(t.center);return Rr.radius=.7071067811865476+e,Rr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rr)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(jl.x=s.normal.x>0?t.max.x:t.min.x,jl.y=s.normal.y>0?t.max.y:t.min.y,jl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(jl)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const t0=new Vt;class pd{constructor(){this.coordinateSystem=Hi,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];t0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new pl),n[s].setFromProjectionMatrix(t0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new pl),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new pd().copy(this)}}class Eg extends Wi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new X(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Kc=new P,Qc=new P,e0=new Vt,xa=new bh,tc=new ms,du=new P,n0=new P;class md extends Ze{constructor(t=new Ye,e=new Eg){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Kc.fromBufferAttribute(e,s-1),Qc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Kc.distanceTo(Qc);t.setAttribute("lineDistance",new oe(n,1))}else Bt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(s),tc.radius+=r,t.ray.intersectsSphere(tc)===!1)return;e0.copy(s).invert(),xa.copy(t.ray).applyMatrix4(e0);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=c){const g=h.getX(_),v=h.getX(_+1),y=ec(this,t,xa,l,g,v,_);y&&e.push(y)}if(this.isLineLoop){const _=h.getX(p-1),m=h.getX(d),g=ec(this,t,xa,l,_,m,p-1);g&&e.push(g)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=c){const g=ec(this,t,xa,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){const _=ec(this,t,xa,l,p-1,d,p-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ec(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(Kc.fromBufferAttribute(a,s),Qc.fromBufferAttribute(a,r),e.distanceSqToSegment(Kc,Qc,du,n0)>n)return;du.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(du);if(!(c<t.near||c>t.far))return{distance:c,point:n0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const i0=new P,s0=new P;class fv extends md{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)i0.fromBufferAttribute(e,s),s0.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+i0.distanceTo(s0);t.setAttribute("lineDistance",new oe(n,1))}else Bt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class dv extends md{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Ag extends Wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new X(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const r0=new Vt,bf=new bh,nc=new ms,ic=new P;class pv extends Ze{constructor(t=new Ye,e=new Ag){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nc.copy(n.boundingSphere),nc.applyMatrix4(s),nc.radius+=r,t.ray.intersectsSphere(nc)===!1)return;r0.copy(s).invert(),bf.copy(t.ray).applyMatrix4(r0);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,_=d;p<_;p++){const m=c.getX(p);ic.fromBufferAttribute(u,m),o0(ic,m,l,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,_=d;p<_;p++)ic.fromBufferAttribute(u,p),o0(ic,p,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function o0(i,t,e,n,s,r,o){const a=bf.distanceSqToPoint(i);if(a<e){const l=new P;bf.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Rg extends _n{constructor(t=[],e=Vo,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class gd extends _n{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Jr extends _n{constructor(t,e,n=fs,s,r,o,a=gn,l=gn,c,h=_r,u=1){if(h!==_r&&h!==sr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cd(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Cg extends Jr{constructor(t,e=fs,n=Vo,s,r,o=gn,a=gn,l,c=_r){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Lg extends _n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Jn extends Ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function p(_,m,g,v,y,M,b,w,x,S,C){const A=M/x,N=b/S,U=M/2,O=b/2,I=w/2,B=x+1,q=S+1;let $=0,ot=0;const Y=new P;for(let nt=0;nt<q;nt++){const rt=nt*N-O;for(let Ct=0;Ct<B;Ct++){const Ot=Ct*A-U;Y[_]=Ot*v,Y[m]=rt*y,Y[g]=I,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[m]=0,Y[g]=w>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(Ct/x),u.push(1-nt/S),$+=1}}for(let nt=0;nt<S;nt++)for(let rt=0;rt<x;rt++){const Ct=f+rt+B*nt,Ot=f+rt+B*(nt+1),K=f+(rt+1)+B*(nt+1),bt=f+(rt+1)+B*nt;l.push(Ct,Ot,bt),l.push(Ot,K,bt),ot+=6}a.addGroup(d,ot,C),d+=ot,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class _d extends Ye{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+r,_=s+1,m=new P,g=new P;for(let v=0;v<=p;v++){let y=0,M=0,b=0,w=0;if(v<=n){const C=v/n,A=C*Math.PI/2;M=-h-t*Math.cos(A),b=t*Math.sin(A),w=-t*Math.cos(A),y=C*u}else if(v<=n+r){const C=(v-n)/r;M=-h+C*e,b=t,w=0,y=u+C*f}else{const C=(v-n-r)/n,A=C*Math.PI/2;M=h+t*Math.sin(A),b=t*Math.cos(A),w=t*Math.sin(A),y=u+f+C*u}const x=Math.max(0,Math.min(1,y/d));let S=0;v===0?S=.5/s:v===p&&(S=-.5/s);for(let C=0;C<=s;C++){const A=C/s,N=A*Math.PI*2,U=Math.sin(N),O=Math.cos(N);g.x=-b*O,g.y=M,g.z=b*U,a.push(g.x,g.y,g.z),m.set(-b*O,w,b*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+S,x)}if(v>0){const C=(v-1)*_;for(let A=0;A<s;A++){const N=C+A,U=C+A+1,O=v*_+A,I=v*_+A+1;o.push(N,U,O),o.push(U,I,O)}}}this.setIndex(o),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _d(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Sh extends Ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new P,h=new lt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sh(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class jn extends Ye{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const _=[],m=n/2;let g=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(d,2));function v(){const M=new P,b=new P;let w=0;const x=(e-t)/n;for(let S=0;S<=r;S++){const C=[],A=S/r,N=A*(e-t)+t;for(let U=0;U<=s;U++){const O=U/s,I=O*l+a,B=Math.sin(I),q=Math.cos(I);b.x=N*B,b.y=-A*n+m,b.z=N*q,u.push(b.x,b.y,b.z),M.set(B,x,q).normalize(),f.push(M.x,M.y,M.z),d.push(O,1-A),C.push(p++)}_.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){const A=_[C][S],N=_[C+1][S],U=_[C+1][S+1],O=_[C][S+1];(t>0||C!==0)&&(h.push(A,N,O),w+=3),(e>0||C!==r-1)&&(h.push(N,U,O),w+=3)}c.addGroup(g,w,0),g+=w}function y(M){const b=p,w=new lt,x=new P;let S=0;const C=M===!0?t:e,A=M===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;const N=p;for(let U=0;U<=s;U++){const I=U/s*l+a,B=Math.cos(I),q=Math.sin(I);x.x=C*q,x.y=m*A,x.z=C*B,u.push(x.x,x.y,x.z),f.push(0,A,0),w.x=B*.5+.5,w.y=q*.5*A+.5,d.push(w.x,w.y),p++}for(let U=0;U<s;U++){const O=b+U,I=N+U;M===!0?h.push(I,I+1,O):h.push(I+1,I,O),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Gs extends jn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Gs(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wh extends Ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new P,M=new P,b=new P;for(let w=0;w<e.length;w+=3)d(e[w+0],y),d(e[w+1],M),d(e[w+2],b),l(y,M,b,v)}function l(v,y,M,b){const w=b+1,x=[];for(let S=0;S<=w;S++){x[S]=[];const C=v.clone().lerp(M,S/w),A=y.clone().lerp(M,S/w),N=w-S;for(let U=0;U<=N;U++)U===0&&S===w?x[S][U]=C:x[S][U]=C.clone().lerp(A,U/N)}for(let S=0;S<w;S++)for(let C=0;C<2*(w-S)-1;C++){const A=Math.floor(C/2);C%2===0?(f(x[S][A+1]),f(x[S+1][A]),f(x[S][A])):(f(x[S][A+1]),f(x[S+1][A+1]),f(x[S+1][A]))}}function c(v){const y=new P;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(v),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){const v=new P;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];const M=m(v)/2/Math.PI+.5,b=g(v)/Math.PI+.5;o.push(M,1-b)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){const y=o[v+0],M=o[v+2],b=o[v+4],w=Math.max(y,M,b),x=Math.min(y,M,b);w>.9&&x<.1&&(y<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,y){const M=v*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function p(){const v=new P,y=new P,M=new P,b=new P,w=new lt,x=new lt,S=new lt;for(let C=0,A=0;C<r.length;C+=9,A+=6){v.set(r[C+0],r[C+1],r[C+2]),y.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),w.set(o[A+0],o[A+1]),x.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),b.copy(v).add(y).add(M).divideScalar(3);const N=m(b);_(w,A+0,v,N),_(x,A+2,y,N),_(S,A+4,M,N)}}function _(v,y,M,b){b<0&&v.x===1&&(o[y]=v.x-1),M.x===0&&M.z===0&&(o[y]=b/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wh(t.vertices,t.indices,t.radius,t.detail)}}class gs{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Bt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new lt:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new P,s=[],r=[],o=[],a=new P,l=new Vt;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(de(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(de(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class vd extends gs{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new lt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class mv extends vd{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function xd(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const a0=new P,l0=new P,pu=new xd,mu=new xd,gu=new xd;class Pg extends gs{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(l0.subVectors(s[0],s[1]).add(s[0]),c=l0);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(a0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=a0),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),pu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,_,m),mu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,_,m),gu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(pu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),mu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),gu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(pu.calc(l),mu.calc(l),gu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function c0(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function gv(i,t){const e=1-i;return e*e*t}function _v(i,t){return 2*(1-i)*i*t}function vv(i,t){return i*i*t}function Wa(i,t,e,n){return gv(i,t)+_v(i,e)+vv(i,n)}function xv(i,t){const e=1-i;return e*e*e*t}function Mv(i,t){const e=1-i;return 3*e*e*i*t}function yv(i,t){return 3*(1-i)*i*i*t}function bv(i,t){return i*i*i*t}function $a(i,t,e,n,s){return xv(i,t)+Mv(i,e)+yv(i,n)+bv(i,s)}class Ig extends gs{constructor(t=new lt,e=new lt,n=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new lt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($a(t,s.x,r.x,o.x,a.x),$a(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Sv extends gs{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($a(t,s.x,r.x,o.x,a.x),$a(t,s.y,r.y,o.y,a.y),$a(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ng extends gs{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wv extends gs{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dg extends gs{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Wa(t,s.x,r.x,o.x),Wa(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ug extends gs{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Wa(t,s.x,r.x,o.x),Wa(t,s.y,r.y,o.y),Wa(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kg extends gs{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(c0(a,l.x,c.x,h.x,u.x),c0(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new lt().fromArray(s))}return this}}var Jc=Object.freeze({__proto__:null,ArcCurve:mv,CatmullRomCurve3:Pg,CubicBezierCurve:Ig,CubicBezierCurve3:Sv,EllipseCurve:vd,LineCurve:Ng,LineCurve3:wv,QuadraticBezierCurve:Dg,QuadraticBezierCurve3:Ug,SplineCurve:kg});class Tv extends gs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Jc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class h0 extends Tv{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ng(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Dg(this.currentPoint.clone(),new lt(t,e),new lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Ig(this.currentPoint.clone(),new lt(t,e),new lt(n,s),new lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new kg(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new vd(t,e,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Yo extends h0{constructor(t){super(t),this.uuid=$i(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new h0().fromJSON(s))}return this}}function Ev(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Fg(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Pv(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let f=e;f<s;f+=e){const d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ml(r,o,e,a,l,c,0),o}function Fg(i,t,e,n,s){let r;if(s===Gv(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=u0(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=u0(o/n|0,i[o],i[o+1],r);return r&&Ko(r,r.next)&&(_l(r),r=r.next),r}function jr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ko(e,e.next)||Je(e.prev,e,e.next)===0)){if(_l(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ml(i,t,e,n,s,r,o){if(!i)return;!o&&r&&kv(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Rv(i,n,s,r):Av(i)){t.push(l.i,i.i,c.i),_l(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Cv(jr(i),t),ml(i,t,e,n,s,r,2)):o===2&&Lv(i,t,e,n,s,r):ml(jr(i),t,e,n,s,r,1);break}}}function Av(i){const t=i.prev,e=i,n=i.next;if(Je(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Da(s,a,r,l,o,c,p.x,p.y)&&Je(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Rv(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Je(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),_=Math.max(a,l,c),m=Math.max(h,u,f),g=Sf(d,p,t,e,n),v=Sf(_,m,t,e,n);let y=i.prevZ,M=i.nextZ;for(;y&&y.z>=g&&M&&M.z<=v;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Da(a,h,l,u,c,f,y.x,y.y)&&Je(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Da(a,h,l,u,c,f,M.x,M.y)&&Je(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Da(a,h,l,u,c,f,y.x,y.y)&&Je(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Da(a,h,l,u,c,f,M.x,M.y)&&Je(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Cv(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Ko(n,s)&&zg(n,e,e.next,s)&&gl(n,s)&&gl(s,n)&&(t.push(n.i,e.i,s.i),_l(e),_l(e.next),e=i=s),e=e.next}while(e!==i);return jr(e)}function Lv(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&zv(o,a)){let l=Bg(o,a);o=jr(o,o.next),l=jr(l,l.next),ml(o,t,e,n,s,r,0),ml(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Pv(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Fg(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ov(c))}s.sort(Iv);for(let r=0;r<s.length;r++)e=Nv(s[r],e);return e}function Iv(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Nv(i,t){const e=Dv(i,t);if(!e)return t;const n=Bg(e,i);return jr(n,n.next),jr(e,e.next)}function Dv(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Ko(i,e))return e;do{if(Ko(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Og(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);gl(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Uv(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Uv(i,t){return Je(i.prev,i,t.prev)<0&&Je(t.next,i,i.next)<0}function kv(i,t,e,n){let s=i;do s.z===0&&(s.z=Sf(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Fv(s)}function Fv(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Sf(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ov(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Og(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Da(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Og(i,t,e,n,s,r,o,a)}function zv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Bv(i,t)&&(gl(i,t)&&gl(t,i)&&Hv(i,t)&&(Je(i.prev,i,t.prev)||Je(i,t.prev,t))||Ko(i,t)&&Je(i.prev,i,i.next)>0&&Je(t.prev,t,t.next)>0)}function Je(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ko(i,t){return i.x===t.x&&i.y===t.y}function zg(i,t,e,n){const s=rc(Je(i,t,e)),r=rc(Je(i,t,n)),o=rc(Je(e,n,i)),a=rc(Je(e,n,t));return!!(s!==r&&o!==a||s===0&&sc(i,e,t)||r===0&&sc(i,n,t)||o===0&&sc(e,i,n)||a===0&&sc(e,t,n))}function sc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function rc(i){return i>0?1:i<0?-1:0}function Bv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&zg(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function gl(i,t){return Je(i.prev,i,i.next)<0?Je(i,t,i.next)>=0&&Je(i,i.prev,t)>=0:Je(i,t,i.prev)<0||Je(i,i.next,t)<0}function Hv(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Bg(i,t){const e=wf(i.i,i.x,i.y),n=wf(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function u0(i,t,e,n){const s=wf(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _l(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wf(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gv(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Vv{static triangulate(t,e,n=2){return Ev(t,e,n)}}class Is{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Is.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];f0(t),d0(n,t);let o=t.length;e.forEach(f0);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,d0(n,e[l]);const a=Vv.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function f0(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function d0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Qo extends Ye{constructor(t=new Yo([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new oe(s,3)),this.setAttribute("uv",new oe(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Wv;let y,M=!1,b,w,x,S;if(g){y=g.getSpacedPoints(h),M=!0,f=!1;const st=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(h,st),w=new P,x=new P,S=new P}f||(m=0,d=0,p=0,_=0);const C=a.extractPoints(c);let A=C.shape;const N=C.holes;if(!Is.isClockWise(A)){A=A.reverse();for(let st=0,pt=N.length;st<pt;st++){const ut=N[st];Is.isClockWise(ut)&&(N[st]=ut.reverse())}}function O(st){const ut=10000000000000001e-36;let It=st[0];for(let St=1;St<=st.length;St++){const ee=St%st.length,zt=st[ee],xe=zt.x-It.x,be=zt.y-It.y,Re=xe*xe+be*be,F=Math.max(Math.abs(zt.x),Math.abs(zt.y),Math.abs(It.x),Math.abs(It.y)),an=ut*F*F;if(Re<=an){st.splice(ee,1),St--;continue}It=zt}}O(A),N.forEach(O);const I=N.length,B=A;for(let st=0;st<I;st++){const pt=N[st];A=A.concat(pt)}function q(st,pt,ut){return pt||Kt("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(pt,ut)}const $=A.length;function ot(st,pt,ut){let It,St,ee;const zt=st.x-pt.x,xe=st.y-pt.y,be=ut.x-st.x,Re=ut.y-st.y,F=zt*zt+xe*xe,an=zt*Re-xe*be;if(Math.abs(an)>Number.EPSILON){const ge=Math.sqrt(F),Be=Math.sqrt(be*be+Re*Re),vt=pt.x-xe/ge,en=pt.y+zt/ge,Xt=ut.x-Re/Be,Yt=ut.y+be/Be,R=((Xt-vt)*Re-(Yt-en)*be)/(zt*Re-xe*be);It=vt+zt*R-st.x,St=en+xe*R-st.y;const T=It*It+St*St;if(T<=2)return new lt(It,St);ee=Math.sqrt(T/2)}else{let ge=!1;zt>Number.EPSILON?be>Number.EPSILON&&(ge=!0):zt<-Number.EPSILON?be<-Number.EPSILON&&(ge=!0):Math.sign(xe)===Math.sign(Re)&&(ge=!0),ge?(It=-xe,St=zt,ee=Math.sqrt(F)):(It=zt,St=xe,ee=Math.sqrt(F/2))}return new lt(It/ee,St/ee)}const Y=[];for(let st=0,pt=B.length,ut=pt-1,It=st+1;st<pt;st++,ut++,It++)ut===pt&&(ut=0),It===pt&&(It=0),Y[st]=ot(B[st],B[ut],B[It]);const nt=[];let rt,Ct=Y.concat();for(let st=0,pt=I;st<pt;st++){const ut=N[st];rt=[];for(let It=0,St=ut.length,ee=St-1,zt=It+1;It<St;It++,ee++,zt++)ee===St&&(ee=0),zt===St&&(zt=0),rt[It]=ot(ut[It],ut[ee],ut[zt]);nt.push(rt),Ct=Ct.concat(rt)}let Ot;if(m===0)Ot=Is.triangulateShape(B,N);else{const st=[],pt=[];for(let ut=0;ut<m;ut++){const It=ut/m,St=d*Math.cos(It*Math.PI/2),ee=p*Math.sin(It*Math.PI/2)+_;for(let zt=0,xe=B.length;zt<xe;zt++){const be=q(B[zt],Y[zt],ee);$t(be.x,be.y,-St),It===0&&st.push(be)}for(let zt=0,xe=I;zt<xe;zt++){const be=N[zt];rt=nt[zt];const Re=[];for(let F=0,an=be.length;F<an;F++){const ge=q(be[F],rt[F],ee);$t(ge.x,ge.y,-St),It===0&&Re.push(ge)}It===0&&pt.push(Re)}}Ot=Is.triangulateShape(st,pt)}const K=Ot.length,bt=p+_;for(let st=0;st<$;st++){const pt=f?q(A[st],Ct[st],bt):A[st];M?(x.copy(b.normals[0]).multiplyScalar(pt.x),w.copy(b.binormals[0]).multiplyScalar(pt.y),S.copy(y[0]).add(x).add(w),$t(S.x,S.y,S.z)):$t(pt.x,pt.y,0)}for(let st=1;st<=h;st++)for(let pt=0;pt<$;pt++){const ut=f?q(A[pt],Ct[pt],bt):A[pt];M?(x.copy(b.normals[st]).multiplyScalar(ut.x),w.copy(b.binormals[st]).multiplyScalar(ut.y),S.copy(y[st]).add(x).add(w),$t(S.x,S.y,S.z)):$t(ut.x,ut.y,u/h*st)}for(let st=m-1;st>=0;st--){const pt=st/m,ut=d*Math.cos(pt*Math.PI/2),It=p*Math.sin(pt*Math.PI/2)+_;for(let St=0,ee=B.length;St<ee;St++){const zt=q(B[St],Y[St],It);$t(zt.x,zt.y,u+ut)}for(let St=0,ee=N.length;St<ee;St++){const zt=N[St];rt=nt[St];for(let xe=0,be=zt.length;xe<be;xe++){const Re=q(zt[xe],rt[xe],It);M?$t(Re.x,Re.y+y[h-1].y,y[h-1].x+ut):$t(Re.x,Re.y,u+ut)}}}Pt(),Gt();function Pt(){const st=s.length/3;if(f){let pt=0,ut=$*pt;for(let It=0;It<K;It++){const St=Ot[It];Xe(St[2]+ut,St[1]+ut,St[0]+ut)}pt=h+m*2,ut=$*pt;for(let It=0;It<K;It++){const St=Ot[It];Xe(St[0]+ut,St[1]+ut,St[2]+ut)}}else{for(let pt=0;pt<K;pt++){const ut=Ot[pt];Xe(ut[2],ut[1],ut[0])}for(let pt=0;pt<K;pt++){const ut=Ot[pt];Xe(ut[0]+$*h,ut[1]+$*h,ut[2]+$*h)}}n.addGroup(st,s.length/3-st,0)}function Gt(){const st=s.length/3;let pt=0;wt(B,pt),pt+=B.length;for(let ut=0,It=N.length;ut<It;ut++){const St=N[ut];wt(St,pt),pt+=St.length}n.addGroup(st,s.length/3-st,1)}function wt(st,pt){let ut=st.length;for(;--ut>=0;){const It=ut;let St=ut-1;St<0&&(St=st.length-1);for(let ee=0,zt=h+m*2;ee<zt;ee++){const xe=$*ee,be=$*(ee+1),Re=pt+It+xe,F=pt+St+xe,an=pt+St+be,ge=pt+It+be;Zt(Re,F,an,ge)}}}function $t(st,pt,ut){l.push(st),l.push(pt),l.push(ut)}function Xe(st,pt,ut){ue(st),ue(pt),ue(ut);const It=s.length/3,St=v.generateTopUV(n,s,It-3,It-2,It-1);ve(St[0]),ve(St[1]),ve(St[2])}function Zt(st,pt,ut,It){ue(st),ue(pt),ue(It),ue(pt),ue(ut),ue(It);const St=s.length/3,ee=v.generateSideWallUV(n,s,St-6,St-3,St-2,St-1);ve(ee[0]),ve(ee[1]),ve(ee[3]),ve(ee[1]),ve(ee[2]),ve(ee[3])}function ue(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function ve(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return $v(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Jc[s.type]().fromJSON(s)),new Qo(n,t.options)}}const Wv={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new lt(r,o),new lt(a,l),new lt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new lt(o,1-l),new lt(c,1-u),new lt(f,1-p),new lt(_,1-g)]:[new lt(a,1-l),new lt(h,1-u),new lt(d,1-p),new lt(m,1-g)]}};function $v(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Md extends wh{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Md(t.radius,t.detail)}}class yr extends wh{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new yr(t.radius,t.detail)}}class Pn extends Ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],_=[],m=[];for(let g=0;g<h;g++){const v=g*f-o;for(let y=0;y<c;y++){const M=y*u-r;p.push(M,-v,0),_.push(0,0,1),m.push(y/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){const y=v+c*g,M=v+c*(g+1),b=v+1+c*(g+1),w=v+1+c*g;d.push(y,M,w),d.push(M,b,w)}this.setIndex(d),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.width,t.height,t.widthSegments,t.heightSegments)}}class yd extends Ye{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/s,d=new P,p=new lt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const g=r+m/n*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let _=0;_<s;_++){const m=_*(n+1);for(let g=0;g<n;g++){const v=g+m,y=v,M=v+n+1,b=v+n+2,w=v+1;a.push(y,M,w),a.push(M,b,w)}}this.setIndex(a),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yd(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class bd extends Ye{constructor(t=new Yo([new lt(0,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new oe(s,3)),this.setAttribute("normal",new oe(r,3)),this.setAttribute("uv",new oe(o,2));function c(h){const u=s.length/3,f=h.extractPoints(e);let d=f.shape;const p=f.holes;Is.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){const v=p[m];Is.isClockWise(v)===!0&&(p[m]=v.reverse())}const _=Is.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){const v=p[m];d=d.concat(v)}for(let m=0,g=d.length;m<g;m++){const v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,g=_.length;m<g;m++){const v=_[m],y=v[0]+u,M=v[1]+u,b=v[2]+u;n.push(y,M,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Xv(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new bd(n,t.curveSegments)}}function Xv(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Ll extends Ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new P,f=new P,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){const v=[],y=g/n,M=o+y*a,b=t*Math.cos(M),w=Math.sqrt(t*t-b*b);let x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){const C=S/e,A=s+C*r;u.x=-w*Math.cos(A),u.y=b,u.z=w*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(C+x,1-y),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){const y=h[g][v+1],M=h[g][v],b=h[g+1][v],w=h[g+1][v+1];(g!==0||o>0)&&d.push(y,M,w),(g!==n-1||l<Math.PI)&&d.push(M,b,w)}this.setIndex(d),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ll(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class vr extends Ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],u=[],f=new P,d=new P,p=new P;for(let _=0;_<=n;_++){const m=o+_/n*a;for(let g=0;g<=s;g++){const v=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){const g=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,y=(s+1)*(_-1)+m,M=(s+1)*_+m;l.push(g,v,M),l.push(v,y,M)}this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Sd extends Ye{constructor(t=new Ug(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new P,l=new P,c=new lt;let h=new P;const u=[],f=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(d,2));function _(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),v(),g()}function m(y){h=t.getPointAt(y/e,h);const M=o.normals[y],b=o.binormals[y];for(let w=0;w<=s;w++){const x=w/s*Math.PI*2,S=Math.sin(x),C=-Math.cos(x);l.x=C*M.x+S*b.x,l.y=C*M.y+S*b.y,l.z=C*M.z+S*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){const b=(s+1)*(y-1)+(M-1),w=(s+1)*y+(M-1),x=(s+1)*y+M,S=(s+1)*(y-1)+M;p.push(b,w,S),p.push(w,x,S)}}function v(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)c.x=y/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Sd(new Jc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Jo(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(p0(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(p0(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Wn(i){const t={};for(let e=0;e<i.length;e++){const n=Jo(i[e]);for(const s in n)t[s]=n[s]}return t}function p0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function qv(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hg(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}const Zv={clone:Jo,merge:Wn};var Yv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ti extends Wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yv,this.fragmentShader=Kv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Jo(t.uniforms),this.uniformsGroups=qv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new X().setHex(s.value);break;case"v2":this.uniforms[n].value=new lt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ze().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Qv extends ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class wd extends Wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new X(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Xi extends wd{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new lt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return de(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new X(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new X(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new X(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Io('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Io('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class jc extends Wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new X(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=Qf,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Jv extends Wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=d_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class jv extends Wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function js(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ua(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function tx(i){function t(s,r){return i[s]-i[r]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function m0(i,t,e){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=e[r]*t;for(let l=0;l!==t;++l)s[o++]=i[a+l]}return s}function ex(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}class ia{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){const a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class nx extends ia{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:To,endingEnd:To}}intervalChanged_(t,e,n){const s=this.parameterPositions;let r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Eo:r=t,a=2*e-n;break;case Xc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Eo:o=t,l=2*n-e;break;case Xc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,g=-f*m+2*f*_-f*p,v=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,y=(-1-d)*m+(1.5+d)*_+.5*p,M=d*m-d*_;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+v*o[c+b]+y*o[l+b]+M*o[u+b];return r}}class Gg extends ia{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}}class ix extends ia{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class sx extends ia{interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){const p=(n-e)/(s-e),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}const f=a*2,d=t-1;for(let p=0;p!==a;++p){const _=o[c+p],m=o[l+p],g=d*f+p*2,v=u[g],y=u[g+1],M=t*f+p*2,b=h[M],w=h[M+1],x=ox(n,e,v,b,s);r[p]=Vg(x,_,y,w,m)}return r}}function Vg(i,t,e,n,s){const r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function rx(i,t,e,n,s){const r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ox(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){const a=Vg(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;const l=rx(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class qi{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=js(e,this.TimeBufferType),this.values=js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:js(t.times,Array),values:js(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ua(t.settings)&&(n.settings={inTangents:js(t.settings.inTangents,Array),outTangents:js(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ix(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gg(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nx(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){const e=new sx(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case hl:e=this.InterpolantFactoryMethodDiscrete;break;case ul:e=this.InterpolantFactoryMethodLinear;break;case Vh:e=this.InterpolantFactoryMethodSmooth;break;case Rp:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hl;case this.InterpolantFactoryMethodLinear:return ul;case this.InterpolantFactoryMethodSmooth:return Vh;case this.InterpolantFactoryMethodBezier:return Rp}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ua(this.settings)&&(g0(this.settings.inTangents,t),g0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ua(this.settings)&&(_0(this.settings.inTangents,t),_0(this.settings.outTangents,t))}return this}trim(t,e){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Kt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&b_(s))for(let a=0,l=s.length;a!==l;++a){const c=s[a];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vh,r=t.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{const u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){const _=e[u+p];if(_!==e[f+p]||_!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ua(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function g0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function _0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}qi.prototype.ValueTypeName="";qi.prototype.TimeBufferType=Float32Array;qi.prototype.ValueBufferType=Float32Array;qi.prototype.DefaultInterpolation=ul;class sa extends qi{constructor(t,e,n){super(t,e,n)}}sa.prototype.ValueTypeName="bool";sa.prototype.ValueBufferType=Array;sa.prototype.DefaultInterpolation=hl;sa.prototype.InterpolantFactoryMethodLinear=void 0;sa.prototype.InterpolantFactoryMethodSmooth=void 0;class Wg extends qi{constructor(t,e,n,s){super(t,e,n,s)}}Wg.prototype.ValueTypeName="color";class vl extends qi{constructor(t,e,n,s){super(t,e,n,s)}}vl.prototype.ValueTypeName="number";class ax extends ia{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e);let c=t*a;for(let h=c+a;c!==h;c+=4)pn.slerpFlat(r,0,o,c-a,o,c,l);return r}}class xl extends qi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ax(this.times,this.values,this.getValueSize(),t)}}xl.prototype.ValueTypeName="quaternion";xl.prototype.InterpolantFactoryMethodSmooth=void 0;class ra extends qi{constructor(t,e,n){super(t,e,n)}}ra.prototype.ValueTypeName="string";ra.prototype.ValueBufferType=Array;ra.prototype.DefaultInterpolation=hl;ra.prototype.InterpolantFactoryMethodLinear=void 0;ra.prototype.InterpolantFactoryMethodSmooth=void 0;class th extends qi{constructor(t,e,n,s){super(t,e,n,s)}}th.prototype.ValueTypeName="vector";class Ml{constructor(t="",e=-1,n=[],s=rd){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=$i(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(cx(n[o]).scale(s));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(qi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=tx(l);l=m0(l,1,h),c=m0(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new vl(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let f=s[u];f||(s[u]=f=[]),f.push(c)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function lx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return vl;case"vector":case"vector2":case"vector3":case"vector4":return th;case"color":return Wg;case"quaternion":return xl;case"bool":case"boolean":return sa;case"string":return ra}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function cx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=lx(i.type);if(i.times===void 0){const n=[],s=[];ex(i.keys,n,s,"value"),i.times=n,i.values=s}let e;return t.parse!==void 0?e=t.parse(i):e=new t(i.name,i.times,i.values,i.interpolation),Ua(i.settings)&&(e.settings={inTangents:js(i.settings.inTangents,Float32Array),outTangents:js(i.settings.outTangents,Float32Array)}),e}const Ns={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(v0(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!v0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function v0(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class hx{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const ux=new hx;class oa{constructor(t){this.manager=t!==void 0?t:ux,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}oa.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ss={};class fx extends Error{constructor(t,e){super(t),this.response=e}}class $g extends oa{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Ns.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Ss[t]!==void 0){Ss[t].push({onLoad:e,onProgress:n,onError:s});return}Ss[t]=[],Ss[t].push({onLoad:e,onProgress:n,onError:s});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Bt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Ss[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let _=0;const m=new ReadableStream({start(g){v();function v(){u.read().then(({done:y,value:M})=>{if(y)g.close();else{_+=M.byteLength;const b=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let w=0,x=h.length;w<x;w++){const S=h[w];S.onProgress&&S.onProgress(b)}g.enqueue(M),v()}},y=>{g.error(y)})}}});return new Response(m)}else throw new fx(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Ns.add(`file:${t}`,c);const h=Ss[t];delete Ss[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=Ss[t];if(h===void 0)throw this.manager.itemError(t),c;delete Ss[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const _o=new WeakMap;class dx extends oa{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Ns.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=_o.get(o);u===void 0&&(u=[],_o.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=dl("img");function l(){h(),e&&e(this);const u=_o.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}_o.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Ns.remove(`image:${t}`);const f=_o.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(u)}_o.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ns.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}}class aa extends oa{constructor(t){super(t)}load(t,e,n,s){const r=new _n,o=new dx(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Th extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new X(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class px extends Th{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new X(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const _u=new Vt,x0=new P,M0=new P;class Td{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pl,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;x0.setFromMatrixPosition(t.matrixWorld),e.position.copy(x0),M0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(M0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){_u.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(_u,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===fl||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(_u)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const oc=new P,ac=new pn,Yi=new P;class Xg extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oc,ac,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oc,ac,Yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(oc,ac,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oc,ac,Yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ys=new P,y0=new lt,b0=new lt;class hi extends Xg{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Xo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ga*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xo*2*Math.atan(Math.tan(Ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ys.x,Ys.y).multiplyScalar(-t/Ys.z),Ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ys.x,Ys.y).multiplyScalar(-t/Ys.z)}getViewSize(t,e){return this.getViewBounds(t,y0,b0),e.subVectors(b0,y0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ga*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class mx extends Td{constructor(){super(new hi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Xo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class gx extends Th{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new mx}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class _x extends Td{constructor(){super(new hi(90,1,.5,500)),this.isPointLightShadow=!0}}class vx extends Th{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _x}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Pl extends Xg{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class xx extends Td{constructor(){super(new Pl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qg extends Th{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new xx}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Xa{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}const vu=new WeakMap;class Mx extends oa{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Bt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Bt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Ns.get(`image-bitmap:${t}`);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{vu.has(o)===!0?(s&&s(vu.get(o)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);return}const a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ns.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){s&&s(c),vu.set(l,c),Ns.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Ns.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const vo=-90,xo=1;class Tf extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new hi(vo,xo,t,e);s.layers=this.layers,this.add(s);const r=new hi(vo,xo,t,e);r.layers=this.layers,this.add(r);const o=new hi(vo,xo,t,e);o.layers=this.layers,this.add(o);const a=new hi(vo,xo,t,e);a.layers=this.layers,this.add(a);const l=new hi(vo,xo,t,e);l.layers=this.layers,this.add(l);const c=new hi(vo,xo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class yx extends hi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class bx{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,r,o;switch(e){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,s=this.valueSize,r=t*s+s;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=e}else{o+=e;const a=e/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,s=t*e+e,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=e*this._origIndex;this._mixBufferRegion(n,s,l,1-r,e)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,s);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let r=n,o=s;r!==o;++r)e[r]=e[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)t[e+o]=t[n+o]}_slerp(t,e,n,s){pn.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,r){const o=this._workIndex*r;pn.multiplyQuaternionsFlat(t,o,t,e,t,n),pn.slerpFlat(t,e,t,e,t,o,s)}_lerp(t,e,n,s,r){const o=1-s;for(let a=0;a!==r;++a){const l=e+a;t[l]=t[l]*o+t[n+a]*s}}_lerpAdditive(t,e,n,s,r){for(let o=0;o!==r;++o){const a=e+o;t[a]=t[a]+t[n+o]*s}}}const Ed="\\[\\]\\.:\\/",Sx=new RegExp("["+Ed+"]","g"),Ad="[^"+Ed+"]",wx="[^"+Ed.replace("\\.","")+"]",Tx=/((?:WC+[\/:])*)/.source.replace("WC",Ad),Ex=/(WCOD+)?/.source.replace("WCOD",wx),Ax=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ad),Rx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ad),Cx=new RegExp("^"+Tx+Ex+Ax+Rx+"$"),Lx=["material","materials","bones","map"];class Px{constructor(t,e,n){const s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Ie{constructor(t,e,n){this.path=e,this.parsedPath=n||Ie.parseTrackName(e),this.node=Ie.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Ie.Composite(t,e,n):new Ie(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sx,"")}static parseTrackName(t){const e=Cx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Lx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let r=e.propertyIndex;if(t||(t=Ie.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[s];if(o===void 0){const c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ie.Composite=Px;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Ix{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;const r=e.tracks,o=r.length,a=new Array(o),l={endingStart:To,endingEnd:To};for(let c=0;c!==o;++c){const h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=c_,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){const s=this._clip.duration,r=t._clip.duration,o=r/s,a=s/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const s=this._mixer,r=s.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}const r=this._startTime;if(r!==null){const l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);const o=this._updateTime(e),a=this._updateWeight(t);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case u_:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case rd:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let s=this.time+t,r=this._loopCount;const o=n===h_;if(t===0)return r===-1?s:o&&(r&1)===1?e-s:s;if(n===l_){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=e||s<0){const a=Math.floor(s/e);s-=e*a,r+=Math.abs(a);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){const c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return e-s}return s}_setEndings(t,e,n){const s=this._interpolantSettings;n?(s.endingStart=Eo,s.endingEnd=Eo):(t?s.endingStart=this.zeroSlopeAtStart?Eo:To:s.endingStart=Xc,e?s.endingEnd=this.zeroSlopeAtEnd?Eo:To:s.endingEnd=Xc)}_scheduleFading(t,e,n){const s=this._mixer,r=s.time;let o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=e,a[1]=r+t,l[1]=n,this}}const Nx=new Float32Array(1);class Dx extends Mr{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){const n=t._localRoot||this._root,s=t._clip.tracks,r=s.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){const f=s[u],d=f.name;let p=h[d];if(p!==void 0)++p.referenceCount,o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}const _=e&&e._propertyBindings[u].binding.parsedPath;p=new bx(Ie.create(n,d,_),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,s=t._clip.uuid,r=this._actionsByClip[s];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,s,n)}const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const s=this._actions,r=this._actionsByClip;let o=r[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=o;else{const a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=s.length,s.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;const r=t._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;const u=a.actionByRoot,f=(t._localRoot||this._root).uuid;delete u[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){const s=this._bindingsByRootAndName,r=this._bindings;let o=s[e];o===void 0&&(o={},s[e]=o),o[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new Gg(new Float32Array(2),new Float32Array(2),1,Nx),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,r=e[s];t.__cacheIndex=s,e[s]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){const s=e||this._root,r=s.uuid;let o=typeof t=="string"?Ml.findByName(s,t):t;const a=o!==null?o.uuid:t,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=rd),l!==void 0){const u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const h=new Ix(this,o,e,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(t,e){const n=e||this._root,s=n.uuid,r=typeof t=="string"?Ml.findByName(n,t):t,o=r?r.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,s=this.time+=t,r=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(s,t,r,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){const o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const s=this._bindingsByRootAndName,r=s[e];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function S0(i,t,e,n){const s=Ux(n);switch(e){case hg:return i*t;case ed:return i*t/s.components*s.byteLength;case nd:return i*t/s.components*s.byteLength;case Qr:return i*t*2/s.components*s.byteLength;case id:return i*t*2/s.components*s.byteLength;case ug:return i*t*3/s.components*s.byteLength;case Bi:return i*t*4/s.components*s.byteLength;case sd:return i*t*4/s.components*s.byteLength;case wc:case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ec:case Ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $u:case qu:return Math.max(i,16)*Math.max(t,8)/4;case Wu:case Xu:return Math.max(i,8)*Math.max(t,8)/2;case Zu:case Yu:case Qu:case Ju:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ku:case Wc:case ju:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ef:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case nf:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sf:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case rf:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case of:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case af:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case lf:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case cf:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hf:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case uf:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ff:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case df:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pf:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case mf:case gf:case _f:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vf:case xf:return Math.ceil(i/4)*Math.ceil(t/4)*8;case $c:case Mf:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ux(i){switch(i){case di:case og:return{byteLength:1,components:1};case cl:case ag:case ds:return{byteLength:2,components:1};case jf:case td:return{byteLength:2,components:4};case fs:case Jf:case bi:return{byteLength:4,components:1};case lg:case cg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kf}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kf);function Zg(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function kx(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],_=u[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const _=u[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Fx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ox=`#ifdef USE_ALPHAHASH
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
#endif`,zx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vx=`#ifdef USE_AOMAP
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
#endif`,Wx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$x=`#ifdef USE_BATCHING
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
#endif`,Xx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kx=`#ifdef USE_IRIDESCENCE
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
#endif`,Qx=`#ifdef USE_BUMPMAP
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
#endif`,Jx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,iM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,oM=`#define PI 3.141592653589793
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
} // validated`,aM=`vec3 transformedNormal = objectNormal;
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
#endif`,lM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fM="gl_FragColor = linearToOutputTexel( gl_FragColor );",dM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pM=`#ifdef USE_ENVMAP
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
#endif`,mM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gM=`#ifdef USE_ENVMAP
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
#endif`,_M=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vM=`#ifdef USE_ENVMAP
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
#endif`,xM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,MM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,SM=`#ifdef USE_GRADIENTMAP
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
}`,wM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,TM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,EM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,AM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,RM=`#ifdef USE_ENVMAP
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
#endif`,CM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,LM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,PM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,IM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,NM=`PhysicalMaterial material;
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
#endif`,DM=`uniform sampler2D dfgLUT;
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
}`,UM=`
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
#endif`,kM=`#if defined( RE_IndirectDiffuse )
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
#endif`,FM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,OM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,BM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,HM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,VM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,WM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$M=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,XM=`#if defined( USE_POINTS_UV )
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
#endif`,qM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ZM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,YM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,KM=`#if defined( USE_MORPHCOLORS )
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
#endif`,QM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,JM=`#ifdef USE_MORPHTARGETS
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
#endif`,jM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ty=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ey=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ry=`#ifdef USE_NORMALMAP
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
#endif`,oy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ay=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ly=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,py=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,my=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_y=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,My=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yy=`float getShadowMask() {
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
}`,by=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sy=`#ifdef USE_SKINNING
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
#endif`,wy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ty=`#ifdef USE_SKINNING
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
#endif`,Ey=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ay=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ry=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ly=`#ifdef USE_TRANSMISSION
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
#endif`,Py=`#ifdef USE_TRANSMISSION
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
#endif`,Iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ky=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fy=`uniform sampler2D t2D;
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
}`,Oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zy=`uniform float backgroundBlurriness;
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
}`,By=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`#include <common>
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
}`,Vy=`#if DEPTH_PACKING == 3200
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
}`,Wy=`#define DISTANCE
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
}`,$y=`#define DISTANCE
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
}`,Xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zy=`uniform float scale;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,Ky=`#include <common>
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
}`,Qy=`uniform vec3 diffuse;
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
}`,Jy=`#define LAMBERT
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
}`,jy=`#define LAMBERT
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
}`,t3=`#define MATCAP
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
}`,e3=`#define MATCAP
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
}`,n3=`#define NORMAL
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
}`,i3=`#define NORMAL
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
}`,s3=`#define PHONG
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
}`,r3=`#define PHONG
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
}`,o3=`#define STANDARD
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
}`,a3=`#define STANDARD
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
}`,l3=`#define TOON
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
}`,c3=`#define TOON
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
}`,h3=`uniform float size;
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
}`,u3=`uniform vec3 diffuse;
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
}`,f3=`#include <common>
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
}`,d3=`uniform vec3 color;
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
}`,p3=`uniform float rotation;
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
}`,m3=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:Fx,alphahash_pars_fragment:Ox,alphamap_fragment:zx,alphamap_pars_fragment:Bx,alphatest_fragment:Hx,alphatest_pars_fragment:Gx,aomap_fragment:Vx,aomap_pars_fragment:Wx,batching_pars_vertex:$x,batching_vertex:Xx,begin_vertex:qx,beginnormal_vertex:Zx,bsdfs:Yx,iridescence_fragment:Kx,bumpmap_pars_fragment:Qx,clipping_planes_fragment:Jx,clipping_planes_pars_fragment:jx,clipping_planes_pars_vertex:tM,clipping_planes_vertex:eM,color_fragment:nM,color_pars_fragment:iM,color_pars_vertex:sM,color_vertex:rM,common:oM,defaultnormal_vertex:aM,displacementmap_pars_vertex:lM,displacementmap_vertex:cM,emissivemap_fragment:hM,emissivemap_pars_fragment:uM,colorspace_fragment:fM,colorspace_pars_fragment:dM,envmap_fragment:pM,envmap_common_pars_fragment:mM,envmap_pars_fragment:gM,envmap_pars_vertex:_M,envmap_physical_pars_fragment:RM,envmap_vertex:vM,fog_vertex:xM,fog_pars_vertex:MM,fog_fragment:yM,fog_pars_fragment:bM,gradientmap_pars_fragment:SM,lightmap_pars_fragment:wM,lights_lambert_fragment:TM,lights_lambert_pars_fragment:EM,lights_pars_begin:AM,lights_toon_fragment:CM,lights_toon_pars_fragment:LM,lights_phong_fragment:PM,lights_phong_pars_fragment:IM,lights_physical_fragment:NM,lights_physical_pars_fragment:DM,lights_fragment_begin:UM,lights_fragment_maps:kM,lights_fragment_end:FM,lightprobes_pars_fragment:OM,logdepthbuf_fragment:zM,logdepthbuf_pars_fragment:BM,logdepthbuf_pars_vertex:HM,logdepthbuf_vertex:GM,map_fragment:VM,map_pars_fragment:WM,map_particle_fragment:$M,map_particle_pars_fragment:XM,metalnessmap_fragment:qM,metalnessmap_pars_fragment:ZM,morphinstance_vertex:YM,morphcolor_vertex:KM,morphnormal_vertex:QM,morphtarget_pars_vertex:JM,morphtarget_vertex:jM,normal_fragment_begin:ty,normal_fragment_maps:ey,normal_pars_fragment:ny,normal_pars_vertex:iy,normal_vertex:sy,normalmap_pars_fragment:ry,clearcoat_normal_fragment_begin:oy,clearcoat_normal_fragment_maps:ay,clearcoat_pars_fragment:ly,iridescence_pars_fragment:cy,opaque_fragment:hy,packing:uy,premultiplied_alpha_fragment:fy,project_vertex:dy,dithering_fragment:py,dithering_pars_fragment:my,roughnessmap_fragment:gy,roughnessmap_pars_fragment:_y,shadowmap_pars_fragment:vy,shadowmap_pars_vertex:xy,shadowmap_vertex:My,shadowmask_pars_fragment:yy,skinbase_vertex:by,skinning_pars_vertex:Sy,skinning_vertex:wy,skinnormal_vertex:Ty,specularmap_fragment:Ey,specularmap_pars_fragment:Ay,tonemapping_fragment:Ry,tonemapping_pars_fragment:Cy,transmission_fragment:Ly,transmission_pars_fragment:Py,uv_pars_fragment:Iy,uv_pars_vertex:Ny,uv_vertex:Dy,worldpos_vertex:Uy,background_vert:ky,background_frag:Fy,backgroundCube_vert:Oy,backgroundCube_frag:zy,cube_vert:By,cube_frag:Hy,depth_vert:Gy,depth_frag:Vy,distance_vert:Wy,distance_frag:$y,equirect_vert:Xy,equirect_frag:qy,linedashed_vert:Zy,linedashed_frag:Yy,meshbasic_vert:Ky,meshbasic_frag:Qy,meshlambert_vert:Jy,meshlambert_frag:jy,meshmatcap_vert:t3,meshmatcap_frag:e3,meshnormal_vert:n3,meshnormal_frag:i3,meshphong_vert:s3,meshphong_frag:r3,meshphysical_vert:o3,meshphysical_frag:a3,meshtoon_vert:l3,meshtoon_frag:c3,points_vert:h3,points_frag:u3,shadow_vert:f3,shadow_frag:d3,sprite_vert:p3,sprite_frag:m3},At={common:{diffuse:{value:new X(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new X(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new X(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new X(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},ns={basic:{uniforms:Wn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Wn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new X(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Wn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new X(0)},specular:{value:new X(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Wn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new X(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Wn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new X(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Wn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Wn([At.points,At.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Wn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Wn([At.common,At.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Wn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Wn([At.sprite,At.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:Wn([At.common,At.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:Wn([At.lights,At.fog,{color:{value:new X(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};ns.physical={uniforms:Wn([ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new X(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new X(0)},specularColor:{value:new X(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};const lc={r:0,b:0,g:0},g3=new Vt,Yg=new Qt;Yg.set(-1,0,0,0,1,0,0,0,1);function _3(i,t,e,n,s,r){const o=new X(0);let a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){const M=v.backgroundBlurriness>0;y=t.get(y,M)}return y}function p(v){let y=!1;const M=d(v);M===null?m(o,a):M&&M.isColor&&(m(M,1),y=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,y){const M=d(y);M&&M.isCubeTexture?(c===void 0&&(c=new Te(new Jn(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:Jo(ns.backgroundCube.uniforms),vertexShader:ns.backgroundCube.vertexShader,fragmentShader:ns.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(g3.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yg),c.material.toneMapped=Me.getTransfer(M.colorSpace)!==Ue,(h!==M||u!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Te(new Pn(2,2),new ti({name:"BackgroundMaterial",uniforms:Jo(ns.background.uniforms),vertexShader:ns.background.vertexShader,fragmentShader:ns.background.fragmentShader,side:gr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Me.getTransfer(M.colorSpace)!==Ue,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,y){v.getRGB(lc,Hg(i)),e.buffers.color.setClear(lc.r,lc.g,lc.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),a=y,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:p,addToRenderList:_,dispose:g}}function v3(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(N,U,O,I,B){let q=!1;const $=u(N,I,O,U);r!==$&&(r=$,c(r.object)),q=d(N,I,O,B),q&&p(N,I,O,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,M(N,U,O,I),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function u(N,U,O,I){const B=I.wireframe===!0;let q=n[U.id];q===void 0&&(q={},n[U.id]=q);const $=N.isInstancedMesh===!0?N.id:0;let ot=q[$];ot===void 0&&(ot={},q[$]=ot);let Y=ot[O.id];Y===void 0&&(Y={},ot[O.id]=Y);let nt=Y[B];return nt===void 0&&(nt=f(l()),Y[B]=nt),nt}function f(N){const U=[],O=[],I=[];for(let B=0;B<e;B++)U[B]=0,O[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:O,attributeDivisors:I,object:N,attributes:{},index:null}}function d(N,U,O,I){const B=r.attributes,q=U.attributes;let $=0;const ot=O.getAttributes();for(const Y in ot)if(ot[Y].location>=0){const rt=B[Y];let Ct=q[Y];if(Ct===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(Ct=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(Ct=N.instanceColor)),rt===void 0||rt.attribute!==Ct||Ct&&rt.data!==Ct.data)return!0;$++}return r.attributesNum!==$||r.index!==I}function p(N,U,O,I){const B={},q=U.attributes;let $=0;const ot=O.getAttributes();for(const Y in ot)if(ot[Y].location>=0){let rt=q[Y];rt===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(rt=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(rt=N.instanceColor));const Ct={};Ct.attribute=rt,rt&&rt.data&&(Ct.data=rt.data),B[Y]=Ct,$++}r.attributes=B,r.attributesNum=$,r.index=I}function _(){const N=r.newAttributes;for(let U=0,O=N.length;U<O;U++)N[U]=0}function m(N){g(N,0)}function g(N,U){const O=r.newAttributes,I=r.enabledAttributes,B=r.attributeDivisors;O[N]=1,I[N]===0&&(i.enableVertexAttribArray(N),I[N]=1),B[N]!==U&&(i.vertexAttribDivisor(N,U),B[N]=U)}function v(){const N=r.newAttributes,U=r.enabledAttributes;for(let O=0,I=U.length;O<I;O++)U[O]!==N[O]&&(i.disableVertexAttribArray(O),U[O]=0)}function y(N,U,O,I,B,q,$){$===!0?i.vertexAttribIPointer(N,U,O,B,q):i.vertexAttribPointer(N,U,O,I,B,q)}function M(N,U,O,I){_();const B=I.attributes,q=O.getAttributes(),$=U.defaultAttributeValues;for(const ot in q){const Y=q[ot];if(Y.location>=0){let nt=B[ot];if(nt===void 0&&(ot==="instanceMatrix"&&N.instanceMatrix&&(nt=N.instanceMatrix),ot==="instanceColor"&&N.instanceColor&&(nt=N.instanceColor)),nt!==void 0){const rt=nt.normalized,Ct=nt.itemSize,Ot=t.get(nt);if(Ot===void 0)continue;const K=Ot.buffer,bt=Ot.type,Pt=Ot.bytesPerElement,Gt=bt===i.INT||bt===i.UNSIGNED_INT||nt.gpuType===Jf;if(nt.isInterleavedBufferAttribute){const wt=nt.data,$t=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,Xe=nt.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let Zt=0;Zt<Y.locationSize;Zt++)g(Y.location+Zt,wt.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let Zt=0;Zt<Y.locationSize;Zt++)m(Y.location+Zt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Zt=0;Zt<Y.locationSize;Zt++)y(Y.location+Zt,Ct/Y.locationSize,bt,rt,$t*Pt,(Xe+Ct/Y.locationSize*Zt)*Pt,Gt)}else{if(nt.isInstancedBufferAttribute){for(let wt=0;wt<Y.locationSize;wt++)g(Y.location+wt,nt.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let wt=0;wt<Y.locationSize;wt++)m(Y.location+wt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let wt=0;wt<Y.locationSize;wt++)y(Y.location+wt,Ct/Y.locationSize,bt,rt,Ct*Pt,Ct/Y.locationSize*wt*Pt,Gt)}}else if($!==void 0){const rt=$[ot];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(Y.location,rt);break;case 3:i.vertexAttrib3fv(Y.location,rt);break;case 4:i.vertexAttrib4fv(Y.location,rt);break;default:i.vertexAttrib1fv(Y.location,rt)}}}}v()}function b(){C();for(const N in n){const U=n[N];for(const O in U){const I=U[O];for(const B in I){const q=I[B];for(const $ in q)h(q[$].object),delete q[$];delete I[B]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;const U=n[N.id];for(const O in U){const I=U[O];for(const B in I){const q=I[B];for(const $ in q)h(q[$].object),delete q[$];delete I[B]}}delete n[N.id]}function x(N){for(const U in n){const O=n[U];for(const I in O){const B=O[I];if(B[N.id]===void 0)continue;const q=B[N.id];for(const $ in q)h(q[$].object),delete q[$];delete B[N.id]}}}function S(N){for(const U in n){const O=n[U],I=N.isInstancedMesh===!0?N.id:0,B=O[I];if(B!==void 0){for(const q in B){const $=B[q];for(const ot in $)h($[ot].object),delete $[ot];delete B[q]}delete O[I],Object.keys(O).length===0&&delete n[U]}}}function C(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function x3(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function M3(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Bi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const S=x===ds&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==di&&x!==bi&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:M,maxSamples:b,samples:w}}function y3(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Js,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{const v=r?0:n,y=v*4;let M=g.clippingState||null;l.value=M,M=h(p,f,y,d);for(let b=0;b!==y;++b)M[b]=e[b];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,p!==!0||m===null){const g=d+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,M=d;y!==_;++y,M+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}class Rd extends Vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Rg(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jn(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:Jo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:Gi});r.uniforms.tEquirect.value=e;const o=new Te(s,r),a=e.minFilter;return e.minFilter===ls&&(e.minFilter=An),new Tf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const w0=256,b3=3,S3=20,Kg=256,Qg=16,w3=3,T3=new P,E3=new X;class eh{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Tf(1,10,null),this._boxMesh=new Te(new Jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=T3}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(E3));const m=new Tf(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=A0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=E0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(w0,vg(t))}_fromTexture(t,e){t.mapping===Vo||t.mapping===ll?this._setSize(t.image.length===0?w0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=T0(t,!1,!1),n=Math.log2(t)-b3;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=T0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Vo||t.mapping===ll?(this._cubemapMaterial===null&&(this._cubemapMaterial=A0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=E0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=A3(),this._integrationMaterial=R3());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qg);for(let o=0;o<=n;o++){const a=eh.lodToRoughness(o,n);if(o>n-w3)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{const l=a>0?Math.log2(e)+.5*Math.log2(6/(Kg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=C3());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}}function T0(i,t,e){return new Rd(i,{minFilter:ls,generateMipmaps:t,type:ds,colorSpace:gi,depthBuffer:e})}function Il(i,t,e){return new ti({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:Xn,blending:Gi,depthTest:!1,depthWrite:!1})}function A3(){return Il("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kg}u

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
	`)}function R3(){return Il("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qg}},`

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
	`)}function C3(){return Il("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${S3}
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
	`)}function E0(){return Il("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function A0(){return Il("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function L3(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===Hh||d===Gh)if(t.has(f)){const p=t.get(f).texture;return a(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const _=new Rd(p.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,p=d===Hh||d===Gh,_=d===Vo||d===ll;if(p||_){let m=e.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new eh(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{const v=f.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new eh(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===Hh?f.mapping=Vo:d===Gh&&(f.mapping=ll),f}function l(f){let d=0;const p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function c(f){const d=f.target;d.removeEventListener("dispose",c);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function P3(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Io("WebGLRenderer: "+n+" extension not supported."),s}}}function I3(i,t,e,n){const s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);const _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(p){const _=p.attributes;for(const m in _)t.update(_[m],i.ARRAY_BUFFER)}function u(p){const _=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const v=_!==null?_.array.length:m.array.length/3-1,y=m.count>=65535?wg:Sg,M=new y(Math.ceil(v/3)*6,1),b=M.array;if(_!==null){const x=_.array;g=_.version;for(let S=0,C=0;S<v;S+=3){const A=x[S+0],N=x[S+1],U=x[S+2];b[C++]=A,b[C++]=N,b[C++]=N,b[C++]=U,b[C++]=U,b[C++]=A}}else{g=m.version;for(let x=0,S=0;x<v;x+=3){const C=x+0,A=x+1,N=x+2;b[S++]=C,b[S++]=A,b[S++]=A,b[S++]=N,b[S++]=N,b[S++]=C}}M.version=g;const w=r.get(p);w&&t.remove(w),r.set(p,M)}function f(p){const _=r.get(p);if(_){const m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(const p in s){const _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function N3(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let _=0;for(let m=0;m<d;m++)_+=f[m];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function D3(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function U3(i,t,e){const n=new WeakMap,s=new ze;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let C=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let y=0;d===!0&&(y=1),p===!0&&(y=2),_===!0&&(y=3);let M=a.attributes.position.count*y,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const w=new Float32Array(M*b*4*u),x=new xg(w,M,b,u);x.type=bi,x.needsUpdate=!0;const S=y*4;for(let A=0;A<u;A++){const N=m[A],U=g[A],O=v[A],I=M*b*4*A;for(let B=0;B<N.count;B++){const q=B*S;d===!0&&(s.fromBufferAttribute(N,B),w[I+q+0]=s.x,w[I+q+1]=s.y,w[I+q+2]=s.z,w[I+q+3]=0),p===!0&&(s.fromBufferAttribute(U,B),w[I+q+4]=s.x,w[I+q+5]=s.y,w[I+q+6]=s.z,w[I+q+7]=0),_===!0&&(s.fromBufferAttribute(O,B),w[I+q+8]=s.x,w[I+q+9]=s.y,w[I+q+10]=s.z,w[I+q+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new lt(M,b)},n.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];const p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function k3(i,t,e,n,s){let r=new WeakMap;function o(c){const h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}const F3={[Qm]:"LINEAR_TONE_MAPPING",[Jm]:"REINHARD_TONE_MAPPING",[jm]:"CINEON_TONE_MAPPING",[tg]:"ACES_FILMIC_TONE_MAPPING",[ng]:"AGX_TONE_MAPPING",[ig]:"NEUTRAL_TONE_MAPPING",[eg]:"CUSTOM_TONE_MAPPING"};function O3(i,t,e,n,s,r){const o=new Vi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new Ye;h.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new oe([0,2,0,0,2,0],2));const u=new Qv({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Te(h,u),d=new Pl(-1,1,1,-1,0,1);let p=null,_=null,m=!1,g,v=null,y=[],M=!1;this.setSize=function(b,w){o.setSize(b,w),a!==null&&a.setSize(b,w),l!==null&&l.setSize(b,w);for(let x=0;x<y.length;x++){const S=y[x];S.setSize&&S.setSize(b,w)}},this.setEffects=function(b){y=b,M=y.length>0&&y[0].isRenderPass===!0;const w=o.width,x=o.height;y.length>0&&a===null&&(a=new Vi(w,x,{type:ds,depthBuffer:!1,stencilBuffer:!1}),l=new Vi(w,x,{type:ds,depthBuffer:!1,stencilBuffer:!1}));const S=s===!0&&y.some(C=>C.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Jr(w,x),r===!0&&(c.format=sr,c.type=Wo)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let C=0;C<y.length;C++){const A=y[C];A.setSize&&A.setSize(w,x),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(b,w){if(m||b.toneMapping===Fs&&y.length===0)return!1;if(v=w,w!==null){const x=w.width,S=w.height;(o.width!==x||o.height!==S)&&this.setSize(x,S)}return M===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=Fs,!0},this.hasRenderPass=function(){return M},this.end=function(b,w){b.toneMapping=g,m=!0;let x=o,S=a;for(let C=0;C<y.length;C++){const A=y[C];A.enabled!==!1&&(A.render(b,S,x,w),A.needsSwap!==!1&&(x=S,S=S===a?l:a))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,u.defines={},Me.getTransfer(p)===Ue&&(u.defines.SRGB_TRANSFER="");const C=F3[_];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(v),b.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const Jg=new _n,jg=new Jr(1,1),t1=new Cg(1),e1=new xg,n1=new Mg,i1=new Rg,R0=[],C0=[],L0=new Float32Array(16),P0=new Float32Array(9),I0=new Float32Array(4);function la(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=R0[s];if(r===void 0&&(r=new Float32Array(s),R0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function vn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function xn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Eh(i,t){let e=C0[t];e===void 0&&(e=new Int32Array(t),C0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function z3(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function B3(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2fv(this.addr,t),xn(e,t)}}function H3(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;i.uniform3fv(this.addr,t),xn(e,t)}}function G3(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4fv(this.addr,t),xn(e,t)}}function V3(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(vn(e,n))return;I0.set(n),i.uniformMatrix2fv(this.addr,!1,I0),xn(e,n)}}function W3(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(vn(e,n))return;P0.set(n),i.uniformMatrix3fv(this.addr,!1,P0),xn(e,n)}}function $3(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(vn(e,n))return;L0.set(n),i.uniformMatrix4fv(this.addr,!1,L0),xn(e,n)}}function X3(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function q3(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2iv(this.addr,t),xn(e,t)}}function Z3(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3iv(this.addr,t),xn(e,t)}}function Y3(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4iv(this.addr,t),xn(e,t)}}function K3(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Q3(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2uiv(this.addr,t),xn(e,t)}}function J3(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3uiv(this.addr,t),xn(e,t)}}function j3(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4uiv(this.addr,t),xn(e,t)}}function Ah(i){return i.version===0&&(i.compareFunction=mg,i.needsUpdate=!0),i}function tb(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ah(jg):r=Jg,e.setTexture2D(t||r,s)}function eb(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||n1,s)}function nb(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ah(t1):r=i1,e.setTextureCube(t||r,s)}function ib(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||e1,s)}function sb(i){switch(i){case 5126:return z3;case 35664:return B3;case 35665:return H3;case 35666:return G3;case 35674:return V3;case 35675:return W3;case 35676:return $3;case 5124:case 35670:return X3;case 35667:case 35671:return q3;case 35668:case 35672:return Z3;case 35669:case 35673:return Y3;case 5125:return K3;case 36294:return Q3;case 36295:return J3;case 36296:return j3;case 35678:case 36198:case 36298:case 36306:case 35682:return tb;case 35679:case 36299:case 36307:return eb;case 35680:case 36300:case 36308:case 36293:return nb;case 36289:case 36303:case 36311:case 36292:return ib}}function rb(i,t){i.uniform1fv(this.addr,t)}function ob(i,t){const e=la(t,this.size,2);i.uniform2fv(this.addr,e)}function ab(i,t){const e=la(t,this.size,3);i.uniform3fv(this.addr,e)}function lb(i,t){const e=la(t,this.size,4);i.uniform4fv(this.addr,e)}function cb(i,t){const e=la(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function hb(i,t){const e=la(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ub(i,t){const e=la(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fb(i,t){i.uniform1iv(this.addr,t)}function db(i,t){i.uniform2iv(this.addr,t)}function pb(i,t){i.uniform3iv(this.addr,t)}function mb(i,t){i.uniform4iv(this.addr,t)}function gb(i,t){i.uniform1uiv(this.addr,t)}function _b(i,t){i.uniform2uiv(this.addr,t)}function vb(i,t){i.uniform3uiv(this.addr,t)}function xb(i,t){i.uniform4uiv(this.addr,t)}function Mb(i,t,e){const n=this.cache,s=t.length,r=Eh(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ah(jg):o=Jg;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function yb(i,t,e){const n=this.cache,s=t.length,r=Eh(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||n1,r[o])}function bb(i,t,e){const n=this.cache,s=t.length,r=Eh(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ah(t1):o=i1;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Sb(i,t,e){const n=this.cache,s=t.length,r=Eh(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||e1,r[o])}function wb(i){switch(i){case 5126:return rb;case 35664:return ob;case 35665:return ab;case 35666:return lb;case 35674:return cb;case 35675:return hb;case 35676:return ub;case 5124:case 35670:return fb;case 35667:case 35671:return db;case 35668:case 35672:return pb;case 35669:case 35673:return mb;case 5125:return gb;case 36294:return _b;case 36295:return vb;case 36296:return xb;case 35678:case 36198:case 36298:case 36306:case 35682:return Mb;case 35679:case 36299:case 36307:return yb;case 35680:case 36300:case 36308:case 36293:return bb;case 36289:case 36303:case 36311:case 36292:return Sb}}class Tb{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sb(e.type)}}class Eb{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wb(e.type)}}class Ab{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const xu=/(\w+)(\])?(\[|\.)?/g;function N0(i,t){i.seq.push(t),i.map[t.id]=t}function Rb(i,t,e){const n=i.name,s=n.length;for(xu.lastIndex=0;;){const r=xu.exec(n),o=xu.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){N0(e,c===void 0?new Tb(a,i,t):new Eb(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ab(a),N0(e,u)),e=u}}}class Rc{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Rb(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function D0(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Cb=37297;let Lb=0;function Pb(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const U0=new Qt;function Ib(i){Me._getMatrix(U0,Me.workingColorSpace,i);const t=`mat3( ${U0.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case Zc:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function k0(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Pb(i.getShaderSource(t),a)}else return r}function Nb(i,t){const e=Ib(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Db={[Qm]:"Linear",[Jm]:"Reinhard",[jm]:"Cineon",[tg]:"ACESFilmic",[ng]:"AgX",[ig]:"Neutral",[eg]:"Custom"};function Ub(i,t){const e=Db[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const cc=new P;function kb(){Me.getLuminanceCoefficients(cc);const i=cc.x.toFixed(4),t=cc.y.toFixed(4),e=cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function Ob(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function zb(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ka(i){return i!==""}function F0(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function O0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Bb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ef(i){return i.replace(Bb,Hb)}function Hb(i,t){const e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ef(e)}const Gb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function z0(i){return i.replace(Gb,Vb)}function Vb(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function B0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const Wb={[bc]:"SHADOWMAP_TYPE_PCF",[Ia]:"SHADOWMAP_TYPE_VSM"};function $b(i){return Wb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Xb={[ll]:"ENVMAP_MODE_REFRACTION"};function qb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Xb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Zb={[Qf]:"ENVMAP_BLENDING_MULTIPLY",[r_]:"ENVMAP_BLENDING_MIX",[o_]:"ENVMAP_BLENDING_ADD"};function Yb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Zb[i.combine]||"ENVMAP_BLENDING_NONE"}function Kb(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=$b(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=qb(e),u=Yb(e),f=Fb(e),d=Ob(r),p=s.createProgram();let _,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ka).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ka).join(`
`),m.length>0&&(m+=`
`)):(_=[B0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),m=[B0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fs?"#define TONE_MAPPING":"",e.toneMapping!==Fs?le.tonemapping_pars_fragment:"",e.toneMapping!==Fs?Ub("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Nb("linearToOutputTexel",e.outputColorSpace),kb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ka).join(`
`)),o=Ef(o),o=F0(o,e),o=O0(o,e),a=Ef(a),a=F0(a,e),a=O0(a,e),o=z0(o),a=z0(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Cp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=g+_+o,y=g+m+a,M=D0(s,s.VERTEX_SHADER,v),b=D0(s,s.FRAGMENT_SHADER,y);s.attachShader(p,M),s.attachShader(p,b),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(A){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(b)||"",I=N.trim(),B=U.trim(),q=O.trim();let $=!0,ot=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,b);else{const Y=k0(s,M,"vertex"),nt=k0(s,b,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+Y+`
`+nt)}else I!==""?Bt("WebGLProgram: Program Info Log:",I):(B===""||q==="")&&(ot=!1);ot&&(A.diagnostics={runnable:$,programLog:I,vertexShader:{log:B,prefix:_},fragmentShader:{log:q,prefix:m}})}s.deleteShader(M),s.deleteShader(b),x=new Rc(s,p),S=zb(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,Cb)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lb++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=b,this}let Qb=0;class Jb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new jb(t),e.set(t,n)),n}}class jb{constructor(t){this.id=Qb++,this.code=t,this.usedTimes=0}}function tS(i){return i===Qr||i===Wc||i===$c}function eS(i,t,e,n,s,r){const o=new yg,a=new Jb,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,C,A,N,U){const O=A.fog,I=N.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,$=t.get(x.envMap||B,q),ot=f[x.type];let Y=n.precision;x.precision!==null&&(Y=n.getMaxPrecision(x.precision),Y!==x.precision&&Bt("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));const nt=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,rt=nt!==void 0?nt.length:0;let Ct=0;I.morphAttributes.position!==void 0&&(Ct=1),I.morphAttributes.normal!==void 0&&(Ct=2),I.morphAttributes.color!==void 0&&(Ct=3);let Ot,K,bt,Pt;if(ot){const Tt=ns[ot];Ot=Tt.vertexShader,K=Tt.fragmentShader}else{Ot=x.vertexShader,K=x.fragmentShader;const Tt=a.getVertexShaderStage(x),De=a.getFragmentShaderStage(x);a.update(x,Tt,De),bt=Tt.id,Pt=De.id}const Gt=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),$t=N.isInstancedMesh===!0,Xe=N.isBatchedMesh===!0,Zt=!!x.map,ue=!!x.matcap,ve=!!$,st=ve&&$.isPMREMTexture===!0,pt=!!x.aoMap,ut=!!x.lightMap,It=!!x.bumpMap&&x.wireframe===!1,St=!!x.normalMap,ee=!!x.displacementMap,zt=!!x.emissiveMap,xe=!!x.metalnessMap,be=!!x.roughnessMap,Re=x.anisotropy>0,F=x.clearcoat>0,an=x.diffuseRoughness>0,ge=x.dispersion>0,Be=x.retroreflectivity>0,vt=x.iridescence>0,en=x.sheen>0,Xt=x.transmission>0,Yt=Re&&!!x.anisotropyMap,R=F&&!!x.clearcoatMap,T=F&&!!x.clearcoatNormalMap,V=F&&!!x.clearcoatRoughnessMap,at=an&&!!x.diffuseRoughnessMap,it=vt&&!!x.iridescenceMap,ft=vt&&!!x.iridescenceThicknessMap,xt=en&&!!x.sheenColorMap,J=en&&!!x.sheenRoughnessMap,tt=!!x.specularMap,mt=!!x.specularColorMap,D=!!x.specularIntensityMap,et=Xt&&!!x.transmissionMap,Q=Xt&&!!x.thicknessMap,gt=!!x.gradientMap,ht=!!x.alphaMap,dt=x.alphaTest>0,Ht=!!x.alphaHash,ae=!!x.extensions;let ct=Fs;x.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(ct=i.toneMapping);const Wt=st?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,ne={shaderID:ot,shaderType:x.type,shaderName:x.name,vertexShader:Ot,fragmentShader:K,defines:x.defines,customVertexShaderID:bt,customFragmentShaderID:Pt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:Xe,batchingColor:Xe&&N._colorsTexture!==null,instancing:$t,instancingColor:$t&&N.instanceColor!==null,instancingMorph:$t&&N.morphTexture!==null,outputColorSpace:Gt===null?i.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Zt,matcap:ue,envMap:ve,envMapMode:ve&&$.mapping,envMapPMREM:st,envMapMaxLod:st?Wt.length-1:null,envMapSize:st?Wt[0].width:null,aoMap:pt,lightMap:ut,bumpMap:It,normalMap:St,displacementMap:ee,emissiveMap:zt,normalMapObjectSpace:St&&x.normalMapType===p_,normalMapTangentSpace:St&&x.normalMapType===qc,packedNormalMap:St&&x.normalMapType===qc&&tS(x.normalMap.format),metalnessMap:xe,roughnessMap:be,anisotropy:Re,anisotropyMap:Yt,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:an,diffuseRoughnessMap:at,dispersion:ge,retroreflection:Be,iridescence:vt,iridescenceMap:it,iridescenceThicknessMap:ft,sheen:en,sheenColorMap:xt,sheenRoughnessMap:J,specularMap:tt,specularColorMap:mt,specularIntensityMap:D,transmission:Xt,transmissionMap:et,thicknessMap:Q,gradientMap:gt,opaque:x.transparent===!1&&x.blending===Po&&x.alphaToCoverage===!1,alphaMap:ht,alphaTest:dt,alphaHash:Ht,combine:x.combine,mapUv:Zt&&d(x.map.channel),aoMapUv:pt&&d(x.aoMap.channel),lightMapUv:ut&&d(x.lightMap.channel),bumpMapUv:It&&d(x.bumpMap.channel),normalMapUv:St&&d(x.normalMap.channel),displacementMapUv:ee&&d(x.displacementMap.channel),emissiveMapUv:zt&&d(x.emissiveMap.channel),metalnessMapUv:xe&&d(x.metalnessMap.channel),roughnessMapUv:be&&d(x.roughnessMap.channel),anisotropyMapUv:Yt&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:it&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(x.sheenRoughnessMap.channel),specularMapUv:tt&&d(x.specularMap.channel),specularColorMapUv:mt&&d(x.specularColorMap.channel),specularIntensityMapUv:D&&d(x.specularIntensityMap.channel),transmissionMapUv:et&&d(x.transmissionMap.channel),thicknessMapUv:Q&&d(x.thicknessMap.channel),alphaMapUv:ht&&d(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(St||Re),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!I.attributes.uv&&(Zt||ht),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&St===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:wt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:Ct,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:U.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:Zt&&x.map.isVideoTexture===!0&&Me.getTransfer(x.map.colorSpace)===Ue,decodeVideoTextureEmissive:zt&&x.emissiveMap.isVideoTexture===!0&&Me.getTransfer(x.emissiveMap.colorSpace)===Ue,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===yi,flipSided:x.side===Xn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ae&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&x.extensions.multiDraw===!0||Xe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ne.vertexUv1s=l.has(1),ne.vertexUv2s=l.has(2),ne.vertexUv3s=l.has(3),l.clear(),ne}function _(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const C in x.defines)S.push(C),S.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x),S.push(i.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){const S=f[x.type];let C;if(S){const A=ns[S];C=Zv.clone(A.uniforms)}else C=x.uniforms;return C}function y(x,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new Kb(i,S,x,s),c.push(C),h.set(S,C)),C}function M(x){if(--x.usedTimes===0){const S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:y,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:w}}function nS(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function iS(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function H0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function G0(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,_,m,g){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},i[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=o(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=m,v.group=g),t++,v}function l(f,d,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);const y=a(f,d,p,_,m,g);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):e.push(y)}function c(f,d,p,_,m,g){const v=a(f,d,p,_,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||iS),n.length>1&&n.sort(d||H0),s.length>1&&s.sort(d||H0)}function u(){for(let f=t,d=i.length;f<d;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function sS(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new G0,i.set(n,[o])):s>=r.length?(o=new G0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function rS(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new X};break;case"SpotLight":e={position:new P,direction:new P,color:new X,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new X,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new X,groundColor:new X};break;case"RectAreaLight":e={color:new X,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function oS(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let aS=0;function lS(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cS(i){const t=new rS,e=oS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const s=new P,r=new Vt,o=new Vt;function a(c){let h=0,u=0,f=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let d=0,p=0,_=0,m=0,g=0,v=0,y=0,M=0,b=0,w=0,x=0,S=0,C=0,A=0;c.sort(lS);for(let U=0,O=c.length;U<O;U++){const I=c[U],B=I.color,q=I.intensity,$=I.distance;let ot=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Qr?ot=I.shadow.map.texture:ot=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=B.r*q,u+=B.g*q,f+=B.b*q;else if(I.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(I.sh.coefficients[Y],q);A++}else if(I.isSunLight){const Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const nt=I.shadow,rt=e.get(I);rt.shadowIntensity=nt.intensity,rt.shadowBias=nt.bias,rt.shadowNormalBias=nt.normalBias,rt.shadowRadius=nt.radius,rt.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),n.sunShadow[p]=rt,n.sunShadowMap[p]=ot;const Ct=nt.getViewportCount();for(let Ot=0;Ot<Ct;Ot++)n.sunShadowMatrix[_+Ot]=nt.getMatrix(Ot),n.sunShadowCascade[_+Ot]=nt._cascadeData[Ot];_+=Ct,p++}n.sun[d]=Y,d++}else if(I.isDirectionalLight){const Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const nt=I.shadow,rt=e.get(I);rt.shadowIntensity=nt.intensity,rt.shadowBias=nt.bias,rt.shadowNormalBias=nt.normalBias,rt.shadowRadius=nt.radius,rt.shadowMapSize=nt.mapSize,n.directionalShadow[m]=rt,n.directionalShadowMap[m]=ot,n.directionalShadowMatrix[m]=I.shadow.matrix,b++}n.directional[m]=Y,m++}else if(I.isSpotLight){const Y=t.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(B).multiplyScalar(q),Y.distance=$,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,n.spot[v]=Y;const nt=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,nt.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[v]=nt.matrix,I.castShadow){const rt=e.get(I);rt.shadowIntensity=nt.intensity,rt.shadowBias=nt.bias,rt.shadowNormalBias=nt.normalBias,rt.shadowRadius=nt.radius,rt.shadowMapSize=nt.mapSize,n.spotShadow[v]=rt,n.spotShadowMap[v]=ot,x++}v++}else if(I.isRectAreaLight){const Y=t.get(I);Y.color.copy(B).multiplyScalar(q),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),n.rectArea[y]=Y,y++}else if(I.isPointLight){const Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){const nt=I.shadow,rt=e.get(I);rt.shadowIntensity=nt.intensity,rt.shadowBias=nt.bias,rt.shadowNormalBias=nt.normalBias,rt.shadowRadius=nt.radius,rt.shadowMapSize=nt.mapSize,rt.shadowCameraNear=nt.camera.near,rt.shadowCameraFar=nt.camera.far,n.pointShadow[g]=rt,n.pointShadowMap[g]=ot,n.pointShadowMatrix[g]=I.shadow.matrix,w++}n.point[g]=Y,g++}else if(I.isHemisphereLight){const Y=t.get(I);Y.skyColor.copy(I.color).multiplyScalar(q),Y.groundColor.copy(I.groundColor).multiplyScalar(q),n.hemi[M]=Y,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const N=n.hash;(N.sunLength!==d||N.directionalLength!==m||N.pointLength!==g||N.spotLength!==v||N.rectAreaLength!==y||N.hemiLength!==M||N.numSunShadows!==p||N.numDirectionalShadows!==b||N.numPointShadows!==w||N.numSpotShadows!==x||N.numSpotMaps!==S||N.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=y,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,N.sunLength=d,N.directionalLength=m,N.pointLength=g,N.spotLength=v,N.rectAreaLength=y,N.hemiLength=M,N.numSunShadows=p,N.numDirectionalShadows=b,N.numPointShadows=w,N.numSpotShadows=x,N.numSpotMaps=S,N.numLightProbes=A,n.version=aS++)}function l(c,h){let u=0,f=0,d=0,p=0,_=0,m=0;const g=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){const M=c[v];if(M.isSunLight){const b=n.sun[u];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),u++}else if(M.isDirectionalLight){const b=n.directional[f];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(M.isSpotLight){const b=n.spot[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),p++}else if(M.isRectAreaLight){const b=n.rectArea[_];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){const b=n.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){const b=n.hemi[m];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function V0(i){const t=new cS(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function hS(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new V0(i),t.set(s,[a])):r>=o.length?(a=new V0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const uS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fS=`uniform sampler2D shadow_pass;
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
}`,dS=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],pS=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],W0=new Vt,Ma=new P,Mu=new P;function mS(i,t,e){let n=new pl;const s=new lt,r=new lt,o=new ze,a=new Jv,l=new jv,c={},h=e.maxTextureSize,u={[gr]:Xn,[Xn]:gr,[yi]:yi},f=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:uS,fragmentShader:fS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Ye;p.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Te(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bc;let g=this.type;this.render=function(w,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===B2&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bc);const C=i.getRenderTarget(),A=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Gi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const O=g!==this.type;O&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(B=>B.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,B=w.length;I<B;I++){const q=w[I],$=q.shadow;if($===void 0){Bt("WebGLShadowMap:",q,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);const ot=$.getFrameExtents();s.multiply(ot),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,$.mapSize.y=r.y));const Y=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=Y,$.map===null||O===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Ia){if(q.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Vi(s.x,s.y,{format:Qr,type:ds,minFilter:An,magFilter:An,generateMipmaps:!1}),$.map.texture.name=q.name+".shadowMap",$.map.depthTexture=new Jr(s.x,s.y,bi),$.map.depthTexture.name=q.name+".shadowMapDepth",$.map.depthTexture.format=_r,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=gn,$.map.depthTexture.magFilter=gn}else q.isPointLight?($.map=new Rd(s.x),$.map.depthTexture=new Cg(s.x,fs)):($.map=new Vi(s.x,s.y),$.map.depthTexture=new Jr(s.x,s.y,fs)),$.map.depthTexture.name=q.name+".shadowMap",$.map.depthTexture.format=_r,this.type===bc?($.map.depthTexture.compareFunction=Y?pg:dg,$.map.depthTexture.minFilter=An,$.map.depthTexture.magFilter=An):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=gn,$.map.depthTexture.magFilter=gn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);const nt=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();q.isPointLight!==!0&&$.updateMatrices(q,S);const rt=($.camera.layers.mask&4294967294)!==0?$.camera.layers:S.layers;for(let Ct=0;Ct<nt;Ct++){const Ot=$.getCamera(Ct);if(q.isPointLight){const K=$.camera,bt=$.matrix,Pt=q.distance||K.far;Pt!==K.far&&(K.far=Pt,K.updateProjectionMatrix()),Ma.setFromMatrixPosition(q.matrixWorld),K.position.copy(Ma),Mu.copy(K.position),Mu.add(dS[Ct]),K.up.copy(pS[Ct]),K.lookAt(Mu),K.updateMatrixWorld(),bt.makeTranslation(-Ma.x,-Ma.y,-Ma.z),W0.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),$._frustum.setFromProjectionMatrix(W0,K.coordinateSystem,K.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,Ct),i.clear();else{Ct===0&&(i.setRenderTarget($.map),i.clear());const K=$.getViewport(Ct);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),U.viewport(o)}n=$.getFrustum(Ct),M(x,S,Ot,q,rt,this.type)}$.isPointLightShadow!==!0&&this.type===Ia&&v($,S),$.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,A,N)};function v(w,x){const S=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Vi(s.x,s.y,{format:Qr,type:ds}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,S,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,S,d,_,null)}function y(w,x,S,C){let A=null;const N=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)A=N;else if(A=S.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const U=A.uuid,O=x.uuid;let I=c[U];I===void 0&&(I={},c[U]=I);let B=I[O];B===void 0&&(B=A.clone(),I[O]=B,x.addEventListener("dispose",b)),A=B}if(A.visible=x.visible,A.wireframe=x.wireframe,C===Ia?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const U=i.properties.get(A);U.light=S}return A}function M(w,x,S,C,A,N){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===Ia)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const I=t.update(w),B=w.material;if(Array.isArray(B)){const q=I.groups;for(let $=0,ot=q.length;$<ot;$++){const Y=q[$],nt=B[Y.materialIndex];if(nt&&nt.visible){const rt=y(w,nt,C,N);w.onBeforeShadow(i,w,x,S,I,rt,Y),i.renderBufferDirect(S,null,I,rt,w,Y),w.onAfterShadow(i,w,x,S,I,rt,Y)}}}else if(B.visible){const q=y(w,B,C,N);w.onBeforeShadow(i,w,x,S,I,q,null),i.renderBufferDirect(S,null,I,q,w,null),w.onAfterShadow(i,w,x,S,I,q,null)}}const O=w.children;for(let I=0,B=O.length;I<B;I++)M(O[I],x,S,C,A,N)}function b(w){w.target.removeEventListener("dispose",b);for(const S in c){const C=c[S],A=w.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function gS(i,t){function e(){let D=!1;const et=new ze;let Q=null;const gt=new ze(0,0,0,0);return{setMask:function(ht){Q!==ht&&!D&&(i.colorMask(ht,ht,ht,ht),Q=ht)},setLocked:function(ht){D=ht},setClear:function(ht,dt,Ht,ae,ct){ct===!0&&(ht*=ae,dt*=ae,Ht*=ae),et.set(ht,dt,Ht,ae),gt.equals(et)===!1&&(i.clearColor(ht,dt,Ht,ae),gt.copy(et))},reset:function(){D=!1,Q=null,gt.set(-1,0,0,0)}}}function n(){let D=!1,et=!1,Q=null,gt=null,ht=null;return{setReversed:function(dt){if(et!==dt){const Ht=t.get("EXT_clip_control");dt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),et=dt;const ae=ht;ht=null,this.setClear(ae)}},getReversed:function(){return et},setTest:function(dt){dt?wt(i.DEPTH_TEST):$t(i.DEPTH_TEST)},setMask:function(dt){Q!==dt&&!D&&(i.depthMask(dt),Q=dt)},setFunc:function(dt){if(et&&(dt=T_[dt]),gt!==dt){switch(dt){case Ou:i.depthFunc(i.NEVER);break;case Gc:i.depthFunc(i.ALWAYS);break;case zu:i.depthFunc(i.LESS);break;case al:i.depthFunc(i.LEQUAL);break;case Bu:i.depthFunc(i.EQUAL);break;case Hu:i.depthFunc(i.GEQUAL);break;case Gu:i.depthFunc(i.GREATER);break;case Vu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=dt}},setLocked:function(dt){D=dt},setClear:function(dt){ht!==dt&&(ht=dt,et&&(dt=1-dt),i.clearDepth(dt))},reset:function(){D=!1,Q=null,gt=null,ht=null,et=!1}}}function s(){let D=!1,et=null,Q=null,gt=null,ht=null,dt=null,Ht=null,ae=null,ct=null;return{setTest:function(Wt){D||(Wt?wt(i.STENCIL_TEST):$t(i.STENCIL_TEST))},setMask:function(Wt){et!==Wt&&!D&&(i.stencilMask(Wt),et=Wt)},setFunc:function(Wt,ne,Tt){(Q!==Wt||gt!==ne||ht!==Tt)&&(i.stencilFunc(Wt,ne,Tt),Q=Wt,gt=ne,ht=Tt)},setOp:function(Wt,ne,Tt){(dt!==Wt||Ht!==ne||ae!==Tt)&&(i.stencilOp(Wt,ne,Tt),dt=Wt,Ht=ne,ae=Tt)},setLocked:function(Wt){D=Wt},setClear:function(Wt){ct!==Wt&&(i.clearStencil(Wt),ct=Wt)},reset:function(){D=!1,et=null,Q=null,gt=null,ht=null,dt=null,Ht=null,ae=null,ct=null}}}const r=new e,o=new n,a=new s;let l={};const c=new WeakMap;let h={},u={},f={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,y=null,M=null,b=null,w=null,x=null,S=new X(0,0,0),C=0,A=!1,N=null,U=null,O=null,I=null,B=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,ot=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Y)[1]),$=ot>=1):Y.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),$=ot>=2);let nt=null,rt={};const Ct=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),K=new ze().fromArray(Ct),bt=new ze().fromArray(Ot);function Pt(D,et,Q,gt){const ht=new Uint8Array(4),dt=i.createTexture();i.bindTexture(D,dt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<Q;Ht++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(et+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return dt}const Gt={};Gt[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),Gt[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Gt[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),wt(i.DEPTH_TEST),o.setFunc(al),It(!1),St(wp),wt(i.CULL_FACE),pt(Gi);function wt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function $t(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Xe(D,et){return f[D]!==et?(i.bindFramebuffer(D,et),f[D]=et,D===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=et),D===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=et),!0):!1}function Zt(D,et){let Q=p,gt=!1;if(D){Q=d.get(et),Q===void 0&&(Q=[],d.set(et,Q));const ht=D.textures;if(Q.length!==ht.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Ht=ht.length;dt<Ht;dt++)Q[dt]=i.COLOR_ATTACHMENT0+dt;Q.length=ht.length,gt=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,gt=!0);gt&&i.drawBuffers(Q)}function ue(D){return _!==D?(i.useProgram(D),_=D,!0):!1}const ve={[So]:i.FUNC_ADD,[G2]:i.FUNC_SUBTRACT,[V2]:i.FUNC_REVERSE_SUBTRACT};ve[W2]=i.MIN,ve[$2]=i.MAX;const st={[X2]:i.ZERO,[q2]:i.ONE,[Z2]:i.SRC_COLOR,[Ym]:i.SRC_ALPHA,[t_]:i.SRC_ALPHA_SATURATE,[J2]:i.DST_COLOR,[K2]:i.DST_ALPHA,[Y2]:i.ONE_MINUS_SRC_COLOR,[Km]:i.ONE_MINUS_SRC_ALPHA,[j2]:i.ONE_MINUS_DST_COLOR,[Q2]:i.ONE_MINUS_DST_ALPHA,[e_]:i.CONSTANT_COLOR,[n_]:i.ONE_MINUS_CONSTANT_COLOR,[i_]:i.CONSTANT_ALPHA,[s_]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(D,et,Q,gt,ht,dt,Ht,ae,ct,Wt){if(D===Gi){m===!0&&($t(i.BLEND),m=!1);return}if(m===!1&&(wt(i.BLEND),m=!0),D!==H2){if(D!==g||Wt!==A){if((v!==So||b!==So)&&(i.blendEquation(i.FUNC_ADD),v=So,b=So),Wt)switch(D){case Po:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ps:i.blendFunc(i.ONE,i.ONE);break;case Tp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ep:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",D);break}else switch(D){case Po:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tp:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ep:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",D);break}y=null,M=null,w=null,x=null,S.set(0,0,0),C=0,g=D,A=Wt}return}ht=ht||et,dt=dt||Q,Ht=Ht||gt,(et!==v||ht!==b)&&(i.blendEquationSeparate(ve[et],ve[ht]),v=et,b=ht),(Q!==y||gt!==M||dt!==w||Ht!==x)&&(i.blendFuncSeparate(st[Q],st[gt],st[dt],st[Ht]),y=Q,M=gt,w=dt,x=Ht),(ae.equals(S)===!1||ct!==C)&&(i.blendColor(ae.r,ae.g,ae.b,ct),S.copy(ae),C=ct),g=D,A=!1}function ut(D,et){D.side===yi?$t(i.CULL_FACE):wt(i.CULL_FACE);let Q=D.side===Xn;et&&(Q=!Q),It(Q),D.blending===Po&&D.transparent===!1?pt(Gi):pt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);const gt=D.stencilWrite;a.setTest(gt),gt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),zt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?wt(i.SAMPLE_ALPHA_TO_COVERAGE):$t(i.SAMPLE_ALPHA_TO_COVERAGE)}function It(D){N!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),N=D)}function St(D){D!==O2?(wt(i.CULL_FACE),D!==U&&(D===wp?i.cullFace(i.BACK):D===z2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$t(i.CULL_FACE),U=D}function ee(D){D!==O&&($&&i.lineWidth(D),O=D)}function zt(D,et,Q){D?(wt(i.POLYGON_OFFSET_FILL),(I!==et||B!==Q)&&(I=et,B=Q,o.getReversed()&&(et=-et,Q=-Q),i.polygonOffset(et,Q))):$t(i.POLYGON_OFFSET_FILL)}function xe(D){D?wt(i.SCISSOR_TEST):$t(i.SCISSOR_TEST)}function be(D){D===void 0&&(D=i.TEXTURE0+q-1),nt!==D&&(i.activeTexture(D),nt=D)}function Re(D,et,Q){Q===void 0&&(nt===null?Q=i.TEXTURE0+q-1:Q=nt);let gt=rt[Q];gt===void 0&&(gt={type:void 0,texture:void 0},rt[Q]=gt),(gt.type!==D||gt.texture!==et)&&(nt!==Q&&(i.activeTexture(Q),nt=Q),i.bindTexture(D,et||Gt[D]),gt.type=D,gt.texture=et)}function F(){const D=rt[nt];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function an(){try{i.compressedTexImage2D(...arguments)}catch(D){Kt("WebGLState:",D)}}function ge(){try{i.compressedTexImage3D(...arguments)}catch(D){Kt("WebGLState:",D)}}function Be(){try{i.texSubImage2D(...arguments)}catch(D){Kt("WebGLState:",D)}}function vt(){try{i.texSubImage3D(...arguments)}catch(D){Kt("WebGLState:",D)}}function en(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Kt("WebGLState:",D)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Kt("WebGLState:",D)}}function Yt(){try{i.texStorage2D(...arguments)}catch(D){Kt("WebGLState:",D)}}function R(){try{i.texStorage3D(...arguments)}catch(D){Kt("WebGLState:",D)}}function T(){try{i.texImage2D(...arguments)}catch(D){Kt("WebGLState:",D)}}function V(){try{i.texImage3D(...arguments)}catch(D){Kt("WebGLState:",D)}}function at(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function it(D,et){u[D]!==et&&(i.pixelStorei(D,et),u[D]=et)}function ft(D){K.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function xt(D){bt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),bt.copy(D))}function J(D,et){let Q=c.get(et);Q===void 0&&(Q=new WeakMap,c.set(et,Q));let gt=Q.get(D);gt===void 0&&(gt=i.getUniformBlockIndex(et,D.name),i.uniformBlockBinding(et,gt,gt),Q.set(D,gt))}function tt(D,et,Q){const ht=c.get(et).get(D);l[ht]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,ht,Q),l[ht]=Q)}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},nt=null,rt={},f={},l={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,y=null,M=null,b=null,w=null,x=null,S=new X(0,0,0),C=0,A=!1,N=null,U=null,O=null,I=null,B=null,K.set(0,0,i.canvas.width,i.canvas.height),bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:wt,disable:$t,bindFramebuffer:Xe,drawBuffers:Zt,useProgram:ue,setBlending:pt,setMaterial:ut,setFlipSided:It,setCullFace:St,setLineWidth:ee,setPolygonOffset:zt,setScissorTest:xe,activeTexture:be,bindTexture:Re,unbindTexture:F,compressedTexImage2D:an,compressedTexImage3D:ge,texImage2D:T,texImage3D:V,pixelStorei:it,getParameter:at,updateUBOMapping:J,uniformBlockBinding:tt,texStorage2D:Yt,texStorage3D:R,texSubImage2D:Be,texSubImage3D:vt,compressedTexSubImage2D:en,compressedTexSubImage3D:Xt,scissor:ft,viewport:xt,reset:mt}}function _S(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,h=new WeakMap,u=new Set;let f;const d=new WeakMap,p=new Set,_=new FinalizationRegistry(R=>p.delete(R));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return m?new OffscreenCanvas(R,T):dl("canvas")}function v(R,T,V){let at=1;const it=Yt(R);if((it.width>V||it.height>V)&&(at=V/Math.max(it.width,it.height)),at<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ft=Math.floor(at*it.width),xt=Math.floor(at*it.height);f===void 0&&(f=g(ft,xt));const J=T?g(ft,xt):f;return J.width=ft,J.height=xt,J.getContext("2d").drawImage(R,0,0,ft,xt),Bt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ft+"x"+xt+")."),J}else return"data"in R&&Bt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),R;return R}function y(R){return R.generateMipmaps}function M(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,T,V,at,it,ft=!1){if(R!==null){if(i[R]!==void 0)return i[R];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let xt;at&&(xt=t.get("EXT_texture_norm16"),xt||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8),V===i.UNSIGNED_SHORT&&xt&&(J=xt.R16_EXT),V===i.SHORT&&xt&&(J=xt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),T===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8),V===i.UNSIGNED_SHORT&&xt&&(J=xt.RG16_EXT),V===i.SHORT&&xt&&(J=xt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),T===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),T===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),T===i.RGB&&(V===i.UNSIGNED_SHORT&&xt&&(J=xt.RGB16_EXT),V===i.SHORT&&xt&&(J=xt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),T===i.RGBA){const tt=ft?Zc:Me.getTransfer(it);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=tt===Ue?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&xt&&(J=xt.RGBA16_EXT),V===i.SHORT&&xt&&(J=xt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(R,T){let V;return R?T===null||T===fs||T===Wo?V=i.DEPTH24_STENCIL8:T===bi?V=i.DEPTH32F_STENCIL8:T===cl&&(V=i.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===fs||T===Wo?V=i.DEPTH_COMPONENT24:T===bi?V=i.DEPTH_COMPONENT32F:T===cl&&(V=i.DEPTH_COMPONENT16),V}function S(R,T){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==gn&&R.minFilter!==An?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function C(R){const T=new WeakRef(R);n.get(R).__ref=T,p.add(T),_.register(R,T,T)}function A(R){const T=n.get(R).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function N(R){O(R.target)}function U(R){I(R.target)}function O(R){R.removeEventListener("dispose",N),A(R),q(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function I(R){R.removeEventListener("dispose",U),A(R),ot(R)}function B(){for(const R of p){const T=R.deref();T!==void 0&&(T.isRenderTarget===!0?I(T):O(T))}p.clear(),u.clear()}function q(R){const T=n.get(R);if(T.__webglInit===void 0)return;const V=R.source,at=d.get(V);if(at){const it=at[T.__cacheKey];it.usedTimes--,it.usedTimes===0&&$(R),Object.keys(at).length===0&&d.delete(V)}n.remove(R)}function $(R){const T=n.get(R);i.deleteTexture(T.__webglTexture);const V=R.source,at=d.get(V);delete at[T.__cacheKey],o.memory.textures--}function ot(R){const T=n.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();const V=R.depthTexture;if(V&&V.renderTarget===R&&O(V),R.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(T.__webglFramebuffer[it]))for(let ft=0;ft<T.__webglFramebuffer[it].length;ft++)i.deleteFramebuffer(T.__webglFramebuffer[it][ft]);else i.deleteFramebuffer(T.__webglFramebuffer[it]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[it])}else{if(Array.isArray(T.__webglFramebuffer))for(let it=0;it<T.__webglFramebuffer.length;it++)i.deleteFramebuffer(T.__webglFramebuffer[it]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let it=0;it<T.__webglColorRenderbuffer.length;it++)T.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[it]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const at=R.textures;for(let it=0,ft=at.length;it<ft;it++){const xt=n.get(at[it]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),o.memory.textures--),n.remove(at[it])}n.remove(R)}let Y=0;function nt(){Y=0}function rt(){return Y}function Ct(R){Y=R}function Ot(){const R=Y;return R>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,R}function K(R){const T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function bt(R,T){const V=n.get(R);if(R.isVideoTexture&&en(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){const at=R.image;if(at===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(V,R,T);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+T)}function Pt(R,T){const V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){ut(V,R,T);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+T)}function Gt(R,T){const V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){ut(V,R,T);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+T)}function wt(R,T){const V=n.get(R);if(R.version>0&&V.__version!==R.version){It(V,R,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+T)}const $t={[Kr]:i.REPEAT,[as]:i.CLAMP_TO_EDGE,[Vc]:i.MIRRORED_REPEAT},Xe={[gn]:i.NEAREST,[rg]:i.NEAREST_MIPMAP_NEAREST,[Na]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[Sc]:i.LINEAR_MIPMAP_NEAREST,[ls]:i.LINEAR_MIPMAP_LINEAR},Zt={[g_]:i.NEVER,[mg]:i.ALWAYS,[__]:i.LESS,[dg]:i.LEQUAL,[v_]:i.EQUAL,[pg]:i.GEQUAL,[x_]:i.GREATER,[M_]:i.NOTEQUAL};function ue(R,T){if(T.type===bi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===An||T.magFilter===Sc||T.magFilter===Na||T.magFilter===ls||T.minFilter===An||T.minFilter===Sc||T.minFilter===Na||T.minFilter===ls)&&Bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,$t[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,$t[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,$t[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Xe[T.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Xe[T.minFilter]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Zt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===gn||T.minFilter!==Na&&T.minFilter!==ls||T.type===bi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ve(R,T){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",N),C(T));const at=T.source;let it=d.get(at);it===void 0&&(it={},d.set(at,it));const ft=K(T);if(ft!==R.__cacheKey){it[ft]===void 0&&(it[ft]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),it[ft].usedTimes++;const xt=it[R.__cacheKey];xt!==void 0&&(it[R.__cacheKey].usedTimes--,xt.usedTimes===0&&$(T)),R.__cacheKey=ft,R.__webglTexture=it[ft].texture}return V}function st(R,T,V){return Math.floor(Math.floor(R/V)/T)}function pt(R,T,V,at){const ft=R.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,V,at,T.data);else{ft.sort((D,et)=>D.start-et.start);let xt=0;for(let D=1;D<ft.length;D++){const et=ft[xt],Q=ft[D],gt=et.start+et.count,ht=st(Q.start,T.width,4),dt=st(et.start,T.width,4);Q.start<=gt+1&&ht===dt&&st(Q.start+Q.count-1,T.width,4)===ht?et.count=Math.max(et.count,Q.start+Q.count-et.start):(++xt,ft[xt]=Q)}ft.length=xt+1;const J=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let D=0,et=ft.length;D<et;D++){const Q=ft[D],gt=Math.floor(Q.start/4),ht=Math.ceil(Q.count/4),dt=gt%T.width,Ht=Math.floor(gt/T.width),ae=ht,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ht),e.texSubImage2D(i.TEXTURE_2D,0,dt,Ht,ae,ct,V,at,T.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function ut(R,T,V){let at=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(at=i.TEXTURE_3D);const it=ve(R,T),ft=T.source;e.bindTexture(at,R.__webglTexture,i.TEXTURE0+V);const xt=n.get(ft);if(ft.version!==xt.__version||it===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ct=Me.getPrimaries(Me.workingColorSpace),Wt=T.colorSpace===er?null:Me.getPrimaries(T.colorSpace),ne=T.colorSpace===er||ct===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let tt=v(T.image,!1,s.maxTextureSize);tt=Xt(T,tt);const mt=r.convert(T.format,T.colorSpace),D=r.convert(T.type);let et=w(T.internalFormat,mt,D,T.normalized,T.colorSpace,T.isVideoTexture);ue(at,T);let Q;const gt=T.mipmaps,ht=T.isVideoTexture!==!0,dt=xt.__version===void 0||it===!0,Ht=ft.dataReady,ae=S(T,tt);if(T.isDepthTexture)et=x(T.format===sr,T.type),dt&&(ht?e.texStorage2D(i.TEXTURE_2D,1,et,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,et,tt.width,tt.height,0,mt,D,null));else if(T.isDataTexture)if(gt.length>0){ht&&dt&&e.texStorage2D(i.TEXTURE_2D,ae,et,gt[0].width,gt[0].height);for(let ct=0,Wt=gt.length;ct<Wt;ct++)Q=gt[ct],ht?Ht&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Q.width,Q.height,mt,D,Q.data):e.texImage2D(i.TEXTURE_2D,ct,et,Q.width,Q.height,0,mt,D,Q.data);T.generateMipmaps=!1}else ht?(dt&&e.texStorage2D(i.TEXTURE_2D,ae,et,tt.width,tt.height),Ht&&pt(T,tt,mt,D)):e.texImage2D(i.TEXTURE_2D,0,et,tt.width,tt.height,0,mt,D,tt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ht&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,et,gt[0].width,gt[0].height,tt.depth);for(let ct=0,Wt=gt.length;ct<Wt;ct++)if(Q=gt[ct],T.format!==Bi)if(mt!==null)if(ht){if(Ht)if(T.layerUpdates.size>0){const ne=S0(Q.width,Q.height,T.format,T.type);for(const Tt of T.layerUpdates){const De=Q.data.subarray(Tt*ne/Q.data.BYTES_PER_ELEMENT,(Tt+1)*ne/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Tt,Q.width,Q.height,1,mt,De)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,Q.width,Q.height,tt.depth,mt,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,et,Q.width,Q.height,tt.depth,0,Q.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,Q.width,Q.height,tt.depth,mt,D,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,et,Q.width,Q.height,tt.depth,0,mt,D,Q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ht&&dt&&e.texStorage2D(i.TEXTURE_2D,ae,et,gt[0].width,gt[0].height);for(let ct=0,Wt=gt.length;ct<Wt;ct++)Q=gt[ct],T.format!==Bi?mt!==null?ht?Ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,Q.width,Q.height,mt,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,et,Q.width,Q.height,0,Q.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Ht&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Q.width,Q.height,mt,D,Q.data):e.texImage2D(i.TEXTURE_2D,ct,et,Q.width,Q.height,0,mt,D,Q.data)}else if(T.isDataArrayTexture)if(ht){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,et,tt.width,tt.height,tt.depth),Ht)if(T.layerUpdates.size>0){const ct=S0(tt.width,tt.height,T.format,T.type);for(const Wt of T.layerUpdates){const ne=tt.data.subarray(Wt*ct/tt.data.BYTES_PER_ELEMENT,(Wt+1)*ct/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,tt.width,tt.height,1,mt,D,ne)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,mt,D,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,et,tt.width,tt.height,tt.depth,0,mt,D,tt.data);else if(T.isData3DTexture)ht?(dt&&e.texStorage3D(i.TEXTURE_3D,ae,et,tt.width,tt.height,tt.depth),Ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,mt,D,tt.data)):e.texImage3D(i.TEXTURE_3D,0,et,tt.width,tt.height,tt.depth,0,mt,D,tt.data);else if(T.isFramebufferTexture){if(dt)if(ht)e.texStorage2D(i.TEXTURE_2D,ae,et,tt.width,tt.height);else{let ct=tt.width,Wt=tt.height;for(let ne=0;ne<ae;ne++)e.texImage2D(i.TEXTURE_2D,ne,et,ct,Wt,0,mt,D,null),ct>>=1,Wt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){const ct=i.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),tt.parentNode!==ct){ct.appendChild(tt),u.add(T),ct.onpaint=Wt=>{const ne=Wt.changedElements;for(const Tt of u)ne.includes(Tt.image)&&(Tt.needsUpdate=!0)},ct.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,tt);else{const ne=i.RGBA,Tt=i.RGBA,De=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ne,Tt,De,tt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(gt.length>0){if(ht&&dt){const ct=Yt(gt[0]);e.texStorage2D(i.TEXTURE_2D,ae,et,ct.width,ct.height)}for(let ct=0,Wt=gt.length;ct<Wt;ct++)Q=gt[ct],ht?Ht&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,mt,D,Q):e.texImage2D(i.TEXTURE_2D,ct,et,mt,D,Q);T.generateMipmaps=!1}else if(ht){if(dt){const ct=Yt(tt);e.texStorage2D(i.TEXTURE_2D,ae,et,ct.width,ct.height)}Ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,D,tt)}else e.texImage2D(i.TEXTURE_2D,0,et,mt,D,tt);y(T)&&T.mipmapsAutoUpdate===!0&&M(at),xt.__version=ft.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function It(R,T,V){if(T.image.length!==6)return;const at=ve(R,T),it=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);const ft=n.get(it);if(it.version!==ft.__version||at===!0){e.activeTexture(i.TEXTURE0+V);const xt=Me.getPrimaries(Me.workingColorSpace),J=T.colorSpace===er?null:Me.getPrimaries(T.colorSpace),tt=T.colorSpace===er||xt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);const mt=T.isCompressedTexture||T.image[0].isCompressedTexture,D=T.image[0]&&T.image[0].isDataTexture,et=[];for(let Tt=0;Tt<6;Tt++)!mt&&!D?et[Tt]=v(T.image[Tt],!0,s.maxCubemapSize):et[Tt]=D?T.image[Tt].image:T.image[Tt],et[Tt]=Xt(T,et[Tt]);const Q=et[0],gt=r.convert(T.format,T.colorSpace),ht=r.convert(T.type);let dt=w(T.internalFormat,gt,ht,T.normalized,T.colorSpace);const Ht=T.isVideoTexture!==!0,ae=ft.__version===void 0||at===!0,ct=it.dataReady;let Wt=S(T,Q);ue(i.TEXTURE_CUBE_MAP,T);let ne;if(T.isDepthTexture){if(dt=x(T.format===sr,T.type),ae)if(Ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,dt,Q.width,Q.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,dt,Q.width,Q.height,0,gt,ht,null)}else if(mt){Ht&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,dt,Q.width,Q.height);for(let Tt=0;Tt<6;Tt++){ne=et[Tt].mipmaps;for(let De=0;De<ne.length;De++){const yn=ne[De];T.format!==Bi?gt!==null?Ht?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,De,0,0,yn.width,yn.height,gt,yn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,De,dt,yn.width,yn.height,0,yn.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,De,0,0,yn.width,yn.height,gt,ht,yn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,De,dt,yn.width,yn.height,0,gt,ht,yn.data)}}}else{if(ne=T.mipmaps,Ht&&ae){ne.length>0&&Wt++;const Tt=Yt(et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,dt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(D){Ht?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,et[Tt].width,et[Tt].height,gt,ht,et[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,dt,et[Tt].width,et[Tt].height,0,gt,ht,et[Tt].data);for(let De=0;De<ne.length;De++){const Vs=ne[De].image[Tt].image;Ht?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,De+1,0,0,Vs.width,Vs.height,gt,ht,Vs.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,De+1,dt,Vs.width,Vs.height,0,gt,ht,Vs.data)}}else{Ht?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,gt,ht,et[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,dt,gt,ht,et[Tt]);for(let De=0;De<ne.length;De++){const yn=ne[De];Ht?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,De+1,0,0,gt,ht,yn.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,De+1,dt,gt,ht,yn.image[Tt])}}}y(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ft.__version=it.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function St(R,T,V,at,it,ft){const xt=r.convert(V.format,V.colorSpace),J=r.convert(V.type),tt=w(V.internalFormat,xt,J,V.normalized,V.colorSpace),mt=n.get(T),D=n.get(V);if(D.__renderTarget=T,!mt.__hasExternalTextures){const et=Math.max(1,T.width>>ft),Q=Math.max(1,T.height>>ft);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,ft,tt,et,Q,T.depth,0,xt,J,null):e.texImage2D(it,ft,tt,et,Q,0,xt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),vt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,it,D.__webglTexture,0,Be(T)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,it,D.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(R,T,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){const at=T.depthTexture,it=at&&at.isDepthTexture?at.type:null,ft=x(T.stencilBuffer,it),xt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be(T),ft,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be(T),ft,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ft,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,R)}else{const at=T.textures;for(let it=0;it<at.length;it++){const ft=at[it],xt=r.convert(ft.format,ft.colorSpace),J=r.convert(ft.type),tt=w(ft.internalFormat,xt,J,ft.normalized,ft.colorSpace);vt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be(T),tt,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be(T),tt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,tt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(R,T,V){const at=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const it=n.get(T.depthTexture);it.__renderTarget=T;const ft=at?T.depthTexture.image[0]:T.depthTexture.image;(!it.__webglTexture||ft.width!==T.width||ft.height!==T.height)&&(ft.width=T.width,ft.height=T.height,T.depthTexture.needsUpdate=!0),at?wt(T.depthTexture,0):bt(T.depthTexture,0);const xt=it.__webglTexture,J=Be(T),tt=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,mt=T.depthTexture.format===sr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===_r)vt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,tt,xt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,mt,tt,xt,0);else if(T.depthTexture.format===sr)vt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,tt,xt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,mt,tt,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xe(R){const T=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){const at=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),at){const it=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,at.removeEventListener("dispose",it)};at.addEventListener("dispose",it),T.__depthDisposeCallback=it}T.__boundDepthTexture=at}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let at=0;at<6;at++)zt(T.__webglFramebuffer[at],R,at);else R.texture.mipmaps.length>0?zt(T.__webglFramebuffer[0],R,0):zt(T.__webglFramebuffer,R,0);else if(V){T.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[at]),T.__webglDepthbuffer[at]===void 0)T.__webglDepthbuffer[at]=i.createRenderbuffer(),ee(T.__webglDepthbuffer[at],R,!1);else{const it=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ft)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ee(T.__webglDepthbuffer,R,!1);else{const it=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function be(R,T,V){const at=n.get(R);T!==void 0&&St(at.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&xe(R)}function Re(R){const T=R.texture,V=n.get(R),at=n.get(T);R.addEventListener("dispose",U),C(R);const it=R.textures,ft=R.isWebGLCubeRenderTarget===!0,xt=it.length>1;if(xt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=T.version,o.memory.textures++),ft){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let tt=0;tt<T.mipmaps.length;tt++)V.__webglFramebuffer[J][tt]=i.createFramebuffer()}else V.__webglFramebuffer[J]=i.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)V.__webglFramebuffer[J]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(xt)for(let J=0,tt=it.length;J<tt;J++){const mt=n.get(it[J]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&vt(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<it.length;J++){const tt=it[J];V.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[J]);const mt=r.convert(tt.format,tt.colorSpace),D=r.convert(tt.type),et=w(tt.internalFormat,mt,D,tt.normalized,tt.colorSpace,R.isXRRenderTarget===!0),Q=Be(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,et,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,V.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ee(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),ue(i.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let tt=0;tt<T.mipmaps.length;tt++)St(V.__webglFramebuffer[J][tt],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,tt);else St(V.__webglFramebuffer[J],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);y(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let J=0,tt=it.length;J<tt;J++){const mt=it[J],D=n.get(mt);let et=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(et=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,D.__webglTexture),ue(et,mt),St(V.__webglFramebuffer,R,mt,i.COLOR_ATTACHMENT0+J,et,0),y(mt)&&M(et)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,at.__webglTexture),ue(J,T),T.mipmaps.length>0)for(let tt=0;tt<T.mipmaps.length;tt++)St(V.__webglFramebuffer[tt],R,T,i.COLOR_ATTACHMENT0,J,tt);else St(V.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,J,0);y(T)?M(J):T.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&xe(R)}function F(R){const T=R.textures;for(let V=0,at=T.length;V<at;V++){const it=T[V];if(y(it)&&it.mipmapsAutoUpdate===!0){const ft=b(R),xt=n.get(it).__webglTexture;e.bindTexture(ft,xt),M(ft),e.unbindTexture()}}}const an=[];function ge(R){if(R.samples>0){if(vt(R)===!1){const T=R.textures,V=R.width,at=R.height;let it=i.COLOR_BUFFER_BIT;const ft=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(R),J=T.length>1;if(J)for(let mt=0;mt<T.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let mt=0;mt<T.length;mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);const D=n.get(T[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,V,at,0,0,V,at,it,i.NEAREST),l===!0&&(an.length=0,an.push(i.COLOR_ATTACHMENT0+mt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&an.push(ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,an))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let mt=0;mt<T.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);const D=n.get(T[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,D,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Be(R){return Math.min(s.maxSamples,R.samples)}function vt(R){const T=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function en(R){const T=o.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function Xt(R,T){const V=R.colorSpace,at=R.format,it=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==gi&&V!==er&&(Me.getTransfer(V)===Ue?(at!==Bi||it!==di)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",V)),T}function Yt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ot,this.resetTextureUnits=nt,this.getTextureUnits=rt,this.setTextureUnits=Ct,this.setTexture2D=bt,this.setTexture2DArray=Pt,this.setTexture3D=Gt,this.setTextureCube=wt,this.rebindTextures=be,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=St,this.useMultisampledRTT=vt,this.dispose=B}function vS(i,t){function e(n,s=er){let r;const o=Me.getTransfer(s);if(n===di)return i.UNSIGNED_BYTE;if(n===jf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===td)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lg)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cg)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===og)return i.BYTE;if(n===ag)return i.SHORT;if(n===cl)return i.UNSIGNED_SHORT;if(n===Jf)return i.INT;if(n===fs)return i.UNSIGNED_INT;if(n===bi)return i.FLOAT;if(n===ds)return i.HALF_FLOAT;if(n===hg)return i.ALPHA;if(n===ug)return i.RGB;if(n===Bi)return i.RGBA;if(n===_r)return i.DEPTH_COMPONENT;if(n===sr)return i.DEPTH_STENCIL;if(n===ed)return i.RED;if(n===nd)return i.RED_INTEGER;if(n===Qr)return i.RG;if(n===id)return i.RG_INTEGER;if(n===sd)return i.RGBA_INTEGER;if(n===wc||n===Tc||n===Ec||n===Ac)if(o===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ec)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ac)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wu||n===$u||n===Xu||n===qu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$u)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zu||n===Yu||n===Ku||n===Qu||n===Ju||n===Wc||n===ju)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zu||n===Yu)return o===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ku)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qu)return r.COMPRESSED_R11_EAC;if(n===Ju)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Wc)return r.COMPRESSED_RG11_EAC;if(n===ju)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===tf||n===ef||n===nf||n===sf||n===rf||n===of||n===af||n===lf||n===cf||n===hf||n===uf||n===ff||n===df||n===pf)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ef)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===of)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===af)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ff)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===df)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pf)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mf||n===gf||n===_f)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===mf)return o===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_f)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vf||n===xf||n===$c||n===Mf)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vf)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$c)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const xS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,MS=`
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

}`;class yS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Lg(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ti({vertexShader:xS,fragmentShader:MS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new Pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class bS extends Mr{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null;const _=typeof XRWebGLBinding<"u",m=new yS,g={},v=e.getContextAttributes();let y=null,M=null;const b=[],w=[],x=new lt;let S=null,C=null;const A=new hi;A.viewport=new ze;const N=new hi;N.viewport=new ze;const U=[A,N],O=new yx;let I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let bt=b[K];return bt===void 0&&(bt=new Kh,b[K]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(K){let bt=b[K];return bt===void 0&&(bt=new Kh,b[K]=bt),bt.getGripSpace()},this.getHand=function(K){let bt=b[K];return bt===void 0&&(bt=new Kh,b[K]=bt),bt.getHandSpace()};function q(K){const bt=w.indexOf(K.inputSource);if(bt===-1)return;const Pt=b[bt];Pt!==void 0&&(Pt.update(K.inputSource,K.frame,c||o),Pt.dispatchEvent({type:K.type,data:K.inputSource}))}function $(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ot);for(let K=0;K<b.length;K++){const bt=w[K];bt!==null&&(w[K]=null,b[K].disconnect(bt))}I=null,B=null,m.reset();for(const K in g)delete g[K];if(t.setRenderTarget(y),d=null,f=null,u=null,s=null,M=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),C!==null){const K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ot),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,Gt=null,wt=null;v.depth&&(wt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=v.stencil?sr:_r,Gt=v.stencil?Wo:fs);const $t={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer($t),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Vi(f.textureWidth,f.textureHeight,{format:Bi,type:di,depthTexture:new Jr(f.textureWidth,f.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Pt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Vi(d.framebufferWidth,d.framebufferHeight,{format:Bi,type:di,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ot(K){for(let bt=0;bt<K.removed.length;bt++){const Pt=K.removed[bt],Gt=w.indexOf(Pt);Gt>=0&&(w[Gt]=null,b[Gt].disconnect(Pt))}for(let bt=0;bt<K.added.length;bt++){const Pt=K.added[bt];let Gt=w.indexOf(Pt);if(Gt===-1){for(let $t=0;$t<b.length;$t++)if($t>=w.length){w.push(Pt),Gt=$t;break}else if(w[$t]===null){w[$t]=Pt,Gt=$t;break}if(Gt===-1)break}const wt=b[Gt];wt&&wt.connect(Pt)}}function Y(K,bt){bt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(bt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let bt=K.near,Pt=K.far;m.texture!==null&&(m.depthNear>0&&(bt=m.depthNear),m.depthFar>0&&(Pt=m.depthFar)),O.near=N.near=A.near=bt,O.far=N.far=A.far=Pt,(I!==O.near||B!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),I=O.near,B=O.far),O.layers.mask=K.layers.mask|6,A.layers.mask=O.layers.mask&-5,N.layers.mask=O.layers.mask&-3;const Gt=K.parent,wt=O.cameras;Y(O,Gt);for(let $t=0;$t<wt.length;$t++)Y(wt[$t],Gt);O.projectionMatrix.copy(A.projectionMatrix),O.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),nt(K,O,Gt)};function nt(K,bt,Pt){Pt===null?K.matrix.copy(bt.matrixWorld):(K.matrix.copy(Pt.matrixWorld),K.matrix.invert(),K.matrix.multiply(bt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(bt.projectionMatrix),K.projectionMatrixInverse.copy(bt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Xo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(K){return g[K]};let rt=null;function Ct(K,bt){if(h=bt.getViewerPose(c||o),p=bt,h!==null){const Pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Gt=!1;Pt.length!==O.cameras.length&&(O.cameras.length=0,Gt=!0);for(let Zt=0;Zt<Pt.length;Zt++){const ue=Pt[Zt];let ve=null;if(d!==null)ve=d.getViewport(ue);else{const pt=u.getViewSubImage(f,ue);ve=pt.viewport,Zt===0&&(t.setRenderTargetTextures(M,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(M))}let st=U[Zt];st===void 0&&(st=new hi,st.layers.enable(Zt),st.viewport=new ze,U[Zt]=st),st.matrix.fromArray(ue.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(ue.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(ve.x,ve.y,ve.width,ve.height),Zt===0&&(O.matrix.copy(st.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Gt===!0&&O.cameras.push(st)}const wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const Zt=u.getDepthInformation(Pt[0]);Zt&&Zt.isValid&&Zt.texture&&m.init(Zt,s.renderState)}if(wt&&wt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let Zt=0;Zt<Pt.length;Zt++){const ue=Pt[Zt].camera;if(ue){let ve=g[ue];ve||(ve=new Lg,g[ue]=ve);const st=u.getCameraImage(ue);ve.sourceTexture=st}}}}for(let Pt=0;Pt<b.length;Pt++){const Gt=w[Pt],wt=b[Pt];Gt!==null&&wt!==void 0&&wt.update(Gt,bt,c||o)}rt&&rt(K,bt),bt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:bt}),p=null}const Ot=new Zg;Ot.setAnimationLoop(Ct),this.setAnimationLoop=function(K){rt=K},this.dispose=function(){}}}const SS=new Vt,s1=new Qt;s1.set(-1,0,0,0,1,0,0,0,1);function wS(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Hg(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Xn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Xn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const v=t.get(g),y=v.envMap,M=v.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(SS.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(s1),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=y*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Xn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){const v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function TS(i,t,e,n){let s={},r={};function o(v,y){const M=y.program;n.uniformBlockBinding(v,M,s[v.id])}function a(v,y){let M=s[v.id];M===void 0&&(p(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));const b=y.program;n.updateUBOMapping(v,b);const w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){const y=i.createBuffer(),M=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(v){const y=s[v.id],M=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,x=M.length;w<x;w++){const S=M[w];if(Array.isArray(S))for(let C=0,A=S.length;C<A;C++)h(S[C],w,C,b);else h(S,w,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,y,M,b){if(f(v,y,M,b)===!0){const w=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let C=0;C<x.length;C++){const A=x[C],N=_(A,!0);u(A,v.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function u(v,y,M){typeof v=="number"||typeof v=="boolean"?y[M]=v:v.isMatrix3?(y[M]=v.elements[0],y[M+1]=v.elements[1],y[M+2]=v.elements[2],y[M+3]=0,y[M+4]=v.elements[3],y[M+5]=v.elements[4],y[M+6]=v.elements[5],y[M+7]=0,y[M+8]=v.elements[6],y[M+9]=v.elements[7],y[M+10]=v.elements[8],y[M+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-M),M):v.toArray(y,M)}function f(v,y,M,b){const w=v.value,x=y+"_"+M;if(Array.isArray(w)){b[x]===void 0&&(b[x]=[]);const S=b[x];let C=!1;for(let A=0;A<w.length;A++)d(w[A],S,A)===!0&&(C=!0);return C}return d(w,b,x)}function d(v,y,M){if(y[M]===void 0)return typeof v=="number"||typeof v=="boolean"?y[M]=v:ArrayBuffer.isView(v)?y[M]=v.slice():y[M]=v.clone(),!0;{const b=y[M];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return y[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function p(v){const y=v.uniforms;let M=0;const b=16;for(let x=0,S=y.length;x<S;x++){const C=Array.isArray(y[x])?y[x]:[y[x]];for(let A=0,N=C.length;A<N;A++){const U=C[A],O=Array.isArray(U.value)?U.value:[U.value],I=Array.isArray(y[x])||Array.isArray(U.value);let B=M;for(let $=0,ot=O.length;$<ot;$++){const Y=O[$],nt=_(Y,I),rt=M%b,Ct=rt%nt.boundary,Ot=rt+Ct;M+=Ct,Ot!==0&&b-Ot<nt.storage&&(M+=b-Ot),$===0&&(B=M),M+=nt.storage}const q=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new q((M-B)/Float32Array.BYTES_PER_ELEMENT),U.__offset=B}}const w=M%b;return w>0&&(M+=b-w),v.__size=M,v.__cache={},this}function _(v,y){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){const y=v.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}const ES=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ki=null;function AS(){return Ki===null&&(Ki=new fd(ES,16,16,Qr,ds),Ki.name="DFG_LUT",Ki.minFilter=An,Ki.magFilter=An,Ki.wrapS=as,Ki.wrapT=as,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}class RS{constructor(t={}){const{canvas:e=S_(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=di}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const _=d,m=new Set([sd,id,nd]),g=new Set([di,fs,cl,Wo,jf,td]),v=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let b=null,w=null;const x=[],S=[];let C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let N=!1,U=null,O=null,I=null,B=null;this._outputColorSpace=We;let q=0,$=0,ot=null,Y=-1,nt=null;const rt=new ze,Ct=new ze;let Ot=null;const K=new X(0);let bt=0,Pt=e.width,Gt=e.height,wt=1,$t=null,Xe=null;const Zt=new ze(0,0,Pt,Gt),ue=new ze(0,0,Pt,Gt);let ve=!1;const st=new pl,pt=new pd;let ut=!1,It=!1;const St=new Vt,ee=new P,zt=new ze,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let be=!1;function Re(){return ot===null?wt:1}let F=n;function an(E,k){return e.getContext(E,k)}let ge,Be,vt,en,Xt,Yt,R,T,V,at,it,ft,xt,J,tt,mt,D,et,Q,gt,ht,dt,Ht;try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Kf}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",ne,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),F===null){const k="webgl2";if(F=an(k,E),F===null)throw an(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(E){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Kt("WebGLRenderer: "+E.message),E}function ae(){ge=new P3(F),ge.init(),ht=new vS(F,ge),Be=new M3(F,ge,t,ht),vt=new gS(F,ge),Be.reversedDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),O=F.createFramebuffer(),I=F.createFramebuffer(),B=F.createFramebuffer(),en=new D3(F),Xt=new nS,Yt=new _S(F,ge,vt,Xt,Be,ht,en),R=new L3(A),T=new kx(F),dt=new v3(F,T),V=new I3(F,T,en,dt),at=new k3(F,V,T,dt,en),et=new U3(F,Be,Yt),tt=new y3(Xt),it=new eS(A,R,ge,Be,dt,tt),ft=new wS(A,Xt),xt=new sS,J=new hS(ge),D=new _3(A,R,vt,at,p,l),mt=new mS(A,at,Be),Ht=new TS(F,en,Be,vt),Q=new x3(F,ge,en),gt=new N3(F,ge,en),en.programs=it.programs,A.capabilities=Be,A.extensions=ge,A.properties=Xt,A.renderLists=xt,A.shadowMap=mt,A.state=vt,A.info=en}_!==di&&(C=new O3(_,e.width,e.height,a,s,r));const ct=new bS(A,F);this.xr=ct,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const E=ge.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ge.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(E){E!==void 0&&(wt=E,this.setSize(Pt,Gt,!1))},this.getSize=function(E){return E.set(Pt,Gt)},this.setSize=function(E,k,Z=!0){if(ct.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=E,Gt=k,e.width=Math.floor(E*wt),e.height=Math.floor(k*wt),Z===!0&&(e.style.width=E+"px",e.style.height=k+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(Pt*wt,Gt*wt).floor()},this.setDrawingBufferSize=function(E,k,Z){Pt=E,Gt=k,wt=Z,e.width=Math.floor(E*Z),e.height=Math.floor(k*Z),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(_===di){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(rt)},this.getViewport=function(E){return E.copy(Zt)},this.setViewport=function(E,k,Z,G){E.isVector4?Zt.set(E.x,E.y,E.z,E.w):Zt.set(E,k,Z,G),vt.viewport(rt.copy(Zt).multiplyScalar(Re()).round())},this.getScissor=function(E){return E.copy(ue)},this.setScissor=function(E,k,Z,G){E.isVector4?ue.set(E.x,E.y,E.z,E.w):ue.set(E,k,Z,G),vt.scissor(Ct.copy(ue).multiplyScalar(Re()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(E){vt.setScissorTest(ve=E)},this.setOpaqueSort=function(E){$t=E},this.setTransparentSort=function(E){Xe=E},this.getClearColor=function(E){return E.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,Z=!0){let G=0;if(E){let W=!1;if(ot!==null){const Mt=ot.texture.format;W=m.has(Mt)}if(W){const Mt=ot.texture.type,Nt=g.has(Mt),_t=D.getClearColor(),Rt=D.getClearAlpha(),Ft=_t.r,Jt=_t.g,Se=_t.b;Nt?(v[0]=Ft,v[1]=Jt,v[2]=Se,v[3]=Rt,F.clearBufferuiv(F.COLOR,0,v)):(y[0]=Ft,y[1]=Jt,y[2]=Se,y[3]=Rt,F.clearBufferiv(F.COLOR,0,y))}else G|=F.COLOR_BUFFER_BIT}k&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),D.dispose(),xt.dispose(),J.dispose(),Yt.dispose(),Xt.dispose(),R.dispose(),at.dispose(),V.dispose(),dt.dispose(),Ht.dispose(),it.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",pp),ct.removeEventListener("sessionend",mp),br.stop()};function Wt(E){E.preventDefault(),Yc("WebGLRenderer: Context Lost."),N=!0}function ne(){Yc("WebGLRenderer: Context Restored."),N=!1;const E=en.autoReset,k=mt.enabled,Z=mt.autoUpdate,G=mt.needsUpdate,W=mt.type;ae(),en.autoReset=E,mt.enabled=k,mt.autoUpdate=Z,mt.needsUpdate=G,mt.type=W}function Tt(E){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function De(E){const k=E.target;k.removeEventListener("dispose",De),yn(k)}function yn(E){Vs(E),Xt.remove(E)}function Vs(E){const k=Xt.get(E).programs;k!==void 0&&(k.forEach(function(Z){it.releaseProgram(Z)}),E.isShaderMaterial&&it.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,Z,G,W,Mt){k===null&&(k=xe);const Nt=W.isMesh&&W.matrixWorld.determinantAffine()<0,_t=U2(E,k,Z,G,W);vt.setMaterial(G,Nt);let Rt=Z.index,Ft=1;if(G.wireframe===!0){if(Rt=V.getWireframeAttribute(Z),Rt===void 0)return;Ft=2}const Jt=Z.drawRange,Se=Z.attributes.position;let Dt=Jt.start*Ft,we=(Jt.start+Jt.count)*Ft;Mt!==null&&(Dt=Math.max(Dt,Mt.start*Ft),we=Math.min(we,(Mt.start+Mt.count)*Ft)),Rt!==null?(Dt=Math.max(Dt,0),we=Math.min(we,Rt.count)):Se!=null&&(Dt=Math.max(Dt,0),we=Math.min(we,Se.count));const ln=we-Dt;if(ln<0||ln===1/0)return;dt.setup(W,G,_t,Z,Rt);let Ve,He=Q;if(Rt!==null&&(Ve=T.get(Rt),He=gt,He.setIndex(Ve)),W.isMesh)G.wireframe===!0?(vt.setLineWidth(G.wireframeLinewidth*Re()),He.setMode(F.LINES)):He.setMode(F.TRIANGLES);else if(W.isLine){let In=G.linewidth;In===void 0&&(In=1),vt.setLineWidth(In*Re()),W.isLineSegments?He.setMode(F.LINES):W.isLineLoop?He.setMode(F.LINE_LOOP):He.setMode(F.LINE_STRIP)}else W.isPoints?He.setMode(F.POINTS):W.isSprite&&He.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))He.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const In=W._multiDrawStarts,Ut=W._multiDrawCounts,Hn=W._multiDrawCount,Le=Rt?T.get(Rt).bytesPerElement:1,Sr=Xt.get(G).currentProgram.getUniforms();for(let Nn=0;Nn<Hn;Nn++)Sr.setValue(F,"_gl_DrawID",Nn),He.render(In[Nn]/Le,Ut[Nn])}else if(W.isInstancedMesh)He.renderInstances(Dt,ln,W.count);else if(Z.isInstancedBufferGeometry){const In=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ut=Math.min(Z.instanceCount,In);He.renderInstances(Dt,ln,Ut)}else He.render(Dt,ln)};function dp(E,k,Z,G){U!==null&&E.isNodeMaterial&&U.setObject(G,E),ut===!0&&tt.setState(E,Z,!1),E.transparent===!0&&E.side===yi&&E.forceSinglePass===!1?(E.side=Xn,E.needsUpdate=!0,ua(E,k,G),E.side=gr,E.needsUpdate=!0,ua(E,k,G),E.side=yi):ua(E,k,G)}this.compile=function(E,k,Z=null){Z===null&&(Z=E),U!==null&&U.renderStart(E,k,Z),w=J.get(Z),w.init(k),S.push(w),Z.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),E!==Z&&E.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),It=this.localClippingEnabled,ut=tt.init(this.clippingPlanes,It),ut===!0&&tt.setGlobalState(this.clippingPlanes,k),U!==null&&mt.render(w.state.shadowsArray,Z,k);const G=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const Mt=W.material;if(Mt)if(Array.isArray(Mt))for(let Nt=0;Nt<Mt.length;Nt++){const _t=Mt[Nt];dp(_t,Z,k,W),G.add(_t)}else dp(Mt,Z,k,W),G.add(Mt)}),w=S.pop(),U!==null&&U.renderEnd(),G},this.compileAsync=function(E,k,Z=null){const G=this.compile(E,k,Z);return new Promise(W=>{function Mt(){if(G.forEach(function(Nt){const Rt=Xt.get(Nt).currentProgram;(Rt===void 0||Rt.isReady())&&G.delete(Nt)}),G.size===0){W(E);return}setTimeout(Mt,10)}ge.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let zh=null;function N2(E){zh&&zh(E)}function pp(){br.stop()}function mp(){br.start()}const br=new Zg;br.setAnimationLoop(N2),typeof self<"u"&&br.setContext(self),this.setAnimationLoop=function(E){zh=E,ct.setAnimationLoop(E),E===null?br.stop():br.start()},ct.addEventListener("sessionstart",pp),ct.addEventListener("sessionend",mp),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(E,k);const Z=ct.enabled===!0&&ct.isPresenting===!0,G=C!==null&&(ot===null||Z)&&C.begin(A,ot);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(k),k=ct.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,k,ot),w=J.get(E,S.length),w.init(k),w.state.textureUnits=Yt.getTextureUnits(),S.push(w),St.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?pt.setFromArrayCamera(k):st.setFromProjectionMatrix(St,Hi,k.reversedDepth),It=this.localClippingEnabled,ut=tt.init(this.clippingPlanes,It),b=xt.get(E,x.length),b.init(),x.push(b),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){const Nt=A.xr.getDepthSensingMesh();Nt!==null&&Bh(Nt,k,-1/0,A.sortObjects)}Bh(E,k,0,A.sortObjects),b.finish(),U!==null&&U.updateLights(w.state.lightsArray),A.sortObjects===!0&&b.sort($t,Xe),be=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,be&&D.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),ut===!0&&tt.beginShadows();const W=w.state.shadowsArray;if(mt.render(W,E,k),ut===!0&&tt.endShadows(),(G&&C.hasRenderPass())===!1){const Nt=b.opaque,_t=b.transmissive;if(w.setupLights(),k.isArrayCamera){const Rt=k.cameras;if(_t.length>0)for(let Ft=0,Jt=Rt.length;Ft<Jt;Ft++){const Se=Rt[Ft];_p(Nt,_t,E,Se)}be&&D.render(E);for(let Ft=0,Jt=Rt.length;Ft<Jt;Ft++){const Se=Rt[Ft];gp(b,E,Se,Se.viewport)}}else _t.length>0&&_p(Nt,_t,E,k),be&&D.render(E),gp(b,E,k)}ot!==null&&$===0&&(Yt.updateMultisampleRenderTarget(ot),Yt.updateRenderTargetMipmap(ot)),G&&C.end(A),E.isScene===!0&&E.onAfterRender(A,E,k),dt.resetDefaultState(),Y=-1,nt=null,S.pop(),S.length>0?(w=S[S.length-1],Yt.setTextureUnits(w.state.textureUnits),ut===!0&&tt.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,U!==null&&U.renderEnd()};function Bh(E,k,Z,G){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){const Nt=k.isArrayCamera?pt:st;if(!E.frustumCulled||E.intersectsFrustum(Nt)){G&&zt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(St);const _t=at.update(E),Rt=E.material;Rt.visible&&b.push(E,_t,Rt,Z,zt.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){const Nt=k.isArrayCamera?pt:st;if(!E.frustumCulled||E.intersectsFrustum(Nt)){const _t=at.update(E),Rt=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),zt.copy(E.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),zt.copy(_t.boundingSphere.center)),zt.applyMatrix4(E.matrixWorld).applyMatrix4(St)),Array.isArray(Rt)){const Ft=_t.groups;for(let Jt=0,Se=Ft.length;Jt<Se;Jt++){const Dt=Ft[Jt],we=Rt[Dt.materialIndex];we&&we.visible&&b.push(E,_t,we,Z,zt.z,Dt,k)}}else Rt.visible&&b.push(E,_t,Rt,Z,zt.z,null,k)}}}const Mt=E.children;for(let Nt=0,_t=Mt.length;Nt<_t;Nt++)Bh(Mt[Nt],k,Z,G)}function gp(E,k,Z,G){const{opaque:W,transmissive:Mt,transparent:Nt}=E;w.setupLightsView(Z),ut===!0&&tt.setGlobalState(A.clippingPlanes,Z),G&&vt.viewport(rt.copy(G)),W.length>0&&Nl(W,k,Z),Mt.length>0&&Nl(Mt,k,Z),Nt.length>0&&Nl(Nt,k,Z),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function _p(E,k,Z,G){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[G.id]===void 0){const Dt=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[G.id]=new Vi(1,1,{generateMipmaps:!0,type:Dt?ds:di,minFilter:ls,samples:Math.max(4,Be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}const Mt=w.state.transmissionRenderTarget[G.id],Nt=G.viewport||rt;Mt.setSize(Nt.z*A.transmissionResolutionScale,Nt.w*A.transmissionResolutionScale);const _t=A.getRenderTarget(),Rt=A.getActiveCubeFace(),Ft=A.getActiveMipmapLevel();A.setRenderTarget(Mt),A.getClearColor(K),bt=A.getClearAlpha(),bt<1&&A.setClearColor(16777215,.5),A.clear(),be&&D.render(Z);const Jt=A.toneMapping;A.toneMapping=Fs;const Se=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),w.setupLightsView(G),ut===!0&&tt.setGlobalState(A.clippingPlanes,G),Nl(E,Z,G),Yt.updateMultisampleRenderTarget(Mt),Yt.updateRenderTargetMipmap(Mt),ge.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let we=0,ln=k.length;we<ln;we++){const Ve=k[we],{object:He,geometry:In,material:Ut,group:Hn}=Ve;if(Ut.side===yi&&He.layers.test(G.layers)){const Le=Ut.side;Ut.side=Xn,Ut.needsUpdate=!0,vp(He,Z,G,In,Ut,Hn),Ut.side=Le,Ut.needsUpdate=!0,Dt=!0}}Dt===!0&&(Yt.updateMultisampleRenderTarget(Mt),Yt.updateRenderTargetMipmap(Mt))}A.setRenderTarget(_t,Rt,Ft),A.setClearColor(K,bt),Se!==void 0&&(G.viewport=Se),A.toneMapping=Jt}function Nl(E,k,Z){const G=k.isScene===!0?k.overrideMaterial:null;for(let W=0,Mt=E.length;W<Mt;W++){const Nt=E[W],{object:_t,geometry:Rt,group:Ft}=Nt;let Jt=Nt.material;Jt.allowOverride===!0&&G!==null&&(Jt=G),_t.layers.test(Z.layers)&&vp(_t,k,Z,Rt,Jt,Ft)}}function vp(E,k,Z,G,W,Mt){U!==null&&W.isNodeMaterial&&U.setObject(E,W),E.onBeforeRender(A,k,Z,G,W,Mt),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(A,k,Z,G,E,Mt),W.transparent===!0&&W.side===yi&&W.forceSinglePass===!1?(W.side=Xn,W.needsUpdate=!0,A.renderBufferDirect(Z,k,G,W,E,Mt),W.side=gr,W.needsUpdate=!0,A.renderBufferDirect(Z,k,G,W,E,Mt),W.side=yi):A.renderBufferDirect(Z,k,G,W,E,Mt),E.onAfterRender(A,k,Z,G,W,Mt)}function xp(E){let k=0;for(const Z of E)Z.texture!==null&&k++;return k}function ua(E,k,Z){k.isScene!==!0&&(k=xe);const G=Xt.get(E),W=w.state.lights,Mt=w.state.shadowsArray,Nt=W.state.version,_t=it.getParameters(E,W.state,Mt,k,Z,w.state.lightProbeGridArray),Rt=it.getProgramCacheKey(_t);let Ft=G.programs;G.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,G.fog=k.fog;const Jt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;G.envMap=R.get(E.envMap||G.environment,Jt),G.envMapRotation=G.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Ft===void 0&&(E.addEventListener("dispose",De),Ft=new Map,G.programs=Ft,G.programVariants=new Map);let Se=Ft.get(Rt);if(Se!==void 0){if(G.currentProgram===Se&&G.lightsStateVersion===Nt)return yp(E,_t),Se}else _t.uniforms=it.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,Z,_t),E.onBeforeCompile(_t,A),Se=it.acquireProgram(_t,Rt),Ft.set(Rt,Se),G.uniforms=_t.uniforms;const Dt=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Dt.clippingPlanes=tt.uniform),yp(E,_t),G.needsLights=F2(E),G.lightsStateVersion=Nt,G.needsLights&&(Dt.ambientLightColor.value=W.state.ambient,Dt.lightProbe.value=W.state.probe,Dt.sunLights.value=W.state.sun,Dt.sunLightShadows.value=W.state.sunShadow,Dt.directionalLights.value=W.state.directional,Dt.directionalLightShadows.value=W.state.directionalShadow,Dt.spotLights.value=W.state.spot,Dt.spotLightShadows.value=W.state.spotShadow,Dt.rectAreaLights.value=W.state.rectArea,Dt.ltc_1.value=W.state.rectAreaLTC1,Dt.ltc_2.value=W.state.rectAreaLTC2,Dt.pointLights.value=W.state.point,Dt.pointLightShadows.value=W.state.pointShadow,Dt.hemisphereLights.value=W.state.hemi,Dt.sunShadowMatrix.value=W.state.sunShadowMatrix,Dt.sunShadowCascade.value=W.state.sunShadowCascade,Dt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Dt.spotLightMatrix.value=W.state.spotLightMatrix,Dt.spotLightMap.value=W.state.spotLightMap,Dt.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=xp(w.state.lightProbeGridArray),G.currentProgram=Se,G.uniformsList=null,Se}function D2(E,k,Z,G,W){const Mt=Xt.get(E),Nt=Mt.currentProgram.id+","+G+","+W;let _t=Mt.programVariants.get(Nt);return _t===void 0?(_t=ua(E,k,Z),Mt.programVariants.set(Nt,_t)):(Mt.currentProgram=_t,Mt.uniformsList=null,Mt.outputColorSpace=G,Mt.toneMapping=W),_t}function Mp(E){if(E.uniformsList===null){const k=E.currentProgram.getUniforms();E.uniformsList=Rc.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function yp(E,k){const Z=Xt.get(E);Z.outputColorSpace=k.outputColorSpace,Z.batching=k.batching,Z.batchingColor=k.batchingColor,Z.instancing=k.instancing,Z.instancingColor=k.instancingColor,Z.instancingMorph=k.instancingMorph,Z.skinning=k.skinning,Z.morphTargets=k.morphTargets,Z.morphNormals=k.morphNormals,Z.morphColors=k.morphColors,Z.morphTargetsCount=k.morphTargetsCount,Z.numClippingPlanes=k.numClippingPlanes,Z.numIntersection=k.numClipIntersection,Z.vertexAlphas=k.vertexAlphas,Z.vertexTangents=k.vertexTangents,Z.toneMapping=k.toneMapping}function U2(E,k,Z,G,W){k.isScene!==!0&&(k=xe),Yt.resetTextureUnits();const Mt=k.fog,Nt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?k.environment:null,_t=ot===null?A.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Me.workingColorSpace,Rt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ft=R.get(G.envMap||Nt,Rt),Jt=G.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Se=!!Z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Dt=!!Z.morphAttributes.position,we=!!Z.morphAttributes.normal,ln=!!Z.morphAttributes.color;let Ve=Fs;G.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Ve=A.toneMapping);const He=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,In=He!==void 0?He.length:0,Ut=Xt.get(G),Hn=w.state.lights;if(ut===!0&&(It===!0||E!==nt)){const Ke=E===nt&&G.id===Y;tt.setState(G,E,Ke)}let Le=!1,Sr=!1;G.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==Hn.state.version||W.isBatchedMesh&&Ut.batching===!1||!W.isBatchedMesh&&Ut.batching===!0||W.isBatchedMesh&&Ut.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ut.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ut.instancing===!1||!W.isInstancedMesh&&Ut.instancing===!0||W.isSkinnedMesh&&Ut.skinning===!1||!W.isSkinnedMesh&&Ut.skinning===!0||W.isInstancedMesh&&Ut.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ut.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ut.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ut.instancingMorph===!1&&W.morphTexture!==null||Ut.envMap!==Ft||G.fog===!0&&Ut.fog!==Mt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==tt.numPlanes||Ut.numIntersection!==tt.numIntersection)||Ut.vertexAlphas!==Jt||Ut.vertexTangents!==Se||Ut.morphTargets!==Dt||Ut.morphNormals!==we||Ut.morphColors!==ln||Ut.morphTargetsCount!==In||Ut.numLightProbeGrids!==xp(w.state.lightProbeGridArray)?Le=!0:(Ut.outputColorSpace!==_t||Ut.toneMapping!==Ve)&&(Sr=!0):(Le=!0,Ut.__version=G.version);let Nn=Ut.currentProgram;(Le===!0||Sr===!0)&&(Nn=Sr===!0?D2(G,k,W,_t,Ve):ua(G,k,W),U&&G.isNodeMaterial&&U.onUpdateProgram(G,Nn,Ut));let Dl=!1,Ws=!1,wr=!1;const Ae=Nn.getUniforms(),Rn=Ut.uniforms;if(vt.useProgram(Nn.program)&&(Dl=!0,Ws=!0,wr=!0),G.id!==Y&&(Y=G.id,Ws=!0),Dl||nt!==E){vt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ae.setValue(F,"projectionMatrix",E.projectionMatrix),Ae.setValue(F,"viewMatrix",E.matrixWorldInverse);const bn=Ae.map.cameraPosition;bn!==void 0&&bn.setValue(F,ee.setFromMatrixPosition(E.matrixWorld)),Be.logarithmicDepthBuffer&&Ae.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Ae.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),nt!==E&&(nt=E,Ws=!0,wr=!0)}if(Ut.needsLights&&(Hn.state.sunShadowMap.length>0&&Ae.setValue(F,"sunShadowMap",Hn.state.sunShadowMap,Yt),Hn.state.directionalShadowMap.length>0&&Ae.setValue(F,"directionalShadowMap",Hn.state.directionalShadowMap,Yt),Hn.state.spotShadowMap.length>0&&Ae.setValue(F,"spotShadowMap",Hn.state.spotShadowMap,Yt),Hn.state.pointShadowMap.length>0&&Ae.setValue(F,"pointShadowMap",Hn.state.pointShadowMap,Yt)),W.isSkinnedMesh){Ae.setOptional(F,W,"bindMatrix"),Ae.setOptional(F,W,"bindMatrixInverse");const Ke=W.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Ae.setValue(F,"boneTexture",Ke.boneTexture,Yt))}W.isBatchedMesh&&(Ae.setOptional(F,W,"batchingTexture"),Ae.setValue(F,"batchingTexture",W._matricesTexture,Yt),Ae.setOptional(F,W,"batchingIdTexture"),Ae.setValue(F,"batchingIdTexture",W._indirectTexture,Yt),Ae.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&Ae.setValue(F,"batchingColorTexture",W._colorsTexture,Yt));const Ri=Z.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&et.update(W,Z,Nn),(Ws||Ut.receiveShadow!==W.receiveShadow)&&(Ut.receiveShadow=W.receiveShadow,Ae.setValue(F,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&k.environment!==null&&(Rn.envMapIntensity.value=k.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=AS()),Ws){if(Ae.setValue(F,"toneMappingExposure",A.toneMappingExposure),Ut.needsLights&&k2(Rn,wr),Mt&&G.fog===!0&&ft.refreshFogUniforms(Rn,Mt),ft.refreshMaterialUniforms(Rn,G,wt,Gt,w.state.transmissionRenderTarget[E.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){const Ke=M;let bn=0;for(const _s of w.state.lightProbeGridArray)_s.texture!==null&&(Ke.textures[bn]=_s.texture,Ke.min[bn]=_s.boundingBox.min,Ke.max[bn]=_s.boundingBox.max,Ke.resolution[bn]=_s.resolution,bn++);for(const _s in Ke)Ke[_s].length=bn;Rn.probesSH.value=Ke.textures,Rn.probesMin.value=Ke.min,Rn.probesMax.value=Ke.max,Rn.probesResolution.value=Ke.resolution}Rc.upload(F,Mp(Ut),Rn,Yt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Rc.upload(F,Mp(Ut),Rn,Yt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Ae.setValue(F,"center",W.center),Ae.setValue(F,"modelViewMatrix",W.modelViewMatrix),Ae.setValue(F,"normalMatrix",W.normalMatrix),Ae.setValue(F,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){const Ke=G.uniformsGroups;for(let bn=0,_s=Ke.length;bn<_s;bn++){const Sp=Ke[bn];Ht.update(Sp,Nn),Ht.bind(Sp,Nn)}}return Nn}function k2(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function F2(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(E,k,Z){const G=Xt.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Xt.get(E.texture).__webglTexture=k,Xt.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Z,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){const Z=Xt.get(E);Z.__webglFramebuffer=k,Z.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,Z=0){ot=E,q=k,$=Z;let G=null,W=!1,Mt=!1;if(E){const _t=Xt.get(E);if(_t.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(F.FRAMEBUFFER,_t.__webglFramebuffer),rt.copy(E.viewport),Ct.copy(E.scissor),Ot=E.scissorTest,vt.viewport(rt),vt.scissor(Ct),vt.setScissorTest(Ot),Y=-1;return}else if(_t.__webglFramebuffer===void 0)Yt.setupRenderTarget(E);else if(_t.__hasExternalTextures)Yt.rebindTextures(E,Xt.get(E.texture).__webglTexture,Xt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Jt=E.depthTexture;if(_t.__boundDepthTexture!==Jt){if(Jt!==null&&Xt.has(Jt)&&(E.width!==Jt.image.width||E.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(E)}}const Rt=E.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(Mt=!0);const Ft=Xt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ft[k])?G=Ft[k][Z]:G=Ft[k],W=!0):E.samples>0&&Yt.useMultisampledRTT(E)===!1?G=Xt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ft)?G=Ft[Z]:G=Ft,rt.copy(E.viewport),Ct.copy(E.scissor),Ot=E.scissorTest}else rt.copy(Zt).multiplyScalar(wt).floor(),Ct.copy(ue).multiplyScalar(wt).floor(),Ot=ve;if(Z!==0&&(G=O),vt.bindFramebuffer(F.FRAMEBUFFER,G)&&vt.drawBuffers(E,G),vt.viewport(rt),vt.scissor(Ct),vt.setScissorTest(Ot),W){const _t=Xt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+k,_t.__webglTexture,Z)}else if(Mt){const _t=k;for(let Rt=0;Rt<E.textures.length;Rt++){const Ft=Xt.get(E.textures[Rt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Rt,Ft.__webglTexture,Z,_t)}}else if(E!==null&&Z!==0){const _t=Xt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_t.__webglTexture,Z)}Y=-1};function bp(E){const k=Xt.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=Be.textureFormatReadable(E.format),k.__typeReadable=Be.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,Z,G,W,Mt,Nt,_t=0){if(!(E&&E.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(Rt=Rt[Nt],Array.isArray(Rt)&&(Rt=Rt[0])),Rt){vt.bindFramebuffer(F.FRAMEBUFFER,Rt);try{const Ft=E.textures[_t],Jt=Ft.format,Se=Ft.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_t);const Dt=bp(Ft);if(Dt.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-G&&Z>=0&&Z<=E.height-W&&F.readPixels(k,Z,G,W,ht.convert(Jt),ht.convert(Se),Mt)}finally{const Ft=ot!==null?Xt.get(ot).__webglFramebuffer:null;vt.bindFramebuffer(F.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(E,k,Z,G,W,Mt,Nt,_t=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(Rt=Rt[Nt],Array.isArray(Rt)&&(Rt=Rt[0])),Rt)if(k>=0&&k<=E.width-G&&Z>=0&&Z<=E.height-W){vt.bindFramebuffer(F.FRAMEBUFFER,Rt);const Ft=E.textures[_t],Jt=Ft.format,Se=Ft.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_t);const Dt=bp(Ft);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const we=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,we),F.bufferData(F.PIXEL_PACK_BUFFER,Mt.byteLength,F.STREAM_READ),F.readPixels(k,Z,G,W,ht.convert(Jt),ht.convert(Se),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const ln=ot!==null?Xt.get(ot).__webglFramebuffer:null;vt.bindFramebuffer(F.FRAMEBUFFER,ln);const Ve=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await w_(F,Ve,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,we),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Mt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(we),F.deleteSync(Ve),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,Z=0){const G=Math.pow(2,-Z),W=Math.floor(E.image.width*G),Mt=Math.floor(E.image.height*G),Nt=k!==null?k.x:0,_t=k!==null?k.y:0;Yt.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,Z,0,0,Nt,_t,W,Mt),vt.unbindTexture()},this.copyTextureToTexture=function(E,k,Z=null,G=null,W=0,Mt=0){let Nt,_t,Rt,Ft,Jt,Se,Dt,we,ln;const Ve=E.isCompressedTexture?E.mipmaps[Mt]:E.image;if(Z!==null)Nt=Z.max.x-Z.min.x,_t=Z.max.y-Z.min.y,Rt=Z.isBox3?Z.max.z-Z.min.z:1,Ft=Z.min.x,Jt=Z.min.y,Se=Z.isBox3?Z.min.z:0;else{const Ae=Math.pow(2,-W);Nt=Math.floor(Ve.width*Ae),_t=Math.floor(Ve.height*Ae),E.isDataArrayTexture?Rt=Ve.depth:E.isData3DTexture?Rt=Math.floor(Ve.depth*Ae):Rt=1,Ft=0,Jt=0,Se=0}G!==null?(Dt=G.x,we=G.y,ln=G.z):(Dt=0,we=0,ln=0);const He=ht.convert(k.format),In=ht.convert(k.type);let Ut;k.isData3DTexture?(Yt.setTexture3D(k,0),Ut=F.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Yt.setTexture2DArray(k,0),Ut=F.TEXTURE_2D_ARRAY):(Yt.setTexture2D(k,0),Ut=F.TEXTURE_2D),vt.activeTexture(F.TEXTURE0),vt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,k.flipY),vt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),vt.pixelStorei(F.UNPACK_ALIGNMENT,k.unpackAlignment);const Hn=vt.getParameter(F.UNPACK_ROW_LENGTH),Le=vt.getParameter(F.UNPACK_IMAGE_HEIGHT),Sr=vt.getParameter(F.UNPACK_SKIP_PIXELS),Nn=vt.getParameter(F.UNPACK_SKIP_ROWS),Dl=vt.getParameter(F.UNPACK_SKIP_IMAGES);vt.pixelStorei(F.UNPACK_ROW_LENGTH,Ve.width),vt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ve.height),vt.pixelStorei(F.UNPACK_SKIP_PIXELS,Ft),vt.pixelStorei(F.UNPACK_SKIP_ROWS,Jt),vt.pixelStorei(F.UNPACK_SKIP_IMAGES,Se);const Ws=E.isDataArrayTexture||E.isData3DTexture,wr=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){const Ae=Xt.get(E),Rn=Xt.get(k),Ri=Xt.get(Ae.__renderTarget),Ke=Xt.get(Rn.__renderTarget);vt.bindFramebuffer(F.READ_FRAMEBUFFER,Ri.__webglFramebuffer),vt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let bn=0;bn<Rt;bn++)Ws&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xt.get(E).__webglTexture,W,Se+bn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xt.get(k).__webglTexture,Mt,ln+bn)),F.blitFramebuffer(Ft,Jt,Ft+Nt,Jt+_t,Dt,we,Dt+Nt,we+_t,F.DEPTH_BUFFER_BIT,F.NEAREST);vt.bindFramebuffer(F.READ_FRAMEBUFFER,null),vt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||Xt.has(E)){const Ae=Xt.get(E),Rn=Xt.get(k);vt.bindFramebuffer(F.READ_FRAMEBUFFER,I),vt.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let Ri=0;Ri<Rt;Ri++)Ws?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ae.__webglTexture,W,Se+Ri):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ae.__webglTexture,W),wr?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rn.__webglTexture,Mt,ln+Ri):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Rn.__webglTexture,Mt),W!==0?F.blitFramebuffer(Ft,Jt,Ft+Nt,Jt+_t,Dt,we,Dt+Nt,we+_t,F.COLOR_BUFFER_BIT,F.NEAREST):wr?F.copyTexSubImage3D(Ut,Mt,Dt,we,ln+Ri,Ft,Jt,Nt,_t):F.copyTexSubImage2D(Ut,Mt,Dt,we,Ft,Jt,Nt,_t);vt.bindFramebuffer(F.READ_FRAMEBUFFER,null),vt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else wr?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Ut,Mt,Dt,we,ln,Nt,_t,Rt,He,In,Ve.data):k.isCompressedArrayTexture?F.compressedTexSubImage3D(Ut,Mt,Dt,we,ln,Nt,_t,Rt,He,Ve.data):F.texSubImage3D(Ut,Mt,Dt,we,ln,Nt,_t,Rt,He,In,Ve):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Mt,Dt,we,Nt,_t,He,In,Ve.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Mt,Dt,we,Ve.width,Ve.height,He,Ve.data):F.texSubImage2D(F.TEXTURE_2D,Mt,Dt,we,Nt,_t,He,In,Ve);vt.pixelStorei(F.UNPACK_ROW_LENGTH,Hn),vt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Le),vt.pixelStorei(F.UNPACK_SKIP_PIXELS,Sr),vt.pixelStorei(F.UNPACK_SKIP_ROWS,Nn),vt.pixelStorei(F.UNPACK_SKIP_IMAGES,Dl),Mt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&F.generateMipmap(Ut),vt.unbindTexture()},this.initRenderTarget=function(E){Xt.get(E).__webglFramebuffer===void 0&&Yt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Yt.setTextureCube(E,0):E.isData3DTexture?Yt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Yt.setTexture2DArray(E,0):Yt.setTexture2D(E,0),vt.unbindTexture()},this.resetState=function(){q=0,$=0,ot=null,vt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}}function Zi(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ye;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=$0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);const p=$0(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function $0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new qe(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){const _=h.getComponent(f,p);a.setComponent(f+u,p,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function X0(i,t){if(t===f_)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===yf||t===fg){let e=i.getIndex();if(e===null){const r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=e.count-2,s=[];if(t===yf)for(let r=1;r<=n;r++)s.push(e.getX(0)),s.push(e.getX(r)),s.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(e.getX(r)),s.push(e.getX(r+1)),s.push(e.getX(r+2))):(s.push(e.getX(r+2)),s.push(e.getX(r+1)),s.push(e.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}function CS(i){const t=new Map,e=new Map,n=i.clone();return r1(i,n,function(s,r){t.set(r,s),e.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,o=t.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return e.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function r1(i,t,e){e(i,t);for(let n=0;n<i.children.length;n++)r1(i.children[n],t.children[n],e)}class LS extends oa{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new US(e)}),this.register(function(e){return new kS(e)}),this.register(function(e){return new FS(e)}),this.register(function(e){return new XS(e)}),this.register(function(e){return new qS(e)}),this.register(function(e){return new ZS(e)}),this.register(function(e){return new zS(e)}),this.register(function(e){return new BS(e)}),this.register(function(e){return new HS(e)}),this.register(function(e){return new GS(e)}),this.register(function(e){return new DS(e)}),this.register(function(e){return new VS(e)}),this.register(function(e){return new OS(e)}),this.register(function(e){return new $S(e)}),this.register(function(e){return new WS(e)}),this.register(function(e){return new IS(e)}),this.register(function(e){return new q0(e,pe.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new q0(e,pe.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new YS(e)})}load(t,e,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=Xa.extractUrlBase(t);o=Xa.resolveURL(c,this.path)}else o=Xa.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){s?s(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new $g(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r;const o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===o1){try{o[pe.KHR_BINARY_GLTF]=new KS(t)}catch(u){s&&s(u);return}r=JSON.parse(o[pe.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new cw(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case pe.KHR_MATERIALS_UNLIT:o[u]=new NS;break;case pe.KHR_DRACO_MESH_COMPRESSION:o[u]=new QS(r,this.dracoLoader);break;case pe.KHR_TEXTURE_TRANSFORM:o[u]=new JS;break;case pe.KHR_MESH_QUANTIZATION:o[u]=new jS;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(t,e){const n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}}function PS(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}function tn(i,t,e){const n=i.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}const pe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class IS{constructor(t){this.parser=t,this.name=pe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){const r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let s=e.cache.get(n);if(s)return s;const r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t];let c;const h=new X(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],gi);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new qg(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new vx(h),c.distance=u;break;case"spot":c=new gx(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ts(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),s=Promise.resolve(c),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class NS{constructor(){this.name=pe.KHR_MATERIALS_UNLIT}getMaterialType(){return mn}extendParams(t,e,n){const s=[];t.color=new X(1,1,1),t.opacity=1;const r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],gi),t.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,We))}return Promise.all(s)}}class DS{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const n=tn(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class US{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return tn(this.parser,t,this.name)!==null?Xi:null}extendMaterialParams(t,e){const n=tn(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new lt(r,r)}return Promise.all(s)}}class kS{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return tn(this.parser,t,this.name)!==null?Xi:null}extendMaterialParams(t,e){const n=tn(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class FS{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_DISPERSION}getMaterialType(t){return tn(this.parser,t,this.name)!==null?Xi:null}extendMaterialParams(t,e){const n=tn(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class OS{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return tn(this.parser,t,this.name)!==null?Xi:null}extendMaterialParams(t,e){const n=tn(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class zS{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_SHEEN}getMaterialType(t){return tn(this.parser,t,this.name)!==null?Xi:null}extendMaterialParams(t,e){const n=tn(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];if(e.sheenColor=new X(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],gi)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,We)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class BS{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return tn(this.parser,t,this.name)!==null?Xi:null}extendMaterialParams(t,e){const n=tn(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class HS{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_VOLUME}getMaterialType(t){return tn(this.parser,t,this.name)!==null?Xi:null}extendMaterialParams(t,e){const n=tn(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return e.attenuationColor=new X().setRGB(r[0],r[1],r[2],gi),Promise.all(s)}}class GS{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_IOR}getMaterialType(t){return tn(this.parser,t,this.name)!==null?Xi:null}extendMaterialParams(t,e){const n=tn(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}}class VS{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_SPECULAR}getMaterialType(t){return tn(this.parser,t,this.name)!==null?Xi:null}extendMaterialParams(t,e){const n=tn(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return e.specularColor=new X().setRGB(r[0],r[1],r[2],gi),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,We)),Promise.all(s)}}class WS{constructor(t){this.parser=t,this.name=pe.EXT_MATERIALS_BUMP}getMaterialType(t){return tn(this.parser,t,this.name)!==null?Xi:null}extendMaterialParams(t,e){const n=tn(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(s)}}class $S{constructor(t){this.parser=t,this.name=pe.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return tn(this.parser,t,this.name)!==null?Xi:null}extendMaterialParams(t,e){const n=tn(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class XS{constructor(t){this.parser=t,this.name=pe.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}}class qS{constructor(t){this.parser=t,this.name=pe.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}}class ZS{constructor(t){this.parser=t,this.name=pe.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}}class q0{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}}class YS{constructor(t){this.name=pe.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=e.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==xi.TRIANGLES&&c.mode!==xi.TRIANGLE_STRIP&&c.mode!==xi.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const p of u){const _=new Vt,m=new P,g=new pn,v=new P(1,1,1),y=new Zo(p.geometry,p.material,f);for(let b=0;b<f;b++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,b),l.SCALE&&v.fromBufferAttribute(l.SCALE,b),y.setMatrixAt(b,_.compose(m,g,v));let M=null;for(const b in l)if(b==="_COLOR_0"){const w=l[b];y.instanceColor=new qo(w.array,w.itemSize,w.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(M===null){const x=y.geometry;M=new Ye,M.name=x.name;for(const S in x.attributes)M.setAttribute(S,x.attributes[S]);for(const S in x.morphAttributes)M.morphAttributes[S]=x.morphAttributes[S];x.index!==null&&M.setIndex(x.index),M.morphTargetsRelative=x.morphTargetsRelative;for(const S of x.groups)M.addGroup(S.start,S.count,S.materialIndex);x.boundingBox!==null&&(M.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(M.boundingSphere=x.boundingSphere.clone()),M.drawRange.start=x.drawRange.start,M.drawRange.count=x.drawRange.count,M.userData=Object.assign({},x.userData),y.geometry=M}const w=l[b];M.setAttribute(b,new qo(w.array,w.itemSize,w.normalized))}Ze.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const o1="glTF",ya=12,Z0={JSON:1313821514,BIN:5130562};class KS{constructor(t){this.name=pe.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,ya),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==o1)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-ya,r=new DataView(t,ya);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===Z0.JSON){const c=new Uint8Array(t,ya+o,a);this.content=n.decode(c)}else if(l===Z0.BIN){const c=ya+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class QS{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pe.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=Af[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=Af[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[t.attributes[h]],d=Do[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(const p in d.attributes){const _=d.attributes[p],m=l[p];m!==void 0&&(_.normalized=m)}u(d)},a,c,gi,f)})})}}class JS{constructor(){this.name=pe.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){const n=Math.cos(t.rotation),s=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*s,t.offset.x,-t.repeat.x*s,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}}class jS{constructor(){this.name=pe.KHR_MESH_QUANTIZATION}}class a1 extends ia{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let o=0;o!==s;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-e,u=(n-e)/h,f=u*u,d=f*u,p=t*c,_=p-c,m=-2*d+3*f,g=d-f,v=1-m,y=g-f+u;for(let M=0;M!==a;M++){const b=o[_+M+a],w=o[_+M+l]*h,x=o[p+M+a],S=o[p+M]*h;r[M]=v*b+y*w+m*x+g*S}return r}}const tw=new pn;class ew extends a1{interpolate_(t,e,n,s){const r=super.interpolate_(t,e,n,s);return tw.fromArray(r).normalize().toArray(r),r}}const xi={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Do={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Y0={9728:gn,9729:An,9984:rg,9985:Sc,9986:Na,9987:ls},K0={33071:as,33648:Vc,10497:Kr},yu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Af={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ks={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},nw={CUBICSPLINE:void 0,LINEAR:ul,STEP:hl},bu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function iw(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new wd({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:gr})),i.DefaultMaterial}function Cr(i,t,e){for(const n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function ts(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function sw(i,t,e){let n=!1,s=!1,r=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){const f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){const f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function rw(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ow(i){let t;const e=i.extensions&&i.extensions[pe.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Su(e.attributes):t=i.indices+":"+Su(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+Su(i.targets[n]);return t}function Su(i){let t="";const e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function Rf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function aw(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const lw=new Vt;class cw{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new PS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new aa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Mx(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new $g(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Cr(r,a,s),ts(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){const o=e[s].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let s=0,r=t.length;s<r;s++){const o=t[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const s=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const s=t(e[n]);if(s)return s}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let s=0;s<e.length;s++){const r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){const n=t+":"+e;let s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[pe.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(Xa.resolveURL(e.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){const e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){const o=yu[s.type],a=Do[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new qe(c,o,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=yu[s.type],c=Do[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let _,m;if(d&&d!==u){const g=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count;let y=e.cache.get(v);y||(_=new c(a,g*d,s.count*d/h),y=new nv(_,d/h),e.cache.add(v,y)),m=new ud(y,l,f%d/h,p)}else a===null?_=new c(s.count*l):_=new c(a,f,s.count*l),m=new qe(_,l,p);if(s.sparse!==void 0){const g=yu.SCALAR,v=Do[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,b=new v(o[1],y,s.sparse.count*g),w=new c(o[2],M,s.sparse.count*l);a!==null&&(m=new qe(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,S=b.length;x<S;x++){const C=b[x];if(m.setX(C,w[x*l]),l>=2&&m.setY(C,w[x*l+1]),l>=3&&m.setZ(C,w[x*l+2]),l>=4&&m.setW(C,w[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(t){const e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){const s=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Y0[f.magFilter]||An,h.minFilter=Y0[f.minFilter]||ls,h.wrapS=K0[f.wrapS]||Kr,h.wrapT=K0[f.wrapT]||Kr,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==gn&&h.minFilter!==An,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(f=>f.clone());const o=s.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1,h;if(e.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,p){e.parse(f,d,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;const d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let _=d;e.isImageBitmapLoader===!0&&(_=function(m){const g=new _n(m);g.needsUpdate=!0,d(g)}),e.load(Xa.resolveURL(f,r.path),_,void 0,p)})})}const u=h.then(function(f){return c===!0&&a.revokeObjectURL(l),ts(f,o),f.userData.mimeType=o.mimeType||aw(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[t]=u,u}assignTexture(t,e,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[pe.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[pe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[pe.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Ag,Wi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Eg,Wi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return wd}loadMaterial(t){const e=this,n=this.json,s=this.extensions,r=n.materials[t];let o;const a={},l=r.extensions||{},c=[];if(l[pe.KHR_MATERIALS_UNLIT]){const u=s[pe.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,e))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new X(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],gi),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,We)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=yi);const h=r.alphaMode||bu.OPAQUE;if(h===bu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===bu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==mn&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new lt(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==mn&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==mn){const u=r.emissiveFactor;a.emissive=new X().setRGB(u[0],u[1],u[2],gi)}return r.emissiveTexture!==void 0&&o!==mn&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,We)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),ts(u,r),e.associations.set(u,{materials:t}),r.extensions&&Cr(s,u,r),u})}createUniqueName(t){const e=Ie.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[pe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return Q0(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=ow(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[pe.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Q0(new Ye,c,e),c.mode===xi.TRIANGLE_STRIP?f=f.then(d=>X0(d,fg)):c.mode===xi.TRIANGLE_FAN&&(f=f.then(d=>X0(d,yf))),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,s=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?iw(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){const _=h[d],m=o[d];let g;const v=c[d];if(m.mode===xi.TRIANGLES||m.mode===xi.TRIANGLE_STRIP||m.mode===xi.TRIANGLE_FAN||m.mode===void 0){const y=r.isSkinnedMesh===!0,M=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");y&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=y&&M?new lv(_,v):new Te(_,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===xi.LINES)g=new fv(_,v);else if(m.mode===xi.LINE_STRIP)g=new md(_,v);else if(m.mode===xi.LINE_LOOP)g=new dv(_,v);else if(m.mode===xi.POINTS)g=new pv(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&rw(g,r),g.name=e.createUniqueName(r.name||"mesh_"+t),ts(g,r),m.extensions&&Cr(s,g,m),e.assignFinalMaterial(g),u.push(g)}for(let d=0,p=u.length;d<p;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&Cr(s,u[0],r),u[0];const f=new Kn;r.extensions&&Cr(s,f,r),e.associations.set(f,{meshes:t});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(t){let e;const n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new hi(se.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new Pl(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),ts(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const f=new Vt;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new dd(a,l)})}loadAnimation(t){const e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){const d=s.channels[u],p=s.samplers[d.sampler],_=d.target,m=_.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],p=u[2],_=u[3],m=u[4],g=[];for(let y=0,M=f.length;y<M;y++){const b=f[y],w=d[y],x=p[y],S=_[y],C=m[y];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();const A=n._createAnimationTracks(b,w,x,S,C);if(A)for(let N=0;N<A.length;N++)g.push(A[N])}const v=new Ml(r,void 0,g);return ts(v,s),v})}createNodeMesh(t){const e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(t){const e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,lw)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){const d=h.userData.pivot,p=u[0];h.pivot=new P().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const r=e.nodes[t],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Tg:c.length>1?h=new Kn:c.length===1?h=c[0]:h=new Ze,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ts(h,r),r.extensions&&Cr(n,h,r),r.matrix!==void 0){const u=new Vt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],s=this,r=new Kn;n.name&&(r.name=s.createUniqueName(n.name)),ts(r,n),n.extensions&&Cr(e,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){const f=l[h];f.parent!==null?r.add(CS(f)):r.add(f)}const c=h=>{const u=new Map;for(const[f,d]of s.associations)(f instanceof Wi||f instanceof _n)&&u.set(f,d);return h.traverse(f=>{const d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(t,e,n,s,r){const o=[],a=t.name?t.name:t.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Ks[r.path]===Ks.weights?(c(t),t.isGroup&&t.children.forEach(c)):l.push(a);let h;switch(Ks[r.path]){case Ks.weights:h=vl;break;case Ks.rotation:h=xl;break;case Ks.translation:case Ks.scale:h=th;break;default:n.itemSize===1?h=vl:h=th;break}const u=s.interpolation!==void 0?nw[s.interpolation]:ul,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){const _=new h(l[d]+"."+Ks[r.path],e.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=Rf(e.constructor),s=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const s=this instanceof xl?ew:a1;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function hw(i,t,e){const n=t.attributes,s=new ps;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),a.normalized){const h=Rf(Do[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=t.targets;if(r!==void 0){const a=new P,l=new P;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const f=e.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const _=Rf(Do[f.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new ms;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Q0(i,t,e){const n=t.attributes,s=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(const o in n){const a=Af[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(t.indices!==void 0&&!i.index){const o=e.getDependency("accessor",t.indices).then(function(a){i.setIndex(a)});s.push(o)}return Me.workingColorSpace!==gi&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Me.workingColorSpace}" not supported.`),ts(i,t),hw(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?sw(i,t.targets,e):i})}const l1=""+new URL("luna-Dat4Ef9a.glb",import.meta.url).href,uw=""+new URL("luna-faces-CRXyAaOR.webp",import.meta.url).href,fw=""+new URL("ember-BD12DRq_.glb",import.meta.url).href,dw=""+new URL("ember-faces-BY_urhM0.webp",import.meta.url).href,pw=""+new URL("fern-BTArVjds.glb",import.meta.url).href,mw=""+new URL("fern-faces-C956DVQV.webp",import.meta.url).href,Ur="#241129",J0="#c99a4a",c1="#7f5a1d",hc="#ffe9a8",wu="#f3c25e",Rs=(i,t,e,n,s=0)=>`<path transform="rotate(${s} ${i} ${t})" d="M${i} ${t-4*e}Q${i+e*.9} ${t-e*.9} ${i+4*e} ${t}Q${i+e*.9} ${t+e*.9} ${i} ${t+4*e}Q${i-e*.9} ${t+e*.9} ${i-4*e} ${t}Q${i-e*.9} ${t-e*.9} ${i} ${t-4*e}Z" fill="${n}" stroke="${Ur}" stroke-width=".9"/>`,gw=`<svg viewBox="0 0 64 64" aria-hidden="true">
<defs>
<linearGradient id="luna-moon" x1="10" y1="6" x2="44" y2="56" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="${hc}"/><stop offset=".55" stop-color="${wu}"/><stop offset="1" stop-color="${c1}"/>
</linearGradient>
<radialGradient id="luna-halo" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(26 30) scale(22)">
<stop offset="0" stop-color="#8a63c9" stop-opacity=".32"/><stop offset="1" stop-color="#8a63c9" stop-opacity="0"/>
</radialGradient>
</defs>
<circle cx="24" cy="36" r="22" fill="url(#luna-halo)"/>
<g transform="translate(3 9) scale(1.95)" stroke-linejoin="round">
<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" fill="url(#luna-moon)" stroke="${Ur}" stroke-width="1.1"/>
<path d="M12.1 4.2A7 7 0 0 0 10.2 17.7 9 9 0 0 1 9.4 5 8.9 8.9 0 0 1 12.1 4.2Z" fill="${hc}" opacity=".8"/>
</g>
${Rs(48,12,5,hc,-10)}
${Rs(48,12,2.5,"#fff6da",-10)}
${Rs(14,52,2.6,wu,8)}
${Rs(52,34,1.8,hc,16)}
${Rs(11,14,1.4,wu,0)}
</svg>`,_w="#4a3417",Tu="#211725",j0="#9c2d1f",uc="#ef7a2c",Lr="#ffd872",vw="#ffb14d",xw=`<svg viewBox="0 0 64 64" aria-hidden="true">
<defs>
<radialGradient id="ember-blaze" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32 34) scale(27)">
<stop offset="0" stop-color="${Lr}"/><stop offset=".45" stop-color="${uc}"/><stop offset="1" stop-color="${j0}" stop-opacity="0"/>
</radialGradient>
<linearGradient id="ember-brass" x1="18" y1="20" x2="46" y2="54" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="${J0}"/><stop offset="1" stop-color="${_w}"/>
</linearGradient>
</defs>
<circle cx="32" cy="34" r="25" fill="url(#ember-blaze)"/>
<path d="M13 19C9 25 13 31 11 37C19 33 20 23 13 19Z" fill="${uc}" stroke="${Ur}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M14 23C12 27 14 31 13 35C17 32 18 25 14 23Z" fill="${Lr}"/>
<path d="M51 19C55 25 51 31 53 37C45 33 44 23 51 19Z" fill="${uc}" stroke="${Ur}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M50 23C52 27 50 31 51 35C47 32 46 25 50 23Z" fill="${Lr}"/>
<g stroke="${Ur}" stroke-width="2.4" stroke-linejoin="round">
<path d="M24 24L21 20L24 17H40L43 20L40 24Z" fill="${Tu}"/>
<path d="M22 24H42L45 29L40 31H24L19 29Z" fill="url(#ember-brass)"/>
<path d="M24 31H40L38 48H26Z" fill="${Tu}"/>
<path d="M27 34H37L35.5 45H28.5Z" fill="${vw}" stroke="${j0}" stroke-width="1.4"/>
<path d="M24 48H40L38 54H26Z" fill="url(#ember-brass)"/>
<path d="M28 54H36L34 58H30Z" fill="${Tu}"/>
</g>
<path d="M30 36H34L33 43H31Z" fill="${Lr}"/>
<path d="M32 5C29 10 35 13 32 18C37 15 36 9 32 5Z" fill="${uc}" stroke="${Ur}" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M32 9C31 12 34 13 33 16C35 14 35 11 32 9Z" fill="${Lr}"/>
<circle cx="32" cy="12" r="2" fill="${J0}" stroke="${Ur}" stroke-width="1.3"/>
${Rs(50,14,2,Lr,10)}
${Rs(12,44,1.6,Lr,-6)}
</svg>`,Mw="#fdf6e4",yw="#e7d6ab",bw="#9c7a4a",ba="#1c4d31",Sw="#6fbf7f",ww=`<svg viewBox="0 0 64 64" aria-hidden="true">
<defs>
<linearGradient id="fern-petal" x1="18" y1="18" x2="40" y2="40" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="${yw}"/>
</linearGradient>
<linearGradient id="fern-leaf" x1="18" y1="28" x2="42" y2="58" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="${Sw}"/><stop offset="1" stop-color="${ba}"/>
</linearGradient>
<radialGradient id="fern-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(30 26) scale(22)">
<stop offset="0" stop-color="#ffe9c4" stop-opacity=".4"/><stop offset="1" stop-color="#ffe9c4" stop-opacity="0"/>
</radialGradient>
</defs>
<circle cx="30" cy="30" r="23" fill="url(#fern-glow)"/>
<path d="M28 54C20 59 9 62 6 61C11 58 13 51 12 44C11 36 16 29 23 30C30 31 32 39 27 44C24 47 20 46 20 42"
  fill="none" stroke="url(#fern-leaf)" stroke-width="3.6" stroke-linecap="round"/>
<path d="M18 42C14 45 8 46 4 43C9 44 14 41 17 37Z" fill="url(#fern-leaf)" stroke="${ba}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M13 53C9 57 3 58 0 55C5 56 10 53 12 49Z" fill="url(#fern-leaf)" stroke="${ba}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M30 11L28 6L25 9ZM30 11L32 5L35 9Z" fill="${ba}" stroke="${ba}" stroke-width="1.4" stroke-linejoin="round"/>
<g stroke="${bw}" stroke-width="2.1" stroke-linejoin="round">
<path d="M30 10C25 10 21 15 19 22C17 29 14 33 13 37C12 41 16 43 20 40C22 44 26 47 30 47C34 47 38 44 40 40C44 43 48 41 47 37C46 33 43 29 41 22C39 15 35 10 30 10Z" fill="url(#fern-petal)"/>
<path d="M13 37C18 35 24 34 30 34C36 34 42 35 47 37C44 40 38 43 34 43C33 43 32 41 30 41C28 41 27 43 26 43C22 43 16 40 13 37Z" fill="${Mw}" opacity=".9"/>
<path d="M30 10V47M24 15C20 23 18 31 20 40M36 15C40 23 42 31 40 40" stroke-width="1" opacity=".6"/>
</g>
<path d="M13 37Q30 44 47 37" fill="none" stroke="${c1}" stroke-width=".9" opacity=".55"/>
${Rs(47,13,1.9,"#fff4da",8)}
${Rs(13,16,1.5,"#fff4da",-10)}
</svg>`,Tw={luna:gw,ember:xw,fern:ww},Ew=""+new URL("nightwood-DkpIQiZ4.webp",import.meta.url).href,Aw=""+new URL("moonveil-BgGzUB1B.webp",import.meta.url).href,Rw=""+new URL("heath-DAAL0Uxm.webp",import.meta.url).href,Fa=2,Cf=56,tm=Fa*Cf;function Cw(i,t,e){i.position.set(Math.round(t/Fa)*Fa,0,Math.round(e/Fa)*Fa)}async function Lw(){const i=new aa,[t,e]=await Promise.all([i.loadAsync(Aw),i.loadAsync(Rw)]);t.colorSpace=e.colorSpace=We,e.wrapS=e.wrapT=Kr;const n=new ti({uniforms:{sanctuary:{value:t},wilds:{value:e},daylight:{value:new P(1,1,1)},windowLight:{value:new P}},vertexShader:`
      varying vec2 field, abbey;
      varying vec3 tint, light;
      uniform vec3 windowLight;
      void main(){
        vec2 p = (modelMatrix * vec4(position, 1.)).xz;
        vec2 warp = 3.7 * sin(p.yx * vec2(.072, .064) + 1.3) +
                    1.2 * sin(p.xy * .098 - p.yx * .076);
        vec2 scale = vec2(1., -1.) / 48.;
        field = mat2(.96, .28, -.28, .96) * (p + warp) * scale;
        abbey = p * scale;
        float moon = sin(p.x * .065 + p.y * .073) * cos(p.y * .039);
        float glade = sin(p.x * .079 - p.y * .052);
        tint = vec3(1. + .14 * moon - .09 * glade, 1. + .15 * glade, 1. - .1 * moon + .08 * glade);
        // Light through the chapel tracery stays fixed to the ground, even as it streams.
        float aisle = dot(p, vec2(.51, .27));
        float lattice = smoothstep(-.62, .86, cos(aisle) + .42 * sin(aisle * 2.1));
        float canopy = sin(p.x * .22 - p.y * .131) * cos(p.y * .19);
        light = windowLight * (.15 + .85 * lattice) * (.72 + .27 * canopy);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      uniform sampler2D sanctuary, wilds;
      varying vec2 field, abbey;
      varying vec3 tint, light;
      uniform vec3 daylight;
      void main(){
        vec2 d = abs(abbey);
        float gate = 1. - smoothstep(.075, .148, d.x);
        float path = 1. - smoothstep(.031, .087, abs(abbey.y - sign(abbey.x) * .21));
        float border = length(d) - .08 * gate - .044 * path;
        float margin = smoothstep(.318, .414, border);
        vec3 stone = texture2D(sanctuary, abbey + .5).rgb;
        vec3 heath = texture2D(wilds, field).rgb * tint;
        gl_FragColor = vec4(mix(stone, heath, margin) * daylight + light, 1.);
        #include <colorspace_fragment>
      }`}),s=new Te(new Pn(tm,tm,Cf,Cf),n);return s.rotation.x=-Math.PI/2,s}const Pw=[[9.4,1.2],[11.2,11.4],[6.5,6.7],[-5.4,14.9],[-9.4,-1.8],[-12.5,-11.6],[-5.9,-7.1],[13.1,-12.2]],Iw="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='384'%20height='600'%20viewBox='0%200%20384%20600'%3e%3cdefs%3e%3clinearGradient%20id='sky'%20x2='0'%20y2='1'%3e%3cstop%20stop-color='%23231d48'/%3e%3cstop%20offset='.41'%20stop-color='%23596392'/%3e%3cstop%20offset='.74'%20stop-color='%23826394'/%3e%3cstop%20offset='1'%20stop-color='%23e0a071'/%3e%3c/linearGradient%3e%3clinearGradient%20id='glass'%20x2='0'%20y2='1'%3e%3cstop%20stop-color='%238187d7'/%3e%3cstop%20offset='1'%20stop-color='%233a417e'/%3e%3c/linearGradient%3e%3cradialGradient%20id='light'%3e%3cstop%20stop-color='%23fbd49d'/%3e%3cstop%20offset='.25'%20stop-color='%23d3a3a1'/%3e%3cstop%20offset='.7'%20stop-color='%235e5b93'/%3e%3cstop%20offset='1'%20stop-color='%2323244b'/%3e%3c/radialGradient%3e%3cg%20id='lobe'%20stroke='%23262045'%20stroke-linejoin='round'%3e%3cpath%20d='M0%200Q-59%20-90%200%20-128Q59%20-90%200%200Z'%20fill='url(%23glass)'%20stroke-width='6'/%3e%3cpath%20d='M0%20-46L-19%20-88L0%20-118L19%20-88Z'%20fill='%239699d6'%20stroke-width='4'/%3e%3cpath%20d='M0%20-105L8%20-88L0%20-69L-8%20-88Z'%20fill='%23ffc887'%20stroke-width='2'/%3e%3cpath%20d='M29%20-108L36%20-142L49%20-102L31%20-69Z'%20fill='%238772a9'%20stroke-width='5'/%3e%3c/g%3e%3cg%20id='lightning'%20stroke='%23302046'%20stroke-width='6'%3e%3cpath%20d='M0%2014L36%20102L0%20205L-36%20102Z'%20fill='%23826195'/%3e%3cpath%20d='M0%2050L21%20102L0%20156L-21%20102Z'%20fill='%23b7798e'/%3e%3cpath%20d='M0%2066L6%2096L18%20102L6%20108L0%20136L-6%20108L-18%20102L-6%2096Z'%20fill='%23ffd78b'%20stroke='none'/%3e%3c/g%3e%3cg%20id='half'%20stroke='%2330243f'%20stroke-width='9'%20fill='none'%3e%3cpath%20d='M192%2040Q22%20129%2022%20293V600M192%202Q7%20111%207%20280V600'/%3e%3cpath%20d='M202%2070Q40%20139%2040%20282V600'%20stroke='%23cc9867'%20stroke-width='4'/%3e%3cpath%20d='M104%20218V600M42%20276L115%20377L192%20492M42%20398L115%20481L192%20563M40%20504L104%20579L165%20520L104%20458L42%20534'/%3e%3cpath%20d='M49%20207L80%20130L115%20203L78%20267Z'%20fill='%239d769e'/%3e%3cpath%20d='M81%20167L94%20202L81%20230L67%20201Z'%20fill='%23f8b667'%20stroke-width='4'/%3e%3cuse%20href='%23lightning'%20transform='translate(70%20365)%20scale(.82)'/%3e%3cuse%20href='%23lightning'%20transform='translate(149%20399)%20scale(.92)'/%3e%3c/g%3e%3c/defs%3e%3crect%20width='384'%20height='600'%20fill='url(%23sky)'/%3e%3cuse%20href='%23half'/%3e%3cuse%20href='%23half'%20transform='translate(384)%20scale(-1%201)'/%3e%3cpath%20d='M192%2015L238%2093L192%20151L146%2093Z'%20fill='%236866a6'%20stroke='%23211b3d'%20stroke-width='8'/%3e%3cpath%20d='M192%2036L201%2076L221%2088L201%2098L192%20137L183%2098L163%2088L183%2076Z'%20fill='%23ffdeae'/%3e%3cg%20transform='translate(192%20261)'%3e%3ccircle%20r='145'%20fill='%23191634'%20stroke='%23e0a160'%20stroke-width='6'/%3e%3ccircle%20r='137'%20fill='url(%23light)'%20stroke='%234d3a69'%20stroke-width='6'/%3e%3cuse%20href='%23lobe'/%3e%3cuse%20href='%23lobe'%20transform='rotate(30)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(60)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(90)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(120)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(150)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(180)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(210)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(240)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(270)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(300)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(330)'/%3e%3ccircle%20r='63'%20fill='%23332052'%20stroke='%2316142c'%20stroke-width='9'/%3e%3ccircle%20r='57'%20fill='none'%20stroke='%23ce9d71'%20stroke-width='4'/%3e%3cpath%20d='M0%20-47A47%2047%200%201%200%2044%2018C-10%2046%20-48%20-18%200%20-47Z'%20fill='%23ffcc7b'/%3e%3cpath%20d='M21%20-40L27%20-20L45%20-13L27%20-8L21%2014L16%20-8L-2%20-13L16%20-20Z'%20fill='%23ffefad'/%3e%3c/g%3e%3cpath%20d='M192%20403V600M0%20583H384'%20stroke='%23302046'%20stroke-width='10'/%3e%3c/svg%3e",Uo=18,{PI:rn,sin:Ds,cos:Us,floor:Ei}=Math;let Ee=Math.random;const ci=rn*2;function h1(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function u1(i,t,e){let n=Math.imul(i,668265261)^Math.imul(t,374761393)^Math.imul(e,2654435769);return n=Math.imul(n^n>>>15,1|n),n^=n+Math.imul(n^n>>>7,61|n),(n^n>>>14)>>>0}const qr=["#8f82a8","#a397bb","#716789","#5d5471"],f1=["#4a2f55","#3a2444","#5c3c66"],Nw=["#f3c77a","#e8b25f","#f6d89a"],em=["#d8d2c0","#c2bba6","#e4ddc8"],Dw=["#e9d9b0","#d8c79a","#f0e3c0"],ur="#554d6f",ki="#342c50",nh="#29203c",ko="#a36542";function qn(i){return i[Ei(Ee()*i.length)]}function ke(i,t){return i+(Ee()*2-1)*t}function $e(i,t){const e=i.attributes.position.count,n=new Float32Array(e*3);for(let s=0;s<e;s++)t.toArray(n,s*3);return i.setAttribute("color",new qe(n,3)),i}function ye(i,t,e,n,s=0,r=0,o=0,a=1){const l=new Vt().makeScale(a,a,a).premultiply(new Vt().makeRotationZ(o)).premultiply(new Vt().makeRotationX(r)).premultiply(new Vt().makeRotationY(s)).premultiply(new Vt().makeTranslation(t,e,n));return i.applyMatrix4(l),i.computeVertexNormals(),i}function on(i){for(const e of i)if(!e.index){const n=new Uint16Array(e.attributes.position.count);for(let s=0;s<n.length;s++)n[s]=s;e.setIndex(new qe(n,1))}const t=Zi(i,!1);for(const e of i)e.dispose();return t}function Uw(i,t,e){const s=new P,r=new Map;for(const o of t){o.computeBoundingBox(),o.boundingBox.getCenter(s);const a=`${Math.round(s.x/16)},${Math.round(s.z/16)}`,l=r.get(a);l?l.push(o):r.set(a,[o])}for(const o of r.values())i.add(new Te(o.length===1?o[0]:on(o),e))}function Or(i,t,e,n){return{halo:ye(new Pn(n,n),i,t,e,0,-rn/4),core:ye(new Pn(n*.1,n*.18),i,t+n*.018,e,0,-rn/4)}}function Cd(i){const t=document.createElement("canvas");return t.width=t.height=i,[t,t.getContext("2d")]}function kw(){const[t,e]=Cd(256),n=e.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);n.addColorStop(0,"#ffcb77bd"),n.addColorStop(.35,"#ed784144"),n.addColorStop(1,"#f3c77a00"),e.fillStyle=n,e.fillRect(0,0,256,256);const s=new gd(t);return s.colorSpace=We,s}function Fw(){const[i,t]=Cd(128),e=t.createLinearGradient(0,0,0,128);e.addColorStop(0,"#ff9236"),e.addColorStop(.67,"#ffe89a"),e.addColorStop(1,"#ff954a"),t.fillStyle=e,t.beginPath(),t.moveTo(78,0),t.bezierCurveTo(70,35,-49,96,59,126),t.bezierCurveTo(141,117,93,49,78,0),t.fill();const n=new gd(i);return n.colorSpace=We,n}function Ge(i,t,e,n,s,r,o){const a=new Jn(i,t,e);return a.translate(s,r,o),$e(a,new X(n))}function d1(i,t){const e=i/2,n=new Yo;n.moveTo(-e,0),n.lineTo(-e,t*.66),n.quadraticCurveTo(-e*.56,t*.68,-e*.56,t*.86),n.lineTo(0,t),n.lineTo(e*.56,t*.86),n.quadraticCurveTo(e*.56,t*.68,e,t*.66),n.lineTo(e,0),n.closePath();const s=new Qo(n,{depth:i*.36,curveSegments:3,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1});s.translate(0,0,-i*.18);const r=i*.18+.035;return on([$e(s,new X(qn(qr))),Ge(i+.1,t*.15,i*.57,ur,0,t*.08,0),Ge(.064,.43*t,.016,ki,0,.55*t,r),Ge(.46*i,.062,.016,ki,0,.61*t,r)])}function p1(i){const t=new Jn(.12,i,.1);t.translate(0,i/2,0);const e=new Jn(i*.52,.11,.1);e.translate(0,i*.72,0);const n=new Jn(.3,.1,.3);return n.translate(0,.05,0),on([t,e,n])}function Lf(i){const n=new jn(.07,.13,i*.82,4,1);n.rotateY(rn/4),n.translate(0,i*.41,0);const s=new Gs(.14/2*1.05,i*.18,4);s.rotateY(rn/4),s.translate(0,i*.82+i*.09,0);const r=new Jn(.26*1.3,.1,.26*1.3);return r.translate(0,.05,0),on([n,s,r])}function Ow(){const i=new jn(.12,.16,.3,8);i.translate(0,.15,0);const t=new Ll(.17,10,8);t.scale(1,1.25,1),t.translate(0,.47,0);const e=new jn(.07,.1,.12,8);e.translate(0,.7,0);const n=new Gs(.1,.12,8);return n.translate(0,.82,0),on([i,t,e,n])}function m1(i){const t=new Jn(i,.12,i*.55);t.translate(0,.06,0);const e=new Jn(i*.92,.1,i*.5);return e.rotateY(ke(0,.3)),e.translate(i*.18,.02,i*.08),on([$e(t,new X(qn(qr))),$e(e,new X(qn(f1)))])}function g1(){const i=new Md(.11,1);i.scale(1,.85,1.1),i.translate(0,.1,0);const t=[$e(i,new X(qn(em)))];for(const e of[.55,-.55]){const n=new _d(.02,.22,2,4);n.rotateX(rn/2),n.rotateZ(e),n.translate(0,.03,0),t.push($e(n,new X(qn(em))))}return on(t)}function Oa(){const i=3+Ei(Ee()*3),t=[];for(let e=0;e<i;e++){const n=ke(.16,.06),s=ke(.035,.012),r=ci*e/i+Ee(),o=ke(.07,.05),a=Us(r)*o,l=Ds(r)*o,c=new jn(s*.85,s,n,6);c.translate(a,n/2,l),t.push($e(c,new X(qn(Dw))));const h=new Gs(s*.5,n*.22,5);h.translate(a,n+n*.1,l),t.push($e(h,new X(qn(Nw))))}return on(t)}function Pf(){const i=new Gs(.37,.34,4,1,!1,rn/4);i.translate(0,1.66,0);const t=new yr(.095);t.scale(1,1.9,1).translate(0,1.89,0);const e=[Ge(.63,.18,.63,ki,0,.09,0),Ge(.45,.86,.45,ur,0,.5,0),Ge(.58,.14,.58,"#786a85",0,.96,0),Ge(.45,.09,.45,nh,0,1.07,0),Ge(.34,.39,.34,"#edaa52",0,1.3,0),Ge(.47,.08,.47,ko,0,1.49,0),$e(i,new X(ki)),$e(t,new X("#db9853"))];for(const n of[-.17,.17])for(const s of[-.17,.17])e.push(Ge(.045,.4,.045,nh,n,1.3,s));return on(e)}function zw(){const i=[Ge(4,.075,.09,ur,0,.76,0),Ge(4,.12,.12,ki,0,.25,0)];for(let t=-4;t<=4;t++){const e=.97+.21*(t/4)**2,n=new yr(.085);n.scale(1,1.84,1).translate(t*.389,e,0),i.push(Ge(.049,e,.05,nh,t*.389,e*.5,0),$e(n,new X(t%2?ur:ko)))}return on(i)}function Bw(i,t){const e=-Uo-3.8,n=new Yo;n.moveTo(-2.3,0),n.lineTo(-2.3,3.18),n.quadraticCurveTo(-2.2,4.4,0,5.77),n.quadraticCurveTo(2.2,4.4,2.3,3.18),n.lineTo(2.3,0),n.lineTo(1.53,0),n.lineTo(1.53,2.7),n.quadraticCurveTo(1.53,4.17,0,5.02),n.quadraticCurveTo(-1.53,4.17,-1.53,2.7),n.lineTo(-1.53,0),n.closePath();const s=new Qo(n,{curveSegments:6,depth:.7,bevelSize:.07,bevelThickness:.08,bevelSegments:1});t.push(ye($e(s,new X(ur)),0,0,e));const r=new bd(n,6);t.push(ye($e(r,new X("#837292")),0,0,e+.79));const o=new Te(new Pn(3.16,5.02),new mn({color:2760772}));o.position.set(0,2.55,e+.25),i.add(o),new aa().load(Iw,l=>{l.colorSpace=We,o.material.color.set(12759246),o.material.map=l,o.material.needsUpdate=!0},void 0,l=>console.warn("Moonveil glass unavailable",l));for(let l=0;l<3;l++){const c=3.2-l*.32,h=2.76-l*.6,u=new Yo;u.moveTo(-c,0),u.lineTo(-c,-h+.68),u.lineTo(-c+.84,-h),u.lineTo(c-.84,-h),u.lineTo(c,-h+.68),u.lineTo(c,0),u.closePath();const f=new Qo(u,{depth:.12,bevelSize:.035,bevelThickness:.03,bevelSegments:1});t.push(ye($e(f,new X("#766987")),0,.03+l*.17,e,0,-rn/2));for(const d of[-1,1])t.push(Ge(.045,.01,.58,ki,d*.89,.185+.17*l,e+h-.29))}for(const l of[-1,1]){const c=l*2.07,h=new jn(.18,.48,3.35,4,1,!1,rn/4),u=new Gs(.22,.61,4,1,!1,rn/4);t.push(Ge(.85,.48,.85,ki,c,.37,e+.7),Ge(.71,2.73,.7,ur,c,1.86,e+.7),Ge(.91,.23,.93,ki,c,3.19,e+.7),Ge(.83,.08,.84,ko,c,3.33,e+.7),ye($e(h,new X("#776086")),c+l*.97,1.96,e+.74),ye($e(u,new X("#d59953")),c+l*.97,3.91,e+.74),Ge(.94,.36,.96,ki,c+l*.97,.21,e+.74),Ge(1.06,.12,1.12,ur,c+l*.97,.44,e+.74),Ge(.77,.065,.78,ko,c+l*.97,.54,e+.74),Ge(.42,.065,.46,ko,c+l*.97,2.11,e+.74));for(const f of[-.24,.24]){const d=new jn(.12,.15,2.55,7);t.push(ye($e(d,new X("#a494ac")),c+f,1.86,e+1.11))}for(let f=0;f<6;f++){const d=Ge(.67,.11,.92,ki,0,0,0),p=(f+.5)/6;t.push(ye(d,l*(2.3*(1-p*p)-.2*p*(1-p)),3.18+2.44*p+.15*p*p,e+.36,0,0,-l*Math.atan2(2.44+.3*p,4.2*p+.2)))}}const a=new yr(.28);a.scale(1,2,1),t.push(ye($e(a,new X("#ffd68e")),0,5.43,e+.8))}function Hw(){const[i,t]=Cd(128),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"#100c22ee"),e.addColorStop(.48,"#120b22bf"),e.addColorStop(1,"#100d2600"),t.fillStyle=e,t.fillRect(0,0,128,128);const n=new gd(i);return n.colorSpace=We,n}function Gw(){const i=ke(1.5,.2),t=ke(1.3,.15),e=ke(1.7,.2),n=Ge(i,e,t,qn(qr),0,e/2,0),s=new Gs(Math.max(i,t)*.78,.65,4,1,!1,rn/4);s.scale(1,1,t/i),s.translate(0,e+.32,0);const r=new yr(.12);return r.scale(1,1.6,1).translate(0,e+.72,0),on([n,$e(s,new X(qn(f1))),Ge(i*.42,.55,.05,nh,0,e*.42,t/2+.03),Ge(i*.9,.12,t*.3,ur,0,.06,t/2+.2),$e(r,new X(ko))])}function Vw(){const i=[];for(let t=0;t<8;t++){const e=new Pn(1,1),n=e.attributes.uv;for(let s=0;s<n.count;s++){const r=n.getX(s);n.setXY(s,(t%4+r)/4,(1-Ei(t/4)+n.getY(s))/2)}i.push(e)}return i}function Ww(i,t,e,n,s,r,o){const a=i.clone(),l=new Vt().makeScale(o?-s:s,r,1).premultiply(new Vt().makeRotationX(-rn/4)).premultiply(new Vt().makeTranslation(t,e,n));return a.applyMatrix4(l),a.computeVertexNormals(),a}function $w(i,t,e,n,s){const r=2+Ei(Ee()*3);let o=-1;for(let a=0;a<r;a++){const l=Ee()*ci,c=ke(2.2,1.7),h=t+Us(l)*c,u=e+Ds(l)*c,f=ke(5,1.6),d=f*ke(1,.19),p=Ei(Ee()*8),_=p===o?(p+1)%8:p;o=_;const m=Ee()<.5,g=f*(488/512-.5)*Math.SQRT1_2,v=Ww(i.templates.treeSpecies[_],h,g,u-g,d,f,m),y=qn([13809362,9601980,6840975]);n.push({z:u,plane:$e(v,new X(y))}),s.push(ye(i.templates.treeRoot.clone(),h+.08*f,.006,u-.09*f,.21,-rn/2,0,f))}}function Xw(){return{gravestones:Array.from({length:6},()=>d1(ke(.68,.12),ke(.85,.14))),crosses:Array.from({length:5},()=>$e(p1(ke(1.05,.22)),new X(qn(qr)))),slabs:Array.from({length:5},()=>m1(ke(.6,.12))),bones:Array.from({length:4},()=>g1()),obelisks:Array.from({length:4},()=>$e(Lf(ke(1.2,.22)),new X(qn(qr)))),tallObelisks:Array.from({length:4},()=>$e(Lf(ke(1.7,.3)),new X(qn(qr)))),mausoleums:Array.from({length:4},()=>Gw()),candles:Array.from({length:4},()=>Oa()),lamp:Pf(),iron:zw(),treeSpecies:Vw(),treeRoot:new Pn(1,.56)}}let _1=null;function nm(i){return{size:i,cache:new Map,pending:[]}}const zr=16,nr=28,im=40,sm=55,qw=22,Zw=2,Yw=1,Kw=Uo+6,Qw=Uo+9,Jw=4.2,jw=-28,tT=-16;function eT(i,t){return Math.hypot(i,t)<Kw?!0:Math.abs(i)<Jw&&t>jw&&t<tT}function nT(i,t){return Math.hypot(i,t)<Qw}function iT(i){i.traverse(t=>{t instanceof Te&&t.geometry.dispose()})}function rm(i,t,e,n,s,r){const o=Math.floor((t-n)/i.size),a=Math.floor((t+n)/i.size),l=Math.floor((e-s)/i.size),c=Math.floor((e+s)/i.size);i.pending.length=0;for(let u=o;u<=a;u++)for(let f=l;f<=c;f++){const d=`${u},${f}`;if(i.cache.has(d))continue;const p=(u+.5)*i.size-t,_=(f+.5)*i.size-e;i.pending.push({key:d,cx:u,cz:f,distance:p*p+_*_})}i.pending.sort((u,f)=>f.distance-u.distance);const h=qw+i.size/2;for(const[u,f]of i.cache)Math.abs(f.x-t)<=n+h&&Math.abs(f.z-e)<=s+h||(r.remove(f.group),iT(f.group),i.cache.delete(u))}function om(i,t,e,n){for(let s=0;s<e&&t.pending.length;s++){const{key:r,cx:o,cz:a}=t.pending.pop(),l=n(i,o,a);t.cache.set(r,{x:(o+.5)*t.size,z:(a+.5)*t.size,group:l}),i.group.add(l)}}function Di(i){return i[Ei(Ee()*i.length)]}function v1(i,t,e,n){return ye(i.templates.treeRoot.clone(),t+n*.074,.009,e-n*.048,.26,-rn/2,0,n)}function x1(i,t,e){if(!e.length)return;const n=new Te(on(e),i.rootMaterial);n.renderOrder=-3,t.add(n)}function sT(i,t,e){const n=Ee;Ee=h1(u1(t,e,1));const s=new Kn;try{const r=i.templates,o=t*zr,a=e*zr,l=[],c=[],h=[],u=[],f=1+Ei(Ee()*3);for(let d=0;d<f;d++){const p=o+Ee()*zr,_=a+Ee()*zr;if(eT(p,_))continue;u.push(v1(i,p,_,1.75));const m=Ee()*ci,g=ke(0,.15),v=Ee();if(v<.34?l.push(ye(Di(r.gravestones).clone(),p,0,_,m,0,g)):v<.5?l.push(ye(Di(r.crosses).clone(),p,0,_,m,0,g)):v<.68?l.push(ye(Di(r.slabs).clone(),p,.02,_,m)):v<.84?l.push(ye(Di(r.bones).clone(),p,.02,_,m)):l.push(ye(Di(r.obelisks).clone(),p,0,_,m,0,g)),Ee()<.1){l.push(ye(Di(r.candles).clone(),p+ke(0,.4),.03,_+ke(0,.4)));const y=Or(p,.26,_,.9);c.push(y.halo),h.push(y.core)}}x1(i,s,u),l.length&&s.add(new Te(on(l),i.stoneMaterial)),c.length&&s.add(new Te(on(c),i.glowMaterial)),h.length&&s.add(new Te(on(h),i.coreMaterial))}finally{Ee=n}return s}function rT(i,t,e){const n=Ee;Ee=h1(u1(t,e,2));const s=new Kn;try{if(Ee()>.67)return s;const r=i.templates,o=nr*.2,a=t*nr+o+Ee()*(nr-o*2),l=e*nr+o+Ee()*(nr-o*2);if(nT(a,l))return s;const c=[],h=[],u=[],f=[],d=[],p=Ei(Ee()*8);switch(p<5&&d.push(v1(i,a,l,p===0?2.35:4.3)),p){case 0:{c.push(ye(r.lamp.clone(),a,0,l,Ee()*ci)),c.push(ye(Di(r.candles).clone(),a+ke(0,.55),.03,l+ke(0,.55)));const _=Or(a,1.35,l+.18,2.86);h.push(_.halo),u.push(_.core);break}case 1:c.push(ye(Di(r.mausoleums).clone(),a,0,l,Ee()*ci));break;case 2:for(let _=0;_<3;_++){const m=_/3*ci+Ee(),g=ke(1.1,.3);c.push(ye(Di(r.tallObelisks).clone(),a+Us(m)*g,0,l+Ds(m)*g,Ee()*ci))}break;case 3:{for(let m=0;m<4;m++){const g=m/4*ci;c.push(ye(Di(r.bones).clone(),a+Us(g)*.6,0,l+Ds(g)*.6,Ee()*ci))}c.push(ye(Di(r.candles).clone(),a,.03,l));const _=Or(a,.2,l,1.1);h.push(_.halo),u.push(_.core);break}case 4:{const _=Ee()*ci,m=1.556,g=a+m*Us(_),v=l+m*Ds(_);c.push(ye(r.iron.clone(),a,0,l,_)),c.push(ye(r.iron.clone(),g+m*Us(_+rn/2),0,v+m*Ds(_+rn/2),_+rn/2)),c.push(Ge(.55,.3,.55,ki,a,.15,l));break}default:$w(i,a,l,f,d);break}if(c.length&&s.add(new Te(on(c),i.stoneMaterial)),h.length&&s.add(new Te(on(h),i.glowMaterial)),u.length&&s.add(new Te(on(u),i.coreMaterial)),f.length){const _=new Te(on(f.sort((m,g)=>m.z-g.z).map(m=>m.plane)),i.treeMaterial);_.renderOrder=-2,s.add(_)}x1(i,s,d)}finally{Ee=n}return s}const am=[{ground:new P(1,1,1),beams:new P,stone:new X(1,1,1)},{ground:new P(1.67,.81,.68),beams:new P(.027,.005,.001),stone:new X(1.38,.76,.65)},{ground:new P(.53,1.34,1.14),beams:new P(.001,.024,.027),stone:new X(.56,1.17,1.42)},{ground:new P(1.13,.57,.92),beams:new P(.02,.002,.037),stone:new X(1.1,.61,1.19)},{ground:new P(2.19,1.36,.91),beams:new P(.153,.064,.019),stone:new X(1.82,1.32,.97)}],M1=new X(12498386);function oT(i,t){if(i.light===t)return;i.light=t;const e=am[Ei(t)],n=am[Math.ceil(t)],s=t-Ei(t),r=i.backdrop.material.uniforms;r.daylight.value.lerpVectors(e.ground,n.ground,s),r.windowLight.value.lerpVectors(e.beams,n.beams,s);const o=i.chapelStone.color.copy(e.stone).lerp(n.stone,s);i.stoneMaterial.color.copy(o).multiply(M1),i.treeMaterial.color.copy(o)}let If=1/0,Nf=1/0;function aT(i,t,e){const n=_1;if(!n)return;oT(n,e),Cw(n.backdrop,i,t);const s=Ei(i/(zr/2)),r=Ei(t/(zr/2));(s!==If||r!==Nf)&&(If=s,Nf=r,rm(n.terrain,i,t,im,sm,n.group),rm(n.landmarks,i,t,im+nr,sm+nr,n.group)),om(n,n.terrain,Zw,sT),om(n,n.landmarks,Yw,rT)}async function lT(){const i=new Kn,t=await Lw();i.add(t);const e=[],n=[],s=[];for(const[u,[f,d]]of Pw.entries())for(let p=-1;p<=1;p++){const _=f+p*1.23,m=d+p*.24;if(p===0){const g=u%3,v=g===0?p1(ke(1.15,.12)):g===1?Lf(ke(1.3,.15)):Ow();e.push(ye($e(v,new X(qn(qr))),_,0,m,-.3,0,ke(0,.17)));const y=Or(_+.5,.28,m+.4,1.7);n.push(y.halo),s.push(y.core),e.push(ye(Oa(),_+.5,.045,m+.4))}else Ee()<.3?e.push(ye(m1(ke(.62,.1)),_,.14,m,ke(-.3,.45))):e.push(ye(d1(.72,.9),_,0,m,-.3,0,ke(0,.17)));e.push(ye($e(new Jn(.92,.14,.62),new X(qn([5392491,4602462]))),_,.07,m,-.3)),p!==0&&Ee()<.2&&e.push(ye(g1(),_,.02,m+ke(0,.3),Ee()*ci))}for(const u of[-1,1]){for(const p of[-1,1]){const _=u*(Uo-.2),m=-u*10+p*2.16;e.push(ye(Pf(),_,0,m));const g=Or(_,1.35,m+.18,2.7);n.push(g.halo),s.push(g.core)}const f=2.86*u;e.push(ye(Pf(),f,0,Uo));const d=Or(f,1.35,Uo+.18,2.7);n.push(d.halo),s.push(d.core)}Bw(i,e);const r=kw(),o=Fw();for(let u=0;u<5;u++){const f=-rn/2+u*ci/5,d=Us(f)*2.34,p=Ds(f)*2.34;e.push(ye(Oa(),d,0,p));const _=Or(d,.05,p,.9);n.push(_.halo),s.push(_.core)}for(let u=0;u<6;u+=2){const f=-rn/2+u*ci/6-rn/5,d=-10+Us(f)*1.08,p=9+Ds(f)*1.08;e.push(ye(Oa(),d,0,p))}for(let u=0;u<4;u++){const f=u*rn/2;e.push(ye(Oa(),10+Us(f)*1.16,0,-9+Ds(f)*1.16))}const a=new jc({vertexColors:!0});Uw(i,e,a);const l=new Te(on(n),new mn({map:r,transparent:!0,opacity:.66,depthWrite:!1,blending:Ps}));i.add(l);const c=new Te(on(s),new mn({map:o,transparent:!0,depthWrite:!1,blending:Ps}));i.add(c);const h={group:i,backdrop:t,light:0,chapelStone:a,stoneMaterial:new jc({vertexColors:!0,color:M1}),glowMaterial:new mn({map:r,transparent:!0,opacity:.66,depthWrite:!1,blending:Ps}),coreMaterial:new mn({map:o,transparent:!0,depthWrite:!1,blending:Ps}),treeMaterial:new mn({vertexColors:!0,transparent:!0,depthWrite:!1,visible:!1}),rootMaterial:new mn({map:Hw(),transparent:!0,depthWrite:!1}),templates:Xw(),terrain:nm(zr),landmarks:nm(nr)};return _1=h,If=Nf=1/0,new aa().load(Ew,u=>{u.colorSpace=We,h.treeMaterial.map=u,h.treeMaterial.needsUpdate=!0,h.treeMaterial.visible=!0},void 0,u=>console.warn("Moonveil treeline unavailable",u)),i}const cs=56,Ld=8,Br=1.5,qa=new P,tr=new Uint8Array(cs*cs*Ld*4),jo=new Mg(tr,cs,cs,Ld);jo.minFilter=jo.magFilter=An;jo.needsUpdate=!0;let ih=!1;const y1={spellRadiance:{value:jo},spellOrigin:{value:qa}},b1=`
  uniform highp sampler3D spellRadiance;
  uniform vec3 spellOrigin;
  vec3 reflectedSpell(vec3 viewPoint) {
    vec3 world = cameraPosition + viewPoint * mat3(viewMatrix);
    vec3 cell = world.xzy * ${Br} - spellOrigin;
    return texture(spellRadiance, (cell + .5) / vec3(textureSize(spellRadiance,0))).rgb;
  }`;function cT(i,t){qa.set(Math.floor(i*Br)-cs/2,Math.floor(t*Br)-cs/2,-1),ih&&(tr.fill(0),ih=!1,jo.needsUpdate=!0)}function hT(i,t,e,n,s,r){const o=Math.min(1,n*2-.85)*r;if(o<.015||r<=0)return;const a=i*Br-qa.x,l=e*Br-qa.y,c=t*Br-qa.z,h=Math.min(3.3,.78+n*1.18)*Br,u=1/(h*h),f=(s>>16)**2/255,d=(s>>8&255)**2/255,p=(s&255)**2/255,_=Math.max(1,Math.ceil(a-h)),m=Math.min(cs-2,Math.floor(a+h)),g=Math.max(1,Math.ceil(l-h)),v=Math.min(cs-2,Math.floor(l+h)),y=Math.max(0,Math.ceil(c-h)),M=Math.min(Ld-1,Math.floor(c+h));ih||(jo.needsUpdate=!0,ih=!0);for(let b=y;b<=M;b++){const w=(b-c)**2;for(let x=g;x<=v;x++){const S=w+(x-l)**2;let C=4*(_+cs*(x+b*cs));for(let A=_;A<=m;A++,C+=4){const N=1-(S+(A-a)**2)*u;if(N<=0)continue;const U=N*N*o;tr[C]=Math.min(255,tr[C]+f*U),tr[C+1]=Math.min(255,tr[C+1]+d*U),tr[C+2]=Math.min(255,tr[C+2]+p*U)}}}}const sh=5.2,fc=sh/2,rh=512,S1=new Jr(rh,rh),w1=new Vi(rh,rh,{colorSpace:We,depthTexture:S1}),Hr=new Pl(-fc,fc,fc,-fc,.1,120),T1=44,E1=new P(T1-Hr.near,Hr.far-Hr.near,0),A1=new ti({uniforms:{...y1,figure:{value:w1.texture},relief:{value:S1},depthRange:{value:E1},pixel:{value:0},moon:{value:new X("#ffdb9b")}},vertexShader:`varying vec2 vUv;
    varying vec3 surface;
    void main() {
      vUv = uv;
      vec4 center = modelViewMatrix * vec4(0., 0., 0., 1.);
      surface = center.xyz + vec3(position.xy, 0.);
      gl_Position = projectionMatrix * vec4(surface, 1.);
    }`,fragmentShader:`varying vec2 vUv;
    varying vec3 surface;
    ${b1}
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
    }`,transparent:!0,depthFunc:Gc}),us=new Te(new Pn(sh,sh),A1);us.renderOrder=10;us.frustumCulled=!1;function uT(i,t,e,n,s){us.position.copy(n.position),us.position.y+=1.35,Hr.quaternion.copy(e.quaternion),Hr.position.set(0,0,T1).applyQuaternion(Hr.quaternion).add(us.position),E1.z=1/(e.far-e.near),A1.uniforms.pixel.value=1/(s*sh),i.setRenderTarget(w1),i.setClearAlpha(0),i.render(t,Hr),i.setClearAlpha(1),i.setRenderTarget(null)}const Zr=1.34,Fo=1.45,to=1.18,Qn=1.12,ta=.54,ss=1.2,Ii=.29,R1=Ii+.16,Zn=2.4,Rh=1.15,ea=1.3,Ch=60,dn=[{name:"Briar Matriarch",health:1490,arrival:240,phases:[["charge"],["charge","slam"]],wheelCount:[0,0],wheelSpeed:[0,0],chargeReach:2.8,slamRadius:2.3,sealsName:"",chargeName:"Root charge",wheelName:"",slamName:"Bramble slam"},{name:"Ashen Marshal",health:3400,arrival:540,phases:[["slam","charge"],["wheel","slam","charge"]],wheelCount:[0,14],wheelSpeed:[0,5.6],chargeReach:3.6,slamRadius:2.8,sealsName:"",chargeName:"Marshal's charge",wheelName:"Ember volley",slamName:"Ground slam"},{name:"Veil Warden",health:5350,arrival:840,phases:[["seals"],["seals","wheel"],["wheel","seals","slam"]],wheelCount:[0,12,16],wheelSpeed:[0,5,5.8],chargeReach:0,slamRadius:3,sealsName:"Veil barrage",chargeName:"",wheelName:"Spirit wheel",slamName:"Warden's collapse"},{name:"Hollow King",health:8200,arrival:1140,phases:[["seals","charge"],["wheel","charge","seals"],["charge","wheel","seals","wheel"]],wheelCount:[18,14,18],wheelSpeed:[6.1,5.2,6.1],chargeReach:3.3,slamRadius:0,sealsName:"Royal barrage",chargeName:"Royal charge",wheelName:"Cinder wheel",slamName:""}],Sa=dn.map(i=>i.arrival);class lm{index=3;phase=1;transition=0;pattern="approach";age=0;casts=0;sequence=0;cooldown=1.6;hitByCharge=!1;seals=Array.from({length:6},()=>({x:0,z:0}));sealTime=0;sealBurst=-1/0;slamBurst=-1/0;slamX=0;slamZ=0;get slamRadius(){return dn[this.index].slamRadius}get name(){return dn[this.index].name}get maxHp(){return dn[this.index].health}embers=Array.from({length:18},()=>({x:0,z:0,vx:0,vz:0,active:!1}));lane={x:0,z:0,dx:0,dz:0};wheelAngle=0;wheelCount=0;start(t){this.index=t,this.phase=1,this.transition=0,this.wheelCount=0,this.sequence=0,this.cooldown=1.6,this.hitByCharge=!1,this.sealTime=0,this.sealBurst=this.slamBurst=-1/0,this.casts=0;for(const e of this.embers)e.active=!1;this.rest()}prepare(t,e,n,s){const r=dn[this.index];if(this.sequence++,this.pattern=s,this.casts++,this.age=0,t.launchX=t.x,t.launchZ=t.z,this.pattern==="seals"){this.sealTime=Fo;const o=Math.atan2(n-t.z,e-t.x);for(let a=0;a<this.seals.length;a++){const l=o+a*Math.PI/3;this.seals[a].x=e+(a?Math.cos(l)*3.9:0),this.seals[a].z=n+(a?Math.sin(l)*3.9:0)}}else if(this.pattern==="charge"){this.hitByCharge=!1;const o=this.lane;o.x=t.x,o.z=t.z;const a=Math.atan2(n-t.z,e-t.x);o.dx=e-t.x+Math.cos(a)*r.chargeReach,o.dz=n-t.z+Math.sin(a)*r.chargeReach}else if(this.pattern==="wheel"){const o=Math.atan2(n-t.z,e-t.x),a=r.wheelCount[this.phase-1];this.wheelAngle=o,this.wheelCount=a;const l=r.wheelSpeed[this.phase-1];for(let c=0;c<this.embers.length;c++){const h=this.embers[c];if(c>=a){h.active=!1;continue}const u=o+c*Math.PI*2/a;h.x=t.x,h.z=t.z,h.vx=Math.cos(u)*l,h.vz=Math.sin(u)*l,h.active=c!==2&&c!==a-2}}else this.slamX=t.x,this.slamZ=t.z}rest(){this.pattern="approach";const t=dn[this.index];this.cooldown=this.phase===t.phases.length?1.05:1.55,this.age=0}update(t,e,n,s,r){const o=dn[this.index],a=o.phases.length,l=t.hp/o.health;let c=a;for(let d=1;d<a;d++)if(l>(a-d)/a){c=d;break}if(this.phase!==c){this.phase=c,this.transition=Rh,this.sequence=0,this.sealTime=0;for(const d of this.embers)d.active=!1;this.rest(),this.cooldown=.2}if(this.transition>0)return this.transition=Math.max(0,this.transition-s),null;this.age+=s;const h=e-t.x,u=n-t.z,f=Math.hypot(h,u);if(this.pattern==="approach"){this.cooldown-=s;const d=o.phases[this.phase-1],p=d[this.sequence%d.length],_=p==="slam",m=_?o.slamRadius*.66:3.15;if(f>m){const v=_?9.8:Math.min(11,2.6+Math.max(0,f-3.8)*2.65),y=Math.min(f-m,v*s)/f;t.x+=y*h,t.z+=y*u}const g=_?o.slamRadius*.9:6.1;this.cooldown<=0&&f<=g&&this.prepare(t,e,n,p)}else if(this.pattern==="seals"){if(this.sealTime=Math.max(0,Fo-this.age),!this.sealTime){this.sealBurst=r,this.rest();for(const d of this.seals)if((d.x-e)**2+(d.z-n)**2<Zr**2)return o.sealsName}}else if(this.pattern==="charge"){if(this.age<Qn)return null;const d=Math.min(1,(this.age-Qn)/ta),p=this.lane;return t.x=p.x+d*p.dx,t.z=p.z+d*p.dz,d===1&&this.rest(),!this.hitByCharge&&(t.x-e)**2+(t.z-n)**2<to**2?(this.hitByCharge=!0,o.chargeName):null}else if(this.pattern==="slam"){if(this.age>=ea&&(this.rest(),this.slamBurst=r,(this.slamX-e)**2+(this.slamZ-n)**2<o.slamRadius**2))return o.slamName}else if(this.age>=ss){let d=!1;for(const p of this.embers)p.active&&(p.x+=p.vx*s,p.z+=p.vz*s,(p.x-e)**2+(p.z-n)**2<R1**2&&(p.active=!1,d=!0));if(this.age>=ss+2.46){for(const p of this.embers)p.active=!1;this.rest()}if(d)return o.wheelName}return f<to?o.name:null}}const Cc=new ti({transparent:!0,depthWrite:!1,uniforms:{distanceLeft:{value:0},radius:{value:to},charge:{value:0},age:{value:0}},vertexShader:`varying vec2 lane;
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
    }`}),fr=new Te(new Pn(1,1).rotateX(-Math.PI/2),Cc);fr.renderOrder=1;function fT(i){const{x:t,z:e,dx:n,dz:s}=i.lane,r=Math.max(0,(i.age-Qn)/ta),o=Math.hypot(n,s)*(1-r),a=(1+r)*.5;fr.position.set(t+n*a,.018,e+s*a),fr.rotation.y=-Math.atan2(s,n),fr.scale.set(o+2*to,1,2*to),Cc.uniforms.distanceLeft.value=o,Cc.uniforms.age.value=i.age,Cc.uniforms.charge.value=Math.min(1,i.age/Qn)}const cm=.36,Lc=new ti({transparent:!0,depthWrite:!1,uniforms:{windup:{value:0},impact:{value:0},danger:{value:0}},vertexShader:`varying vec2 stone;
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
    }`}),Ao=new Te(new Pn(2,2).rotateX(-Math.PI/2),Lc);Ao.renderOrder=1;function dT(i){const{crown:t}=i,e=t.pattern==="slam"&&t.age<ea,n=i.time-t.slamBurst;if(Ao.visible=!!i.boss?.hp&&(e||n<cm),!Ao.visible)return;const{slamX:s,slamZ:r,slamRadius:o}=t;Ao.position.set(s,.018,r),Ao.scale.set(o,1,o),Lc.uniforms.windup.value=Math.min(1,t.age/ea),Lc.uniforms.impact.value=e?0:1-n/cm,Lc.uniforms.danger.value=+((i.x-s)**2+(i.z-r)**2<o**2)}const C1=new lt,L1=new lt,P1={value:0},pT=new Vt,mT=new ti({transparent:!0,depthWrite:!1,uniforms:{player:{value:C1},spin:{value:L1},charge:P1,radius:{value:Zr}},vertexShader:`uniform vec2 player, spin;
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
    }`});class gT extends Zo{constructor(t){super(new Pn(2*Zr,2*Zr).rotateX(-Math.PI/2),mT,t),this.visible=!1,this.frustumCulled=!1,this.renderOrder=1}frame(t){const{sealTime:e,seals:n}=t.crown;if(!e){this.visible=!1;return}if(!this.visible){for(let s=0;s<n.length;s++)this.setMatrixAt(s,pT.makeTranslation(n[s].x,.018,n[s].z));this.instanceMatrix.needsUpdate=!0,this.visible=!0}P1.value=1-e/Fo,L1.set(Math.cos(e),Math.sin(e)),C1.set(t.x,t.z)}}const _T="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='560'%20height='896'%20viewBox='0%200%20280%20448'%3e%3cdefs%3e%3clinearGradient%20id='rim'%20x1='0'%20y1='1'%20x2='0.65'%20y2='0'%3e%3cstop%20stop-color='%237c2940'/%3e%3cstop%20offset='.44'%20stop-color='%23ef8740'/%3e%3cstop%20offset='.6'%20stop-color='%23ffdf8c'/%3e%3cstop%20offset='.74'%20stop-color='%23cb5c35'/%3e%3cstop%20offset='.94'%20stop-color='%23ffdc7b'/%3e%3cstop%20offset='1'%20stop-color='%23ffffcf'/%3e%3c/linearGradient%3e%3clinearGradient%20id='ember'%20x1='0'%20y1='1'%20x2='.8'%20y2='0'%3e%3cstop%20stop-color='%23341438'/%3e%3cstop%20offset='.37'%20stop-color='%23851738'/%3e%3cstop%20offset='.73'%20stop-color='%23ff4b32'/%3e%3cstop%20offset='1'%20stop-color='%23ffbf55'/%3e%3c/linearGradient%3e%3clinearGradient%20id='wine'%20x1='0'%20y1='0'%20x2='0'%20y2='1'%3e%3cstop%20stop-color='%233e122b'/%3e%3cstop%20offset='.5'%20stop-color='%23aa1f3f'/%3e%3cstop%20offset='1'%20stop-color='%23fa5d35'/%3e%3c/linearGradient%3e%3cpath%20id='flare'%20d='M0-20Q2-2%2013%200%202%202%200%2020-2%202-13%200-2-2%200-20'/%3e%3c/defs%3e%3cg%20stroke-linejoin='round'%3e%3cpath%20fill='url(%23rim)'%20stroke='%2330102e'%20stroke-width='6'%20d='M26%20173Q141%20137%20154%2040L171%2079Q225%2058%20258%209Q254%2070%20209%20103L232%20104Q212%20147%20153%20158L165%20172Q110%20192%2041%20196Z'/%3e%3cpath%20fill='url(%23ember)'%20stroke='%235c1930'%20stroke-width='5'%20d='M68%20175Q143%20144%20167%2094Q207%2080%20243%2044Q219%2094%20173%20116L209%20114Q184%20148%20124%20155L137%20167Q111%20175%2068%20175Z'/%3e%3cpath%20d='M100%20160Q170%20125%20238%2049Q179%20128%20158%20132L180%20128Q159%20145%20100%20160'%20fill='%23ffb55c'/%3e%3cpath%20d='M150%2070L177%2099L157%20133L131%20110Z'%20fill='%23621632'%20stroke='url(%23rim)'%20stroke-width='7'/%3e%3cpath%20d='M152%2085L164%20100L156%20117L143%20108Z'%20fill='%23ff5251'/%3e%3cpath%20d='M152%2085L164%20100L148%20102Z'%20fill='%23fff7b2'/%3e%3cpath%20d='M244%2016Q237%2031%20215%2043L210%2032Q228%2029%20244%2016ZM250%2099L270%2069Q268%20100%20240%20122Z'%20fill='%23ffce70'/%3e%3cpath%20d='M197%20146Q213%20149%20229%20132Q210%20159%20184%20159Z'%20fill='%23ff743f'/%3e%3cuse%20href='%23flare'%20x='195'%20y='48'%20fill='%23fff3af'/%3e%3cg%20transform='translate(0%20224)'%3e%3cpath%20d='M26%2061Q153%2077%20261%2017Q241%2074%20165%2094L221%2095Q198%20125%20140%20122Q153%20138%20164%20140Q102%20151%2062%2094Z'%20fill='url(%23wine)'%20stroke='%23310d26'%20stroke-width='6'/%3e%3cpath%20d='M55%2067Q159%2080%20257%2021Q236%2071%20151%2093Q206%2074%20229%2048Q161%2084%2055%2082ZM124%20105L219%2096Q194%20123%20150%20119L184%20107Z'%20fill='url(%23rim)'/%3e%3cpath%20d='M105%2078Q142%20112%20197%2076Q180%20128%20155%20125Q123%20126%20105%2078Z'%20fill='%23571835'%20stroke='%23feb852'%20stroke-width='4'/%3e%3cpath%20d='M120%20102Q134%20142%20165%20148Q183%20135%20187%20103M164%20148V172'%20stroke='%23ffbb60'%20stroke-width='4'%20fill='none'/%3e%3cpath%20d='M164%20159L181%20179L165%20206L148%20179Z'%20fill='%23b21a45'%20stroke='%23ffba58'%20stroke-width='5'/%3e%3cpath%20d='M164%20159L174%20175L157%20183Z'%20fill='%23fff1a5'/%3e%3cuse%20href='%23flare'%20x='229'%20y='82'%20fill='%23ffe99f'/%3e%3cuse%20href='%23flare'%20x='144'%20y='101'%20fill='%23ffe481'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e",eo=1200,I1=2.5,wo=1.37,te=1/60,Lh=18,oi=384,Pc=.29,Za=40,Cs=2.2,dc=90,Ya=30,vT=.32,hm=1.75,um=3,yl=.22,Ka=1.75,xT=6.4,MT=3.4,yT=5.6,fn={slice:["Crescent Slice","Replace the third bolt with a wide, piercing slice.",1],volley:["Split Star","Add two angled shots to every bolt cast.",4],pierce:["Ghostlight","Each bolt passes through one more enemy.",5],ricochet:["Star Skip","Bolts jump to a nearby enemy after their last hit.",4],return:["Moonrise","Your slice returns to you, striking enemies again.",1],meteor:["Starfall","Every third cast marks the target’s ground for a delayed star strike.",1],eclipse:["Eclipse","Catch a returning slice to spin twin blades around you.",1],loom:["Star Loom","Bend volleys inward and chain lightning through the pack.",1],nova:["Supernova","Starfall pulls enemies in, then explodes a second time.",1],broadside:["Broadside","Add two angled shots to each twin volley.",4],cinder:["Cinder Rounds","Shots scorch nearby foes. +3 splash damage per rank.",5],keg:["Powder Keg","Firebombs leave burning ground. +3 damage per pulse.",5],hook:["Boarding Hook","Reel in a foe. Each rank hits harder and reels faster.",4],wildfire:["Wildfire","All shots spread fire. Flames burn hotter and longer.",1],maelstrom:["Maelstrom","Drag foes together, then detonate the hook.",1],seedling:["Wild Seeding","Fire two more seeds on the second cast.",4],thornlash:["Thornlash","Seeds pierce one more foe, planting blooms on hit.",5],overgrowth:["Overgrowth","Link blooms with thorns. +3 bloom damage per pulse.",5],tangle:["Tangle Vine","Pull foes into a ring of whips. Add two whips per rank.",4],wildwood:["Wildwood","Double the lifetime of blooms and their thorn links.",1],thicket:["Thicket","Your third cast also detonates every active bloom.",1],afterglow:["Afterglow","Also fire two stars behind you on the third cast per rank.",4],flashpoint:["Flashpoint","Firebombs explode in a wider circle. +9 blast damage per rank.",4],quickbloom:["Quickbloom","Blooms and thorn links pulse faster with every rank.",4],force:["Fervor","Add damage to every attack and spell.",8],magnet:["Lodestone","Pull crystals in from farther away.",4],boots:["Swift Step","Move 10% faster.",6],ward:["Ward","Restore 25 HP and block the next hit.",6]},fm=Object.keys(fn),wi={eclipse:["slice","return"],loom:["volley","pierce"],nova:["meteor","force"],wildfire:["cinder","keg"],maelstrom:["broadside","hook"],wildwood:["seedling","overgrowth"],thicket:["thornlash","tangle"]},oh={luna:["eclipse","loom","nova"],ember:["wildfire","maelstrom"],fern:["wildwood","thicket"]},bT={luna:["slice","volley","pierce","ricochet","return","meteor"],ember:["broadside","cinder","keg","hook"],fern:["seedling","thornlash","overgrowth","tangle"]},Eu=["force","magnet","boots","ward"],ST={luna:"afterglow",ember:"flashpoint",fern:"quickbloom"},dm=18,pm={luna:"slice",ember:"hook",fern:"tangle"},mm={luna:"return",ember:"keg",fern:"thornlash"},Pd=12,Df=2.55,N1=.97,Id=1.32,Ic=1.28,Uf=4.45,Gr=1.18,kf=.46,wa=.21,D1=28,wT=Array.from({length:D1-1},(i,t)=>3+4*t+Math.floor(.7*t*t)),Nd=96,Dd=3,Ud=7,kd=8,Fd=9,TT=[Ud,kd,Fd,Dd];function is(i){return i===Dd||i===Ud||i===kd||i===Fd}const ah=1.2,Qa=1.45,Ja=.22,Ro=.72,U1=2.25,Lt=4,kt=5,qt=6,lh=.83,ch=.72,Ph=1.45,k1=.68,F1=.34,hh=.57,Ff=1.1,pc=8.8,mc=12,As=[.39,.34,.61,1.05,.55,.42,.52,.95,1.15,.9],ET=Math.max(...As),O1=.13,z1=1.12,B1=2,AT=z1*B1-As[1]-O1,H1=Array.from({length:17},(i,t)=>t-8).filter(i=>Math.abs(i)>=B1).map(i=>i*z1),RT=[18,12,60,dn[3].health,104,58,156,dn[0].health,dn[1].health,dn[2].health],CT=[1.26,2.68,.91,0,2.04,1.58,1.2,0,0,0],LT=["Wisp","Bat","Pumpkin knight","Hollow King","Briar ram","Thorn archer","Bell cantor",dn[0].name,dn[1].name,dn[2].name],PT=[[32,Lt],[49,Lt],[65,kt],[77,kt,Lt],[96,qt],[107,kt,kt],[123,Lt,qt],[133,Lt,Lt],[151,kt,qt],[160,Lt,kt],[171,Lt,Lt],[185,kt,kt,qt],[195,Lt,kt,Lt],[203,qt,Lt],[215,Lt,kt,qt],[222,Lt,Lt],[309,Lt,Lt],[320,kt],[334,Lt,qt],[352,Lt,Lt],[366,kt,kt],[376,Lt],[393,Lt,kt,Lt],[416,qt],[422,kt,Lt],[438,Lt,Lt],[449,kt,kt],[464,Lt,kt],[478,Lt,qt],[487,Lt,Lt,kt],[503,qt,Lt,kt],[517,Lt,Lt],[524,kt,kt],[606,qt,kt],[622,qt,qt],[634,kt,kt],[649,Lt,qt],[663,qt,kt,qt],[674,kt],[688,qt,qt],[696,Lt,kt],[718,qt,kt],[729,kt,kt,qt],[743,Lt,Lt],[758,qt,qt],[770,kt,qt],[783,kt,Lt,kt],[794,qt,qt],[808,kt,kt],[821,kt,qt,qt],[905,Lt,kt,qt],[916,kt,kt],[927,Lt,Lt],[939,kt,qt,kt],[952,Lt,qt],[967,qt,qt,Lt],[978,kt,Lt,Lt],[988,kt,kt],[1009,Lt,kt,qt],[1021,Lt,Lt],[1034,qt,qt,kt],[1042,Lt,kt],[1055,kt,kt,qt],[1066,qt,Lt,Lt],[1077,kt,qt],[1090,Lt,Lt,qt],[1103,kt,Lt],[1113,qt,kt,kt],[1123,Lt,kt,qt]],Au=[24,54,84,114,147,178,208,225,315,342,358,383,402,431,455,471,495,513,613,629,644,653,681,702,713,735,751,764,789,814,910,922,944,958,973,995,1014,1028,1048,1060,1071,1084,1096,1118],Ru=[12,15,25],G1=1.6,ws=Math.ceil(2*Lh/G1)+1,gc=Lh+14;function Qi(i,t){return Math.max(0,Math.min(ws-1,Math.floor((i-t+Lh)/G1)))}class IT{x=0;z=0;kind=0;hp=0;hit=0;dying=0;pushX=0;pushZ=0;next=-1;warning=0;markX=0;markZ=0;launchX=0;launchZ=0;burst=-1/0;cooldown=0;flight=0;intent=0;dash=0;released=-1/0;silenced=-1/0;originX=0;originZ=0;aimX=0;aimZ=0}class NT{trailX=new Float32Array(12);trailZ=new Float32Array(12);samples=0;retired=-1/0;heading=0;launchX=0;launchY=0;launchZ=0;anchored=!1;struck=new Uint8Array(oi);pierces=0;skips=0;returning=!1;guided=!1;woven=!1;flare=!1;seed=!1;conduct=!1;aimX=0;aimZ=0;x=0;z=0;angle=0;age=0;kind="bolt";id=0}class DT{kind="bolt";count=1;angle=0;x=0;z=0;amount=0;age=1;killed=!1}function Cu(i,t,e){let n=i[0];for(const s of i){if(s.ticks===0&&(s.x-t)**2+(s.z-e)**2<.25)return;s.ticks>n.ticks&&(n=s)}n.x=t,n.z=e,n.ticks=0}class UT{witch="luna";flare={x:0,z:0,age:1/0,radius:hm};blooms=Array.from({length:3},()=>({x:0,z:0,ticks:1/0}));kegs=Array.from({length:3},()=>({x:0,z:0,ticks:1/0}));hookCooldown=0;hook={toX:0,toZ:0,age:1/0};crystals=[];choices=[];ranks={slice:0,volley:0,pierce:0,ricochet:0,return:0,meteor:0,eclipse:0,loom:0,nova:0,broadside:0,cinder:0,keg:0,hook:0,wildfire:0,maelstrom:0,seedling:0,thornlash:0,overgrowth:0,tangle:0,wildwood:0,thicket:0,afterglow:0,flashpoint:0,quickbloom:0,force:0,magnet:0,boots:0,ward:0};evolution;evolvedAt=-1/0;focus;seenThisCycle=new Set;orbit={age:1/0,angle:0,x:0,z:0};cut=new Uint8Array(oi);links=Array.from({length:5},()=>({x:0,z:0,toX:0,toZ:0,age:1/0}));linked=new Uint8Array(oi);crown=new lm;nextChoice=0;boss;rush;chapter=1;slain=0;get bossArrival(){return Sa[this.chapter-1]}get bossMaxHp(){return dn[this.chapter-1].health}get currentBossName(){return dn[this.chapter-1].name}surge=0;flightDirection=0;flightGap=0;flightOrigin=0;flightWarning=0;nextSurge=0;nextCourt=0;nextIntent=0;thorns=Array.from({length:8},()=>({x:0,z:0,vx:0,vz:0,life:0}));signal=0;signalKind=0;introduction=0;introducedAt=-1/0;sweepTime=0;star={x:0,z:0,age:1/0,nova:!1};grace=0;triumph=0;lastWound="";lastCast;collected=0;hits=0;shields=0;level=1;xp=0;get required(){return wT[this.level-1]??0}foes=Array.from({length:oi},()=>new IT);shots=Array.from({length:Math.max(2*(2+2*fn.broadside[2]),2*(1+2*fn.volley[2])+2*fn.afterglow[2])},()=>new NT);impacts=Array.from({length:96},()=>new DT);heads=new Int16Array(ws*ws);impactIndex=0;serial=0;spawnCredit=0;target;seed=0;tick=0;hp=100;x=0;z=0;kills=0;hurt=0;angle=0;moving=!1;casting=!1;get time(){return this.tick*te}get releaseIn(){return Ru[this.attack]-this.tick%Za}get attack(){return Math.floor(this.tick/Za)%3}get atDawn(){return this.rush!==void 0&&this.tick>=eo*60}get ended(){return this.atDawn?this.triumph>=I1:this.hp===0||this.tick>=eo*60}clearGroundSpells(){this.flare.age=this.hook.age=1/0;for(const t of this.blooms)t.ticks=1/0;for(const t of this.kegs)t.ticks=1/0}reset(t,e="luna"){this.witch=e,this.clearGroundSpells(),this.hookCooldown=0,this.seed=t,this.star.nova=!1,this.focus=this.evolution=void 0,this.seenThisCycle.clear(),this.evolvedAt=-1/0,this.orbit.age=1/0;for(const n of this.links)n.age=1/0;this.boss=void 0,this.rush=void 0,this.chapter=1,this.slain=0,this.star.age=1/0,this.grace=0,this.nextChoice=0,this.triumph=0,this.crown=new lm,this.lastWound="",this.flightWarning=0,this.nextCourt=this.nextIntent=this.signal=this.signalKind=this.introduction=0,this.introducedAt=-1/0;for(const n of this.thorns)n.life=0;this.surge=this.nextSurge=this.sweepTime=0,this.lastCast=void 0,this.collected=this.hits=0,this.level=1,this.xp=this.shields=this.crystals.length=this.choices.length=0;for(const n of fm)this.ranks[n]=0;this.tick=this.x=this.z=this.kills=this.hurt=this.spawnCredit=0,this.hp=100,this.angle=0,this.moving=this.casting=!1,this.target=void 0;for(const n of this.foes)n.hp=n.dying=n.warning=n.intent=n.dash=0,n.burst=n.released=n.silenced=-1/0;for(const n of this.shots)n.id=n.samples=0,n.flare=n.seed=!1,n.retired=-1/0;for(const n of this.impacts)n.age=1;for(let n=0;n<8;n++)this.spawn(5.4+this.random()*3.5,(n+.3)*Math.PI/4)}random(){return this.seed=Math.imul(1664525,this.seed)+1013904223>>>0,this.seed/4294967296}levelUp(){if(this.tick<this.nextChoice||!this.required||this.xp<this.required||this.ended)return;this.xp-=this.required,this.level++,this.required||(this.crystals.length=this.xp=0);const t=bT[this.witch],e=ST[this.witch],n=fm.filter(r=>(Eu.includes(r)||t.includes(r)||this.level>=dm&&r===e)&&this.ranks[r]<fn[r][2]&&(r!=="return"||this.ranks.slice>0)&&(r!=="magnet"||this.level<D1&&this.time<Sa[3]-10));if(this.level===2&&n.includes(pm[this.witch])&&this.choices.push(...n.splice(n.indexOf(pm[this.witch]),1)),this.level===4&&n.includes(mm[this.witch])&&this.choices.push(...n.splice(n.indexOf(mm[this.witch]),1)),!this.evolution){if(this.level>=Pd)for(const r of oh[this.witch])wi[r].every(o=>this.ranks[o]===fn[o][2])&&this.choices.push(r);this.focus&&this.choices.length<3&&n.includes(this.focus)&&this.choices.push(...n.splice(n.indexOf(this.focus),1))}this.level===dm&&this.choices.length<3&&this.choices.push(...n.splice(n.indexOf(e),1));let s=this.seenThisCycle.size?n.filter(r=>!this.seenThisCycle.has(r)):n;for(;n.length&&this.choices.length<3;){s.length||(this.seenThisCycle.clear(),s=n);let r=s;if(this.choices.length===2&&this.choices.every(a=>Eu.includes(a))){const a=n.filter(l=>!Eu.includes(l));a.length&&(r=a)}const o=r[Math.floor(this.random()*r.length)];if(n.splice(n.indexOf(o),1),s!==n){const a=s.indexOf(o);a!==-1&&s.splice(a,1)}this.evolution&&this.seenThisCycle.add(o),this.choices.push(o)}}choose(t){if(this.choices.includes(t)){if(this.ranks[t]++,this.focus=void 0,t in wi)this.evolution=t,this.evolvedAt=this.time;else if(!this.evolution)for(const e of oh[this.witch]){const n=wi[e];n.includes(t)&&(this.focus=n.find(s=>this.ranks[s]<fn[s][2]))}this.grace=.45,t==="ward"&&(this.hp=Math.min(100,this.hp+25),this.shields++),this.choices.length=0,this.nextChoice=this.tick+9/te}}collect(){const t=this.sweepTime>0?1/0:4+this.ranks.magnet*2;this.sweepTime=Math.max(0,this.sweepTime-te);for(let e=this.crystals.length-1;e>=0;e--){const n=this.crystals[e],s=this.x-n.x,r=this.z-n.z,o=s*s+r*r;if(!(o>t*t))if(o<.25){this.xp+=n.value,this.collected++;const a=this.crystals.pop();e<this.crystals.length&&(this.crystals[e]=a)}else{const a=Math.min(1,this.sweepTime>0?Math.max(te*2,te*32/Math.sqrt(o)):te*15/Math.sqrt(o));n.x+=s*a,n.z+=r*a}}this.levelUp()}hurtPlayer(t,e){this.grace>0||(this.shields?this.shields--:(this.hp=Math.max(0,this.hp-t),this.lastWound=e),this.hurt=.85)}spawn(t,e,n){const s=n!==void 0&&is(n),r=s?oi-1:this.foes.findIndex(kT);if(r===oi-1&&!s||r<0)return;const o=this.foes[r],a=this.random();o.kind=n??(this.time>38&&a<.14?2:this.time>14&&a>.76?1:0),s&&(this.boss=o),o.x=this.x+t*Math.sin(e),o.z=this.z+t*Math.cos(e),o.hp=RT[o.kind],o.warning=0,o.burst=o.released=o.silenced=-1/0,o.intent=o.dash=0,o.cooldown=o.kind>=Lt&&o.kind<=qt?.28:2,o.hit=o.pushX=o.pushZ=0;for(const l of this.shots)l.id&&(l.struck[r]=0);return o.flight=0,this.cut[r]=0,o}damage(t,e,n,s,r){if(is(t.kind)&&this.crown.transition>0)return;if(this.hits++,t.hp=Math.max(0,t.hp-e),t.hit=1,s&&(t.pushX=s*Math.sin(n),t.pushZ=s*Math.cos(n)),is(t.kind)&&t.hp){const a=this.impacts[(this.impactIndex+this.impacts.length-1)%this.impacts.length];if(a.age<=.075&&a.kind===r){a.amount+=e;return}}const o=this.impacts[(this.impactIndex+this.impacts.length-1)%this.impacts.length];if(r==="meteor"&&o.kind===r&&o.age===0)o.count++,o.killed||=!t.hp;else{const a=this.impacts[this.impactIndex++%this.impacts.length];a.age=0,a.count=1,a.x=r==="meteor"?this.star.x:t.x,a.z=r==="meteor"?this.star.z:t.z,a.amount=e,a.angle=n,a.kind=r,a.killed=!t.hp}if(!t.hp){if(t.dying=Pc,t.kind===qt&&t.intent>0&&(t.silenced=this.time),this.kills++,is(t.kind)){const a=this.chapter===4;this.slain|=1<<this.chapter-1,this.chapter=Math.min(4,this.chapter+1),this.crown.sealTime=0,this.crown.pattern="approach",this.boss=void 0,a?(this.rush={x:t.x,z:t.z,start:this.time,score:this.kills},this.hurt=0):(this.hp=Math.min(100,this.hp+15),this.required&&this.drop(t.x,t.z,20));return}this.required&&!this.rush&&this.drop(t.x,t.z,t.kind===qt?5:t.kind===2||t.kind>=Lt?3:1)}}drop(t,e,n){let s=this.crystals.length>=Nd?1/0:1.5625,r;for(const o of this.crystals){const a=(o.x-t)**2+(o.z-e)**2;a<s&&(r=o,s=a)}if(!r){this.crystals.push({x:t,z:e,value:n});return}r.value+=n,r.x+=(t-r.x)*n/r.value,r.z+=(e-r.z)*n/r.value}fire(t,e,n=0){const s=this.shots.find(FT);s&&(s.id=++this.serial,s.struck.fill(0),s.skips=this.ranks.ricochet,s.returning=!1,s.woven=t==="bolt"&&this.evolution==="loom",s.flare=this.witch==="ember"&&n===0&&this.attack===2,s.seed=this.witch==="fern"&&this.attack===1,s.pierces=this.ranks.pierce+(s.seed?this.ranks.thornlash:0),s.guided=s.woven&&n<2&&!!this.target,s.conduct=s.woven&&n===0,s.guided&&this.target&&(s.aimX=this.target.x,s.aimZ=this.target.z),this.lastCast=t,s.age=0,s.kind=t,s.x=this.x,s.z=this.z,s.angle=e,s.samples=0,s.heading=e,s.anchored=!1)}redirect(t){let e=30.25,n;for(let s=0;s<oi;s++){const r=this.foes[s];if(!r.hp||t.struck[s])continue;const o=(r.x-t.x)**2+(r.z-t.z)**2;o<e&&(e=o,n=r)}return n?(t.skips--,t.angle=Math.atan2(n.x-t.x,n.z-t.z),!0):!1}lightning(t){this.linked.fill(0);let e=t;for(const n of this.links){let s=23.04,r=-1;for(let a=0;a<oi;a++){const l=this.foes[a];if(!l.hp||l===t||this.linked[a])continue;const c=(l.x-e.x)**2+(l.z-e.z)**2;c<s&&(r=a,s=c)}if(r<0)return;const o=this.foes[r];this.linked[r]=1,n.age=0,n.x=e.x,n.z=e.z,n.toX=o.x,n.toZ=o.z,this.damage(o,18+4*this.ranks.force,Math.atan2(o.x-e.x,o.z-e.z),3,"arc"),e=o}}spinBlades(){const t=this.orbit;if(t.age>=Ic)return;const e=Ic/2;t.age<e&&t.age+te>=e&&this.cut.fill(0),t.age+=te,t.angle+=te*2*Math.PI/Ic,t.x=Df*Math.sin(t.angle),t.z=Df*Math.cos(t.angle);for(let n=0;n<oi;n++){const s=this.foes[n];if(!s.hp||this.cut[n])continue;const r=s.x-this.x,o=s.z-this.z;if(r*r+o*o>25)continue;const a=(N1+As[s.kind])**2;(r-t.x)**2+(o-t.z)**2>a&&(r+t.x)**2+(o+t.z)**2>a||(this.cut[n]=1,this.damage(s,28+4*this.ranks.force,Math.atan2(r,o),5,"slice"))}}get bloomDuration(){return this.evolution==="wildwood"?dc*2:dc}get bloomInterval(){return Ya-4*this.ranks.quickbloom}brambles(){const t=this.bloomDuration,e=this.bloomInterval,n=this.ranks.overgrowth;for(const s of this.blooms)if(s.ticks!==1/0){if(++s.ticks>=t){s.ticks=1/0;continue}if(s.ticks%e===e/2)for(const r of this.foes){if(!r.hp)continue;const o=r.x-s.x,a=r.z-s.z;o*o+a*a<=Cs*Cs&&this.damage(r,7+3*n+this.ranks.force,Math.atan2(o,a),0,"bloom")}}if(!(!n||this.tick%e!==0))for(let s=0;s<this.blooms.length;s++){const r=this.blooms[s];if(!(r.ticks>=t))for(let o=s+1;o<this.blooms.length;o++){const a=this.blooms[o];if(a.ticks>=t)continue;const l=a.x-r.x,c=a.z-r.z,h=l*l+c*c;if(!(h<.01))for(const u of this.foes){if(!u.hp)continue;const f=Math.max(0,Math.min(1,((u.x-r.x)*l+(u.z-r.z)*c)/h)),d=r.x+l*f,p=r.z+c*f,_=u.x-d,m=u.z-p;_*_+m*m<=.65*.65&&this.damage(u,6+this.ranks.force,Math.atan2(_,m),2,"bloom")}}}}get kegDuration(){return this.evolution==="wildfire"?dc*1.6:dc}hearth(){if(!this.ranks.keg)return;const t=this.evolution==="wildfire";for(const e of this.kegs)if(e.ticks!==1/0){if(++e.ticks>=this.kegDuration){e.ticks=1/0;continue}if(e.ticks%Ya===Ya/2)for(const n of this.foes){if(!n.hp)continue;const s=n.x-e.x,r=n.z-e.z;s*s+r*r<=Ka*Ka&&this.damage(n,(t?8:4)+3*this.ranks.keg+this.ranks.force,Math.atan2(s,r),0,"keg")}}}grapple(){const t=this.ranks.hook;if(!t||(this.hook.age<yl&&(this.hook.age+=te,this.hook.age>=yl&&this.evolution==="maelstrom"&&this.blast(this.hook.toX,this.hook.toZ,um,20+6*this.ranks.force)),this.hookCooldown-=te,this.hookCooldown>0))return;let e=xT**2,n;for(const r of this.foes){if(!r.hp)continue;const o=(r.x-this.x)**2+(r.z-this.z)**2;o<e&&(e=o,n=r)}if(!n)return;this.hookCooldown=MT-(t-1)*.5,this.hook.toX=n.x,this.hook.toZ=n.z,this.hook.age=0;const s=this.evolution==="maelstrom";for(const r of this.foes){if(!r.hp)continue;const o=r.x-n.x,a=r.z-n.z;if(r!==n&&(!s||o*o+a*a>um**2))continue;const l=s?Math.atan2(-o,-a):Math.atan2(this.x-r.x,this.z-r.z);this.damage(r,10+6*t+5*this.ranks.force,l,s&&n===r?0:9,"bolt")}}blast(t,e,n,s,r){this.flare.x=t,this.flare.z=e,this.flare.radius=n,this.flare.age=0;for(const o of this.foes){if(!o.hp||o===r)continue;const a=o.x-t,l=o.z-e;a*a+l*l<=n*n&&this.damage(o,s,Math.atan2(a,l),4,"bolt")}}advance(t){const e=t.kind==="slice";t.age+=te;const n=t.samples++%t.trailX.length;t.trailX[n]=t.x,t.trailZ[n]=t.z;const s=e?Id:.2;if(e&&this.ranks.return&&t.age>=.51){t.returning||(t.returning=!0,t.struck.fill(0));const h=this.x-t.x,u=this.z-t.z;if(h*h+u*u<.16){this.evolution==="eclipse"&&(this.orbit.age=0,this.orbit.angle=t.angle,this.cut.fill(0)),t.id=0;return}t.angle=Math.atan2(h,u)}if(t.guided&&t.age>.09&&t.age<.38){const h=t.aimX-t.x,u=t.aimZ-t.z,f=Math.atan2(h,u)-t.angle;Math.cos(f)>0?t.angle+=Math.max(-.087,Math.min(.087,Math.atan2(Math.sin(f),Math.cos(f)))):t.guided=!1}const r=t.angle-t.heading;t.heading+=Math.atan2(Math.sin(r),Math.cos(r))*(e?.36:1);const o=te*(e&&!t.returning?13:20);t.x+=Math.sin(t.angle)*o,t.z+=Math.cos(t.angle)*o;const a=s+ET,l=Qi(t.x+a,this.x),c=Qi(t.z+a,this.z);for(let h=Qi(t.z-a,this.z);h<=c;h++)for(let u=Qi(t.x-a,this.x);u<=l;u++){let f=this.heads[h*ws+u];for(;f!==-1;){const d=f,p=this.foes[d];if(f=p.next,!p.hp||t.struck[d])continue;const _=p.x-t.x,m=p.z-t.z,g=s+As[p.kind];if(_*_+m*m>g*g)continue;t.struck[d]=1,t.guided=!1,t.conduct&&(t.conduct=!1,this.lightning(p));let v=(e?24:this.witch==="luna"?18:15)+8*this.ranks.force;if(t.seed&&Cu(this.blooms,p.x,p.z),t.flare){t.flare=!1,v+=12;const y=this.ranks.flashpoint;this.blast(p.x,p.z,hm+.45*y,18+2*this.ranks.force+9*y,p),this.ranks.keg&&Cu(this.kegs,p.x,p.z)}if(this.damage(p,v,t.angle,6,t.kind),this.witch==="ember"&&this.ranks.cinder&&t.kind==="bolt"){const y=1.2100000000000002;for(const M of this.foes){if(M===p||!M.hp)continue;const b=M.x-p.x,w=M.z-p.z;b*b+w*w>y||this.damage(M,3+3*this.ranks.cinder+2*this.ranks.force,Math.atan2(b,w),2,"bolt")}this.evolution==="wildfire"&&Cu(this.kegs,p.x,p.z)}if(!e){if(t.pierces>0){t.pierces--;continue}if(t.skips&&t.age<.94&&this.redirect(t))return;t.id=0;return}}}t.age>=(t.returning?1.52:.96)&&(t.id=0)}starfall(){const t=this.star,e=t.nova;if(t.age>(e?Gr:Ro)+.5)return;const n=t.age;t.age+=te;const s=e&&t.age<Ro,r=e&&n<Gr&&t.age>=Gr;if(!(!s&&!r&&!(n<Ro&&t.age>=Ro)))for(const o of this.foes){if(!o.hp)continue;const a=o.x-t.x,l=o.z-t.z,c=a*a+l*l;s?!is(o.kind)&&!o.flight&&c<Uf**2&&(o.pushX=-a*1.9,o.pushZ=-l*1.9):c<=((r?Uf:U1)+As[o.kind])**2&&this.damage(o,(r?26:42)+8*this.ranks.force,Math.atan2(a,l),10,"meteor")}}launchBats(){const t=this.flightDirection;for(const e of H1){const n=this.flightGap+e;if(Math.abs(n-this.z)>Lh)continue;const s=this.spawn(0,0,1);if(!s)break;s.x=this.flightOrigin,s.z=n,s.flight=t}}court(t,e){const n=PT[this.nextCourt];if(!n||this.tick!==n[0]*60)return;this.nextCourt++;const s=Math.atan2(t,e)+(this.random()>.5?1:-1)*1.14;for(let r=1;r<n.length;r++){const o=n[r];let a=0;for(const h of this.foes)h.hp&&h.kind===o&&a++;if(a>=2)continue;const l=o>this.introduction,c=this.spawn(l?4.1:5.25,s+(r-1)*2.4,o);c&&l&&(c.cooldown=.1,this.introduction=o,this.introducedAt=this.time)}}arrows(){for(const t of this.thorns)t.life<=0||(t.x+=t.vx*te,t.z+=t.vz*te,t.life-=te,Math.abs(t.x-this.x)>gc||Math.abs(t.z-this.z)>gc?t.life=0:(this.x-t.x)**2+(this.z-t.z)**2<F1**2&&(t.life=0,this.hurt||this.hurtPlayer(9,"Thorn arrow")))}releaseIntent(t){if(t.released=this.time,t.kind===Lt)t.dash=hh,t.cooldown=3.8;else if(t.kind===kt){for(const e of this.thorns)if(!(e.life>0)){e.x=t.x,e.z=t.z,e.vx=(t.aimX-t.x)*pc/mc,e.vz=(t.aimZ-t.z)*pc/mc,e.life=mc/pc;break}t.cooldown=3.15}else{for(let e=0;e<3;e++){const n=e*2*Math.PI/3,s=t.x+Math.sin(n)*Ff,r=t.z+Math.cos(n)*Ff;if((s-this.x)**2+(r-this.z)**2<2.25)continue;const o=this.spawn(0,0,0);if(!o)break;o.x=s,o.z=r}t.cooldown=5.2}}prepare(t,e,n,s){if(t.cooldown-=te,t.intent>0){t.intent=Math.max(0,t.intent-te),t.intent||this.releaseIntent(t);return}if(t.cooldown>0||this.time<this.nextIntent||this.flightWarning||this.time>=this.bossArrival-4||e<1.3||e>(t.kind===qt?6:5.65))return;const r=this.time<90||t.kind===qt?0:t.kind===Lt?lh+.36:ch+e/pc,o=this.x+n*r-t.x,a=this.z+s*r-t.z,l=Math.sqrt(o*o+a*a);if(l<.6)return;const c=o/l,h=a/l,u=t.kind===Lt?Math.min(8.5,l+2.8):mc;t.originX=t.x,t.originZ=t.z,t.aimX=t.x+c*u,t.aimZ=t.z+h*u,t.intent=t.kind===Lt?lh:t.kind===kt?ch:Ph,this.nextIntent=this.time+.58,this.signalKind=t.kind,this.signal++}waves(t,e){if(this.rush){const h=this.time-this.rush.start;if(h>.6&&this.tick%12===0){const u=h*.88;for(let f=0;f<3;f++){const d=u+f*(Math.PI*2/3);this.spawn(7.8,d,0),this.tick%24===0&&this.spawn(10,-d,1)}}return}const n=this.chapter-1,s=Sa[n];if(!this.boss&&this.tick===s*60){this.clearGroundSpells();for(const h of this.foes)h.hp&&(h.hp=h.warning=h.intent=h.dash=0,h.dying=Pc);for(const h of this.thorns)h.life=0;this.crystals.length=0;for(const h of this.impacts)h.age=1;this.hp=Math.min(100,this.hp+20),this.spawn(6.6,Math.PI,TT[n]),this.crown.start(n)}if(this.boss){this.boss.hp&&n<3&&this.time>=s+Ch&&(this.boss.hp=this.boss.warning=this.boss.intent=this.boss.dash=0,this.boss.dying=Pc,this.crown.pattern="approach",this.boss=void 0,this.chapter=Math.min(4,this.chapter+1));return}this.arrows(),this.court(t,e);const r=s-10;if(this.tick===r*60&&(this.sweepTime=s-r),this.time>=r)return;if(this.surge=Math.max(0,this.surge-te),this.flightWarning>0&&--this.flightWarning===0&&this.launchBats(),this.tick===Au[this.nextSurge]*60)if(this.nextSurge++,this.nextSurge%2)this.flightWarning=60,this.flightDirection=t>0?-1:t<0||this.random()<.5?1:-1,this.flightGap=this.z+(this.random()>.5?2:-2),this.flightOrigin=this.x-this.flightDirection*8;else{this.surge=1.7;const h=10+4*(this.nextSurge/2-1),u=this.random()*Math.PI*2;for(let f=0;f<h;f++){const d=n===1&&f%8===0,p=n>=2&&f%(n===2?5:4)===0;this.spawn(d?8.2:p?10:9,u+f*Math.PI*2/h,d?2:p?1:0)}}const o=this.nextSurge?this.time-Au[this.nextSurge-1]:1/0;this.nextSurge&&this.tick===(Au[this.nextSurge-1]+5)*60&&(this.sweepTime=2.5);const a=s-this.time,l=o>=5&&o<10||a>95&&a<=103,c=1.2+6.4*this.time/Sa[3];for(this.spawnCredit+=te*c*(l?.22:1);this.spawnCredit>=1;)this.spawnCredit--,this.spawn(8+this.random()*6,this.random()*Math.PI*2)}steer(t,e,n,s,r){const o=this.x-t.x,a=this.z-t.z,l=Math.sqrt(o*o+a*a)||.001;if(is(t.kind)){const v=this.crown.update(t,this.x,this.z,te,this.time);v&&!this.hurt&&this.hurtPlayer(12,v);const y=Qi(t.z,this.z)*ws+Qi(t.x,this.x);return t.next=this.heads[y],this.heads[y]=e,l}if(l>gc)return t.hp=0,1/0;if(this.rush&&l<wo+As[t.kind])return this.damage(t,t.hp,Math.atan2(-o,-a),6,"arc"),1/0;t.kind>=Lt&&this.prepare(t,l,s,r);const c=t.warning>ah-Ja,h=t.kind===kt?4.25:t.kind===qt?3.8:0;let u=c||l<h?0:CT[t.kind]*n/l;if(this.witch==="fern"&&u){for(const v of this.blooms)if(v.ticks<this.bloomDuration&&(t.x-v.x)**2+(t.z-v.z)**2<=Cs**2){u*=vT;break}}let f=o*u+t.pushX,d=a*u+t.pushZ;const p=Qi(t.x,this.x),_=Qi(t.z,this.z);for(let v=Math.max(0,_-1);v<=Math.min(ws-1,_+1);v++)for(let y=Math.max(0,p-1);y<=Math.min(ws-1,p+1);y++){let M=this.heads[v*ws+y];for(;M!==-1;){const b=this.foes[M];M=b.next;const w=t.x-b.x,x=t.z-b.z,S=As[t.kind]+As[b.kind]+.18,C=w*w+x*x;if(C>=S*S)continue;const A=14*(S/Math.sqrt(C+1e-4)-1);f+=w*A,d+=x*A,b.pushX-=w*A*.13,b.pushZ-=x*A*.13}}const m=t.dash>0;if(m){t.dash=Math.max(0,t.dash-te);const v=1-t.dash/hh;t.x=t.originX+(t.aimX-t.originX)*v,t.z=t.originZ+(t.aimZ-t.originZ)*v,!this.hurt&&(this.x-t.x)**2+(this.z-t.z)**2<k1**2&&this.hurtPlayer(13,"Briar charge")}else if(t.intent)t.pushX=t.pushZ=0;else if(t.flight){if(t.x+=t.flight*te*6.4,Math.abs(t.x-this.x)>gc)return t.hp=0,1/0}else t.x+=f*te,t.z+=d*te;const g=Qi(t.z,this.z)*ws+Qi(t.x,this.x);if(t.next=this.heads[g],this.heads[g]=e,c&&(t.launchX=t.x,t.launchZ=t.z),t.kind===2){if(t.cooldown-=te,t.warning>0)t.warning=Math.max(0,t.warning-te),t.warning||(t.burst=this.time),!t.warning&&!this.hurt&&(this.x-t.markX)**2+(this.z-t.markZ)**2<Qa**2&&this.hurtPlayer(12,"Pumpkin bomb");else if(l<7&&t.cooldown<=0){const v=this.time>90&&e%3===1?1.05:0;t.markX=this.x+s*v,t.markZ=this.z+r*v,t.launchX=t.x,t.launchZ=t.z,t.warning=ah,t.cooldown=6}}return!m&&!this.hurt&&l<O1+As[t.kind]&&(this.hurtPlayer(t.kind===2?7:4,t.flight?"Bat flight":LT[t.kind]),t.pushX=-o/l*14,t.pushZ=-a/l*14),l}update(t,e){if(this.ended||this.choices.length)return;if(this.atDawn){this.triumph+=te,this.lastCast=void 0;for(const h of this.impacts)h.age<1&&(h.age+=te);return}this.moving=t*t+e*e>.001;const n=yT*(1+.1*this.ranks.boots),s=t*n,r=e*n;this.x+=s*te,this.z+=r*te,this.hurt=Math.max(0,this.hurt-te),this.grace=Math.max(0,this.grace-te),this.lastCast=void 0,this.waves(s,r),this.flare.age<1&&(this.flare.age+=te);for(const h of this.links)h.age<kf&&(h.age+=te);const o=this.time/Sa[3];for(const h of this.impacts)h.age<1&&(h.age+=te);this.heads.fill(-1);let a=12,l;for(let h=0;h<oi;h++){const u=this.foes[h];if(!u.hp&&!u.dying)continue;if(u.hit=Math.max(0,u.hit-te*6),u.pushX*=.87,u.pushZ*=.87,u.dying){u.dying=Math.max(0,u.dying-te),u.x+=u.pushX*te,u.z+=u.pushZ*te;continue}const f=this.steer(u,h,1+o*.62,s,r),d=u.kind===qt&&u.intent>0&&f<4?f*.37:f;d<a&&(a=d,l=u)}const c=this.tick%Za;if(c||(this.target=l,this.casting=!!l),this.casting&&c<=Ru[this.attack]){if(this.target?.hp||(this.target=l),this.target&&(this.angle=Math.atan2(this.target.x-this.x,this.target.z-this.z)),c===Ru[this.attack]){if(this.attack===2&&this.witch==="luna"&&this.ranks.meteor&&this.target&&(this.star.x=this.target.x,this.star.z=this.target.z,this.star.age=0,this.star.nova=this.evolution==="nova"),this.attack===2)for(let h=0;h<this.ranks.afterglow;h++){const u=(h+.5)*wa*1.5;this.fire("bolt",this.angle+Math.PI+u,h+2),this.fire("bolt",this.angle+Math.PI-u,h+2)}if(this.attack===2&&this.witch==="fern")if(this.ranks.tangle){for(const u of this.foes){if(!u.hp)continue;const f=u.x-this.x,d=u.z-this.z,p=f*f+d*d;p>16||p<.04||(u.pushX-=f*2.6,u.pushZ-=d*2.6)}const h=2+2*this.ranks.tangle;for(let u=0;u<h;u++)this.fire("slice",this.angle+u*Math.PI*2/h);if(this.evolution==="thicket"){for(const u of this.blooms)if(!(u.ticks>=this.bloomDuration))for(const f of this.foes){if(!f.hp)continue;const d=f.x-u.x,p=f.z-u.z;d*d+p*p<=Cs*Cs&&this.damage(f,22+3*this.ranks.force,Math.atan2(d,p),4,"bloom")}}}else this.fire("slice",this.angle);else if(this.attack===2&&this.witch==="luna"&&this.ranks.slice)this.fire("slice",this.angle);else if(this.attack===2&&this.witch==="ember")this.fire("bolt",this.angle);else if(this.witch==="ember"){this.fire("bolt",this.angle-.075),this.fire("bolt",this.angle+.075,1);for(let h=1;h<=this.ranks.broadside;h++)this.fire("bolt",this.angle-wa*(h+1),h+1),this.fire("bolt",this.angle+wa*(h+1),h+1)}else{this.fire("bolt",this.angle);const h=this.witch==="fern"&&this.attack===1?this.ranks.seedling:this.ranks.volley;for(let u=1;u<=h;u++)this.fire("bolt",this.angle-wa*u,u),this.fire("bolt",this.angle+wa*u,u)}}}else!this.casting&&this.moving&&(this.angle=Math.atan2(t,e));if(this.hp){this.witch==="fern"?this.brambles():this.witch==="ember"&&(this.hearth(),this.grapple());for(const h of this.shots)h.id&&(this.advance(h),h.id||(h.retired=this.time));this.starfall(),this.spinBlades()}this.tick++,this.atDawn?this.casting=this.moving=!1:this.required&&!this.boss&&!this.rush&&this.collect()}}function kT(i){return!i.hp&&!i.dying}function FT(i){return!i.id}const Od=new X(2762320),OT=new X(11444966),gm=new X(6963054),Yn=new X(15777888),_i=new X(16770720),bl=new X(15524560),Ta=new X(6637186),zT=new X(14574734),V1=new X(14254635),Nc=new X(11887388),Oo=new X(3352632),BT=new P(0,1,0);function H(i,t,e,n=0,s=0,r=[0,0,0]){const o=i.clone();o.applyMatrix4(t);const a=o.attributes.position.count,l=new Float32Array(a*3),c=new Float32Array(a),h=new Float32Array(a),u=new Float32Array(a*3),f=i.attributes.position;for(let d=0;d<a;d++)l[d*3]=e.r,l[d*3+1]=e.g,l[d*3+2]=e.b,c[d]=n,h[d]=typeof s=="function"?s(f.getX(d),f.getY(d),f.getZ(d)):s,u[d*3]=r[0],u[d*3+1]=r[1],u[d*3+2]=r[2];return o.setAttribute("color",new qe(l,3)),o.setAttribute("glow",new qe(c,1)),o.setAttribute("flexWeight",new qe(h,1)),o.setAttribute("flexAxis",new qe(u,3)),o.attributes.normal||o.computeVertexNormals(),o}const Dc=new Vt,Vr=new pn,Fi=new Ti,Oi=new P,$n=new P;function z(i,t,e,n=0,s=0,r=0,o=1,a=o,l=o){return Fi.set(n,s,r),Vr.setFromEuler(Fi),Oi.set(i,t,e),$n.set(o,a,l),Dc.compose(Oi,Vr,$n)}const me=new Ll(1,8,6),je=new Ll(1,6,4),wn=new Gs(1,1,8),Qe=new jn(1,1,1,8),En=new Jn(1,1,1),ce=new yr(1);ce.setIndex(Array.from({length:ce.attributes.position.count},(i,t)=>t));function HT(){const i=[],t=new X(9014757);i.push(H(me,z(0,1.04,0,0,0,0,.47,.46,.44),t)),i.push(H(me,z(0,1.06,.24,-.38,0,0,.38,.345,.28),Od)),i.push(H(Qe,z(0,.61,0,0,0,0,.345,.53,.32),t)),i.push(H(wn,z(0,1.49,-.04,-.45,0,.22,.28,.37,.28),t)),i.push(H(En,z(-.05,1.68,-.12,.6,0,.75,.13,.13,.13),Yn,1)),i.push(H(je,z(0,.76,.38,0,0,0,.074,.09,.065),Yn,.4));for(const e of[-1,1])i.push(H(je,z(.143*e,1.15,.49,0,0,0,.062,.109,.052),_i,1)),i.push(H(je,z(.39*e,.68,.12,.36,0,.65*e,.115,.21,.14),OT,0,1,[1,0,0]));for(let e=0;e<5;e++){const n=e*Math.PI*2/5;i.push(H(je,z(.245*Math.sin(n),.385,.23*Math.cos(n),-.3,0,0,.165,.22,.16),t,0,1,[1,0,0]))}return Zi(i,!1)}function GT(){const i=[];i.push(H(me,z(0,.42,0,0,0,0,.26,.24,.22),Ta)),i.push(H(me,z(0,.72,.02,0,0,0,.22,.2,.2),Ta)),i.push(H(wn,z(-.14,1,-.02,0,0,-.3,.08,.26,.05),Ta)),i.push(H(wn,z(.14,1,-.02,0,0,.3,.08,.26,.05),Ta)),i.push(H(wn,z(-.14,.97,.02,0,0,-.3,.045,.16,.03),gm)),i.push(H(wn,z(.14,.97,.02,0,0,.3,.045,.16,.03),gm)),i.push(H(je,z(-.09,.76,.16,0,0,0,.05,.06,.04),_i,1)),i.push(H(je,z(.09,.76,.16,0,0,0,.05,.06,.04),_i,1)),i.push(H(wn,z(-.05,.6,.19,Math.PI,0,0,.02,.05,.02),bl)),i.push(H(wn,z(.05,.6,.19,Math.PI,0,0,.02,.05,.02),bl)),i.push(H(je,z(0,.56,.18,0,0,0,.045,.045,.045),Yn,2));for(const t of[-1,1]){const e=new Yo;e.moveTo(0,0),e.quadraticCurveTo(t*.25,.52,t*.62,.36),e.lineTo(t*.49,.02),e.quadraticCurveTo(t*.34,.13,t*.26,-.08),e.quadraticCurveTo(t*.16,.03,0,-.16);const n=new Qo(e,{depth:.049,bevelEnabled:!1,curveSegments:4}),s=new Uint16Array(n.attributes.position.count);for(let r=0;r<s.length;r++)s[r]=r;n.setIndex(new qe(s,1)),i.push(H(n,z(t*.16,.62,0,-.62),zT,0,r=>Math.abs(r),[0,.63,.25]))}return i.push(H(wn,z(0,.02,0,0,0,0,.1,.12,.1),Ta)),Zi(i,!1)}function VT(){const i=[];for(let e=0;e<7;e++){const n=e/7*Math.PI*2;i.push(H(me,z(Math.sin(n)*.1,1,Math.cos(n)*.1,0,n,0,.5,.58,.16),e%2===0?V1:Nc))}i.push(H(En,z(0,1.02,.48,0,0,0,.56,.16,.08),Oo)),i.push(H(En,z(-.14,1.02,.52,0,0,0,.1,.1,.03),_i,1)),i.push(H(En,z(.14,1.02,.52,0,0,0,.1,.1,.03),_i,1)),i.push(H(Qe,z(0,1.56,0,0,0,.15,.08,.22,.08),Nc)),i.push(H(En,z(0,1.74,0,.3,.6,0,.1,.1,.1),Yn,2));for(const e of[-1,1])i.push(H(Qe,z(e*.56,.62,0,0,0,e*.5,.13,.4,.13),Nc)),i.push(H(je,z(e*.74,.42,0,0,0,.14,.14,.14),Oo));i.push(H(En,z(-.86,.5,0,0,.2,0,.04,.24,.2),Yn,2));for(const e of[-1,1])i.push(H(Qe,z(e*.22,.14,0,0,0,0,.17,.3,.17),Oo));return Zi(i,!1)}function WT(){const i=[0,.12,.34,.54,.76,.84,.85,.91,.92,1],t=25,e=H(new Pn(1,1,t-1,i.length-1),z(0,0,0),Od,0,0,[0,.29,1]),{position:n,color:s,flexWeight:r}=e.attributes,o=new X(7868466),a=new X(15153749),l=new X(16758086),c=new X;for(let h=0;h<n.count;h++){const u=i[Math.floor(h/t)],f=1-2*(h%t)/(t-1),d=Math.cos(f*Math.PI*4),p=f*f;n.setXYZ(h,f*(.42+u*.32),.93-u*(.84-.18*p),-.56+.29*p-.49*u*u-.067*d*u),u>=.85&&u<=.91||p===1?c.copy(l):c.lerpColors(o,a,.39+.33*d),s.setXYZ(h,c.r,c.g,c.b),r.setX(h,u*u)}return e.computeVertexNormals(),e}function $T(){const i=[],t=new X(9048893),e=new X(15607369),n=new X(12742950),s=new X(16496972),r=new X(2166310),o=new X(5379630),a=new X(16741418),l=new jn(.39,.56,.64,10);i.push(H(l,z(0,.47,-.08),o)),i.push(H(Qe,z(0,.18,-.08,0,0,0,.57,.066,.57),n)),i.push(WT()),i.push(H(me,z(0,.82,-.36,0,0,0,.55,.15,.29),o)),i.push(H(ce,z(0,.74,-.674,0,0,0,.13,.221,.076),s)),i.push(H(ce,z(0,.74,-.725,0,0,0,.082,.137,.045),e,.31));for(const h of[-1,1])i.push(H(me,z(h*.23,.13,.11,0,h*.21,0,.22,.14,.38),Oo)),i.push(H(me,z(h*.61,.56,.06,0,0,.31*h,.19,.31,.24),o)),i.push(H(je,z(h*.71,.44,.18,0,0,0,.16,.17,.19),Od)),i.push(H(me,z(h*.6,.77,0,0,0,-.36*h,.3,.17,.35),n)),i.push(H(me,z(h*.592,.825,0,0,0,-.36*h,.289,.17,.35),t)),i.push(H(ce,z(h*.66,.97,.04,0,0,-.36*h,.12,.065,.19),s)),i.push(H(ce,z(h*.66,1.015,.04,0,0,-.36*h,.075,.052,.121),e,.35));i.push(H(je,z(0,.58,.51,0,0,0,.15,.14,.076),n)),i.push(H(ce,z(0,.58,.57,0,0,0,.083,.115,.066),e,.4));for(let h=0;h<9;h++){const u=h*2*Math.PI/9;i.push(H(me,z(Math.sin(u)*.27,1.1,Math.cos(u)*.27,0,u,0,.24,.46,.3),h%2?V1:Nc))}i.push(H(me,z(0,1.16,.443,-.32,0,0,.498,.3,.225),r));for(const h of[-1,1])i.push(H(je,z(h*.196,1.24,.62,-.33,h*.34,h*.4,.087,.138,.059),a,.63)),i.push(H(ce,z(h*.196,1.26,.66,-.33,h*.34,h*.4,.061,.102,.05),_i,.42)),i.push(H(En,z(h*.204,1.377,.565,-.42,h*.33,h*.33,.355,.066,.11),n));i.push(H(Qe,z(0,1.538,-.065,0,0,0,.464,.155,.464),n)),i.push(H(Qe,z(0,1.488,-.065,0,0,0,.473,.044,.473),s)),i.push(H(me,z(0,1.623,-.065,0,0,0,.414,.234,.414),t));const c=new Vt;for(let h=0;h<8;h++){c.makeRotationY(h*Math.PI/4).setPosition(0,0,-.065);const u=h%2===0,f=u?.286:.155;i.push(H(ce,z(0,1.64,.41,.28,0,0,.173,f,.096).premultiply(c),s)),u&&(i.push(H(ce,z(0,1.65,.495,.28,0,0,.084,.131,.042).premultiply(c),e,.32)),i.push(H(je,z(0,1.9,.486,0,0,0,.047).premultiply(c),_i,.13)))}return i.push(H(ce,z(0,1.882,-.065,0,0,0,.123,.205,.123),s)),Zi(i,!1).scale(1.78,1.78,1.78)}function XT(){const i=[],t=new X(4347543),e=new X(7445734),n=new X(4863791),s=new X(13605442),r=new X(16043654),o=new X(15350084),a=new X(11871293),l=new X(13497343);i.push(H(me,z(0,.56,-.12,.08,0,0,.4,.4,.56),t)),i.push(H(me,z(0,.46,-.62,0,0,0,.27,.3,.26),t)),i.push(H(me,z(0,.66,.36,0,0,0,.4,.37,.3),e)),i.push(H(me,z(0,.84,.58,-.15,0,0,.26,.27,.27),t)),i.push(H(me,z(0,.96,.9,-.08,0,0,.27,.25,.3),t)),i.push(H(me,z(0,.86,1.16,-.05,0,0,.16,.14,.18),n)),i.push(H(En,z(0,1,1.08,-.05,0,0,.28,.09,.07),e));for(const h of[-1,1])i.push(H(je,z(h*.13,.98,1.1,0,0,0,.046,.042,.03),l,1.3));const c=new vr(.24,.088,6,14,Math.PI*1.3);for(const h of[-1,1])i.push(H(c,z(h*.33,1.06,.8,.22,h>0?Math.PI:0,0,1,1,1),s)),i.push(H(je,z(h*.33,1.06,.8,0,0,0,.065,.065,.065),r,.4));for(const h of[-1,1])i.push(H(Qe,z(h*.24,.17,.42,0,0,0,.11,.34,.11),t)),i.push(H(En,z(h*.24,0,.47,0,0,0,.11,.06,.15),Oo)),i.push(H(Qe,z(h*.26,.16,-.48,0,0,0,.13,.32,.13),t)),i.push(H(En,z(h*.26,0,-.48,0,0,0,.12,.06,.16),Oo));for(const h of[-1,1])i.push(H(En,z(h*.32,.72,.1,.2,h*.95,0,.095,.05,.42),o,0,(u,f,d)=>Math.max(0,d+.5),[.15,.55,0])),i.push(H(En,z(h*.46,.62,-.08,.3,h*1.3,0,.08,.045,.3),a,0,(u,f,d)=>Math.max(0,d+.5),[.2,.5,0]));return i.push(H(je,z(0,.82,.46,0,0,0,.075,.075,.075),s,.4)),Zi(i,!1)}function qT(){const i=[],t=new X(14960483),e=new X(9709634),n=new X(15760478),s=new X(16757145),r=new X(2560025),o=new X(16508584),a=new X(16769218);i.push(H(me,z(0,.98,0,0,0,0,.3,.38,.27),t)),i.push(H(Qe,z(0,.55,0,0,0,0,.27,.48,.25),t)),i.push(H(me,z(0,1.21,.14,-.28,0,0,.24,.22,.2),r));for(const h of[-1,1])i.push(H(je,z(h*.085,1.21,.31,0,0,0,.046,.058,.036),a,1.4));i.push(H(me,z(0,1.26,0,0,0,0,.27,.055,.24),n)),i.push(H(wn,z(0,1.4,-.07,-.4,0,.14,.16,.2,.16),n));const l=new vr(.17,.024,5,10,Math.PI*1.3);i.push(H(l,z(.03,1.44,-.24,.9,.3,.5,1,1,1),s,.35,1,[.4,.5,.15]));for(const h of[-1,1])i.push(H(wn,z(h*.3,.98,0,0,0,h*.35,.045,.12,.045),n));for(const h of[-1,1])i.push(H(Qe,z(.17+h*.07,.72,.1,.3,0,h*.3-.3,.048,.26,.048),t)),i.push(H(je,z(.17+h*.03,.54,.4,0,0,0,.048,.048,.048),n));const c=new vr(.32,.04,6,14,Math.PI);i.push(H(c,z(.17,.54,.44,0,0,Math.PI/2+.2,1,1,1),o,.6)),i.push(H(En,z(.2,.54,.42,0,0,.2,.013,.32,.013),o,.4));for(let h=0;h<4;h++){const u=h*Math.PI*2/4+.4;i.push(H(je,z(.2*Math.sin(u),.33,.18*Math.cos(u),-.3,0,0,.14,.19,.13),h%2===0?t:e,0,1,[1,0,0]))}return Zi(i,!1)}function ZT(){const i=[],t=new X(5618336),e=new X(1851987),n=new X(6874301),s=new X(2591608),r=new X(12751407),o=new X(15912318),a=new X(13483936);i.push(H(me,z(0,1.22,0,0,0,0,.36,.56,.33),t)),i.push(H(Qe,z(0,.6,0,0,0,0,.4,.72,.36),t)),i.push(H(me,z(0,1.66,.16,-.3,0,0,.27,.25,.22),e));for(const h of[-1,1])i.push(H(je,z(h*.085,1.64,.3,0,0,0,.04,.05,.03),a,1.3));const l=new vr(.32,.054,5,10,Math.PI*.53);for(const h of[-1,1])i.push(H(l,z(h*.17,2.01,.08,.1,0,h>0?-Math.PI/2:Math.PI,1,1,1),a,.23)),i.push(H(wn,z(h*.487,2.09,.08,0,0,h*.21,.06,.26,.06),a,.27)),i.push(H(wn,z(h*.51,1.97,.08,0,0,-h*.77,.051,.25,.05),a,.27));i.push(H(Qe,z(.24,1.02,.2,0,0,.2,.032,.2,.032),r));const c=new jn(.1,.28,.38,10);i.push(H(c,z(.27,.74,.24,0,0,.2,1,1,1),r)),i.push(H(new vr(.28,.034,6,12),z(.27,.56,.24,Math.PI/2,0,.2,1,1,1),o,.6)),i.push(H(me,z(.27,.45,.24,0,0,0,.062,.062,.062),o,.65));for(const[h,u,f]of[[-.58,n,0],[-.44,s,.1],[.46,n,.05],[.6,s,-.05]])i.push(H(En,z(h,1.42+f,-.05,.35,0,-h*.3,.1,.05,.4),u,0,(d,p,_)=>Math.max(0,_+.5),[.15,.6,0]));for(let h=0;h<3;h++){const u=h*Math.PI*2/3,f=.5;i.push(H(Qe,z(f*Math.sin(u),1,f*Math.cos(u),0,0,0,.035,.12,.035),a,0,1,[0,.5,0])),i.push(H(wn,z(f*Math.sin(u),1.1,f*Math.cos(u),0,0,0,.03,.08,.03),_i,1.4,1,[0,.5,0]))}for(let h=0;h<5;h++){const u=h*Math.PI*2/5;i.push(H(je,z(.28*Math.sin(u),.26,.26*Math.cos(u),-.3,0,0,.19,.24,.18),t,0,1,[1,0,0]))}return Zi(i,!1)}function Ea(i,t,e,n,s,r){const o=z(t,e,n,-.83,0,r,s).clone(),a=new X(14688600),l=new X(16745107);for(let c=0;c<5;c++){const h=c*Math.PI*.4;i.push(H(je,z(Math.sin(h)*.53,Math.cos(h)*.53,0,.25,0,-h,.47,.55,.29).premultiply(o),a,.12)),i.push(H(ce,z(Math.sin(h+.4)*.32,Math.cos(h+.4)*.32,.23,-.1,0,-h,.32,.51,.22).premultiply(o),l,.15))}i.push(H(je,z(0,0,.43,0,0,0,.31).premultiply(o),_i,.48))}function YT(){const i=[],t=new X(5841997),e=new X(11024742),n=new X(4425859),s=new X(3174760),r=new X(2494257),o=new X(16730466),a=new X(16759975),l=new jn(.24,.6,.74,10);i.push(H(l,z(0,.61,-.07),t));for(let c=0;c<8;c++){const h=c*Math.PI/4,u=new Vt().makeRotationY(h).setPosition(0,0,-.07);i.push(H(me,z(0,.49,.46,-.45,0,-.12,.239,.44,.132).premultiply(u),c%2?e:t)),i.push(H(ce,z(0,.35,.644,-.33,0,0,.079,.17,.055).premultiply(u),c%2?a:Yn,.2)),i.push(H(ce,z(0,.91,.42,.95,0,.34,.18,.31,.085).premultiply(u),n))}i.push(H(me,z(0,1.26,-.02,0,0,0,.56,.51,.52),e)),i.push(H(me,z(0,1.34,.292,-.49,0,0,.48,.37,.3),a)),i.push(H(me,z(0,1.347,.35,-.49,0,0,.436,.333,.287),r)),i.push(H(ce,z(0,1.59,.538,-.65,0,0,.086,.133,.065),Yn,.25)),i.push(H(ce,z(0,.92,.55,-.31,0,0,.18,.209,.075),Yn)),i.push(H(ce,z(0,.935,.6,-.31,0,0,.125,.17,.062),o,.36));for(const c of[-1,1]){i.push(H(je,z(c*.159,1.43,.606,-.56,c*.18,c*.26,.078,.131,.052),o,.8)),i.push(H(ce,z(c*.159,1.454,.648,-.55,0,c*.24,.053,.095,.038),_i,.35));const h=new Pg([new P(.36*c,.92,.04),new P(.79*c,.63,.13),new P(1.03*c,.83,.23),new P(1.06*c,1.21,.26),new P(.87*c,1.36,.38),new P(.771*c,1.2,.45)]);i.push(H(new Sd(h,16,.075,6),z(0,0,0),s)),i.push(H(ce,z(1.14*c,1.17,.27,-.38,0,-c*.85,.093,.2,.08),n)),i.push(H(wn,z(.94*c,.62,.21,0,0,c*2.67,.091,.26,.091),bl)),i.push(H(ce,z(.56*c,1.65,-.195,0,0,-c*.85,.119,.493,.139),n)),i.push(H(ce,z(.57*c,1.66,-.072,0,0,-c*.85,.047,.41,.046),Yn)),i.push(H(wn,z(.61*c,1.926,-.14,-.16,0,-c*.22,.092,.49,.09),bl)),i.push(H(wn,z(.87*c,1.938,-.18,0,0,-c*.51,.065,.345,.072),_i)),Ea(i,.79*c,1.166,.43,.19,c*.73),Ea(i,.47*c,1.59,-.2,.22,c*.51)}return Ea(i,-.146,1.76,.105,.3,.45),Ea(i,.214,1.698,.126,.182,-.74),Ea(i,0,1.316,-.487,.287,-.22),Zi(i,!1)}function KT(){const i=[],t=new X(4277087),e=new X(1972784),n=new X(7566746),s=new X(12345650),r=new X(16140310),o=new X(16756022),a=new X(16360513);i.push(H(me,z(0,.85,-.04,0,0,0,.62,.59,.45),e)),i.push(H(Qe,z(0,.63,0,0,0,0,.53,.18,.39),s)),i.push(H(Qe,z(0,.67,0,0,0,0,.54,.046,.4),a)),i.push(H(me,z(0,1.02,.211,0,0,0,.586,.346,.37),n)),i.push(H(ce,z(0,.938,.563,-.2,0,0,.327,.336,.1),s)),i.push(H(ce,z(0,.938,.608,-.2,0,0,.18,.23,.078),o,.58));for(const[l,c,h,u,f]of[[1.396,.423,.324,e,0],[1.535,.44,.112,r,.76],[1.627,.473,.11,s,0],[1.688,.473,.052,a,.065]])i.push(H(Qe,z(0,l,.115,-.25,0,0,c,h,c),u,f));i.push(H(me,z(0,1.695,.093,0,0,0,.463,.301,.43),t)),i.push(H(me,z(0,1.581,.476,-.55,0,0,.438,.276,.193),e));for(const l of[-1,1]){i.push(H(En,z(.19*l,1.666,.63,-.45,.35*l,l*.24,.28,.116,.08),o,.7)),i.push(H(En,z(.19*l,1.761,.574,-.45,.35*l,l*.24,.403,.094,.08),a)),i.push(H(me,z(.302*l,.291,0,0,0,.11*l,.25,.33,.268),t)),i.push(H(me,z(.326*l,.145,.141,0,-.23*l,0,.277,.16,.365),e)),i.push(H(En,z(.326*l,.193,.35,-.22,-.23*l,0,.38,.09,.25),s)),i.push(H(Qe,z(.739*l,.956,0,0,0,.19*l,.234,.86,.23),t));for(const[h,u,f]of[[1.19,.436,e],[1.254,.444,a],[1.352,.425,n],[1.406,.39,t]])i.push(H(me,z(.701*l,h,0,0,0,-.21*l,u,.203,u*1.1),f));i.push(H(ce,z(.725*l,1.619,.074,-.27,0,-l*.15,.157,.082,.219),a)),i.push(H(wn,z(.966*l,1.53,-.155,-.29,0,-.68*l,.12,.46,.12),bl));const c=z(.881*l,.629,.307,-.63,0,-.09*l).clone();for(const[h,u,f,d,p]of[[0,.76,.327,e,0],[-.27,.21,.346,n,0],[.28,.123,.378,s,0],[.21,.063,.37,a,0],[-.13,.083,.33,r,.75]])i.push(H(Qe,z(0,h,0,0,0,0,f,u,f).premultiply(c),d,p));for(const h of[-.14,0,.14])i.push(H(En,z(h,.046,.311,0,0,0,.069,.19,.067).premultiply(c),o,.27));i.push(H(Qe,z(l*.434,1.254,-.401,0,0,-l*.13,.15,.917,.15),s)),i.push(H(Qe,z(l*.49,1.674,-.401,0,0,-l*.13,.181,.13,.183),e)),i.push(H(Qe,z(l*.5,1.74,-.401,0,0,-l*.13,.124,.035,.124),o,.37))}i.push(H(ce,z(0,1.649,.672,-.48,0,0,.116,.289,.076),s));for(let l=-2;l<=2;l++){const c=.023+l*.153,h=1.958-.028*l*l;i.push(H(ce,z(0,h,c,-.63+l*.18,0,0,.143,.305,.143),r,.1)),i.push(H(ce,z(0,h+.075,c-.03,-.63+l*.18,0,0,.09,.245,.132),o,.11))}return Zi(i,!1)}function QT(){const i=[],t=new X(1415069),e=new X(1462904),n=new X(1122365),s=new X(11337715),r=new X(4646362),o=new X(16762233);i.push(H(new jn(.215,.413,1.18,10),z(0,.9,-.04),e));for(let l=0;l<8;l++){const c=l*Math.PI/4,h=new Vt().makeRotationY(c).setPosition(0,0,-.04),u=l%2===0;i.push(H(ce,z(0,.75,.328,-.205,0,0,.203,u?.73:.585,.114).premultiply(h),u?t:e,0,.5,[1,0,0])),i.push(H(ce,z(0,.54,.488,-.24,0,0,.08,u?.23:.123,.055).premultiply(h),u?r:_i,.14,.5,[1,0,0]))}const a=new vr(.81,.047,6,32);i.push(H(a,z(0,1.627,-.314,-.74),Yn,.14));for(let l=0;l<13;l++){const c=(l-6)*Math.PI/10,h=l%2?.131:.225;i.push(H(ce,z(.883*Math.sin(c),1.627+.652*Math.cos(c),-.314-.595*Math.cos(c),-.74,0,-c,.058,h,.056),l%2?s:Yn,.22))}i.push(H(me,z(0,1.553,0,0,0,0,.509,.595,.493),t)),i.push(H(me,z(0,1.667,.288,-.64,0,0,.428,.445,.261),s)),i.push(H(me,z(0,1.67,.335,-.64,0,0,.374,.391,.24),n)),i.push(H(ce,z(0,1.958,.41,-.74,0,0,.143,.219,.108),Yn)),i.push(H(ce,z(0,1.998,.485,-.74,0,0,.08,.119,.072),r,.3)),i.push(H(ce,z(0,1.151,.447,-.43,0,0,.155,.265,.098),Yn)),i.push(H(ce,z(0,1.18,.516,-.43,0,0,.107,.2,.05),s,.19));for(const l of[-1,1]){i.push(H(ce,z(l*.143,1.759,.552,-.55,0,l*.17,.066,.154,.067),r,.48)),i.push(H(ce,z(l*.14,1.622,.586,-.35,0,0,.039,.076,.043),_i,.25)),i.push(H(ce,z(l*.456,1.251,.008,.213,0,l*.278,.207,.857,.222),t,.02,.49,[l,0,0])),i.push(H(ce,z(l*.613,1.28,.031,.094,0,l*.631,.095,.536,.2),r,.02,.24,[0,1,0]));for(let c=0;c<2;c++){const h=z(l*(c?.842:.684),c?1.047:.9,c?.429:-.484,0,0,0,c?1:.74).clone();i.push(H(ce,z(0,0,0,0,0,0,.196,.376,.178).premultiply(h),o,.37,1,[0,.32,0]));for(const u of[-1,1])i.push(H(wn,z(0,u*.26,0,u>0?0:Math.PI,0,0,.186,.226,.17).premultiply(h),e,.07,1,[0,.32,0]));i.push(H(Qe,z(0,.166,0,0,0,0,.199,.058,.193).premultiply(h),Yn,.18,1,[0,.32,0])),i.push(H(ce,z(0,-.425,0,0,0,0,.061,.14,.063).premultiply(h),r,.34,1,[0,.32,0]))}}return Zi(i,!1)}const W1=[HT,GT,VT,$T,XT,qT,ZT,YT,KT,QT],_m=[{bobRate:1.6,bobAmp:.1,breatheRate:1.6,breatheAmp:.05,flexRate:1.6,flexAmp:.22},{bobRate:9,bobAmp:.06,breatheRate:2.4,breatheAmp:.03,flexRate:9,flexAmp:.9},{bobRate:1.1,bobAmp:.03,breatheRate:1.1,breatheAmp:.04,flexRate:0,flexAmp:0},{bobRate:2.2,bobAmp:.09,breatheRate:2.2,breatheAmp:.03,flexRate:3.6,flexAmp:.12},{bobRate:3.2,bobAmp:.045,breatheRate:3.2,breatheAmp:.02,flexRate:5,flexAmp:.4},{bobRate:1.8,bobAmp:.12,breatheRate:1.8,breatheAmp:.05,flexRate:2.2,flexAmp:.32},{bobRate:1.3,bobAmp:.14,breatheRate:1.3,breatheAmp:.045,flexRate:1.7,flexAmp:.45},{bobRate:1.2,bobAmp:.1,breatheRate:1.2,breatheAmp:.04,flexRate:2,flexAmp:.3},{bobRate:.9,bobAmp:.025,breatheRate:.9,breatheAmp:.025,flexRate:1.4,flexAmp:.18},{bobRate:1,bobAmp:.12,breatheRate:1,breatheAmp:.035,flexRate:1.3,flexAmp:.4}],JT=.042,$1=`
attribute vec3 anim;
attribute float flexWeight;
attribute vec3 flexAxis;
attribute float glow;
varying float vHit;
varying float vDeath;
varying float vGlow;
uniform float flexRate;
uniform float flexAmp;
`,X1=`
float wave = sin(anim.x * flexRate + flexWeight * 6.2831) * flexAmp;
transformed += flexAxis * flexWeight * wave;
vHit = anim.y;
vDeath = anim.z;
vGlow = glow;
`,q1=`
varying float vHit;
varying float vDeath;
varying float vGlow;
`,Z1=`
if (vDeath > 0.001) {
  float hash = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  if (hash < vDeath) discard;
}
`;function jT(i){const t=new jc({vertexColors:!0});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,y1),e.uniforms.flexRate={value:i.flexRate},e.uniforms.flexAmp={value:i.flexAmp},e.vertexShader=e.vertexShader.replace("#include <common>",`${$1}
#include <common>`).replace("#include <begin_vertex>",`#include <begin_vertex>
${X1}`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`${q1}
${b1}
#include <common>`).replace("#include <opaque_fragment>",`outgoingLight += reflectedSpell(-vViewPosition + normal * .16) * (.14 + .42 * diffuseColor.rgb);
         #include <opaque_fragment>`).replace("#include <dithering_fragment>",`
        float flash = smoothstep(0.42, 1.0, vHit);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0,0.78,0.53), flash * 0.38);
        gl_FragColor.rgb += gl_FragColor.rgb * vGlow * 1.6;
        ${Z1}
        #include <dithering_fragment>`)},t.customProgramCacheKey=()=>"horde-body",t}function tE(i){const t=new mn({color:1182750,side:Xn});return t.onBeforeCompile=e=>{e.uniforms.flexRate={value:i.flexRate},e.uniforms.flexAmp={value:i.flexAmp},e.vertexShader=e.vertexShader.replace("#include <common>",`${$1}
#include <common>`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += normal * ${JT};
${X1}`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`${q1}
#include <common>`).replace("#include <dithering_fragment>",`
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.,0.64,0.26), smoothstep(0.12,0.86,vHit));
        ${Z1}
        #include <dithering_fragment>`)},t.customProgramCacheKey=()=>"horde-outline",t}function ja(i,t){t&&(i.clearUpdateRanges(),i.addUpdateRange(0,t*i.itemSize),i.needsUpdate=!0)}function eE(i,t,e){const{age:n,pattern:s}=i,r=se.smoothstep;if(i.transition){const o=Math.sin(Math.PI*i.transition/Rh);Oi.y+=.36*o,Fi.set(-.1*o,t,0,"YXZ")}else if(s==="charge"){const o=r(n,0,Qn-.15),a=r(n,Qn-.15,Qn+.06),l=a*(1-r(n-Qn,ta*.56,ta)),c=o*(1-a);$n.y*=1-.18*c,$n.z*=1+.14*l,Oi.y+=.16*l,Fi.set(-.13*c+.29*l,t,0,"YXZ")}else if(s==="wheel"){const o=r(n,0,ss)*(1-r(n,ss,ss+.45)),a=r(n,ss-.32,ss+.37);Oi.y+=.38*o,Fi.set(0,t+2*Math.PI*a,.08*o,"YXZ")}else if(s==="slam"||e-i.slamBurst<.4){const o=s==="slam"?n-ea:e-i.slamBurst,a=r(o,-ea,-.14)*(1-r(o,-.14,0)),l=r(o,-.14,0)*(1-r(o,0,.31));$n.y*=1-.3*a+.22*l,$n.x*=1+.12*a,$n.z*=1+.12*a,Oi.y-=.22*l,Fi.set(0,t,0,"YXZ")}else return;Vr.setFromEuler(Fi)}class nE extends Kn{rays=[];constructor(){super(),this.rotation.x=-Math.PI/4;const t=new aa().load(_T);t.colorSpace=We;const e=new mn({map:t,transparent:!0,depthTest:!1,depthWrite:!1});for(let n=0;n<2;n++){const s=new Pn(1,.8);s.translate(.5,n?-.16:.26,0);const r=s.getAttribute("uv");for(let o=0;o<r.count;o++)r.setY(o,(r.getY(o)+1-n)*.5);for(let o=0;o<2;o++){const a=new Te(s,e);a.renderOrder=n?1.4:1.5,this.add(a),this.rays.push(a)}}}pose(t,e,n,s){this.visible=!0,this.position.set(0,1.91,-.15).applyMatrix4(t);const r=se.smoothstep(1-e.transition/Rh,.12,.75),o=e.phase===3?r:0,a=e.pattern==="charge"?se.smoothstep(e.age,0,Qn)*(1-se.smoothstep(e.age,Qn,Qn+ta)):0,l=Math.sin(n*3.3)*.05;for(let c=0;c<this.rays.length;c++){const h=this.rays[c],u=c%2?1:-1,f=c>=2,d=f?o:e.phase===2?r:1;if(h.visible=d>0,!h.visible)continue;const p=(1-s)*d*(f?2.32:2.04+.53*o);h.scale.set(p*u,p,1),h.rotation.z=u*(l+.29*a+.52*(1-d)+(f?-.16:-.05+.14*o))}}}class iE{body;outline;mantle;animArray=new Float32Array(oi*3);animAttr;count=0;constructor(t){const e=W1[t]();t===Lt&&e.scale(1.18,1.23,1),t===kt&&e.scale(1.44,1.26,1.32),t===qt&&e.scale(1.22,1.14,1.22),t===Ud&&e.scale(1.51,1.54,1.51),t===kd&&e.scale(1.53,1.49,1.53),t===Fd&&e.scale(1.52,1.43,1.52);const n=_m[t];if(this.body=new Zo(e,jT(n),oi),this.body.instanceMatrix.setUsage($o),this.outline=new Zo(e,tE(n),0),t===Dd&&(this.mantle=new nE),is(t))for(const s of[this.body,this.outline]){const r=s.material;r.transparent=!0,r.blending=Gi,s.renderOrder=2}this.body.count=0,this.outline.count=0,this.body.frustumCulled=!1,this.outline.frustumCulled=!1,this.animAttr=new qo(this.animArray,3),this.animAttr.setUsage($o),e.setAttribute("anim",this.animAttr),this.outline.instanceMatrix=this.body.instanceMatrix}begin(){this.count=0,this.mantle&&(this.mantle.visible=!1)}add(t,e,n,s,r){const{x:o,z:a,hit:l}=t,c=_m[t.kind],h=this.count++,u=Math.sin(n*c.bobRate)*c.bobAmp,f=Math.sin(n*c.breatheRate)*c.breatheAmp,d=is(t.kind)?l*.28:l,p=1-.25*d,_=1+.14*d,m=s*.35,g=Math.max(1e-4,(1+f)*p*Math.pow(1-s,1.6)),v=Math.max(1e-4,(1-f*.5)*_*Math.pow(1-s,.6));if(Oi.set(o,u-m,a),Vr.setFromAxisAngle(BT,e),$n.set(v,g,v),is(t.kind)&&!s){const y=r.time-r.bossArrival;if(y<.6){const M=se.smoothstep(y,0,.4),b=se.smoothstep(y,.4,.6);$n.y*=.18+.92*M-.1*b,$n.x*=.62+.38*M,$n.z*=.62+.38*M}eE(r.crown,e,r.time)}if(t.kind>=Lt&&t.kind<=qt&&!s){const y=Math.max(0,1-(r.time-t.released)/.24);if(t.kind===Lt){const M=t.intent?1-t.intent/lh:0;$n.y*=1-.25*M,$n.z*=1+.21*y,Oi.y+=.13*Math.sin(Math.PI*t.dash/hh),Fi.set(.19*M,e,0,"YXZ"),Vr.setFromEuler(Fi)}else if(t.kind===kt){const M=t.intent?1-t.intent/ch:0;Fi.set(.2*y-.16*M,e,.23*M,"YXZ"),Vr.setFromEuler(Fi),Oi.y+=.17*M}else{const M=t.intent?1-t.intent/Ph:y;Oi.y+=.42*M,$n.y*=1+.1*M}}Dc.compose(Oi,Vr,$n),this.body.setMatrixAt(h,Dc),this.mantle&&r.crown.phase>=2&&this.mantle.pose(Dc,r.crown,r.time,s),this.animArray[h*3]=n,this.animArray[h*3+1]=l,this.animArray[h*3+2]=s}finish(){this.body.count=this.count,this.outline.count=this.count,ja(this.body.instanceMatrix,this.count),ja(this.animAttr,this.count)}}class sE extends Kn{batches;constructor(){super(),this.batches=W1.map((t,e)=>new iE(e));for(const t of this.batches)this.add(t.outline,t.body),t.mantle&&this.add(t.mantle)}begin(){for(const t of this.batches)t.begin()}addFoe(t,e,n,s,r){this.batches[t.kind].add(t,e,n,s,r)}finish(){for(const t of this.batches)t.finish()}}const tl=2*Math.PI,zd=5,vm=Math.cos(tl/zd),xm=Math.sin(tl/zd),rE=`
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
  }`,oE=`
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
  }`,aE=`
  varying vec4 ink;
  varying vec2 falloff;
  void main() {
    float t = max(0.,1. - dot(falloff,falloff));
    gl_FragColor = vec4(ink.rgb,ink.a*t*t*t);
  }`;function Mo(i,t){return new qe(i,t,!(i instanceof Float32Array)).setUsage($o)}function Lu(i,t){i.clearUpdateRanges(),i.addUpdateRange(0,t*i.itemSize),i.needsUpdate=!0}class _c extends Te{points;pigment;falloff;count=0;constructor(t,e,n){super(new Ye,new ti({vertexShader:rE,fragmentShader:e===Gi?oE:aE,uniforms:{key:{value:new P}},transparent:!0,side:yi,forceSinglePass:!0,depthWrite:e===Gi,blending:e})),this.renderOrder=n,this.frustumCulled=!1;const s=t*3;this.points=Mo(new Float32Array(s*3),3),this.pigment=Mo(new Uint8Array(s*4),4),e!==Gi&&(this.falloff=Mo(new Int8Array(s*2),2)),this.bindStreams()}bindStreams(){this.geometry.setAttribute("position",this.points),this.geometry.setAttribute("paint",this.pigment),this.falloff&&this.geometry.setAttribute("uv",this.falloff)}expand(){this.geometry.dispose();const t=new Float32Array(this.count*6),e=new Uint8Array(this.count*8);if(t.set(this.points.array),e.set(this.pigment.array),this.points=Mo(t,3),this.pigment=Mo(e,4),this.falloff){const n=new Int8Array(this.count*4);n.set(this.falloff.array),this.falloff=Mo(n,2)}this.bindStreams()}point(t,e,n,s,r,o=0,a=0){this.count===this.points.count&&this.expand();const l=this.count++;this.points.setXYZ(l,t,e,n);const c=this.pigment.array,h=l*4;c[h]=s>>>16,c[h+1]=s>>>8,c[h+2]=s,c[h+3]=Math.round(255*Math.min(1,Math.max(0,r))),this.falloff&&this.falloff.setXY(l,o,a)}strip(t,e,n,s,r,o,a,l,c,h,u,f,d,p,_=0){this.point(t-s,e-r,n-o,d,p,-1,-_),this.point(t+s,e+r,n+o,d,p,1,-_),this.point(a-h,l-u,c-f,d,p,-1,_),this.point(a-h,l-u,c-f,d,p,-1,_),this.point(t+s,e+r,n+o,d,p,1,-_),this.point(a+h,l+u,c+f,d,p,1,_)}finish(){this.visible=this.count>0,this.visible&&(this.geometry.setDrawRange(0,this.count),Lu(this.points,this.count),Lu(this.pigment,this.count),this.falloff&&Lu(this.falloff,this.count),this.count=0)}}class lE extends Kn{facets=new _c(4096,Gi,11);gleams=new _c(3072,Ps,12);ground=new _c(256,Ps,.5);haze=new _c(1024,Po,11.5);across=new P;viewUp=new P;toward=new P;centerX=0;centerZ=0;extentX=0;extentZ=0;energy=1;constructor(){super(),this.add(this.ground,this.haze,this.facets,this.gleams)}begin(t,e,n){cT(e,n),this.centerX=e,this.centerZ=n,this.extentX=t.right,this.extentZ=t.top*Math.SQRT2+5,this.across.set(1,0,0).applyQuaternion(t.quaternion),this.viewUp.set(0,1,0).applyQuaternion(t.quaternion),this.toward.set(0,0,1).applyQuaternion(t.quaternion);const s=this.facets.material.uniforms.key.value;s.set(-1,2,1).normalize(),s.set(s.dot(this.across),s.dot(this.viewUp),s.dot(this.toward)),this.energy=1}inView(t,e,n){return Math.abs(t-this.centerX)<this.extentX+n&&Math.abs(e-this.centerZ)<this.extentZ+n}finish(){this.ground.finish(),this.haze.finish(),this.facets.finish(),this.gleams.finish()}facet(t,e,n,s,r,o,a,l,c,h,u=0){const f=u*this.energy;this.facets.point(t,e,n,h,f),this.facets.point(s,r,o,h,f),this.facets.point(a,l,c,h,f)}veil(t,e,n,s,r,o,a,l,c,h,u){const f=u*this.energy;f<.002||(this.haze.point(t,e,n,h,f),this.haze.point(s,r,o,h,f),this.haze.point(a,l,c,h,f))}rod(t,e,n,s,r,o,a,l,c,h=0){this.section(t,e,n,s,r,o,a,l,!1,c,h)}shard(t,e,n,s,r,o,a,l,c=0){this.section(t,e,n,s,r,o,a,a,!0,l,c)}section(t,e,n,s,r,o,a,l,c,h,u){const f=s-t,d=r-e,p=o-n,_=Math.sqrt(f*f+p*p),m=Math.sqrt(_*_+d*d);if(m<1e-4||Math.max(a,l)<1e-4)return;const g=_?p/_:1,v=_?-f/_:0,y=d*v/m,M=_/m,b=-d*g/m;let w=1,x=0;const S=c?t+f*.58:t,C=c?e+d*.58:e,A=c?n+p*.58:n;let N=S+a*g,U=C,O=A+a*v,I=s+l*g,B=r,q=o+l*v;for(let $=0;$<zd;$++){const ot=w*vm-x*xm;x=x*vm+w*xm,w=ot;const Y=g*w+y*x,nt=M*x,rt=v*w+b*x,Ct=S+Y*a,Ot=C+nt*a,K=A+rt*a;if(c)this.facet(t,e,n,N,U,O,Ct,Ot,K,h,u),this.facet(s,r,o,Ct,Ot,K,N,U,O,h,u);else{const bt=s+Y*l,Pt=r+nt*l,Gt=o+rt*l;a>0&&this.facet(N,U,O,Ct,Ot,K,I,B,q,h,u),l>0&&this.facet(I,B,q,Ct,Ot,K,bt,Pt,Gt,h,u),I=bt,B=Pt,q=Gt}N=Ct,U=Ot,O=K}}gem(t,e,n,s,r,o,a,l=0,c=0){const h=Math.cos(l),u=Math.sin(l);let f=t+h*s,d=n+u*s,p=t+.78*h*s,_=n+.78*u*s;const m=e-.19*r,g=e+.56*r;for(let v=1;v<=7;v++){const y=v*tl/7,M=s*Math.cos(y),b=o*Math.sin(y),w=t+h*M-u*b,x=n+u*M+h*b,S=t+.78*(w-t),C=n+.78*(x-n);this.facet(t,e-r,n,f,m,d,w,m,x,a,c),this.facet(w,m,x,f,m,d,p,g,_,a,c),this.facet(w,m,x,S,g,C,p,g,_,a,c),this.facet(t,e+r,n,p,g,_,S,g,C,a,c),f=w,d=x,p=S,_=C}}flower(t,e,n,s,r=0){for(let o=0;o<5;o++){const a=r+tl*o/5,l=Math.cos(a)*s,c=Math.sin(a)*s,h=t+l*.59,u=n+c*.59,f=e+s*.38,d=h-c*.37,p=u+l*.37,_=h+c*.37,m=u-l*.37,g=e+s*.14,v=e+s*.42;this.facet(t,e,n,d,f,p,h,g,u,16750199,.63),this.facet(t,e,n,h,g,u,_,f,m,16760459,.75),this.facet(t+l,v,n+c,d,f,p,h,g,u,16772532,.74),this.facet(t+l,v,n+c,h,g,u,_,f,m,16775393,.78)}this.gem(t,e+.36*s,n,.32*s,.33*s,.32*s,16760110,r,.61)}beam(t,e,n,s,r,o,a,l,c,h=1){const u=h*this.energy;if(u<.002)return;const f=s-t,d=r-e,p=o-n,_=this.toward,m=d*_.z-p*_.y,g=p*_.x-f*_.z,v=f*_.y-d*_.x,y=Math.sqrt(m*m+g*g+v*v);if(y<1e-4)return;const M=a*1.45/y,b=l*1.45/y;this.gleams.strip(t,e,n,m*M,g*M,v*M,s,r,o,m*b,g*b,v*b,c,u)}halo(t,e,n,s,r,o,a){if(r<=0||a<=0)return;const l=this.across,c=this.viewUp,h=l.x*r,u=l.y*r,f=l.z*r;t.strip(e-c.x*r,n-c.y*r,s-c.z*r,h,u,f,e+c.x*r,n+c.y*r,s+c.z*r,h,u,f,o,a,1)}light(t,e,n,s,r,o){const a=o*this.energy;this.halo(this.gleams,t,e,n,s,r,a),hT(t,e,n,s,r,a)}ribbon(t,e,n,s,r,o){this.gleams.strip(t.x,t.y,t.z,n.x,n.y,n.z,e.x,e.y,e.z,s.x,s.y,s.z,r,o*this.energy)}shadow(t,e,n,s,r){this.haze.strip(t,.026,e-n,n,0,0,t,.026,e+n,n,0,0,s,r,1)}smoke(t,e,n,s,r,o){this.halo(this.haze,t,e,n,s,r,o)}pool(t,e,n,s,r){n<=0||r<=0||this.ground.strip(t,.021,e-n,n,0,0,t,.021,e+n,n,0,0,s,r*this.energy,1)}ring(t,e,n,s,r,o,a,l=0,c=tl){const h=a*this.energy;if(h<.002||s<=0||r<=0||!c)return;const u=Math.max(2,Math.ceil(Math.abs(c)*Math.min(14,5+s*1.25))),f=Math.cos(c/u),d=Math.sin(c/u);let p=Math.cos(l),_=Math.sin(l);for(let m=0;m<u;m++){const g=p*f-_*d,v=_*f+p*d;this.gleams.strip(t+p*s,e,n+_*s,p*r,0,_*r,t+g*s,e,n+v*s,g*r,0,v*r,o,h),p=g,_=v}}}const Of=Math.PI*2,pi=16775385,Bd=16758059,Ih=16725112,Hd=4250111,Y1=11369215,el=16738580,nl=16767059,zi=4652986,K1=14679941,za=493410,cE=.14,hE=5;function zf(i,t,e){if(t==="bolt")return .95+Math.sin(e*7)*.05;const n=Math.sin(Math.min(e,.9)*Math.PI/.9);return(i==="fern"?.76:.94)+n*.32}function Mm(i){return Math.max(0,1-i/7)**2}const xr=new P,Gd=new P,Vd=new P,Q1=new P;function J1(i,t,e,n,s){const r=Math.sin(n),o=Math.cos(n),a=Math.cos(s),l=Math.sin(s);xr.set(i,t,e),Gd.set(r,0,o),Vd.set(a*o,l,-a*r),Q1.set(-l*o,a,l*r)}function Ce(i,t,e,n){i.copy(xr).addScaledVector(Vd,t).addScaledVector(Q1,e).addScaledVector(Gd,n)}function Mi(i,t,e,n,s,r){i.facet(t.x,t.y,t.z,e.x,e.y,e.z,n.x,n.y,n.z,s,r)}function hs(i,t,e,n,s,r){i.shard(t.x,t.y,t.z,e.x,e.y,e.z,n,s,r)}const re=new P,un=new P,ui=new P,fi=new P,sn=new P,kr=new P;function uE(i,t,e){const{x:n,y:s,z:r}=xr,o=e?6:4,a=e?Y1:Bd,l=e?t*3:.19*Math.sin(t*12),c=Math.min(1,.42+t*3.7);Ce(sn,0,.206*c,.02),Ce(kr,0,-.174*c,0),Ce(ui,.47*c*Math.sin(l),0,.47*c*Math.cos(l));for(let h=1;h<=2*o;h++){const u=l+h*Math.PI/o,f=c*(h%2?.142:.47);Ce(fi,f*Math.sin(u),0,f*Math.cos(u)),Mi(i,ui,fi,sn,h%2?a:e?15720447:16772486,h%2?.47:.83),Mi(i,kr,fi,ui,e?5391549:14771733,.29),ui.copy(fi)}Ce(ui,0,-.3*c,0),Ce(fi,0,.36*c,0),hs(i,ui,fi,.128*c,pi,.96),i.light(n,s+.18*c,r,.355*c,pi,.77),i.light(n,s,r,.79*c,a,.46),i.pool(n,r,.86,a,.19)}class j1{edge=new P;rim=new P;bevel=new P;spine=new P;lip=new P;belly=new P;set(t,e){const n=1.39*t,s=e*Math.sin(n),r=e*(Math.cos(n)-.57),o=e*(1-t*t);Ce(this.edge,s,0,r),this.rim.copy(Vd).multiplyScalar(s*.174).addScaledVector(Gd,.174*e*Math.cos(n)),Ce(this.bevel,s,.069*o,r-.076*o),Ce(this.spine,s,.137*o,r-.235*o),Ce(this.lip,s,-.023*o,r-.42*o),Ce(this.belly,s,-.107*o,r-.22*o)}}const fE=new j1,dE=new j1;function Aa(i,t,e,n,s,r,o){Mi(i,t,e,n,r,o),Mi(i,t,n,s,r,o)}function t2(i,t,e){const{x:n,y:s,z:r}=xr,o=e?Hd:Ih,a=e?11663871:16749482,l=e?3229850:9376598;let c=fE,h=dE;c.set(-1,t);for(let u=1;u<=18;u++){h.set(u/9-1,t),Aa(i,c.edge,h.edge,h.bevel,c.bevel,pi,.99),Aa(i,c.bevel,h.bevel,h.spine,c.spine,a,.66),Aa(i,c.spine,h.spine,h.lip,c.lip,o,.4),Aa(i,c.lip,h.lip,h.belly,c.belly,l,.24),Aa(i,c.belly,h.belly,h.edge,c.edge,o,.62),i.ribbon(c.edge,h.edge,c.rim,h.rim,o,.43);const f=c;c=h,h=f}for(let u=-1;u<=1;u+=2)Ce(re,u*t*.97,0,-.39*t),i.light(re.x,re.y,re.z,.32*t,a,.69),i.shard(re.x,re.y-.13*t,re.z,re.x,re.y+.14*t,re.z,.052*t,pi,1);Ce(sn,0,.15*t,.17*t),Ce(ui,-.19*t,.15*t,.17*t),Ce(fi,.19*t,.15*t,.17*t),hs(i,ui,fi,.088*t,pi,.94),Ce(un,0,.15*t,-.09*t),Ce(re,0,.15*t,.41*t),hs(i,un,re,.104*t,pi,.96),i.light(sn.x,sn.y,sn.z,.48*t,pi,.54),i.light(n,s,r,1.36*t,o,.26),i.pool(n,r,t*1.34,o,.29)}function pE(i,t,e){const{x:n,y:s,z:r}=xr,o=t?1.21:1;Ce(re,0,.07,.53*o),Ce(un,0,-.04,-.39*o),Ce(sn,0,.18*o,.03),Ce(kr,0,-.126*o,.03),Ce(ui,-.245*o,0,-.06),Ce(fi,.245*o,0,-.06),Mi(i,sn,re,ui,zi,.65),Mi(i,sn,fi,re,K1,.64),Mi(i,sn,ui,un,1748856,.37),Mi(i,sn,un,fi,zi,.6),Mi(i,kr,re,ui,za,.32),Mi(i,kr,fi,re,za,.32),Mi(i,kr,ui,un,za,.29),Mi(i,kr,un,fi,za,.29),hs(i,sn,re,.042,pi,.94),hs(i,sn,un,.042,pi,.94),t&&i.flower(n,s+.16,r,.25,e*5),i.light(n,s,r,.68,zi,.48),i.pool(n,r,.81,zi,.18)}function mE(i,t,e,n){const{x:s,y:r,z:o}=xr,a=e*8+n,l=t/Id;for(let c=-1;c<=1;c+=2){un.copy(xr);for(let h=1;h<=8;h++){const u=h/8,f=u*7+a,d=c*u*t*.91,p=Math.sin(f)*.162*c*u,_=.24*Math.sin(u*5)-.13*u+.082*Math.cos(f)*u;Ce(re,d,p,_);const m=t*(.09-.041*u);if(i.rod(un.x,un.y,un.z,re.x,re.y,re.z,m+.012,m,h%3?416845:za,.37),i.beam(un.x,un.y+m,un.z,re.x,re.y+m,re.z,m*.74,m*.66,zi,.77),h%2){const g=h%4===1?1:-1;Ce(sn,d+c*.165,p+.12,_+g*.314),hs(i,re,sn,.096,g>0?K1:zi,.58)}un.copy(re)}i.flower(re.x,re.y,re.z,.204*l,n+c*e*3),i.light(re.x,re.y,re.z,.4*l,zi,.56)}i.flower(s,r+.095,o,.358*l,a*.43),i.light(s,r,o,.95*l,zi,.58),i.pool(s,o,t*1.25,zi,.35)}function gE(i,t,e,n){const{x:s,y:r,z:o}=xr,a=n?.343:.205;i.gem(s,r,o,a,a,a,16740889,e+t*6,.43);for(let l=0;l<5;l++){const c=e+l*Of/5+t*6,h=Math.cos(c),u=Math.sin(c),f=2.23+.66*Math.sin(c+t*17);Ce(re,h*a*.43,u*a*.43,a*.88),Ce(sn,h*a,u*a,-a*.34),Ce(un,h*.64*a,u*.64*a+.4*a,-a*f),hs(i,re,sn,a*.53,l%2?nl:pi,.89),hs(i,sn,un,a*.44,l%2?el:nl,.73)}if(n){Ce(re,0,0,a*1.02),Ce(un,0,0,-a*1.13);for(let l=0;l<4;l++){const c=e+t*9+l*Of/4;Ce(sn,Math.cos(c)*a*1.49,Math.sin(c)*a*1.49,-a*.18),hs(i,re,sn,a*.212,12530963,.25),hs(i,sn,un,a*.273,16760121,.47)}}Ce(re,0,0,a),i.light(re.x,re.y+.085,re.z,a*1.5,nl,.88),i.light(s,r,o,a*3.81,el,.53),i.pool(s,o,a*4.15,el,.24)}function _E(i,t,e,n,s,r){const o=t.id*2.7,a=t.age,l=t.kind==="slice",c=(l?.22:.4)*Math.sin(a*8+o);if(J1(n,s,r,t.heading,c),l){const h=Id*Math.min(1,.25+a*10);e==="fern"?mE(i,h,a,o):t2(i,h,t.returning)}else e==="ember"?gE(i,a,o,t.flare):e==="fern"?pE(i,t.seed,a):uE(i,a,t.woven)}function vE(i,t,e,n){const s=e==="ember",r=t.kind==="slice",o=s&&!t.flare,a=t.trailX.length,l=Math.min(o?6:a,t.samples),c=e==="fern"?zi:s?el:r?t.returning?Hd:Ih:t.woven?Y1:Bd,h=Mm(t.samples),u=t.x+t.launchX*h,f=zf(e,t.kind,t.age)+t.launchY*h,d=t.z+t.launchZ*h,p=r?.235:t.flare?.26:o?.139:.111;let _=u,m=f,g=d;for(let v=0;v<l;v++){const y=t.samples-v-1,M=y%a,b=Mm(y),w=t.trailX[M]+t.launchX*b,x=zf(e,t.kind,y*te)+t.launchY*b,S=t.trailZ[M]+t.launchZ*b,C=p*(1-v/l)*n,A=p*(1-(v+1)/l)*n,N=(1-v/l)*n;if(i.beam(_,m,g,w,x,S,C*1.35,A*1.35,c,.59*N),i.beam(_,m,g,w,x,S,C*.43,A*.43,s?nl:pi,.82*N),y%3===1){const U=y%2?1:-1,O=w+U*.125,I=x+.104*Math.sin(y),B=S-.092*U,q=.066*N;i.shard(O,I-q,B,O,I+q,B,q*.58,s?nl:pi,.92)}_=w,m=x,g=S}t.id&&(i.shadow(u+.1,d-.09,p*4.5,1378593,r?.44:.32),_E(i,t,e,u,f,d))}function xE(i,t){const e=t.orbit,n=e.age/Ic;if(n>=1)return;const s=Math.min(1,(1-n)*9,n*16);if(!(s<=0))for(let r=0;r<2;r++){const o=r?-1:1,a=e.angle+r*Math.PI,l=.96+Math.sin(a*2)*.19;J1(t.x+o*e.x,l,t.z+o*e.z,a+Math.PI/2,o*.19),t2(i,N1*s,!!r);for(let c=0;c<5;c++){const h=(1-c/5)*s;i.ring(t.x,l,t.z,Df,.188*h,r?Hd:Ih,.62*h,Math.PI/2-a+c*.21,.211)}}}function ME(i){const t=i.releaseIn;return!i.casting||t>12||t<-6?0:t>0?(1-t/12)**2:1+t/6}function yE(i,t,e){const n=ME(t);if(n<=0)return;const{x:s,y:r,z:o}=e,a=t.attack===2,l=t.witch==="fern"?zi:t.witch==="ember"?el:a&&t.ranks.slice?Ih:Bd,c=(a?.246:.178)*Math.sqrt(n);i.light(s,r,o,4.8*c,l,.79*n),i.gem(s,r,o,c,c*1.14,c,pi,t.time*8,.86);for(let h=0;h<4;h++){const u=t.time*7+h*Of/4,f=c*(2.8-n);i.shard(s,r,o,s+Math.cos(u)*f,r+Math.sin(u)*f,o+.108*Math.cos(u),c*.26,l,.92)}}function bE(i,t,e){t.evolution==="eclipse"&&xE(i,t),yE(i,t,e);const n=i.energy;for(const s of t.shots){const r=s.id?1:1-(t.time-s.retired)/cE;r<=0||i.inView(s.x,s.z,hE)&&(s.anchored||(s.samples>s.trailX.length?s.launchX=s.launchY=s.launchZ=0:(s.launchX=e.x-s.trailX[0],s.launchZ=e.z-s.trailZ[0],s.launchY=e.y-zf(t.witch,s.kind,0)),s.anchored=!0),i.energy=n*Math.min(1,.24+s.age*5.4),vE(i,s,t.witch,r))}i.energy=n}const zn=Math.PI*2,SE=1510162,Bf=16729120,e2=2820626,ym=16738898,wE=2.6,TE=.26,bm=.51,EE=1.34,AE=2363430,rr=16764522,RE=1705490,CE=16727406,LE=3.6,PE=.3,Sm=.5,IE=2.16,vc=16730670,NE=4853532,Hf=7212834,Wr=16734780,n2=16770736,xc=1828243,i2=16768132,wm=8912860,Qs=16726570,DE=3399876,Ji=8.5,Uc=16747082,UE=16738874,Tm=.45;function zs(i){return i<0?0:i>1?1:i}function dr(i,t,e){const n=zs(e),s=i>>16&255,r=i>>8&255,o=i&255,a=t>>16&255,l=t>>8&255,c=t&255,h=s+(a-s)*n|0,u=r+(l-r)*n|0,f=o+(c-o)*n|0;return h<<16|u<<8|f}function Em(i,t,e,n){return(e+.48)*(1-i)+n*i+4*t*i*(1-i)}function s2(i,t,e,n,s,r,o,a,l,c,h,u,f,d,p){i.veil(t,e,n,s,r,o,a,l,c,d,p),i.veil(t,e,n,a,l,c,h,u,f,d,p)}function Wd(i,t,e,n,s,r,o=0,a=zn){let l=t+n*Math.cos(o),c=e+n*Math.sin(o);const h=Math.ceil(32*a/zn);for(let u=1;u<=h;u++){const f=o+a*u/h,d=t+n*Math.cos(f),p=e+n*Math.sin(f);i.veil(t,.018,e,l,.018,c,d,.018,p,s,r),l=d,c=p}}function kE(i,t,e,n){const s=Qa;Wd(i,t,e,s,12129591,.38+.27*n);const r=n*n;i.pool(t,e,s*1.22,Bf,.31+.27*r),i.ring(t,.022,e,s-.034,.092,ym,.93),i.ring(t,.024,e,s*.87,.034,16759178,.73),i.ring(t,.025,e,s*n,.081,dr(ym,16772537,n),.97);for(let o=0;o<8;o++){const a=o*zn/8,l=t+Math.cos(a)*s*.87,c=e+Math.sin(a)*s*.87,h=.08+r*(o%2?.09:.21);i.shard(l,.013,c,l,h,c,.075,16760979,.72)}for(let o=0;o<4;o++){const a=o*Math.PI/2+n*.3,l=Math.cos(a),c=Math.sin(a),h=-c*s*.1,u=l*s*.1,f=s*(.61-.24*n),d=f+.27;i.facet(t+l*d+h,.03,e+c*d+u,t+l*f,.13,e+c*f,t+l*d-h,.03,e+c*d-u,16764084,.6)}}function r2(i,t,e,n,s,r,o,a,l,c,h,u){const f=zs((o-r)/Ja),d=zs((o-r-Ja)/(o-Ja)),p=n-t,_=s-e;if(!f)return;const m=t+p*d,g=e+_*d,v=d?Em(d,a,u,l):u+.48*f,y=l*Math.sqrt(f),M=f*3+d*9;let b=m,w=v,x=g;for(let C=1;C<=8&&d>0;C++){const A=Math.max(0,d-C*.026),N=t+p*A,U=e+_*A,O=Em(A,a,u,l),I=1-C/8;if(i.beam(b,w,x,N,O,U,y*(I+.125)*.83,y*I*.83,16731171,.71),i.beam(b,w,x,N,O,U,y*(I+.125)*.32,y*I*.32,16764805,.93),C%3===0&&i.smoke(N,O,U,y*1.66,e2,.42*I),b=N,w=O,x=U,!A)break}i.gem(m,v,g,y,y*1.09,y,c,M,.17);for(let C=0;C<4;C++){const A=M+C*zn/4,N=m+Math.cos(A)*y*1.2,U=g+Math.sin(A)*y*1.2;i.rod(m,v-y,g,N,v,U,.12*y,.2*y,h,.9),i.rod(N,v,U,m,v+y,g,.2*y,.14*y,h,.9)}i.shard(m,v+y*.58,g,m,v+1.85*y,g,y*.55,16771740,1),i.light(m,v,g,y*3.12,h,.61);const S=1-zs(v/(u+a));i.pool(m,g,y*3.6,h,S*.53),i.shadow(m,g,y*(2.62-S),721696,.22+S*.52)}function o2(i,t,e,n,s,r,o,a){const l=n/s,c=Math.max(0,1-l/.38),h=1-(1-zs(l/.39))**3,u=o===rr,f=u?16753452:16733727;c>0&&i.light(t,.48,e,r*1.77,f,c*(u?.74:.94)),i.ring(t,.02,e,r*(.3+.7*h),r*.13*(1-l),dr(f,a,l),.93*(1-l)),i.pool(t,e,r*1.3,f,.66*(1-l)**2),i.shadow(t,e,r*1.21,1050390,.61*l*(1-l));const d=6;for(let _=0;_<d;_++){const m=_/d*zn+t*3+e*7,g=r*(.16+.86*(1-(1-l)**3)),v=Math.cos(m),y=Math.sin(m),M=t+v*g,b=e+y*g,w=.12+(.63+.35*(_%3))*4*l*(1-l),x=r*.59*(1-l),S=Math.max(.03,g-x),C=t+v*S,A=e+y*S;if(i.shard(C,.05,A,M,w,b,x*.34,dr(f,a,l),.41),i.shard(C,.13,A,M,w+x*.32,b,x*.19,dr(16773576,o,l),.86),i.light(M,w,b,x*.68,o,.39*(1-l)),_%2){const N=(1-l)*(.14+.041*Math.sin(m*7)),U=M+v*N*1.4,O=b+y*N*1.4,I=w+N*(1.89+Math.sin(m*3.7+l*7)),B=m+l*8;i.shard(U,I,O,U+N*Math.cos(B)*2,I+N*Math.sin(B)*2,O-N,N*.69,u?12211482:6561845,.53)}}const p=3;for(let _=0;_<p;_++){const m=n-_*.08;if(m<0)continue;const g=zs(m/.55),v=_/p*zn+.7,y=r*(.3+.9*g),M=t+Math.cos(v)*y,b=e+Math.sin(v)*y,w=.1+g*r*1.6,x=r*(.35+.3*g);i.smoke(M,w,b,x*1.36,a,.65*(1-l))}}function FE(i,t,e){const n=t.aimX-t.originX,s=t.aimZ-t.originZ,r=Math.hypot(n,s);if(r<.1)return;const o=n/r,a=s/r,l=-a,c=o,h=t.intent>0,u=h?1-t.intent/lh:1,f=h?0:1-t.dash/hh,d=k1,p=r*f,_=t.originX+o*p,m=t.originZ+a*p,g=t.aimX,v=t.aimZ,y=h?.25+.6*u:.9,M=dr(NE,vc,y),b=h?.3+.3*u:.5;s2(i,_+l*d,.02,m+c*d,g+l*d,.02,v+c*d,g-l*d,.02,v-c*d,_-l*d,.02,m-c*d,M,b);const w=Math.atan2(a,o);for(let A=-1;A<=1;A+=2){const N=A>0?g:_,U=A>0?v:m,O=w-A*Math.PI*.5;Wd(i,N,U,d,M,b,O,Math.PI),i.ring(N,.042,U,d,.078,vc,.87,O,Math.PI);const I=l*d*A,B=c*d*A;i.beam(_+I,.042,m+B,g+I,.042,v+B,.064,.064,vc,.8)}const x=.78,S=h?2.4:6.5,C=r-p;for(let A=e*S%x;A<C;A+=x){const N=Math.max(0,A-.22),U=_+o*A,O=m+a*A,I=_+o*N,B=m+a*N,q=d*(.7+.3*u);i.facet(I+l*q*.58,.05,B+c*q*.58,U,.06,O,I-l*q*.58,.05,B-c*q*.58,h?16760458:16774882,.84)}if(!h){i.light(t.x,.5,t.z,.9,vc,.7);for(let A=0;A<3;A++){const N=A*.37+e*3%.37,U=Math.sin(A*2.6+t.originX)*d*.8,O=t.x-o*N+l*U,I=t.z-a*N+c*U,B=.22-A*.03;i.smoke(O,.17,I,B*1.8,16760714,.4-A*.1),i.beam(O,.25,I,O-o*1.4,.18,I-a*1.4,B*.55,B*.1,16760714,.5-A*.12)}}}function OE(i,t,e){const n=1-t.intent/ch,s=t.aimX-t.x,r=t.aimZ-t.z,o=Math.hypot(s,r);if(o<.1)return;const a=s/o,l=r/o,c=.9,h=dr(Wr,16758359,n);i.beam(t.x,c,t.z,t.aimX,c,t.aimZ,.126,.044,Wr,.4+.28*n),i.beam(t.x,c,t.z,t.aimX,c,t.aimZ,.049,.034,h,.67+.29*n);for(let p=0;p<4;p++){const _=(e*1.23+p*.25)%1,m=zn*_*2.33,g=Math.sin(_*Math.PI),v=.102*Math.sin(m)*g,y=t.x+s*_+l*v,M=t.z+r*_-a*v,b=c+Math.cos(m)*.1*g;i.shard(y-a*.35,b,M-l*.35,y,b,M,.071*g,n2,.78)}const u=t.x+a*.4,f=t.z+l*.4,d=.12+.3*n*n;i.gem(u,.95,f,d,d,d,dr(Hf,Wr,n),n*8,.6+.4*n),i.light(u,.95,f,d*2.6,Wr,.3+.7*n)}function zE(i,t){const e=Math.hypot(t.vx,t.vz);if(e<.01)return;const n=t.vx/e,s=t.vz/e,r=-s,o=n,a=F1,l=.9,c=t.x+n*a,h=t.z+s*a,u=t.x-n*a*2.2,f=t.z-s*a*2.2;i.shard(u,l,f,c,l,h,a*.85,Hf,.2);for(let d=-1;d<=1;d+=2)i.shard(t.x-n*a+d*r*a*.79,l,t.z-s*a+d*o*a*.79,c,l+a*.18,h,a*.38,d===1?Wr:n2,.77);i.light(c,l,h,a*2.2,Wr,.5),i.pool(t.x,t.z,a*1.62,Wr,.36),i.beam(u,l,f,t.x,l,t.z,a*.1,a*.5,Hf,.3)}function BE(i,t,e){const n=1-t.intent/Ph;for(let s=0;s<2;s++){const r=(.5+s*.42)*(.55+.45*n)+.08*Math.sin(e*5+s*2);i.ring(t.x,.03,t.z,r,.045,xc,(.48-s*.14)*(.35+.65*n))}i.light(t.x,.3,t.z,1.1,xc,.25+.5*n);for(let s=0;s<3;s++){const o=s*zn/3+(1-n)*2.3*(s%2?1:-1),a=Ff*n,l=t.x+Math.sin(o)*a,c=t.z+Math.cos(o)*a,h=.3*n;i.gem(l,.1+.4*n,c,h,h*1.3,h,xc,e*2,.7),i.light(l,.2,c,h*2.4,xc,n*n),i.shard(l,.02,c,l,.11+h*2.1,c,h*.5,i2,n)}}function HE(i,t,e){const n=e-t.silenced,s=1-n/.29,r=5;for(let o=0;o<r;o++){const a=o/r*zn+n*3,l=.38+n*3.3;i.gem(t.x+Math.cos(a)*l,1.3,t.z+Math.sin(a)*l,.1*s,.18*s,.1*s,wm,a,1)}i.light(t.x,1.3,t.z,.6*s,wm,s)}function GE(i,t){const e=t.boss;if(!e)return;const n=t.crown;if(n.sealTime>0){const r=1-n.sealTime/Fo;for(let o=0;o<n.seals.length;o++){const a=n.seals[o];for(let l=0;l<5;l++){const c=n.sealTime+l*zn/5,h=a.x+Math.sin(c)*Zr*.86,u=a.z-Math.cos(c)*Zr*.86;i.shard(h,.02,u,h,.08+.29*r,u,.073,rr,.72)}(o===0||n.sealTime<Fo-Ja)&&r2(i,e.launchX,e.launchZ,a.x,a.z,n.sealTime,Fo,LE,PE,AE,rr,IE)}}const s=t.time-n.sealBurst;if(s>=0&&s<Sm)for(const r of n.seals)i.inView(r.x,r.z,3)&&o2(i,r.x,r.z,s,Sm,Zr,rr,RE)}function VE(i,t){const e=t.boss;if(!e||!e.hp)return;const n=t.crown;if(n.pattern!=="wheel"||!i.inView(e.x,e.z,Ji))return;const s=zs(n.age/ss);if(s<1){const r=zn/n.wheelCount;Wd(i,e.x,e.z,Zn,9964591,.21+.17*s);for(let o=0;o<n.wheelCount;o++){const a=n.embers[o],l=Math.hypot(a.vx,a.vz);if(l<.01)continue;const c=a.vx/l,h=a.vz/l,u=-h,f=c,d=!a.active,p=d?r-Math.asin(R1/Zn):r*.46,_=Math.tan(p)*Zn,m=Math.tan(p)*Ji,g=d?DE:Qs;if(s2(i,e.x+c*Zn-u*_,.02,e.z+h*Zn-f*_,e.x+c*Zn+u*_,.02,e.z+h*Zn+f*_,e.x+c*Ji+u*m,.02,e.z+h*Ji+f*m,e.x+c*Ji-u*m,.02,e.z+h*Ji-f*m,g,d?.32:.22),d)for(let v=-1;v<=1;v+=2){i.beam(e.x+c*Zn+v*u*_,.05,e.z+h*Zn+v*f*_,e.x+c*Ji+v*u*m,.05,e.z+h*Ji+v*f*m,.064,.08,6684661,.93);for(let y=0;y<4;y++){const M=3.1+y*1.25+.22*s;i.beam(e.x+c*M+v*u*.32,.06,e.z+h*M+v*f*.32,e.x+c*(M+.32),.07,e.z+h*(M+.32),.05,.098,9699317,.94)}}else{const v=Math.min(1,(1-s)*6),y=.43+.47*s*v,M=(Zn-.58*s)*v,b=e.x+c*M,w=e.z+h*M,x=Ii*(.16+.48*s);i.shard(b-c*x,y-x,w-h*x,b+c*x,y+x,w+h*x,x,Qs,.74),i.light(b,y,w,x*2.32,Qs,.57*s*v),i.beam(e.x+c*Zn,.1,e.z+h*Zn,e.x+c*Ji,.1,e.z+h*Ji,.04,.015,Qs,.5)}}i.ring(e.x,.03,e.z,Zn,.08,Qs,.6,0,zn*s);return}for(const r of n.embers){if(!r.active||!i.inView(r.x,r.z,1))continue;const o=Math.hypot(r.vx,r.vz),a=.43+.09*Math.sin(n.age*13);i.gem(r.x,a,r.z,Ii,Ii*1.22,Ii,14554678,n.age*9,.26),i.shard(r.x,a-.39,r.z,r.x,a+.47,r.z,.147,16764770,.86);const l=zs((n.age-ss)*o/Zn);i.light(r.x,a,r.z,Ii*3,Qs,.7*l),i.beam(r.x-r.vx/o*Ii*2.4,a*.6,r.z-r.vz/o*Ii*2.4,r.x,a,r.z,Ii*.2,Ii*.9,Qs,.55),i.pool(r.x,r.z,Ii*2.2,Qs,.4*l)}}function WE(i,t){const e=t.boss;if(!e||!e.hp)return;const n=t.crown;if(n.pattern!=="charge")return;const s=zs((n.age-Qn)/ta),r=n.lane,o=Math.hypot(r.dx,r.dz);if(o<.1)return;const a=r.dx/o,l=r.dz/o,c=-l,h=a;if(!s){const u=n.age/Qn;for(let f=-1;f<=1;f+=2)for(let d=0;d<5;d++){const p=o*(.21+.174*d),_=Math.max(0,Math.min(1,u*3-d*.42)),m=r.x+a*p+c*to*.94*f,g=r.z+l*p+h*to*.94*f;i.shard(m,.014,g,m+a*.16,.05+.36*_,g+l*.16,.096*_,n.index===0?16736392:Uc,.64)}return}i.light(e.x,1.2,e.z,2.4,Uc,.8);for(let u=0;u<5;u++){const f=.4+u*.5+s*6%.5,d=(u%2?1:-1)*(.3+.15*u),p=e.x-a*f+c*d,_=e.z-l*f+h*d,m=e.x-a*(f+1.1)+c*d,g=e.z-l*(f+1.1)+h*d,v=.4+.9*(u%3);i.beam(p,v,_,m,v,g,.08,.02,Uc,.5-u*.07)}}function $E(i,t){const e=t.crown;if(!t.boss)return;const n=t.time-e.slamBurst,s=e.slamRadius;if(n<0||n>=Tm||!i.inView(e.slamX,e.slamZ,s+1))return;const r=n/Tm;i.light(e.slamX,.5,e.slamZ,s*1.43,UE,(1-r)*.87);const o=7;for(let l=0;l<o;l++){const c=l/o*zn+e.slamX,h=s*(.3+.9*r),u=e.slamX+Math.cos(c)*h,f=e.slamZ+Math.sin(c)*h,d=.1+(1.04+.35*(l%3))*Math.sin(r*Math.PI),p=.26*(1-r*r);i.gem(u,d,f,p,.78*p,1.16*p,dr(9790569,3418430,r),c+r*5,.15),i.shard(u,d,f,u-p*Math.cos(c),d+p*1.52,f-p*Math.sin(c),p*.49,Uc,.71)}const a=4;for(let l=0;l<a;l++){const c=l/a*zn+.4,h=s*.5*r,u=e.slamX+Math.cos(c)*h,f=e.slamZ+Math.sin(c)*h,d=.2+r*s*.7,p=s*(.2+.25*r);i.smoke(u,d,f,p,4204601,.59*(1-r))}}function XE(i,t){const e=t.boss;if(!e||!i.inView(e.x,e.z,4))return;const n=t.crown,s=t.time-t.bossArrival;if(s>=0&&s<.75){const r=s/.75;i.light(e.x,2+2*r,e.z,3*(1-r)+1.2,rr,(1-r)*1.4),i.ring(e.x,.04,e.z,1.4+2*r,.12*(1-r)+.04,rr,1-r);for(let o=0;o<8;o++){const a=o*zn/8+s*3,l=e.x+Math.cos(a)*1.3,c=e.z+Math.sin(a)*1.3;i.shard(l,.05+r,c,l,.05+1.6*r,c,.13*(1-r),i2,1-r)}}else if(n.transition>0){const r=1-n.transition/Rh,o=Math.min(1,(1-r)*3);i.light(e.x,1.6,e.z,2.2,rr,o),i.ring(e.x,.04,e.z,1.5,.05,CE,o*.7);for(let a=0;a<6;a++){const l=r*1.3+a*zn/6,c=e.x+Math.cos(l)*1.5,h=e.z+Math.sin(l)*1.5;i.shard(c,.05,h,c,.05+1.2*(1-r),h,.13*(1-r),rr,1-r)}}}function qE(i,t){const e=t.time;for(const n of t.foes){e-n.silenced<.29&&i.inView(n.x,n.z,2)&&HE(i,n,e),n.hp&&(n.kind===Lt?(n.intent>0||n.dash>0)&&FE(i,n,e):n.kind===kt?n.intent>0&&OE(i,n,e):n.kind===qt&&n.intent>0&&i.inView(n.x,n.z,4)&&BE(i,n,e),n.warning>0&&(i.inView(n.markX,n.markZ,Qa)&&kE(i,n.markX,n.markZ,1-n.warning/ah),r2(i,n.launchX,n.launchZ,n.markX,n.markZ,n.warning,ah,wE,TE,SE,Bf,EE)));const r=e-n.burst;r>=0&&r<bm&&i.inView(n.markX,n.markZ,Qa*2)&&o2(i,n.markX,n.markZ,r,bm,Qa,Bf,e2)}for(const n of t.thorns)n.life>0&&i.inView(n.x,n.z,1)&&zE(i,n);GE(i,t),VE(i,t),WE(i,t),$E(i,t),XE(i,t)}const or=Math.PI*2,ZE=863002,Am=2059071,Ra=4849588,Rm=13499778,YE=4854794,a2=11680274,rs=16736026,ar=16771496,KE=8006928,QE=1841216,Co=4864672,os=12449279,Fr=12877311,ks=9425151;function JE(i,t){const e=t.bloomDuration,n=t.bloomInterval;for(let s=0;s<t.blooms.length;s++){const r=t.blooms[s];if(r.ticks>=e||!i.inView(r.x,r.z,Cs))continue;const o=Math.min(1,(e-r.ticks)/9),a=o*(1-Math.max(0,1-(r.ticks+1)/11)**3),l=r.ticks%n/n,c=Math.max(0,1-Math.abs(l-.5)*4)**2,h=Math.sin(r.x*3.1+r.z*1.7+s)*.12,u=(.62+.3*c)*a,f=r.x+h*u;i.rod(r.x,0,r.z,f,u,r.z,.07*a,.025*a,ZE);for(let d=-1;d<=1;d+=2){const p=r.x+d*.22*a,_=r.z+d*.05;i.shard(r.x,u*.42,r.z,p,u*.76,_,.17*a,Am,.15)}i.flower(f,u,r.z,(.3+.14*c)*a,r.ticks*.012),i.pool(r.x,r.z,Cs*(.45+.4*a),Ra,(.22+.5*c)*o),i.ring(r.x,.04,r.z,Cs,.048,Ra,(.23+c*.54)*o);for(let d=0;d<6;d++){const p=d*or/6+s*2.4,_=a*(.8+.2*c);let m=r.x,g=r.z;for(let M=1;M<=4;M++){const b=M*.25,w=p+b*.63,x=Cs*b*_,S=r.x+Math.cos(w)*x,C=r.z+Math.sin(w)*x;i.beam(m,.079,g,S,.079,C,.044,.038,Ra,(.28+.38*c)*o),m=S,g=C}const v=Math.cos(p+.96)*_,y=Math.sin(p+.96)*_;i.shard(m-v*.23,.055,g-y*.23,m+v*.18,.14+c*.16,g+y*.18,.083*_,d%2?Ra:Rm,.46)}}if(t.ranks.overgrowth)for(let s=0;s<t.blooms.length;s++){const r=t.blooms[s];if(!(r.ticks>=e))for(let o=s+1;o<t.blooms.length;o++){const a=t.blooms[o];if(a.ticks>=e)continue;const l=a.x-r.x,c=a.z-r.z,h=Math.hypot(l,c);if(h<.1||!i.inView(r.x+l*.5,r.z+c*.5,h*.5))continue;const u=Math.max(4,Math.ceil(h*2)),f=Math.max(0,1-t.tick%n/10);let d=r.x,p=.16,_=r.z;for(let m=1;m<=u;m++){const g=m/u,v=Math.sin(g*Math.PI),y=v*Math.sin(g*9)*.15/h,M=r.x+l*g-c*y,b=r.z+c*g+l*y,w=.16+(.27+.11*Math.sin(g*13+t.time*3))*v;if(i.rod(d,p,_,M,w,b,.052,.042,Am,.34),i.beam(d,p+.032,_,M,w+.032,b,.041,.041,Ra,.37+.5*f),m!==u){const x=m%2?1:-1;i.shard(M,w,b,M+x*c*.18/h,w+.19,b-x*l*.18/h,.063,Rm,.37)}d=M,p=w,_=b}}}}function jE(i,t){const e=t.kegDuration,n=t.evolution==="wildfire"?1.3:1;for(let s=0;s<t.kegs.length;s++){const r=t.kegs[s];if(r.ticks>=e||!i.inView(r.x,r.z,Ka))continue;const o=r.ticks%Ya/Ya,a=Math.max(0,1-Math.abs(o-.5)*4)**2,l=Math.min(1,(e-r.ticks)/10),c=r.ticks/60;i.gem(r.x,.05,r.z,.38*l,.18*l,.38*l,YE,0,.2);for(let h=0;h<7;h++){const u=h*2.4,f=h?.23+h%3*.31:0,d=r.x+Math.cos(u)*f,p=r.z+Math.sin(u)*f,_=(.68+.36*a+.19*Math.sin(c*12+h))*(1-.51*f)*n*l,m=.12*Math.sin(c*9+h),g=.07*Math.cos(c*8+h),v=.19*(1-f*.42)*l,y=d-m*.5,M=p-g*.5;i.rod(d,.025,p,y,_*.42,M,v,v*.9,a2,.56),i.rod(y,_*.42,M,d+m,_,p+g,v*.9,0,rs,.83),i.shard(d,.012,p,d-m,_*.73,p-g,v*1.05,ar,.86);const b=(c*1.82+h*.37)%1;i.shard(d,_*.68+b*.53,p,d+m*.4,_*.68+b*.53+.16,p,v*.24*(1-b),ar,.92)}i.light(r.x,.41,r.z,1.18*l,rs,.38+.26*a),i.pool(r.x,r.z,Ka*1.1,rs,(.31+.32*a)*l),i.ring(r.x,.04,r.z,Ka,.062,rs,(.41+.34*a)*l)}}const $r=.85;function tA(i,t,e){const{age:n,toX:s,toZ:r}=t.hook;if(n>=yl)return;const o=s-e.x,a=r-e.z,l=Math.hypot(o,a);if(l<.01)return;const c=o/l,h=a/l,u=1-n/yl,f=1-Math.max(0,1-2.36*u)**2,d=Math.min(1,u*5);let p=e.x,_=e.y,m=e.z;const g=Math.max(1,Math.ceil(l/.28));for(let v=1;v<=g;v++){const y=f*v/g,M=e.x+o*y,b=e.z+a*y,w=e.y+($r-e.y)*y-.23*Math.sin(Math.PI*y)*(1-u),x=.066*d,S=(M+p)*.5,C=(w+_)*.5,A=(b+m)*.5,N=v%2?h*x:0,U=v%2?-c*x:0,O=v%2?0:x;for(let I=-1;I<=1;I+=2){const B=S+I*N,q=C+I*O,$=A+I*U;i.rod(p,_,m,B,q,$,.035*d,.032*d,I>0?ar:15239478,.5),i.rod(B,q,$,M,w,b,.032*d,.035*d,I>0?16224817:KE,.38)}p=M,_=w,m=b}i.shard(p-.58*c,_,m-.58*h,p+.16*c,_,m+.16*h,.143*d,7030369,.3);for(let v=-1;v<=1;v+=2){const y=p+v*h*.32,M=m-v*c*.32;i.rod(p,_,m,y-.21*c,_+.12,M-.21*h,.13*d,.088*d,16760162,.42),i.shard(y-.12*c,_+.12,M-.12*h,y-.47*c,_+.27,M-.47*h,.122*d,ar,.68)}i.light(s,$r,r,1.2,ar,u),i.ring(s,.02,r,.25*(1-.4*u),.05,rs,u);for(let v=0;v<4;v++){const y=v*1.571+.4,M=s+Math.cos(y)*.18,b=r+Math.sin(y)*.18;i.shard(s,$r,r,M,$r+.12,b,.03,ar,.8*u)}}function eA(i,t){if(t.evolution==="loom")for(const e of t.links){if(e.age>=kf)continue;const{x:n,z:s,toX:r,toZ:o}=e,a=r-n,l=o-s,c=Math.hypot(a,l);if(!c||!i.inView(n+a*.5,s+l*.5,c*.5+1))continue;const h=e.age/kf,u=1-h,f=u*u,d=Math.min(.3,c*.14)/c;let p=n,_=$r,m=s;for(let g=1;g<=6;g++){const v=g/6,y=Math.sin(g*1.9+n+s+h*5)*.39+(g%2?.64:-.64),M=g===6?0:y*d,b=n+a*v-l*M,w=s+l*v+a*M,x=$r+Math.sin(v*Math.PI)*(.46+.24*Math.cos(n+g*4+h*5));if(i.rod(p,_,m,b,x,w,.048*u,.041*u,os,.92),i.beam(p,_,m,b,x,w,.203*u,.17*u,Fr,.83*f),g===2||g===5){const S=b+.124*a-1.82*l*M,C=w+.124*l+1.82*a*M;i.shard(b,x,w,S,x-.36,C,.046*u,ks,.96)}p=b,_=x,m=w}i.light(r,$r,o,1.18,ks,.56*f),i.pool(r,o,.94,ks,.45*f)}}function nA(i,t){const e=t.flare.age;if(e>=.95)return;const n=t.flare.x,s=t.flare.z,r=t.flare.radius;if(!i.inView(n,s,r))return;const o=Math.max(0,1-e/.32),a=Math.min(1,e/.41),l=1-(1-a)**3;if(o>0){i.light(n,.6,s,r*(.65+.52*o),rs,.79*o);for(let h=0;h<8;h++){const u=h*or/8+.22*a,f=Math.cos(u),d=Math.sin(u),p=r*(.21+.66*l),_=(.38+.44*(h%3))*o,m=.193*o;i.shard(n+f*p*.65,.064,s+d*p*.65,n+f*p,_,s+d*p,m,rs,.64),i.shard(n+f*p*.58,.13,s+d*p*.58,n+f*p*.94,_+.14,s+d*p*.94,m*.52,ar,.94)}}i.ring(n,.02,s,r*(.2+.8*l),.3*(1-a)+.08,rs,(1-a)**1.4),i.pool(n,s,r*(.3+.9*l),a2,.7*(1-a));const c=8;for(let h=0;h<c;h++){const u=e-h/c*.45;if(u<0||u>.6)continue;const f=u/.6,d=h*2.39996,p=r*(.2+.95*(1-(1-f)**2)),_=n+Math.cos(d)*p,m=s+Math.sin(d)*p,g=.1+r*.6*Math.sin(f*Math.PI),v=.091*(1-f);i.shard(_,g-v,m,_+v*Math.cos(d),g+2.16*v,m+v*Math.sin(d),v,h%2?ar:rs,.82),i.light(_,g,m,v*3,rs,.4)}}const iA=7.5;function sA(i,t){const e=t.star.age-Ro;if(e>.38)return;const n=t.star.x,s=t.star.z,r=U1;if(i.inView(n,s,r))if(e<0){const o=1+e/Ro,a=.42+iA*(1-o**2),l=o*3.4,c=Math.cos(l)*.14,h=Math.sin(l)*.14;i.ring(n,.02,s,r*(.3+.6*o),.08,os,.25+.4*o),i.pool(n,s,r*.6,Co,.1+.35*o),i.gem(n,a,s,.49,.58,.49,Co,l,.31),i.shard(n-c,a-.62,s-h,n+c,a+.45,s+h,.44,QE,.08);for(let u=0;u<5;u++){const f=l+u*or/5,d=n+Math.cos(f)*.38,p=s+Math.sin(f)*.38;i.shard(n,a-.6,s,d,a+.16,p,.13,os,.87),i.shard(d,a+.1,p,n+Math.cos(f+.5)*.61,a+.94,p,.127,u%2?Fr:ks,.68)}i.light(n,a,s,.98,ks,.45),i.beam(n,a+.15,s,n,a+2.51,s,.46,.035,ks,.43+.48*o)}else{const o=e/.38,a=1-(1-o)**3;i.light(n,.4,s,r*(1-o)+.7,os,.72*(1-o)**2),i.ring(n,.02,s,r*(.2+a*.8),.23*(1-o)+.04,os,1-o),i.pool(n,s,r*(.3+a),Co,(1-o)*.64);for(let l=0;l<6;l++){const c=l*(or/6)+.3,h=r*(.2+.9*a),u=n+Math.cos(c)*h,f=s+Math.sin(c)*h,d=.08+r*.45*Math.sin(o*Math.PI),p=.21*(1-o*o);i.gem(u,d,f,p,p*1.38,p*.81,Co,c+5*o,.14),i.shard(u,d,f,u+p*Math.cos(c),d+p*2,f+p*Math.sin(c),p*.58,os,.78),i.beam(u,d,f,n+(u-n)*.68,d*.77,s+(f-s)*.68,p*.7,.024,ks,.61*(1-o))}}}function rA(i,t){if(!t.star.nova)return;const e=t.star.age;if(e>Gr+.5)return;const n=t.star.x,s=t.star.z,r=Uf;if(i.inView(n,s,r))if(e<Gr){const o=e/Gr,a=-e*2.3;for(let l=0;l<3;l++){const c=l/2,h=.3+c*(1.6+1.2*o),u=r*(.75-.4*c)*(.3+.7*o);for(let f=0;f<3;f++){const d=a+c*1.3+f*or/3;i.ring(n,h,s,u,.091,l%2?Fr:ks,.36+.21*o,d,or*.24);const p=n+Math.cos(d)*u,_=s+Math.sin(d)*u;i.shard(p,h-.16,_,p,h+.16,_,.079,os,.73)}}for(let l=0;l<6;l++){const c=(o*2+l*.42)%1,h=a-l*1.0472,u=r*.5*(1-c),f=n+Math.cos(h)*u,d=s+Math.sin(h)*u,p=.3+(1-c)*1.6,_=.091*Math.sin(Math.PI*c);i.gem(f,p,d,_,_*1.58,_,os,c*or,.85)}i.beam(n,.1,s,n,2+1.4*o,s,.08+.1*o,.02,Fr,.3+.5*o)}else{const o=(e-Gr)/.5,a=1-(1-o)**4;i.light(n,.6,s,r*(.3+a),Fr,.7*(1-o)**2),i.ring(n,.056,s,r*(.19+.81*a),.21,os,(1-o)**2),i.pool(n,s,r*(.4+.8*a),Co,(1-o)*.53);for(let l=0;l<8;l++){const c=l*(or/8),h=r*(l%2?.55:.82)*(.35+.65*a),u=n+Math.cos(c)*h,f=s+Math.sin(c)*h,d=.39+(.83+1.4*(l%2))*Math.sin(o*Math.PI),p=o*o,_=n+(u-n)*p,m=s+(f-s)*p;i.shard(_,.1+(d-.1)*p,m,u,d,f,.32*(1-o)**2,l%2?Co:Fr,.42)}for(let l=0;l<10;l++){const c=l*2.39996,h=r*.8*a,u=n+Math.cos(c)*h,f=s+Math.sin(c)*h,d=.1+r*.4*Math.sin(o*Math.PI),p=(1-o)*.118,_=.68+.28*o;i.shard(n+(u-n)*_,d*.7,s+(f-s)*_,u,d,f,p,l%2?os:Fr,.8),i.light(u,d,f,p*3,ks,.5*(1-o))}}}function oA(i,t,e){if(t.witch==="fern")return JE(i,t);if(t.witch==="ember"){jE(i,t),tA(i,t,e),nA(i,t);return}eA(i,t),sA(i,t),rA(i,t)}const $d=Math.PI*2,aA="#fffbea",lA="#75ffd1",Si=16775117,pr=16758852,cA=8579327,Xd=16732551;function hA(i,t,e){const{x:n,z:s,age:r,kind:o,angle:a,killed:l}=t;if(r>=.4||o==="arc"||o==="meteor"||!i.inView(n,s,2))return;const c=e==="fern",h=o==="slice",u=c?4652988:e==="ember"?16741153:h?Xd:pr,f=r/.4,d=1-f;if(o==="bloom"||o==="keg"){const b=.46+Math.sqrt(f);i.shard(n,b,s,n,b+.51*d,s,.096*d,c?14811030:pr,.88),i.light(n,b,s,.53*d,u,.6*d);return}const p=l?1.18:.86,_=Math.max(0,1-r/.145),m=Math.sin(a),g=Math.cos(a),v=n-.32*m,y=s-.32*g;if(_)if(i.pool(n,s,p*1.36,u,.41*_),i.light(v,1,y,p,u,.73*_),h){const b=p*(1.39-.93*_),w=v-g*b,x=y+m*b,S=v+g*b,C=y-m*b;i.shard(w,.58,x,S,1.59,C,.12*_,Si,1),i.beam(w,.58,x,S,1.59,C,.19*_,.19*_,u,_)}else i.shard(v,.52,y,v,1.56,y,.15*_,Si,1),i.shard(v-.45,.93,y,v+.45,1.12,y,.092*_,Si,1);const M=l?7:4;for(let b=0;b<M;b++){const w=a+b*2.4+n*.47,x=Math.cos(w),S=Math.sin(w),C=p*(.8+.21*Math.sin(b*3.7+s))*(1-d*d),A=n+x*C,N=s+S*C,U=.96+(.67+.37*(b%3))*f*(2-2*f)-.88*f*f,O=.31*p*d,I=U+O*(.92-2*f);i.shard(A,U,N,A+O*x,I,N+O*S,O*(c?.28:.19),b%3?u:Si,.66),b%3||i.light(A,U,N,O,u,.58*d)}}function uA(i,t){const e=(t.time-t.evolvedAt)/.85;if(e>=1)return;const n=t.witch==="fern"?8126423:t.witch==="ember"?16741923:t.evolution==="eclipse"?Xd:cA,s=1-e,r=1.1+3.25*(1-s**3);i.pool(t.x,t.z,r,n,.55*s),i.ring(t.x,.12,t.z,r,.12*s,pr,s);for(let o=0;o<14;o++){const a=$d*o/14+e*.38,l=r*(o%2?.64:.91),c=t.x+l*Math.cos(a),h=t.z+l*Math.sin(a),u=.17+e*(2+o%3);i.shard(c,u,h,c,u+s*.88,h,.14*s,o%2?n:Si,.75),i.beam(c,.1,h,c,u,h,.02,.083*s,n,.51*s)}}function fA(i,t,e,n){const s=n/.4,r=1-s,o=.85+1.12*(1-r**3);i.pool(t,e,o*1.2,Xd,.37*r),i.ring(t,.1,e,o,.082,16750024,r);for(let a=0;a<9;a++){const l=a*$d/9+.31*s,c=t+Math.cos(l)*o,h=e+Math.sin(l)*o,u=.19+(1+a%3*.57)*(1-s*s);i.gem(c,u,h,.115*r,.31*r,.17*r,a%2?16749756:Si,l+s*4,.43)}}function dA(i,t){const{x:e,z:n,time:s}=t;i.ring(e,.15,n,wo,.085,pr,.78),i.ring(e,.08,n,wo*.91,.039,Si,.7),i.pool(e,n,wo*1.24,16749080,.4);for(let r=0;r<12;r++){const o=$d*r/12+s*2,a=Math.sin(o),l=Math.cos(o),c=e+a*wo,h=n+l*wo,u=r%3?.18:.4;i.shard(c,.13,h,c+a*u,.16+u,h+l*u,u*.26,Si,.73)}}function pA(i,t,e,n){const s=Math.max(0,(n-.22)/.7),r=s*s,o=Math.min(1,(1-s)*3),a=1.82+1.95*Math.sin(Math.PI*s)-.64*r,l=.69*o;for(let c=-1;c<=1;c+=2){const h=t+c*1.73*r;for(let u=0;u<5;u++){const f=u*Math.PI/5+r*1.2,d=f+Math.PI/5,p=h+c*l*Math.sin(f),_=e+l*Math.cos(f),m=h+c*l*Math.sin(d),g=e+l*Math.cos(d),v=a+r*c*Math.cos(f),y=a+r*c*Math.cos(d),M=o*(u%2?.56:.84),b=(p+m-h*.4)*.625,w=(_+g-e*.4)*.625,x=(v+y)*.5+M;i.rod(p,v,_,m,y,g,.116*o,.116*o,14183710,.33),i.rod(p,v+.11*o,_,m,y+.11*o,g,.046*o,.046*o,Si,.8),i.facet(p,v,_,b,x,w,m,y,g,u%2?16755509:16766060,.53),i.gem(b,x,w,.083*o,.13*o,.083*o,u%2?Si:16722276,f,.44)}i.light(h,a,e,1.22*o,pr,.23*o)}}function mA(i,t,e){const{x:n,z:s}=t;if(e>=2.35||!i.inView(n,s,7))return;e<.92&&pA(i,n,s,e);const o=1-e/2.35;i.pool(n,s,5,pr,.51*o*o),i.ring(n,.14,s,.5+e*5,.1*o,Si,o);for(let a=0;a<20;a++){const l=e/(1.32+.21*(a%5));if(l>=1)continue;const c=a*2.4,h=.62+(1-(1-l)**3)*(1.52+a%5),u=n+h*Math.cos(c),f=s+h*Math.sin(c),d=1.53+l*(4+a%4)-5.3*l*l,p=.12*(1-l);i.shard(u,d,f,u+p,d+p*3.8,f,p,a%3?pr:Si,.7),i.light(u,d,f,p*3.1,pr,.38*(1-l))}}function gA(i,t,e,n,s,r){if(t.rush&&mA(i,t.rush,t.time-t.rush.start+r),t.atDawn)return;const o=t.boss&&(t.crown.pattern!=="approach"||t.crown.transition>0);i.energy=o?.45:1,t.rush&&dA(i,t),t.evolution&&uA(i,t),s<.4&&fA(i,t.x,t.z,s),oA(i,t,n),bE(i,t,e);for(const a of t.impacts)hA(i,a,t.witch);i.energy=1,qE(i,t)}function _A(i,t,e){i.textAlign="center",i.lineJoin="round";const n=Math.max(14,e*.49),s=t.x*e,r=(t.z-1.52)*Math.SQRT1_2*e;i.font=`700 ${n}px "Nunito Sans",sans-serif`;let o=0;for(const a of t.impacts){if(o===Pr.length)break;if(a.age>=.56||a.kind==="arc")continue;const l=a.age/.56,c=a.x*e+Math.sin(a.angle)*l*.32*e,h=((a.z-1)*Math.SQRT1_2-.52-1.33*Math.sqrt(l))*e,u=n*(a.count>1?2:1.15);if(Math.abs(c-s)<u+.7*e&&Math.abs(h-n*.4-r)<.85*e+n*.65)continue;let f=!1;for(let p=0;p<o;p+=3)if(Math.abs(c-Pr[p])<u+Pr[p+2]&&Math.abs(h-Pr[p+1])<n*1.28){f=!0;break}if(f)continue;Pr[o++]=c,Pr[o++]=h,Pr[o++]=u,i.globalAlpha=Math.min(1,(1-l)*2.4);const d=a.count>1?`${a.amount} × ${a.count}`:String(a.amount);i.lineWidth=3,i.strokeStyle="#251532",i.strokeText(d,c,h),i.fillStyle=a.kind==="bloom"?lA:a.killed?"#ffdf85":aA,i.fillText(d,c,h)}i.globalAlpha=1}const Pr=new Float32Array(24),Cm=Math.PI*2;function vA(i,t,e,n){const s=e*Math.SQRT1_2,r=1-t.intent/Ph;i.save(),i.translate(t.x*e,(t.z-3.23)*s);const o=Math.max(11,e*.4);i.fillStyle="#152436",i.beginPath(),i.arc(0,0,o,0,Cm),i.fill(),i.lineWidth=2,i.strokeStyle="#66ffbc",i.beginPath(),i.arc(0,0,o,-Math.PI/2,r*Cm-Math.PI/2),i.stroke(),i.scale(o/12,o/12),i.rotate(.2*Math.sin(n*15)),i.fillStyle="#ffdc84",i.beginPath(),i.moveTo(-7,4),i.bezierCurveTo(-3,1,-7,-6,0,-6),i.bezierCurveTo(7,-6,3,1,7,4),i.fill(),i.beginPath(),i.arc(0,5,1.8,0,Math.PI),i.fill(),i.restore()}function xA(i,t,e,n,s){const r=(t.x-n)*e,o=(t.z-s-.75)*e*Math.SQRT1_2,a=innerWidth/2-17,l=Math.max(32,innerHeight/2-(o<0?100:22));if(Math.abs(r)<a&&Math.abs(o)<l)return;const c=Math.min(a/Math.abs(r),l/Math.abs(o));i.save(),i.translate(n*e+r*c,s*e*Math.SQRT1_2+o*c),i.rotate(Math.atan2(o,r)),i.beginPath(),i.moveTo(12,0),i.lineTo(-7,9),i.lineTo(-3,0),i.lineTo(-7,-9),i.closePath(),i.fillStyle="#f33641",i.strokeStyle="#ffdf93",i.lineWidth=1.7,i.fill(),i.stroke(),i.restore()}function MA(i,t,e,n,s){for(const r of t.foes)!r.hp||r.kind<Lt||!(r.intent||r.dash)||(r.kind===qt?vA(i,r,e,t.time):xA(i,r,e,n,s))}const yA=""+new URL("luna-voice-CeIqU98j.mp3",import.meta.url).href,bA=""+new URL("ember-voice-DI6qo7Zc.mp3",import.meta.url).href,SA=""+new URL("fern-voice-CvmyCDte.mp3",import.meta.url).href,wA={luna:yA,ember:bA,fern:SA},TA={start:0,avoid:1,recover:2,evolve:3,king:4,win:5,lose:6},Lm=2,EA=10,AA={bolt:.05,slice:.05,hit:.04,kill:.07,hurt:.08,xp:.03,choose:.05};class RA{ctx;master;limiter;noiseBuffer;spoken;banks={};witch="luna";request=0;lastRemark=-1/0;voices=0;muted=!1;last={};unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window,e=window.AudioContext??t.webkitAudioContext;if(!e)return;const n=new e;this.ctx=n;const s=n.createDynamicsCompressor();s.threshold.value=-12,s.knee.value=6,s.ratio.value=16,s.attack.value=.002,s.release.value=.12,s.connect(n.destination);const r=n.createGain();r.gain.value=.7,r.connect(s),this.master=r,this.limiter=s,this.noiseBuffer=this.makeNoise(n);const o=n.createBuffer(1,1,n.sampleRate),a=n.createBufferSource();a.buffer=o,a.connect(n.destination),a.start()}silence(){this.request++,this.spoken?.stop(),this.spoken=void 0}prepare(t=this.witch){return this.witch=t,this.banks[t]??=fetch(wA[t]).then(e=>{if(!e.ok)throw new Error(`Voice bank: ${e.status}`);return e.arrayBuffer()}).then(e=>new OfflineAudioContext(1,1,24e3).decodeAudioData(e)).catch(e=>{console.warn("Voice unavailable",e),delete this.banks[t]})}speak(t,e=0){const n=this.ctx,s=this.master;if(!n||!s||this.muted)return;const r=n.currentTime;if((t==="avoid"||t==="recover")&&r-this.lastRemark<36)return;this.lastRemark=r,this.silence();const o=this.request;this.prepare().then(a=>{if(!a||this.request!==o||n.currentTime-r>1.5)return;const l=n.createBufferSource();l.buffer=a,l.connect(s),l.start(Math.max(n.currentTime,r+e),TA[t]*Lm,Lm),this.spoken=l})}mute(t){this.muted=t,t&&this.silence(),this.master&&(this.master.gain.value=t?0:.7)}play(t){const e=this.ctx;if(!e||this.muted)return;e.state==="suspended"&&e.resume();const n=e.currentTime,s=AA[t];if(s!==void 0){const o=this.last[t];if(o!==void 0&&n-o<s)return;this.last[t]=n}if(this.voices>=EA)return;const r=t==="bolt"?KA[this.witch]:QA[t];this.voices++,r(this,e,n,this.release)}release=()=>{this.voices--};makeNoise(t){const e=t.createBuffer(1,t.sampleRate,t.sampleRate),n=e.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;return e}bus(t){const e=t.createGain();return e.connect(this.master),e}noise(){return this.noiseBuffer}}function ei(i,t,e,n,s){i.frequency.setValueAtTime(e,t),i.frequency.exponentialRampToValueAtTime(Math.max(1,n),t+s)}function Bn(i,t,e,n,s){i.gain.setValueAtTime(0,t),i.gain.linearRampToValueAtTime(e,t+n),i.gain.exponentialRampToValueAtTime(8e-4,t+s)}function Mn(i,t,e,n,s,r,o,a,l){const c=t.createBufferSource();c.buffer=i.noise();const h=t.createBiquadFilter();h.type=o,h.frequency.value=a,h.Q.value=l;const u=t.createGain();return Bn(u,n,r,.002,s),c.connect(h),h.connect(u),u.connect(e),c.start(n),c.stop(n+s+.02),c}function CA(i,t,e,n){const s=i.bus(t),r=.16,o=t.createOscillator();o.type="sine",ei(o,e,520,1180,r);const a=t.createGain();Bn(a,e,.5,.004,r),o.connect(a),a.connect(s),o.start(e),o.stop(e+r+.02);const l=t.createOscillator();l.type="triangle",ei(l,e,1560,2600,r*.7);const c=t.createGain();Bn(c,e,.14,.002,r*.7),l.connect(c),c.connect(s),l.start(e),l.stop(e+r),l.onended=()=>{s.disconnect(),n()}}function LA(i,t,e,n){const s=i.bus(t),r=.14,o=t.createBufferSource();o.buffer=i.noise();const a=t.createBiquadFilter();a.type="bandpass",a.Q.value=1.4,a.frequency.setValueAtTime(3400,e),a.frequency.exponentialRampToValueAtTime(900,e+r);const l=t.createGain();Bn(l,e,.42,.001,r),o.connect(a),a.connect(l),l.connect(s),o.start(e),o.stop(e+r+.02),o.onended=()=>{s.disconnect(),n()}}function PA(i,t,e,n){const s=i.bus(t),r=.12,o=t.createOscillator();o.type="sine",ei(o,e,170,60,r);const a=t.createGain();Bn(a,e,.55,.001,r),o.connect(a),a.connect(s),o.start(e),o.stop(e+r+.02),Mn(i,t,s,e,.03,.22,"highpass",2200,.8),o.onended=()=>{s.disconnect(),n()}}function IA(i,t,e,n){const s=i.bus(t),r=t.createOscillator();r.type="sine",ei(r,e,220,55,.14);const o=t.createGain();Bn(o,e,.5,.001,.14),r.connect(o),o.connect(s),r.start(e),r.stop(e+.16);const a=e+.05,l=Mn(i,t,s,a,.22,.3,"lowpass",1600,.6);l.playbackRate.setValueAtTime(1,a),l.playbackRate.exponentialRampToValueAtTime(.4,a+.22),l.onended=()=>{s.disconnect(),n()}}function NA(i,t,e,n){const s=i.bus(t),r=.09,o=t.createOscillator();o.type="sine",ei(o,e,900,1500,r);const a=t.createGain();Bn(a,e,.26,.003,r),o.connect(a),a.connect(s),o.start(e),o.stop(e+r+.02),o.onended=()=>{s.disconnect(),n()}}function DA(i,t,e,n){const s=i.bus(t),r=[640,860,1180];r.forEach((o,a)=>{const l=e+a*.07,c=.22,h=t.createOscillator();h.type="triangle",h.frequency.setValueAtTime(o,l);const u=t.createGain();Bn(u,l,.3,.006,c),h.connect(u),u.connect(s),h.start(l),h.stop(l+c+.02),a===r.length-1&&(h.onended=()=>{s.disconnect(),n()})}),Mn(i,t,s,e,.3,.1,"highpass",5e3,.5)}function UA(i,t,e,n){const s=i.bus(t),r=.18,o=t.createOscillator();o.type="sawtooth",ei(o,e,140,50,r);const a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=900;const l=t.createGain();Bn(l,e,.4,.002,r),o.connect(a),a.connect(l),l.connect(s),o.start(e),o.stop(e+r+.02),o.onended=()=>{s.disconnect(),n()}}function kA(i,t,e,n){const s=i.bus(t),r=1.1,o=t.createOscillator();o.type="triangle",ei(o,e,320,520,.5);const a=t.createGain();a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(.4,e+.1),a.gain.setValueAtTime(.4,e+.6),a.gain.exponentialRampToValueAtTime(8e-4,e+r),o.connect(a),a.connect(s),o.start(e),o.stop(e+r+.05);const l=t.createOscillator();l.type="sine",l.frequency.setValueAtTime(520*1.5,e);const c=t.createGain();c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(.16,e+.25),c.gain.exponentialRampToValueAtTime(6e-4,e+r*.9),l.connect(c),c.connect(s),l.start(e+.08),l.stop(e+r),Mn(i,t,s,e+.05,r-.1,.1,"highpass",4500,.4),o.onended=()=>{s.disconnect(),n()}}function FA(i,t,e,n){const s=i.bus(t),r=1,o=t.createOscillator();o.type="sawtooth",ei(o,e,260,60,r);const a=t.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(1400,e),a.frequency.exponentialRampToValueAtTime(140,e+r);const l=t.createGain();l.gain.setValueAtTime(0,e),l.gain.linearRampToValueAtTime(.42,e+.08),l.gain.exponentialRampToValueAtTime(7e-4,e+r),o.connect(a),a.connect(l),l.connect(s),o.start(e),o.stop(e+r+.05),Mn(i,t,s,e,r*.6,.12,"lowpass",600,.6),o.onended=()=>{s.disconnect(),n()}}function OA(i,t,e,n){const s=i.bus(t),o=Mn(i,t,s,e,.05,.22,"bandpass",2600,1.2);o.onended=()=>{s.disconnect(),n()}}function zA(i,t,e,n){const s=i.bus(t),r=Mn(i,t,s,e,.56,.38,"bandpass",480,1.3),o=t.createOscillator();o.type="triangle",ei(o,e,155,380,.44);const a=t.createGain();Bn(a,e,.34,.16,.53),o.connect(a).connect(s),o.start(e),o.stop(e+.55),r.onended=()=>{s.disconnect(),n()}}function BA(i,t,e,n){const s=i.bus(t);Mn(i,t,s,e,.16,.22,"highpass",2100,.8);const r=Mn(i,t,s,e,.29,.75,"bandpass",1480,10);r.onended=()=>{s.disconnect(),n()}}function HA(i,t,e,n){const s=i.bus(t),r=t.createOscillator(),o=t.createGain();ei(r,e,140,1510,.29),Bn(o,e,.35,.19,.45),r.connect(o).connect(s),r.start(e),r.stop(e+.5);const a=Mn(i,t,s,e+.22,.68,.44,"bandpass",3280,3);a.playbackRate.exponentialRampToValueAtTime(.35,e+.87),a.onended=()=>{s.disconnect(),n()}}function GA(i,t,e,n){const s=Mn(i,t,i.bus(t),e,.48,.57,"bandpass",370,2.8);s.playbackRate.exponentialRampToValueAtTime(.43,e+.45),s.onended=n}function VA(i,t,e,n){const s=Mn(i,t,i.bus(t),e,.55,.33,"bandpass",1360,16);s.playbackRate.exponentialRampToValueAtTime(2.8,e+.55),s.onended=n}function WA(i,t,e,n){const s=i.bus(t);Bn(s,e,.22,.005,1.19);for(const r of[396,1054,1911]){const o=t.createOscillator();o.frequency.value=r,o.connect(s),o.start(e),o.stop(e+1.2),r===396&&(o.onended=n)}}function $A(i,t,e,n){const s=i.bus(t);Mn(i,t,s,e,.061,.31,"bandpass",2400,.84);const r=Mn(i,t,s,e,.34,.65,"lowpass",880,1.3);r.playbackRate.setValueAtTime(1.35,e),r.playbackRate.exponentialRampToValueAtTime(.34,e+.26),r.onended=()=>{s.disconnect(),n()}}function XA(i,t,e,n){const s=i.bus(t);Mn(i,t,s,e,.31,.22,"bandpass",2400,2).playbackRate.exponentialRampToValueAtTime(.42,e+.28);const o=t.createOscillator(),a=t.createGain();ei(o,e,1450,878,.083),Bn(a,e,.084,.008,.48),o.connect(a).connect(s),o.start(e),o.stop(e+.51),o.onended=()=>{s.disconnect(),n()}}function qA(i,t,e,n){const s=i.bus(t);Mn(i,t,s,e,.11,.4,"highpass",1900,.9),Mn(i,t,s,e+.036,.44,.76,"lowpass",620,2.1);const r=t.createOscillator();ei(r,e,192,48,.28);const o=t.createGain();Bn(o,e,.64,.006,.52),r.connect(o).connect(s),r.start(e),r.stop(e+.54),r.onended=n}function ZA(i,t,e,n){const s=i.bus(t);Mn(i,t,s,e,.065,.39,"highpass",3200,.7);const r=t.createOscillator(),o=t.createGain();r.type="triangle",ei(r,e,390,83,.125),Bn(o,e,.56,.003,.2),r.connect(o).connect(s),r.start(e),r.stop(e+.21),r.onended=n}function YA(i,t,e,n){const s=i.bus(t);Mn(i,t,s,e,.13,.39,"bandpass",3150,2.4).playbackRate.exponentialRampToValueAtTime(.49,e+.11);const o=t.createOscillator(),a=t.createGain();ei(o,e,980,430,.055),Bn(a,e,.29,.002,.16),o.connect(a).connect(s),o.start(e),o.stop(e+.17),o.onended=n}const KA={luna:CA,ember:ZA,fern:YA},QA={slice:LA,hit:PA,kill:IA,xp:NA,level:DA,hurt:UA,win:kA,lose:FA,choose:OA,warning:zA,ward:BA,evolve:HA,snort:GA,draw:VA,knell:WA,flare:$A,slam:qA,bloom:XA},Pm={calm:24,hit:46,joy:19,resolve:33,cheer:11,shock:45,wink:25,down:52},JA=new mn({color:5385010,side:yi});function Im(i){const t=[],e=[];for(let r=0;r<=20;r++){const o=r/20,a=.121+.417*o,l=1-(2*o-1)**2,c=.56+(i?.088:-.039)*l,h=.582-.64*a*a,u=.008+.023*Math.pow(l,.6);t.push(a,c+u,h,a,c-u*.75,h);const f=r*2;r&&e.push(f-2,f-1,f,f,f-1,f+1)}const n=new Ye;n.setAttribute("position",new oe(t,3)),n.setIndex(e);const s=new Te(n,JA);return s.visible=!1,s}function jA(i,t){const e=i.geometry,n=e.getAttribute("position"),s=e.getAttribute("uv"),r=new qe(new Float32Array(n.count*3),3),o=new qe(new Float32Array(n.count*3),3),a=new qe(new Float32Array(n.count*3),3);for(let l=0;l<n.count;l++){const c=n.getX(l),h=n.getY(l),u=n.getZ(l),f=Math.abs(c);if(f<.065||f>.632||u<.235||h<3.5||h>4.22)continue;const d=!t&&s.getX(l)>.9,p=Math.min(1,Math.abs(f-.329)/.206),_=t||d?1:se.smoothstep(h,3.52,3.72)*(1-se.smoothstep(h,4,4.19))*se.smoothstep(f,.068,.14)*(1-se.smoothstep(f,.51,.61)),g=3.81+(h-3.83)*(t?.018:d?.17:.08)-h,v=t?-.015:d?.009:0,y=_*(g-.039*(1-p*p)),M=_*(g+.088*(1-p*p));r.setXYZ(l,0,y,v),o.setXYZ(l,0,M,v),c<0&&a.setXYZ(l,0,M,v)}e.morphTargetsRelative=!0,e.morphAttributes.position=[r,o,a],i.updateMorphTargets()}class t4{lids=[];left;right;mouth;cell=-1;relaxed=Im(!1);relaxedRight=this.relaxed.clone();smiling=Im(!0);smilingRight=this.smiling.clone();constructor(t){this.relaxedRight.scale.x=this.smilingRight.scale.x=-1,t.getObjectByName("Head").add(this.relaxed,this.relaxedRight,this.smiling,this.smilingRight),this.left=t.getObjectByName("BrowL"),this.right=t.getObjectByName("BrowR"),t.traverse(e=>{if(!(e instanceof Te))return;const n=e.material;n.name==="mouth"&&(this.mouth=n.map),(n.name==="face"||n.name==="material")&&(jA(e,n.name==="material"),this.lids.push(e.morphTargetInfluences))})}pose(t,e,n,s=1){const r=t==="joy"||t==="cheer"||t==="hit",o=t==="wink",a=r||o?e:0,l=o?a*s:0;for(const u of this.lids)u[0]=n*(1-a),u[1]=a-l,u[2]=l;this.relaxed.visible=this.relaxedRight.visible=n>.76&&a<.2,this.smiling.visible=a-l>.75,this.smilingRight.visible=a>.75;const c=(t==="resolve"?-.36:t==="down"||t==="hit"?.29:0)*e;this.left.rotation.z=c,this.right.rotation.z=-c;const h=e>.3?Pm[t]:Pm.calm;h!==this.cell&&(this.cell=h,this.mouth.offset.set(h%8/8,(Math.floor(h/8)-3)/8-(h===24?0:.006)))}}const il=2,ie=se.smoothstep,e4=new Ti,Nm=new pn;class Vn{saved=new pn;active=!1;joint;constructor(t,e){this.joint=t.getObjectByName(e)}turn(t,e,n){this.active||this.saved.copy(this.joint.quaternion),this.active=!0,Nm.setFromEuler(e4.set(t,e,n)),this.joint.quaternion.premultiply(Nm)}restore(){this.active&&(this.joint.quaternion.copy(this.saved),this.active=!1)}}class n4{face;spine;head;right;left;elbow;wrist;wand;thigh;tail;lock;calf;brim;wings;scarf;entrance=0;pose="calm";start=-1/0;duration=0;expression="calm";witch;constructor(t,e){this.witch=e,this.face=new t4(t),this.spine=new Vn(t,"Spine"),this.head=new Vn(t,"Head"),this.right=new Vn(t,"UpperArmR"),this.left=new Vn(t,"UpperArmL"),this.elbow=new Vn(t,"ForearmR"),this.wrist=new Vn(t,"HandR"),this.wand=new Vn(t,"GripL"),this.thigh=new Vn(t,"ThighR"),this.tail=new Vn(t,"HairTipL"),this.lock=new Vn(t,"HairTipR"),this.calf=new Vn(t,"ShinR"),e==="luna"&&(this.brim=new Vn(t,"Hat")),e==="ember"&&(this.scarf=new Vn(t,"Scarf")),e==="fern"&&(this.wings=[new Vn(t,"FanL"),new Vn(t,"FanR")])}restore(){this.spine.restore(),this.head.restore(),this.right.restore(),this.left.restore(),this.elbow.restore(),this.wrist.restore(),this.wand.restore(),this.thigh.restore(),this.tail.restore(),this.lock.restore(),this.calf.restore(),this.brim?.restore(),this.scarf?.restore(),this.wings?.[0].restore(),this.wings?.[1].restore()}fan(t,e){this.wings&&(this.wings[0].turn(0,t,e),this.wings[1].turn(0,-t,-e))}react(t,e,n){this.pose=t,this.start=e,this.duration=n}salute(t,e){this.right.turn(-1.56*t+.42*e,-.34*t+.18*e,-.74*t-.06*e),this.elbow.turn(-.72*t-.08*e,.19*t+.29*e,-.45*t+.47*e),this.wrist.turn(-.36*t-.05*e,.36*t-.15*e,.13*t-.12*e)}poseForPlayer(t){const e=ie(t,0,.14)*(1-ie(t,.14,.36)),n=ie(t,.09,.45)*(1-ie(t,1.35,1.86)),s=n*ie(t,.54,.82),r=n-s,o=Math.sin((t-.49)*9)*s;if(this.spine.turn(.1*e-.032*s,-.042*n,-.055*r+.031*s),this.tail.turn(.16*n,0,.15*s+.05*o),this.lock.turn(.12*n,0,-.16*s-.06*o),this.witch==="luna")this.right.turn(-.47*r-.02*s,.62*r-.33*s,-.71*r-.91*s),this.elbow.turn(-.33*r-.42*s,-.2*r-.05*s,.93*r+.73*s),this.wrist.turn(.45*s,-.46*r-.13*s,-.44*s+.09*o),this.head.turn(.06*r-.04*s,-.17*r,.11*r+.16*s),this.brim?.turn(.07*e,-.13*s,-.094*s),this.thigh.turn(-.14*s,0,-.2*s),this.calf.turn(.82*s+.07*o,0,0);else if(this.witch==="ember")this.salute(n,s),this.right.turn(-.12*r-.29*s,-.029*n,.05*n),this.wrist.turn(0,.36*n,.06*n),this.head.turn(.16*n,.03*n,.25*n-.04*o),this.scarf?.turn(.22*n,-.23*s,.21*o),this.left.turn(-.17*s,-.09*n,-.26*n),this.wand.turn(-.19*s,0,.14*n),this.thigh.turn(-.12*r,0,-.071*n),this.calf.turn(.36*r,0,0);else{this.right.turn(-.42*r-.47*s,.34*r-.04*s,-.42*r-.27*s),this.elbow.turn(-.19*r+.25*s,.22*r-.15*s,.1*r+.12*s),this.wrist.turn(-.59*r+.62*s,.21*r-.42*s,-.21*r-.29*s),this.wrist.turn(.85*s,-.035*s,.02*s),this.right.turn(.075*s,0,-.024*s);const a=s*(1-ie(t,1.12,1.58));this.head.turn(.08*r+.18*a-.04*o,-.13*r-.32*a,.09*r-.23*a),this.fan(.35*r-.09*s+.15*o,-.12*r+.11*s)}}animate(t,e,n=1/0){const s=t%8.6,r=t-this.start,o=e&&n<il,a=s-2.12,l=e&&a>0&&s<2.92&&(n<a||n-a>=il);let c=l?"wink":r<this.duration?this.pose:"calm",h=l?ie(s,2.12,2.27)*(1-ie(s,2.74,2.92)):ie(r,0,.06)*(1-ie(r,this.duration-.15,this.duration));const u=o?ie(n,0,.18)*(1-ie(n,1.68,il)):0,f=l?h*(1-u):0;let d=1;o&&u>.01&&(h=u,this.witch==="luna"?(c=n<.56?"shock":"wink",c==="wink"&&(h*=ie(n,.56,.67))):this.witch==="ember"?(c=n<.62?"cheer":"wink",d=ie(n,.62,.76)):(c="joy",h*=1-ie(n,.55,.7)+ie(n,1.32,1.5)));const p=Math.min(Math.abs(s-1.08),Math.abs(s-4.91),Math.abs(s-5.17),Math.abs(s-7.77));if(this.expression=h>.3?c:"calm",this.face.pose(c,h,(1-u)*(1-ie(p,.012,.088)),d),this.scarf){const _=t*(e?3.3:8.4);this.scarf.turn(-.09+.09*Math.cos(_),.16*Math.sin(_*.63),.1*Math.sin(_))}if(this.wings){const _=t*(e?3.8:7.9);this.fan(.05+.18*Math.sin(_),.053*Math.cos(_))}if(e){const _=Math.sin(t*2.3);if(this.witch==="ember")this.left.turn(-.283,.088,.031+_*.045),this.wand.turn(-.173,-.191,-.139+.05*_),this.right.turn(-.687,-.038,.752-f*.29),this.elbow.turn(.065,.246,-.053+f*.87),this.wrist.turn(.196,1.209-f*.6,-.555+f*.43);else if(this.witch==="fern"){const m=f;this.left.turn(-.14,.22,.08+.06*_),this.wand.turn(-.42+.04*_,.06,-.425+.065*m),this.right.turn(-.39-.13*m,-.07,.22),this.elbow.turn(-.855,.041,.605),this.wrist.turn(.232,.036,.457),this.head.turn(-.04,-.13,.14-.18*m),this.spine.turn(.146*m,-.045,-.058)}else this.right.turn(-.69,.17,.29),this.left.turn(-.08,-.21,.02);this.spine.turn(.014*_,0,.021*_),this.tail.turn(.029*_,0,.081*Math.sin(t*2.3-.54)),this.lock.turn(-.023*_,0,.066*Math.sin(t*2.3-.88)),this.brim?.turn(.032*Math.sin(t*2.3-.41),0,0)}if(o&&this.poseForPlayer(n),l)this.head.turn(-.04*f,0,.16*f);else{if(o)return;c==="hit"?(this.spine.turn(-.21*h,0,-.08*h),this.head.turn(-.08*h,0,.12*h)):(c==="joy"||c==="wink")&&this.head.turn(-.055*h,0,.09*h)}}cast(t,e,n,s){if(this.witch==="luna")return;const r=ie(e,0,n*.55)*(1-ie(e,n*.55,n)),o=ie(e,n*.58,n)*(1-ie(e,n,1)),a=s*(o-r*.62);if(this.witch==="fern"){const l=t===1,c=s*r;if(this.fan(.19*c-.16*a,(t===2?.2:.069)*a),t===2){const h=s*ie(e,.05,n)*(1-ie(e,n,1));this.spine.turn(-.22*h,-.48*r*s,.16*h),this.head.turn(.15*h,.34*r*s,-.19*h),this.right.turn(-.36*h,0,.54*h),this.wrist.turn(0,.57*h,-.36*h)}this.left.turn((l?.49:-.22)*a,.16*a,(l?-.43:.37)*a),this.wand.turn((l?-.58:.39)*a,.21*a,(l?-.46:.54)*a),this.right.turn(-.29*c,.22*c,(l?-.71:.43)*a),this.elbow.turn(-.27*a,.17*a,.43*c);return}if(t===2){const l=s*ie(e,n,n+.1)*(1-ie(e,n+.1,1));this.scarf?.turn(.18*a-.28*l,.27*l,0),this.spine.turn(.16*a-.54*l,.26*a,-.12*l),this.head.turn(.23*l,-.14*a,.08*a),this.left.turn(-.52*a-.37*l,.24*a,.3*a),this.wand.turn(.71*a,0,-.17*a),this.right.turn(-.13*a,0,-.44*a)}else{const l=t?-a:a;this.scarf?.turn(.1*a,-.28*l,0),this.spine.turn(.04*a,.25*l,.11*l),this.head.turn(0,-.16*l,-.09*l),this.left.turn(-.16*a,.37*l,.25*l),this.wand.turn(.33*a,0,.49*l),this.right.turn(.21*a,-.29*l,-.23*l)}}celebrate(t){this.entrance=Math.atan2(Math.sin(t),Math.cos(t))}victory(t,e){const n=ie(e,.03,.42),s=ie(e,.19,.41)*(1-ie(e,.41,.56)),r=se.clamp((e-.48)/.67,0,1),o=4*r*(1-r),a=ie(e,.45,1.12),l=ie(e,1.09,1.2)*(1-ie(e,1.2,1.43)),c=ie(e,1.22,1.58),h=c*Math.sin((e-1.56)*15)*Math.exp(-Math.max(0,e-1.8)*2.7),u=Math.sin(Math.max(0,e-1.16)*17)*Math.exp(-Math.max(0,e-1.16)*4);if(t.rotation.y=this.entrance*(1-n)+Math.PI*2*a-.18*c,t.position.y=.62*o,t.scale.y=t.scale.x*(1-.072*s-.09*l+.028*u),this.spine.turn(.29*s-.14*o+.25*l,.12*o,-.08*c),this.head.turn(.16*s-.1*o+.15*l-.08*c,.13*c,.105*c+.09*u),this.brim?.turn(.14*u,0,.16*o),this.witch==="ember"){const _=ie(e,1.26,1.52)*(1-ie(e,1.7,2.14));this.scarf?.turn(.11*o-.28*l,.48*o,.18*u),this.left.turn(-.38*s,.26*c,.86*o+.68*c+.66*_),this.wand.turn(.2*o+.1*c+.3*_-.14*u,-.66*o-.7*c,.77*o+.48*c+.83*_),this.right.turn(-.31*s-.69*c,-.04*c,-1.41*o+.75*c),this.elbow.turn(.065*c,.25*c,-.05*c),this.wrist.turn(.2*c,1.2*c,-.56*c),this.salute(c,ie(e,1.67,1.95))}else if(this.witch==="fern"){const _=ie(e,1.32,1.73)*(1-ie(e,1.82,2.32));this.fan(.4*s-.23*o+.35*_,.24*o-.14*_),this.spine.turn(.39*_,-.17*c,.13*c),this.head.turn(-.06*c,.09*c,-.14*c),this.right.turn(-.39*c,-.07*c,-1.24*o+.22*c),this.elbow.turn(-.85*c,.04*c,.61*c),this.wrist.turn(.23*c,.04*c,.46*c),this.right.turn(-.39*c,-.04*c,-.29*c),this.elbow.turn(.25*c,-.15*c,.12*c),this.wrist.turn(1.47*c,-.45*c,-.27*c),this.left.turn(-.36*s,.18*c,.47*o+.31*c+.11*_),this.wand.turn(-.55*c,-.32*c,.07*c-.38*_),t.scale.y*=1-.064*_}else this.right.turn(-.36*s-.27*c,0,-.93*o-1.08*c+.06*h),this.elbow.turn(-.16*c,0,1.09*c-.26*h),this.wrist.turn(0,.93*c,.19*c-.25*h),this.left.turn(-.44*s,-.15*c,.48*o+.21*c),this.wand.turn(.5*c-.21*u,-.05*c,-.18*c);const f=(this.witch==="fern"?.34:1)*ie(e,1.28,1.64)*(1-ie(e,2.04,2.42));this.thigh.turn(-.22*f,0,-.16*f),this.calf.turn(1.02*o+.95*f,0,0),this.tail.turn(.36*o-.23*u,0,.48*o-.13*f),this.lock.turn(.24*o-.17*u,0,.33*o+.16*f);const d=e<.42?"shock":e<1.27?"joy":this.witch==="fern"?e<2.09?"joy":"calm":e<1.77?"cheer":"wink",p=this.witch==="ember"?1:1-ie(e,2.26,2.5);this.expression=d,this.face.pose(d,p,0,ie(e,1.77,1.9))}}const Ba=se.smoothstep,i4=new Path2D("M0 19C-5 14 -21 5 -21 -7C-21 -20 -7 -23 0 -13C7 -23 21 -20 21 -7C21 5 5 14 0 19Z"),s4=new Path2D("M-18 -6C-18 -17 -6 -20 0 -9Q9 -19 16 -10Q5 -8 -1 3Q-9 -2 -16 0Z"),r4=new Path2D("M15 0Q23 0 34 -14Q36 -5 30 -1L33 -1Q32 4 26 5L29 6Q28 11 18 10L12 6Z"),o4=new Path2D("M0 -27L6 -8L21 -17L12 -3L30 2L10 7L17 20L3 12L-3 29L-7 11L-22 17L-13 3L-29 -1L-10 -6L-16 -21L-4 -12Z"),Nh=new Path2D("M1 -20Q3 -3 17 0Q3 3 -1 21Q-3 4 -18 0Q-3 -3 1 -20Z"),a4=new Path2D("M1 3Q8 -17 23 -21C29 -23 26 -5 17 0Q24 9 12 17Q8 20 1 3Z"),l4=new Path2D("M3 1Q10 -13 22 -17Q22 -5 15 -2ZM5 3Q19 0 15 9Q10 18 5 3Z"),c4=new Path2D("M8 -4Q13 -12 20 -14Q18 -9 8 -4M7 5Q17 1 13 8Q11 12 7 5"),h4=new Path2D("M0 3Q-1 -9 -7 -10M0 3Q1 -9 7 -10"),u4=new Path2D("M0 -11Q5 -14 7 -9Q9 0 0 12Q-9 0 -7 -9Q-5 -14 0 -11"),l2={luna:"#ff6495",ember:"#ff973d",fern:"#ffaca0"},c2={luna:.62,ember:.45,fern:.68},Mc=new P,Pu=new P;function Sl(i,t,e,n){i.strokeStyle=n,i.stroke(t),i.fillStyle=e,i.fill(t)}function f4(i,t){i.rotate(-.16+.14*Math.sin(7*t));for(let e=-1;e<=1;e+=2)i.save(),i.scale(e,1),i.rotate(.18*Math.sin(15*t)),Sl(i,r4,"#fff5da","#d67e71"),i.restore();Sl(i,i4,"#db245d","#ffe396"),i.fillStyle="#ff81a1",i.fill(s4),i.fillStyle="#fff9dd",i.beginPath(),i.ellipse(-11,-11,4,2.4,-.48,0,Math.PI*2),i.fill(),i.translate(10,-5),i.scale(.35,.38),i.fill(Nh)}function d4(i,t){i.rotate(.83*t-.32),Sl(i,o4,"#ff6533","#ffcc5b"),i.rotate(-1.2*t),Sl(i,Nh,"#fffbd2","#ffad2a")}function p4(i,t){i.rotate(-.22+.34*Math.sin(7*t));for(let e=-1;e<=1;e+=2)i.save(),i.scale(e*(.74+.26*Math.cos(t*22)),1),Sl(i,a4,"#74234e","#ffe7a1"),i.fillStyle="#ff8b84",i.fill(l4),i.fillStyle="#c1fff1",i.fill(c4),i.restore();i.strokeStyle="#fff6b0",i.lineWidth=1.7,i.stroke(h4),i.beginPath(),i.ellipse(0,2,2.1,6.5,0,0,Math.PI*2),i.fillStyle="#ffe999",i.fill()}const m4={luna:f4,ember:d4,fern:p4};function g4(i,t,e,n){const s=1-(1-Math.min(1,e*2.5))**3;for(let r=0;r<11;r++){const o=r*2.39996+.39*e,a=(32+r%4*6)*s,l=Math.max(0,Math.sin(e*6.5-r*.71)),c=t==="fern"&&r%3===0,h=(c?.4:.085+.21*l)*(1-n)*s;i.save(),i.translate(Math.cos(o)*a,Math.sin(o)*a+(c?105*e*e:-e*8)),i.scale(h,h),i.fillStyle=r%2?"#fff5bb":l2[t],c&&i.rotate(o+6*e),i.fill(c?u4:Nh),i.restore()}}function _4(i,t){for(let e=1;e<=5;e++){const n=(.33-.04*e)*Ba(t,.04*e,.04*e+.14);i.save(),i.translate(6*e+13*Math.sin(5*t-e*.6),e*16),i.scale(n,n),i.fillStyle=e%2?"#ffadc6":"#fff2bd",i.fill(Nh),i.restore()}}function v4(i,t,e,n,s,r,o){const a=o-c2[t],l=t==="ember",c=t==="fern",h=l?.83:1.28;if(a<=0||a>=h)return;const u=Ba(a,h-.38,h);l?Mc.set(-.49,1.28,.77).applyMatrix4(n.matrixWorld).project(s):Mc.set(-.09,c?.32:.21,-.035).applyMatrix4(e.matrixWorld).project(s);let f=(1+Mc.x)*innerWidth*.5,d=(1-Mc.y)*innerHeight*.5;if(l){const m=Ba(a,.05,.45);f-=r*.35*m,d-=r*(.07+.19*m+.12*u)}else{Pu.set(0,.28,.55).applyMatrix4(n.matrixWorld).project(s);const m=Ba(a,c?.26:.12,.66),g=c?.67+.08*Math.sin(9*a):.81+.08*Math.cos(6*a),v=c?.25+.13*Math.sin(7*a):.38;f=se.lerp(f,(1+Pu.x)*innerWidth*.5-g*r,m),d=se.lerp(d-.11*r,(1-Pu.y)*innerHeight*.5-v*r,m),d-=(u*.32+(c?.04:.12)*Math.sin(a*3.5))*r}const p=r/148*(l?.73:c?.95:.88);i.save(),i.translate(f,d),i.scale(p,p),i.lineJoin="round",i.lineWidth=3.4,i.globalAlpha=1-u,g4(i,t,a,u),t==="luna"&&_4(i,a);const _=Ba(a,0,.15)*(1+.2*Math.sin(a*20-1.5)*Math.exp(-a*3))*(1-u*.72);i.scale(_,_),i.shadowColor=l2[t],i.shadowBlur=8*p,m4[t](i,a),i.restore()}const x4=""+new URL("daybreak-DFiKg6dF.svg",import.meta.url).href,h2=new aa().load(x4);h2.colorSpace=We;const uh=new lt,u2=new lt,fh=new mn({map:h2,transparent:!0,depthTest:!1,depthWrite:!1}),ca=new Te(new Pn(2,2),fh);ca.frustumCulled=!1;ca.renderOrder=1e3;ca.visible=!1;fh.onBeforeCompile=i=>{i.uniforms.stageCenter={value:uh},i.uniforms.stageScale={value:u2},i.vertexShader=`uniform vec2 stageCenter;
    uniform vec2 stageScale;
    varying vec2 vMapUv;
    void main() {
      vMapUv = (uv - stageCenter) * stageScale + .5;
      gl_Position = vec4(position.xy, 0., 1.);
    }`};function M4(i,t,e,n,s){const r=se.smootherstep(s,1.75,2.5),o=e>t,a=o?.5:.5-.25*r,l=o?.5-.211*r:.5;uh.set(a,1-l),u2.set(t/(10*n),e/(5*n)),fh.opacity=se.smoothstep(s,.58,1.14),ca.visible=fh.opacity>0,i.setViewOffset(t,e,t*(.5-a),e*(.5-l),t,e)}const y4=2*Math.PI,b4=["#fff4c4","#ffbd65","#ff8e90","#fbe4fd"];function S4(i,t,e,n,s){const r=Math.min(e,n);i.save(),i.translate(e*uh.x,n*(1-uh.y));for(let o=0;o<76;o++){const a=o*.618034%1,l=t-.56-a*.77;if(l<=0)continue;const c=o*2.39996,u=(1-(1-Math.min(1,l*1.7))**3)*(.3+.45*(o*.376%1)),f=Math.cos(c)*u*e,d=Math.sin(c)*u*n-.18*n+(l-.3)**2*.14*n,p=se.smoothstep(Math.abs(f)/r,.13,.26),_=Math.max(1.9,r*.006)*(1+a);i.save(),i.translate(f,d),i.globalAlpha=s*p*Math.min(1,l*7,Math.max(0,(2.3-l)*2)),i.fillStyle=b4[o%4],o%3===0?(i.scale(_,_),i.beginPath(),i.moveTo(0,-2.8),i.quadraticCurveTo(.1,-.17,1.7,0),i.quadraticCurveTo(.1,.17,0,2.8),i.quadraticCurveTo(-.1,.17,-1.7,0),i.quadraticCurveTo(-.1,-.17,0,-2.8),i.fill()):(i.rotate(c+l*4),i.beginPath(),i.ellipse(0,0,_*.78*Math.abs(Math.cos(c+l*6)),_*1.65,0,0,y4),i.fill()),i.restore()}i.restore()}const w4=`<svg viewBox="0 0 400 165" role="img" aria-label="Midnight Coven" class="wordmark">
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
</svg>`,T4=`<svg class="clock-ribbon" viewBox="0 0 108 84" aria-hidden="true" preserveAspectRatio="none">
  <path d="M8 -6H100L98 52L85 51L82 61L54 70L26 61L23 51L10 52Z" fill="#20142f" stroke="#422035" stroke-width="3"/>
  <path d="M11 -6H97L95 49L84 48L80 58L54 67L28 58L24 48L13 49Z" fill="#481f43" stroke="#e9a357" stroke-width="1.6"/>
  <path d="M16 -6H92L91 44L81 44L77 54L54 62L31 54L27 44L17 44Z" fill="#241431" stroke="#a56a5c" stroke-width=".8"/>
  <path d="M27 54L54 62L81 54L54 66Z" fill="#ffd583"/>
  <path d="M54 53L58 63L67 65L58 68L54 81L50 68L41 65L50 63Z" fill="#fcca77" stroke="#5a3345"/>
  <path d="M54 57L56 65L54 74L52 65Z" fill="#fff0bb"/>
  <path d="M9 37L13 41L17 37L13 32ZM99 37L95 41L91 37L95 32Z" fill="#ffce78"/>
</svg>`,Dm=`<svg class="compass" viewBox="0 0 68 68" aria-hidden="true">
  <path d="M5 34L0 38L7 41L3 47L12 46Q24 67 53 52L62 55L59 46L67 42L62 37L65 32L58 29Q55 8 36 5L28 1L22 7L14 6L13 12L4 15L8 20ZM32 6a26 26 0 1 0 .01 0Z" fill-rule="evenodd" fill="#2e1936" stroke="#ba7149"/>
  <circle cx="32" cy="32" r="26.5" stroke="#ffe596" fill="none" stroke-width="2.3"/>
  <path d="M9 34A24 24 0 0 0 52 45Q34 62 12 38Z" fill="#faac50"/>
  <path d="M17 49C18 55 26 61 32 54C38 61 46 55 47 49L34 52L32 50L30 52Z" fill="#a93959" stroke="#f7b961"/>
  <path d="M32 45L35 52L41 54L35 56L32 66L29 56L23 54L29 52Z" fill="#ffeea6" stroke="#a45b47"/>
  <path d="M32 50L34 54L32 60L30 54Z" fill="#ee5464"/>
</svg>`,yt="#2b1333",E4="#f9e9c6",Ca="#38213d",Iu="#241023",hn="#932743",Ir="#5c1529",yo="#c84f6e",bo="#1d1028",Nr="#3a2548",Fe="#c99a4a",si="#8a641f",Pe="#f3d68c",Cn="#33c9d4",La="#1b8891",jt="#b4f4f0",ji="#fff6da",Et=(i,t,e,n=ji)=>`<path d="M${i} ${t-4*e}Q${i+e} ${t-e} ${i+4*e} ${t}Q${i+e} ${t+e} ${i} ${t+4*e}Q${i-e} ${t+e} ${i-4*e} ${t}Q${i-e} ${t-e} ${i} ${t-4*e}Z" stroke="${si}" stroke-width=".9" fill="${n}"/>`,Oe='<svg viewBox="-5 -5 74 74" aria-hidden="true">',Gf={afterglow:`${Oe}
<path fill="${Nr}" stroke="${yt}" stroke-width="2.8" d="M9 27Q14 6 40 5Q24 15 24 25Q30 40 58 34Q40 51 18 42Z"/>
<path d="M11 26Q18 9 34 8Q15 24 27 33Q36 40 50 38Q21 51 11 26" fill="${Pe}"/>
<path d="M29 30 9 48M33 31 25 56M38 34 47 51" fill="none" stroke="${yt}" stroke-width="6" stroke-linecap="round"/>
<path d="M29 30 9 48M33 31 25 56M38 34 47 51" fill="none" stroke="#ef729a" stroke-width="2.7"/>
<g stroke="${yt}" stroke-width="1.7" stroke-linejoin="round">${Et(9,48,2.3,Pe)}${Et(25,55,2.8,ji)}${Et(47,51,2.2,Pe)}${Et(41,18,3.2,"#f66797")}${Et(56,10,1.25,ji)}</g>
${Et(41,18,1.41)}
</svg>`,flashpoint:`${Oe}
<path d="M8 18 23 23 17 4Q30 9 34 19L45 3 43 23 59 15 51 33 63 39 44 44 52 58 33 51 19 61 20 47 3 49 12 36 1 30 13 29Z" fill="#de3f26" stroke="${yt}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M12 27 25 31 22 13 34 25 41 13 40 30 54 24 46 34 54 38 39 39 43 51 34 45 25 54 24 42 10 44 19 36Z" fill="#ffad3f"/>
<circle cx="32" cy="34" r="13" fill="${bo}" stroke="${yt}" stroke-width="2.7"/>
<path d="M24 28 32 24 41 29 40 39 32 44 24 39Z" fill="${hn}" stroke="${Pe}" stroke-width="2"/>
${Et(32,34,2.2,ji)}${Et(11,10,1.34,hn)}${Et(58,50,1.2,hn)}
</svg>`,quickbloom:`${Oe}
<path d="M32 61Q3 54 4 26Q17 26 33 47Q44 24 61 22Q62 51 32 61Z" fill="#247867" stroke="${yt}" stroke-width="2.5"/>
<path fill="none" d="M10 33 32 57 55 30M47 40 56 38M24 50 12 46" stroke="#9adba1" stroke-width="2.2"/>
<circle cx="32" cy="27" r="22" fill="${Pe}" stroke="${yt}" stroke-width="2.2"/>
<circle cx="32" cy="27" r="18" fill="#267d77" stroke="${yt}" stroke-width="2.2"/>
<g stroke="${yt}" stroke-width="1.8" fill="#ffa69d">${[0,72,144,216,288].map(i=>`<path d="M32 26Q17 15 32 4Q47 15 32 26" transform="rotate(${i} 32 27)"/>`).join("")}</g>
<path fill="none" stroke="${yt}" stroke-linecap="round" stroke-width="4.5" d="M32 13V27L42 32"/>
<circle cx="32" cy="27" r="4" fill="${Pe}" stroke="${yt}" stroke-width="1.9"/>
</svg>`,slice:`${Oe}
<g transform="rotate(-24 32 32)">
<path d="M14 10 C8 8 6 16 10 18 C4 24 2 36 10 46 C20 56 38 54 46 44 C34 50 18 44 14 32 C11 23 18 14 26 12 C21 8 17 9 14 10Z" fill="${hn}" stroke="${yt}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M12 16 C8 24 8 34 14 42 C11 32 12 23 18 16Z" fill="${Ir}"/>
<path d="M18 13 C28 11 36 18 40 28 C35 20 27 15 19 16Z" fill="${yo}"/>
<path d="M44 42 L50 48 L45 50 L41 46Z" fill="${Fe}" stroke="${yt}" stroke-width="2"/>
<path d="M46 44 L50 48" stroke="${Pe}" stroke-width="1.6"/>
</g>
<path d="M49 9Q38 29 18 33Q40 32 49 9" fill="${Fe}"/>
${Et(50,10,2.4)}
${Et(22,50,1.8,jt)}
</svg>`,return:`${Oe}
<path d="M22 8C56 0 69 46 44 55M43 55C6 68-4 17 22 8Z" fill="none" stroke="${si}" stroke-width="1.7" stroke-dasharray="1 4" stroke-linecap="round"/>
<g transform="translate(12 8) rotate(14)">
<path d="M18 4 A11 11 0 1 0 18 24 A8 8 0 1 1 18 4Z" fill="${hn}" stroke="${yt}" stroke-width="2.4"/>
<path d="M17 6A8 8 0 0 0 17 21 A5.5 5.5 0 0 1 17 6Z" fill="${yo}"/>
<path d="M4 14L-6 10M4 14L-7 16M4 14L-5 19" stroke="${Fe}" stroke-width="2" stroke-linecap="round"/>
</g>
<g transform="translate(52 56) rotate(-166)">
<path d="M18 4 A11 11 0 1 0 18 24 A8 8 0 1 1 18 4Z" fill="${Cn}" stroke="${yt}" stroke-width="2.4"/>
<path d="M17 6A8 8 0 0 0 17 21 A5.5 5.5 0 0 1 17 6Z" fill="${jt}"/>
<path d="M4 14L-6 10M4 14L-7 16M4 14L-5 19" stroke="${Fe}" stroke-width="2" stroke-linecap="round"/>
</g>
${Et(34,12,1.3)}
${Et(52,44,1.6,jt)}
</svg>`,volley:`${Oe}
<g transform="translate(32 54)">
<path d="M0 0 L-5 -38 L2 -30 L7 -40 L0 0Z" fill="${Cn}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M0 0 L2 -30 L-2 -24Z" fill="${La}"/>
<path d="M0 0 L-18 -30 L-9 -24 L-7 -34 L0 0Z" fill="${hn}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round" transform="rotate(-8)"/>
<path d="M0 0 L22 -28 L12 -22 L12 -32 L0 0Z" fill="${hn}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round" transform="rotate(8)"/>
<path d="M0 0 L-9 -24 L-5 -20Z" fill="${yo}" transform="rotate(-8)"/>
<path d="M0 0 L12 -22 L7 -18Z" fill="${yo}" transform="rotate(8)"/>
<path d="M-6 2 Q0 -6 6 2 Q0 8 -6 2Z" fill="${Fe}" stroke="${yt}" stroke-width="2"/>
</g>
${Et(16,10,2,jt)}
${Et(48,14,2.3)}
${Et(32,6,1.6,jt)}
</svg>`,loom:`${Oe}
<path d="M32 6 L56 32 L32 58 L8 32Z" fill="${Ca}" stroke="${Fe}" stroke-width="3.6" stroke-linejoin="round"/>
<path d="M32 6 L56 32 L32 32Z" fill="${Nr}" opacity="0.45"/>
<path d="M8 32 L32 32 L32 58Z" fill="${Iu}" opacity="0.4"/>
<path d="M16 34 L28 46 M36 22 L50 30 M22 20 L42 44" stroke="${Cn}" stroke-width="2.2" stroke-linecap="round" opacity="0.9"/>
${Et(32,6,1.7,Pe)}
${Et(56,32,1.7,Pe)}
${Et(32,58,1.7,Pe)}
${Et(8,32,1.7,Pe)}
${Et(16,34,1.8,ji)}
${Et(28,46,1.8,ji)}
${Et(36,22,1.8,ji)}
${Et(50,30,1.8,ji)}
${Et(22,20,1.8,ji)}
${Et(42,44,1.8,ji)}
</svg>`,nova:`${Oe}
<g>
<path d="M32 4L37 24L32 32L27 24Z" fill="${hn}" stroke="${yt}" stroke-width="2"/>
<path d="M60 32L40 37L32 32L40 27Z" fill="${Fe}" stroke="${yt}" stroke-width="2"/>
<path d="M32 60L27 40L32 32L37 40Z" fill="${hn}" stroke="${yt}" stroke-width="2"/>
<path d="M4 32L24 27L32 32L24 37Z" fill="${Fe}" stroke="${yt}" stroke-width="2"/>
<path d="M14 14L26 25L32 32L24 27Z" fill="${Ir}" stroke="${yt}" stroke-width="1.8"/>
<path d="M50 14L38 25L32 32L40 27Z" fill="${si}" stroke="${yt}" stroke-width="1.8"/>
<path d="M50 50L38 39L32 32L40 37Z" fill="${Ir}" stroke="${yt}" stroke-width="1.8"/>
<path d="M14 50L26 39L32 32L24 37Z" fill="${si}" stroke="${yt}" stroke-width="1.8"/>
</g>
<circle cx="32" cy="32" r="10.5" fill="${Cn}" stroke="${yt}" stroke-width="2.4"/>
<path d="M32 22.5 L37 30 L32 36 L27 30Z" fill="${jt}"/>
<path d="M27 37A9 9 0 0 1 24 29Z" fill="${La}"/>
${Et(50,50,2)}
${Et(14,50,1.8,jt)}
${Et(14,14,1.8,jt)}
</svg>`,meteor:`${Oe}
<g transform="rotate(32 32 32)">
<path d="M30 2C20 18 8 26 6 42C14 36 20 32 24 36C20 48 22 54 30 58C28 44 34 36 44 36C38 44 40 50 46 54C44 40 46 30 38 20C34 24 30 24 28 18C32 12 32 6 30 2Z" fill="${hn}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M30 6C24 16 16 24 12 36C18 32 22 30 24 34C28 24 28 16 30 6Z" fill="${Fe}"/>
<circle cx="24" cy="18" r="6.5" fill="${jt}" stroke="${yt}" stroke-width="2"/>
<path d="M21 14A6.5 6.5 0 0 0 21 22Z" fill="${Cn}"/>
</g>
${Et(48,14,2)}
${Et(12,44,1.8,jt)}
${Et(50,40,1.6)}
</svg>`,pierce:`${Oe}
<g transform="rotate(-18 32 32)">
<path d="M4 34C14 30 16 36 24 32C28 42 20 46 10 44C18 50 30 50 36 40" fill="none" stroke="${Ca}" stroke-width="3.2" stroke-linecap="round" opacity="0.5"/>
<path d="M4 30C16 28 26 30 34 30L34 24L60 30L34 36L34 30" fill="${E4}" stroke="${yt}" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M34 24L52 30L34 36Z" fill="${Fe}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M34 24L46 29L34 30Z" fill="${Pe}"/>
<path d="M4 30C16 29 24 30 30 30" stroke="${jt}" stroke-width="1.6" opacity="0.8"/>
</g>
${Et(16,16,2.2,jt)}
${Et(44,48,1.8)}
</svg>`,force:`${Oe}
<path d="M32 4C22 18 14 26 16 38C17 46 23 52 32 52C41 52 47 46 48 38C49 30 44 26 42 20C42 28 38 30 36 26C38 18 34 10 32 4Z" fill="${hn}" stroke="${yt}" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M30 12C24 22 19 28 20 37C21 43 25 47 30 47C24 44 22 38 23 32C25 24 28 18 30 12Z" fill="${Ir}"/>
<path d="M32 16C27 25 23 31 24 38C25 43 28 46 32 46C36 46 39 43 39 38C40 32 35 28 34 22C34 27 31 28 30 24C32 21 33 18 32 16Z" fill="${Fe}" stroke="${yt}" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M31 24C28 30 26 34 27 38C27 41 29 43 31 44C28 40 28 35 29 31Z" fill="${si}"/>
<path d="M32 30C29 35 28 38 29 41C30 43 32 44 32 44C32 42 30 39 31 36Z" fill="${jt}"/>
${Et(46,16,2)}
${Et(16,44,1.8,jt)}
</svg>`,ward:`${Oe}
<path d="M32 4L54 12C54 32 48 50 32 60C16 50 10 32 10 12Z" fill="${bo}" stroke="${yt}" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M32 4L54 12C54 32 48 50 32 60Z" fill="${Nr}" opacity="0.6"/>
<path d="M32 8L50 15C49.5 32 45 46 32 55Z" fill="none" stroke="${Fe}" stroke-width="2.2"/>
<path d="M14 15L32 8L32 55C19 46 14.5 32 14 15Z" fill="none" stroke="${si}" stroke-width="2.2"/>
<g transform="translate(32 30)">
<path d="M0-13Q10-23 13-9Q24-5 15 6Q14 18 1 13Q-7 21-13 10Q-24 6-15-5Q-14-18 0-13Z" stroke="${Pe}" stroke-width="1.9" fill="#dc496a"/>
<path d="M-14-4Q-5-12 6-7Q11-5 13-10M14 6Q11-5 1-6M-6 13Q4 11 7 4M-13 8Q-2 6-5-8" stroke="${Ir}" stroke-width="2" fill="none"/>
<circle r="5.6" fill="${Fe}" stroke="${yt}" stroke-width="1.8"/>
<circle r="2.3" fill="${Pe}"/>
</g>
${Et(46,14,1.8,jt)}
${Et(18,46,1.6,jt)}
</svg>`,boots:`${Oe}
<g transform="translate(6 6) rotate(-6)">
<path d="M10 10L10 34Q10 42 18 44L44 44L44 36L30 34L28 20L18 16Z" fill="${bo}" stroke="${yt}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M10 10L10 30Q13 26 18 26L18 16Z" fill="${Nr}"/>
<path d="M18 44L44 44L44 50L14 50Z" fill="${Iu}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M10 20L18 18M10 26L18 24" stroke="${Fe}" stroke-width="2" stroke-linecap="round"/>
<rect x="9" y="12" width="10" height="5" rx="1.5" fill="${Fe}" stroke="${yt}" stroke-width="1.6" transform="rotate(-10 14 14)"/>
</g>
<g transform="translate(34 16)">
<path d="M0 10C6 2 16 -2 24 2C17 2 12 6 9 12C14 10 19 12 22 18C15 15 9 16 5 20C8 24 7 28 2 30C3 24 0 20 -4 18C-2 14 -2 11 0 10Z" fill="${hn}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M2 12C7 6 14 3 20 4C14 5 9 9 7 14Z" fill="${Ir}"/>
</g>
<path d="M12 50Q4 54 -2 50M12 54Q2 58 -4 52" fill="none" stroke="${Cn}" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
${Et(50,50,2,jt)}
${Et(54,20,1.6)}
</svg>`,magnet:`${Oe}
<path d="M46 8A26 26 0 1 0 46 56L46 44A14 14 0 1 1 46 20Z" fill="${Ca}" stroke="${yt}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M44 10A24 24 0 0 0 44 30Z" fill="${Nr}" opacity="0.7"/>
<path d="M46 8L46 20L38 20L38 8Z" fill="${Fe}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M46 44L46 56L38 56L38 44Z" fill="${Fe}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M39 10L39 18" stroke="${Pe}" stroke-width="1.6"/>
<path d="M39 46L39 54" stroke="${Pe}" stroke-width="1.6"/>
<path d="M6 22Q16 30 18 32" stroke="${Cn}" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
<path d="M4 34Q15 34 18 34" stroke="${Cn}" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
<path d="M6 46Q16 38 18 36" stroke="${Cn}" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
${Et(6,22,2,jt)}
${Et(4,34,2,jt)}
${Et(6,46,2,jt)}
</svg>`,ricochet:`${Oe}
<path d="M6 46L22 28L34 43L58 12" fill="none" stroke="${Ca}" stroke-width="4.8" stroke-linejoin="round"/>
<path d="M6 46L22 28L34 43L58 12" fill="none" stroke="${jt}" stroke-width="1.8"/>
<g transform="translate(22 28)">
<path d="M0 -10L4 -2L10 0L4 2L0 10L-4 2L-10 0L-4 -2Z" fill="${Cn}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M0 -10L-4 -2L-10 0Z" fill="${La}"/>
<path d="M0 -10L4 -2L0 0Z" fill="${jt}"/>
</g>
<g transform="translate(58 12)">
<path d="M0 -9L3.6 -1.8L9 0L3.6 1.8L0 9L-3.6 1.8L-9 0L-3.6 -1.8Z" fill="${Fe}" stroke="${yt}" stroke-width="2" stroke-linejoin="round"/>
<path d="M0 -9L-3.6 -1.8L-9 0Z" fill="${si}"/>
</g>
<g transform="translate(6 46)">
<path d="M0 -7L2.8 -1.4L7 0L2.8 1.4L0 7L-2.8 1.4L-7 0L-2.8 -1.4Z" fill="${Fe}" stroke="${yt}" stroke-width="1.8" stroke-linejoin="round"/>
</g>
${Et(40,20,1.8,jt)}
</svg>`,eclipse:`${Oe}
<path d="M32 10L32 3M32 54L32 61M10 32L3 32M54 32L61 32M17 17L12 12M47 17L52 12M17 47L12 52M47 47L52 52" stroke="${Fe}" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/>
<circle cx="27" cy="32" r="18" fill="${hn}" stroke="${yt}" stroke-width="2.4"/>
<circle cx="37" cy="32" r="18" fill="${Cn}" stroke="${yt}" stroke-width="2.4"/>
<circle cx="32" cy="32" r="15.5" fill="${Iu}" stroke="${yt}" stroke-width="2.4"/>
<path d="M16 24A15.5 15.5 0 0 0 16 40A20 20 0 0 1 16 24Z" fill="${yo}" opacity="0.9"/>
<path d="M48 24A15.5 15.5 0 0 1 48 40A20 20 0 0 0 48 24Z" fill="${jt}" opacity="0.9"/>
<path d="M23 32Q32 23 41 32Q32 41 23 32Z" fill="${Pe}"/>
<path d="M32 28L34 32L32 36L30 32Z" fill="${Ca}"/>
${Et(32,3,1.8)}
${Et(32,61,1.8,jt)}
</svg>`,broadside:`${Oe}
<g transform="rotate(18 32 32)">
<path d="M8 40L30 30L34 34L14 46Z" fill="${bo}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M30 30L42 24L46 28L34 34Z" fill="${Fe}" stroke="${yt}" stroke-width="2" stroke-linejoin="round"/>
<path d="M44 26L54 22L52 30L46 28Z" fill="${hn}" stroke="${yt}" stroke-width="2" stroke-linejoin="round"/>
</g>
<g transform="rotate(-18 32 32) translate(0 6)">
<path d="M8 40L30 30L34 34L14 46Z" fill="${Nr}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M30 30L42 24L46 28L34 34Z" fill="${Pe}" stroke="${yt}" stroke-width="2" stroke-linejoin="round"/>
<path d="M44 26L54 22L52 30L46 28Z" fill="${yo}" stroke="${yt}" stroke-width="2" stroke-linejoin="round"/>
</g>
${Et(52,16,2,Pe)}
${Et(50,42,1.8)}
${Et(16,54,1.6,jt)}
</svg>`,cinder:`${Oe}
<circle cx="32" cy="32" r="12" fill="${hn}" stroke="${yt}" stroke-width="2.4"/>
<circle cx="32" cy="32" r="7" fill="${Pe}"/>
<g fill="${hn}" stroke="${yt}" stroke-width="1.8">
<circle cx="14" cy="16" r="5.4"/>
<circle cx="50" cy="14" r="4.6"/>
<circle cx="52" cy="46" r="5.2"/>
<circle cx="12" cy="48" r="4.4"/>
</g>
<g fill="${Pe}">
<circle cx="14" cy="16" r="2.3"/>
<circle cx="50" cy="14" r="2"/>
<circle cx="52" cy="46" r="2.2"/>
<circle cx="12" cy="48" r="1.9"/>
</g>
${Et(32,6,1.8)}
${Et(58,30,1.6,jt)}
</svg>`,keg:`${Oe}
<path d="M18 16Q32 10 46 16L46 48Q32 54 18 48Z" fill="${bo}" stroke="${yt}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M18 16Q32 10 46 16L46 22Q32 28 18 22Z" fill="${Nr}"/>
<path d="M18 24L46 24M18 32L46 32M18 40L46 40" stroke="${Fe}" stroke-width="2.4"/>
<path d="M30 10L26 2L34 4L30 10Z" fill="${si}"/>
<path d="M30 10C24 2 34-2 30-6" fill="none" stroke="${hn}" stroke-width="2.4" stroke-linecap="round"/>
${Et(30,-6,2)}
${Et(52,20,1.8,jt)}
${Et(12,42,1.6)}
</svg>`,hook:`${Oe}
<g transform="rotate(-18 32 32)">
<path d="M10 50Q18 42 14 34Q22 38 20 28Q28 32 26 22" fill="none" stroke="${Fe}" stroke-width="2.6" stroke-linecap="round"/>
<circle cx="10" cy="50" r="2.6" fill="${Pe}" stroke="${yt}" stroke-width="1.4"/>
<circle cx="14" cy="34" r="2.6" fill="${Pe}" stroke="${yt}" stroke-width="1.4"/>
<circle cx="20" cy="28" r="2.6" fill="${Pe}" stroke="${yt}" stroke-width="1.4"/>
<path d="M26 22C22 14 32 6 42 10C36 8 30 14 32 20Z" fill="${hn}" stroke="${yt}" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M42 10C48 12 50 20 46 26L40 20Z" fill="${Ir}" stroke="${yt}" stroke-width="2" stroke-linejoin="round"/>
</g>
${Et(50,46,2,jt)}
${Et(14,14,1.6)}
</svg>`,wildfire:`${Oe}
<path d="M32 4C22 18 14 26 16 38C17 46 23 52 32 52C41 52 47 46 48 38C49 30 44 26 42 20C42 28 38 30 36 26C38 18 34 10 32 4Z" fill="${hn}" stroke="${yt}" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M32 16C27 25 23 31 24 38C25 43 28 46 32 46C36 46 39 43 39 38C40 32 35 28 34 22C34 27 31 28 30 24C32 21 33 18 32 16Z" fill="${Fe}" stroke="${yt}" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M18 44Q32 50 46 44L46 56Q32 62 18 56Z" fill="${bo}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M18 48L46 48" stroke="${si}" stroke-width="2"/>
${Et(50,20,1.8)}
${Et(12,50,1.8,jt)}
</svg>`,maelstrom:`${Oe}
<circle cx="32" cy="32" r="13" fill="${hn}" stroke="${yt}" stroke-width="2.4"/>
<circle cx="32" cy="32" r="7" fill="${Pe}"/>
<path d="M32 19C20 19 16 30 22 37" fill="none" stroke="${Fe}" stroke-width="2.6" stroke-linecap="round"/>
<path d="M22 37L15 35L19 42Z" fill="${Pe}" stroke="${yt}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M32 45C44 45 48 34 42 27" fill="none" stroke="${Fe}" stroke-width="2.6" stroke-linecap="round"/>
<path d="M42 27L49 29L45 22Z" fill="${Pe}" stroke="${yt}" stroke-width="1.6" stroke-linejoin="round"/>
${Et(52,48,2,jt)}
${Et(10,14,1.8)}
${Et(32,6,1.6,jt)}
</svg>`,seedling:`${Oe}
<g transform="translate(32 50)">
<path d="M0 0C-10 -16 -8 -30 0 -40C8 -30 10 -16 0 0Z" fill="${Cn}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round" transform="rotate(-26)"/>
<path d="M0 0C-7 -14 -6 -24 0 -32C6 -24 7 -14 0 0Z" fill="${La}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M0 0C-10 -16 -8 -30 0 -40C8 -30 10 -16 0 0Z" fill="${Cn}" stroke="${yt}" stroke-width="2.2" stroke-linejoin="round" transform="rotate(26)"/>
</g>
${Et(14,14,1.8,jt)}
${Et(50,16,1.8,jt)}
${Et(32,6,1.6)}
</svg>`,thornlash:`${Oe}
<path d="M8 50C20 46 18 36 10 32C22 30 24 20 16 12" fill="none" stroke="${si}" stroke-width="2.6" stroke-linecap="round"/>
<path d="M14 42L8 44M18 38L12 40M14 24L8 24M18 20L12 18" stroke="${Fe}" stroke-width="2.2" stroke-linecap="round"/>
<circle cx="28" cy="44" r="6.5" fill="${Cn}" stroke="${yt}" stroke-width="2.2"/>
<circle cx="44" cy="28" r="6.5" fill="${Cn}" stroke="${yt}" stroke-width="2.2"/>
<circle cx="54" cy="52" r="5.5" fill="${La}" stroke="${yt}" stroke-width="2"/>
<path d="M28 44L44 28" stroke="${si}" stroke-width="2"/>
${Et(28,44,1.9,jt)}
${Et(44,28,1.9,jt)}
</svg>`,overgrowth:`${Oe}
<g transform="translate(16 44) scale(0.85)">
<path d="M0 0C-6 -10 -5 -16 0 -20C5 -16 6 -10 0 0Z" fill="#14bb8a"/>
<circle r="5" fill="${Pe}"/>
</g>
<g transform="translate(48 20) scale(0.85)">
<path d="M0 0C-6 -10 -5 -16 0 -20C5 -16 6 -10 0 0Z" fill="#14bb8a"/>
<circle r="5" fill="${Pe}"/>
</g>
<path d="M18 36Q32 30 44 22" fill="none" stroke="${si}" stroke-width="2.6" stroke-linecap="round"/>
<path d="M22 34L18 30M28 31L24 27M34 27L30 23" stroke="${Fe}" stroke-width="2" stroke-linecap="round"/>
${Et(16,50,1.8,jt)}
${Et(50,12,1.8,jt)}
</svg>`,tangle:`${Oe}
<g transform="translate(32 32)">
<path d="M0 0C-4 -12 -2 -22 2-30" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M0 0C10 -6 20 -6 28-2" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M0 0C8 8 16 14 26 18" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M0 0C-8 8 -14 16 -18 26" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M0 0C-10 -4 -20 -2 -28 4" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<circle r="9" fill="${Cn}" stroke="${yt}" stroke-width="2.2"/>
<circle r="4" fill="${jt}"/>
</g>
${Et(32,4,1.8,jt)}
${Et(58,34,1.6)}
${Et(6,54,1.6,jt)}
</svg>`,wildwood:`${Oe}
<g stroke="${si}" stroke-width="2.4" fill="none">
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
<circle cx="32" cy="32" r="4" fill="${Pe}"/>
${Et(32,6,1.8,jt)}
${Et(32,58,1.8,jt)}
</svg>`,thicket:`${Oe}
<g transform="translate(32 32)">
<path d="M0 0C-5 -14 -3 -24 2-32" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M0 0C11-6 21-6 29 0" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M0 0C9 9 17 15 27 19" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M0 0C-9 9 -15 17 -19 27" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M0 0C-11 -4 -21 -2 -29 4" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M0 0C9-10 19-10 27-2" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
</g>
<circle cx="32" cy="32" r="10" fill="${Cn}" stroke="${yt}" stroke-width="2.4"/>
<path d="M32 23Q38 32 32 41Q26 32 32 23Z" fill="${Pe}"/>
${Et(50,12,1.8)}
${Et(14,52,1.8,jt)}
</svg>`},Ai={luna:{name:"Luna",gift:"Moonlight",detail:"Three bolts. Learn Crescent Slice.",model:l1,portrait:uw,tip:[.085,1.231,.011],gleam:"#ffecce"},ember:{name:"Ember",gift:"Kindle",detail:"Twin volleys, then a firebomb.",model:fw,portrait:dw,tip:[0,.965,0],gleam:"#ffb542"},fern:{name:"Fern",gift:"Briar",detail:"Plant, slow and lash with vines.",model:pw,portrait:mw,tip:[.491,1.051,0],gleam:"#aaffbe"}},dh=Object.keys(Ai);document.body.innerHTML=`<canvas id="world"></canvas><div class="shade"></div><canvas id="effects"></canvas><div id="hurt"></div>
<header><div id="vitals">${Dm}<img id="portrait" alt=""><span id="witch">Luna</span><b id="hp">100</b><div><i id="bar"></i></div></div>${T4}
<time>${cr(eo)}</time><div id="seals" role="img">${dn.map(()=>"<i></i>").join("")}</div>
<div id="right"><div id="score" aria-label="Defeated"><span id="kills">0</span></div><button id="pause" aria-label="Pause" disabled></button></div></header>
<div id="hint" class="summoning">${w4}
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
<div id="roster" role="group" aria-label="Choose a witch">${dh.map(i=>`<button value="${i}" disabled aria-pressed="false">${Tw[i]}<strong>${Ai[i].name}</strong></button>`).join("")}</div>
<div id="gift" aria-live="polite"></div>
<button class="ribbon" id="enter" disabled>Enter the night</button><div>Four bosses · ${eo/60} minutes · Endless grounds</div>
<span class="controls"></span></div></div>
<div id="encounter" hidden><b></b><span><progress aria-label="Boss health"></progress></span><strong></strong></div>
<div id="banner" hidden></div>
<section id="dialog" hidden><article>
<aside id="locket" aria-hidden="true"><img alt="">${Dm}</aside>
<span>Moonveil Cemetery</span><strong></strong><div></div><div id="hunt"></div><ul id="build"></ul>
<div id="actions"><button class="ribbon"></button><button id="audio" aria-pressed="true">Sound on</button></div><small></small></article></section>`;document.body.insertAdjacentHTML("beforeend",`
<div id="progress"><b></b><progress aria-label="Experience"></progress><span></span></div>
<section id="level" role="dialog" aria-label="Choose an upgrade" hidden>
  <article><small></small><strong>Choose a blessing</strong><div></div><footer></footer></article>
</section>`);const Ts=document.querySelector("#progress progress"),Um=Ts.parentElement,no=document.querySelector("#encounter"),Nu=no.querySelector("progress"),A4=no.querySelector("b"),km=no.querySelector("strong"),Du=document.querySelector("#seals"),f2=["I","II","III"],Pa=document.querySelector("#banner"),Uu=document.querySelector("#build"),yc=document.querySelector("#audio"),_e=new RA,Vf=document.querySelector("#vitals"),d2=document.querySelector("#portrait"),qd=document.querySelectorAll("#roster button");document.querySelector(".invitation").addEventListener("touchstart",i=>{const t=i.target.closest("#roster button");if(!t)return;const e=i.changedTouches[0],n=t.getBoundingClientRect();(e.clientX<n.left||e.clientX>n.right||e.clientY<n.top||e.clientY>n.bottom)&&i.preventDefault()},{passive:!1});const Zd=document.querySelector("#gift");let nn="luna";const Yd=document.querySelector("#enter");Yd.onclick=Uh;let Kd=-1/0,na=-1/0,Tn;yc.onclick=()=>{const i=yc.getAttribute("aria-pressed")==="true";yc.setAttribute("aria-pressed",String(!i)),yc.textContent=i?"Sound off":"Sound on",_e.mute(i),i||(_e.unlock(),_e.play("choose"))};const ir=document.querySelector("#level"),sl=ir.querySelector("div"),L=new UT,wl=document.querySelector("#world"),Wf=document.querySelector("#effects"),j=Wf.getContext("2d"),io=document.querySelector("#hint"),kn=document.querySelector("#dialog"),so=document.querySelector("#pause"),p2=kn.querySelector("button"),R4=document.querySelector("time"),Fm=document.querySelector("#hp"),C4=document.querySelector("#bar"),Om=document.querySelector("#kills"),L4=document.querySelector("#hurt"),Dh=new hd,fe=new Pl(-1,1,1,-1,.1,130);let Ln;const Qd=new qg(16767920,1.75);Qd.position.set(-6,12,6);const m2=new px(16773119,7890838,1.65);Dh.add(Qd,m2);const Jd=new hd;Jd.add(Qd.clone(),m2.clone());const kc=new sE,ai=new Zo(new yr(.16),new jc({emissive:2314867,flatShading:!0}),Nd);ai.frustumCulled=!1;ai.instanceMatrix.setUsage($o);ai.instanceColor=new qo(new Float32Array(3*Nd),3).setUsage($o);const P4=[new X(6553595),new X(14457855),new X(16766823)];Dh.add(ai);const mr=new Zo(new Sh(1,18).rotateX(-Math.PI/2),new mn({color:1051684,opacity:.43,transparent:!0,depthWrite:!1}),oi+1);mr.frustumCulled=!1;mr.instanceMatrix.setUsage($o);const Lo=new Vt;function zm(i,t,e){Lo.makeScale(e,1,e*.68).setPosition(i,.045,t),mr.setMatrixAt(mr.count++,Lo)}const Hs=new Te(new yd(.78,.86,48).rotateX(-Math.PI/2),new mn({color:16768911,transparent:!0,depthWrite:!1}));Hs.renderOrder=3;const g2=new Te(new Sh(1.55,48).rotateX(-Math.PI/2),new ti({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 vUv;
      void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,fragmentShader:`varying vec2 vUv;
      void main(){
        float r=length(vUv-0.5)*2.0;
        gl_FragColor=vec4(1.,.60,.19,.38*(1.-smoothstep(.39,1.,r)));
      }`,blending:Ps}));g2.renderOrder=4;Hs.add(g2);const _2=new gT(L.crown.seals.length),Ls=new lE;Dh.add(kc,mr,ca,Hs,us,fr,Ao,_2,Ls);let es=0,Fc=0,zo=1,ph=1,Bo=0,Ne=0,Bs=1,Fn=0,ri=0;function jd(i){Ne=i,fe.right=innerWidth/(2*Ne),fe.left=-fe.right,fe.top=innerHeight/(2*Ne),fe.bottom=-fe.top,fe.updateProjectionMatrix()}const tp=/Android/.test(navigator.userAgent);function ep(){const i=tp&&he==="ready"?Math.min(devicePixelRatio*1.5,3,2520/Math.max(innerWidth,innerHeight)):Bs;(wl.width!==Math.floor(innerWidth*i)||wl.height!==Math.floor(innerHeight*i))&&Ln.setDrawingBufferSize(innerWidth,innerHeight,i)}function Bm(){Bs=Math.min(devicePixelRatio,2,1500/Math.max(innerWidth,innerHeight)),ep(),Wf.width=Math.round(innerWidth*Bs),Wf.height=Math.round(innerHeight*Bs),zo=Math.max(innerWidth/31,innerHeight/25,Math.min(innerWidth/13,innerHeight/15));const i=parseFloat(getComputedStyle(no).top)+17;Bo=matchMedia("(max-height: 520px) and (orientation: landscape)").matches?i:Math.max(i+36,innerHeight*.13+32),ph=Math.min(zo,innerWidth/14.5,(innerHeight-Bo)/11.8),jd(se.lerp(zo,ph,es)),he==="ready"&&rp()}const li=new Set;let he="loading",Yr=-1,Tl=0,El=0,Al=0,Rl=0,$f=0,Xf=0;const lr=49,ku=.09;function ha(){Yr=-1,Al=Rl=0}function v2(){Go=Dr=Es=es=Fc=mi.rotation.y=0,jd(zo),_h=-1/0,_e.silence(),ha(),na=-1/0,Tn.react("calm",0,0),mi.scale.y=mi.scale.x,fe.clearViewOffset(),ca.visible=!1,Hs.scale.setScalar(1),document.body.classList.remove("dawn"),kn.classList.remove("won","lost"),L.reset(Date.now(),nn),Fh=-1/0,S2(),ir.dataset.witch=nn,Oh=-1/0,he="ready",Hs.visible=!1,so.disabled=!0,io.hidden=!1,kn.hidden=!0,document.body.classList.add("intro");const i=navigator.maxTouchPoints||tp;io.querySelector(".controls").textContent=i?`Tap ${Ai[nn].name} to pose · Drag to move`:`Click ${Ai[nn].name} to pose · WASD or drag to move`,Yd.disabled=!1,Ln&&(ep(),rp())}function Uh(){he==="ready"&&(_e.unlock(),_e.speak("start",.12),Tn.react("joy",0,.86),he="playing",Hs.visible=!0,io.hidden=!0,document.body.classList.remove("intro"),fe.clearViewOffset(),ip(1),mi.rotation.y=0,so.disabled=!1,Ln&&(ep(),L2(0),ap(0),Cl=performance.now()))}function I4(i){if(L.evolution)return"";if(i in wi)return`<em>${wi[i].map(t=>fn[t][0]).join(" + ")}</em>`;for(const t of oh[L.witch]){const e=wi[t];if(!e.includes(i))continue;const n=e[0]===i?e[1]:e[0];return L.ranks[n]===fn[n][2]&&L.ranks[i]+1===fn[i][2]?`<em>Completes ${fn[t][0]} pair</em>`:`<em>${fn[t][0]} · ${fn[n][0]} ${L.ranks[n]}/${fn[n][2]}</em>`}return""}function N4(i){return wi[i].map(t=>`${fn[t][0]} ${L.ranks[t]}/${fn[t][2]}`).join(" + ")}function D4(){he="choosing",_e.play("level"),so.disabled=!0,ha(),Go=0,ir.hidden=!1;const i=L.choices.some(t=>t in wi);if(ir.querySelector("small").textContent=`${Ai[nn].name} · Level ${L.level}`,ir.querySelector("strong").textContent=i?"Evolution available":"Choose a blessing",sl.replaceChildren(),ir.querySelector("footer").textContent=`${L.hp} HP  ·  ${L.shields} wards  ·  ${cr(Math.ceil(eo-L.time))} left`,!L.evolution){const t=document.createElement("div");t.textContent=i?"One evolution per run. You can wait.":`Max a spell pair to evolve at level ${Pd}+`,ir.querySelector("footer").append(t)}for(const t of L.choices){const[e,n,s]=fn[t],r=document.createElement("button");r.value=t;const o=L.ranks[t],a=t in wi;a&&(r.className="evolve");const l=a?"Evolve":s===1?"Unlock":`${o+1} / ${s}`;r.innerHTML=`<span class="miniature">${Gf[t]}</span><span><b>${e}<small>${l}</small></b>${n}${I4(t)}</span><i aria-hidden="true">${sl.childElementCount+1}</i>`,sl.append(r)}}sl.onclick=i=>{const t=i.target.closest("button");!t||he!=="choosing"||(L.choose(t.value),_e.play(t.value in wi?"evolve":"choose"),t.value in wi&&_e.speak("evolve",.18),Tn.react(t.value in wi?"wink":"joy",L.time,.68),ir.hidden=!0,he="playing",so.disabled=!1,P2())};function kh(){if(he!=="playing")return;he=L.ended?"over":"paused",so.disabled=!0,li.clear(),ha(),kn.hidden=!1,kn.querySelector("strong").textContent=L.ended?L.atDawn?"Dawn breaks":L.hp?"Time ran out":`${Ai[nn].name} fell`:"Paused",kn.querySelector("div").textContent=`${cr(Math.floor(L.time))} survived · ${L.kills} defeated`;const i=kn.querySelector("#hunt");if(i.hidden=L.ended,L.ended)L.atDawn||(kn.classList.add("lost"),kn.dataset.witch=nn,kn.querySelector("#locket img").src=d2.src,_e.play("lose"),_e.speak("lose",.26));else if(_e.silence(),L.rush)i.textContent=`Dawn rush · ${cr(Math.ceil(eo-L.time))} of immunity`;else{const t=L.bossArrival+(L.boss?Ch:0),e=L.boss?L.chapter===4?"wins":"escapes":"arrives";i.textContent=`${L.currentBossName} ${e} in ${cr(Math.ceil(t-L.time))}`}kn.querySelector("span").textContent=L.ended&&!L.atDawn&&L.hp?"The Hollow King survived":L.hp?`Chapter ${L.chapter} of 4 · Lv. ${L.level}`:`Defeated by ${L.lastWound}`,Uu.replaceChildren();for(const t of Object.keys(Gf)){if(!L.ranks[t])continue;const e=document.createElement("li");t===L.evolution&&(e.className="evolve"),e.innerHTML=`${Gf[t]}${fn[t][0]} ${t===L.evolution?"":`<b>${L.ranks[t]}</b>`}`,Uu.append(e)}if(he==="paused"&&!L.evolution&&!L.boss&&!L.rush){const t=document.createElement("li");t.className="recipes",t.innerHTML=`<b>Max a pair · Evolve at level ${Pd}+</b>`+oh[L.witch].map(e=>`<div>${fn[e][0]}<span>${N4(e)}</span></div>`).join(""),Uu.append(t)}L.ended&&L.atDawn&&(kn.classList.add("won"),kn.querySelector("span").textContent=`${Ai[nn].name} · Level ${L.level} · ${Oc}/4 bosses`,kn.querySelector("div").textContent=`${cr(Math.floor(L.time))} clear · ${L.kills} defeated`),p2.textContent=L.ended?"Play again":"Resume"}function x2(){if(he==="over")v2();else if(he==="paused")kn.hidden=!0,he="playing",so.disabled=!1;else return;P2()}so.onclick=kh;p2.onclick=x2;function M2(){_e.silence(),ha(),li.clear(),kh()}window.addEventListener("blur",M2);document.addEventListener("visibilitychange",()=>{document.hidden&&M2()});window.addEventListener("keydown",i=>{if(!i.repeat){if(he==="choosing"&&["1","2","3"].includes(i.key)){sl.querySelectorAll("button")[Number(i.key)-1]?.click();return}if(i.key==="Escape"){he==="paused"?x2():kh();return}["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&(Uh(),(he==="playing"||he==="choosing")&&li.add(i.code))}});window.addEventListener("keyup",i=>li.delete(i.code));function y2(){On-na<il||(_e.unlock(),_e.play("choose"),na=On)}window.addEventListener("pointerdown",i=>{if(Yr!==-1||i.button!==0||i.target.closest("button,#dialog,.invitation"))return;const t=he==="ready"&&Math.abs(i.clientY-Ho)<Xr*1.43&&Math.abs(i.clientX-sp())<Xr*1.04;t||Uh(),!(he!=="playing"&&!t)&&(Yr=i.pointerId,Tl=i.clientX,El=i.clientY,document.body.setPointerCapture(Yr))});window.addEventListener("pointermove",i=>{if(i.pointerId!==Yr)return;const t=i.clientX-Tl,e=i.clientY-El,n=Math.hypot(t,e);if(he==="ready"){if(n<9)return;Uh()}const s=Math.max(lr,n);Al=t/s,Rl=e/s,n>lr&&i.pointerType!=="mouse"&&(Tl=i.clientX-Al*lr,El=i.clientY-Rl*lr)});for(const i of["pointerup","pointercancel","lostpointercapture"])document.body.addEventListener(i,t=>{t.pointerId===Yr&&(he==="ready"&&i==="pointerup"&&y2(),ha())});function U4(){const i=Al+Number(li.has("KeyD")||li.has("ArrowRight"))-Number(li.has("KeyA")||li.has("ArrowLeft")),t=Rl+Number(li.has("KeyS")||li.has("ArrowDown"))-Number(li.has("KeyW")||li.has("ArrowUp")),e=Math.min(1,Math.hypot(i,t));if(e<=ku){$f=Xf=0;return}const n=t*Math.SQRT2,s=(e-ku)/((1-ku)*Math.hypot(i,n));$f=i*s,Xf=n*s}function cr(i){return`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`}let Oc=0,Fh=-1/0,b2="",Ha=0,qf=-1;function S2(){Oc=0;for(let i=0;i<Du.childElementCount;i++){const t=Du.children[i],e=!!(L.slain&1<<i);e&&Oc++,t.className=e?"broken":i+1<L.chapter?"escaped":i+1===L.chapter?"current":""}Du.setAttribute("aria-label",`${Oc} of 4 bosses defeated`),Ha=qf=-1}function k4(){if(!L.boss?.hp)return;Ha!==L.crown.phase&&(Ha=L.crown.phase,A4.textContent=`${L.currentBossName} · ${f2[Ha-1]}`,Ha===1&&(Nu.max=L.bossMaxHp,no.style.setProperty("--phases",String(dn[L.crown.index].phases.length)))),Nu.value!==L.boss.hp&&(Nu.value=L.boss.hp);const i=Math.ceil(L.bossArrival+Ch-L.time);qf!==i&&(qf=i,km.textContent=cr(i),km.classList.toggle("urgent",i<=10))}function F4(){if(L.atDawn)return"";if(L.rush)return L.time-L.rush.start<3?"Crown broken · Ram the horde":`Dawn rush · ${L.kills-L.rush.score} bonus kills`;if(L.flightWarning)return"Bats · Find the teal gap";if(L.time-Fh<2.6)return b2;if(L.time>=L.bossArrival-6&&!L.boss)return`${L.currentBossName} approaches`;if(L.boss){const i=L.crown;if(i.transition){const t=dn[i.index],e=t.phases[i.phase-1][0];return`Phase ${f2[i.phase-1]} · ${t[`${e}Name`]}`}if(i.pattern==="slam"&&i.age<ea)return"Slam · Leave the ring";if(i.pattern==="charge"&&i.age<Qn)return"Charge · Sidestep";if(i.pattern==="wheel"&&i.age<ss)return"Move into the teal gap";if(i.pattern==="seals"&&i.casts===1)return"Dodge the red seals";if(L.time-L.bossArrival<1.6)return`Duel ${L.chapter} of 4`;if(L.time>L.bossArrival+Ch-10)return L.chapter===4?"Last chance":"Escaping soon"}if(L.evolution&&L.time-L.evolvedAt<2)return`${fn[L.evolution][0]} awakened`;if(L.time-L.introducedAt<2.4){if(L.introduction===Lt)return"Briar ram · Sidestep the charge";if(L.introduction===kt)return"Thorn archer · Dodge the arrow";if(L.introduction===qt)return"Close in to silence the bell"}return L.surge>0?"Horde incoming":""}let Hm=-1,Gm=-1;const O4=new X(16738462),z4=new X(16767879);function Fu(){(Ts.max!==(L.required||1)||Ts.value!==(L.required?Math.min(L.xp,L.required):1)||Ts.dataset.level!==String(L.level))&&(Ts.dataset.level=String(L.level),Ts.max=L.required||1,Ts.value=L.required?L.xp:1,Ts.previousElementSibling.textContent=`Lv. ${L.level}`,Ts.nextElementSibling.textContent=L.required?L.xp>=L.required?"Ready":`${L.xp} / ${L.required}`:"MAX"),Hs.material.color.copy(L.shields?O4:z4);const i=!!L.boss||!!L.rush;Um.hidden!==i&&(Um.hidden=i),no.hidden===!!L.boss?.hp&&(no.hidden=!L.boss?.hp),k4();const t=F4();Pa.textContent!==t&&(Pa.textContent=t,Pa.classList.toggle("phase",!!L.boss?.hp&&L.crown.transition>0),Pa.classList.toggle("rush",!!L.rush),Pa.hidden=!t);const e=Math.ceil(eo-L.time);Hm!==e&&(R4.textContent=cr(e),Hm=e),Fm.textContent!==String(L.hp)&&(Fm.textContent=String(L.hp),C4.style.transform=`scaleX(${L.hp/100})`),Om.textContent!==String(L.kills)&&(Om.textContent=String(L.kills));const n=L.time-Oh<.45?0:Math.max(0,L.hurt-.48)*2;Gm!==n&&(L4.style.opacity=String(n),Gm=n)}const mi=new Kn,mh=new hd;mh.add(mi);const w2=1;fe.layers.enable(w2);let T2,E2=1,A2,zc,Bc,Zf,Hc,Dr=0,Es=0,On=0;const Vm=[0,15,29,54],B4=[5,21,40],H4=[5,6,10];let Ni,hr,gh;const Wm=new P,$m=new P,G4=new pn().setFromAxisAngle(new P(1,0,0),-.03),V4=new pn().setFromAxisAngle(new P(1,0,0),-.64),rl=new pn,ol=new pn,W4=new pn().setFromEuler(new Ti(-.28,.12,.05));let np;function R2(i){i<0||i>=il||v4(j,nn,np,hr,fe,Ne*fe.zoom,i)}function Yf(i,t,e,n){const s=t?1:0,r=se.damp(i,s,e,n);return Math.abs(r-s)<5e-4?s:r}function C2(){return L.atDawn?Math.min(I1,L.triumph+Go):0}function L2(i){Tn.restore();const t=he==="playing"&&!L.atDawn;if(Dr=Yf(Dr,t&&L.moving,20,i),Es=Yf(Es,t&&L.casting,28,i),he==="ready"){const d=na+c2[nn];On<d&&On+i>=d&&_e.play(nn==="luna"?"bolt":nn==="ember"?"xp":"bloom")}On+=i;const e=L.tick%Za/Za;zc.time=On%zc.getClip().duration,Bc.time=e*Bc.getClip().duration,Hc.time=(L.attack+e)*Hc.getClip().duration/3;const n=L.attack,s=Vm[n],r=B4[n],o=Vm[n+1],a=H4[n]/16;Zf.time=(e<a?s+(r-s)*e/a:r+(o-r)*(e-a)/(1-a))/24,zc.weight=(1-Dr)*(1-Es),Bc.weight=Dr*(1-Es),Zf.weight=(1-Dr)*Es,Hc.weight=Dr*Es,hr.quaternion.copy(rl),Ni?.quaternion.copy(ol),A2.update(0),rl.copy(hr.quaternion),Ni&&ol.copy(Ni.quaternion),hr.quaternion.multiply(he==="ready"?W4:V4),he!=="ready"&&Ni?.quaternion.multiply(G4);const l=C2(),c=se.smoothstep(l,.33,1.17),h=he==="ready"?0:1-c;mi.scale.setScalar(E2*(1+.12*h)),gh.scale.set(1+.3*h,1+.04*h,1+.3*h),nn==="fern"&&gh.scale.multiplyScalar(.82),nn!=="ember"&&T2.setScalar(1-.24*h),Ni?.scale.setScalar(he==="ready"?1:.69+.29*c),Ni?.position.set(0,1.72-.1*c,-.12);const u=he==="ready"?1-se.smoothstep(On-Kd,0,.54):0,f=(he==="ready"?-.21+.11*Math.sin(On*1.1)+.48*u:L.angle)-mi.rotation.y;mi.rotation.y+=Math.atan2(Math.sin(f),Math.cos(f))*(1-Math.exp(-20*i)),mi.position.set(L.x,.042*Math.sin(u*Math.PI),L.z),Hs.position.set(L.x,.065,L.z),L.atDawn?(Tn.victory(mi,l),hr.quaternion.slerp(rl,.54*se.smoothstep(l,.2,1)),Ni?.quaternion.slerp(ol,.76*c),Hs.scale.setScalar(1-se.smoothstep(l,.66,1.08))):(Tn.animate(he==="ready"?On:L.time,he==="ready",On-na),Es>.001&&Tn.cast(n,e,a,Es)),Vf.dataset.mood!==Tn.expression&&(Vf.dataset.mood=Tn.expression)}let Oh=-1/0;function $4(){j.save(),j.translate(innerWidth/2+(L.x-Fn)*Ne,innerHeight/2+(L.z-ri)*Ne*Math.SQRT1_2),j.strokeStyle="#ff78aa",j.fillStyle="#fff2c5",j.lineWidth=1.6;for(let i=0;i<L.shields;i++){const t=(i-(L.shields-1)*.5)*.27*Ne,e=.57*Ne,n=.12*Ne;j.beginPath(),j.moveTo(t,e-n),j.lineTo(t+n,e),j.lineTo(t,e+n),j.lineTo(t-n,e),j.closePath(),j.fill(),j.stroke()}j.restore()}let _h=-1/0,vh=0;function X4(){const i=L.boss,t=L.time-_h;if(!i?.hp||t>=.54)return;const e=t/.54,n=i.x*Ne,s=((i.z-3.9)*Math.SQRT1_2-.36-e*.67)*Ne;j.save(),j.globalAlpha=Math.min(1,(1-e)*3),j.font=`700 ${Math.max(15,Ne*.66)}px "Nunito Sans",sans-serif`,j.textAlign="center",j.lineJoin="round",j.lineWidth=3,j.strokeStyle="#251532",j.fillStyle=vh>=100?"#ffe695":"#fff4dc";const r=String(vh);j.strokeText(r,n,s),j.fillText(r,n,s),j.restore()}function q4(){const i=L.boss;if(!i?.hp)return;const t=(i.x-Fn)*Ne,e=(i.z-ri-1.4)*Ne*Math.SQRT1_2,n=(innerHeight+Bo)/2,s=e-Bo/2,r=(innerHeight-Bo)/2;if(Math.abs(t)<=innerWidth/2&&Math.abs(s)<=r)return;const o=Math.min((innerWidth/2-22)/Math.abs(t),(r-22)/Math.abs(s));if(j.save(),j.translate(innerWidth/2+t*o,n+s*o),L.crown.sealTime>0){const a=1+Math.cos(L.crown.sealTime*12);j.strokeStyle="#ff6246",j.lineWidth=2,j.beginPath(),j.arc(0,0,15+a*2,0,Math.PI*2),j.stroke()}j.fillStyle="#411631",j.strokeStyle="#ffbb68",j.lineWidth=1.6,j.beginPath(),j.arc(0,0,13,0,Math.PI*2),j.fill(),j.stroke(),j.fillStyle="#ffe6a0",j.beginPath(),j.moveTo(-7,-4),j.lineTo(-3,0),j.lineTo(0,-6),j.lineTo(3,0),j.lineTo(7,-4),j.lineTo(5,5),j.lineTo(-5,5),j.fill(),j.rotate(Math.atan2(s,t)),j.beginPath(),j.moveTo(15,-4),j.lineTo(20,0),j.lineTo(15,4),j.fill(),j.restore()}const Xm=new Path2D("M-11 -9Q0 -9 7 0Q0 9 -11 9Q-3 5 -7 2Q-3 0 -7 -2Q-3 -5 -11 -9Z"),Z4=new Path2D("M-2 -5L6 0L-2 5L1 0Z");function Y4(i){const t=L.flightDirection,e=t*(L.x-i);if(e<=-1.2)return;const n=t*Math.max(t*(Fn-t*(fe.right-17/Ne)),t*i),s=Math.min(11,t*(Fn-n)+fe.right);if(s<.1)return;const r=L.flightGap,o=n+t*s,a=Math.min(1,(e+1.2)/2),l=.5+.5*Math.cos(L.time*12);for(let c=-1;c<=1;c+=2){const h=r+c*AT,u=h-c*(.26+l*.13),f=n+t*Math.min(1.4,s*.4);Ls.veil(n,.04,r,n,.04,h,o,.04,h,2288552,.16*a),Ls.veil(n,.04,r,o,.04,h,o,.04,r,2288552,.16*a),Ls.beam(n,.05,h,o,.05,h,.066,.008,7929822,a),Ls.gem(n,.14,h,.12,.2,.12,16769954,L.time,.85);for(let d=-1;d<=1;d+=2)Ls.beam(f+d*.32,.09,u,f,.09,u-c*.31,.047,.094,11075567,a)}}function K4(){const i=L.flightDirection,t=Ne*Math.SQRT1_2;j.save(),j.translate(Fn*Ne-i*(innerWidth/2-17),L.flightGap*t),j.scale(i,1),j.translate(3.5*(1+Math.cos(L.time*12)),0),j.strokeStyle="#380d28",j.lineWidth=3;for(const e of H1)j.save(),j.translate(0,e*t),j.scale(.9,Math.min(.9,t/20)),j.stroke(Xm),j.fillStyle="#fb455c",j.fill(Xm),j.fillStyle="#ffcc8c",j.fill(Z4),j.restore();j.restore()}function ip(i){fe.zoom!==i&&(fe.zoom=i,fe.updateProjectionMatrix())}let Xr=0,Ho=0;function sp(){return innerWidth*(innerHeight>=innerWidth?.5:.265)}function rp(){const i=innerHeight>=innerWidth,t=i?io.querySelector(".wordmark").getBoundingClientRect().bottom:0,e=i?Zd.parentElement.getBoundingClientRect().top:innerHeight;Ho=t+(e-t)*.529,Xr=Math.min((e-t)*(i?.94:.91)/2.85,innerWidth*(i?.388:.201)),wl.style.backgroundSize=`${Xr*7.2}px`,wl.style.backgroundPosition=`${sp()-Xr*3.6}px calc(50% + ${Ho-innerHeight/2}px)`,ip(Xr/Ne),fe.setViewOffset(innerWidth,innerHeight,0,innerHeight/2-Ho,innerWidth,innerHeight)}const op=new ResizeObserver(()=>{Ln&&he==="ready"&&rp()});op.observe(io);op.observe(Zd.parentElement);op.observe(io.querySelector(".wordmark"));function Q4(){const i=innerHeight>=innerWidth,t=Xr,e=(i?0:innerWidth*.235/t)+(nn==="luna"?0:.1);fe.position.set(e,17.5,39),fe.lookAt(e,1.38,0),Ln.setClearAlpha(0),Ln.render(mh,fe),Ln.setClearAlpha(1),j.setTransform(Bs,0,0,Bs,0,0),j.clearRect(0,0,innerWidth,innerHeight);const n=sp(),s=(On-Kd)/.7;if(s<1){j.save(),j.translate(n,Ho+1.17*t),j.globalCompositeOperation="lighter",j.fillStyle=Ai[nn].gleam;for(let r=0;r<17;r++){const o=r*2.39996+s*.63,a=Math.max(0,s-.18*(r%3)),l=Math.cos(o)*(1.03+a*.37),c=Math.sin(o)*.31-a*(1.25+r%5*.52),h=t*(.019+.009*(r%4))*Math.sin(a*Math.PI);j.globalAlpha=1-s*s,j.beginPath(),j.ellipse(l*t,c*t,h*.43,h*1.5,o*.05,0,Math.PI*2),j.ellipse(l*t,c*t,h,h*.31,o*.05,0,Math.PI*2),j.fill()}j.restore()}j.fillStyle="#ffdfa6";for(let r=0;r<26;r++){const o=(r*.618+On*.09)%1,a=(r%2?1:-1)*(.74+r*.371%1)+.12*Math.sin(r+On),l=n+a*t,c=Ho+(1.35-2.8*o)*t;j.globalAlpha=Math.sin(Math.PI*o)*.8;const h=.7+r%4*.32;j.beginPath(),j.ellipse(l,c,h,h*1.6,0,0,Math.PI*2),j.fill()}j.globalAlpha=1,R2(On-na)}function J4(i,t){us.visible=i<=.22,us.visible&&(uT(Ln,mh,fe,mi,Ne*Bs),Wm.fromArray(Ai[nn].tip).applyMatrix4(gh.matrixWorld),L.hook.age<yl&&$m.setFromMatrixPosition(np.matrixWorld)),Ls.begin(fe,Fn,ri),gA(Ls,L,Wm,$m,L.time-Oh,i),t!==void 0&&!L.atDawn&&Y4(t),Ls.finish(),Ln.render(Jd,fe),Ln.autoClear=!1,Ln.clearDepth(),Ln.render(Dh,fe),us.visible||(Ln.clearDepth(),Ln.render(mh,fe)),Ln.autoClear=!0}function ap(i){if(he==="ready"){Q4(),Fu();return}const t=L.boss;if(es!==(t?1:0)&&(es=Yf(es,!!t,4,i),zo!==ph&&jd(se.lerp(zo,ph,es))),t){const d=Bo*Math.SQRT2/Ne,p=fe.right-2.05,_=fe.top*Math.SQRT2-d/2-3,m=L.x+se.clamp((t.x-L.x)*.49,-p,p),g=L.z+se.clamp((t.z-L.z)*.49,-_,_)-1.47-d/2,v=se.damp(Fn,se.lerp(L.x,m,es),13,i),y=se.damp(ri,se.lerp(L.z,g,es),13,i),M=fe.top*Math.SQRT2;Fn=se.clamp(v,L.x-fe.right+1.7,L.x+fe.right-1.7),ri=se.clamp(y,L.z-M+1.14,L.z+M-d-3.4)}else Fn=es?se.damp(Fn,L.x,11,i):L.x,ri=es?se.damp(ri,L.z,11,i):L.z;const n=C2(),s=se.smootherstep(n,.22,1.4);if(s){const d=se.smootherstep(n,1.75,2.5),p=nn==="luna"?2.64:2.92,_=Math.min(innerWidth/p,innerHeight/4.14),m=innerHeight>innerWidth?Math.min(innerWidth/(p+.08),innerHeight/5.64):Math.min(innerWidth/4.9,innerHeight/3.8),g=se.lerp(_,m,d);ip(se.lerp(1,g/Ne,s)),M4(fe,innerWidth,innerHeight,g,n)}const r=(1-s)/fe.zoom,o=L.x+(Fn-L.x)*r+(nn==="luna"?0:.12*s),a=L.z+(ri-L.z)*r;fe.position.set(o,39-23*s,a+39),fe.lookAt(o,1.38*s,a);const l=L.rush?dn.length:L.chapter-1,c=se.smootherstep(L.time-Fh,0,L.rush?2.2:5);if(aT(o,a,l-1+c),mr.count=0,zm(L.x,L.z,.64),fr.visible=!!t?.hp&&L.crown.pattern==="charge",fr.visible&&fT(L.crown),_2.frame(L),dT(L),t?.hp){const d=L.crown.lane,_=(fr.visible?Math.atan2(d.dx,d.dz):Math.atan2(L.x-t.x,L.z-t.z))-Fc;Fc+=Math.atan2(Math.sin(_),Math.cos(_))*(1-Math.exp(-14*i))}let h=L.flightWarning?L.flightOrigin:void 0;kc.begin();for(let d=0;d<L.foes.length;d++){const p=L.foes[d];if(!p.hp&&!p.dying||(p.flight&&p.hp&&(h=p.x),Math.abs(p.x-Fn)>fe.right+1.2||Math.abs(p.z-ri)>fe.top*Math.SQRT2+2.4))continue;const _=is(p.kind),m=Math.max(p.dying?1-p.dying/Pc:0,Math.min(1,n/.5)),g=_?Fc:p.flight?p.flight*Math.PI/2:p.intent||p.dash?Math.atan2(p.aimX-p.originX,p.aimZ-p.originZ):Math.atan2(L.x-p.x,L.z-p.z);kc.addFoe(p,g,L.time+d*1.36,m,L),zm(p.x,p.z,(_?1.22:p.kind===2||p.kind>=Lt?.68:.42)*(1-m))}kc.finish(),ai.count=0;for(const d of L.crystals){if(Math.abs(d.x-Fn)>fe.right+.4||Math.abs(d.z-ri)>fe.top*Math.SQRT2+.8)continue;const p=d.value>=6?2:d.value>1?1:0,_=.8+p*.22,m=L.time*2+d.x;Lo.makeRotationY(m),Lo.elements[5]=1.7*_,Lo.setPosition(d.x,.37+.05*Math.sin(L.time*4+d.z),d.z),ai.setMatrixAt(ai.count,Lo),ai.setColorAt(ai.count++,P4[p])}if(ja(ai.instanceMatrix,ai.count),ja(ai.instanceColor,ai.count),ja(mr.instanceMatrix,mr.count),J4(n,h),j.setTransform(Bs,0,0,Bs,0,0),j.clearRect(0,0,innerWidth,innerHeight),n>.22&&S4(j,n,innerWidth,innerHeight,s),n>.22){R2((n-1.12)*1.46),Fu();return}j.save(),j.translate(innerWidth/2-Fn*Ne,innerHeight/2-ri*Ne*Math.SQRT1_2),L.boss?X4():L.atDawn||(_A(j,L,Ne),L.introduction&&MA(j,L,Ne,Fn,ri),L.flightWarning&&K4()),j.restore(),L.shields&&$4();const u=innerWidth/2+(L.x-Fn)*Ne,f=innerHeight/2+(L.z-ri-1.52)*Ne*Math.SQRT1_2;if(j.save(),j.globalCompositeOperation="destination-out",j.fillStyle="rgba(0,0,0,.8)",j.beginPath(),j.ellipse(u,f,.69*Ne,.84*Ne,0,0,Math.PI*2),j.fill(),j.restore(),q4(),Yr!==-1){const d=u-Tl,p=f-El,_=d*d+p*p<(lr+Ne*2)**2,m=t||h!==void 0;j.save(),j.translate(Tl,El),j.globalAlpha=m?_?.17:.29:_?.31:.54,j.strokeStyle="#f0edff",j.lineWidth=1.5,j.lineCap="round";for(let g=0;g<4;g++){const v=g*Math.PI/2;j.beginPath(),j.arc(0,0,lr,v-.44,v+.44),j.stroke()}j.translate(Al*lr,Rl*lr),j.beginPath(),j.arc(0,0,19,0,Math.PI*2),j.fillStyle="#716889",j.fill(),j.stroke(),j.beginPath(),j.arc(0,0,6,0,Math.PI*2),j.fillStyle="#e6e3ff",j.fill(),j.restore()}Fu()}let Cl=0,Go=0,xh=0;function P2(){Cl=performance.now(),xh||(xh=requestAnimationFrame(lp))}function j4(i){return i.ticks===0}function lp(i){if(xh=0,he!=="playing"&&he!=="ready")return;const t=Math.max(0,Math.min(.5,(i-Cl)/1e3));if(Cl=i,he==="playing"){U4(),Go+=t;const{kills:e,hits:n,collected:s,hurt:r,shields:o,flightWarning:a,atDawn:l}=L,{casts:c,sealBurst:h,slamBurst:u}=L.crown,f=!!L.boss,d=L.currentBossName,p=L.slain,_=L.boss?.hp??L.bossMaxHp,m=L.signal;for(;Go>=te&&!L.ended&&!L.choices.length;)L.update($f,Xf),L.lastCast&&_e.play(L.lastCast),L.flare.age===0&&_e.play("flare"),L.witch==="fern"&&L.blooms.some(j4)&&_e.play("bloom"),Go-=te;if(L.boss&&L.boss.hp<_&&(L.time-_h>.28&&(vh=0),vh+=_-L.boss.hp,_h=L.time),f&&!L.boss){const g=L.slain!==p;b2=`${d} ${g?"slain":"escaped"}`,Fh=L.time,S2(),g&&(_e.play("evolve"),Tn.react("cheer",L.time,.88))}L.atDawn&&!l?(ha(),li.clear(),_e.play("win"),Tn.celebrate(mi.rotation.y),_e.speak("win",1.05),document.body.classList.add("dawn")):!f&&L.boss&&(L.chapter===4?_e.speak("king",.4):_e.play("knell"),Tn.react("resolve",L.time,1.6)),(L.crown.casts>c||L.flightWarning>a)&&_e.play("warning"),L.crown.slamBurst>u&&_e.play("slam"),L.signal!==m&&_e.play(L.signalKind===Lt?"snort":L.signalKind===kt?"draw":"knell"),L.shields<o?(Oh=L.time,_e.play("ward"),Tn.react("shock",L.time,.54),_e.speak("avoid")):L.hurt>r&&(_e.play("hurt"),Tn.react("hit",L.time,.42),L.hp>0&&L.hp<=40&&_e.speak("recover",.15)),L.kills>e?_e.play("kill"):(L.hits>n||L.crown.sealBurst!==h)&&_e.play("hit"),L.collected>s&&_e.play("xp")}L2(t),ap(t),L.ended?kh():L.choices.length?D4():xh=requestAnimationFrame(lp)}function tR(i){try{Ln=new RS({canvas:wl,alpha:!0,antialias:!tp,powerPreference:"high-performance"})}catch(t){he="loading",Yd.disabled=!0,I2("WebGL 2 is unavailable. Enable hardware acceleration to play.",t);return}io.classList.remove("summoning"),Ln.setClearColor(2432832),Bm(),window.addEventListener("resize",()=>{Bm(),he!=="playing"&&ap(0)}),Cl=i,lp(i)}function qm({id:i,rig:t,height:e,performance:n,animator:s,actions:r}){Tn&&(Tn.restore(),hr.quaternion.copy(rl),Ni?.quaternion.copy(ol)),nn=i;const o=Ai[i];for(const a of qd)a.setAttribute("aria-pressed",String(a.value===i));Zd.innerHTML=`<b>${o.gift}</b> ${o.detail}`,Vf.querySelector("#witch").textContent=o.name,d2.src=o.portrait,_e.prepare(i),mi.clear().add(t),E2=2.85/e,us.material.uniforms.moon.value.set(o.gleam),t.traverse(a=>{a instanceof Te&&(a.material.name==="outline"&&a.layers.set(w2),a.material.name==="hair"&&(T2=a.material.color))}),gh=t.getObjectByName("GripL"),np=t.getObjectByName("HandR"),Ni=i==="luna"?t.getObjectByName("Hat"):void 0,hr=t.getObjectByName("Head"),rl.copy(hr.quaternion),Ni&&ol.copy(Ni.quaternion),Tn=n,A2=s,[zc,Bc,Zf,Hc]=r,v2()}function Zm(i,t,e){const n=new ps().setFromObject(t,!0).getSize(new P).y,s=new Dx(t),r=["Idle","Run","Cast","Run + Combo"].map(l=>{const c=Ml.findByName(e,l);if(i==="luna"||l==="Idle"||l==="Run")return s.clipAction(c).play();const h=c.tracks.filter(u=>u.name!=="Root.quaternion");return s.clipAction(new Ml(l,c.duration,h)).play()}),o={id:i,rig:t,height:n,performance:new n4(t,i),animator:s,actions:r},a=qd[dh.indexOf(i)];a.disabled=!1,a.onclick=()=>{if(he==="ready"){if(i===nn)return y2();qm(o),Kd=On,_e.unlock(),_e.play("choose"),Tn.react("wink",On,.68)}},i===nn&&qm(o)}async function eR(){const i=new LS;_e.prepare();const[t,e]=await Promise.all([i.loadAsync(l1),lT()]);Jd.add(e),kn.querySelector("small").textContent=`Mari remix · ${t.asset.extras.author.split(" (")[0]} · CC BY 4.0`,Zm("luna",t.scene,t.animations),requestAnimationFrame(tR);for(const n of dh)n!=="luna"&&i.loadAsync(Ai[n].model).then(s=>Zm(n,s.scene,t.animations)).catch(s=>{console.warn(`${Ai[n].name} unavailable`,s),qd[dh.indexOf(n)].querySelector("strong").textContent="Offline"})}function I2(i,t){console.error(t);const e=document.querySelector("#threshold");e.querySelector("span").textContent=i,e.classList.add("failed");const n=e.querySelector("button");n.onclick=()=>location.reload(),n.hidden=!1}eR().catch(i=>I2("Could not load the cemetery.",i));

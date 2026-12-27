(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Hu="187",Tg=0,jf=1,wg=2,Ml=1,Eg=2,Na=3,Fs=0,Un=1,Kn=2,cr=0,Ga=1,so=2,ed=3,td=4,Ag=5,Or=100,Rg=101,Cg=102,Lg=103,Pg=104,Ig=200,Ng=201,Dg=202,Ug=203,M0=204,y0=205,Og=206,Fg=207,kg=208,Bg=209,zg=210,Gg=211,Hg=212,Vg=213,Wg=214,Ih=0,Nh=1,Dh=2,ro=3,Uh=4,Oh=5,Fh=6,kh=7,Vu=0,Xg=1,$g=2,gs=0,S0=1,b0=2,T0=3,w0=4,E0=5,A0=6,R0=7,nd="attached",qg="detached",C0=300,Zr=301,ao=302,Oc=303,Fc=304,Yr=1e3,Hi=1001,Fl=1002,rn=1003,L0=1004,Da=1005,Mn=1006,yl=1007,Vi=1008,Jn=1009,P0=1010,I0=1011,oo=1012,Wu=1013,qi=1014,hi=1015,Zi=1016,Xu=1017,$u=1018,Kr=1020,N0=35902,D0=35899,U0=1021,O0=1022,Si=1023,ks=1026,Ds=1027,qu=1028,Zu=1029,fr=1030,Yu=1031,Ku=1033,Sl=33776,bl=33777,Tl=33778,wl=33779,Bh=35840,zh=35841,Gh=35842,Hh=35843,Vh=36196,Wh=37492,Xh=37496,$h=37488,qh=37489,kl=37490,Zh=37491,Yh=37808,Kh=37809,Jh=37810,Qh=37811,jh=37812,eu=37813,tu=37814,nu=37815,iu=37816,su=37817,ru=37818,au=37819,ou=37820,lu=37821,cu=36492,hu=36494,uu=36495,fu=36283,du=36284,Bl=36285,pu=36286,Zg=2200,Yg=2201,Kg=2202,lo=2300,co=2301,kc=2302,id=2303,Fr=2400,kr=2401,zl=2402,Ju=2500,Jg=2501,Qg=0,F0=1,mu=2,jg=3200,Gl=0,e_=1,Is="",Xt="srgb",ti="srgb-linear",Hl="linear",Lt="srgb",Bc=7680,t_=519,n_=512,i_=513,s_=514,k0=515,r_=516,a_=517,B0=518,z0=519,G0=35044,ho=35048,sd="300 es",bi=2e3,uo=2001;function o_(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function l_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function c_(){const i=fo("canvas");return i.style.display="block",i}const rd={};function Vl(...i){const e="THREE."+i.shift();console.log(e,...i)}function H0(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){i=H0(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=H0(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Gr(...i){const e=i.join(" ");e in rd||(rd[e]=!0,Fe(...i))}function h_(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const u_={[Ih]:Ih,[Dh]:Fh,[Uh]:Uh,[ro]:Oh,[Nh]:Nh,[Fh]:Dh,[kh]:kh,[Oh]:ro};class Gs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ad=1234567;const Ha=Math.PI/180,Jr=180/Math.PI;function Ci(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function Qu(i,e){return(i%e+e)%e}function f_(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function d_(i,e,t){return i!==e?(t-i)/(e-i):0}function Va(i,e,t){return(1-t)*i+t*e}function p_(i,e,t,n){return Va(i,e,1-Math.exp(-t*n))}function m_(i,e=1){return e-Math.abs(Qu(i,e*2)-e)}function g_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function __(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function x_(i,e){return i+Math.floor(Math.random()*(e-i+1))}function v_(i,e){return i+Math.random()*(e-i)}function M_(i){return i*(.5-Math.random())}function y_(i){i!==void 0&&(ad=i);let e=ad+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function S_(i){return i*Ha}function b_(i){return i*Jr}function T_(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function w_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function V0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function E_(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ju(i,e){if(e.constructor===Float32Array)return i;const t=pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ef(i,e){if(e.constructor===Float32Array)return i;const t=pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const st={DEG2RAD:Ha,RAD2DEG:Jr,generateUUID:Ci,clamp:rt,euclideanModulo:Qu,mapLinear:f_,inverseLerp:d_,lerp:Va,damp:p_,pingpong:m_,smoothstep:g_,smootherstep:__,randInt:x_,randFloat:v_,randFloatSpread:M_,seededRandom:y_,degToRad:S_,radToDeg:b_,isPowerOfTwo:T_,ceilPowerOfTwo:w_,floorPowerOfTwo:V0,setQuaternionFromProperEuler:E_,normalize:ef,denormalize:ju},kf=class kf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};kf.prototype.isVector2=!0;let oe=kf;class Gt{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*_;m<0&&(f=-f,d=-d,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){const v=Math.acos(m),S=Math.sin(v);g=Math.sin(g*v)/S,o=Math.sin(o*v)/S,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+_*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+_*o;const v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-o*d,e[t+2]=c*p+h*d+o*f-l*u,e[t+3]=h*p-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Bf=class Bf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(od.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(od.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zc.copy(this).projectOnVector(e),this.sub(zc)}reflect(e){return this.sub(zc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bf.prototype.isVector3=!0;let I=Bf;const zc=new I,od=new Gt,zf=class zf{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],v=s[1],S=s[4],M=s[7],w=s[2],E=s[5],x=s[8];return r[0]=a*_+o*v+l*w,r[3]=a*m+o*S+l*E,r[6]=a*g+o*M+l*x,r[1]=c*_+h*v+u*w,r[4]=c*m+h*S+u*E,r[7]=c*g+h*M+u*x,r[2]=f*_+d*v+p*w,r[5]=f*m+d*S+p*E,r[8]=f*g+d*M+p*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Gr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gc.makeScale(e,t)),this}rotate(e){return Gr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gc.makeRotation(-e)),this}translate(e,t){return Gr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};zf.prototype.isMatrix3=!0;let Ze=zf;const Gc=new Ze,ld=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cd=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function A_(){const i={enabled:!0,workingColorSpace:ti,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Lt&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Lt&&(s.r=Hr(s.r),s.g=Hr(s.g),s.b=Hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Is?Hl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ti]:{primaries:e,whitePoint:n,transfer:Hl,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:Lt,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}const mt=A_();function _s(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let yr;class R_{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yr===void 0&&(yr=fo("canvas")),yr.width=e.width,yr.height=e.height;const s=yr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=yr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=fo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_s(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_s(t[n]/255)*255):t[n]=_s(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let C_=0;class tf{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:C_++}),this.uuid=Ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Hc(s[a].image)):r.push(Hc(s[a]))}else r=Hc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Hc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?R_.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}let L_=0;const Vc=new I;class an extends Gs{constructor(e=an.DEFAULT_IMAGE,t=an.DEFAULT_MAPPING,n=Hi,s=Hi,r=Mn,a=Vi,o=Si,l=Jn,c=an.DEFAULT_ANISOTROPY,h=Is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:L_++}),this.uuid=Ci(),this.name="",this.source=new tf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vc).x}get height(){return this.source.getSize(Vc).y}get depth(){return this.source.getSize(Vc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==C0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yr:e.x=e.x-Math.floor(e.x);break;case Hi:e.x=e.x<0?0:1;break;case Fl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yr:e.y=e.y-Math.floor(e.y);break;case Hi:e.y=e.y<0?0:1;break;case Fl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=C0;an.DEFAULT_ANISOTROPY=1;const Gf=class Gf{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,M=(d+1)/2,w=(g+1)/2,E=(h+f)/4,x=(u+_)/4,b=(p+m)/4;return S>M&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=x/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gf.prototype.isVector4=!0;let It=Gf;class P_ extends Gs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new tf(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wi extends P_{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class W0 extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class I_ extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const dc=class dc{constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,p,_,m)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,p,_,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dc().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Sr.setFromMatrixColumn(e,0).length(),r=1/Sr.setFromMatrixColumn(e,1).length(),a=1/Sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=a*h,d=a*u,p=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*h,d=l*u,p=c*h,_=c*u;t[0]=f+_*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*h,d=l*u,p=c*h,_=c*u;t[0]=f-_*o,t[4]=-a*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*h,d=a*u,p=o*h,_=o*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,d=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=_-f*u,t[8]=p*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-_*u}else if(e.order==="XZY"){const f=a*l,d=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=a*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(N_,e,D_)}lookAt(e,t,n){const s=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),bs.crossVectors(n,Hn),bs.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),bs.crossVectors(n,Hn)),bs.normalize(),Uo.crossVectors(Hn,bs),s[0]=bs.x,s[4]=Uo.x,s[8]=Hn.x,s[1]=bs.y,s[5]=Uo.y,s[9]=Hn.y,s[2]=bs.z,s[6]=Uo.z,s[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],S=n[7],M=n[11],w=n[15],E=s[0],x=s[4],b=s[8],L=s[12],R=s[1],D=s[5],U=s[9],z=s[13],C=s[2],k=s[6],G=s[10],B=s[14],ne=s[3],X=s[7],K=s[11],se=s[15];return r[0]=a*E+o*R+l*C+c*ne,r[4]=a*x+o*D+l*k+c*X,r[8]=a*b+o*U+l*G+c*K,r[12]=a*L+o*z+l*B+c*se,r[1]=h*E+u*R+f*C+d*ne,r[5]=h*x+u*D+f*k+d*X,r[9]=h*b+u*U+f*G+d*K,r[13]=h*L+u*z+f*B+d*se,r[2]=p*E+_*R+m*C+g*ne,r[6]=p*x+_*D+m*k+g*X,r[10]=p*b+_*U+m*G+g*K,r[14]=p*L+_*z+m*B+g*se,r[3]=v*E+S*R+M*C+w*ne,r[7]=v*x+S*D+M*k+w*X,r[11]=v*b+S*U+M*G+w*K,r[15]=v*L+S*z+M*B+w*se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],_=e[7],m=e[11],g=e[15],v=l*d-c*f,S=o*d-c*u,M=o*f-l*u,w=a*d-c*h,E=a*f-l*h,x=a*u-o*h;return t*(_*v-m*S+g*M)-n*(p*v-m*w+g*E)+s*(p*S-_*w+g*x)-r*(p*M-_*E+m*x)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],_=e[13],m=e[14],g=e[15],v=t*o-n*a,S=t*l-s*a,M=t*c-r*a,w=n*l-s*o,E=n*c-r*o,x=s*c-r*l,b=h*_-u*p,L=h*m-f*p,R=h*g-d*p,D=u*m-f*_,U=u*g-d*_,z=f*g-d*m,C=v*z-S*U+M*D+w*R-E*L+x*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/C;return e[0]=(o*z-l*U+c*D)*k,e[1]=(s*U-n*z-r*D)*k,e[2]=(_*x-m*E+g*w)*k,e[3]=(f*E-u*x-d*w)*k,e[4]=(l*R-a*z-c*L)*k,e[5]=(t*z-s*R+r*L)*k,e[6]=(m*M-p*x-g*S)*k,e[7]=(h*x-f*M+d*S)*k,e[8]=(a*U-o*R+c*b)*k,e[9]=(n*R-t*U-r*b)*k,e[10]=(p*E-_*M+g*v)*k,e[11]=(u*M-h*E-d*v)*k,e[12]=(o*L-a*D-l*b)*k,e[13]=(t*D-n*L+s*b)*k,e[14]=(_*S-p*w-m*v)*k,e[15]=(h*w-u*S+f*v)*k,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,_=a*h,m=a*u,g=o*u,v=l*c,S=l*h,M=l*u,w=n.x,E=n.y,x=n.z;return s[0]=(1-(_+g))*w,s[1]=(d+M)*w,s[2]=(p-S)*w,s[3]=0,s[4]=(d-M)*E,s[5]=(1-(f+g))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(p+S)*x,s[9]=(m-v)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Sr.set(s[0],s[1],s[2]).length();const o=Sr.set(s[4],s[5],s[6]).length(),l=Sr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),pi.copy(this);const c=1/a,h=1/o,u=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=u,pi.elements[9]*=u,pi.elements[10]*=u,t.setFromRotationMatrix(pi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=bi,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===bi)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===uo)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=bi,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===bi)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===uo)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};dc.prototype.isMatrix4=!0;let We=dc;const Sr=new I,pi=new We,N_=new I(0,0,0),D_=new I(1,1,1),bs=new I,Uo=new I,Hn=new I,hd=new We,ud=new Gt;class Gn{constructor(e=0,t=0,n=0,s=Gn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ud.setFromEuler(this),this.setFromQuaternion(ud,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gn.DEFAULT_ORDER="XYZ";class X0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let U_=0;const fd=new I,br=new Gt,es=new We,Oo=new I,_a=new I,O_=new I,F_=new Gt,dd=new I(1,0,0),pd=new I(0,1,0),md=new I(0,0,1),gd={type:"added"},k_={type:"removed"},Tr={type:"childadded",child:null},Wc={type:"childremoved",child:null};class Ht extends Gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:U_++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ht.DEFAULT_UP.clone();const e=new I,t=new Gn,n=new Gt,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new Ze}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=Ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new X0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(dd,e)}rotateY(e){return this.rotateOnAxis(pd,e)}rotateZ(e){return this.rotateOnAxis(md,e)}translateOnAxis(e,t){return fd.copy(e).applyQuaternion(this.quaternion),this.position.add(fd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dd,e)}translateY(e){return this.translateOnAxis(pd,e)}translateZ(e){return this.translateOnAxis(md,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Oo.copy(e):Oo.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(_a,Oo,this.up):es.lookAt(Oo,_a,this.up),this.quaternion.setFromRotationMatrix(es),s&&(es.extractRotation(s.matrixWorld),br.setFromRotationMatrix(es),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gd),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(k_),Wc.child=e,this.dispatchEvent(Wc),Wc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),es.multiply(e.parent.matrixWorld)),e.applyMatrix4(es),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gd),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,e,O_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,F_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ht.DEFAULT_UP=new I(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Wi extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}}const B_={type:"move"};class Xc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(B_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Wi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const $0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ts={h:0,s:0,l:0},Fo={h:0,s:0,l:0};function $c(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Q{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=Qu(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=$c(a,r,e+1/3),this.g=$c(a,r,e),this.b=$c(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){const n=$0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}copyLinearToSRGB(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return mt.workingToColorSpace(En.copy(this),e),Math.round(rt(En.r*255,0,255))*65536+Math.round(rt(En.g*255,0,255))*256+Math.round(rt(En.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(En.copy(this),t);const n=En.r,s=En.g,r=En.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=Xt){mt.workingToColorSpace(En.copy(this),e);const t=En.r,n=En.g,s=En.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ts),this.setHSL(Ts.h+e,Ts.s+t,Ts.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ts),e.getHSL(Fo);const n=Va(Ts.h,Fo.h,t),s=Va(Ts.s,Fo.s,t),r=Va(Ts.l,Fo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const En=new Q;Q.NAMES=$0;class q0 extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const mi=new I,ts=new I,qc=new I,ns=new I,wr=new I,Er=new I,_d=new I,Zc=new I,Yc=new I,Kc=new I,Jc=new It,Qc=new It,jc=new It;class yi{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mi.subVectors(e,t),s.cross(mi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mi.subVectors(s,t),ts.subVectors(n,t),qc.subVectors(e,t);const a=mi.dot(mi),o=mi.dot(ts),l=mi.dot(qc),c=ts.dot(ts),h=ts.dot(qc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ns.x),l.addScaledVector(a,ns.y),l.addScaledVector(o,ns.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Jc.setScalar(0),Qc.setScalar(0),jc.setScalar(0),Jc.fromBufferAttribute(e,t),Qc.fromBufferAttribute(e,n),jc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Jc,r.x),a.addScaledVector(Qc,r.y),a.addScaledVector(jc,r.z),a}static isFrontFacing(e,t,n,s){return mi.subVectors(n,t),ts.subVectors(e,t),mi.cross(ts).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),mi.cross(ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return yi.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return yi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;wr.subVectors(s,n),Er.subVectors(r,n),Zc.subVectors(e,n);const l=wr.dot(Zc),c=Er.dot(Zc);if(l<=0&&c<=0)return t.copy(n);Yc.subVectors(e,s);const h=wr.dot(Yc),u=Er.dot(Yc);if(h>=0&&u<=h)return t.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(wr,a);Kc.subVectors(e,r);const d=wr.dot(Kc),p=Er.dot(Kc);if(p>=0&&d<=p)return t.copy(r);const _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Er,o);const m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return _d.subVectors(r,s),o=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(_d,o);const g=1/(m+_+f);return a=_*g,o=f*g,t.copy(n).addScaledVector(wr,a).addScaledVector(Er,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ki{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ko.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ko.copy(n.boundingBox)),ko.applyMatrix4(e.matrixWorld),this.union(ko)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xa),Bo.subVectors(this.max,xa),Ar.subVectors(e.a,xa),Rr.subVectors(e.b,xa),Cr.subVectors(e.c,xa),ws.subVectors(Rr,Ar),Es.subVectors(Cr,Rr),$s.subVectors(Ar,Cr);let t=[0,-ws.z,ws.y,0,-Es.z,Es.y,0,-$s.z,$s.y,ws.z,0,-ws.x,Es.z,0,-Es.x,$s.z,0,-$s.x,-ws.y,ws.x,0,-Es.y,Es.x,0,-$s.y,$s.x,0];return!eh(t,Ar,Rr,Cr,Bo)||(t=[1,0,0,0,1,0,0,0,1],!eh(t,Ar,Rr,Cr,Bo))?!1:(zo.crossVectors(ws,Es),t=[zo.x,zo.y,zo.z],eh(t,Ar,Rr,Cr,Bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(is),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const is=[new I,new I,new I,new I,new I,new I,new I,new I],gi=new I,ko=new Ki,Ar=new I,Rr=new I,Cr=new I,ws=new I,Es=new I,$s=new I,xa=new I,Bo=new I,zo=new I,qs=new I;function eh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qs.fromArray(i,r);const o=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),l=e.dot(qs),c=t.dot(qs),h=n.dot(qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const en=new I,Go=new oe;let z_=0;class qt extends Gs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:z_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=G0,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=e!==void 0?pc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Go.fromBufferAttribute(this,t),Go.applyMatrix3(e),this.setXY(t,Go.x,Go.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ju(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ef(e,this.array)}}class Z0 extends qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Y0 extends qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ct extends qt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const G_=new Ki,va=new I,th=new I;class Ji{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):G_.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;va.subVectors(e,this.center);const t=va.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(va,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(th.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(va.copy(e.center).add(th)),this.expandByPoint(va.copy(e.center).sub(th))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let H_=0;const ii=new We,nh=new Ht,Lr=new I,Vn=new Ki,Ma=new Ki,un=new I;class Jt extends Gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:H_++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(o_(e)?Y0:Z0)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return nh.lookAt(e),nh.updateMatrix(),this.applyMatrix4(nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ma.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(Vn.min,Ma.min),Vn.expandByPoint(un),un.addVectors(Vn.max,Ma.max),Vn.expandByPoint(un)):(Vn.expandByPoint(Ma.min),Vn.expandByPoint(Ma.max))}Vn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)un.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(un));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)un.fromBufferAttribute(o,c),l&&(Lr.fromBufferAttribute(e,c),un.add(Lr)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new qt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new I,l[L]=new I;const h=new I,u=new I,f=new I,d=new oe,p=new oe,_=new oe,m=new I,g=new I;function v(L,R,D){c[L]=c[R]=c[D]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,D),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,R),_.fromBufferAttribute(r,D),u.sub(h),f.sub(h),p.sub(d),_.sub(d);const U=1/(p.x*_.y-_.x*p.y);isFinite(U)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(U),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(U),o[L].add(m),o[R].add(m),o[D].add(m),l[L].add(g),l[R].add(g),l[D].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let L=0,R=S.length;L<R;++L){const D=S[L],U=D.start,z=D.count;for(let C=U,k=U+z;C<k;C+=3)v(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const M=new I,w=new I,E=new I,x=new I;function b(L){E.fromBufferAttribute(s,L),x.copy(E);const R=o[L];M.copy(R),M.sub(E.multiplyScalar(E.dot(R))).normalize(),w.crossVectors(x,R);const U=w.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,U)}for(let L=0,R=n.count;L<R;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new qt(f,h,u)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Jt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class V_{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=G0,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=xd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=xd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function xd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ci()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const In=new I;class nf{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?pc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Vl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new nf(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Vl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ju(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ef(e,this.data.array)}}const ih=new I,W_=new I,X_=new Ze;class Cs{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ih.subVectors(n,t).cross(W_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(ih),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||X_.getNormalMatrix(e),s=this.coplanarPoint(ih).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let $_=0;class Ei extends Gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$_++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=Ga,this.side=Fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=M0,this.blendDst=y0,this.blendEquation=Or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Q(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=t_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bc,this.stencilZFail=Bc,this.stencilZPass=Bc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Cs().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new oe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ss=new I,sh=new I,Ho=new I,Vo=new I;class mc{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ss.copy(this.origin).addScaledVector(this.direction,t),ss.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){sh.copy(e).add(t).multiplyScalar(.5),Ho.copy(t).sub(e).normalize(),Vo.copy(this.origin).sub(sh);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Ho),o=Vo.dot(this.direction),l=-Vo.dot(Ho),c=Vo.lengthSq(),h=Math.abs(1-a*a);let u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){const _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(sh).addScaledVector(Ho,f),d}intersectSphere(e,t){if(e.radius<0)return null;ss.subVectors(e.center,this.origin);const n=ss.dot(this.direction),s=ss.dot(ss)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ss)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,_=t.y-a.y,m=t.z-a.z,g=n.x-a.x,v=n.y-a.y,S=n.z-a.z,M=Math.abs(l),w=Math.abs(c),E=Math.abs(h);let x,b,L,R,D,U,z,C,k,G,B,ne;if(M>=w&&M>=E?(L=l,U=u,k=p,ne=g,l>=0?(x=c,b=h,R=f,D=d,z=_,C=m,G=v,B=S):(x=h,b=c,R=d,D=f,z=m,C=_,G=S,B=v)):w>=E?(L=c,U=f,k=_,ne=v,c>=0?(x=h,b=l,R=d,D=u,z=m,C=p,G=S,B=g):(x=l,b=h,R=u,D=d,z=p,C=m,G=g,B=S)):(L=h,U=d,k=m,ne=S,h>=0?(x=l,b=c,R=u,D=f,z=p,C=_,G=g,B=v):(x=c,b=l,R=f,D=u,z=_,C=p,G=v,B=g)),L===0)return null;const X=x/L,K=b/L,se=1/L,Ce=R-X*U,Ue=D-K*U,Z=z-X*k,Se=C-K*k,Le=G-X*ne,ze=B-K*ne,Te=Le*Se-ze*Z,Ge=Ce*ze-Ue*Le,kt=Z*Ue-Se*Ce;if(s){if(Te<0||Ge<0||kt<0)return null}else if((Te<0||Ge<0||kt<0)&&(Te>0||Ge>0||kt>0))return null;const Ve=Te+Ge+kt;if(Ve===0)return null;const nt=se*(Te*U+Ge*k+kt*ne);return(Ve>0?nt<0:nt>0)?null:this.at(nt/Ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _n extends Ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const vd=new We,Zs=new mc,Wo=new Ji,Md=new I,Xo=new I,$o=new I,qo=new I,rh=new I,Zo=new I,yd=new I,Yo=new I;class Pt extends Ht{constructor(e=new Jt,t=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Zo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(rh.fromBufferAttribute(u,e),a?Zo.addScaledVector(rh,h):Zo.addScaledVector(rh.sub(t),h))}t.add(Zo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(r),Zs.copy(e.ray).recast(e.near),!(Wo.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(Wo,Md)===null||Zs.origin.distanceToSquared(Md)>(e.far-e.near)**2))&&(vd.copy(r).invert(),Zs.copy(e.ray).applyMatrix4(vd),!(n.boundingBox!==null&&Zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){const m=f[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,w=S;M<w;M+=3){const E=o.getX(M),x=o.getX(M+1),b=o.getX(M+2);s=Ko(this,g,e,n,c,h,u,E,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){const v=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);s=Ko(this,a,e,n,c,h,u,v,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){const m=f[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,w=S;M<w;M+=3){const E=M,x=M+1,b=M+2;s=Ko(this,g,e,n,c,h,u,E,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){const v=m,S=m+1,M=m+2;s=Ko(this,a,e,n,c,h,u,v,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function q_(i,e,t,n,s,r,a,o){let l;if(e.side===Un?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Fs,o),l===null)return null;Yo.copy(o),Yo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Yo);return c<t.near||c>t.far?null:{distance:c,point:Yo.clone(),object:i}}function Ko(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Xo),i.getVertexPosition(l,$o),i.getVertexPosition(c,qo);const h=q_(i,e,t,n,Xo,$o,qo,yd);if(h){const u=new I;yi.getBarycoord(yd,Xo,$o,qo,u),s&&(h.uv=yi.getInterpolatedAttribute(s,o,l,c,u,new oe)),r&&(h.uv1=yi.getInterpolatedAttribute(r,o,l,c,u,new oe)),a&&(h.normal=yi.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new I,materialIndex:0};yi.getNormal(Xo,$o,qo,f.normal),h.face=f,h.barycoord=u}return h}const ya=new It,Sd=new It,bd=new It,Z_=new It,Td=new We,Jo=new I,ah=new Ji,wd=new We,oh=new mc;class Y_ extends Pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nd,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ki),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Jo),this.boundingBox.expandByPoint(Jo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ji),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Jo),this.boundingSphere.expandByPoint(Jo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ah.copy(this.boundingSphere),ah.applyMatrix4(s),e.ray.intersectsSphere(ah)!==!1&&(wd.copy(s).invert(),oh.copy(e.ray).applyMatrix4(wd),!(this.boundingBox!==null&&oh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,oh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new It,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qg?this.bindMatrixInverse.copy(this.bindMatrix).invert():Fe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Sd.fromBufferAttribute(s.attributes.skinIndex,e),bd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ya.copy(t),t.set(0,0,0,0)):(ya.set(t.x,t.y,t.z,1),t.set(0,0,0)),ya.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=bd.getComponent(r);if(a!==0){const o=Sd.getComponent(r);Td.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Z_.copy(ya).applyMatrix4(Td),a)}}return t.isVector4&&(t.w=ya.w),t.applyMatrix4(this.bindMatrixInverse)}}class K0 extends Ht{constructor(){super(),this.isBone=!0,this.type="Bone"}}class sf extends an{constructor(e=null,t=1,n=1,s,r,a,o,l,c=rn,h=rn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ed=new We,K_=new We;class rf{constructor(e=[],t=[]){this.uuid=Ci(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Fe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:K_;Ed.multiplyMatrices(o,t[r]),Ed.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new rf(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new sf(t,e,e,Si,hi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Fe("Skeleton: No bone found with UUID:",r),a=new K0),this.bones.push(a),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Qr extends qt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Pr=new We,Ad=new We,Qo=[],Rd=new Ki,J_=new We,Sa=new Pt,ba=new Ji;class jr extends Pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,J_)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ki),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pr),Rd.copy(e.boundingBox).applyMatrix4(Pr),this.boundingBox.union(Rd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pr),ba.copy(e.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(n),e.ray.intersectsSphere(ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pr),Ad.multiplyMatrices(n,Pr),Sa.matrixWorld=Ad,Sa.raycast(e,Qo);for(let a=0,o=Qo.length;a<o;a++){const l=Qo[a];l.instanceId=r,l.object=this,t.push(l)}Qo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new sf(new Float32Array(s*this.count),s,this.count,qu,hi));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ys=new Ji,Q_=new oe(.5,.5),jo=new I;class po{constructor(e=new Cs,t=new Cs,n=new Cs,s=new Cs,r=new Cs,a=new Cs){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bi,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],S=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-a,d-h,g-p,w-v).normalize(),s[1].setComponents(c+a,d+h,g+p,w+v).normalize(),s[2].setComponents(c+o,d+u,g+_,w+S).normalize(),s[3].setComponents(c-o,d-u,g-_,w-S).normalize(),n)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,d-f,g-m,w-M).normalize();else if(s[4].setComponents(c-l,d-f,g-m,w-M).normalize(),t===bi)s[5].setComponents(c+l,d+f,g+m,w+M).normalize();else if(t===uo)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(e){Ys.center.set(0,0,0);const t=Q_.distanceTo(e.center);return Ys.radius=.7071067811865476+t,Ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(jo.x=s.normal.x>0?e.max.x:e.min.x,jo.y=s.normal.y>0?e.max.y:e.min.y,jo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(jo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Cd=new We;class af{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Cd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new po),n[s].setFromProjectionMatrix(Cd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new po),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new af().copy(this)}}class J0 extends Ei{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Q(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Wl=new I,Xl=new I,Ld=new We,Ta=new mc,el=new Ji,lh=new I,Pd=new I;class of extends Ht{constructor(e=new Jt,t=new J0){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Wl.fromBufferAttribute(t,s-1),Xl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Wl.distanceTo(Xl);e.setAttribute("lineDistance",new ct(n,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(s),el.radius+=r,e.ray.intersectsSphere(el)===!1)return;Ld.copy(s).invert(),Ta.copy(e.ray).applyMatrix4(Ld);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=d,m=p-1;_<m;_+=c){const g=h.getX(_),v=h.getX(_+1),S=tl(this,e,Ta,l,g,v,_);S&&t.push(S)}if(this.isLineLoop){const _=h.getX(p-1),m=h.getX(d),g=tl(this,e,Ta,l,_,m,p-1);g&&t.push(g)}}else{const d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let _=d,m=p-1;_<m;_+=c){const g=tl(this,e,Ta,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){const _=tl(this,e,Ta,l,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function tl(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(Wl.fromBufferAttribute(o,s),Xl.fromBufferAttribute(o,r),t.distanceSqToSegment(Wl,Xl,lh,Pd)>n)return;lh.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(lh);if(!(c<e.near||c>e.far))return{distance:c,point:Pd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Id=new I,Nd=new I;class j_ extends of{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Id.fromBufferAttribute(t,s),Nd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Id.distanceTo(Nd);e.setAttribute("lineDistance",new ct(n,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ex extends of{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Q0 extends Ei{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Q(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Dd=new We,gu=new mc,nl=new Ji,il=new I;class tx extends Ht{constructor(e=new Jt,t=new Q0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(s),nl.radius+=r,e.ray.intersectsSphere(nl)===!1)return;Dd.copy(s).invert(),gu.copy(e.ray).applyMatrix4(Dd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,_=d;p<_;p++){const m=c.getX(p);il.fromBufferAttribute(u,m),Ud(il,m,l,s,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,_=d;p<_;p++)il.fromBufferAttribute(u,p),Ud(il,p,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ud(i,e,t,n,s,r,a){const o=gu.distanceSqToPoint(i);if(o<t){const l=new I;gu.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class j0 extends an{constructor(e=[],t=Zr,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class gc extends an{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ea extends an{constructor(e,t,n=qi,s,r,a,o=rn,l=rn,c,h=ks,u=1){if(h!==ks&&h!==Ds)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class em extends ea{constructor(e,t=qi,n=Zr,s,r,a=rn,o=rn,l,c=ks){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class tm extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Sn extends Jt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2));function p(_,m,g,v,S,M,w,E,x,b,L){const R=M/x,D=w/b,U=M/2,z=w/2,C=E/2,k=x+1,G=b+1;let B=0,ne=0;const X=new I;for(let K=0;K<G;K++){const se=K*D-z;for(let Ce=0;Ce<k;Ce++){const Ue=Ce*R-U;X[_]=Ue*v,X[m]=se*S,X[g]=C,c.push(X.x,X.y,X.z),X[_]=0,X[m]=0,X[g]=E>0?1:-1,h.push(X.x,X.y,X.z),u.push(Ce/x),u.push(1-K/b),B+=1}}for(let K=0;K<b;K++)for(let se=0;se<x;se++){const Ce=f+se+k*K,Ue=f+se+k*(K+1),Z=f+(se+1)+k*(K+1),Se=f+(se+1)+k*K;l.push(Ce,Ue,Se),l.push(Ue,Z,Se),ne+=6}o.addGroup(d,ne,L),d+=ne,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class lf extends Jt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=n*2+r,_=s+1,m=new I,g=new I;for(let v=0;v<=p;v++){let S=0,M=0,w=0,E=0;if(v<=n){const L=v/n,R=L*Math.PI/2;M=-h-e*Math.cos(R),w=e*Math.sin(R),E=-e*Math.cos(R),S=L*u}else if(v<=n+r){const L=(v-n)/r;M=-h+L*t,w=e,E=0,S=u+L*f}else{const L=(v-n-r)/n,R=L*Math.PI/2;M=h+e*Math.sin(R),w=e*Math.cos(R),E=e*Math.sin(R),S=u+f+L*u}const x=Math.max(0,Math.min(1,S/d));let b=0;v===0?b=.5/s:v===p&&(b=-.5/s);for(let L=0;L<=s;L++){const R=L/s,D=R*Math.PI*2,U=Math.sin(D),z=Math.cos(D);g.x=-w*z,g.y=M,g.z=w*U,o.push(g.x,g.y,g.z),m.set(-w*z,E,w*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+b,x)}if(v>0){const L=(v-1)*_;for(let R=0;R<s;R++){const D=L+R,U=L+R+1,z=v*_+R,C=v*_+R+1;a.push(D,U,z),a.push(U,C,z)}}}this.setIndex(a),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lf(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class _c extends Jt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new I,h=new oe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _c(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class pn extends Jt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const _=[],m=n/2;let g=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(d,2));function v(){const M=new I,w=new I;let E=0;const x=(t-e)/n;for(let b=0;b<=r;b++){const L=[],R=b/r,D=R*(t-e)+e;for(let U=0;U<=s;U++){const z=U/s,C=z*l+o,k=Math.sin(C),G=Math.cos(C);w.x=D*k,w.y=-R*n+m,w.z=D*G,u.push(w.x,w.y,w.z),M.set(k,x,G).normalize(),f.push(M.x,M.y,M.z),d.push(z,1-R),L.push(p++)}_.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){const R=_[L][b],D=_[L+1][b],U=_[L+1][b+1],z=_[L][b+1];(e>0||L!==0)&&(h.push(R,D,z),E+=3),(t>0||L!==r-1)&&(h.push(D,U,z),E+=3)}c.addGroup(g,E,0),g+=E}function S(M){const w=p,E=new oe,x=new I;let b=0;const L=M===!0?e:t,R=M===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),p++;const D=p;for(let U=0;U<=s;U++){const C=U/s*l+o,k=Math.cos(C),G=Math.sin(C);x.x=L*G,x.y=m*R,x.z=L*k,u.push(x.x,x.y,x.z),f.push(0,R,0),E.x=k*.5+.5,E.y=G*.5*R+.5,d.push(E.x,E.y),p++}for(let U=0;U<s;U++){const z=w+U,C=D+U;M===!0?h.push(C,C+1,z):h.push(C+1,C,z),b+=3}c.addGroup(g,b,M===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ui extends pn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ui(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xc extends Jt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const S=new I,M=new I,w=new I;for(let E=0;E<t.length;E+=3)d(t[E+0],S),d(t[E+1],M),d(t[E+2],w),l(S,M,w,v)}function l(v,S,M,w){const E=w+1,x=[];for(let b=0;b<=E;b++){x[b]=[];const L=v.clone().lerp(M,b/E),R=S.clone().lerp(M,b/E),D=E-b;for(let U=0;U<=D;U++)U===0&&b===E?x[b][U]=L:x[b][U]=L.clone().lerp(R,U/D)}for(let b=0;b<E;b++)for(let L=0;L<2*(E-b)-1;L++){const R=Math.floor(L/2);L%2===0?(f(x[b][R+1]),f(x[b+1][R]),f(x[b][R])):(f(x[b][R+1]),f(x[b+1][R+1]),f(x[b+1][R]))}}function c(v){const S=new I;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(v),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){const v=new I;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];const M=m(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;a.push(M,1-w)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){const S=a[v+0],M=a[v+2],w=a[v+4],E=Math.max(S,M,w),x=Math.min(S,M,w);E>.9&&x<.1&&(S<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,S){const M=v*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function p(){const v=new I,S=new I,M=new I,w=new I,E=new oe,x=new oe,b=new oe;for(let L=0,R=0;L<r.length;L+=9,R+=6){v.set(r[L+0],r[L+1],r[L+2]),S.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),E.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),w.copy(v).add(S).add(M).divideScalar(3);const D=m(w);_(E,R+0,v,D),_(x,R+2,S,D),_(b,R+4,M,D)}}function _(v,S,M,w){w<0&&v.x===1&&(a[S]=v.x-1),M.x===0&&M.z===0&&(a[S]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xc(e.vertices,e.indices,e.radius,e.detail)}}class Qi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new oe:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new I,s=[],r=[],a=[],o=new I,l=new We;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(rt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(rt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class cf extends Qi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new oe){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class nx extends cf{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function hf(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Od=new I,Fd=new I,ch=new hf,hh=new hf,uh=new hf;class ix extends Qi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Fd.subVectors(s[0],s[1]).add(s[0]),c=Fd);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Od.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Od),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),ch.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,_,m),hh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,_,m),uh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(ch.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),hh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),uh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ch.calc(l),hh.calc(l),uh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function kd(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function sx(i,e){const t=1-i;return t*t*e}function rx(i,e){return 2*(1-i)*i*e}function ax(i,e){return i*i*e}function Wa(i,e,t,n){return sx(i,e)+rx(i,t)+ax(i,n)}function ox(i,e){const t=1-i;return t*t*t*e}function lx(i,e){const t=1-i;return 3*t*t*i*e}function cx(i,e){return 3*(1-i)*i*i*e}function hx(i,e){return i*i*i*e}function Xa(i,e,t,n,s){return ox(i,e)+lx(i,t)+cx(i,n)+hx(i,s)}class nm extends Qi{constructor(e=new oe,t=new oe,n=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new oe){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xa(e,s.x,r.x,a.x,o.x),Xa(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ux extends Qi{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xa(e,s.x,r.x,a.x,o.x),Xa(e,s.y,r.y,a.y,o.y),Xa(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class im extends Qi{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fx extends Qi{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sm extends Qi{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Wa(e,s.x,r.x,a.x),Wa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dx extends Qi{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Wa(e,s.x,r.x,a.x),Wa(e,s.y,r.y,a.y),Wa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rm extends Qi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(kd(o,l.x,c.x,h.x,u.x),kd(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new oe().fromArray(s))}return this}}var _u=Object.freeze({__proto__:null,ArcCurve:nx,CatmullRomCurve3:ix,CubicBezierCurve:nm,CubicBezierCurve3:ux,EllipseCurve:cf,LineCurve:im,LineCurve3:fx,QuadraticBezierCurve:sm,QuadraticBezierCurve3:dx,SplineCurve:rm});class px extends Qi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _u[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new _u[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Bd extends px{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new im(this.currentPoint.clone(),new oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new sm(this.currentPoint.clone(),new oe(e,t),new oe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new nm(this.currentPoint.clone(),new oe(e,t),new oe(n,s),new oe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new rm(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new cf(e,t,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ra extends Bd{constructor(e){super(e),this.uuid=Ci(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Bd().fromJSON(s))}return this}}function mx(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=am(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Mx(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let f=t;f<s;f+=t){const d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return mo(r,a,t,o,l,c,0),a}function am(i,e,t,n,s){let r;if(s===Px(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=zd(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=zd(a/n|0,i[a],i[a+1],r);return r&&ta(r,r.next)&&(_o(r),r=r.next),r}function dr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ta(t,t.next)||$t(t.prev,t,t.next)===0)){if(_o(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function mo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&wx(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?_x(i,n,s,r):gx(i)){e.push(l.i,i.i,c.i),_o(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=xx(dr(i),e),mo(i,e,t,n,s,r,2)):a===2&&vx(i,e,t,n,s,r):mo(dr(i),e,t,n,s,r,1);break}}}function gx(i){const e=i.prev,t=i,n=i.next;if($t(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c);let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Ua(s,o,r,l,a,c,p.x,p.y)&&$t(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function _x(i,e,t,n){const s=i.prev,r=i,a=i.next;if($t(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),_=Math.max(o,l,c),m=Math.max(h,u,f),g=xu(d,p,e,t,n),v=xu(_,m,e,t,n);let S=i.prevZ,M=i.nextZ;for(;S&&S.z>=g&&M&&M.z<=v;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&Ua(o,h,l,u,c,f,S.x,S.y)&&$t(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Ua(o,h,l,u,c,f,M.x,M.y)&&$t(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&Ua(o,h,l,u,c,f,S.x,S.y)&&$t(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Ua(o,h,l,u,c,f,M.x,M.y)&&$t(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function xx(i,e){let t=i;do{const n=t.prev,s=t.next.next;!ta(n,s)&&lm(n,t,t.next,s)&&go(n,s)&&go(s,n)&&(e.push(n.i,t.i,s.i),_o(t),_o(t.next),t=i=s),t=t.next}while(t!==i);return dr(t)}function vx(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Rx(a,o)){let l=cm(a,o);a=dr(a,a.next),l=dr(l,l.next),mo(a,e,t,n,s,r,0),mo(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Mx(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=am(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ax(c))}s.sort(yx);for(let r=0;r<s.length;r++)t=Sx(s[r],t);return t}function yx(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Sx(i,e){const t=bx(i,e);if(!t)return e;const n=cm(t,i);return dr(n,n.next),dr(t,t.next)}function bx(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(ta(i,t))return t;do{if(ta(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&om(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);go(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Tx(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Tx(i,e){return $t(i.prev,i,e.prev)<0&&$t(e.next,i,i.next)<0}function wx(i,e,t,n){let s=i;do s.z===0&&(s.z=xu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ex(s)}function Ex(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function xu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ax(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function om(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ua(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&om(i,e,t,n,s,r,a,o)}function Rx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Cx(i,e)&&(go(i,e)&&go(e,i)&&Lx(i,e)&&($t(i.prev,i,e.prev)||$t(i,e.prev,e))||ta(i,e)&&$t(i.prev,i,i.next)>0&&$t(e.prev,e,e.next)>0)}function $t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ta(i,e){return i.x===e.x&&i.y===e.y}function lm(i,e,t,n){const s=rl($t(i,e,t)),r=rl($t(i,e,n)),a=rl($t(t,n,i)),o=rl($t(t,n,e));return!!(s!==r&&a!==o||s===0&&sl(i,t,e)||r===0&&sl(i,n,e)||a===0&&sl(t,i,n)||o===0&&sl(t,e,n))}function sl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function rl(i){return i>0?1:i<0?-1:0}function Cx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&lm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function go(i,e){return $t(i.prev,i,i.next)<0?$t(i,e,i.next)>=0&&$t(i,i.prev,e)>=0:$t(i,e,i.prev)<0||$t(i,i.next,e)<0}function Lx(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function cm(i,e){const t=vu(i.i,i.x,i.y),n=vu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function zd(i,e,t,n){const s=vu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _o(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Px(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Ix{static triangulate(e,t,n=2){return mx(e,t,n)}}class fs{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return fs.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Gd(e),Hd(n,e);let a=e.length;t.forEach(Gd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Hd(n,t[l]);const o=Ix.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Gd(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Hd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class vc extends Jt{constructor(e=new ra([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new ct(s,3)),this.setAttribute("uv",new ct(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Nx;let S,M=!1,w,E,x,b;if(g){S=g.getSpacedPoints(h),M=!0,f=!1;const ie=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,ie),E=new I,x=new I,b=new I}f||(m=0,d=0,p=0,_=0);const L=o.extractPoints(c);let R=L.shape;const D=L.holes;if(!fs.isClockWise(R)){R=R.reverse();for(let ie=0,me=D.length;ie<me;ie++){const ce=D[ie];fs.isClockWise(ce)&&(D[ie]=ce.reverse())}}function z(ie){const ce=10000000000000001e-36;let Re=ie[0];for(let be=1;be<=ie.length;be++){const Ke=be%ie.length,Oe=ie[Ke],ut=Oe.x-Re.x,gt=Oe.y-Re.y,bt=ut*ut+gt*gt,F=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(Re.x),Math.abs(Re.y)),Qt=ce*F*F;if(bt<=Qt){ie.splice(Ke,1),be--;continue}Re=Oe}}z(R),D.forEach(z);const C=D.length,k=R;for(let ie=0;ie<C;ie++){const me=D[ie];R=R.concat(me)}function G(ie,me,ce){return me||$e("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(me,ce)}const B=R.length;function ne(ie,me,ce){let Re,be,Ke;const Oe=ie.x-me.x,ut=ie.y-me.y,gt=ce.x-ie.x,bt=ce.y-ie.y,F=Oe*Oe+ut*ut,Qt=Oe*bt-ut*gt;if(Math.abs(Qt)>Number.EPSILON){const ot=Math.sqrt(F),Nt=Math.sqrt(gt*gt+bt*bt),ve=me.x-ut/ot,Yt=me.y+Oe/ot,He=ce.x-bt/Nt,Xe=ce.y+gt/Nt,A=((He-ve)*bt-(Xe-Yt)*gt)/(Oe*bt-ut*gt);Re=ve+Oe*A-ie.x,be=Yt+ut*A-ie.y;const y=Re*Re+be*be;if(y<=2)return new oe(Re,be);Ke=Math.sqrt(y/2)}else{let ot=!1;Oe>Number.EPSILON?gt>Number.EPSILON&&(ot=!0):Oe<-Number.EPSILON?gt<-Number.EPSILON&&(ot=!0):Math.sign(ut)===Math.sign(bt)&&(ot=!0),ot?(Re=-ut,be=Oe,Ke=Math.sqrt(F)):(Re=Oe,be=ut,Ke=Math.sqrt(F/2))}return new oe(Re/Ke,be/Ke)}const X=[];for(let ie=0,me=k.length,ce=me-1,Re=ie+1;ie<me;ie++,ce++,Re++)ce===me&&(ce=0),Re===me&&(Re=0),X[ie]=ne(k[ie],k[ce],k[Re]);const K=[];let se,Ce=X.concat();for(let ie=0,me=C;ie<me;ie++){const ce=D[ie];se=[];for(let Re=0,be=ce.length,Ke=be-1,Oe=Re+1;Re<be;Re++,Ke++,Oe++)Ke===be&&(Ke=0),Oe===be&&(Oe=0),se[Re]=ne(ce[Re],ce[Ke],ce[Oe]);K.push(se),Ce=Ce.concat(se)}let Ue;if(m===0)Ue=fs.triangulateShape(k,D);else{const ie=[],me=[];for(let ce=0;ce<m;ce++){const Re=ce/m,be=d*Math.cos(Re*Math.PI/2),Ke=p*Math.sin(Re*Math.PI/2)+_;for(let Oe=0,ut=k.length;Oe<ut;Oe++){const gt=G(k[Oe],X[Oe],Ke);Ge(gt.x,gt.y,-be),Re===0&&ie.push(gt)}for(let Oe=0,ut=C;Oe<ut;Oe++){const gt=D[Oe];se=K[Oe];const bt=[];for(let F=0,Qt=gt.length;F<Qt;F++){const ot=G(gt[F],se[F],Ke);Ge(ot.x,ot.y,-be),Re===0&&bt.push(ot)}Re===0&&me.push(bt)}}Ue=fs.triangulateShape(ie,me)}const Z=Ue.length,Se=p+_;for(let ie=0;ie<B;ie++){const me=f?G(R[ie],Ce[ie],Se):R[ie];M?(x.copy(w.normals[0]).multiplyScalar(me.x),E.copy(w.binormals[0]).multiplyScalar(me.y),b.copy(S[0]).add(x).add(E),Ge(b.x,b.y,b.z)):Ge(me.x,me.y,0)}for(let ie=1;ie<=h;ie++)for(let me=0;me<B;me++){const ce=f?G(R[me],Ce[me],Se):R[me];M?(x.copy(w.normals[ie]).multiplyScalar(ce.x),E.copy(w.binormals[ie]).multiplyScalar(ce.y),b.copy(S[ie]).add(x).add(E),Ge(b.x,b.y,b.z)):Ge(ce.x,ce.y,u/h*ie)}for(let ie=m-1;ie>=0;ie--){const me=ie/m,ce=d*Math.cos(me*Math.PI/2),Re=p*Math.sin(me*Math.PI/2)+_;for(let be=0,Ke=k.length;be<Ke;be++){const Oe=G(k[be],X[be],Re);Ge(Oe.x,Oe.y,u+ce)}for(let be=0,Ke=D.length;be<Ke;be++){const Oe=D[be];se=K[be];for(let ut=0,gt=Oe.length;ut<gt;ut++){const bt=G(Oe[ut],se[ut],Re);M?Ge(bt.x,bt.y+S[h-1].y,S[h-1].x+ce):Ge(bt.x,bt.y,u+ce)}}}Le(),ze();function Le(){const ie=s.length/3;if(f){let me=0,ce=B*me;for(let Re=0;Re<Z;Re++){const be=Ue[Re];kt(be[2]+ce,be[1]+ce,be[0]+ce)}me=h+m*2,ce=B*me;for(let Re=0;Re<Z;Re++){const be=Ue[Re];kt(be[0]+ce,be[1]+ce,be[2]+ce)}}else{for(let me=0;me<Z;me++){const ce=Ue[me];kt(ce[2],ce[1],ce[0])}for(let me=0;me<Z;me++){const ce=Ue[me];kt(ce[0]+B*h,ce[1]+B*h,ce[2]+B*h)}}n.addGroup(ie,s.length/3-ie,0)}function ze(){const ie=s.length/3;let me=0;Te(k,me),me+=k.length;for(let ce=0,Re=D.length;ce<Re;ce++){const be=D[ce];Te(be,me),me+=be.length}n.addGroup(ie,s.length/3-ie,1)}function Te(ie,me){let ce=ie.length;for(;--ce>=0;){const Re=ce;let be=ce-1;be<0&&(be=ie.length-1);for(let Ke=0,Oe=h+m*2;Ke<Oe;Ke++){const ut=B*Ke,gt=B*(Ke+1),bt=me+Re+ut,F=me+be+ut,Qt=me+be+gt,ot=me+Re+gt;Ve(bt,F,Qt,ot)}}}function Ge(ie,me,ce){l.push(ie),l.push(me),l.push(ce)}function kt(ie,me,ce){nt(ie),nt(me),nt(ce);const Re=s.length/3,be=v.generateTopUV(n,s,Re-3,Re-2,Re-1);ht(be[0]),ht(be[1]),ht(be[2])}function Ve(ie,me,ce,Re){nt(ie),nt(me),nt(Re),nt(me),nt(ce),nt(Re);const be=s.length/3,Ke=v.generateSideWallUV(n,s,be-6,be-3,be-2,be-1);ht(Ke[0]),ht(Ke[1]),ht(Ke[3]),ht(Ke[1]),ht(Ke[2]),ht(Ke[3])}function nt(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function ht(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Dx(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new _u[s.type]().fromJSON(s)),new vc(n,e.options)}}const Nx={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new oe(r,a),new oe(o,l),new oe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],_=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new oe(a,1-l),new oe(c,1-u),new oe(f,1-p),new oe(_,1-g)]:[new oe(o,1-l),new oe(h,1-u),new oe(d,1-p),new oe(m,1-g)]}};function Dx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Mc extends xc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Mc(e.radius,e.detail)}}class uf extends xc{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new uf(e.radius,e.detail)}}class kn extends Jt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],p=[],_=[],m=[];for(let g=0;g<h;g++){const v=g*f-a;for(let S=0;S<c;S++){const M=S*u-r;p.push(M,-v,0),_.push(0,0,1),m.push(S/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){const S=v+c*g,M=v+c*(g+1),w=v+1+c*(g+1),E=v+1+c*g;d.push(S,M,E),d.push(M,w,E)}this.setIndex(d),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kn(e.width,e.height,e.widthSegments,e.heightSegments)}}class ff extends Jt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=e;const f=(t-e)/s,d=new I,p=new oe;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const g=r+m/n*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let _=0;_<s;_++){const m=_*(n+1);for(let g=0;g<n;g++){const v=g+m,S=v,M=v+n+1,w=v+n+2,E=v+1;o.push(S,M,E),o.push(M,w,E)}}this.setIndex(o),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ff(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class yc extends Jt{constructor(e=new ra([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ct(s,3)),this.setAttribute("normal",new ct(r,3)),this.setAttribute("uv",new ct(a,2));function c(h){const u=s.length/3,f=h.extractPoints(t);let d=f.shape;const p=f.holes;fs.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){const v=p[m];fs.isClockWise(v)===!0&&(p[m]=v.reverse())}const _=fs.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){const v=p[m];d=d.concat(v)}for(let m=0,g=d.length;m<g;m++){const v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=_.length;m<g;m++){const v=_[m],S=v[0]+u,M=v[1]+u,w=v[2]+u;n.push(S,M,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Ux(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new yc(n,e.curveSegments)}}function Ux(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class Eo extends Jt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new I,f=new I,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){const v=[],S=g/n,M=a+S*o,w=e*Math.cos(M),E=Math.sqrt(e*e-w*w);let x=0;g===0&&a===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){const L=b/t,R=s+L*r;u.x=-E*Math.cos(R),u.y=w,u.z=E*Math.sin(R),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(L+x,1-S),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){const S=h[g][v+1],M=h[g][v],w=h[g+1][v],E=h[g+1][v+1];(g!==0||a>0)&&d.push(S,M,E),(g!==n-1||l<Math.PI)&&d.push(M,w,E)}this.setIndex(d),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class pr extends Jt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],u=[],f=new I,d=new I,p=new I;for(let _=0;_<=n;_++){const m=a+_/n*o;for(let g=0;g<=s;g++){const v=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){const g=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,S=(s+1)*(_-1)+m,M=(s+1)*_+m;l.push(g,v,M),l.push(v,S,M)}this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function na(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Vd(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Vd(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Nn(i){const e={};for(let t=0;t<i.length;t++){const n=na(i[t]);for(const s in n)e[s]=n[s]}return e}function Vd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ox(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hm(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const Fx={clone:na,merge:Nn};var kx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ai extends Ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kx,this.fragmentShader=Bx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=na(e.uniforms),this.uniformsGroups=Ox(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Q().setHex(s.value);break;case"v2":this.uniforms[n].value=new oe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new It().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new We().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class zx extends Ai{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ns extends Ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Q(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Li extends Ns{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Gr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Gr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class df extends Ei{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Vu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Gx extends Ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Hx extends Ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ls(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Vx(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Wd(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Wx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class aa{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Xx extends aa{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fr,endingEnd:Fr}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case kr:r=e,o=2*t-n;break;case zl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case kr:a=e,l=2*n-t;break;case zl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,g=-f*m+2*f*_-f*p,v=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,S=(-1-d)*m+(1.5+d)*_+.5*p,M=d*m-d*_;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+v*a[c+w]+S*a[l+w]+M*a[u+w];return r}}class um extends aa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}}class $x extends aa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class qx extends aa{interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){const p=(n-t)/(s-t),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}const f=o*2,d=e-1;for(let p=0;p!==o;++p){const _=a[c+p],m=a[l+p],g=d*f+p*2,v=u[g],S=u[g+1],M=e*f+p*2,w=h[M],E=h[M+1],x=Yx(n,t,v,w,s);r[p]=fm(x,_,S,E,m)}return r}}function fm(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Zx(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Yx(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){const o=fm(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;const l=Zx(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Pi{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ls(t,this.TimeBufferType),this.values=Ls(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ls(e.times,Array),values:Ls(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Oa(e.settings)&&(n.settings={inTangents:Ls(e.settings.inTangents,Array),outTangents:Ls(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $x(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new um(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new qx(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lo:t=this.InterpolantFactoryMethodDiscrete;break;case co:t=this.InterpolantFactoryMethodLinear;break;case kc:t=this.InterpolantFactoryMethodSmooth;break;case id:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lo;case this.InterpolantFactoryMethodLinear:return co;case this.InterpolantFactoryMethodSmooth:return kc;case this.InterpolantFactoryMethodBezier:return id}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Oa(this.settings)&&(Xd(this.settings.inTangents,e),Xd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Oa(this.settings)&&($d(this.settings.inTangents,e),$d(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){$e("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&l_(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===kc,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{const u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){const _=t[u+p];if(_!==t[f+p]||_!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function Xd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function $d(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Pi.prototype.ValueTypeName="";Pi.prototype.TimeBufferType=Float32Array;Pi.prototype.ValueBufferType=Float32Array;Pi.prototype.DefaultInterpolation=co;class oa extends Pi{constructor(e,t,n){super(e,t,n)}}oa.prototype.ValueTypeName="bool";oa.prototype.ValueBufferType=Array;oa.prototype.DefaultInterpolation=lo;oa.prototype.InterpolantFactoryMethodLinear=void 0;oa.prototype.InterpolantFactoryMethodSmooth=void 0;class dm extends Pi{constructor(e,t,n,s){super(e,t,n,s)}}dm.prototype.ValueTypeName="color";class xo extends Pi{constructor(e,t,n,s){super(e,t,n,s)}}xo.prototype.ValueTypeName="number";class Kx extends aa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let h=c+o;c!==h;c+=4)Gt.slerpFlat(r,0,a,c-o,a,c,l);return r}}class vo extends Pi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Kx(this.times,this.values,this.getValueSize(),e)}}vo.prototype.ValueTypeName="quaternion";vo.prototype.InterpolantFactoryMethodSmooth=void 0;class la extends Pi{constructor(e,t,n){super(e,t,n)}}la.prototype.ValueTypeName="string";la.prototype.ValueBufferType=Array;la.prototype.DefaultInterpolation=lo;la.prototype.InterpolantFactoryMethodLinear=void 0;la.prototype.InterpolantFactoryMethodSmooth=void 0;class $l extends Pi{constructor(e,t,n,s){super(e,t,n,s)}}$l.prototype.ValueTypeName="vector";class ql{constructor(e="",t=-1,n=[],s=Ju){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ci(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Qx(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Pi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=Vx(l);l=Wd(l,1,h),c=Wd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new xo(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let f=s[u];f||(s[u]=f=[]),f.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Jx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return xo;case"vector":case"vector2":case"vector3":case"vector4":return $l;case"color":return dm;case"quaternion":return vo;case"bool":case"boolean":return oa;case"string":return la}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Qx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Jx(i.type);if(i.times===void 0){const n=[],s=[];Wx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Oa(i.settings)&&(t.settings={inTangents:Ls(i.settings.inTangents,Float32Array),outTangents:Ls(i.settings.outTangents,Float32Array)}),t}const ds={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(qd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!qd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function qd(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class jx{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const ev=new jx;class ca{constructor(e){this.manager=e!==void 0?e:ev,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}ca.DEFAULT_MATERIAL_NAME="__DEFAULT";const rs={};class tv extends Error{constructor(e,t){super(e),this.response=t}}class pm extends ca{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ds.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(rs[e]!==void 0){rs[e].push({onLoad:t,onProgress:n,onError:s});return}rs[e]=[],rs[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Fe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=rs[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let _=0;const m=new ReadableStream({start(g){v();function v(){u.read().then(({done:S,value:M})=>{if(S)g.close();else{_+=M.byteLength;const w=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let E=0,x=h.length;E<x;E++){const b=h[E];b.onProgress&&b.onProgress(w)}g.enqueue(M),v()}},S=>{g.error(S)})}}});return new Response(m)}else throw new tv(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{ds.add(`file:${e}`,c);const h=rs[e];delete rs[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=rs[e];if(h===void 0)throw this.manager.itemError(e),c;delete rs[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ir=new WeakMap;class nv extends ca{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ds.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Ir.get(a);u===void 0&&(u=[],Ir.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=fo("img");function l(){h(),t&&t(this);const u=Ir.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}Ir.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),ds.remove(`image:${e}`);const f=Ir.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(u)}Ir.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ds.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class mm extends ca{constructor(e){super(e)}load(e,t,n,s){const r=new an,a=new nv(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Sc extends Ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class iv extends Sc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const fh=new We,Zd=new I,Yd=new I;class pf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new po,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Zd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zd),Yd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){fh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fh,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===uo||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(fh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const al=new I,ol=new Gt,Ii=new I;class gm extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(al,ol,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,ol,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(al,ol,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,ol,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const As=new I,Kd=new oe,Jd=new oe;class Yn extends gm{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Jr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ha*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jr*2*Math.atan(Math.tan(Ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(As.x,As.y).multiplyScalar(-e/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(As.x,As.y).multiplyScalar(-e/As.z)}getViewSize(e,t){return this.getViewBounds(e,Kd,Jd),t.subVectors(Jd,Kd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ha*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class sv extends pf{constructor(){super(new Yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Jr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class rv extends Sc{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new sv}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class av extends pf{constructor(){super(new Yn(90,1,.5,500)),this.isPointLightShadow=!0}}class ov extends Sc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new av}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Ao extends gm{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class lv extends pf{constructor(){super(new Ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _m extends Sc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new lv}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class $a{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const dh=new WeakMap;class cv extends ca{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Fe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Fe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ds.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{dh.has(a)===!0?(s&&s(dh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ds.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),dh.set(l,c),ds.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ds.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Nr=-90,Dr=1;class Mu extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Yn(Nr,Dr,e,t);s.layers=this.layers,this.add(s);const r=new Yn(Nr,Dr,e,t);r.layers=this.layers,this.add(r);const a=new Yn(Nr,Dr,e,t);a.layers=this.layers,this.add(a);const o=new Yn(Nr,Dr,e,t);o.layers=this.layers,this.add(o);const l=new Yn(Nr,Dr,e,t);l.layers=this.layers,this.add(l);const c=new Yn(Nr,Dr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===uo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class hv extends Yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class uv{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,s=this.valueSize,r=e*s+s;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Gt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){const a=this._workIndex*r;Gt.multiplyQuaternionsFlat(e,a,e,t,e,n),Gt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){const a=1-s;for(let o=0;o!==r;++o){const l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){const o=t+a;e[o]=e[o]+e[n+a]*s}}}const mf="\\[\\]\\.:\\/",fv=new RegExp("["+mf+"]","g"),gf="[^"+mf+"]",dv="[^"+mf.replace("\\.","")+"]",pv=/((?:WC+[\/:])*)/.source.replace("WC",gf),mv=/(WCOD+)?/.source.replace("WCOD",dv),gv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gf),_v=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gf),xv=new RegExp("^"+pv+mv+gv+_v+"$"),vv=["material","materials","bones","map"];class Mv{constructor(e,t,n){const s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class At{constructor(e,t,n){this.path=t,this.parsedPath=n||At.parseTrackName(t),this.node=At.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new At.Composite(e,t,n):new At(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fv,"")}static parseTrackName(e){const t=xv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);vv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=At.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}At.Composite=Mv;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class yv{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;const r=t.tracks,a=r.length,o=new Array(a),l={endingStart:Fr,endingEnd:Fr};for(let c=0;c!==a;++c){const h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Yg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const s=this._mixer,r=s.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Jg:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Ju:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let s=this.time+e,r=this._loopCount;const a=n===Kg;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Zg){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){const o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){const s=this._interpolantSettings;n?(s.endingStart=kr,s.endingEnd=kr):(e?s.endingStart=this.zeroSlopeAtStart?kr:Fr:s.endingStart=zl,t?s.endingEnd=this.zeroSlopeAtEnd?kr:Fr:s.endingEnd=zl)}_scheduleFading(e,t,n){const s=this._mixer,r=s.time;let a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}}const Sv=new Float32Array(1);class bv extends Gs{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){const n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){const f=s[u],d=f.name;let p=h[d];if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}const _=t&&t._propertyBindings[u].binding.parsedPath;p=new uv(At.create(n,d,_),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const s=this._actions,r=this._actionsByClip;let a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const u=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const s=this._bindingsByRootAndName,r=this._bindings;let a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new um(new Float32Array(2),new Float32Array(2),1,Sv),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const s=t||this._root,r=s.uuid;let a=typeof e=="string"?ql.findByName(s,e):e;const o=a!==null?a.uuid:e,l=this._actionsByClip[o];let c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Ju),l!==void 0){const u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const h=new yv(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){const n=t||this._root,s=n.uuid,r=typeof e=="string"?ql.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){const a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function Qd(i,e,t,n){const s=Tv(n);switch(t){case U0:return i*e;case qu:return i*e/s.components*s.byteLength;case Zu:return i*e/s.components*s.byteLength;case fr:return i*e*2/s.components*s.byteLength;case Yu:return i*e*2/s.components*s.byteLength;case O0:return i*e*3/s.components*s.byteLength;case Si:return i*e*4/s.components*s.byteLength;case Ku:return i*e*4/s.components*s.byteLength;case Sl:case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tl:case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zh:case Hh:return Math.max(i,16)*Math.max(e,8)/4;case Bh:case Gh:return Math.max(i,8)*Math.max(e,8)/2;case Vh:case Wh:case $h:case qh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xh:case kl:case Zh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Jh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case jh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case eu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case tu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case nu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case iu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case su:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ru:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case au:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ou:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case lu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case cu:case hu:case uu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fu:case du:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bl:case pu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tv(i){switch(i){case Jn:case P0:return{byteLength:1,components:1};case oo:case I0:case Zi:return{byteLength:2,components:1};case Xu:case $u:return{byteLength:2,components:4};case qi:case Wu:case hi:return{byteLength:4,components:1};case N0:case D0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hu}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hu);function xm(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function wv(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],_=u[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const _=u[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ev=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Av=`#ifdef USE_ALPHAHASH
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
#endif`,Rv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Iv=`#ifdef USE_AOMAP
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
#endif`,Nv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dv=`#ifdef USE_BATCHING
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
#endif`,Uv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ov=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bv=`#ifdef USE_IRIDESCENCE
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
#endif`,zv=`#ifdef USE_BUMPMAP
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
#endif`,Gv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yv=`#define PI 3.141592653589793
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
} // validated`,Kv=`vec3 transformedNormal = objectNormal;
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
#endif`,Jv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t1="gl_FragColor = linearToOutputTexel( gl_FragColor );",n1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i1=`#ifdef USE_ENVMAP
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
#endif`,s1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,r1=`#ifdef USE_ENVMAP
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
#endif`,a1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o1=`#ifdef USE_ENVMAP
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
#endif`,l1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f1=`#ifdef USE_GRADIENTMAP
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
}`,d1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_1=`#ifdef USE_ENVMAP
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
#endif`,x1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S1=`PhysicalMaterial material;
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
#endif`,b1=`uniform sampler2D dfgLUT;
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
}`,T1=`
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
#endif`,w1=`#if defined( RE_IndirectDiffuse )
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
#endif`,E1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,R1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,U1=`#if defined( USE_POINTS_UV )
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
#endif`,O1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B1=`#if defined( USE_MORPHCOLORS )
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
#endif`,z1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G1=`#ifdef USE_MORPHTARGETS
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
#endif`,H1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,W1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,X1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Z1=`#ifdef USE_NORMALMAP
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
#endif`,Y1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,aM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hM=`float getShadowMask() {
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
}`,uM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fM=`#ifdef USE_SKINNING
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
#endif`,dM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pM=`#ifdef USE_SKINNING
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
#endif`,mM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_M=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vM=`#ifdef USE_TRANSMISSION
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
#endif`,MM=`#ifdef USE_TRANSMISSION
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
#endif`,yM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,EM=`uniform sampler2D t2D;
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
}`,AM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RM=`uniform float backgroundBlurriness;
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
}`,CM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PM=`#include <common>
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
}`,IM=`#if DEPTH_PACKING == 3200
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
}`,NM=`#define DISTANCE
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
}`,DM=`#define DISTANCE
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
}`,UM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,OM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FM=`uniform float scale;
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
}`,kM=`uniform vec3 diffuse;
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
}`,BM=`#include <common>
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
}`,zM=`uniform vec3 diffuse;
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
}`,GM=`#define LAMBERT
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
}`,HM=`#define LAMBERT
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
}`,VM=`#define MATCAP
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
}`,WM=`#define MATCAP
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
}`,XM=`#define NORMAL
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
}`,$M=`#define NORMAL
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
}`,qM=`#define PHONG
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
}`,ZM=`#define PHONG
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
}`,YM=`#define STANDARD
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
}`,KM=`#define STANDARD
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
}`,JM=`#define TOON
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
}`,QM=`#define TOON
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
}`,jM=`uniform float size;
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
}`,ey=`uniform vec3 diffuse;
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
}`,ty=`#include <common>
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
}`,ny=`uniform vec3 color;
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
}`,iy=`uniform float rotation;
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
}`,sy=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Ev,alphahash_pars_fragment:Av,alphamap_fragment:Rv,alphamap_pars_fragment:Cv,alphatest_fragment:Lv,alphatest_pars_fragment:Pv,aomap_fragment:Iv,aomap_pars_fragment:Nv,batching_pars_vertex:Dv,batching_vertex:Uv,begin_vertex:Ov,beginnormal_vertex:Fv,bsdfs:kv,iridescence_fragment:Bv,bumpmap_pars_fragment:zv,clipping_planes_fragment:Gv,clipping_planes_pars_fragment:Hv,clipping_planes_pars_vertex:Vv,clipping_planes_vertex:Wv,color_fragment:Xv,color_pars_fragment:$v,color_pars_vertex:qv,color_vertex:Zv,common:Yv,defaultnormal_vertex:Kv,displacementmap_pars_vertex:Jv,displacementmap_vertex:Qv,emissivemap_fragment:jv,emissivemap_pars_fragment:e1,colorspace_fragment:t1,colorspace_pars_fragment:n1,envmap_fragment:i1,envmap_common_pars_fragment:s1,envmap_pars_fragment:r1,envmap_pars_vertex:a1,envmap_physical_pars_fragment:_1,envmap_vertex:o1,fog_vertex:l1,fog_pars_vertex:c1,fog_fragment:h1,fog_pars_fragment:u1,gradientmap_pars_fragment:f1,lightmap_pars_fragment:d1,lights_lambert_fragment:p1,lights_lambert_pars_fragment:m1,lights_pars_begin:g1,lights_toon_fragment:x1,lights_toon_pars_fragment:v1,lights_phong_fragment:M1,lights_phong_pars_fragment:y1,lights_physical_fragment:S1,lights_physical_pars_fragment:b1,lights_fragment_begin:T1,lights_fragment_maps:w1,lights_fragment_end:E1,lightprobes_pars_fragment:A1,logdepthbuf_fragment:R1,logdepthbuf_pars_fragment:C1,logdepthbuf_pars_vertex:L1,logdepthbuf_vertex:P1,map_fragment:I1,map_pars_fragment:N1,map_particle_fragment:D1,map_particle_pars_fragment:U1,metalnessmap_fragment:O1,metalnessmap_pars_fragment:F1,morphinstance_vertex:k1,morphcolor_vertex:B1,morphnormal_vertex:z1,morphtarget_pars_vertex:G1,morphtarget_vertex:H1,normal_fragment_begin:V1,normal_fragment_maps:W1,normal_pars_fragment:X1,normal_pars_vertex:$1,normal_vertex:q1,normalmap_pars_fragment:Z1,clearcoat_normal_fragment_begin:Y1,clearcoat_normal_fragment_maps:K1,clearcoat_pars_fragment:J1,iridescence_pars_fragment:Q1,opaque_fragment:j1,packing:eM,premultiplied_alpha_fragment:tM,project_vertex:nM,dithering_fragment:iM,dithering_pars_fragment:sM,roughnessmap_fragment:rM,roughnessmap_pars_fragment:aM,shadowmap_pars_fragment:oM,shadowmap_pars_vertex:lM,shadowmap_vertex:cM,shadowmask_pars_fragment:hM,skinbase_vertex:uM,skinning_pars_vertex:fM,skinning_vertex:dM,skinnormal_vertex:pM,specularmap_fragment:mM,specularmap_pars_fragment:gM,tonemapping_fragment:_M,tonemapping_pars_fragment:xM,transmission_fragment:vM,transmission_pars_fragment:MM,uv_pars_fragment:yM,uv_pars_vertex:SM,uv_vertex:bM,worldpos_vertex:TM,background_vert:wM,background_frag:EM,backgroundCube_vert:AM,backgroundCube_frag:RM,cube_vert:CM,cube_frag:LM,depth_vert:PM,depth_frag:IM,distance_vert:NM,distance_frag:DM,equirect_vert:UM,equirect_frag:OM,linedashed_vert:FM,linedashed_frag:kM,meshbasic_vert:BM,meshbasic_frag:zM,meshlambert_vert:GM,meshlambert_frag:HM,meshmatcap_vert:VM,meshmatcap_frag:WM,meshnormal_vert:XM,meshnormal_frag:$M,meshphong_vert:qM,meshphong_frag:ZM,meshphysical_vert:YM,meshphysical_frag:KM,meshtoon_vert:JM,meshtoon_frag:QM,points_vert:jM,points_frag:ey,shadow_vert:ty,shadow_frag:ny,sprite_vert:iy,sprite_frag:sy},Ee={common:{diffuse:{value:new Q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Q(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Q(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},ki={basic:{uniforms:Nn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Nn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Q(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Nn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Q(0)},specular:{value:new Q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Nn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Nn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Q(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Nn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Nn([Ee.points,Ee.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Nn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Nn([Ee.common,Ee.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Nn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Nn([Ee.sprite,Ee.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:Nn([Ee.common,Ee.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:Nn([Ee.lights,Ee.fog,{color:{value:new Q(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};ki.physical={uniforms:Nn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Q(0)},specularColor:{value:new Q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};const ll={r:0,b:0,g:0},ry=new We,vm=new Ze;vm.set(-1,0,0,0,1,0,0,0,1);function ay(i,e,t,n,s,r){const a=new Q(0);let o=s===!0?0:1,l,c,h=null,u=0,f=null;function d(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){const M=v.backgroundBlurriness>0;S=e.get(S,M)}return S}function p(v){let S=!1;const M=d(v);M===null?m(a,o):M&&M.isColor&&(m(M,1),S=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,S){const M=d(S);M&&M.isCubeTexture?(c===void 0&&(c=new Pt(new Sn(1,1,1),new Ai({name:"BackgroundCubeMaterial",uniforms:na(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ry.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vm),c.material.toneMapped=mt.getTransfer(M.colorSpace)!==Lt,(h!==M||u!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Pt(new kn(2,2),new Ai({name:"BackgroundMaterial",uniforms:na(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=mt.getTransfer(M.colorSpace)!==Lt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,S){v.getRGB(ll,hm(i)),t.buffers.color.setClear(ll.r,ll.g,ll.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),o=S,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:_,dispose:g}}function oy(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(D,U,z,C,k){let G=!1;const B=u(D,C,z,U);r!==B&&(r=B,c(r.object)),G=d(D,C,z,k),G&&p(D,C,z,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,M(D,U,z,C),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,U,z,C){const k=C.wireframe===!0;let G=n[U.id];G===void 0&&(G={},n[U.id]=G);const B=D.isInstancedMesh===!0?D.id:0;let ne=G[B];ne===void 0&&(ne={},G[B]=ne);let X=ne[z.id];X===void 0&&(X={},ne[z.id]=X);let K=X[k];return K===void 0&&(K=f(l()),X[k]=K),K}function f(D){const U=[],z=[],C=[];for(let k=0;k<t;k++)U[k]=0,z[k]=0,C[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:z,attributeDivisors:C,object:D,attributes:{},index:null}}function d(D,U,z,C){const k=r.attributes,G=U.attributes;let B=0;const ne=z.getAttributes();for(const X in ne)if(ne[X].location>=0){const se=k[X];let Ce=G[X];if(Ce===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(Ce=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(Ce=D.instanceColor)),se===void 0||se.attribute!==Ce||Ce&&se.data!==Ce.data)return!0;B++}return r.attributesNum!==B||r.index!==C}function p(D,U,z,C){const k={},G=U.attributes;let B=0;const ne=z.getAttributes();for(const X in ne)if(ne[X].location>=0){let se=G[X];se===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(se=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(se=D.instanceColor));const Ce={};Ce.attribute=se,se&&se.data&&(Ce.data=se.data),k[X]=Ce,B++}r.attributes=k,r.attributesNum=B,r.index=C}function _(){const D=r.newAttributes;for(let U=0,z=D.length;U<z;U++)D[U]=0}function m(D){g(D,0)}function g(D,U){const z=r.newAttributes,C=r.enabledAttributes,k=r.attributeDivisors;z[D]=1,C[D]===0&&(i.enableVertexAttribArray(D),C[D]=1),k[D]!==U&&(i.vertexAttribDivisor(D,U),k[D]=U)}function v(){const D=r.newAttributes,U=r.enabledAttributes;for(let z=0,C=U.length;z<C;z++)U[z]!==D[z]&&(i.disableVertexAttribArray(z),U[z]=0)}function S(D,U,z,C,k,G,B){B===!0?i.vertexAttribIPointer(D,U,z,k,G):i.vertexAttribPointer(D,U,z,C,k,G)}function M(D,U,z,C){_();const k=C.attributes,G=z.getAttributes(),B=U.defaultAttributeValues;for(const ne in G){const X=G[ne];if(X.location>=0){let K=k[ne];if(K===void 0&&(ne==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),ne==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),K!==void 0){const se=K.normalized,Ce=K.itemSize,Ue=e.get(K);if(Ue===void 0)continue;const Z=Ue.buffer,Se=Ue.type,Le=Ue.bytesPerElement,ze=Se===i.INT||Se===i.UNSIGNED_INT||K.gpuType===Wu;if(K.isInterleavedBufferAttribute){const Te=K.data,Ge=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,kt=K.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let Ve=0;Ve<X.locationSize;Ve++)g(X.location+Ve,Te.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let Ve=0;Ve<X.locationSize;Ve++)m(X.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ve=0;Ve<X.locationSize;Ve++)S(X.location+Ve,Ce/X.locationSize,Se,se,Ge*Le,(kt+Ce/X.locationSize*Ve)*Le,ze)}else{if(K.isInstancedBufferAttribute){for(let Te=0;Te<X.locationSize;Te++)g(X.location+Te,K.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Te=0;Te<X.locationSize;Te++)m(X.location+Te);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Te=0;Te<X.locationSize;Te++)S(X.location+Te,Ce/X.locationSize,Se,se,Ce*Le,Ce/X.locationSize*Te*Le,ze)}}else if(B!==void 0){const se=B[ne];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(X.location,se);break;case 3:i.vertexAttrib3fv(X.location,se);break;case 4:i.vertexAttrib4fv(X.location,se);break;default:i.vertexAttrib1fv(X.location,se)}}}}v()}function w(){L();for(const D in n){const U=n[D];for(const z in U){const C=U[z];for(const k in C){const G=C[k];for(const B in G)h(G[B].object),delete G[B];delete C[k]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;const U=n[D.id];for(const z in U){const C=U[z];for(const k in C){const G=C[k];for(const B in G)h(G[B].object),delete G[B];delete C[k]}}delete n[D.id]}function x(D){for(const U in n){const z=n[U];for(const C in z){const k=z[C];if(k[D.id]===void 0)continue;const G=k[D.id];for(const B in G)h(G[B].object),delete G[B];delete k[D.id]}}}function b(D){for(const U in n){const z=n[U],C=D.isInstancedMesh===!0?D.id:0,k=z[C];if(k!==void 0){for(const G in k){const B=k[G];for(const ne in B)h(B[ne].object),delete B[ne];delete k[G]}delete z[C],Object.keys(z).length===0&&delete n[U]}}}function L(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function ly(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function cy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Si&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const b=x===Zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Jn&&x!==hi&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Fe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:w,samples:E}}function hy(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Cs,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{const v=r?0:n,S=v*4;let M=g.clippingState||null;l.value=M,M=h(p,f,S,d);for(let w=0;w!==S;++w)M[w]=t[w];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,p!==!0||m===null){const g=d+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,M=d;S!==_;++S,M+=4)a.copy(u[S]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}class _f extends wi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new j0(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Sn(5,5,5),r=new Ai({name:"CubemapFromEquirect",uniforms:na(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:cr});r.uniforms.tEquirect.value=t;const a=new Pt(s,r),o=t.minFilter;return t.minFilter===Vi&&(t.minFilter=Mn),new Mu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const jd=256,uy=3,fy=20,Mm=256,ym=16,dy=3,py=new I,my=new Q;class Zl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Mu(1,10,null),this._boxMesh=new Pt(new Sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=py}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(my));const m=new Mu(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(jd,V0(e))}_fromTexture(e,t){e.mapping===Zr||e.mapping===ao?this._setSize(e.image.length===0?jd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=ep(e,!1,!1),n=Math.log2(e)-uy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ep(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Zr||e.mapping===ao?(this._cubemapMaterial===null&&(this._cubemapMaterial=np()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=gy(),this._integrationMaterial=_y());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ym);for(let a=0;a<=n;a++){const o=Zl.lodToRoughness(a,n);if(a>n-dy)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Mm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xy());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function ep(i,e,t){return new _f(i,{minFilter:Vi,generateMipmaps:e,type:Zi,colorSpace:ti,depthBuffer:t})}function Ro(i,e,t){return new Ai({name:i,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:Un,blending:cr,depthTest:!1,depthWrite:!1})}function gy(){return Ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mm}u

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
	`)}function _y(){return Ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ym}},`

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
	`)}function xy(){return Ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fy}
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
	`)}function tp(){return Ro("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function np(){return Ro("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===Oc||d===Fc)if(e.has(f)){const p=e.get(f).texture;return o(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const _=new _f(p.height);return _.fromEquirectangularTexture(i,f),e.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,p=d===Oc||d===Fc,_=d===Zr||d===ao;if(p||_){let m=t.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Zl(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const v=f.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Zl(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===Oc?f.mapping=Zr:d===Fc&&(f.mapping=ao),f}function l(f){let d=0;const p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function c(f){const d=f.target;d.removeEventListener("dispose",c);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function My(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Gr("WebGLRenderer: "+n+" extension not supported."),s}}}function yy(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(p){const _=p.attributes;for(const m in _)e.update(_[m],i.ARRAY_BUFFER)}function u(p){const _=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const v=_!==null?_.array.length:m.array.length/3-1,S=m.count>=65535?Y0:Z0,M=new S(Math.ceil(v/3)*6,1),w=M.array;if(_!==null){const x=_.array;g=_.version;for(let b=0,L=0;b<v;b+=3){const R=x[b+0],D=x[b+1],U=x[b+2];w[L++]=R,w[L++]=D,w[L++]=D,w[L++]=U,w[L++]=U,w[L++]=R}}else{g=m.version;for(let x=0,b=0;x<v;x+=3){const L=x+0,R=x+1,D=x+2;w[b++]=L,w[b++]=R,w[b++]=R,w[b++]=D,w[b++]=D,w[b++]=L}}M.version=g;const E=r.get(p);E&&e.remove(E),r.set(p,M)}function f(p){const _=r.get(p);if(_){const m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(const p in s){const _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Sy(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let _=0;for(let m=0;m<d;m++)_+=f[m];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function by(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ty(i,e,t){const n=new WeakMap,s=new It;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let L=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let S=0;d===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let M=o.attributes.position.count*S,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const E=new Float32Array(M*w*4*u),x=new W0(E,M,w,u);x.type=hi,x.needsUpdate=!0;const b=S*4;for(let R=0;R<u;R++){const D=m[R],U=g[R],z=v[R],C=M*w*4*R;for(let k=0;k<D.count;k++){const G=k*b;d===!0&&(s.fromBufferAttribute(D,k),E[C+G+0]=s.x,E[C+G+1]=s.y,E[C+G+2]=s.z,E[C+G+3]=0),p===!0&&(s.fromBufferAttribute(U,k),E[C+G+4]=s.x,E[C+G+5]=s.y,E[C+G+6]=s.z,E[C+G+7]=0),_===!0&&(s.fromBufferAttribute(z,k),E[C+G+8]=s.x,E[C+G+9]=s.y,E[C+G+10]=s.z,E[C+G+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new oe(M,w)},n.set(o,f),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];const p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function wy(i,e,t,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const Ey={[S0]:"LINEAR_TONE_MAPPING",[b0]:"REINHARD_TONE_MAPPING",[T0]:"CINEON_TONE_MAPPING",[w0]:"ACES_FILMIC_TONE_MAPPING",[A0]:"AGX_TONE_MAPPING",[R0]:"NEUTRAL_TONE_MAPPING",[E0]:"CUSTOM_TONE_MAPPING"};function Ay(i,e,t,n,s,r){const a=new wi(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Jt;h.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ct([0,2,0,0,2,0],2));const u=new zx({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Pt(h,u),d=new Ao(-1,1,1,-1,0,1);let p=null,_=null,m=!1,g,v=null,S=[],M=!1;this.setSize=function(w,E){a.setSize(w,E),o!==null&&o.setSize(w,E),l!==null&&l.setSize(w,E);for(let x=0;x<S.length;x++){const b=S[x];b.setSize&&b.setSize(w,E)}},this.setEffects=function(w){S=w,M=S.length>0&&S[0].isRenderPass===!0;const E=a.width,x=a.height;S.length>0&&o===null&&(o=new wi(E,x,{type:Zi,depthBuffer:!1,stencilBuffer:!1}),l=new wi(E,x,{type:Zi,depthBuffer:!1,stencilBuffer:!1}));const b=s===!0&&S.some(L=>L.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new ea(E,x),r===!0&&(c.format=Ds,c.type=Kr)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let L=0;L<S.length;L++){const R=S[L];R.setSize&&R.setSize(E,x),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,E){if(m||w.toneMapping===gs&&S.length===0)return!1;if(v=E,E!==null){const x=E.width,b=E.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return M===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=gs,!0},this.hasRenderPass=function(){return M},this.end=function(w,E){w.toneMapping=g,m=!0;let x=a,b=o;for(let L=0;L<S.length;L++){const R=S[L];R.enabled!==!1&&(R.render(w,b,x,E),R.needsSwap!==!1&&(x=b,b=b===o?l:o))}if(p!==w.outputColorSpace||_!==w.toneMapping){p=w.outputColorSpace,_=w.toneMapping,u.defines={},mt.getTransfer(p)===Lt&&(u.defines.SRGB_TRANSFER="");const L=Ey[_];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(v),w.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const Sm=new an,bm=new ea(1,1),Tm=new em(1),wm=new W0,Em=new I_,Am=new j0,ip=[],sp=[],rp=new Float32Array(16),ap=new Float32Array(9),op=new Float32Array(4);function ha(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=ip[s];if(r===void 0&&(r=new Float32Array(s),ip[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function bc(i,e){let t=sp[e];t===void 0&&(t=new Int32Array(e),sp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ry(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Cy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function Ly(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function Py(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function Iy(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;op.set(n),i.uniformMatrix2fv(this.addr,!1,op),ln(t,n)}}function Ny(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;ap.set(n),i.uniformMatrix3fv(this.addr,!1,ap),ln(t,n)}}function Dy(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;rp.set(n),i.uniformMatrix4fv(this.addr,!1,rp),ln(t,n)}}function Uy(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Oy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function Fy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function ky(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function By(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function Gy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function Hy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function Tc(i){return i.version===0&&(i.compareFunction=z0,i.needsUpdate=!0),i}function Vy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Tc(bm):r=Sm,t.setTexture2D(e||r,s)}function Wy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Em,s)}function Xy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Tc(Tm):r=Am,t.setTextureCube(e||r,s)}function $y(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||wm,s)}function qy(i){switch(i){case 5126:return Ry;case 35664:return Cy;case 35665:return Ly;case 35666:return Py;case 35674:return Iy;case 35675:return Ny;case 35676:return Dy;case 5124:case 35670:return Uy;case 35667:case 35671:return Oy;case 35668:case 35672:return Fy;case 35669:case 35673:return ky;case 5125:return By;case 36294:return zy;case 36295:return Gy;case 36296:return Hy;case 35678:case 36198:case 36298:case 36306:case 35682:return Vy;case 35679:case 36299:case 36307:return Wy;case 35680:case 36300:case 36308:case 36293:return Xy;case 36289:case 36303:case 36311:case 36292:return $y}}function Zy(i,e){i.uniform1fv(this.addr,e)}function Yy(i,e){const t=ha(e,this.size,2);i.uniform2fv(this.addr,t)}function Ky(i,e){const t=ha(e,this.size,3);i.uniform3fv(this.addr,t)}function Jy(i,e){const t=ha(e,this.size,4);i.uniform4fv(this.addr,t)}function Qy(i,e){const t=ha(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function jy(i,e){const t=ha(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function eS(i,e){const t=ha(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function tS(i,e){i.uniform1iv(this.addr,e)}function nS(i,e){i.uniform2iv(this.addr,e)}function iS(i,e){i.uniform3iv(this.addr,e)}function sS(i,e){i.uniform4iv(this.addr,e)}function rS(i,e){i.uniform1uiv(this.addr,e)}function aS(i,e){i.uniform2uiv(this.addr,e)}function oS(i,e){i.uniform3uiv(this.addr,e)}function lS(i,e){i.uniform4uiv(this.addr,e)}function cS(i,e,t){const n=this.cache,s=e.length,r=bc(t,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Tc(bm):a=Sm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function hS(i,e,t){const n=this.cache,s=e.length,r=bc(t,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Em,r[a])}function uS(i,e,t){const n=this.cache,s=e.length,r=bc(t,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Tc(Tm):a=Am;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function fS(i,e,t){const n=this.cache,s=e.length,r=bc(t,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||wm,r[a])}function dS(i){switch(i){case 5126:return Zy;case 35664:return Yy;case 35665:return Ky;case 35666:return Jy;case 35674:return Qy;case 35675:return jy;case 35676:return eS;case 5124:case 35670:return tS;case 35667:case 35671:return nS;case 35668:case 35672:return iS;case 35669:case 35673:return sS;case 5125:return rS;case 36294:return aS;case 36295:return oS;case 36296:return lS;case 35678:case 36198:case 36298:case 36306:case 35682:return cS;case 35679:case 36299:case 36307:return hS;case 35680:case 36300:case 36308:case 36293:return uS;case 36289:case 36303:case 36311:case 36292:return fS}}class pS{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qy(t.type)}}class mS{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dS(t.type)}}class gS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const ph=/(\w+)(\])?(\[|\.)?/g;function lp(i,e){i.seq.push(e),i.map[e.id]=e}function _S(i,e,t){const n=i.name,s=n.length;for(ph.lastIndex=0;;){const r=ph.exec(n),a=ph.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){lp(t,c===void 0?new pS(o,i,e):new mS(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new gS(o),lp(t,u)),t=u}}}class El{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);_S(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function cp(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const xS=37297;let vS=0;function MS(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const hp=new Ze;function yS(i){mt._getMatrix(hp,mt.workingColorSpace,i);const e=`mat3( ${hp.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case Hl:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function up(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+MS(i.getShaderSource(e),o)}else return r}function SS(i,e){const t=yS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const bS={[S0]:"Linear",[b0]:"Reinhard",[T0]:"Cineon",[w0]:"ACESFilmic",[A0]:"AgX",[R0]:"Neutral",[E0]:"Custom"};function TS(i,e){const t=bS[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const cl=new I;function wS(){mt.getLuminanceCoefficients(cl);const i=cl.x.toFixed(4),e=cl.y.toFixed(4),t=cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ES(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function AS(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function RS(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Fa(i){return i!==""}function fp(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function dp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const CS=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(i){return i.replace(CS,LS)}function LS(i,e){const t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yu(t)}const PS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pp(i){return i.replace(PS,IS)}function IS(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const NS={[Ml]:"SHADOWMAP_TYPE_PCF",[Na]:"SHADOWMAP_TYPE_VSM"};function DS(i){return NS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const US={[ao]:"ENVMAP_MODE_REFRACTION"};function OS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":US[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const FS={[Vu]:"ENVMAP_BLENDING_MULTIPLY",[Xg]:"ENVMAP_BLENDING_MIX",[$g]:"ENVMAP_BLENDING_ADD"};function kS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":FS[i.combine]||"ENVMAP_BLENDING_NONE"}function BS(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=DS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=OS(t),u=kS(t),f=ES(t),d=AS(r),p=s.createProgram();let _,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Fa).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Fa).join(`
`),m.length>0&&(m+=`
`)):(_=[mp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),m=[mp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gs?"#define TONE_MAPPING":"",t.toneMapping!==gs?tt.tonemapping_pars_fragment:"",t.toneMapping!==gs?TS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,SS("linearToOutputTexel",t.outputColorSpace),wS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fa).join(`
`)),a=yu(a),a=fp(a,t),a=dp(a,t),o=yu(o),o=fp(o,t),o=dp(o,t),a=pp(a),o=pp(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=g+_+a,S=g+m+o,M=cp(s,s.VERTEX_SHADER,v),w=cp(s,s.FRAGMENT_SHADER,S);s.attachShader(p,M),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(R){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(M)||"",z=s.getShaderInfoLog(w)||"",C=D.trim(),k=U.trim(),G=z.trim();let B=!0,ne=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,w);else{const X=up(s,M,"vertex"),K=up(s,w,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+X+`
`+K)}else C!==""?Fe("WebGLProgram: Program Info Log:",C):(k===""||G==="")&&(ne=!1);ne&&(R.diagnostics={runnable:B,programLog:C,vertexShader:{log:k,prefix:_},fragmentShader:{log:G,prefix:m}})}s.deleteShader(M),s.deleteShader(w),x=new El(s,p),b=RS(s,p)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,xS)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}let zS=0;class GS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new HS(e),t.set(e,n)),n}}class HS{constructor(e){this.id=zS++,this.code=e,this.usedTimes=0}}function VS(i){return i===fr||i===kl||i===Bl}function WS(i,e,t,n,s,r){const a=new X0,o=new GS,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,L,R,D,U){const z=R.fog,C=D.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||k,G),ne=f[x.type];let X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&Fe("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));const K=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,se=K!==void 0?K.length:0;let Ce=0;C.morphAttributes.position!==void 0&&(Ce=1),C.morphAttributes.normal!==void 0&&(Ce=2),C.morphAttributes.color!==void 0&&(Ce=3);let Ue,Z,Se,Le;if(ne){const we=ki[ne];Ue=we.vertexShader,Z=we.fragmentShader}else{Ue=x.vertexShader,Z=x.fragmentShader;const we=o.getVertexShaderStage(x),Rt=o.getFragmentShaderStage(x);o.update(x,we,Rt),Se=we.id,Le=Rt.id}const ze=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),Ge=D.isInstancedMesh===!0,kt=D.isBatchedMesh===!0,Ve=!!x.map,nt=!!x.matcap,ht=!!B,ie=ht&&B.isPMREMTexture===!0,me=!!x.aoMap,ce=!!x.lightMap,Re=!!x.bumpMap&&x.wireframe===!1,be=!!x.normalMap,Ke=!!x.displacementMap,Oe=!!x.emissiveMap,ut=!!x.metalnessMap,gt=!!x.roughnessMap,bt=x.anisotropy>0,F=x.clearcoat>0,Qt=x.diffuseRoughness>0,ot=x.dispersion>0,Nt=x.retroreflectivity>0,ve=x.iridescence>0,Yt=x.sheen>0,He=x.transmission>0,Xe=bt&&!!x.anisotropyMap,A=F&&!!x.clearcoatMap,y=F&&!!x.clearcoatNormalMap,V=F&&!!x.clearcoatRoughnessMap,re=Qt&&!!x.diffuseRoughnessMap,te=ve&&!!x.iridescenceMap,he=ve&&!!x.iridescenceThicknessMap,Me=Yt&&!!x.sheenColorMap,J=Yt&&!!x.sheenRoughnessMap,j=!!x.specularMap,ge=!!x.specularColorMap,P=!!x.specularIntensityMap,ee=He&&!!x.transmissionMap,Y=He&&!!x.thicknessMap,_e=!!x.gradientMap,le=!!x.alphaMap,ue=x.alphaTest>0,ke=!!x.alphaHash,et=!!x.extensions;let ae=gs;x.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(ae=i.toneMapping);const Be=ie?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,je={shaderID:ne,shaderType:x.type,shaderName:x.name,vertexShader:Ue,fragmentShader:Z,defines:x.defines,customVertexShaderID:Se,customFragmentShaderID:Le,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:kt,batchingColor:kt&&D._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&D.instanceColor!==null,instancingMorph:Ge&&D.morphTexture!==null,outputColorSpace:ze===null?i.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ve,matcap:nt,envMap:ht,envMapMode:ht&&B.mapping,envMapPMREM:ie,envMapMaxLod:ie?Be.length-1:null,envMapSize:ie?Be[0].width:null,aoMap:me,lightMap:ce,bumpMap:Re,normalMap:be,displacementMap:Ke,emissiveMap:Oe,normalMapObjectSpace:be&&x.normalMapType===e_,normalMapTangentSpace:be&&x.normalMapType===Gl,packedNormalMap:be&&x.normalMapType===Gl&&VS(x.normalMap.format),metalnessMap:ut,roughnessMap:gt,anisotropy:bt,anisotropyMap:Xe,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:V,diffuseRoughness:Qt,diffuseRoughnessMap:re,dispersion:ot,retroreflection:Nt,iridescence:ve,iridescenceMap:te,iridescenceThicknessMap:he,sheen:Yt,sheenColorMap:Me,sheenRoughnessMap:J,specularMap:j,specularColorMap:ge,specularIntensityMap:P,transmission:He,transmissionMap:ee,thicknessMap:Y,gradientMap:_e,opaque:x.transparent===!1&&x.blending===Ga&&x.alphaToCoverage===!1,alphaMap:le,alphaTest:ue,alphaHash:ke,combine:x.combine,mapUv:Ve&&d(x.map.channel),aoMapUv:me&&d(x.aoMap.channel),lightMapUv:ce&&d(x.lightMap.channel),bumpMapUv:Re&&d(x.bumpMap.channel),normalMapUv:be&&d(x.normalMap.channel),displacementMapUv:Ke&&d(x.displacementMap.channel),emissiveMapUv:Oe&&d(x.emissiveMap.channel),metalnessMapUv:ut&&d(x.metalnessMap.channel),roughnessMapUv:gt&&d(x.roughnessMap.channel),anisotropyMapUv:Xe&&d(x.anisotropyMap.channel),clearcoatMapUv:A&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:te&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:he&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(x.sheenRoughnessMap.channel),specularMapUv:j&&d(x.specularMap.channel),specularColorMapUv:ge&&d(x.specularColorMap.channel),specularIntensityMapUv:P&&d(x.specularIntensityMap.channel),transmissionMapUv:ee&&d(x.transmissionMap.channel),thicknessMapUv:Y&&d(x.thicknessMap.channel),alphaMapUv:le&&d(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(be||bt),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(Ve||le),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&be===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Te,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Ce,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:U.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:Ve&&x.map.isVideoTexture===!0&&mt.getTransfer(x.map.colorSpace)===Lt,decodeVideoTextureEmissive:Oe&&x.emissiveMap.isVideoTexture===!0&&mt.getTransfer(x.emissiveMap.colorSpace)===Lt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Kn,flipSided:x.side===Un,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:et&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&x.extensions.multiDraw===!0||kt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function _(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const L in x.defines)b.push(L),b.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(m(b,x),g(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){const b=f[x.type];let L;if(b){const R=ki[b];L=Fx.clone(R.uniforms)}else L=x.uniforms;return L}function S(x,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new BS(i,b,x,s),c.push(L),h.set(b,L)),L}function M(x){if(--x.usedTimes===0){const b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:E}}function XS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function $S(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function gp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _p(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,_,m,g){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},i[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=a(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=m,v.group=g),e++,v}function l(f,d,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);const S=o(f,d,p,_,m,g);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):t.push(S)}function c(f,d,p,_,m,g){const v=o(f,d,p,_,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,d){t.length>1&&t.sort(f||$S),n.length>1&&n.sort(d||gp),s.length>1&&s.sort(d||gp)}function u(){for(let f=e,d=i.length;f<d;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function qS(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new _p,i.set(n,[a])):s>=r.length?(a=new _p,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ZS(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Q};break;case"SpotLight":t={position:new I,direction:new I,color:new Q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Q,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Q,groundColor:new Q};break;case"RectAreaLight":t={color:new Q,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function YS(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let KS=0;function JS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function QS(i){const e=new ZS,t=YS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const s=new I,r=new We,a=new We;function o(c){let h=0,u=0,f=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let d=0,p=0,_=0,m=0,g=0,v=0,S=0,M=0,w=0,E=0,x=0,b=0,L=0,R=0;c.sort(JS);for(let U=0,z=c.length;U<z;U++){const C=c[U],k=C.color,G=C.intensity,B=C.distance;let ne=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===fr?ne=C.shadow.map.texture:ne=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=k.r*G,u+=k.g*G,f+=k.b*G;else if(C.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(C.sh.coefficients[X],G);R++}else if(C.isSunLight){const X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const K=C.shadow,se=t.get(C);se.shadowIntensity=K.intensity,se.shadowBias=K.bias,se.shadowNormalBias=K.normalBias,se.shadowRadius=K.radius,se.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[p]=se,n.sunShadowMap[p]=ne;const Ce=K.getViewportCount();for(let Ue=0;Ue<Ce;Ue++)n.sunShadowMatrix[_+Ue]=K.getMatrix(Ue),n.sunShadowCascade[_+Ue]=K._cascadeData[Ue];_+=Ce,p++}n.sun[d]=X,d++}else if(C.isDirectionalLight){const X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const K=C.shadow,se=t.get(C);se.shadowIntensity=K.intensity,se.shadowBias=K.bias,se.shadowNormalBias=K.normalBias,se.shadowRadius=K.radius,se.shadowMapSize=K.mapSize,n.directionalShadow[m]=se,n.directionalShadowMap[m]=ne,n.directionalShadowMatrix[m]=C.shadow.matrix,w++}n.directional[m]=X,m++}else if(C.isSpotLight){const X=e.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(k).multiplyScalar(G),X.distance=B,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[v]=X;const K=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,K.updateMatrices(C),C.castShadow&&L++),n.spotLightMatrix[v]=K.matrix,C.castShadow){const se=t.get(C);se.shadowIntensity=K.intensity,se.shadowBias=K.bias,se.shadowNormalBias=K.normalBias,se.shadowRadius=K.radius,se.shadowMapSize=K.mapSize,n.spotShadow[v]=se,n.spotShadowMap[v]=ne,x++}v++}else if(C.isRectAreaLight){const X=e.get(C);X.color.copy(k).multiplyScalar(G),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[S]=X,S++}else if(C.isPointLight){const X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){const K=C.shadow,se=t.get(C);se.shadowIntensity=K.intensity,se.shadowBias=K.bias,se.shadowNormalBias=K.normalBias,se.shadowRadius=K.radius,se.shadowMapSize=K.mapSize,se.shadowCameraNear=K.camera.near,se.shadowCameraFar=K.camera.far,n.pointShadow[g]=se,n.pointShadowMap[g]=ne,n.pointShadowMatrix[g]=C.shadow.matrix,E++}n.point[g]=X,g++}else if(C.isHemisphereLight){const X=e.get(C);X.skyColor.copy(C.color).multiplyScalar(G),X.groundColor.copy(C.groundColor).multiplyScalar(G),n.hemi[M]=X,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const D=n.hash;(D.sunLength!==d||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==S||D.hemiLength!==M||D.numSunShadows!==p||D.numDirectionalShadows!==w||D.numPointShadows!==E||D.numSpotShadows!==x||D.numSpotMaps!==b||D.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=S,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=R,D.sunLength=d,D.directionalLength=m,D.pointLength=g,D.spotLength=v,D.rectAreaLength=S,D.hemiLength=M,D.numSunShadows=p,D.numDirectionalShadows=w,D.numPointShadows=E,D.numSpotShadows=x,D.numSpotMaps=b,D.numLightProbes=R,n.version=KS++)}function l(c,h){let u=0,f=0,d=0,p=0,_=0,m=0;const g=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){const M=c[v];if(M.isSunLight){const w=n.sun[u];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),u++}else if(M.isDirectionalLight){const w=n.directional[f];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),f++}else if(M.isSpotLight){const w=n.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(M.isRectAreaLight){const w=n.rectArea[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){const w=n.point[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){const w=n.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function xp(i){const e=new QS(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function jS(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new xp(i),e.set(s,[o])):r>=a.length?(o=new xp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const eb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tb=`uniform sampler2D shadow_pass;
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
}`,nb=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],ib=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],vp=new We,wa=new I,mh=new I;function sb(i,e,t){let n=new po;const s=new oe,r=new oe,a=new It,o=new Gx,l=new Hx,c={},h=t.maxTextureSize,u={[Fs]:Un,[Un]:Fs,[Kn]:Kn},f=new Ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:eb,fragmentShader:tb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Jt;p.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Pt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ml;let g=this.type;this.render=function(E,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Eg&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ml);const L=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),U=i.state;U.setBlending(cr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const z=g!==this.type;z&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(k=>k.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,k=E.length;C<k;C++){const G=E[C],B=G.shadow;if(B===void 0){Fe("WebGLShadowMap:",G,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const ne=B.getFrameExtents();s.multiply(ne),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,B.mapSize.y=r.y));const X=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||z===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Na){if(G.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new wi(s.x,s.y,{format:fr,type:Zi,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),B.map.texture.name=G.name+".shadowMap",B.map.depthTexture=new ea(s.x,s.y,hi),B.map.depthTexture.name=G.name+".shadowMapDepth",B.map.depthTexture.format=ks,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=rn,B.map.depthTexture.magFilter=rn}else G.isPointLight?(B.map=new _f(s.x),B.map.depthTexture=new em(s.x,qi)):(B.map=new wi(s.x,s.y),B.map.depthTexture=new ea(s.x,s.y,qi)),B.map.depthTexture.name=G.name+".shadowMap",B.map.depthTexture.format=ks,this.type===Ml?(B.map.depthTexture.compareFunction=X?B0:k0,B.map.depthTexture.minFilter=Mn,B.map.depthTexture.magFilter=Mn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=rn,B.map.depthTexture.magFilter=rn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);const K=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();G.isPointLight!==!0&&B.updateMatrices(G,b);const se=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let Ce=0;Ce<K;Ce++){const Ue=B.getCamera(Ce);if(G.isPointLight){const Z=B.camera,Se=B.matrix,Le=G.distance||Z.far;Le!==Z.far&&(Z.far=Le,Z.updateProjectionMatrix()),wa.setFromMatrixPosition(G.matrixWorld),Z.position.copy(wa),mh.copy(Z.position),mh.add(nb[Ce]),Z.up.copy(ib[Ce]),Z.lookAt(mh),Z.updateMatrixWorld(),Se.makeTranslation(-wa.x,-wa.y,-wa.z),vp.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(vp,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,Ce),i.clear();else{Ce===0&&(i.setRenderTarget(B.map),i.clear());const Z=B.getViewport(Ce);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(a)}n=B.getFrustum(Ce),M(x,b,Ue,G,se,this.type)}B.isPointLightShadow!==!0&&this.type===Na&&v(B,b),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(L,R,D)};function v(E,x){const b=e.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new wi(s.x,s.y,{format:fr,type:Zi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,b,f,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,b,d,_,null)}function S(E,x,b,L){let R=null;const D=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)R=D;else if(R=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const U=R.uuid,z=x.uuid;let C=c[U];C===void 0&&(C={},c[U]=C);let k=C[z];k===void 0&&(k=R.clone(),C[z]=k,x.addEventListener("dispose",w)),R=k}if(R.visible=x.visible,R.wireframe=x.wireframe,L===Na?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const U=i.properties.get(R);U.light=b}return R}function M(E,x,b,L,R,D){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Na)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);const C=e.update(E),k=E.material;if(Array.isArray(k)){const G=C.groups;for(let B=0,ne=G.length;B<ne;B++){const X=G[B],K=k[X.materialIndex];if(K&&K.visible){const se=S(E,K,L,D);E.onBeforeShadow(i,E,x,b,C,se,X),i.renderBufferDirect(b,null,C,se,E,X),E.onAfterShadow(i,E,x,b,C,se,X)}}}else if(k.visible){const G=S(E,k,L,D);E.onBeforeShadow(i,E,x,b,C,G,null),i.renderBufferDirect(b,null,C,G,E,null),E.onAfterShadow(i,E,x,b,C,G,null)}}const z=E.children;for(let C=0,k=z.length;C<k;C++)M(z[C],x,b,L,R,D)}function w(E){E.target.removeEventListener("dispose",w);for(const b in c){const L=c[b],R=E.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function rb(i,e){function t(){let P=!1;const ee=new It;let Y=null;const _e=new It(0,0,0,0);return{setMask:function(le){Y!==le&&!P&&(i.colorMask(le,le,le,le),Y=le)},setLocked:function(le){P=le},setClear:function(le,ue,ke,et,ae){ae===!0&&(le*=et,ue*=et,ke*=et),ee.set(le,ue,ke,et),_e.equals(ee)===!1&&(i.clearColor(le,ue,ke,et),_e.copy(ee))},reset:function(){P=!1,Y=null,_e.set(-1,0,0,0)}}}function n(){let P=!1,ee=!1,Y=null,_e=null,le=null;return{setReversed:function(ue){if(ee!==ue){const ke=e.get("EXT_clip_control");ue?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),ee=ue;const et=le;le=null,this.setClear(et)}},getReversed:function(){return ee},setTest:function(ue){ue?Te(i.DEPTH_TEST):Ge(i.DEPTH_TEST)},setMask:function(ue){Y!==ue&&!P&&(i.depthMask(ue),Y=ue)},setFunc:function(ue){if(ee&&(ue=u_[ue]),_e!==ue){switch(ue){case Ih:i.depthFunc(i.NEVER);break;case Nh:i.depthFunc(i.ALWAYS);break;case Dh:i.depthFunc(i.LESS);break;case ro:i.depthFunc(i.LEQUAL);break;case Uh:i.depthFunc(i.EQUAL);break;case Oh:i.depthFunc(i.GEQUAL);break;case Fh:i.depthFunc(i.GREATER);break;case kh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=ue}},setLocked:function(ue){P=ue},setClear:function(ue){le!==ue&&(le=ue,ee&&(ue=1-ue),i.clearDepth(ue))},reset:function(){P=!1,Y=null,_e=null,le=null,ee=!1}}}function s(){let P=!1,ee=null,Y=null,_e=null,le=null,ue=null,ke=null,et=null,ae=null;return{setTest:function(Be){P||(Be?Te(i.STENCIL_TEST):Ge(i.STENCIL_TEST))},setMask:function(Be){ee!==Be&&!P&&(i.stencilMask(Be),ee=Be)},setFunc:function(Be,je,we){(Y!==Be||_e!==je||le!==we)&&(i.stencilFunc(Be,je,we),Y=Be,_e=je,le=we)},setOp:function(Be,je,we){(ue!==Be||ke!==je||et!==we)&&(i.stencilOp(Be,je,we),ue=Be,ke=je,et=we)},setLocked:function(Be){P=Be},setClear:function(Be){ae!==Be&&(i.clearStencil(Be),ae=Be)},reset:function(){P=!1,ee=null,Y=null,_e=null,le=null,ue=null,ke=null,et=null,ae=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let h={},u={},f={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,S=null,M=null,w=null,E=null,x=null,b=new Q(0,0,0),L=0,R=!1,D=null,U=null,z=null,C=null,k=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,ne=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=ne>=1):X.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=ne>=2);let K=null,se={};const Ce=i.getParameter(i.SCISSOR_BOX),Ue=i.getParameter(i.VIEWPORT),Z=new It().fromArray(Ce),Se=new It().fromArray(Ue);function Le(P,ee,Y,_e){const le=new Uint8Array(4),ue=i.createTexture();i.bindTexture(P,ue),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<Y;ke++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(ee+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return ue}const ze={};ze[i.TEXTURE_2D]=Le(i.TEXTURE_2D,i.TEXTURE_2D,1),ze[i.TEXTURE_CUBE_MAP]=Le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[i.TEXTURE_2D_ARRAY]=Le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ze[i.TEXTURE_3D]=Le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Te(i.DEPTH_TEST),a.setFunc(ro),Re(!1),be(jf),Te(i.CULL_FACE),me(cr);function Te(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Ge(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function kt(P,ee){return f[P]!==ee?(i.bindFramebuffer(P,ee),f[P]=ee,P===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ee),P===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ee),!0):!1}function Ve(P,ee){let Y=p,_e=!1;if(P){Y=d.get(ee),Y===void 0&&(Y=[],d.set(ee,Y));const le=P.textures;if(Y.length!==le.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,ke=le.length;ue<ke;ue++)Y[ue]=i.COLOR_ATTACHMENT0+ue;Y.length=le.length,_e=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,_e=!0);_e&&i.drawBuffers(Y)}function nt(P){return _!==P?(i.useProgram(P),_=P,!0):!1}const ht={[Or]:i.FUNC_ADD,[Rg]:i.FUNC_SUBTRACT,[Cg]:i.FUNC_REVERSE_SUBTRACT};ht[Lg]=i.MIN,ht[Pg]=i.MAX;const ie={[Ig]:i.ZERO,[Ng]:i.ONE,[Dg]:i.SRC_COLOR,[M0]:i.SRC_ALPHA,[zg]:i.SRC_ALPHA_SATURATE,[kg]:i.DST_COLOR,[Og]:i.DST_ALPHA,[Ug]:i.ONE_MINUS_SRC_COLOR,[y0]:i.ONE_MINUS_SRC_ALPHA,[Bg]:i.ONE_MINUS_DST_COLOR,[Fg]:i.ONE_MINUS_DST_ALPHA,[Gg]:i.CONSTANT_COLOR,[Hg]:i.ONE_MINUS_CONSTANT_COLOR,[Vg]:i.CONSTANT_ALPHA,[Wg]:i.ONE_MINUS_CONSTANT_ALPHA};function me(P,ee,Y,_e,le,ue,ke,et,ae,Be){if(P===cr){m===!0&&(Ge(i.BLEND),m=!1);return}if(m===!1&&(Te(i.BLEND),m=!0),P!==Ag){if(P!==g||Be!==R){if((v!==Or||w!==Or)&&(i.blendEquation(i.FUNC_ADD),v=Or,w=Or),Be)switch(P){case Ga:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case so:i.blendFunc(i.ONE,i.ONE);break;case ed:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case td:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",P);break}else switch(P){case Ga:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case so:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ed:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case td:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",P);break}S=null,M=null,E=null,x=null,b.set(0,0,0),L=0,g=P,R=Be}return}le=le||ee,ue=ue||Y,ke=ke||_e,(ee!==v||le!==w)&&(i.blendEquationSeparate(ht[ee],ht[le]),v=ee,w=le),(Y!==S||_e!==M||ue!==E||ke!==x)&&(i.blendFuncSeparate(ie[Y],ie[_e],ie[ue],ie[ke]),S=Y,M=_e,E=ue,x=ke),(et.equals(b)===!1||ae!==L)&&(i.blendColor(et.r,et.g,et.b,ae),b.copy(et),L=ae),g=P,R=!1}function ce(P,ee){P.side===Kn?Ge(i.CULL_FACE):Te(i.CULL_FACE);let Y=P.side===Un;ee&&(Y=!Y),Re(Y),P.blending===Ga&&P.transparent===!1?me(cr):me(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const _e=P.stencilWrite;o.setTest(_e),_e&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Oe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Te(i.SAMPLE_ALPHA_TO_COVERAGE):Ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(P){D!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),D=P)}function be(P){P!==Tg?(Te(i.CULL_FACE),P!==U&&(P===jf?i.cullFace(i.BACK):P===wg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ge(i.CULL_FACE),U=P}function Ke(P){P!==z&&(B&&i.lineWidth(P),z=P)}function Oe(P,ee,Y){P?(Te(i.POLYGON_OFFSET_FILL),(C!==ee||k!==Y)&&(C=ee,k=Y,a.getReversed()&&(ee=-ee,Y=-Y),i.polygonOffset(ee,Y))):Ge(i.POLYGON_OFFSET_FILL)}function ut(P){P?Te(i.SCISSOR_TEST):Ge(i.SCISSOR_TEST)}function gt(P){P===void 0&&(P=i.TEXTURE0+G-1),K!==P&&(i.activeTexture(P),K=P)}function bt(P,ee,Y){Y===void 0&&(K===null?Y=i.TEXTURE0+G-1:Y=K);let _e=se[Y];_e===void 0&&(_e={type:void 0,texture:void 0},se[Y]=_e),(_e.type!==P||_e.texture!==ee)&&(K!==Y&&(i.activeTexture(Y),K=Y),i.bindTexture(P,ee||ze[P]),_e.type=P,_e.texture=ee)}function F(){const P=se[K];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Qt(){try{i.compressedTexImage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function ot(){try{i.compressedTexImage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function Nt(){try{i.texSubImage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function ve(){try{i.texSubImage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function Yt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function Xe(){try{i.texStorage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function A(){try{i.texStorage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function y(){try{i.texImage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function V(){try{i.texImage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function re(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function te(P,ee){u[P]!==ee&&(i.pixelStorei(P,ee),u[P]=ee)}function he(P){Z.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function Me(P){Se.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Se.copy(P))}function J(P,ee){let Y=c.get(ee);Y===void 0&&(Y=new WeakMap,c.set(ee,Y));let _e=Y.get(P);_e===void 0&&(_e=i.getUniformBlockIndex(ee,P.name),i.uniformBlockBinding(ee,_e,_e),Y.set(P,_e))}function j(P,ee,Y){const le=c.get(ee).get(P);l[le]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,le,Y),l[le]=Y)}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,se={},f={},l={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,S=null,M=null,w=null,E=null,x=null,b=new Q(0,0,0),L=0,R=!1,D=null,U=null,z=null,C=null,k=null,Z.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Te,disable:Ge,bindFramebuffer:kt,drawBuffers:Ve,useProgram:nt,setBlending:me,setMaterial:ce,setFlipSided:Re,setCullFace:be,setLineWidth:Ke,setPolygonOffset:Oe,setScissorTest:ut,activeTexture:gt,bindTexture:bt,unbindTexture:F,compressedTexImage2D:Qt,compressedTexImage3D:ot,texImage2D:y,texImage3D:V,pixelStorei:te,getParameter:re,updateUBOMapping:J,uniformBlockBinding:j,texStorage2D:Xe,texStorage3D:A,texSubImage2D:Nt,texSubImage3D:ve,compressedTexSubImage2D:Yt,compressedTexSubImage3D:He,scissor:he,viewport:Me,reset:ge}}function ab(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,h=new WeakMap,u=new Set;let f;const d=new WeakMap,p=new Set,_=new FinalizationRegistry(A=>p.delete(A));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return m?new OffscreenCanvas(A,y):fo("canvas")}function v(A,y,V){let re=1;const te=Xe(A);if((te.width>V||te.height>V)&&(re=V/Math.max(te.width,te.height)),re<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const he=Math.floor(re*te.width),Me=Math.floor(re*te.height);f===void 0&&(f=g(he,Me));const J=y?g(he,Me):f;return J.width=he,J.height=Me,J.getContext("2d").drawImage(A,0,0,he,Me),Fe("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+he+"x"+Me+")."),J}else return"data"in A&&Fe("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),A;return A}function S(A){return A.generateMipmaps}function M(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(A,y,V,re,te,he=!1){if(A!==null){if(i[A]!==void 0)return i[A];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Me;re&&(Me=e.get("EXT_texture_norm16"),Me||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=y;if(y===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8),V===i.UNSIGNED_SHORT&&Me&&(J=Me.R16_EXT),V===i.SHORT&&Me&&(J=Me.R16_SNORM_EXT)),y===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),y===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8),V===i.UNSIGNED_SHORT&&Me&&(J=Me.RG16_EXT),V===i.SHORT&&Me&&(J=Me.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),y===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),y===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),y===i.RGB&&(V===i.UNSIGNED_SHORT&&Me&&(J=Me.RGB16_EXT),V===i.SHORT&&Me&&(J=Me.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),y===i.RGBA){const j=he?Hl:mt.getTransfer(te);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=j===Lt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&Me&&(J=Me.RGBA16_EXT),V===i.SHORT&&Me&&(J=Me.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(A,y){let V;return A?y===null||y===qi||y===Kr?V=i.DEPTH24_STENCIL8:y===hi?V=i.DEPTH32F_STENCIL8:y===oo&&(V=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===qi||y===Kr?V=i.DEPTH_COMPONENT24:y===hi?V=i.DEPTH_COMPONENT32F:y===oo&&(V=i.DEPTH_COMPONENT16),V}function b(A,y){return S(A)===!0||A.isFramebufferTexture&&A.minFilter!==rn&&A.minFilter!==Mn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function L(A){const y=new WeakRef(A);n.get(A).__ref=y,p.add(y),_.register(A,y,y)}function R(A){const y=n.get(A).__ref;y!==void 0&&(p.delete(y),_.unregister(y))}function D(A){z(A.target)}function U(A){C(A.target)}function z(A){A.removeEventListener("dispose",D),R(A),G(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function C(A){A.removeEventListener("dispose",U),R(A),ne(A)}function k(){for(const A of p){const y=A.deref();y!==void 0&&(y.isRenderTarget===!0?C(y):z(y))}p.clear(),u.clear()}function G(A){const y=n.get(A);if(y.__webglInit===void 0)return;const V=A.source,re=d.get(V);if(re){const te=re[y.__cacheKey];te.usedTimes--,te.usedTimes===0&&B(A),Object.keys(re).length===0&&d.delete(V)}n.remove(A)}function B(A){const y=n.get(A);i.deleteTexture(y.__webglTexture);const V=A.source,re=d.get(V);delete re[y.__cacheKey],a.memory.textures--}function ne(A){const y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();const V=A.depthTexture;if(V&&V.renderTarget===A&&z(V),A.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(y.__webglFramebuffer[te]))for(let he=0;he<y.__webglFramebuffer[te].length;he++)i.deleteFramebuffer(y.__webglFramebuffer[te][he]);else i.deleteFramebuffer(y.__webglFramebuffer[te]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[te])}else{if(Array.isArray(y.__webglFramebuffer))for(let te=0;te<y.__webglFramebuffer.length;te++)i.deleteFramebuffer(y.__webglFramebuffer[te]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let te=0;te<y.__webglColorRenderbuffer.length;te++)y.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[te]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const re=A.textures;for(let te=0,he=re.length;te<he;te++){const Me=n.get(re[te]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),a.memory.textures--),n.remove(re[te])}n.remove(A)}let X=0;function K(){X=0}function se(){return X}function Ce(A){X=A}function Ue(){const A=X;return A>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,A}function Z(A){const y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function Se(A,y){const V=n.get(A);if(A.isVideoTexture&&Yt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){const re=A.image;if(re===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(V,A,y);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+y)}function Le(A,y){const V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){ce(V,A,y);return}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+y)}function ze(A,y){const V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){ce(V,A,y);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+y)}function Te(A,y){const V=n.get(A);if(A.version>0&&V.__version!==A.version){Re(V,A,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+y)}const Ge={[Yr]:i.REPEAT,[Hi]:i.CLAMP_TO_EDGE,[Fl]:i.MIRRORED_REPEAT},kt={[rn]:i.NEAREST,[L0]:i.NEAREST_MIPMAP_NEAREST,[Da]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[yl]:i.LINEAR_MIPMAP_NEAREST,[Vi]:i.LINEAR_MIPMAP_LINEAR},Ve={[n_]:i.NEVER,[z0]:i.ALWAYS,[i_]:i.LESS,[k0]:i.LEQUAL,[s_]:i.EQUAL,[B0]:i.GEQUAL,[r_]:i.GREATER,[a_]:i.NOTEQUAL};function nt(A,y){if(y.type===hi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Mn||y.magFilter===yl||y.magFilter===Da||y.magFilter===Vi||y.minFilter===Mn||y.minFilter===yl||y.minFilter===Da||y.minFilter===Vi)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Ge[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ge[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ge[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,kt[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,kt[y.minFilter]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ve[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===rn||y.minFilter!==Da&&y.minFilter!==Vi||y.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ht(A,y){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",D),L(y));const re=y.source;let te=d.get(re);te===void 0&&(te={},d.set(re,te));const he=Z(y);if(he!==A.__cacheKey){te[he]===void 0&&(te[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),te[he].usedTimes++;const Me=te[A.__cacheKey];Me!==void 0&&(te[A.__cacheKey].usedTimes--,Me.usedTimes===0&&B(y)),A.__cacheKey=he,A.__webglTexture=te[he].texture}return V}function ie(A,y,V){return Math.floor(Math.floor(A/V)/y)}function me(A,y,V,re){const he=A.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,V,re,y.data);else{he.sort((P,ee)=>P.start-ee.start);let Me=0;for(let P=1;P<he.length;P++){const ee=he[Me],Y=he[P],_e=ee.start+ee.count,le=ie(Y.start,y.width,4),ue=ie(ee.start,y.width,4);Y.start<=_e+1&&le===ue&&ie(Y.start+Y.count-1,y.width,4)===le?ee.count=Math.max(ee.count,Y.start+Y.count-ee.start):(++Me,he[Me]=Y)}he.length=Me+1;const J=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let P=0,ee=he.length;P<ee;P++){const Y=he[P],_e=Math.floor(Y.start/4),le=Math.ceil(Y.count/4),ue=_e%y.width,ke=Math.floor(_e/y.width),et=le,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(i.TEXTURE_2D,0,ue,ke,et,ae,V,re,y.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function ce(A,y,V){let re=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(re=i.TEXTURE_3D);const te=ht(A,y),he=y.source;t.bindTexture(re,A.__webglTexture,i.TEXTURE0+V);const Me=n.get(he);if(he.version!==Me.__version||te===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const ae=mt.getPrimaries(mt.workingColorSpace),Be=y.colorSpace===Is?null:mt.getPrimaries(y.colorSpace),je=y.colorSpace===Is||ae===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let j=v(y.image,!1,s.maxTextureSize);j=He(y,j);const ge=r.convert(y.format,y.colorSpace),P=r.convert(y.type);let ee=E(y.internalFormat,ge,P,y.normalized,y.colorSpace,y.isVideoTexture);nt(re,y);let Y;const _e=y.mipmaps,le=y.isVideoTexture!==!0,ue=Me.__version===void 0||te===!0,ke=he.dataReady,et=b(y,j);if(y.isDepthTexture)ee=x(y.format===Ds,y.type),ue&&(le?t.texStorage2D(i.TEXTURE_2D,1,ee,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,ee,j.width,j.height,0,ge,P,null));else if(y.isDataTexture)if(_e.length>0){le&&ue&&t.texStorage2D(i.TEXTURE_2D,et,ee,_e[0].width,_e[0].height);for(let ae=0,Be=_e.length;ae<Be;ae++)Y=_e[ae],le?ke&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Y.width,Y.height,ge,P,Y.data):t.texImage2D(i.TEXTURE_2D,ae,ee,Y.width,Y.height,0,ge,P,Y.data);y.generateMipmaps=!1}else le?(ue&&t.texStorage2D(i.TEXTURE_2D,et,ee,j.width,j.height),ke&&me(y,j,ge,P)):t.texImage2D(i.TEXTURE_2D,0,ee,j.width,j.height,0,ge,P,j.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){le&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,ee,_e[0].width,_e[0].height,j.depth);for(let ae=0,Be=_e.length;ae<Be;ae++)if(Y=_e[ae],y.format!==Si)if(ge!==null)if(le){if(ke)if(y.layerUpdates.size>0){const je=Qd(Y.width,Y.height,y.format,y.type);for(const we of y.layerUpdates){const Rt=Y.data.subarray(we*je/Y.data.BYTES_PER_ELEMENT,(we+1)*je/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,we,Y.width,Y.height,1,ge,Rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Y.width,Y.height,j.depth,ge,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,ee,Y.width,Y.height,j.depth,0,Y.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Y.width,Y.height,j.depth,ge,P,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,ee,Y.width,Y.height,j.depth,0,ge,P,Y.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{le&&ue&&t.texStorage2D(i.TEXTURE_2D,et,ee,_e[0].width,_e[0].height);for(let ae=0,Be=_e.length;ae<Be;ae++)Y=_e[ae],y.format!==Si?ge!==null?le?ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,Y.width,Y.height,ge,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,ee,Y.width,Y.height,0,Y.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?ke&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Y.width,Y.height,ge,P,Y.data):t.texImage2D(i.TEXTURE_2D,ae,ee,Y.width,Y.height,0,ge,P,Y.data)}else if(y.isDataArrayTexture)if(le){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,ee,j.width,j.height,j.depth),ke)if(y.layerUpdates.size>0){const ae=Qd(j.width,j.height,y.format,y.type);for(const Be of y.layerUpdates){const je=j.data.subarray(Be*ae/j.data.BYTES_PER_ELEMENT,(Be+1)*ae/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Be,j.width,j.height,1,ge,P,je)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ge,P,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,j.width,j.height,j.depth,0,ge,P,j.data);else if(y.isData3DTexture)le?(ue&&t.texStorage3D(i.TEXTURE_3D,et,ee,j.width,j.height,j.depth),ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ge,P,j.data)):t.texImage3D(i.TEXTURE_3D,0,ee,j.width,j.height,j.depth,0,ge,P,j.data);else if(y.isFramebufferTexture){if(ue)if(le)t.texStorage2D(i.TEXTURE_2D,et,ee,j.width,j.height);else{let ae=j.width,Be=j.height;for(let je=0;je<et;je++)t.texImage2D(i.TEXTURE_2D,je,ee,ae,Be,0,ge,P,null),ae>>=1,Be>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){const ae=i.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),j.parentNode!==ae){ae.appendChild(j),u.add(y),ae.onpaint=Be=>{const je=Be.changedElements;for(const we of u)je.includes(we.image)&&(we.needsUpdate=!0)},ae.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{const je=i.RGBA,we=i.RGBA,Rt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,je,we,Rt,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_e.length>0){if(le&&ue){const ae=Xe(_e[0]);t.texStorage2D(i.TEXTURE_2D,et,ee,ae.width,ae.height)}for(let ae=0,Be=_e.length;ae<Be;ae++)Y=_e[ae],le?ke&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,ge,P,Y):t.texImage2D(i.TEXTURE_2D,ae,ee,ge,P,Y);y.generateMipmaps=!1}else if(le){if(ue){const ae=Xe(j);t.texStorage2D(i.TEXTURE_2D,et,ee,ae.width,ae.height)}ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,P,j)}else t.texImage2D(i.TEXTURE_2D,0,ee,ge,P,j);S(y)&&y.mipmapsAutoUpdate===!0&&M(re),Me.__version=he.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Re(A,y,V){if(y.image.length!==6)return;const re=ht(A,y),te=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+V);const he=n.get(te);if(te.version!==he.__version||re===!0){t.activeTexture(i.TEXTURE0+V);const Me=mt.getPrimaries(mt.workingColorSpace),J=y.colorSpace===Is?null:mt.getPrimaries(y.colorSpace),j=y.colorSpace===Is||Me===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const ge=y.isCompressedTexture||y.image[0].isCompressedTexture,P=y.image[0]&&y.image[0].isDataTexture,ee=[];for(let we=0;we<6;we++)!ge&&!P?ee[we]=v(y.image[we],!0,s.maxCubemapSize):ee[we]=P?y.image[we].image:y.image[we],ee[we]=He(y,ee[we]);const Y=ee[0],_e=r.convert(y.format,y.colorSpace),le=r.convert(y.type);let ue=E(y.internalFormat,_e,le,y.normalized,y.colorSpace);const ke=y.isVideoTexture!==!0,et=he.__version===void 0||re===!0,ae=te.dataReady;let Be=b(y,Y);nt(i.TEXTURE_CUBE_MAP,y);let je;if(y.isDepthTexture){if(ue=x(y.format===Ds,y.type),et)if(ke)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ue,Y.width,Y.height);else for(let we=0;we<6;we++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ue,Y.width,Y.height,0,_e,le,null)}else if(ge){ke&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,ue,Y.width,Y.height);for(let we=0;we<6;we++){je=ee[we].mipmaps;for(let Rt=0;Rt<je.length;Rt++){const cn=je[Rt];y.format!==Si?_e!==null?ke?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Rt,0,0,cn.width,cn.height,_e,cn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Rt,ue,cn.width,cn.height,0,cn.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Rt,0,0,cn.width,cn.height,_e,le,cn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Rt,ue,cn.width,cn.height,0,_e,le,cn.data)}}}else{if(je=y.mipmaps,ke&&et){je.length>0&&Be++;const we=Xe(ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,ue,we.width,we.height)}for(let we=0;we<6;we++)if(P){ke?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ee[we].width,ee[we].height,_e,le,ee[we].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ue,ee[we].width,ee[we].height,0,_e,le,ee[we].data);for(let Rt=0;Rt<je.length;Rt++){const ys=je[Rt].image[we].image;ke?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Rt+1,0,0,ys.width,ys.height,_e,le,ys.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Rt+1,ue,ys.width,ys.height,0,_e,le,ys.data)}}else{ke?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,_e,le,ee[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ue,_e,le,ee[we]);for(let Rt=0;Rt<je.length;Rt++){const cn=je[Rt];ke?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Rt+1,0,0,_e,le,cn.image[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,Rt+1,ue,_e,le,cn.image[we])}}}S(y)&&y.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),he.__version=te.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function be(A,y,V,re,te,he){const Me=r.convert(V.format,V.colorSpace),J=r.convert(V.type),j=E(V.internalFormat,Me,J,V.normalized,V.colorSpace),ge=n.get(y),P=n.get(V);if(P.__renderTarget=y,!ge.__hasExternalTextures){const ee=Math.max(1,y.width>>he),Y=Math.max(1,y.height>>he);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,he,j,ee,Y,y.depth,0,Me,J,null):t.texImage2D(te,he,j,ee,Y,0,Me,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ve(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,te,P.__webglTexture,0,Nt(y)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,te,P.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(A,y,V){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){const re=y.depthTexture,te=re&&re.isDepthTexture?re.type:null,he=x(y.stencilBuffer,te),Me=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt(y),he,y.width,y.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt(y),he,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,he,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,A)}else{const re=y.textures;for(let te=0;te<re.length;te++){const he=re[te],Me=r.convert(he.format,he.colorSpace),J=r.convert(he.type),j=E(he.internalFormat,Me,J,he.normalized,he.colorSpace);ve(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt(y),j,y.width,y.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt(y),j,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,j,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(A,y,V){const re=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=n.get(y.depthTexture);te.__renderTarget=y;const he=re?y.depthTexture.image[0]:y.depthTexture.image;(!te.__webglTexture||he.width!==y.width||he.height!==y.height)&&(he.width=y.width,he.height=y.height,y.depthTexture.needsUpdate=!0),re?Te(y.depthTexture,0):Se(y.depthTexture,0);const Me=te.__webglTexture,J=Nt(y),j=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,ge=y.depthTexture.format===Ds?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===ks)ve(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,j,Me,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ge,j,Me,0);else if(y.depthTexture.format===Ds)ve(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,j,Me,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ge,j,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ut(A){const y=n.get(A),V=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){const re=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),re){const te=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,re.removeEventListener("dispose",te)};re.addEventListener("dispose",te),y.__depthDisposeCallback=te}y.__boundDepthTexture=re}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(V)for(let re=0;re<6;re++)Oe(y.__webglFramebuffer[re],A,re);else A.texture.mipmaps.length>0?Oe(y.__webglFramebuffer[0],A,0):Oe(y.__webglFramebuffer,A,0);else if(V){y.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[re]),y.__webglDepthbuffer[re]===void 0)y.__webglDepthbuffer[re]=i.createRenderbuffer(),Ke(y.__webglDepthbuffer[re],A,!1);else{const te=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=y.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,he)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ke(y.__webglDepthbuffer,A,!1);else{const te=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(A,y,V){const re=n.get(A);y!==void 0&&be(re.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&ut(A)}function bt(A){const y=A.texture,V=n.get(A),re=n.get(y);A.addEventListener("dispose",U),L(A);const te=A.textures,he=A.isWebGLCubeRenderTarget===!0,Me=te.length>1;if(Me||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=y.version,a.memory.textures++),he){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(y.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let j=0;j<y.mipmaps.length;j++)V.__webglFramebuffer[J][j]=i.createFramebuffer()}else V.__webglFramebuffer[J]=i.createFramebuffer()}else{if(y.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<y.mipmaps.length;J++)V.__webglFramebuffer[J]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Me)for(let J=0,j=te.length;J<j;J++){const ge=n.get(te[J]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ve(A)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<te.length;J++){const j=te[J];V.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[J]);const ge=r.convert(j.format,j.colorSpace),P=r.convert(j.type),ee=E(j.internalFormat,ge,P,j.normalized,j.colorSpace,A.isXRRenderTarget===!0),Y=Nt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,ee,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,V.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ke(V.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),nt(i.TEXTURE_CUBE_MAP,y);for(let J=0;J<6;J++)if(y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)be(V.__webglFramebuffer[J][j],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else be(V.__webglFramebuffer[J],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);S(y)?M(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let J=0,j=te.length;J<j;J++){const ge=te[J],P=n.get(ge);let ee=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ee=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,P.__webglTexture),nt(ee,ge),be(V.__webglFramebuffer,A,ge,i.COLOR_ATTACHMENT0+J,ee,0),S(ge)&&M(ee)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,re.__webglTexture),nt(J,y),y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)be(V.__webglFramebuffer[j],A,y,i.COLOR_ATTACHMENT0,J,j);else be(V.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,J,0);S(y)?M(J):y.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&ut(A)}function F(A){const y=A.textures;for(let V=0,re=y.length;V<re;V++){const te=y[V];if(S(te)&&te.mipmapsAutoUpdate===!0){const he=w(A),Me=n.get(te).__webglTexture;t.bindTexture(he,Me),M(he),t.unbindTexture()}}}const Qt=[];function ot(A){if(A.samples>0){if(ve(A)===!1){const y=A.textures,V=A.width,re=A.height;let te=i.COLOR_BUFFER_BIT;const he=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(A),J=y.length>1;if(J)for(let ge=0;ge<y.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ge=0;ge<y.length;ge++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ge]);const P=n.get(y[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,V,re,0,0,V,re,te,i.NEAREST),l===!0&&(Qt.length=0,Qt.push(i.COLOR_ATTACHMENT0+ge),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Qt.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ge=0;ge<y.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ge]);const P=n.get(y[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Nt(A){return Math.min(s.maxSamples,A.samples)}function ve(A){const y=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Yt(A){const y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function He(A,y){const V=A.colorSpace,re=A.format,te=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==ti&&V!==Is&&(mt.getTransfer(V)===Lt?(re!==Si||te!==Jn)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",V)),y}function Xe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ue,this.resetTextureUnits=K,this.getTextureUnits=se,this.setTextureUnits=Ce,this.setTexture2D=Se,this.setTexture2DArray=Le,this.setTexture3D=ze,this.setTextureCube=Te,this.rebindTextures=gt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=be,this.useMultisampledRTT=ve,this.dispose=k}function ob(i,e){function t(n,s=Is){let r;const a=mt.getTransfer(s);if(n===Jn)return i.UNSIGNED_BYTE;if(n===Xu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$u)return i.UNSIGNED_SHORT_5_5_5_1;if(n===N0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===D0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===P0)return i.BYTE;if(n===I0)return i.SHORT;if(n===oo)return i.UNSIGNED_SHORT;if(n===Wu)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===Zi)return i.HALF_FLOAT;if(n===U0)return i.ALPHA;if(n===O0)return i.RGB;if(n===Si)return i.RGBA;if(n===ks)return i.DEPTH_COMPONENT;if(n===Ds)return i.DEPTH_STENCIL;if(n===qu)return i.RED;if(n===Zu)return i.RED_INTEGER;if(n===fr)return i.RG;if(n===Yu)return i.RG_INTEGER;if(n===Ku)return i.RGBA_INTEGER;if(n===Sl||n===bl||n===Tl||n===wl)if(a===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bh||n===zh||n===Gh||n===Hh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vh||n===Wh||n===Xh||n===$h||n===qh||n===kl||n===Zh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vh||n===Wh)return a===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$h)return r.COMPRESSED_R11_EAC;if(n===qh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===kl)return r.COMPRESSED_RG11_EAC;if(n===Zh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yh||n===Kh||n===Jh||n===Qh||n===jh||n===eu||n===tu||n===nu||n===iu||n===su||n===ru||n===au||n===ou||n===lu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jh)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===iu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===su)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ru)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===au)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ou)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cu||n===hu||n===uu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===cu)return a===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fu||n===du||n===Bl||n===pu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===du)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const lb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cb=`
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

}`;class hb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new tm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ai({vertexShader:lb,fragmentShader:cb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ub extends Gs{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null;const _=typeof XRWebGLBinding<"u",m=new hb,g={},v=t.getContextAttributes();let S=null,M=null;const w=[],E=[],x=new oe;let b=null,L=null;const R=new Yn;R.viewport=new It;const D=new Yn;D.viewport=new It;const U=[R,D],z=new hv;let C=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Se=w[Z];return Se===void 0&&(Se=new Xc,w[Z]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(Z){let Se=w[Z];return Se===void 0&&(Se=new Xc,w[Z]=Se),Se.getGripSpace()},this.getHand=function(Z){let Se=w[Z];return Se===void 0&&(Se=new Xc,w[Z]=Se),Se.getHandSpace()};function G(Z){const Se=E.indexOf(Z.inputSource);if(Se===-1)return;const Le=w[Se];Le!==void 0&&(Le.update(Z.inputSource,Z.frame,c||a),Le.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",ne);for(let Z=0;Z<w.length;Z++){const Se=E[Z];Se!==null&&(E[Z]=null,w[Z].disconnect(Se))}C=null,k=null,m.reset();for(const Z in g)delete g[Z];if(e.setRenderTarget(S),d=null,f=null,u=null,s=null,M=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),L!==null){const Z=L.camera;Z.fov=L.fov,Z.zoom=L.zoom,Z.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",B),s.addEventListener("inputsourceschange",ne),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,ze=null,Te=null;v.depth&&(Te=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=v.stencil?Ds:ks,ze=v.stencil?Kr:qi);const Ge={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ge),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new wi(f.textureWidth,f.textureHeight,{format:Si,type:Jn,depthTexture:new ea(f.textureWidth,f.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Le={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Le),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new wi(d.framebufferWidth,d.framebufferHeight,{format:Si,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ue.setContext(s),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(Z){for(let Se=0;Se<Z.removed.length;Se++){const Le=Z.removed[Se],ze=E.indexOf(Le);ze>=0&&(E[ze]=null,w[ze].disconnect(Le))}for(let Se=0;Se<Z.added.length;Se++){const Le=Z.added[Se];let ze=E.indexOf(Le);if(ze===-1){for(let Ge=0;Ge<w.length;Ge++)if(Ge>=E.length){E.push(Le),ze=Ge;break}else if(E[Ge]===null){E[Ge]=Le,ze=Ge;break}if(ze===-1)break}const Te=w[ze];Te&&Te.connect(Le)}}function X(Z,Se){Se===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Se.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let Se=Z.near,Le=Z.far;m.texture!==null&&(m.depthNear>0&&(Se=m.depthNear),m.depthFar>0&&(Le=m.depthFar)),z.near=D.near=R.near=Se,z.far=D.far=R.far=Le,(C!==z.near||k!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),C=z.near,k=z.far),z.layers.mask=Z.layers.mask|6,R.layers.mask=z.layers.mask&-5,D.layers.mask=z.layers.mask&-3;const ze=Z.parent,Te=z.cameras;X(z,ze);for(let Ge=0;Ge<Te.length;Ge++)X(Te[Ge],ze);z.projectionMatrix.copy(R.projectionMatrix),z.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&Z.isPerspectiveCamera&&(L={camera:Z,fov:Z.fov,zoom:Z.zoom}),K(Z,z,ze)};function K(Z,Se,Le){Le===null?Z.matrix.copy(Se.matrixWorld):(Z.matrix.copy(Le.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Se.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Se.projectionMatrix),Z.projectionMatrixInverse.copy(Se.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Jr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(Z){return g[Z]};let se=null;function Ce(Z,Se){if(h=Se.getViewerPose(c||a),p=Se,h!==null){const Le=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let ze=!1;Le.length!==z.cameras.length&&(z.cameras.length=0,ze=!0);for(let Ve=0;Ve<Le.length;Ve++){const nt=Le[Ve];let ht=null;if(d!==null)ht=d.getViewport(nt);else{const me=u.getViewSubImage(f,nt);ht=me.viewport,Ve===0&&(e.setRenderTargetTextures(M,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(M))}let ie=U[Ve];ie===void 0&&(ie=new Yn,ie.layers.enable(Ve),ie.viewport=new It,U[Ve]=ie),ie.matrix.fromArray(nt.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(nt.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(ht.x,ht.y,ht.width,ht.height),Ve===0&&(z.matrix.copy(ie.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ze===!0&&z.cameras.push(ie)}const Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const Ve=u.getDepthInformation(Le[0]);Ve&&Ve.isValid&&Ve.texture&&m.init(Ve,s.renderState)}if(Te&&Te.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let Ve=0;Ve<Le.length;Ve++){const nt=Le[Ve].camera;if(nt){let ht=g[nt];ht||(ht=new tm,g[nt]=ht);const ie=u.getCameraImage(nt);ht.sourceTexture=ie}}}}for(let Le=0;Le<w.length;Le++){const ze=E[Le],Te=w[Le];ze!==null&&Te!==void 0&&Te.update(ze,Se,c||a)}se&&se(Z,Se),Se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Se}),p=null}const Ue=new xm;Ue.setAnimationLoop(Ce),this.setAnimationLoop=function(Z){se=Z},this.dispose=function(){}}}const fb=new We,Rm=new Ze;Rm.set(-1,0,0,0,1,0,0,0,1);function db(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,hm(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Un&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Un&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const v=e.get(g),S=v.envMap,M=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(fb.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Rm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=S*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Un&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){const v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function pb(i,e,t,n){let s={},r={};function a(v,S){const M=S.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,S){let M=s[v.id];M===void 0&&(p(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));const w=S.program;n.updateUBOMapping(v,w);const E=e.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){const S=i.createBuffer(),M=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){const S=s[v.id],M=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,x=M.length;E<x;E++){const b=M[E];if(Array.isArray(b))for(let L=0,R=b.length;L<R;L++)h(b[L],E,L,w);else h(b,E,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,M,w){if(f(v,S,M,w)===!0){const E=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let L=0;L<x.length;L++){const R=x[L],D=_(R,!0);u(R,v.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,v.__data)}}function u(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function f(v,S,M,w){const E=v.value,x=S+"_"+M;if(Array.isArray(E)){w[x]===void 0&&(w[x]=[]);const b=w[x];let L=!1;for(let R=0;R<E.length;R++)d(E[R],b,R)===!0&&(L=!0);return L}return d(E,w,x)}function d(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{const w=S[M];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){const S=v.uniforms;let M=0;const w=16;for(let x=0,b=S.length;x<b;x++){const L=Array.isArray(S[x])?S[x]:[S[x]];for(let R=0,D=L.length;R<D;R++){const U=L[R],z=Array.isArray(U.value)?U.value:[U.value],C=Array.isArray(S[x])||Array.isArray(U.value);let k=M;for(let B=0,ne=z.length;B<ne;B++){const X=z[B],K=_(X,C),se=M%w,Ce=se%K.boundary,Ue=se+Ce;M+=Ce,Ue!==0&&w-Ue<K.storage&&(M+=w-Ue),B===0&&(k=M),M+=K.storage}const G=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new G((M-k)/Float32Array.BYTES_PER_ELEMENT),U.__offset=k}}const E=M%w;return E>0&&(M+=w-E),v.__size=M,v.__cache={},this}function _(v,S){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){const S=v.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}const mb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ni=null;function gb(){return Ni===null&&(Ni=new sf(mb,16,16,fr,Zi),Ni.name="DFG_LUT",Ni.minFilter=Mn,Ni.magFilter=Mn,Ni.wrapS=Hi,Ni.wrapT=Hi,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}class _b{constructor(e={}){const{canvas:t=c_(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Jn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const _=d,m=new Set([Ku,Yu,Zu]),g=new Set([Jn,qi,oo,Kr,Xu,$u]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const x=[],b=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let D=!1,U=null,z=null,C=null,k=null;this._outputColorSpace=Xt;let G=0,B=0,ne=null,X=-1,K=null;const se=new It,Ce=new It;let Ue=null;const Z=new Q(0);let Se=0,Le=t.width,ze=t.height,Te=1,Ge=null,kt=null;const Ve=new It(0,0,Le,ze),nt=new It(0,0,Le,ze);let ht=!1;const ie=new po,me=new af;let ce=!1,Re=!1;const be=new We,Ke=new I,Oe=new It,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function bt(){return ne===null?Te:1}let F=n;function Qt(T,O){return t.getContext(T,O)}let ot,Nt,ve,Yt,He,Xe,A,y,V,re,te,he,Me,J,j,ge,P,ee,Y,_e,le,ue,ke;try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Hu}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",we,!1),F===null){const O="webgl2";if(F=Qt(O,T),F===null)throw Qt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(T){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",we,!1),$e("WebGLRenderer: "+T.message),T}function et(){ot=new My(F),ot.init(),le=new ob(F,ot),Nt=new cy(F,ot,e,le),ve=new rb(F,ot),Nt.reversedDepthBuffer&&f&&ve.buffers.depth.setReversed(!0),z=F.createFramebuffer(),C=F.createFramebuffer(),k=F.createFramebuffer(),Yt=new by(F),He=new XS,Xe=new ab(F,ot,ve,He,Nt,le,Yt),A=new vy(R),y=new wv(F),ue=new oy(F,y),V=new yy(F,y,Yt,ue),re=new wy(F,V,y,ue,Yt),ee=new Ty(F,Nt,Xe),j=new hy(He),te=new WS(R,A,ot,Nt,ue,j),he=new db(R,He),Me=new qS,J=new jS(ot),P=new ay(R,A,ve,re,p,l),ge=new sb(R,re,Nt),ke=new pb(F,Yt,Nt,ve),Y=new ly(F,ot,Yt),_e=new Sy(F,ot,Yt),Yt.programs=te.programs,R.capabilities=Nt,R.extensions=ot,R.properties=He,R.renderLists=Me,R.shadowMap=ge,R.state=ve,R.info=Yt}_!==Jn&&(L=new Ay(_,t.width,t.height,o,s,r));const ae=new ub(R,F);this.xr=ae,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const T=ot.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ot.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(T){T!==void 0&&(Te=T,this.setSize(Le,ze,!1))},this.getSize=function(T){return T.set(Le,ze)},this.setSize=function(T,O,$=!0){if(ae.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}Le=T,ze=O,t.width=Math.floor(T*Te),t.height=Math.floor(O*Te),$===!0&&(t.style.width=T+"px",t.style.height=O+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Le*Te,ze*Te).floor()},this.setDrawingBufferSize=function(T,O,$){Le=T,ze=O,Te=$,t.width=Math.floor(T*$),t.height=Math.floor(O*$),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(_===Jn){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(se)},this.getViewport=function(T){return T.copy(Ve)},this.setViewport=function(T,O,$,H){T.isVector4?Ve.set(T.x,T.y,T.z,T.w):Ve.set(T,O,$,H),ve.viewport(se.copy(Ve).multiplyScalar(bt()).round())},this.getScissor=function(T){return T.copy(nt)},this.setScissor=function(T,O,$,H){T.isVector4?nt.set(T.x,T.y,T.z,T.w):nt.set(T,O,$,H),ve.scissor(Ce.copy(nt).multiplyScalar(bt()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(T){ve.setScissorTest(ht=T)},this.setOpaqueSort=function(T){Ge=T},this.setTransparentSort=function(T){kt=T},this.getClearColor=function(T){return T.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,$=!0){let H=0;if(T){let W=!1;if(ne!==null){const ye=ne.texture.format;W=m.has(ye)}if(W){const ye=ne.texture.type,Pe=g.has(ye),xe=P.getClearColor(),Ae=P.getClearAlpha(),De=xe.r,Ye=xe.g,_t=xe.b;Pe?(v[0]=De,v[1]=Ye,v[2]=_t,v[3]=Ae,F.clearBufferuiv(F.COLOR,0,v)):(S[0]=De,S[1]=Ye,S[2]=_t,S[3]=Ae,F.clearBufferiv(F.COLOR,0,S))}else H|=F.COLOR_BUFFER_BIT}O&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",we,!1),P.dispose(),Me.dispose(),J.dispose(),Xe.dispose(),He.dispose(),A.dispose(),re.dispose(),V.dispose(),ue.dispose(),ke.dispose(),te.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Vf),ae.removeEventListener("sessionend",Wf),Vs.stop()};function Be(T){T.preventDefault(),Vl("WebGLRenderer: Context Lost."),D=!0}function je(){Vl("WebGLRenderer: Context Restored."),D=!1;const T=Yt.autoReset,O=ge.enabled,$=ge.autoUpdate,H=ge.needsUpdate,W=ge.type;et(),Yt.autoReset=T,ge.enabled=O,ge.autoUpdate=$,ge.needsUpdate=H,ge.type=W}function we(T){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Rt(T){const O=T.target;O.removeEventListener("dispose",Rt),cn(O)}function cn(T){ys(T),He.remove(T)}function ys(T){const O=He.get(T).programs;O!==void 0&&(O.forEach(function($){te.releaseProgram($)}),T.isShaderMaterial&&te.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,$,H,W,ye){O===null&&(O=ut);const Pe=W.isMesh&&W.matrixWorld.determinantAffine()<0,xe=yg(T,O,$,H,W);ve.setMaterial(H,Pe);let Ae=$.index,De=1;if(H.wireframe===!0){if(Ae=V.getWireframeAttribute($),Ae===void 0)return;De=2}const Ye=$.drawRange,_t=$.attributes.position;let Ie=Ye.start*De,xt=(Ye.start+Ye.count)*De;ye!==null&&(Ie=Math.max(Ie,ye.start*De),xt=Math.min(xt,(ye.start+ye.count)*De)),Ae!==null?(Ie=Math.max(Ie,0),xt=Math.min(xt,Ae.count)):_t!=null&&(Ie=Math.max(Ie,0),xt=Math.min(xt,_t.count));const jt=xt-Ie;if(jt<0||jt===1/0)return;ue.setup(W,H,xe,$,Ae);let Ot,Dt=Y;if(Ae!==null&&(Ot=y.get(Ae),Dt=_e,Dt.setIndex(Ot)),W.isMesh)H.wireframe===!0?(ve.setLineWidth(H.wireframeLinewidth*bt()),Dt.setMode(F.LINES)):Dt.setMode(F.TRIANGLES);else if(W.isLine){let bn=H.linewidth;bn===void 0&&(bn=1),ve.setLineWidth(bn*bt()),W.isLineSegments?Dt.setMode(F.LINES):W.isLineLoop?Dt.setMode(F.LINE_LOOP):Dt.setMode(F.LINE_STRIP)}else W.isPoints?Dt.setMode(F.POINTS):W.isSprite&&Dt.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))Dt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const bn=W._multiDrawStarts,Ne=W._multiDrawCounts,Pn=W._multiDrawCount,wt=Ae?y.get(Ae).bytesPerElement:1,Ws=He.get(H).currentProgram.getUniforms();for(let Tn=0;Tn<Pn;Tn++)Ws.setValue(F,"_gl_DrawID",Tn),Dt.render(bn[Tn]/wt,Ne[Tn])}else if(W.isInstancedMesh)Dt.renderInstances(Ie,jt,W.count);else if($.isInstancedBufferGeometry){const bn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ne=Math.min($.instanceCount,bn);Dt.renderInstances(Ie,jt,Ne)}else Dt.render(Ie,jt)};function Hf(T,O,$,H){U!==null&&T.isNodeMaterial&&U.setObject(H,T),ce===!0&&j.setState(T,$,!1),T.transparent===!0&&T.side===Kn&&T.forceSinglePass===!1?(T.side=Un,T.needsUpdate=!0,ga(T,O,H),T.side=Fs,T.needsUpdate=!0,ga(T,O,H),T.side=Kn):ga(T,O,H)}this.compile=function(T,O,$=null){$===null&&($=T),U!==null&&U.renderStart(T,O,$),E=J.get($),E.init(O),b.push(E),$.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),T!==$&&T.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),Re=this.localClippingEnabled,ce=j.init(this.clippingPlanes,Re),ce===!0&&j.setGlobalState(this.clippingPlanes,O),U!==null&&ge.render(E.state.shadowsArray,$,O);const H=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ye=W.material;if(ye)if(Array.isArray(ye))for(let Pe=0;Pe<ye.length;Pe++){const xe=ye[Pe];Hf(xe,$,O,W),H.add(xe)}else Hf(ye,$,O,W),H.add(ye)}),E=b.pop(),U!==null&&U.renderEnd(),H},this.compileAsync=function(T,O,$=null){const H=this.compile(T,O,$);return new Promise(W=>{function ye(){if(H.forEach(function(Pe){const Ae=He.get(Pe).currentProgram;(Ae===void 0||Ae.isReady())&&H.delete(Pe)}),H.size===0){W(T);return}setTimeout(ye,10)}ot.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Dc=null;function vg(T){Dc&&Dc(T)}function Vf(){Vs.stop()}function Wf(){Vs.start()}const Vs=new xm;Vs.setAnimationLoop(vg),typeof self<"u"&&Vs.setContext(self),this.setAnimationLoop=function(T){Dc=T,ae.setAnimationLoop(T),T===null?Vs.stop():Vs.start()},ae.addEventListener("sessionstart",Vf),ae.addEventListener("sessionend",Wf),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(T,O);const $=ae.enabled===!0&&ae.isPresenting===!0,H=L!==null&&(ne===null||$)&&L.begin(R,ne);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(O),O=ae.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,O,ne),E=J.get(T,b.length),E.init(O),E.state.textureUnits=Xe.getTextureUnits(),b.push(E),be.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?me.setFromArrayCamera(O):ie.setFromProjectionMatrix(be,bi,O.reversedDepth),Re=this.localClippingEnabled,ce=j.init(this.clippingPlanes,Re),w=Me.get(T,x.length),w.init(),x.push(w),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){const Pe=R.xr.getDepthSensingMesh();Pe!==null&&Uc(Pe,O,-1/0,R.sortObjects)}Uc(T,O,0,R.sortObjects),w.finish(),U!==null&&U.updateLights(E.state.lightsArray),R.sortObjects===!0&&w.sort(Ge,kt),gt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,gt&&P.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),ce===!0&&j.beginShadows();const W=E.state.shadowsArray;if(ge.render(W,T,O),ce===!0&&j.endShadows(),(H&&L.hasRenderPass())===!1){const Pe=w.opaque,xe=w.transmissive;if(E.setupLights(),O.isArrayCamera){const Ae=O.cameras;if(xe.length>0)for(let De=0,Ye=Ae.length;De<Ye;De++){const _t=Ae[De];$f(Pe,xe,T,_t)}gt&&P.render(T);for(let De=0,Ye=Ae.length;De<Ye;De++){const _t=Ae[De];Xf(w,T,_t,_t.viewport)}}else xe.length>0&&$f(Pe,xe,T,O),gt&&P.render(T),Xf(w,T,O)}ne!==null&&B===0&&(Xe.updateMultisampleRenderTarget(ne),Xe.updateRenderTargetMipmap(ne)),H&&L.end(R),T.isScene===!0&&T.onAfterRender(R,T,O),ue.resetDefaultState(),X=-1,K=null,b.pop(),b.length>0?(E=b[b.length-1],Xe.setTextureUnits(E.state.textureUnits),ce===!0&&j.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,U!==null&&U.renderEnd()};function Uc(T,O,$,H){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){const Pe=O.isArrayCamera?me:ie;if(!T.frustumCulled||T.intersectsFrustum(Pe)){H&&Oe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(be);const xe=re.update(T),Ae=T.material;Ae.visible&&w.push(T,xe,Ae,$,Oe.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){const Pe=O.isArrayCamera?me:ie;if(!T.frustumCulled||T.intersectsFrustum(Pe)){const xe=re.update(T),Ae=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Oe.copy(T.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Oe.copy(xe.boundingSphere.center)),Oe.applyMatrix4(T.matrixWorld).applyMatrix4(be)),Array.isArray(Ae)){const De=xe.groups;for(let Ye=0,_t=De.length;Ye<_t;Ye++){const Ie=De[Ye],xt=Ae[Ie.materialIndex];xt&&xt.visible&&w.push(T,xe,xt,$,Oe.z,Ie,O)}}else Ae.visible&&w.push(T,xe,Ae,$,Oe.z,null,O)}}}const ye=T.children;for(let Pe=0,xe=ye.length;Pe<xe;Pe++)Uc(ye[Pe],O,$,H)}function Xf(T,O,$,H){const{opaque:W,transmissive:ye,transparent:Pe}=T;E.setupLightsView($),ce===!0&&j.setGlobalState(R.clippingPlanes,$),H&&ve.viewport(se.copy(H)),W.length>0&&No(W,O,$),ye.length>0&&No(ye,O,$),Pe.length>0&&No(Pe,O,$),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function $f(T,O,$,H){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){const Ie=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new wi(1,1,{generateMipmaps:!0,type:Ie?Zi:Jn,minFilter:Vi,samples:Math.max(4,Nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}const ye=E.state.transmissionRenderTarget[H.id],Pe=H.viewport||se;ye.setSize(Pe.z*R.transmissionResolutionScale,Pe.w*R.transmissionResolutionScale);const xe=R.getRenderTarget(),Ae=R.getActiveCubeFace(),De=R.getActiveMipmapLevel();R.setRenderTarget(ye),R.getClearColor(Z),Se=R.getClearAlpha(),Se<1&&R.setClearColor(16777215,.5),R.clear(),gt&&P.render($);const Ye=R.toneMapping;R.toneMapping=gs;const _t=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),ce===!0&&j.setGlobalState(R.clippingPlanes,H),No(T,$,H),Xe.updateMultisampleRenderTarget(ye),Xe.updateRenderTargetMipmap(ye),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let xt=0,jt=O.length;xt<jt;xt++){const Ot=O[xt],{object:Dt,geometry:bn,material:Ne,group:Pn}=Ot;if(Ne.side===Kn&&Dt.layers.test(H.layers)){const wt=Ne.side;Ne.side=Un,Ne.needsUpdate=!0,qf(Dt,$,H,bn,Ne,Pn),Ne.side=wt,Ne.needsUpdate=!0,Ie=!0}}Ie===!0&&(Xe.updateMultisampleRenderTarget(ye),Xe.updateRenderTargetMipmap(ye))}R.setRenderTarget(xe,Ae,De),R.setClearColor(Z,Se),_t!==void 0&&(H.viewport=_t),R.toneMapping=Ye}function No(T,O,$){const H=O.isScene===!0?O.overrideMaterial:null;for(let W=0,ye=T.length;W<ye;W++){const Pe=T[W],{object:xe,geometry:Ae,group:De}=Pe;let Ye=Pe.material;Ye.allowOverride===!0&&H!==null&&(Ye=H),xe.layers.test($.layers)&&qf(xe,O,$,Ae,Ye,De)}}function qf(T,O,$,H,W,ye){U!==null&&W.isNodeMaterial&&U.setObject(T,W),T.onBeforeRender(R,O,$,H,W,ye),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(R,O,$,H,T,ye),W.transparent===!0&&W.side===Kn&&W.forceSinglePass===!1?(W.side=Un,W.needsUpdate=!0,R.renderBufferDirect($,O,H,W,T,ye),W.side=Fs,W.needsUpdate=!0,R.renderBufferDirect($,O,H,W,T,ye),W.side=Kn):R.renderBufferDirect($,O,H,W,T,ye),T.onAfterRender(R,O,$,H,W,ye)}function Zf(T){let O=0;for(const $ of T)$.texture!==null&&O++;return O}function ga(T,O,$){O.isScene!==!0&&(O=ut);const H=He.get(T),W=E.state.lights,ye=E.state.shadowsArray,Pe=W.state.version,xe=te.getParameters(T,W.state,ye,O,$,E.state.lightProbeGridArray),Ae=te.getProgramCacheKey(xe);let De=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,H.fog=O.fog;const Ye=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=A.get(T.envMap||H.environment,Ye),H.envMapRotation=H.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,De===void 0&&(T.addEventListener("dispose",Rt),De=new Map,H.programs=De,H.programVariants=new Map);let _t=De.get(Ae);if(_t!==void 0){if(H.currentProgram===_t&&H.lightsStateVersion===Pe)return Kf(T,xe),_t}else xe.uniforms=te.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,$,xe),T.onBeforeCompile(xe,R),_t=te.acquireProgram(xe,Ae),De.set(Ae,_t),H.uniforms=xe.uniforms;const Ie=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ie.clippingPlanes=j.uniform),Kf(T,xe),H.needsLights=bg(T),H.lightsStateVersion=Pe,H.needsLights&&(Ie.ambientLightColor.value=W.state.ambient,Ie.lightProbe.value=W.state.probe,Ie.sunLights.value=W.state.sun,Ie.sunLightShadows.value=W.state.sunShadow,Ie.directionalLights.value=W.state.directional,Ie.directionalLightShadows.value=W.state.directionalShadow,Ie.spotLights.value=W.state.spot,Ie.spotLightShadows.value=W.state.spotShadow,Ie.rectAreaLights.value=W.state.rectArea,Ie.ltc_1.value=W.state.rectAreaLTC1,Ie.ltc_2.value=W.state.rectAreaLTC2,Ie.pointLights.value=W.state.point,Ie.pointLightShadows.value=W.state.pointShadow,Ie.hemisphereLights.value=W.state.hemi,Ie.sunShadowMatrix.value=W.state.sunShadowMatrix,Ie.sunShadowCascade.value=W.state.sunShadowCascade,Ie.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ie.spotLightMatrix.value=W.state.spotLightMatrix,Ie.spotLightMap.value=W.state.spotLightMap,Ie.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=Zf(E.state.lightProbeGridArray),H.currentProgram=_t,H.uniformsList=null,_t}function Mg(T,O,$,H,W){const ye=He.get(T),Pe=ye.currentProgram.id+","+H+","+W;let xe=ye.programVariants.get(Pe);return xe===void 0?(xe=ga(T,O,$),ye.programVariants.set(Pe,xe)):(ye.currentProgram=xe,ye.uniformsList=null,ye.outputColorSpace=H,ye.toneMapping=W),xe}function Yf(T){if(T.uniformsList===null){const O=T.currentProgram.getUniforms();T.uniformsList=El.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Kf(T,O){const $=He.get(T);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function yg(T,O,$,H,W){O.isScene!==!0&&(O=ut),Xe.resetTextureUnits();const ye=O.fog,Pe=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?O.environment:null,xe=ne===null?R.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:mt.workingColorSpace,Ae=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,De=A.get(H.envMap||Pe,Ae),Ye=H.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,_t=!!$.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ie=!!$.morphAttributes.position,xt=!!$.morphAttributes.normal,jt=!!$.morphAttributes.color;let Ot=gs;H.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ot=R.toneMapping);const Dt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,bn=Dt!==void 0?Dt.length:0,Ne=He.get(H),Pn=E.state.lights;if(ce===!0&&(Re===!0||T!==K)){const Vt=T===K&&H.id===X;j.setState(H,T,Vt)}let wt=!1,Ws=!1;H.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Pn.state.version||W.isBatchedMesh&&Ne.batching===!1||!W.isBatchedMesh&&Ne.batching===!0||W.isBatchedMesh&&Ne.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ne.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ne.instancing===!1||!W.isInstancedMesh&&Ne.instancing===!0||W.isSkinnedMesh&&Ne.skinning===!1||!W.isSkinnedMesh&&Ne.skinning===!0||W.isInstancedMesh&&Ne.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ne.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ne.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ne.instancingMorph===!1&&W.morphTexture!==null||Ne.envMap!==De||H.fog===!0&&Ne.fog!==ye||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==j.numPlanes||Ne.numIntersection!==j.numIntersection)||Ne.vertexAlphas!==Ye||Ne.vertexTangents!==_t||Ne.morphTargets!==Ie||Ne.morphNormals!==xt||Ne.morphColors!==jt||Ne.morphTargetsCount!==bn||Ne.numLightProbeGrids!==Zf(E.state.lightProbeGridArray)?wt=!0:(Ne.outputColorSpace!==xe||Ne.toneMapping!==Ot)&&(Ws=!0):(wt=!0,Ne.__version=H.version);let Tn=Ne.currentProgram;(wt===!0||Ws===!0)&&(Tn=Ws===!0?Mg(H,O,W,xe,Ot):ga(H,O,W),U&&H.isNodeMaterial&&U.onUpdateProgram(H,Tn,Ne));let Do=!1,Ss=!1,Xs=!1;const St=Tn.getUniforms(),mn=Ne.uniforms;if(ve.useProgram(Tn.program)&&(Do=!0,Ss=!0,Xs=!0),H.id!==X&&(X=H.id,Ss=!0),Do||K!==T){ve.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),St.setValue(F,"projectionMatrix",T.projectionMatrix),St.setValue(F,"viewMatrix",T.matrixWorldInverse);const hn=St.map.cameraPosition;hn!==void 0&&hn.setValue(F,Ke.setFromMatrixPosition(T.matrixWorld)),Nt.logarithmicDepthBuffer&&St.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&St.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,Ss=!0,Xs=!0)}if(Ne.needsLights&&(Pn.state.sunShadowMap.length>0&&St.setValue(F,"sunShadowMap",Pn.state.sunShadowMap,Xe),Pn.state.directionalShadowMap.length>0&&St.setValue(F,"directionalShadowMap",Pn.state.directionalShadowMap,Xe),Pn.state.spotShadowMap.length>0&&St.setValue(F,"spotShadowMap",Pn.state.spotShadowMap,Xe),Pn.state.pointShadowMap.length>0&&St.setValue(F,"pointShadowMap",Pn.state.pointShadowMap,Xe)),W.isSkinnedMesh){St.setOptional(F,W,"bindMatrix"),St.setOptional(F,W,"bindMatrixInverse");const Vt=W.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),St.setValue(F,"boneTexture",Vt.boneTexture,Xe))}W.isBatchedMesh&&(St.setOptional(F,W,"batchingTexture"),St.setValue(F,"batchingTexture",W._matricesTexture,Xe),St.setOptional(F,W,"batchingIdTexture"),St.setValue(F,"batchingIdTexture",W._indirectTexture,Xe),St.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&St.setValue(F,"batchingColorTexture",W._colorsTexture,Xe));const di=$.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&ee.update(W,$,Tn),(Ss||Ne.receiveShadow!==W.receiveShadow)&&(Ne.receiveShadow=W.receiveShadow,St.setValue(F,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&O.environment!==null&&(mn.envMapIntensity.value=O.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=gb()),Ss){if(St.setValue(F,"toneMappingExposure",R.toneMappingExposure),Ne.needsLights&&Sg(mn,Xs),ye&&H.fog===!0&&he.refreshFogUniforms(mn,ye),he.refreshMaterialUniforms(mn,H,Te,ze,E.state.transmissionRenderTarget[T.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){const Vt=M;let hn=0;for(const ji of E.state.lightProbeGridArray)ji.texture!==null&&(Vt.textures[hn]=ji.texture,Vt.min[hn]=ji.boundingBox.min,Vt.max[hn]=ji.boundingBox.max,Vt.resolution[hn]=ji.resolution,hn++);for(const ji in Vt)Vt[ji].length=hn;mn.probesSH.value=Vt.textures,mn.probesMin.value=Vt.min,mn.probesMax.value=Vt.max,mn.probesResolution.value=Vt.resolution}El.upload(F,Yf(Ne),mn,Xe)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(El.upload(F,Yf(Ne),mn,Xe),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&St.setValue(F,"center",W.center),St.setValue(F,"modelViewMatrix",W.modelViewMatrix),St.setValue(F,"normalMatrix",W.normalMatrix),St.setValue(F,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){const Vt=H.uniformsGroups;for(let hn=0,ji=Vt.length;hn<ji;hn++){const Qf=Vt[hn];ke.update(Qf,Tn),ke.bind(Qf,Tn)}}return Tn}function Sg(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function bg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(T,O,$){const H=He.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),He.get(T.texture).__webglTexture=O,He.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:$,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){const $=He.get(T);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,$=0){ne=T,G=O,B=$;let H=null,W=!1,ye=!1;if(T){const xe=He.get(T);if(xe.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(F.FRAMEBUFFER,xe.__webglFramebuffer),se.copy(T.viewport),Ce.copy(T.scissor),Ue=T.scissorTest,ve.viewport(se),ve.scissor(Ce),ve.setScissorTest(Ue),X=-1;return}else if(xe.__webglFramebuffer===void 0)Xe.setupRenderTarget(T);else if(xe.__hasExternalTextures)Xe.rebindTextures(T,He.get(T.texture).__webglTexture,He.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ye=T.depthTexture;if(xe.__boundDepthTexture!==Ye){if(Ye!==null&&He.has(Ye)&&(T.width!==Ye.image.width||T.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(T)}}const Ae=T.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ye=!0);const De=He.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(De[O])?H=De[O][$]:H=De[O],W=!0):T.samples>0&&Xe.useMultisampledRTT(T)===!1?H=He.get(T).__webglMultisampledFramebuffer:Array.isArray(De)?H=De[$]:H=De,se.copy(T.viewport),Ce.copy(T.scissor),Ue=T.scissorTest}else se.copy(Ve).multiplyScalar(Te).floor(),Ce.copy(nt).multiplyScalar(Te).floor(),Ue=ht;if($!==0&&(H=z),ve.bindFramebuffer(F.FRAMEBUFFER,H)&&ve.drawBuffers(T,H),ve.viewport(se),ve.scissor(Ce),ve.setScissorTest(Ue),W){const xe=He.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,xe.__webglTexture,$)}else if(ye){const xe=O;for(let Ae=0;Ae<T.textures.length;Ae++){const De=He.get(T.textures[Ae]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ae,De.__webglTexture,$,xe)}}else if(T!==null&&$!==0){const xe=He.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xe.__webglTexture,$)}X=-1};function Jf(T){const O=He.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=Nt.textureFormatReadable(T.format),O.__typeReadable=Nt.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,$,H,W,ye,Pe,xe=0){if(!(T&&T.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=He.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ae=Ae[Pe],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){ve.bindFramebuffer(F.FRAMEBUFFER,Ae);try{const De=T.textures[xe],Ye=De.format,_t=De.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+xe);const Ie=Jf(De);if(Ie.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-H&&$>=0&&$<=T.height-W&&F.readPixels(O,$,H,W,le.convert(Ye),le.convert(_t),ye)}finally{const De=ne!==null?He.get(ne).__webglFramebuffer:null;ve.bindFramebuffer(F.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(T,O,$,H,W,ye,Pe,xe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=He.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ae=Ae[Pe],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(O>=0&&O<=T.width-H&&$>=0&&$<=T.height-W){ve.bindFramebuffer(F.FRAMEBUFFER,Ae);const De=T.textures[xe],Ye=De.format,_t=De.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+xe);const Ie=Jf(De);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const xt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,xt),F.bufferData(F.PIXEL_PACK_BUFFER,ye.byteLength,F.STREAM_READ),F.readPixels(O,$,H,W,le.convert(Ye),le.convert(_t),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const jt=ne!==null?He.get(ne).__webglFramebuffer:null;ve.bindFramebuffer(F.FRAMEBUFFER,jt);const Ot=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await h_(F,Ot,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,xt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ye),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(xt),F.deleteSync(Ot),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,$=0){const H=Math.pow(2,-$),W=Math.floor(T.image.width*H),ye=Math.floor(T.image.height*H),Pe=O!==null?O.x:0,xe=O!==null?O.y:0;Xe.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,Pe,xe,W,ye),ve.unbindTexture()},this.copyTextureToTexture=function(T,O,$=null,H=null,W=0,ye=0){let Pe,xe,Ae,De,Ye,_t,Ie,xt,jt;const Ot=T.isCompressedTexture?T.mipmaps[ye]:T.image;if($!==null)Pe=$.max.x-$.min.x,xe=$.max.y-$.min.y,Ae=$.isBox3?$.max.z-$.min.z:1,De=$.min.x,Ye=$.min.y,_t=$.isBox3?$.min.z:0;else{const St=Math.pow(2,-W);Pe=Math.floor(Ot.width*St),xe=Math.floor(Ot.height*St),T.isDataArrayTexture?Ae=Ot.depth:T.isData3DTexture?Ae=Math.floor(Ot.depth*St):Ae=1,De=0,Ye=0,_t=0}H!==null?(Ie=H.x,xt=H.y,jt=H.z):(Ie=0,xt=0,jt=0);const Dt=le.convert(O.format),bn=le.convert(O.type);let Ne;O.isData3DTexture?(Xe.setTexture3D(O,0),Ne=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Xe.setTexture2DArray(O,0),Ne=F.TEXTURE_2D_ARRAY):(Xe.setTexture2D(O,0),Ne=F.TEXTURE_2D),ve.activeTexture(F.TEXTURE0),ve.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),ve.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ve.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);const Pn=ve.getParameter(F.UNPACK_ROW_LENGTH),wt=ve.getParameter(F.UNPACK_IMAGE_HEIGHT),Ws=ve.getParameter(F.UNPACK_SKIP_PIXELS),Tn=ve.getParameter(F.UNPACK_SKIP_ROWS),Do=ve.getParameter(F.UNPACK_SKIP_IMAGES);ve.pixelStorei(F.UNPACK_ROW_LENGTH,Ot.width),ve.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ot.height),ve.pixelStorei(F.UNPACK_SKIP_PIXELS,De),ve.pixelStorei(F.UNPACK_SKIP_ROWS,Ye),ve.pixelStorei(F.UNPACK_SKIP_IMAGES,_t);const Ss=T.isDataArrayTexture||T.isData3DTexture,Xs=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){const St=He.get(T),mn=He.get(O),di=He.get(St.__renderTarget),Vt=He.get(mn.__renderTarget);ve.bindFramebuffer(F.READ_FRAMEBUFFER,di.__webglFramebuffer),ve.bindFramebuffer(F.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let hn=0;hn<Ae;hn++)Ss&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,He.get(T).__webglTexture,W,_t+hn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,He.get(O).__webglTexture,ye,jt+hn)),F.blitFramebuffer(De,Ye,De+Pe,Ye+xe,Ie,xt,Ie+Pe,xt+xe,F.DEPTH_BUFFER_BIT,F.NEAREST);ve.bindFramebuffer(F.READ_FRAMEBUFFER,null),ve.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||He.has(T)){const St=He.get(T),mn=He.get(O);ve.bindFramebuffer(F.READ_FRAMEBUFFER,C),ve.bindFramebuffer(F.DRAW_FRAMEBUFFER,k);for(let di=0;di<Ae;di++)Ss?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,St.__webglTexture,W,_t+di):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,St.__webglTexture,W),Xs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,mn.__webglTexture,ye,jt+di):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,mn.__webglTexture,ye),W!==0?F.blitFramebuffer(De,Ye,De+Pe,Ye+xe,Ie,xt,Ie+Pe,xt+xe,F.COLOR_BUFFER_BIT,F.NEAREST):Xs?F.copyTexSubImage3D(Ne,ye,Ie,xt,jt+di,De,Ye,Pe,xe):F.copyTexSubImage2D(Ne,ye,Ie,xt,De,Ye,Pe,xe);ve.bindFramebuffer(F.READ_FRAMEBUFFER,null),ve.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Xs?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Ne,ye,Ie,xt,jt,Pe,xe,Ae,Dt,bn,Ot.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(Ne,ye,Ie,xt,jt,Pe,xe,Ae,Dt,Ot.data):F.texSubImage3D(Ne,ye,Ie,xt,jt,Pe,xe,Ae,Dt,bn,Ot):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ye,Ie,xt,Pe,xe,Dt,bn,Ot.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ye,Ie,xt,Ot.width,Ot.height,Dt,Ot.data):F.texSubImage2D(F.TEXTURE_2D,ye,Ie,xt,Pe,xe,Dt,bn,Ot);ve.pixelStorei(F.UNPACK_ROW_LENGTH,Pn),ve.pixelStorei(F.UNPACK_IMAGE_HEIGHT,wt),ve.pixelStorei(F.UNPACK_SKIP_PIXELS,Ws),ve.pixelStorei(F.UNPACK_SKIP_ROWS,Tn),ve.pixelStorei(F.UNPACK_SKIP_IMAGES,Do),ye===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(Ne),ve.unbindTexture()},this.initRenderTarget=function(T){He.get(T).__webglFramebuffer===void 0&&Xe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Xe.setTextureCube(T,0):T.isData3DTexture?Xe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Xe.setTexture2DArray(T,0):Xe.setTexture2D(T,0),ve.unbindTexture()},this.resetState=function(){G=0,B=0,ne=null,ve.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}function Hs(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Jt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Mp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][f]);const p=Mp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Mp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new qt(a,t,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){const _=h.getComponent(f,p);o.setComponent(f+u,p,_)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function yp(i,e){if(e===Qg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===mu||e===F0){let t=i.getIndex();if(t===null){const r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===mu)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function xb(i){const e=new Map,t=new Map,n=i.clone();return Cm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Cm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Cm(i.children[n],e.children[n],t)}class vb extends ca{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Tb(t)}),this.register(function(t){return new wb(t)}),this.register(function(t){return new Eb(t)}),this.register(function(t){return new Ub(t)}),this.register(function(t){return new Ob(t)}),this.register(function(t){return new Fb(t)}),this.register(function(t){return new Rb(t)}),this.register(function(t){return new Cb(t)}),this.register(function(t){return new Lb(t)}),this.register(function(t){return new Pb(t)}),this.register(function(t){return new bb(t)}),this.register(function(t){return new Ib(t)}),this.register(function(t){return new Ab(t)}),this.register(function(t){return new Db(t)}),this.register(function(t){return new Nb(t)}),this.register(function(t){return new yb(t)}),this.register(function(t){return new Sp(t,at.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Sp(t,at.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new kb(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=$a.extractUrlBase(e);a=$a.resolveURL(c,this.path)}else a=$a.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new pm(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Lm){try{a[at.KHR_BINARY_GLTF]=new Bb(e)}catch(u){s&&s(u);return}r=JSON.parse(a[at.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Qb(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case at.KHR_MATERIALS_UNLIT:a[u]=new Sb;break;case at.KHR_DRACO_MESH_COMPRESSION:a[u]=new zb(r,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:a[u]=new Gb;break;case at.KHR_MESH_QUANTIZATION:a[u]=new Hb;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function Mb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Zt(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class yb{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new Q(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],ti);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new _m(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ov(h),c.distance=u;break;case"spot":c=new rv(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Oi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class Sb{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return _n}extendParams(e,t,n){const s=[];e.color=new Q(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],ti),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Xt))}return Promise.all(s)}}class bb{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class Tb{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Li:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new oe(r,r)}return Promise.all(s)}}class wb{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Li:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class Eb{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Li:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class Ab{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Li:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class Rb{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Li:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new Q(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],ti)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Xt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class Cb{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Li:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class Lb{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Li:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Q().setRGB(r[0],r[1],r[2],ti),Promise.all(s)}}class Pb{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Li:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class Ib{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Li:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new Q().setRGB(r[0],r[1],r[2],ti),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Xt)),Promise.all(s)}}class Nb{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Li:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class Db{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?Li:null}extendMaterialParams(e,t){const n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class Ub{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class Ob{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class Fb{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class Sp{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}}class kb{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==ai.TRIANGLES&&c.mode!==ai.TRIANGLE_STRIP&&c.mode!==ai.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const p of u){const _=new We,m=new I,g=new Gt,v=new I(1,1,1),S=new jr(p.geometry,p.material,f);for(let w=0;w<f;w++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,w),l.SCALE&&v.fromBufferAttribute(l.SCALE,w),S.setMatrixAt(w,_.compose(m,g,v));let M=null;for(const w in l)if(w==="_COLOR_0"){const E=l[w];S.instanceColor=new Qr(E.array,E.itemSize,E.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(M===null){const x=S.geometry;M=new Jt,M.name=x.name;for(const b in x.attributes)M.setAttribute(b,x.attributes[b]);for(const b in x.morphAttributes)M.morphAttributes[b]=x.morphAttributes[b];x.index!==null&&M.setIndex(x.index),M.morphTargetsRelative=x.morphTargetsRelative;for(const b of x.groups)M.addGroup(b.start,b.count,b.materialIndex);x.boundingBox!==null&&(M.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(M.boundingSphere=x.boundingSphere.clone()),M.drawRange.start=x.drawRange.start,M.drawRange.count=x.drawRange.count,M.userData=Object.assign({},x.userData),S.geometry=M}const E=l[w];M.setAttribute(w,new Qr(E.array,E.itemSize,E.normalized))}Ht.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),d.push(S)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const Lm="glTF",Ea=12,bp={JSON:1313821514,BIN:5130562};class Bb{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ea),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Lm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Ea,r=new DataView(e,Ea);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===bp.JSON){const c=new Uint8Array(e,Ea+a,o);this.content=n.decode(c)}else if(l===bp.BIN){const c=Ea+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class zb{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const u=Su[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=Su[h]||h.toLowerCase();if(a[h]!==void 0){const f=n.accessors[e.attributes[h]],d=Vr[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(const p in d.attributes){const _=d.attributes[p],m=l[p];m!==void 0&&(_.normalized=m)}u(d)},o,c,ti,f)})})}}class Gb{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class Hb{constructor(){this.name=at.KHR_MESH_QUANTIZATION}}class Pm extends aa{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*c,_=p-c,m=-2*d+3*f,g=d-f,v=1-m,S=g-f+u;for(let M=0;M!==o;M++){const w=a[_+M+o],E=a[_+M+l]*h,x=a[p+M+o],b=a[p+M]*h;r[M]=v*w+S*E+m*x+g*b}return r}}const Vb=new Gt;class Wb extends Pm{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return Vb.fromArray(r).normalize().toArray(r),r}}const ai={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Vr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Tp={9728:rn,9729:Mn,9984:L0,9985:yl,9986:Da,9987:Vi},wp={33071:Hi,33648:Fl,10497:Yr},gh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Su={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Rs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Xb={CUBICSPLINE:void 0,LINEAR:co,STEP:lo},_h={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $b(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ns({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Fs})),i.DefaultMaterial}function Ks(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Oi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function qb(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Zb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Yb(i){let e;const t=i.extensions&&i.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+xh(t.attributes):e=i.indices+":"+xh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+xh(i.targets[n]);return e}function xh(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function bu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Kb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Jb=new We;class Qb{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Mb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new mm(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new cv(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new pm(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ks(r,o,s),Oi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load($a.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=gh[s.type],o=Vr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new qt(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=gh[s.type],c=Vr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let _,m;if(d&&d!==u){const g=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count;let S=t.cache.get(v);S||(_=new c(o,g*d,s.count*d/h),S=new V_(_,d/h),t.cache.add(v,S)),m=new nf(S,l,f%d/h,p)}else o===null?_=new c(s.count*l):_=new c(o,f,s.count*l),m=new qt(_,l,p);if(s.sparse!==void 0){const g=gh.SCALAR,v=Vr[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,w=new v(a[1],S,s.sparse.count*g),E=new c(a[2],M,s.sparse.count*l);o!==null&&(m=new qt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,b=w.length;x<b;x++){const L=w[x];if(m.setX(L,E[x*l]),l>=2&&m.setY(L,E[x*l+1]),l>=3&&m.setZ(L,E[x*l+2]),l>=4&&m.setW(L,E[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Tp[f.magFilter]||Mn,h.minFilter=Tp[f.minFilter]||Vi,h.wrapS=wp[f.wrapS]||Yr,h.wrapT=wp[f.wrapT]||Yr,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==rn&&h.minFilter!==Mn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;const d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let _=d;t.isImageBitmapLoader===!0&&(_=function(m){const g=new an(m);g.needsUpdate=!0,d(g)}),t.load($a.resolveURL(f,r.path),_,void 0,p)})})}const u=h.then(function(f){return c===!0&&o.revokeObjectURL(l),Oi(f,a),f.userData.mimeType=a.mimeType||Kb(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[at.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Q0,Ei.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new J0,Ei.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ns}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[at.KHR_MATERIALS_UNLIT]){const u=s[at.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new Q(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],ti),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Xt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Kn);const h=r.alphaMode||_h.OPAQUE;if(h===_h.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===_h.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==_n&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new oe(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==_n&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==_n){const u=r.emissiveFactor;o.emissive=new Q().setRGB(u[0],u[1],u[2],ti)}return r.emissiveTexture!==void 0&&a!==_n&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Xt)),Promise.all(c).then(function(){const u=new a(o);return r.name&&(u.name=r.name),Oi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ks(s,u,r),u})}createUniqueName(e){const t=At.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Ep(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=Yb(c),u=s[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[at.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Ep(new Jt,c,t),c.mode===ai.TRIANGLE_STRIP?f=f.then(d=>yp(d,F0)):c.mode===ai.TRIANGLE_FAN&&(f=f.then(d=>yp(d,mu))),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?$b(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){const _=h[d],m=a[d];let g;const v=c[d];if(m.mode===ai.TRIANGLES||m.mode===ai.TRIANGLE_STRIP||m.mode===ai.TRIANGLE_FAN||m.mode===void 0){const S=r.isSkinnedMesh===!0,M=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");S&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=S&&M?new Y_(_,v):new Pt(_,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===ai.LINES)g=new j_(_,v);else if(m.mode===ai.LINE_STRIP)g=new of(_,v);else if(m.mode===ai.LINE_LOOP)g=new ex(_,v);else if(m.mode===ai.POINTS)g=new tx(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&Zb(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Oi(g,r),m.extensions&&Ks(s,g,m),t.assignFinalMaterial(g),u.push(g)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Ks(s,u[0],r),u[0];const f=new Wi;r.extensions&&Ks(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Yn(st.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ao(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Oi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){o.push(u);const f=new We;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new rf(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){const d=s.channels[u],p=s.samplers[d.sampler],_=d.target,m=_.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],p=u[2],_=u[3],m=u[4],g=[];for(let S=0,M=f.length;S<M;S++){const w=f[S],E=d[S],x=p[S],b=_[S],L=m[S];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();const R=n._createAnimationTracks(w,E,x,b,L);if(R)for(let D=0;D<R.length;D++)g.push(R[D])}const v=new ql(r,void 0,g);return Oi(v,s),v})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Jb)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){const d=h.userData.pivot,p=u[0];h.pivot=new I().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new K0:c.length>1?h=new Wi:c.length===1?h=c[0]:h=new Ht,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Oi(h,r),r.extensions&&Ks(n,h,r),r.matrix!==void 0){const u=new We;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Wi;n.name&&(r.name=s.createUniqueName(n.name)),Oi(r,n),n.extensions&&Ks(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){const f=l[h];f.parent!==null?r.add(xb(f)):r.add(f)}const c=h=>{const u=new Map;for(const[f,d]of s.associations)(f instanceof Ei||f instanceof an)&&u.set(f,d);return h.traverse(f=>{const d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Rs[r.path]===Rs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Rs[r.path]){case Rs.weights:h=xo;break;case Rs.rotation:h=vo;break;case Rs.translation:case Rs.scale:h=$l;break;default:n.itemSize===1?h=xo:h=$l;break}const u=s.interpolation!==void 0?Xb[s.interpolation]:co,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){const _=new h(l[d]+"."+Rs[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=bu(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof vo?Wb:Pm;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function jb(i,e,t){const n=e.attributes,s=new Ki;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){const h=bu(Vr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new I,l=new I;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const _=bu(Vr[f.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new Ji;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Ep(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=Su[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return mt.workingColorSpace!==ti&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),Oi(i,e),jb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?qb(i,e.targets,t):i})}const Im=""+new URL("luna-Dat4Ef9a.glb",import.meta.url).href,e2=""+new URL("luna-faces-CRXyAaOR.webp",import.meta.url).href,t2=""+new URL("ember-5j5JS7tI.glb",import.meta.url).href,n2=""+new URL("ember-faces-B5yPam1n.webp",import.meta.url).href,i2=""+new URL("fern-BpZbNrdY.glb",import.meta.url).href,s2=""+new URL("fern-faces-By--Fqlz.webp",import.meta.url).href,sr="#241129",Ap="#c99a4a",Nm="#7f5a1d",hl="#ffe9a8",vh="#f3c25e",hs=(i,e,t,n,s=0)=>`<path transform="rotate(${s} ${i} ${e})" d="M${i} ${e-4*t}Q${i+t*.9} ${e-t*.9} ${i+4*t} ${e}Q${i+t*.9} ${e+t*.9} ${i} ${e+4*t}Q${i-t*.9} ${e+t*.9} ${i-4*t} ${e}Q${i-t*.9} ${e-t*.9} ${i} ${e-4*t}Z" fill="${n}" stroke="${sr}" stroke-width=".9"/>`,r2=`<svg viewBox="0 0 64 64" aria-hidden="true">
<defs>
<linearGradient id="luna-moon" x1="10" y1="6" x2="44" y2="56" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="${hl}"/><stop offset=".55" stop-color="${vh}"/><stop offset="1" stop-color="${Nm}"/>
</linearGradient>
<radialGradient id="luna-halo" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(26 30) scale(22)">
<stop offset="0" stop-color="#8a63c9" stop-opacity=".32"/><stop offset="1" stop-color="#8a63c9" stop-opacity="0"/>
</radialGradient>
</defs>
<circle cx="24" cy="36" r="22" fill="url(#luna-halo)"/>
<g transform="translate(3 9) scale(1.95)" stroke-linejoin="round">
<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" fill="url(#luna-moon)" stroke="${sr}" stroke-width="1.1"/>
<path d="M12.1 4.2A7 7 0 0 0 10.2 17.7 9 9 0 0 1 9.4 5 8.9 8.9 0 0 1 12.1 4.2Z" fill="${hl}" opacity=".8"/>
</g>
${hs(48,12,5,hl,-10)}
${hs(48,12,2.5,"#fff6da",-10)}
${hs(14,52,2.6,vh,8)}
${hs(52,34,1.8,hl,16)}
${hs(11,14,1.4,vh,0)}
</svg>`,a2="#4a3417",Mh="#211725",Rp="#9c2d1f",ul="#ef7a2c",Js="#ffd872",o2="#ffb14d",l2=`<svg viewBox="0 0 64 64" aria-hidden="true">
<defs>
<radialGradient id="ember-blaze" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32 34) scale(27)">
<stop offset="0" stop-color="${Js}"/><stop offset=".45" stop-color="${ul}"/><stop offset="1" stop-color="${Rp}" stop-opacity="0"/>
</radialGradient>
<linearGradient id="ember-brass" x1="18" y1="20" x2="46" y2="54" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="${Ap}"/><stop offset="1" stop-color="${a2}"/>
</linearGradient>
</defs>
<circle cx="32" cy="34" r="25" fill="url(#ember-blaze)"/>
<path d="M13 19C9 25 13 31 11 37C19 33 20 23 13 19Z" fill="${ul}" stroke="${sr}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M14 23C12 27 14 31 13 35C17 32 18 25 14 23Z" fill="${Js}"/>
<path d="M51 19C55 25 51 31 53 37C45 33 44 23 51 19Z" fill="${ul}" stroke="${sr}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M50 23C52 27 50 31 51 35C47 32 46 25 50 23Z" fill="${Js}"/>
<g stroke="${sr}" stroke-width="2.4" stroke-linejoin="round">
<path d="M24 24L21 20L24 17H40L43 20L40 24Z" fill="${Mh}"/>
<path d="M22 24H42L45 29L40 31H24L19 29Z" fill="url(#ember-brass)"/>
<path d="M24 31H40L38 48H26Z" fill="${Mh}"/>
<path d="M27 34H37L35.5 45H28.5Z" fill="${o2}" stroke="${Rp}" stroke-width="1.4"/>
<path d="M24 48H40L38 54H26Z" fill="url(#ember-brass)"/>
<path d="M28 54H36L34 58H30Z" fill="${Mh}"/>
</g>
<path d="M30 36H34L33 43H31Z" fill="${Js}"/>
<path d="M32 5C29 10 35 13 32 18C37 15 36 9 32 5Z" fill="${ul}" stroke="${sr}" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M32 9C31 12 34 13 33 16C35 14 35 11 32 9Z" fill="${Js}"/>
<circle cx="32" cy="12" r="2" fill="${Ap}" stroke="${sr}" stroke-width="1.3"/>
${hs(50,14,2,Js,10)}
${hs(12,44,1.6,Js,-6)}
</svg>`,c2="#fdf6e4",h2="#e7d6ab",u2="#9c7a4a",Aa="#1c4d31",f2="#6fbf7f",d2=`<svg viewBox="0 0 64 64" aria-hidden="true">
<defs>
<linearGradient id="fern-petal" x1="18" y1="18" x2="40" y2="40" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="${h2}"/>
</linearGradient>
<linearGradient id="fern-leaf" x1="18" y1="28" x2="42" y2="58" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="${f2}"/><stop offset="1" stop-color="${Aa}"/>
</linearGradient>
<radialGradient id="fern-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(30 26) scale(22)">
<stop offset="0" stop-color="#ffe9c4" stop-opacity=".4"/><stop offset="1" stop-color="#ffe9c4" stop-opacity="0"/>
</radialGradient>
</defs>
<circle cx="30" cy="30" r="23" fill="url(#fern-glow)"/>
<path d="M28 54C20 59 9 62 6 61C11 58 13 51 12 44C11 36 16 29 23 30C30 31 32 39 27 44C24 47 20 46 20 42"
  fill="none" stroke="url(#fern-leaf)" stroke-width="3.6" stroke-linecap="round"/>
<path d="M18 42C14 45 8 46 4 43C9 44 14 41 17 37Z" fill="url(#fern-leaf)" stroke="${Aa}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M13 53C9 57 3 58 0 55C5 56 10 53 12 49Z" fill="url(#fern-leaf)" stroke="${Aa}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M30 11L28 6L25 9ZM30 11L32 5L35 9Z" fill="${Aa}" stroke="${Aa}" stroke-width="1.4" stroke-linejoin="round"/>
<g stroke="${u2}" stroke-width="2.1" stroke-linejoin="round">
<path d="M30 10C25 10 21 15 19 22C17 29 14 33 13 37C12 41 16 43 20 40C22 44 26 47 30 47C34 47 38 44 40 40C44 43 48 41 47 37C46 33 43 29 41 22C39 15 35 10 30 10Z" fill="url(#fern-petal)"/>
<path d="M13 37C18 35 24 34 30 34C36 34 42 35 47 37C44 40 38 43 34 43C33 43 32 41 30 41C28 41 27 43 26 43C22 43 16 40 13 37Z" fill="${c2}" opacity=".9"/>
<path d="M30 10V47M24 15C20 23 18 31 20 40M36 15C40 23 42 31 40 40" stroke-width="1" opacity=".6"/>
</g>
<path d="M13 37Q30 44 47 37" fill="none" stroke="${Nm}" stroke-width=".9" opacity=".55"/>
${hs(47,13,1.9,"#fff4da",8)}
${hs(13,16,1.5,"#fff4da",-10)}
</svg>`,p2={luna:r2,ember:l2,fern:d2},{PI:Ut,sin:Cn,cos:Zn,random:Je,floor:mr}=Math,zt=Ut*2,_i=18,Qs=55,xf=["#211a38","#2a2248","#18132a"],Cp=["#443c67","#2c4056","#403051"],us=["#8f82a8","#a397bb","#716789","#5d5471"],vf=["#4a2f55","#3a2444","#5c3c66"],Wr=["#f3c77a","#e8b25f","#f6d89a"],Mf=["#b4713a","#8a4a2d","#c98f3e","#6a3a46","#9c5a3c"],hr=["#2f2636","#3a2f42","#24202f"],Tu=["#d8d2c0","#c2bba6","#e4ddc8"],m2=["#e9d9b0","#d8c79a","#f0e3c0"],yh=["#2f4a3a","#243d30","#3a5c45"],Lp=["#5c4f74","#4f4468","#685a80"];function Qe(i){return i[mr(Je()*i.length)]}function fe(i,e){return i+(Je()*2-1)*e}function Mt(i,e){const t=i.attributes.position.count,n=new Float32Array(t*3);for(let s=0;s<t;s++)e.toArray(n,s*3);return i.setAttribute("color",new qt(n,3)),i}function Ct(i,e,t,n,s=0,r=0,a=0,o=1){const l=new We().makeScale(o,o,o).premultiply(new We().makeRotationZ(a)).premultiply(new We().makeRotationX(r)).premultiply(new We().makeRotationY(s)).premultiply(new We().makeTranslation(e,t,n));return i.applyMatrix4(l),i.computeVertexNormals(),i}function vn(i){for(const t of i)if(!t.index){const n=new Uint16Array(t.attributes.position.count);for(let s=0;s<n.length;s++)n[s]=s;t.setIndex(new qt(n,1))}const e=Hs(i,!1);for(const t of i)t.dispose();return e}function Sh(i,e,t){const s=new I,r=new Map;for(const a of e){a.computeBoundingBox(),a.boundingBox.getCenter(s);const o=`${Math.round(s.x/16)},${Math.round(s.z/16)}`,l=r.get(o);l?l.push(a):r.set(o,[a])}for(const a of r.values())i.add(new Pt(a.length===1?a[0]:vn(a),t))}function fl(i,e,t,n){return{halo:Ct(new kn(n,n),i,e,t,0,-Ut/4),core:Ct(new kn(n*.1,n*.18),i,e+n*.018,t,0,-Ut/4)}}function wc(i){const e=document.createElement("canvas");return e.width=e.height=i,[e,e.getContext("2d")]}function er(i){return Cn(i*.18)*1.6+Zn(i*.07)*.6}function g2(i,e){return e<-3||e>17.5?!1:Math.abs(i-er(e))<1.9+Cn(e*.5)*.15}function _2(i,e){const a=Math.max(0,Math.min(1,((i-0)*-9+(e-9)*-1)/82));return Math.hypot(i-(0+a*-9),e-(9+a*-1))<1.5}function x2(){const[e,t]=wc(2048);t.fillStyle=xf[0],t.fillRect(0,0,2048,2048),t.translate(2048/2,2048/2),t.scale(2048/52,2048/52);for(let a=0;a<600;a++){const o=fe(0,24),l=fe(0,24),c=fe(3,1.7),h=t.createRadialGradient(o,l,0,o,l,c);h.addColorStop(0,Qe(Cp)),h.addColorStop(1,"#34395900"),t.fillStyle=h,t.fillRect(o-c,l-c,c*2,c*2)}for(let a=0;a<6e3;a++){const o=fe(0,24),l=fe(0,24);t.fillStyle=Je()>.5?"#9882bd35":"#0a122e47",t.beginPath(),t.moveTo(o-.16,l),t.lineTo(o-.2,l-.18),t.lineTo(o,l-.05),t.lineTo(o+.09,l-.25),t.lineTo(o+.075,l-.04),t.lineTo(o+.2,l-.12),t.lineTo(o+.1,l+.04),t.fill()}t.save(),t.lineCap="round";for(let a=-3;a<17.5;a+=.45){const o=Math.min(17.5,a+.45),l=Math.min(1,(a+3)/2.2,(17.5-a)/2.2);t.beginPath(),t.moveTo(er(a),a),t.lineTo(er(o),o),t.strokeStyle=Qe(Lp),t.lineWidth=fe(3.5,.5),t.globalAlpha=.5*l,t.stroke()}for(let a=0;a<1;a+=.08){const o=Math.min(1,a+.08),l=-9*a,c=9+a*-1,h=-9*o,u=9+o*-1;t.beginPath(),t.moveTo(l,c),t.lineTo(h,u),t.strokeStyle=Qe(Lp),t.lineWidth=fe(2.6,.4),t.globalAlpha=.5*Math.min(1,(1-a)/.3+.4),t.stroke()}t.globalAlpha=1,t.restore();for(let a=0;a<260;a++){const o=fe(7,11),l=er(o)+fe(0,1.5);if(Math.abs(l-er(o))>1.9)continue;const c=fe(.6,.35),h=t.createRadialGradient(l,o,0,l,o,c);h.addColorStop(0,Qe(["#6a5d86a0","#443a60a0","#746892a0"])),h.addColorStop(1,"#443a6000"),t.fillStyle=h,t.fillRect(l-c,o-c,c*2,c*2)}for(let a=0;a<900;a++){const o=fe(7,11),l=er(o)+fe(0,1.7);Math.abs(l-er(o))>2.1||(t.fillStyle=Qe(["#a397bb60","#716789","#2e273f70"]),t.beginPath(),t.ellipse(l,o,fe(.07,.04),fe(.05,.02),Je()*Ut,0,zt),t.fill())}const n=Ut/4;t.save(),t.rotate(n);for(let a=-35;a<=35;a++)for(let o=-25;o<=25;o++){const l=(o+a%2*.5)*1.08,c=a*.721,h=l*Zn(n)-c*Cn(n),u=l*Cn(n)+c*Zn(n);if(g2(h,u)||_2(h,u))continue;const f=Math.hypot(l,c);if(Math.min(Math.abs(l)-1.8,Math.abs(c)-1.8,Math.abs(f-12)-1.25,f-6.7)>fe(.35,.82)||Je()<.034)continue;t.save(),t.translate(l,c),t.rotate(fe(0,.06)),t.globalAlpha=fe(.88,.1),t.beginPath(),t.moveTo(fe(-.52,.03),fe(-.23,.03)),t.lineTo(fe(-.42,.03),fe(-.34,.03)),t.lineTo(fe(.37,.09),-.34),t.lineTo(fe(.51,.03),fe(-.21,.03)),t.lineTo(fe(.51,.03),fe(.26,.03)),t.lineTo(fe(.43,.03),fe(.33,.03)),t.lineTo(fe(-.44,.03),fe(.33,.03)),t.lineTo(fe(-.52,.03),fe(.22,.03)),t.closePath(),t.lineWidth=.08,t.strokeStyle="#17142c70",t.stroke();const p=t.createRadialGradient(-.12,-.12,0,0,0,.6),_=Qe(["#4d4870","#55506f","#48425f","#504c73","#464263","#5a5578"]);if(p.addColorStop(0,_),p.addColorStop(1,"#312c48"),t.fillStyle=p,t.fill(),t.lineWidth=.025,t.strokeStyle="#ad9fd54d",t.stroke(),Je()<.26&&(t.beginPath(),t.moveTo(-.32,.32),t.lineTo(-.14,.06),t.lineTo(-.19,-.02),t.lineTo(.1,-.21),t.strokeStyle="#25203d99",t.stroke()),Je()<.4){const m=Qe([[-.46,-.28],[.46,-.24],[-.46,.28],[.3,.3]]),g=t.createRadialGradient(m[0],m[1],0,m[0],m[1],fe(.22,.08));g.addColorStop(0,Qe(Cp)+"cc"),g.addColorStop(1,"#2c405600"),t.fillStyle=g,t.fillRect(m[0]-.3,m[1]-.3,.6,.6)}t.restore()}t.restore();for(let a=0;a<202;a++){const o=fe(0,23),l=fe(0,23);if(Math.hypot(o,l)<6)continue;const c=Cn(l*.38)+.4,h=2+mr(Je()*8);for(let u=0;u<h;u++)t.fillStyle=Qe(Mf)+"93",t.beginPath(),t.ellipse(fe(o,.93),fe(l,.42),fe(.115,.05),.055,fe(c,.84),0,zt),t.fill()}const s=t.createRadialGradient(0,0,13,0,0,26);s.addColorStop(0,"#00000000"),s.addColorStop(1,"#120e2294"),t.fillStyle=s,t.fillRect(-26,-26,52,52);const r=new gc(e);return r.colorSpace=Xt,r}function v2(){const[e,t]=wc(256),n=t.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);n.addColorStop(0,"#ffcb77bd"),n.addColorStop(.35,"#ed784144"),n.addColorStop(1,"#f3c77a00"),t.fillStyle=n,t.fillRect(0,0,256,256);const s=new gc(e);return s.colorSpace=Xt,s}function M2(){const[i,e]=wc(128),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#ff9236"),t.addColorStop(.67,"#ffe89a"),t.addColorStop(1,"#ff954a"),e.fillStyle=t,e.beginPath(),e.moveTo(78,0),e.bezierCurveTo(70,35,-49,96,59,126),e.bezierCurveTo(141,117,93,49,78,0),e.fill();const n=new gc(i);return n.colorSpace=Xt,n}function Pp(i){const[t,n]=wc(1024);n.translate(1024/2,1024/2);const s=n.createRadialGradient(0,0,0,0,0,1024/2-20);s.addColorStop(0,"#f3c77a2c"),s.addColorStop(.6,"#8f82a81e"),s.addColorStop(1,"#8f82a800"),n.fillStyle=s,n.fillRect(-1024/2,-1024/2,1024,1024);for(const l of[1024*.46,1024*.36,1024*.24])n.beginPath(),n.strokeStyle=l===1024*.36?"#f3c77a9a":"#a397bb80",n.lineWidth=l===1024*.36?5:2.5,n.arc(0,0,l,0,zt),n.stroke();n.save();for(let l=0;l<i*3;l++)n.rotate(zt/(i*3)),n.beginPath(),n.strokeStyle="#e8b25f55",n.lineWidth=2,n.moveTo(0,1024*.455),n.lineTo(0,1024*.47+(Je()<.3?1024*.012:0)),n.stroke();n.restore();const r=1024*.36,a=[];for(let l=0;l<i;l++){const c=-Ut/2+zt*l/i;a.push([Zn(c)*r,Cn(c)*r])}if(n.beginPath(),n.strokeStyle="#f6d89ac0",n.lineWidth=3,i===6)for(let l=0;l<2;l++){const c=a[l===0?0:1];n.moveTo(c[0],c[1]);for(let h=1;h<=3;h++){const u=a[(l+h*2)%6];n.lineTo(u[0],u[1])}}else{const l=i===5?2:1;n.moveTo(a[0][0],a[0][1]);for(let c=1;c<=i;c++){const h=a[c*l%i];n.lineTo(h[0],h[1])}}n.stroke();for(const[l,c]of a)n.beginPath(),n.fillStyle="#f3c77ad0",n.arc(l,c,6,0,zt),n.fill();const o=new gc(t);return o.colorSpace=Xt,o}function Ip(i,e){const t=i/2,n=new ra;n.moveTo(-t,0),n.lineTo(-t,e*.6),n.absarc(0,e*.6,t,Ut,0,!0),n.lineTo(t,0),n.closePath();const s=new vc(n,{depth:i*.5,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1});return s.translate(0,0,-i*.25),s}function Np(i){const e=new Sn(.12,i,.1);e.translate(0,i/2,0);const t=new Sn(i*.52,.11,.1);t.translate(0,i*.72,0);const n=new Sn(.3,.1,.3);return n.translate(0,.05,0),vn([e,t,n])}function Dp(i){const n=new pn(.07,.13,i*.82,4,1);n.rotateY(Ut/4),n.translate(0,i*.41,0);const s=new ui(.14/2*1.05,i*.18,4);s.rotateY(Ut/4),s.translate(0,i*.82+i*.09,0);const r=new Sn(.26*1.3,.1,.26*1.3);return r.translate(0,.05,0),vn([n,s,r])}function Up(){const i=new pn(.12,.16,.3,8);i.translate(0,.15,0);const e=new Eo(.17,10,8);e.scale(1,1.25,1),e.translate(0,.47,0);const t=new pn(.07,.1,.12,8);t.translate(0,.7,0);const n=new ui(.1,.12,8);return n.translate(0,.82,0),vn([i,e,t,n])}function Op(i){const e=new Sn(i,.12,i*.55);e.translate(0,.06,0);const t=new Sn(i*.92,.1,i*.5);return t.rotateY(fe(0,.3)),t.translate(i*.18,.02,i*.08),vn([Mt(e,new Q(Qe(us))),Mt(t,new Q(Qe(vf)))])}function Fp(){const i=new Mc(.11,1);i.scale(1,.85,1.1),i.translate(0,.1,0);const e=[Mt(i,new Q(Qe(Tu)))];for(const t of[.55,-.55]){const n=new lf(.02,.22,2,4);n.rotateX(Ut/2),n.rotateZ(t),n.translate(0,.03,0),e.push(Mt(n,new Q(Qe(Tu))))}return vn(e)}function Ra(){const i=3+mr(Je()*3),e=[];for(let t=0;t<i;t++){const n=fe(.16,.06),s=fe(.035,.012),r=zt*t/i+Je(),a=fe(.07,.05),o=Zn(r)*a,l=Cn(r)*a,c=new pn(s*.85,s,n,6);c.translate(o,n/2,l),e.push(Mt(c,new Q(Qe(m2))));const h=new ui(s*.5,n*.22,5);h.translate(o,n+n*.1,l),e.push(Mt(h,new Q(Qe(Wr))))}return vn(e)}function y2(i){const e=new pn(.45,.55,fe(.27,.06),8,1,!1,Ut/8);e.scale(i*1.12,1,i*fe(.72,.09));const t=e.toNonIndexed();return t.computeVertexNormals(),t}function S2(i){const e=new pn(.05,.065,i,6);e.translate(0,i/2,0);const t=new ui(.09,.14,6);return t.translate(0,i+.06,0),vn([e,t])}function b2(i){return new Sn(i,.07,.05)}function kp(){const i=new pn(.06,.08,1.7,6);i.translate(0,.85,0);const e=new pn(.22,.22,.4,8,1,!0);e.translate(0,1.75,0);const t=new ui(.27,.22,8);t.translate(0,2.06,0);const n=new ui(.04,.14,5);return n.translate(0,2.24,0),vn([i,e,t,n])}function T2(){const i=[],e=new Sn(2.6,1.9,2.2);e.translate(0,.95,0),i.push(Mt(e,new Q(Qe(us))));const t=new Sn(.62,1.05,.12);t.translate(0,.56,1.12),i.push(Mt(t,new Q(xf[2])));const n=new ui(1.95,.85,4);n.rotateY(Ut/4),n.translate(0,1.9+.42,0),i.push(Mt(n,new Q(Qe(vf))));const s=new ui(.1,.3,5);s.translate(0,1.9+.85+.15,0),i.push(Mt(s,new Q(Qe(Wr))));for(const a of[-1,1]){const o=new pn(.14,.16,2,8);o.translate(a*1,1,1.05),i.push(Mt(o,new Q(Qe(us))))}const r=new Sn(2,.14,.5);return r.translate(0,.07,1.5),i.push(Mt(r,new Q(Qe(us)))),vn(i)}function w2(i){const e=new pn(i*.05,i*.09,i*.62,6);e.translate(0,i*.31,0);const t=e.attributes.position;for(let o=0;o<t.count;o++){const c=t.getY(o)/i*.3;t.setX(o,t.getX(o)+c)}t.needsUpdate=!0;const n=[Mt(e,new Q(Qe(hr)))],s=new ui(i*.13,i*.1,7);s.translate(0,i*.05,0),n.push(Mt(s,new Q(Qe(hr))));const r=5+mr(Je()*3),a=[];for(let o=0;o<r;o++){const l=i*fe(.22,.08),c=new Mc(Math.max(.26,l),0),h=zt*o/r+Je()*.6,u=i*fe(.16,.07),f=new I(Zn(h)*u+i*.18,i*fe(.8,.14),Cn(h)*u);c.translate(f.x,f.y,f.z),a.push(f);const d=new Q(Qe(Mf));o%4===0&&d.lerp(new Q(Wr[0]),.4),n.push(Mt(c,d))}for(let o=0;o<Math.min(3,a.length);o++){const l=a[mr(Je()*a.length)],c=new I(i*.05,i*.62,0),h=l.clone().multiplyScalar(.72),u=Math.max(.1,c.distanceTo(h)),f=new pn(.02,i*.045,u,5);f.translate(0,u/2,0);const d=h.clone().sub(c).normalize();f.applyQuaternion(new Gt().setFromUnitVectors(new I(0,1,0),d)),f.translate(c.x,c.y,c.z),n.push(Mt(f,new Q(Qe(hr))))}return vn(n)}function E2(i){const e=new pn(i*.035,i*.075,i*.58,6);e.translate(0,i*.29,0);const t=e.attributes.position;for(let r=0;r<t.count;r++){const a=t.getY(r);t.setX(r,t.getX(r)+a/i*.22),t.setZ(r,t.getZ(r)+a/i*.14)}t.needsUpdate=!0;const n=[Mt(e,new Q(Qe(hr)))],s=5+mr(Je()*3);for(let r=0;r<s;r++){const a=i*fe(.32,.1),o=new pn(.012,i*.028,a,5);o.translate(0,a/2,0),o.rotateZ(fe(1,.35)),o.rotateY(Je()*zt),o.translate(i*.1,i*fe(.56,.1),0),n.push(Mt(o,new Q(Qe(hr))))}return vn(n)}function A2(i){const e=new ra;e.moveTo(0,i),e.quadraticCurveTo(i*.7,i*.3,0,-i),e.quadraticCurveTo(-i*.7,i*.3,0,i);const t=new yc(e,4);return t.rotateX(-Ut/2),t}function bh(i){const e=i*.22,t=new ra;return t.moveTo(-e*.3,0),t.quadraticCurveTo(e*.6,i*.3,-e*.2,i*.55),t.quadraticCurveTo(e*.5,i*.8,0,i),t.quadraticCurveTo(-e*.6,i*.8,-e*.1,i*.55),t.quadraticCurveTo(e*.4,i*.3,-e*.3,0),t.closePath(),new yc(t)}function R2(){const i=new Wi,e=x2(),t=new Pt(new kn(Qs*2,Qs*2),new _n({color:xf[0]}));t.rotation.x=-Ut/2,t.position.y=-.02,i.add(t);const n=new Pt(new kn(52,52),new _n({map:e}));n.rotation.x=-Ut/2,i.add(n);const s=[],r=[],a=[],o=[];for(let U=0;U<8;U++){const z=U*Ut/4,C=U%2?15:9.4;for(let k=-1;k<=1;k++){const G=C*Zn(z)+k*1.23,B=C*Cn(z)+k*.24;if(k===0){const ne=U%3,X=ne===0?Np(fe(1.15,.12)):ne===1?Dp(fe(1.3,.15)):Up();s.push(Ct(Mt(X,new Q(Qe(us))),G,0,B,-.3,0,fe(0,.17)));const K=fl(G+.5,.28,B+.4,1.7);r.push(K.halo),a.push(K.core),s.push(Ct(Ra(),G+.5,.045,B+.4))}else Je()<.3?s.push(Ct(Op(fe(.62,.1)),G,0,B,Je()*zt)):s.push(Ct(Mt(Ip(.72,.75),new Q(Qe(us))),G,0,B,-.3,0,fe(0,.17)));s.push(Ct(Mt(new Sn(.92,.14,.62),new Q(Qe([5392491,4602462]))),G,.07,B,-.3)),k!==0&&Je()<.2&&s.push(Ct(Fp(),G,.02,B+fe(0,.3),Je()*zt))}}const l=1.1;for(const U of["x","z"])for(const z of[-1,1])for(let C=-_i;C<=_i;C+=l){const k=fe(1.05,.2);if(Je()<.08)continue;const B=U==="x"?z*_i:C,ne=U==="x"?C:z*_i;s.push(Ct(Mt(y2(k),new Q(Qe(us))),B+fe(0,.08),fe(.1,.03),ne+fe(0,.08),fe(U==="x"?Ut/2:0,.15)))}for(let U=0;U<34;U++){const z=mr(Je()*4),C=fe(0,_i-1),k=fe(_i+4.5,3.2);let G=0,B=0;z===0?(G=k,B=C):z===1?(G=-k,B=C):z===2?(G=C,B=k):(G=C,B=-k);const ne=fe(0,.18),X=Je();if(X<.3){const K=fe(.9,.3);s.push(Ct(Mt(Np(K),new Q(Qe(vf))),G,0,B,Je()*zt,0,ne))}else if(X<.54){const K=fe(1.1,.35);s.push(Ct(Mt(Ip(fe(.6,.15),K),new Q(Qe(us))),G,0,B,Je()*zt,0,ne))}else X<.72?s.push(Ct(Mt(Dp(fe(1.2,.3)),new Q(Qe(us))),G,0,B,Je()*zt,0,ne)):X<.86?s.push(Ct(Mt(Up(),new Q(Qe(Tu))),G,0,B,Je()*zt)):s.push(Ct(Op(fe(.7,.15)),G,0,B,Je()*zt));Je()<.12&&s.push(Ct(Fp(),G+fe(0,.4),.02,B+fe(0,.4),Je()*zt)),Je()<.1&&s.push(Ct(Ra(),G+fe(.4,.15),.02,B+fe(.4,.15))),Je()<.18&&o.push(Ct(Mt(bh(fe(.6,.2)),new Q(Qe(yh))),G,.02,B,Je()*zt))}const c=[],h=[],u=_i+1.4;for(const U of["x","z"])for(const z of[-1,1]){const C=fe(0,3);let k;for(let G=-_i;G<=_i;G+=1.9){const B=Math.abs(G-C)<1.6,ne=U==="x"?z*u:G,X=U==="x"?G:z*u,K=fe(1.25,.18),se=fe(0,.12),Ce=fe(0,.12);B||(c.push(Ct(Mt(S2(K),new Q(Qe(hr))),ne,0,X,0,se,Ce)),Je()<.12&&o.push(Ct(Mt(bh(K*.85),new Q(Qe(yh))),ne,0,X,Je()*zt)));const Ue=new I(ne,K*.55,X);if(k&&!B&&Je()>.15){const Z=k.clone().add(Ue).multiplyScalar(.5),Se=k.distanceTo(Ue),Le=Math.atan2(Ue.z-k.z,Ue.x-k.x);c.push(Ct(Mt(b2(Se),new Q(Qe(hr))),Z.x,Z.y,Z.z,-Le,0,fe(0,.1)))}if(k=B?void 0:Ue,!B&&Je()<.09){h.push(Ct(Mt(kp(),new Q(Qe(Wr))),ne,0,X));const Z=fl(ne,1.85,X,3);r.push(Z.halo),a.push(Z.core)}}}Sh(i,c,new Ns({vertexColors:!0,roughness:.9,metalness:.05}));const f=Ut*1.5+fe(0,.25),d=_i+11,p=Zn(f)*d,_=Cn(f)*d;s.push(Ct(T2(),p,0,_,f+Ut/2));for(const U of[-1,1]){const z=p+Zn(f+Ut/2)*U*1.6,C=_+Cn(f+Ut/2)*U*1.6;s.push(Ct(Ra(),z,.1,C));const k=fl(z,.3,C,1.4);r.push(k.halo),a.push(k.core)}const m=v2(),g=M2();h.length===0&&h.push(Ct(Mt(kp(),new Q(Qe(Wr))),_i+1.4,0,0));const v=new Pt(vn(h),new Ns({vertexColors:!0,roughness:.4,metalness:.4,emissive:new Q(Wr[0]),emissiveIntensity:.3}));i.add(v);const S=[],M=60;for(let U=0;U<M;U++){const z=Je()*zt,C=Cn(z)>.2,k=C?30:23,G=C?18:24,B=fe(k+G/2,G/2),ne=Zn(z)*B,X=Cn(z)*B;if(Math.abs(ne)>Qs-4||Math.abs(X)>Qs-4)continue;const K=fe(4.2,1.1);S.push(Ct(Je()<.18?E2(K):w2(K),ne,0,X,Je()*zt))}Sh(i,S,new Ns({vertexColors:!0,roughness:1}));const w=[];for(let U=0;U<320;U++){const z=5+Je()*(Qs-5),C=Je()*zt;w.push(Ct(Mt(A2(fe(.16,.07)),new Q(Qe(Mf))),Zn(C)*z,.006,Cn(C)*z,Je()*zt))}const E=new Pt(vn(w),new Ns({vertexColors:!0,roughness:1,side:Kn,polygonOffset:!0,polygonOffsetFactor:-1}));i.add(E),o.length===0&&o.push(Ct(Mt(bh(.6),new Q(Qe(yh))),Qs,0,Qs));const x=new Pt(vn(o),new Ns({vertexColors:!0,roughness:1,side:Kn}));i.add(x);const b=new Pt(new kn(13,13),new _n({map:Pp(5),transparent:!0,depthWrite:!1}));b.rotation.x=-Ut/2,b.position.y=.004,b.renderOrder=-1,i.add(b);const L=new Pt(new kn(6,6),new _n({map:Pp(6),transparent:!0,depthWrite:!1}));L.rotation.x=-Ut/2,L.rotation.z=Ut/5,L.position.set(-10,.004,9),L.renderOrder=-1,i.add(L);for(let U=0;U<5;U++){const z=-Ut/2+U*zt/5,C=Zn(z)*2.34,k=Cn(z)*2.34;s.push(Ct(Ra(),C,0,k));const G=fl(C,.05,k,.9);r.push(G.halo),a.push(G.core)}for(let U=0;U<6;U+=2){const z=-Ut/2+U*zt/6+Ut/5,C=-10+Zn(z)*1.08,k=9+Cn(z)*1.08;s.push(Ct(Ra(),C,0,k))}Sh(i,s,new df({vertexColors:!0}));const R=new Pt(vn(r),new _n({map:m,transparent:!0,opacity:.66,depthWrite:!1,blending:so}));i.add(R);const D=new Pt(vn(a),new _n({map:g,transparent:!0,depthWrite:!1,blending:so}));return i.add(D),i}const Yl=5.2,dl=Yl/2,Bp=512,Dm=new wi(Bp,Bp,{colorSpace:Xt}),pl=new Ao(-dl,dl,dl,-dl,.1,120),Um=new Ai({uniforms:{figure:{value:Dm.texture},pixel:{value:0},moon:{value:new Q("#ffdb9b")}},vertexShader:`varying vec2 vUv;
    void main() {
      vUv = uv;
      vec4 center = modelViewMatrix * vec4(0., 0., 0., 1.);
      gl_Position = projectionMatrix * (center + vec4(position.xy, 0., 0.));
    }`,fragmentShader:`varying vec2 vUv;
    uniform sampler2D figure;
    uniform float pixel;
    uniform vec3 moon;
    void main(){
      vec2 d = vec2(0.25, -0.25) * pixel;
      vec4 s = (texture2D(figure, vUv + d.xx) + texture2D(figure, vUv + d.xy)
              + texture2D(figure, vUv + d.yx) + texture2D(figure, vUv + d.yy)) * 0.25;
      float top = texture2D(figure, vUv + vec2(0.004, -0.006)).a;
      float edge = max(texture2D(figure, vUv + vec2(-0.004, -0.002)).a,
                       texture2D(figure, vUv + vec2(0., 0.003)).a);
      float rim = max(0.82 * top, 0.42 * edge) * (1. - s.a);
      float coverage = s.a + rim;
      if (coverage == 0.) discard;
      // Filtering the transparent target gives premultiplied linear color. Convert
      // to straight alpha before the canvas color transform and normal blending.
      gl_FragColor = vec4((s.rgb + moon * rim) / coverage, coverage);
      #include <colorspace_fragment>
    }`,transparent:!0,depthWrite:!1,depthTest:!1}),$i=new Pt(new kn(Yl,Yl),Um);$i.renderOrder=10;$i.frustumCulled=!1;function C2(i,e,t,n,s){$i.position.copy(n.position),$i.position.y+=1.35,pl.quaternion.copy(t.quaternion),pl.position.set(0,0,44).applyQuaternion(pl.quaternion).add($i.position),Um.uniforms.pixel.value=1/(s*Yl),i.setRenderTarget(Dm),i.setClearAlpha(0),i.render(e,pl),i.setClearAlpha(1),i.setRenderTarget(null)}const Mo=3900,Mi=240,Kl=1.34,yo=1.45,So=1.18,Ti=1.12,bo=.54,Bi=1.2,yf=.29,Om=yf+.16,zp=2.4,Sf=1.15,L2=[["seals","charge"],["wheel","charge","seals"],["charge","wheel","seals","wheel"]];class Gp{phase=1;transition=0;pattern="approach";age=0;casts=0;sequence=0;cooldown=1.6;hitByCharge=!1;seals=Array.from({length:6},()=>({x:0,z:0}));sealTime=0;sealBurst=-1/0;embers=Array.from({length:18},()=>({x:0,z:0,vx:0,vz:0,active:!1}));lane={x:0,z:0,dx:0,dz:0};wheelAngle=0;wheelCount=0;prepare(e,t,n,s){const r=L2[this.phase-1];if(this.pattern=r[this.sequence++%r.length],this.casts++,this.age=0,e.launchX=e.x,e.launchZ=e.z,this.pattern==="seals"){this.sealTime=yo;const a=Math.atan2(-n,-t);for(let o=0;o<this.seals.length;o++){const l=a+o*Math.PI/3;this.seals[o].x=t+(o?Math.cos(l)*3.9:0),this.seals[o].z=n+(o?Math.sin(l)*3.9:0)}}else if(this.pattern==="charge"){this.hitByCharge=!1;const a=this.lane;a.x=e.x,a.z=e.z;const o=Math.atan2(n-e.z,t-e.x),l=t+Math.cos(o)*3.3,c=n+Math.sin(o)*3.3;a.dx=Math.max(-s,Math.min(s,l))-e.x,a.dz=Math.max(-s,Math.min(s,c))-e.z}else{const a=Math.atan2(n-e.z,t-e.x),o=this.phase===2?14:18;this.wheelAngle=a,this.wheelCount=o;const l=this.phase===2?5.2:6.1;for(let c=0;c<o;c++){const h=this.embers[c],u=a+c*Math.PI*2/o;h.x=e.x,h.z=e.z,h.vx=Math.cos(u)*l,h.vz=Math.sin(u)*l,h.active=c!==2&&c!==o-2}}}rest(){this.pattern="approach",this.cooldown=this.phase===3?1.05:1.55,this.age=0}update(e,t,n,s,r,a){const o=e.hp>Mo*2/3?1:e.hp>Mo/3?2:3;if(this.phase!==o){this.phase=o,this.transition=Sf,this.sequence=0,this.sealTime=0;for(const u of this.embers)u.active=!1;this.rest(),this.cooldown=.2}if(this.transition>0)return this.transition=Math.max(0,this.transition-s),null;this.age+=s;const l=t-e.x,c=n-e.z,h=Math.hypot(l,c);if(this.pattern==="approach"){if(this.cooldown-=s,h>3.15){const u=Math.min(11,2.6+Math.max(0,h-3.8)*2.65);e.x+=s*u*l/h,e.z+=s*u*c/h}this.cooldown<=0&&h<=6.1&&this.prepare(e,t,n,a)}else if(this.pattern==="seals"){if(this.sealTime=Math.max(0,yo-this.age),!this.sealTime){this.sealBurst=r,this.rest();for(const u of this.seals)if((u.x-t)**2+(u.z-n)**2<Kl**2)return"Royal barrage"}}else if(this.pattern==="charge"){if(this.age<Ti)return null;const u=Math.min(1,(this.age-Ti)/bo),f=this.lane;return e.x=f.x+u*f.dx,e.z=f.z+u*f.dz,u===1&&this.rest(),!this.hitByCharge&&(e.x-t)**2+(e.z-n)**2<So**2?(this.hitByCharge=!0,"Royal charge"):null}else if(this.age>=Bi){let u=!1;for(const f of this.embers)f.active&&(f.x+=f.vx*s,f.z+=f.vz*s,(f.x-t)**2+(f.z-n)**2<Om**2&&(f.active=!1,u=!0));if(this.age>=Bi+2.46){for(const f of this.embers)f.active=!1;this.rest()}if(u)return"Cinder wheel"}return h<So?"Hollow King":null}}const Al=new Ai({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{distanceLeft:{value:0},radius:{value:So},charge:{value:0},age:{value:0}},vertexShader:`varying vec2 lane;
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
    }`}),ps=new Pt(new kn(1,1).rotateX(-Math.PI/2),Al);ps.renderOrder=1;function P2(i){const{x:e,z:t,dx:n,dz:s}=i.lane,r=Math.max(0,(i.age-Ti)/bo),a=Math.hypot(n,s)*(1-r),o=(1+r)*.5;ps.position.set(e+n*o,.018,t+s*o),ps.rotation.y=-Math.atan2(s,n),ps.scale.set(a+2*So,1,2*So),Al.uniforms.distanceLeft.value=a,Al.uniforms.age.value=i.age,Al.uniforms.charge.value=Math.min(1,i.age/Ti)}const Fm=new oe,km=new oe,Bm={value:0},I2=new We,N2=new Ai({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{player:{value:Fm},spin:{value:km},charge:Bm,radius:{value:Kl}},vertexShader:`uniform vec2 player, spin;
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
    }`});class D2 extends jr{constructor(e){super(new kn(2*Kl,2*Kl).rotateX(-Math.PI/2),N2,e),this.visible=!1,this.frustumCulled=!1,this.renderOrder=1}frame(e){const{sealTime:t,seals:n}=e.crown;if(!t||e.bossDefeated){this.visible=!1;return}if(!this.visible){for(let s=0;s<n.length;s++)this.setMatrixAt(s,I2.makeTranslation(n[s].x,.018,n[s].z));this.instanceMatrix.needsUpdate=!0,this.visible=!0}Bm.value=1-t/yo,km.set(Math.cos(t),Math.sin(t)),Fm.set(e.x,e.z)}}const Ec=300,zm=2.5,it=1/60,dn=18,Xn=384,wu=.29,qa=40,Rl=2.2,Ps=90,Jl=30,U2=.32,Eu=1.75,O2=5.6,gn={slice:["Crescent Slice","Replace the third bolt with a wide, piercing slice.",1],volley:["Split Star","Add two angled shots to every bolt cast.",2],pierce:["Ghostlight","Each bolt passes through one more enemy.",3],force:["Starfire","Add 8 damage to bolts, slices and Starfall.",4],magnet:["Moonpull","Attract crystals from 2 units farther away.",3],boots:["Nightstep","Gain 10% of base movement speed.",3],ricochet:["Star Skip","Bolts jump to a nearby enemy after their last hit.",2],return:["Moonrise","Your slice returns to you, striking enemies again.",1],meteor:["Starfall","Every third cast marks the target’s ground for a delayed star strike.",1],ward:["Rose Ward","Restore 25 HP and block one hit.",5],eclipse:["Eclipse","Catch a returning slice to spin twin blades around you.",1],loom:["Star Loom","Bend volleys inward and chain lightning through the pack.",1],nova:["Supernova","Starfall pulls enemies in, then explodes a second time.",1]},Hp=Object.keys(gn),Bn={eclipse:["slice","return"],loom:["volley","pierce"],nova:["meteor","force"]},Ql=Object.keys(Bn),bf=7,Au=2.55,Cl=1.28,Ru=4.45,ar=1.18,Gm=.46,Vp=.21,F2=16,Tf=96,Rn=3,jl=1.2,Hm=1.45,Za=.22,Br=.72,Vm=2.25,Et=4,fn=5,Ln=6,ec=.83,tc=.72,wf=1.45,Wm=.68,Xm=.34,nc=.57,Cu=1.1,ml=8.8,gl=12,js=[.39,.34,.61,1.05,.55,.42,.52],k2=[18,12,60,Mo,104,58,156],B2=[1.26,2.68,.91,0,2.04,1.58,1.2],z2=["Wisp","Bat","Pumpkin knight","Hollow King","Briar ram","Thorn archer","Bell cantor"],G2=[[32,Et],[49,Et],[65,fn],[77,fn,Et],[96,Ln],[107,fn,fn],[123,Et,Ln],[133,Et,Et],[151,fn,Ln],[160,Et,fn],[171,Et,Et],[185,fn,fn,Ln],[195,Et,fn,Et],[203,Ln,Et],[215,Et,fn,Ln],[222,Et,Et]],Wp=[24,54,84,114,147,178,208,225],Th=[12,15,25],$m=1.6,as=Math.ceil(2*dn/$m)+1;function Di(i){return Math.max(0,Math.min(as-1,Math.floor((i+dn)/$m)))}function si(i){return Math.min(dn,Math.max(-dn,i))}class H2{x=0;z=0;kind=0;hp=0;hit=0;dying=0;pushX=0;pushZ=0;next=-1;warning=0;markX=0;markZ=0;launchX=0;launchZ=0;burst=-1/0;cooldown=0;flight=0;intent=0;dash=0;released=-1/0;silenced=-1/0;originX=0;originZ=0;aimX=0;aimZ=0}class V2{trailX=new Float32Array(12);trailZ=new Float32Array(12);samples=0;retired=-1/0;heading=0;launchX=0;launchZ=0;anchored=!1;struck=new Uint8Array(Xn);pierces=0;skips=0;returning=!1;guided=!1;woven=!1;flare=!1;seed=!1;conduct=!1;aimX=0;aimZ=0;x=0;z=0;angle=0;age=0;kind="bolt";id=0}class W2{kind="bolt";count=1;angle=0;x=0;z=0;amount=0;age=1;killed=!1}class X2{witch="luna";flare={x:0,z:0,age:1/0};blooms=Array.from({length:2},()=>({x:0,z:0,ticks:Ps}));crystals=[];choices=[];ranks={slice:0,volley:0,pierce:0,force:0,magnet:0,boots:0,ward:0,ricochet:0,return:0,meteor:0,eclipse:0,loom:0,nova:0};evolution;evolvedAt=-1/0;focus;orbit={age:1/0,angle:0,x:0,z:0};cut=new Uint8Array(Xn);links=Array.from({length:5},()=>({x:0,z:0,toX:0,toZ:0,age:1/0}));linked=new Uint8Array(Xn);crown=new Gp;nextChoice=0;boss;bossDefeated=!1;surge=0;flightDirection=0;flightGap=0;flightOrigin=0;flightWarning=0;nextSurge=0;nextCourt=0;nextIntent=0;thorns=Array.from({length:8},()=>({x:0,z:0,vx:0,vz:0,life:0}));signal=0;signalKind=0;introduction=0;introducedAt=-1/0;sweepTime=0;star={x:0,z:0,age:1/0,nova:!1};grace=0;triumph=0;lastWound="";lastCast;collected=0;hits=0;shields=0;level=1;xp=0;get required(){return this.level===F2?0:3+(this.level-1)*5}foes=Array.from({length:Xn},()=>new H2);shots=Array.from({length:16},()=>new V2);impacts=Array.from({length:96},()=>new W2);heads=new Int16Array(as*as);impactIndex=0;serial=0;spawnCredit=0;target;seed=0;tick=0;hp=100;x=0;z=0;kills=0;hurt=0;angle=0;moving=!1;casting=!1;get time(){return this.tick*it}get releaseIn(){return Th[this.attack]-this.tick%qa}get attack(){return Math.floor(this.tick/qa)%3}get ended(){return this.bossDefeated?this.triumph>=zm:this.hp===0||this.tick>=Ec*60}reset(e,t="luna"){this.witch=t,this.flare.age=1/0;for(const n of this.blooms)n.ticks=Ps;this.seed=e,this.star.nova=!1,this.focus=this.evolution=void 0,this.evolvedAt=-1/0,this.orbit.age=1/0;for(const n of this.links)n.age=1/0;this.boss=void 0,this.bossDefeated=!1,this.star.age=1/0,this.grace=0,this.nextChoice=0,this.triumph=0,this.crown=new Gp,this.lastWound="",this.flightWarning=0,this.nextCourt=this.nextIntent=this.signal=this.signalKind=this.introduction=0,this.introducedAt=-1/0;for(const n of this.thorns)n.life=0;this.surge=this.nextSurge=this.sweepTime=0,this.lastCast=void 0,this.collected=this.hits=0,this.level=1,this.xp=this.shields=this.crystals.length=this.choices.length=0;for(const n of Hp)this.ranks[n]=0;this.tick=this.x=this.z=this.kills=this.hurt=this.spawnCredit=0,this.hp=100,this.angle=0,this.moving=this.casting=!1,this.target=void 0;for(const n of this.foes)n.hp=n.dying=n.warning=n.intent=n.dash=0,n.burst=n.released=n.silenced=-1/0;for(const n of this.shots)n.id=n.samples=0,n.flare=n.seed=!1,n.retired=-1/0;for(const n of this.impacts)n.age=1;for(let n=0;n<8;n++)this.spawn(5.4+this.random()*3.5,(n+.3)*Math.PI/4)}random(){return this.seed=Math.imul(1664525,this.seed)+1013904223>>>0,this.seed/4294967296}levelUp(){if(this.tick<this.nextChoice||!this.required||this.xp<this.required||this.ended)return;this.xp-=this.required,this.level++,this.required||(this.crystals.length=this.xp=0);const e=Hp.filter(t=>!(t in Bn)&&this.ranks[t]<gn[t][2]&&(t!=="return"||this.ranks.slice>0));if(this.level===2&&this.choices.push(...e.splice(e.indexOf("slice"),1)),this.level===4&&e.includes("return")&&this.choices.push(...e.splice(e.indexOf("return"),1)),!this.evolution){if(this.level>=bf)for(const t of Ql)Bn[t].every(n=>this.ranks[n]===gn[n][2])&&this.choices.push(t);this.focus&&this.choices.length<3&&e.includes(this.focus)&&this.choices.push(...e.splice(e.indexOf(this.focus),1))}for(;e.length&&this.choices.length<3;)this.choices.push(...e.splice(Math.floor(this.random()*e.length),1))}choose(e){if(this.choices.includes(e)){if(this.ranks[e]++,this.focus=void 0,e in Bn)this.evolution=e,this.evolvedAt=this.time;else if(!this.evolution)for(const t of Ql){const n=Bn[t];n.includes(e)&&(this.focus=n.find(s=>this.ranks[s]<gn[s][2]))}this.grace=.45,e==="ward"&&(this.hp=Math.min(100,this.hp+25),this.shields++),this.choices.length=0,this.nextChoice=this.tick+4/it}}collect(){const e=this.sweepTime>0?1/0:4+this.ranks.magnet*2;this.sweepTime=Math.max(0,this.sweepTime-it);for(let t=this.crystals.length-1;t>=0;t--){const n=this.crystals[t],s=this.x-n.x,r=this.z-n.z,a=s*s+r*r;if(!(a>e*e))if(a<.25){this.xp+=n.value,this.collected++;const o=this.crystals.pop();t<this.crystals.length&&(this.crystals[t]=o)}else{const o=Math.min(1,it*(this.sweepTime>0?32:15)/Math.sqrt(a));n.x+=s*o,n.z+=r*o}}this.levelUp()}hurtPlayer(e,t){this.grace>0||(this.shields?this.shields--:(this.hp=Math.max(0,this.hp-e),this.lastWound=t),this.hurt=.85)}spawn(e,t,n){const s=n===Rn?Xn-1:this.foes.findIndex($2);if(s===Xn-1&&n!==Rn||s<0)return;const r=this.foes[s],a=this.random();r.kind=n??(this.time>38&&a<.14?2:this.time>14&&a>.76?1:0),n===Rn&&(this.boss=r);const o=e*Math.sin(t),l=e*Math.cos(t);r.x=si(this.x+(Math.abs(this.x+o)>dn?-o:o)),r.z=si(this.z+(Math.abs(this.z+l)>dn?-l:l)),r.hp=k2[r.kind],r.warning=0,r.burst=r.released=r.silenced=-1/0,r.intent=r.dash=0,r.cooldown=r.kind>=Et?.28:2,r.hit=r.pushX=r.pushZ=0;for(const c of this.shots)c.id&&(c.struck[s]=0);return r.flight=0,this.cut[s]=0,r}damage(e,t,n,s,r){if(e.kind===Rn&&this.crown.transition>0)return;if(this.hits++,e.hp=Math.max(0,e.hp-t),e.hit=1,s&&(e.pushX=s*Math.sin(n),e.pushZ=s*Math.cos(n)),e.kind===Rn&&e.hp){const o=this.impacts[(this.impactIndex+this.impacts.length-1)%this.impacts.length];if(o.age<=.075&&o.kind===r){o.amount+=t;return}}const a=this.impacts[(this.impactIndex+this.impacts.length-1)%this.impacts.length];if(r==="meteor"&&a.kind===r&&a.age===0)a.count++,a.killed||=!e.hp;else{const o=this.impacts[this.impactIndex++%this.impacts.length];o.age=0,o.count=1,o.x=r==="meteor"?this.star.x:e.x,o.z=r==="meteor"?this.star.z:e.z,o.amount=t,o.angle=n,o.kind=r,o.killed=!e.hp}if(!e.hp){if(e.dying=wu,e.kind===Ln&&e.intent>0&&(e.silenced=this.time),this.kills++,e.kind===Rn){this.bossDefeated=!0,this.crown.sealTime=0,this.crown.pattern="approach",this.casting=this.moving=!1,this.star.age=1/0,this.crystals.length=0;return}this.required&&this.drop(e.x,e.z,e.kind===Ln?5:e.kind===2||e.kind>=Et?3:1)}}drop(e,t,n){let s=this.crystals.length>=Tf?1/0:1.5625,r;for(const a of this.crystals){const o=(a.x-e)**2+(a.z-t)**2;o<s&&(r=a,s=o)}if(!r){this.crystals.push({x:e,z:t,value:n});return}r.value+=n,r.x+=(e-r.x)*n/r.value,r.z+=(t-r.z)*n/r.value}fire(e,t,n=0){const s=this.shots.find(q2);s&&(s.id=++this.serial,s.struck.fill(0),s.pierces=this.ranks.pierce,s.skips=this.ranks.ricochet,s.returning=!1,s.woven=e==="bolt"&&this.evolution==="loom",s.flare=this.witch==="ember"&&n===0&&this.attack===2,s.seed=this.witch==="fern"&&n===0&&this.attack===1,s.guided=s.woven&&n<2&&!!this.target,s.conduct=s.woven&&n===0,s.guided&&this.target&&(s.aimX=this.target.x,s.aimZ=this.target.z),this.lastCast=e,s.age=0,s.kind=e,s.x=this.x,s.z=this.z,s.angle=t,s.samples=0,s.heading=t,s.anchored=!1)}redirect(e){let t=30.25,n;for(let s=0;s<Xn;s++){const r=this.foes[s];if(!r.hp||e.struck[s])continue;const a=(r.x-e.x)**2+(r.z-e.z)**2;a<t&&(t=a,n=r)}return n?(e.skips--,e.angle=Math.atan2(n.x-e.x,n.z-e.z),!0):!1}lightning(e){this.linked.fill(0);let t=e;for(const n of this.links){let s=23.04,r=-1;for(let o=0;o<Xn;o++){const l=this.foes[o];if(!l.hp||l===e||this.linked[o])continue;const c=(l.x-t.x)**2+(l.z-t.z)**2;c<s&&(r=o,s=c)}if(r<0)return;const a=this.foes[r];this.linked[r]=1,n.age=0,n.x=t.x,n.z=t.z,n.toX=a.x,n.toZ=a.z,this.damage(a,18+4*this.ranks.force,Math.atan2(a.x-t.x,a.z-t.z),3,"arc"),t=a}}spinBlades(){const e=this.orbit;if(e.age>=Cl)return;const t=Cl/2;e.age<t&&e.age+it>=t&&this.cut.fill(0),e.age+=it,e.angle+=it*2*Math.PI/Cl,e.x=Au*Math.sin(e.angle),e.z=Au*Math.cos(e.angle);for(let n=0;n<Xn;n++){const s=this.foes[n];if(!s.hp||this.cut[n])continue;const r=s.x-this.x,a=s.z-this.z;if(r*r+a*a>25)continue;const o=(.97+js[s.kind])**2;(r-e.x)**2+(a-e.z)**2>o&&(r+e.x)**2+(a+e.z)**2>o||(this.cut[n]=1,this.damage(s,28+4*this.ranks.force,Math.atan2(r,a),5,"slice"))}}plant(e){const t=this.blooms[0].ticks>=Ps?this.blooms[0]:this.blooms[1];t.x=e.x,t.z=e.z,t.ticks=0}brambles(){for(const e of this.blooms)if(!(e.ticks>=Ps)&&(e.ticks++,e.ticks%Jl===Jl/2))for(const t of this.foes){if(!t.hp)continue;const n=t.x-e.x,s=t.z-e.z;n*n+s*s<=Rl*Rl&&this.damage(t,7+this.ranks.force,Math.atan2(n,s),0,"bloom")}}ignite(e){this.flare.x=e.x,this.flare.z=e.z,this.flare.age=0;for(const t of this.foes){if(!t.hp||t===e)continue;const n=t.x-e.x,s=t.z-e.z;n*n+s*s<=Eu*Eu&&this.damage(t,18+2*this.ranks.force,Math.atan2(n,s),4,"bolt")}}advance(e){const t=e.kind==="slice";e.age+=it;const n=e.samples++%e.trailX.length;e.trailX[n]=e.x,e.trailZ[n]=e.z;const s=t?1.32:.2;if(t&&this.ranks.return&&e.age>=.51){e.returning||(e.returning=!0,e.struck.fill(0));const h=this.x-e.x,u=this.z-e.z;if(h*h+u*u<.16){this.evolution==="eclipse"&&(this.orbit.age=0,this.orbit.angle=e.angle,this.cut.fill(0)),e.id=0;return}e.angle=Math.atan2(h,u)}if(e.guided&&e.age>.09&&e.age<.38){const h=e.aimX-e.x,u=e.aimZ-e.z,f=Math.atan2(h,u)-e.angle;Math.cos(f)>0?e.angle+=Math.max(-.087,Math.min(.087,Math.atan2(Math.sin(f),Math.cos(f)))):e.guided=!1}const r=e.angle-e.heading;e.heading+=Math.atan2(Math.sin(r),Math.cos(r))*(t?.36:1);const a=it*(t&&!e.returning?13:20);e.x+=Math.sin(e.angle)*a,e.z+=Math.cos(e.angle)*a;const o=s+js[Rn],l=Di(e.x+o),c=Di(e.z+o);for(let h=Di(e.z-o);h<=c;h++)for(let u=Di(e.x-o);u<=l;u++){let f=this.heads[h*as+u];for(;f!==-1;){const d=f,p=this.foes[d];if(f=p.next,!p.hp||e.struck[d])continue;const _=p.x-e.x,m=p.z-e.z,g=s+js[p.kind];if(_*_+m*m>g*g)continue;e.struck[d]=1,e.guided=!1,e.conduct&&(e.conduct=!1,this.lightning(p));let v=(t?24:this.witch==="luna"?18:15)+8*this.ranks.force;if(e.seed&&(e.seed=!1,this.plant(p)),e.flare&&(e.flare=!1,v+=12,this.ignite(p)),this.damage(p,v,e.angle,6,e.kind),!t){if(e.pierces>0){e.pierces--;continue}if(e.skips&&e.age<.94&&this.redirect(e))return;e.id=0;return}}}e.age>=(e.returning?1.52:.96)&&(e.id=0)}starfall(){const e=this.star,t=e.nova;if(e.age>(t?ar:Br)+.5)return;const n=e.age;e.age+=it;const s=t&&e.age<Br,r=t&&n<ar&&e.age>=ar;if(!(!s&&!r&&!(n<Br&&e.age>=Br)))for(const a of this.foes){if(!a.hp)continue;const o=a.x-e.x,l=a.z-e.z,c=o*o+l*l;s?a.kind!==Rn&&!a.flight&&c<Ru**2&&(a.pushX=-o*1.9,a.pushZ=-l*1.9):c<=((r?Ru:Vm)+js[a.kind])**2&&this.damage(a,(r?26:42)+8*this.ranks.force,Math.atan2(o,l),10,"meteor")}}launchBats(){const e=this.flightDirection;for(let t=-8;t<=8;t++){const n=this.flightGap+t*1.12;if(Math.abs(t)<=1||Math.abs(n)>dn)continue;const s=this.spawn(0,0,1);if(!s)break;s.x=this.flightOrigin,s.z=n,s.flight=e}}court(e,t){const n=G2[this.nextCourt];if(!n||this.tick!==n[0]*60)return;this.nextCourt++;const s=Math.atan2(e,t)+(this.random()>.5?1:-1)*1.14;for(let r=1;r<n.length;r++){const a=n[r];let o=0;for(const h of this.foes)h.hp&&h.kind===a&&o++;if(o>=2)continue;const l=a>this.introduction,c=this.spawn(l?4.1:5.25,s+(r-1)*2.4,a);c&&l&&(c.cooldown=.1,this.introduction=a,this.introducedAt=this.time)}}arrows(){for(const e of this.thorns)e.life<=0||(e.x+=e.vx*it,e.z+=e.vz*it,e.life-=it,Math.abs(e.x)>dn||Math.abs(e.z)>dn?e.life=0:(this.x-e.x)**2+(this.z-e.z)**2<Xm**2&&(e.life=0,this.hurt||this.hurtPlayer(9,"Thorn arrow")))}releaseIntent(e){if(e.released=this.time,e.kind===Et)e.dash=nc,e.cooldown=3.8;else if(e.kind===fn){for(const t of this.thorns)if(!(t.life>0)){t.x=e.x,t.z=e.z,t.vx=(e.aimX-e.x)*ml/gl,t.vz=(e.aimZ-e.z)*ml/gl,t.life=gl/ml;break}e.cooldown=3.15}else{for(let t=0;t<3;t++){const n=t*2*Math.PI/3,s=si(e.x+Math.sin(n)*Cu),r=si(e.z+Math.cos(n)*Cu);if((s-this.x)**2+(r-this.z)**2<2.25)continue;const a=this.spawn(0,0,0);if(!a)break;a.x=s,a.z=r}e.cooldown=5.2}}prepare(e,t,n,s){if(e.cooldown-=it,e.intent>0){e.intent=Math.max(0,e.intent-it),e.intent||this.releaseIntent(e);return}if(e.cooldown>0||this.time<this.nextIntent||this.flightWarning||this.time>=Mi-4||t<1.3||t>(e.kind===Ln?6:5.65))return;const r=this.time<90||e.kind===Ln?0:e.kind===Et?ec+.36:tc+t/ml,a=si(this.x+n*r)-e.x,o=si(this.z+s*r)-e.z,l=Math.sqrt(a*a+o*o);if(l<.6)return;const c=a/l,h=o/l;let u=gl;e.kind===Et&&(u=Math.min(8.5,l+2.8),c&&(u=Math.min(u,(Math.sign(c)*dn-e.x)/c)),h&&(u=Math.min(u,(Math.sign(h)*dn-e.z)/h))),e.originX=e.x,e.originZ=e.z,e.aimX=e.x+c*u,e.aimZ=e.z+h*u,e.intent=e.kind===Et?ec:e.kind===fn?tc:wf,this.nextIntent=this.time+.58,this.signalKind=e.kind,this.signal++}waves(e,t){if(this.tick===Mi*60){this.flare.age=1/0;for(const a of this.blooms)a.ticks=Ps;for(const a of this.foes)a.hp&&(a.hp=a.warning=a.intent=a.dash=0,a.dying=wu);for(const a of this.thorns)a.life=0;this.crystals.length=0;for(const a of this.impacts)a.age=1;this.hp=Math.min(100,this.hp+20),this.spawn(6.6,Math.PI,Rn)}if(this.boss||(this.arrows(),this.court(e,t),this.tick===(Mi-10)*60&&(this.sweepTime=10),this.time>=Mi-10))return;if(this.surge=Math.max(0,this.surge-it),this.flightWarning>0&&--this.flightWarning===0&&this.launchBats(),this.tick===Wp[this.nextSurge]*60)if(this.nextSurge++,this.nextSurge%2)this.flightWarning=60,this.flightDirection=this.x>0?1:-1,this.flightGap=Math.min(15,Math.max(-15,this.z+(this.random()>.5?2:-2))),this.flightOrigin=this.x-this.flightDirection*8;else{this.surge=1.7;const a=6+2*this.nextSurge,o=this.random()*Math.PI*2;for(let l=0;l<a;l++)this.spawn(9,o+l*Math.PI*2/a,0)}const n=this.nextSurge?this.time-Wp[this.nextSurge-1]:1/0,s=n>=5&&n<10||this.time>=137&&this.time<145,r=1.2+6.4*this.time/Mi;for(this.spawnCredit+=it*r*(s?.22:1);this.spawnCredit>=1;)this.spawnCredit--,this.spawn(8+this.random()*6,this.random()*Math.PI*2)}steer(e,t,n,s,r){const a=this.x-e.x,o=this.z-e.z,l=Math.sqrt(a*a+o*o)||.001;if(e.kind===Rn){const v=this.crown.update(e,this.x,this.z,it,this.time,dn);v&&!this.hurt&&this.hurtPlayer(12,v);const S=Di(e.z)*as+Di(e.x);return e.next=this.heads[S],this.heads[S]=t,l}e.kind>=Et&&this.prepare(e,l,s,r);const c=e.warning>jl-Za,h=e.kind===fn?4.25:e.kind===Ln?3.8:0;let u=c||l<h?0:B2[e.kind]*n/l;if(this.witch==="fern"&&u){for(const v of this.blooms)if(v.ticks<Ps&&(e.x-v.x)**2+(e.z-v.z)**2<=Rl**2){u*=U2;break}}let f=a*u+e.pushX,d=o*u+e.pushZ;const p=Di(e.x),_=Di(e.z);for(let v=Math.max(0,_-1);v<=Math.min(as-1,_+1);v++)for(let S=Math.max(0,p-1);S<=Math.min(as-1,p+1);S++){let M=this.heads[v*as+S];for(;M!==-1;){const w=this.foes[M];M=w.next;const E=e.x-w.x,x=e.z-w.z,b=js[e.kind]+js[w.kind]+.18,L=E*E+x*x;if(L>=b*b)continue;const R=14*(b/Math.sqrt(L+1e-4)-1);f+=E*R,d+=x*R,w.pushX-=E*R*.13,w.pushZ-=x*R*.13}}const m=e.dash>0;if(m){e.dash=Math.max(0,e.dash-it);const v=1-e.dash/nc;e.x=e.originX+(e.aimX-e.originX)*v,e.z=e.originZ+(e.aimZ-e.originZ)*v,!this.hurt&&(this.x-e.x)**2+(this.z-e.z)**2<Wm**2&&this.hurtPlayer(13,"Briar charge")}else if(e.intent)e.pushX=e.pushZ=0;else if(e.flight){if(e.x+=e.flight*it*6.4,Math.abs(e.x)>dn)return e.hp=0,1/0}else e.x=si(e.x+f*it),e.z=si(e.z+d*it);const g=Di(e.z)*as+Di(e.x);if(e.next=this.heads[g],this.heads[g]=t,c&&(e.launchX=e.x,e.launchZ=e.z),e.kind===2){if(e.cooldown-=it,e.warning>0)e.warning=Math.max(0,e.warning-it),e.warning||(e.burst=this.time),!e.warning&&!this.hurt&&(this.x-e.markX)**2+(this.z-e.markZ)**2<Hm**2&&this.hurtPlayer(12,"Pumpkin bomb");else if(l<7&&e.cooldown<=0){const v=this.time>90&&t%3===1?1.05:0;e.markX=si(this.x+s*v),e.markZ=si(this.z+r*v),e.launchX=e.x,e.launchZ=e.z,e.warning=jl,e.cooldown=6}}return!m&&!this.hurt&&l<.13+js[e.kind]&&(this.hurtPlayer(e.kind===2?7:4,e.flight?"Bat flight":z2[e.kind]),e.pushX=-a/l*14,e.pushZ=-o/l*14),l}update(e,t){if(this.ended||this.choices.length)return;if(this.bossDefeated){this.triumph+=it,this.lastCast=void 0;for(const h of this.impacts)h.age<1&&(h.age+=it);return}this.moving=e*e+t*t>.001;const n=O2*(1+.1*this.ranks.boots),s=e*n,r=t*n;this.x=si(this.x+s*it),this.z=si(this.z+r*it),this.hurt=Math.max(0,this.hurt-it),this.grace=Math.max(0,this.grace-it),this.lastCast=void 0,this.waves(s,r),this.flare.age<1&&(this.flare.age+=it);for(const h of this.links)h.age<Gm&&(h.age+=it);const a=this.time/Mi;for(const h of this.impacts)h.age<1&&(h.age+=it);this.heads.fill(-1);let o=12,l;for(let h=0;h<Xn;h++){const u=this.foes[h];if(!u.hp&&!u.dying)continue;if(u.hit=Math.max(0,u.hit-it*6),u.pushX*=.87,u.pushZ*=.87,u.dying){u.dying=Math.max(0,u.dying-it),u.x+=u.pushX*it,u.z+=u.pushZ*it;continue}const f=this.steer(u,h,1+a*.62,s,r),d=u.kind===Ln&&u.intent>0&&f<4?f*.37:f;d<o&&(o=d,l=u)}const c=this.tick%qa;if(c||(this.target=l,this.casting=!!l),this.casting&&c<=Th[this.attack]){if(this.target?.hp||(this.target=l),this.target&&(this.angle=Math.atan2(this.target.x-this.x,this.target.z-this.z)),c===Th[this.attack])if(this.attack===2&&this.ranks.meteor&&this.target&&(this.star.x=this.target.x,this.star.z=this.target.z,this.star.age=0,this.star.nova=this.evolution==="nova"),this.attack===2&&this.ranks.slice)this.fire("slice",this.angle);else{this.fire("bolt",this.angle);for(let h=1;h<=this.ranks.volley;h++)this.fire("bolt",this.angle-Vp*h,h),this.fire("bolt",this.angle+Vp*h,h)}}else!this.casting&&this.moving&&(this.angle=Math.atan2(e,t));if(this.hp){this.witch==="fern"&&this.brambles();for(const h of this.shots)h.id&&(this.advance(h),h.id||(h.retired=this.time));this.starfall(),this.spinBlades()}this.tick++,this.required&&!this.boss&&this.collect()}}function $2(i){return!i.hp&&!i.dying}function q2(i){return!i.id}const Z2=new Q(2762320),Y2=new Q(11444966),Xp=new Q(6963054),gr=new Q(15777888),_r=new Q(16770720),$p=new Q(15524560),Ca=new Q(6637186),K2=new Q(14574734),J2=new Q(14254635),wh=new Q(11887388),Ya=new Q(3352632),Q2=new I(0,1,0);function de(i,e,t,n=0,s=0,r=[0,0,0]){const a=i.clone();a.applyMatrix4(e);const o=a.attributes.position.count,l=new Float32Array(o*3),c=new Float32Array(o),h=new Float32Array(o),u=new Float32Array(o*3),f=i.attributes.position;for(let d=0;d<o;d++)l[d*3]=t.r,l[d*3+1]=t.g,l[d*3+2]=t.b,c[d]=n,h[d]=typeof s=="function"?s(f.getX(d),f.getY(d),f.getZ(d)):s,u[d*3]=r[0],u[d*3+1]=r[1],u[d*3+2]=r[2];return a.setAttribute("color",new qt(l,3)),a.setAttribute("glow",new qt(c,1)),a.setAttribute("flexWeight",new qt(h,1)),a.setAttribute("flexAxis",new qt(u,3)),a.attributes.normal||a.computeVertexNormals(),a}const Lu=new We,or=new Gt,Xi=new Gn,zi=new I,oi=new I;function pe(i,e,t,n=0,s=0,r=0,a=1,o=a,l=a){return Xi.set(n,s,r),or.setFromEuler(Xi),zi.set(i,e,t),oi.set(a,o,l),Lu.compose(zi,or,oi)}const nn=new Eo(1,8,6),yn=new Eo(1,6,4),Fn=new ui(1,1,8),ei=new pn(1,1,1,8),Qn=new Sn(1,1,1);function j2(){const i=[],e=new Q(9014757);i.push(de(nn,pe(0,1.04,0,0,0,0,.47,.46,.44),e)),i.push(de(nn,pe(0,1.06,.24,-.38,0,0,.38,.345,.28),Z2)),i.push(de(ei,pe(0,.61,0,0,0,0,.345,.53,.32),e)),i.push(de(Fn,pe(0,1.49,-.04,-.45,0,.22,.28,.37,.28),e)),i.push(de(Qn,pe(-.05,1.68,-.12,.6,0,.75,.13,.13,.13),gr,1)),i.push(de(yn,pe(0,.76,.38,0,0,0,.074,.09,.065),gr,.4));for(const t of[-1,1])i.push(de(yn,pe(.143*t,1.15,.49,0,0,0,.062,.109,.052),_r,1)),i.push(de(yn,pe(.39*t,.68,.12,.36,0,.65*t,.115,.21,.14),Y2,0,1,[1,0,0]));for(let t=0;t<5;t++){const n=t*Math.PI*2/5;i.push(de(yn,pe(.245*Math.sin(n),.385,.23*Math.cos(n),-.3,0,0,.165,.22,.16),e,0,1,[1,0,0]))}return Hs(i,!1)}function eT(){const i=[];i.push(de(nn,pe(0,.42,0,0,0,0,.26,.24,.22),Ca)),i.push(de(nn,pe(0,.72,.02,0,0,0,.22,.2,.2),Ca)),i.push(de(Fn,pe(-.14,1,-.02,0,0,-.3,.08,.26,.05),Ca)),i.push(de(Fn,pe(.14,1,-.02,0,0,.3,.08,.26,.05),Ca)),i.push(de(Fn,pe(-.14,.97,.02,0,0,-.3,.045,.16,.03),Xp)),i.push(de(Fn,pe(.14,.97,.02,0,0,.3,.045,.16,.03),Xp)),i.push(de(yn,pe(-.09,.76,.16,0,0,0,.05,.06,.04),_r,1)),i.push(de(yn,pe(.09,.76,.16,0,0,0,.05,.06,.04),_r,1)),i.push(de(Fn,pe(-.05,.6,.19,Math.PI,0,0,.02,.05,.02),$p)),i.push(de(Fn,pe(.05,.6,.19,Math.PI,0,0,.02,.05,.02),$p)),i.push(de(yn,pe(0,.56,.18,0,0,0,.045,.045,.045),gr,2));for(const e of[-1,1]){const t=new ra;t.moveTo(0,0),t.quadraticCurveTo(e*.25,.52,e*.62,.36),t.lineTo(e*.49,.02),t.quadraticCurveTo(e*.34,.13,e*.26,-.08),t.quadraticCurveTo(e*.16,.03,0,-.16);const n=new vc(t,{depth:.049,bevelEnabled:!1,curveSegments:4}),s=new Uint16Array(n.attributes.position.count);for(let r=0;r<s.length;r++)s[r]=r;n.setIndex(new qt(s,1)),i.push(de(n,pe(e*.16,.62,0,-.62),K2,0,r=>Math.abs(r),[0,.63,.25]))}return i.push(de(Fn,pe(0,.02,0,0,0,0,.1,.12,.1),Ca)),Hs(i,!1)}function qm(){const i=[];for(let t=0;t<7;t++){const n=t/7*Math.PI*2;i.push(de(nn,pe(Math.sin(n)*.1,1,Math.cos(n)*.1,0,n,0,.5,.58,.16),t%2===0?J2:wh))}i.push(de(Qn,pe(0,1.02,.48,0,0,0,.56,.16,.08),Ya)),i.push(de(Qn,pe(-.14,1.02,.52,0,0,0,.1,.1,.03),_r,1)),i.push(de(Qn,pe(.14,1.02,.52,0,0,0,.1,.1,.03),_r,1)),i.push(de(ei,pe(0,1.56,0,0,0,.15,.08,.22,.08),wh)),i.push(de(Qn,pe(0,1.74,0,.3,.6,0,.1,.1,.1),gr,2));for(const t of[-1,1])i.push(de(ei,pe(t*.56,.62,0,0,0,t*.5,.13,.4,.13),wh)),i.push(de(yn,pe(t*.74,.42,0,0,0,.14,.14,.14),Ya));i.push(de(Qn,pe(-.86,.5,0,0,.2,0,.04,.24,.2),gr,2));for(const t of[-1,1])i.push(de(ei,pe(t*.22,.14,0,0,0,0,.17,.3,.17),Ya));return Hs(i,!1)}function tT(){const i=[qm()],e=new Q(9643594),t=new Q(15243840);i.push(de(ei,pe(0,1.62,0,0,0,0,.37,.19,.37),e)),i.push(de(ei,pe(0,1.54,0,0,0,0,.41,.08,.41),t,.35));for(let n=0;n<8;n++){const s=n*Math.PI/4,r=Math.sin(s),a=Math.cos(s),o=n%2===0?.42:.28;i.push(de(Fn,pe(.34*r,1.6+o/2,.34*a,.14*a,s,-.14*r,.16,o,.16),gr,.45)),i.push(de(yn,pe(.37*r,1.6+o,.37*a,0,0,0,.045,.06,.045),_r,1))}for(const n of[-1,1])i.push(de(nn,pe(n*.56,.76,0,0,0,-.22*n,.28,.19,.36),e)),i.push(de(nn,pe(n*.56,.68,0,0,0,-.22*n,.3,.085,.38),t));return i.push(de(nn,pe(0,.55,.4,0,0,0,.13,.16,.08),gr,.6)),Hs(i,!1).scale(1.78,1.78,1.78)}function nT(){const i=[],e=new Q(4347543),t=new Q(7445734),n=new Q(4863791),s=new Q(13605442),r=new Q(16043654),a=new Q(15350084),o=new Q(11871293),l=new Q(13497343);i.push(de(nn,pe(0,.56,-.12,.08,0,0,.4,.4,.56),e)),i.push(de(nn,pe(0,.46,-.62,0,0,0,.27,.3,.26),e)),i.push(de(nn,pe(0,.66,.36,0,0,0,.4,.37,.3),t)),i.push(de(nn,pe(0,.84,.58,-.15,0,0,.26,.27,.27),e)),i.push(de(nn,pe(0,.96,.9,-.08,0,0,.27,.25,.3),e)),i.push(de(nn,pe(0,.86,1.16,-.05,0,0,.16,.14,.18),n)),i.push(de(Qn,pe(0,1,1.08,-.05,0,0,.28,.09,.07),t));for(const h of[-1,1])i.push(de(yn,pe(h*.13,.98,1.1,0,0,0,.046,.042,.03),l,1.3));const c=new pr(.24,.088,6,14,Math.PI*1.3);for(const h of[-1,1])i.push(de(c,pe(h*.33,1.06,.8,.22,h>0?Math.PI:0,0,1,1,1),s)),i.push(de(yn,pe(h*.33,1.06,.8,0,0,0,.065,.065,.065),r,.4));for(const h of[-1,1])i.push(de(ei,pe(h*.24,.17,.42,0,0,0,.11,.34,.11),e)),i.push(de(Qn,pe(h*.24,0,.47,0,0,0,.11,.06,.15),Ya)),i.push(de(ei,pe(h*.26,.16,-.48,0,0,0,.13,.32,.13),e)),i.push(de(Qn,pe(h*.26,0,-.48,0,0,0,.12,.06,.16),Ya));for(const h of[-1,1])i.push(de(Qn,pe(h*.32,.72,.1,.2,h*.95,0,.095,.05,.42),a,0,(u,f,d)=>Math.max(0,d+.5),[.15,.55,0])),i.push(de(Qn,pe(h*.46,.62,-.08,.3,h*1.3,0,.08,.045,.3),o,0,(u,f,d)=>Math.max(0,d+.5),[.2,.5,0]));return i.push(de(yn,pe(0,.82,.46,0,0,0,.075,.075,.075),s,.4)),Hs(i,!1)}function iT(){const i=[],e=new Q(14960483),t=new Q(9709634),n=new Q(15760478),s=new Q(16757145),r=new Q(2560025),a=new Q(16508584),o=new Q(16769218);i.push(de(nn,pe(0,.98,0,0,0,0,.3,.38,.27),e)),i.push(de(ei,pe(0,.55,0,0,0,0,.27,.48,.25),e)),i.push(de(nn,pe(0,1.21,.14,-.28,0,0,.24,.22,.2),r));for(const h of[-1,1])i.push(de(yn,pe(h*.085,1.21,.31,0,0,0,.046,.058,.036),o,1.4));i.push(de(nn,pe(0,1.26,0,0,0,0,.27,.055,.24),n)),i.push(de(Fn,pe(0,1.4,-.07,-.4,0,.14,.16,.2,.16),n));const l=new pr(.17,.024,5,10,Math.PI*1.3);i.push(de(l,pe(.03,1.44,-.24,.9,.3,.5,1,1,1),s,.35,1,[.4,.5,.15]));for(const h of[-1,1])i.push(de(Fn,pe(h*.3,.98,0,0,0,h*.35,.045,.12,.045),n));for(const h of[-1,1])i.push(de(ei,pe(.17+h*.07,.72,.1,.3,0,h*.3-.3,.048,.26,.048),e)),i.push(de(yn,pe(.17+h*.03,.54,.4,0,0,0,.048,.048,.048),n));const c=new pr(.32,.04,6,14,Math.PI);i.push(de(c,pe(.17,.54,.44,0,0,Math.PI/2+.2,1,1,1),a,.6)),i.push(de(Qn,pe(.2,.54,.42,0,0,.2,.013,.32,.013),a,.4));for(let h=0;h<4;h++){const u=h*Math.PI*2/4+.4;i.push(de(yn,pe(.2*Math.sin(u),.33,.18*Math.cos(u),-.3,0,0,.14,.19,.13),h%2===0?e:t,0,1,[1,0,0]))}return Hs(i,!1)}function sT(){const i=[],e=new Q(5618336),t=new Q(1851987),n=new Q(6874301),s=new Q(2591608),r=new Q(12751407),a=new Q(15912318),o=new Q(13483936);i.push(de(nn,pe(0,1.22,0,0,0,0,.36,.56,.33),e)),i.push(de(ei,pe(0,.6,0,0,0,0,.4,.72,.36),e)),i.push(de(nn,pe(0,1.66,.16,-.3,0,0,.27,.25,.22),t));for(const h of[-1,1])i.push(de(yn,pe(h*.085,1.64,.3,0,0,0,.04,.05,.03),o,1.3));const l=new pr(.32,.054,5,10,Math.PI*.53);for(const h of[-1,1])i.push(de(l,pe(h*.17,2.01,.08,.1,0,h>0?-Math.PI/2:Math.PI,1,1,1),o,.23)),i.push(de(Fn,pe(h*.487,2.09,.08,0,0,h*.21,.06,.26,.06),o,.27)),i.push(de(Fn,pe(h*.51,1.97,.08,0,0,-h*.77,.051,.25,.05),o,.27));i.push(de(ei,pe(.24,1.02,.2,0,0,.2,.032,.2,.032),r));const c=new pn(.1,.28,.38,10);i.push(de(c,pe(.27,.74,.24,0,0,.2,1,1,1),r)),i.push(de(new pr(.28,.034,6,12),pe(.27,.56,.24,Math.PI/2,0,.2,1,1,1),a,.6)),i.push(de(nn,pe(.27,.45,.24,0,0,0,.062,.062,.062),a,.65));for(const[h,u,f]of[[-.58,n,0],[-.44,s,.1],[.46,n,.05],[.6,s,-.05]])i.push(de(Qn,pe(h,1.42+f,-.05,.35,0,-h*.3,.1,.05,.4),u,0,(d,p,_)=>Math.max(0,_+.5),[.15,.6,0]));for(let h=0;h<3;h++){const u=h*Math.PI*2/3,f=.5;i.push(de(ei,pe(f*Math.sin(u),1,f*Math.cos(u),0,0,0,.035,.12,.035),o,0,1,[0,.5,0])),i.push(de(Fn,pe(f*Math.sin(u),1.1,f*Math.cos(u),0,0,0,.03,.08,.03),_r,1.4,1,[0,.5,0]))}for(let h=0;h<5;h++){const u=h*Math.PI*2/5;i.push(de(yn,pe(.28*Math.sin(u),.26,.26*Math.cos(u),-.3,0,0,.19,.24,.18),e,0,1,[1,0,0]))}return Hs(i,!1)}const Zm=[j2,eT,qm,tT,nT,iT,sT],qp=[{bobRate:1.6,bobAmp:.1,breatheRate:1.6,breatheAmp:.05,flexRate:1.6,flexAmp:.22},{bobRate:9,bobAmp:.06,breatheRate:2.4,breatheAmp:.03,flexRate:9,flexAmp:.9},{bobRate:1.1,bobAmp:.03,breatheRate:1.1,breatheAmp:.04,flexRate:0,flexAmp:0},{bobRate:2.2,bobAmp:.09,breatheRate:2.2,breatheAmp:.03,flexRate:0,flexAmp:0},{bobRate:3.2,bobAmp:.045,breatheRate:3.2,breatheAmp:.02,flexRate:5,flexAmp:.4},{bobRate:1.8,bobAmp:.12,breatheRate:1.8,breatheAmp:.05,flexRate:2.2,flexAmp:.32},{bobRate:1.3,bobAmp:.14,breatheRate:1.3,breatheAmp:.045,flexRate:1.7,flexAmp:.45}],rT=.042,Ym=`
attribute vec3 anim;
attribute float flexWeight;
attribute vec3 flexAxis;
attribute float glow;
varying float vHit;
varying float vDeath;
varying float vGlow;
uniform float flexRate;
uniform float flexAmp;
`,Km=`
float wave = sin(anim.x * flexRate + flexWeight * 6.2831) * flexAmp;
transformed += flexAxis * flexWeight * wave;
vHit = anim.y;
vDeath = anim.z;
vGlow = glow;
`,Jm=`
varying float vHit;
varying float vDeath;
varying float vGlow;
`,Qm=`
if (vDeath > 0.001) {
  float hash = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  if (hash < vDeath) discard;
}
`;function aT(i){const e=new df({vertexColors:!0});return e.onBeforeCompile=t=>{t.uniforms.flexRate={value:i.flexRate},t.uniforms.flexAmp={value:i.flexAmp},t.vertexShader=t.vertexShader.replace("#include <common>",`${Ym}
#include <common>`).replace("#include <begin_vertex>",`#include <begin_vertex>
${Km}`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`${Jm}
#include <common>`).replace("#include <dithering_fragment>",`
        float flash = smoothstep(0.42, 1.0, vHit);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0,0.78,0.53), flash * 0.38);
        gl_FragColor.rgb += gl_FragColor.rgb * vGlow * 1.6;
        ${Qm}
        #include <dithering_fragment>`)},e.customProgramCacheKey=()=>"horde-body",e}function oT(i){const e=new _n({color:1182750,side:Un});return e.onBeforeCompile=t=>{t.uniforms.flexRate={value:i.flexRate},t.uniforms.flexAmp={value:i.flexAmp},t.vertexShader=t.vertexShader.replace("#include <common>",`${Ym}
#include <common>`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += normal * ${rT};
${Km}`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`${Jm}
#include <common>`).replace("#include <dithering_fragment>",`
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.,0.64,0.26), smoothstep(0.12,0.86,vHit));
        ${Qm}
        #include <dithering_fragment>`)},e.customProgramCacheKey=()=>"horde-outline",e}function Ka(i,e){e&&(i.clearUpdateRanges(),i.addUpdateRange(0,e*i.itemSize),i.needsUpdate=!0)}function lT(i,e){const{age:t,pattern:n}=i,s=st.smoothstep;if(i.transition){const r=Math.sin(Math.PI*i.transition/Sf);zi.y+=.36*r,Xi.set(-.1*r,e,0,"YXZ")}else if(n==="charge"){const r=s(t,0,Ti-.15),a=s(t,Ti-.15,Ti+.06),o=a*(1-s(t-Ti,bo*.56,bo)),l=r*(1-a);oi.y*=1-.18*l,oi.z*=1+.14*o,zi.y+=.16*o,Xi.set(-.13*l+.29*o,e,0,"YXZ")}else if(n==="wheel"){const r=s(t,0,Bi)*(1-s(t,Bi,Bi+.45)),a=s(t,Bi-.32,Bi+.37);zi.y+=.38*r,Xi.set(0,e+2*Math.PI*a,.08*r,"YXZ")}else return;or.setFromEuler(Xi)}class cT{body;outline;animArray=new Float32Array(Xn*3);animAttr;count=0;constructor(e){const t=Zm[e]();e===Et&&t.scale(1.18,1.23,1),e===fn&&t.scale(1.44,1.26,1.32),e===Ln&&t.scale(1.22,1.14,1.22);const n=qp[e];if(this.body=new jr(t,aT(n),Xn),this.body.instanceMatrix.setUsage(ho),this.outline=new jr(t,oT(n),0),e===Rn)for(const s of[this.body,this.outline]){const r=s.material;r.transparent=!0,r.blending=cr,s.renderOrder=2}this.body.count=0,this.outline.count=0,this.body.frustumCulled=!1,this.outline.frustumCulled=!1,this.animAttr=new Qr(this.animArray,3),this.animAttr.setUsage(ho),t.setAttribute("anim",this.animAttr),this.outline.instanceMatrix=this.body.instanceMatrix}begin(){this.count=0}add(e,t,n,s,r){const{x:a,z:o,hit:l}=e,c=qp[e.kind],h=this.count++,u=Math.sin(n*c.bobRate)*c.bobAmp,f=Math.sin(n*c.breatheRate)*c.breatheAmp,d=e.kind===Rn?l*.28:l,p=1-.25*d,_=1+.14*d,m=s*.35,g=Math.max(1e-4,(1+f)*p*Math.pow(1-s,1.6)),v=Math.max(1e-4,(1-f*.5)*_*Math.pow(1-s,.6));if(zi.set(a,u-m,o),or.setFromAxisAngle(Q2,t),oi.set(v,g,v),e.kind===Rn&&!s){const S=r.time-Mi;if(S<.6){const M=st.smoothstep(S,0,.4),w=st.smoothstep(S,.4,.6);oi.y*=.18+.92*M-.1*w,oi.x*=.62+.38*M,oi.z*=.62+.38*M}lT(r.crown,t)}if(e.kind>=Et&&!s){const S=Math.max(0,1-(r.time-e.released)/.24);if(e.kind===Et){const M=e.intent?1-e.intent/ec:0;oi.y*=1-.25*M,oi.z*=1+.21*S,zi.y+=.13*Math.sin(Math.PI*e.dash/nc),Xi.set(.19*M,t,0,"YXZ"),or.setFromEuler(Xi)}else if(e.kind===fn){const M=e.intent?1-e.intent/tc:0;Xi.set(.2*S-.16*M,t,.23*M,"YXZ"),or.setFromEuler(Xi),zi.y+=.17*M}else{const M=e.intent?1-e.intent/wf:S;zi.y+=.42*M,oi.y*=1+.1*M}}Lu.compose(zi,or,oi),this.body.setMatrixAt(h,Lu),this.animArray[h*3]=n,this.animArray[h*3+1]=l,this.animArray[h*3+2]=s}finish(){this.body.count=this.count,this.outline.count=this.count,Ka(this.body.instanceMatrix,this.count),Ka(this.animAttr,this.count)}}class hT extends Wi{batches;constructor(){super(),this.batches=Zm.map((e,t)=>new cT(t));for(const e of this.batches)this.add(e.outline,e.body)}begin(){for(const e of this.batches)e.begin()}addFoe(e,t,n,s,r){this.batches[e.kind].add(e,t,n,s,r)}finish(){for(const e of this.batches)e.finish()}}const fi=Math.PI*2,vt="#fffbea",xs="#ffbc46",ia="#ff538c",sn="#a2f6ff",ua="#ff5f1a",To="#ff9a3c",zn="#fff2c4",Pu="#c1430f";function fa(i){const e=document.createElement("canvas");e.width=e.height=96;const t=e.getContext("2d"),n=t.createRadialGradient(48,48,0,48,48,48);return n.addColorStop(0,i+"f0"),n.addColorStop(.18,i+"9c"),n.addColorStop(.43,i+"44"),n.addColorStop(.7,i+"13"),n.addColorStop(1,i+"00"),t.fillStyle=n,t.fillRect(0,0,96,96),e}const da=fa("#ff9822"),Bs=fa("#ff2866"),Us=fa("#478aff"),Ac=fa(ua),Rc=fa(zn),Co="#75ffd1",zs="#e4ff92",Lo=fa("#28fda9");function Ft(i,e,t,n,s,r){i.drawImage(e,t-s,n-r,s*2,r*2)}function qe(i,e,t,n,s,r){i.fillStyle=r,i.beginPath(),i.moveTo(e,t-s),i.quadraticCurveTo(e+n*.08,t-s*.12,e+n,t),i.quadraticCurveTo(e+n*.08,t+s*.12,e,t+s),i.quadraticCurveTo(e-n*.08,t+s*.12,e-n,t),i.quadraticCurveTo(e-n*.08,t-s*.12,e,t-s),i.fill()}function Kt(i,e,t,n,s,r){i.beginPath(),i.arc(e,t,n,0,fi),i.lineWidth=s,i.strokeStyle=r,i.stroke()}function Iu(i){return Math.max(0,1-i/7)**2}function uT(i,e,t,n,s){const r=s==="ember",a=e.trailX.length,o=Math.min(a,e.samples),l=e.kind==="slice",c=s==="fern"&&!e.woven?e.seed?zs:Co:l?r?e.returning?Pu:ua:e.returning?sn:ia:e.woven?"#9474ff":r?e.flare?zn:To:xs,h=t*Math.SQRT1_2,u=Iu(e.samples);let f=(e.x+e.launchX*u)*t,d=(e.z-1+e.launchZ*u)*h;i.lineCap="round";for(let p=0;p<o;p++){const _=(e.samples-1-p)%a,m=Iu(e.samples-1-p),g=(e.trailX[_]+e.launchX*m)*t,v=(e.trailZ[_]-1+e.launchZ*m)*h,S=(1-p/a)*n,M=t*S;if(i.beginPath(),i.moveTo(f,d),i.lineTo(g,v),i.globalAlpha=.18*S,i.strokeStyle=c,i.lineWidth=M*(l?.85:e.woven?.48:.32),i.stroke(),i.globalAlpha=.8*S,i.strokeStyle=p<3?r?zn:vt:c,i.lineWidth=M*(l?.16:.08),i.stroke(),(e.samples-p+e.id)%4===0){const w=(e.samples-p+e.id)%8===0?1:-1;qe(i,g+w*t*(.1+p*.017),v-p*t*.028,M*.1,M*.14,r?zn:vt)}f=g,d=v}i.globalAlpha=1}function jm(i,e,t){Ft(i,da,0,0,e*.88,e*1.21),qe(i,0,0,e*.35,e*.53,xs),qe(i,0,0,e*(.17+t*.06),e*.36,vt),qe(i,0,0,e*.48,e*.045,vt)}function fT(i,e,t,n,s){const r=e*(t?.98:.69),a=Math.sin(n*23+s)*.13;i.scale(r,r),Ft(i,Ac,0,-.2,.94,1.28),i.globalCompositeOperation="source-over",i.beginPath(),i.moveTo(0,.43),i.bezierCurveTo(-.38,.33,-.53,-.1,-.32,-.92+a),i.quadraticCurveTo(-.26,-.53,-.18,-.47),i.quadraticCurveTo(-.24,-.81,a,-1.52),i.bezierCurveTo(.01,-.93,.29,-.75,.24,-.44),i.quadraticCurveTo(.37,-.53,.36,-.73-a),i.bezierCurveTo(.54,-.21,.35,.33,0,.43),i.fillStyle=ua,i.fill(),i.beginPath(),i.moveTo(0,.34),i.bezierCurveTo(-.22,.3,-.41,-.11,-.18,-.48),i.lineTo(-.13,-.29),i.quadraticCurveTo(-.06,-.5,a*.6,-1.05),i.bezierCurveTo(.19,-.56,.5,.1,0,.34),i.fillStyle=t?zn:"#ffca46",i.fill(),i.globalCompositeOperation="lighter",Ft(i,Rc,0,.02,.54,.67),qe(i,0,.05,t?.56:.38,.4,vt),t&&(Kt(i,0,-.05,.52+a*.2,.033,zn),qe(i,0,.03,.1,.66,vt));for(let o=0;o<4;o++){const l=(n*3.5+s+o*.37)%1,c=(o%2?1:-1)*(.22+l*.32),h=(1-l)*.075;qe(i,c,-.33-1.35*l,h,h*2.8,o%2?To:zn)}}function eg(i,e,t,n,s="luna",r=!1){const a=s==="ember",o=s==="fern",l=o?zs:a?r||!t?zn:Pu:t?sn:ia,c=o?Lo:a?Ac:t?Us:Bs;i.scale(e,e),Ft(i,c,0,.22,1.36,.83),a&&r&&Ft(i,Rc,0,.18,.95,.62),i.globalCompositeOperation="source-over",i.beginPath(),i.moveTo(-1,-.56),i.bezierCurveTo(-.72,.89,.72,.89,1,-.56),i.quadraticCurveTo(0,.96,-1,-.56),i.fillStyle=o?t?"#50b676":"#16d596":a?t?Pu:ua:t?"#27b9e9":"#fc4178",i.fill(),i.globalCompositeOperation="lighter",i.strokeStyle=o?zs:a?zn:t?"#a6faff":"#ffbf78",i.lineWidth=.046,i.beginPath(),i.moveTo(-1,-.56),i.bezierCurveTo(-.72,.89,.72,.89,1,-.56),i.stroke(),i.lineWidth=.017,i.beginPath(),i.moveTo(-.86,-.51),i.quadraticCurveTo(.12,.57,.68,-.29),i.strokeStyle=l,i.stroke();for(const h of[-1,1]){const u=(n+h*.2+1)%1,f=h*(.95-.45*u),d=-.45-.78*u;i.globalAlpha=1-u,qe(i,f,d,.072,.135,l),i.globalAlpha=1,Ft(i,c,h*.95,-.43,.25,.55),qe(i,h*.97,-.5,.088,.19,vt)}qe(i,0,.48,.32,.26,vt)}const Zp=new Path2D("M0 .55 Q-.49 .12 -.16 -.33 Q-.06 -.48 0 -.63 Q.39 .06 0 .55Z"),dT=new Path2D("M0 .55 Q-.06 -.05 0 -.63 Q.39 .06 0 .55Z"),Nu=new Path2D("M0 0 C-.24 -.2 -.53 -.8 0 -1 C.48 -.68 .33 -.32 0 0Z"),pT=new Path2D("M0 0 C-.47 -.45 .38 -.75 0 -.99 C-.19 -1.09 -.28 -.85 -.16 -.83 Q-.09 -.83 -.16 -.9");function mT(i,e,t,n){const s=e*(t?1.08:.78);i.scale(s,s),Ft(i,Lo,0,-.12,.88,1.2),i.globalCompositeOperation="source-over",i.fillStyle="#14bb8a",i.fill(Zp),i.fillStyle=t?zs:Co,i.fill(dT),i.strokeStyle=vt,i.lineWidth=.032,i.stroke(Zp),qe(i,-.05,.01,.145,.49,vt),t&&(i.rotate(n*6),i.scale(.36,.36),tg(i))}function tg(i){i.fillStyle="#ffbfa0",i.strokeStyle=vt,i.lineWidth=.09;for(let e=0;e<5;e++)i.rotate(fi/5),i.fill(Nu),i.stroke(Nu);qe(i,0,0,.55,.55,vt),qe(i,0,0,.29,.29,xs)}function gT(i,e,t){for(const n of e.blooms){if(n.ticks>=Ps)continue;const s=n.ticks/Ps,r=1-Math.max(0,1-s*6)**3,a=Math.min(1,(1-s)*7),o=n.ticks%Jl/Jl,l=Math.max(0,1-Math.abs(o-.5)*4)**2,c=t*Rl;i.save(),i.translate(n.x*t,n.z*t*Math.SQRT1_2),i.scale(c,c*Math.SQRT1_2),i.globalCompositeOperation="lighter",i.globalAlpha=a*(.42+.48*l),Ft(i,Lo,0,0,1.5*r,1.5*r),i.lineCap="round",i.rotate(s*.23),i.scale(r,r);for(let u=0;u<6;u++){i.rotate(fi/6),i.globalAlpha=(.58+.37*l)*a,i.strokeStyle=Co,i.lineWidth=.018,i.stroke(pT),i.beginPath(),i.arc(0,0,1,-1.56,-.93),i.lineWidth=.014,i.stroke(),i.save(),i.translate(.089,-.63),i.rotate(1.07),i.scale(.158,.226+.13*l),i.fillStyle=zs,i.fill(Nu),i.restore(),i.globalAlpha=a,qe(i,-.155,-.88,.056+l*.075,.116+l*.11,zs);const f=(s*2+u*.37)%1;i.globalAlpha=a*Math.sin(f*Math.PI),qe(i,.25+.19*f,-.58-.46*f,.038,.083,vt)}i.globalCompositeOperation="source-over",i.globalAlpha=a;const h=.192+.062*l;i.scale(h,h*1.3),tg(i),i.restore()}}function _T(i,e,t,n,s){const r=e.id?1:1-(n-e.retired)/.14;if(!(r<=0)){if(i.save(),i.globalCompositeOperation="lighter",uT(i,e,t,r,s),e.id){const a=Iu(e.samples);i.translate((e.x+e.launchX*a)*t,(e.z-1+e.launchZ*a)*t*Math.SQRT1_2),i.rotate(-Math.atan2(Math.sin(e.heading),Math.cos(e.heading)*Math.SQRT1_2)),e.kind==="slice"?eg(i,t*1.34*Math.min(1,.42+e.age*7),e.returning,e.age*3,s,e.flare):e.woven?(Ft(i,Us,0,0,t*.7,t*1.18),i.scale(t,t),i.globalCompositeOperation="source-over",i.beginPath(),i.moveTo(0,.61),i.lineTo(-.22,-.07),i.lineTo(0,-.51),i.lineTo(.22,-.07),i.closePath(),i.fillStyle="#7352bf",i.fill(),i.strokeStyle=sn,i.lineWidth=.05,i.stroke(),qe(i,0,-.06,.38,.45,vt)):s==="ember"?fT(i,t,e.flare,n,e.id*2.7):s==="fern"?mT(i,t,e.seed,e.age):jm(i,t,Math.sin(n*18+e.id*2.7))}i.restore()}}function pa(i,e,t,n,s,r){const a=1-(1-t)**3;for(let o=0;o<s;o++){const l=n+o*2.4,c=Math.sin(l),h=Math.cos(l),f=e*(.55+.45*Math.cos(n+o*4.1)**2)*a,d=f*c,p=f*h+e*.25*t*t,_=(1-t)*e*.055;i.fillStyle=o%3?r:vt,i.beginPath(),i.moveTo(d,p),i.lineTo(d-h*_-c*_*2,p+c*_-h*_*2),i.lineTo(d-c*_*7,p-h*_*7),i.lineTo(d+h*_-c*_*2,p-c*_-h*_*2),i.fill(),o%3===0&&qe(i,d,p,_*1.2,_*2,vt)}}function xT(i,e,t,n){const s=n==="ember",r=n==="fern",a=e.age/.4;if(a>=1||e.kind==="arc"||e.kind==="meteor")return;const o=e.kind==="slice",l=r?Co:o?s?ua:ia:s?To:xs,c=t*(e.killed?1.15:.91);if(i.save(),i.translate(e.x*t,(e.z-1)*t*Math.SQRT1_2),i.globalCompositeOperation="lighter",i.globalAlpha=(1-a)**2*(o?.62:.38),e.kind==="bloom"){i.globalAlpha=1-a,qe(i,0,0,c*.16*(1-a),c*.47*(1-a),zs),i.restore();return}if(Ft(i,r?Lo:s?Ac:o?Bs:da,0,0,c,c),i.globalAlpha=1-a,a<.42){const h=1-a/.42;if(i.save(),i.rotate(-e.angle+(o?Math.PI/2:.34)),o){const u=c*(1-h);i.lineWidth=1.8*h,i.strokeStyle=r?zs:s?zn:"#ff94c7",i.beginPath(),i.moveTo(-u*.29,-c),i.quadraticCurveTo(.3*c,0,-u*.29,c),i.stroke(),qe(i,0,u,.09*c*h,.65*c*h,vt),qe(i,0,-u,.09*c*h,.65*c*h,vt)}qe(i,0,0,c*h*.25,c*h*(o?1.17:.67),vt),i.restore(),i.globalAlpha=h*.7,Kt(i,0,0,c*(.72-.56*h*h),1+2*h,l)}i.globalAlpha=(1-a)*.87,pa(i,c*1.26,a,e.angle+e.x*.31,e.killed?9:5,l),i.restore()}function vT(i,e,t){const n=e.orbit,s=n.age/Cl;if(s>=1)return;const r=t*Au;i.save(),i.translate(e.x*t,(e.z-.8)*t*Math.SQRT1_2),i.scale(1,Math.SQRT1_2),i.rotate(-n.angle),i.globalCompositeOperation="lighter";const a=Math.min(1,(1-s)*9,s*16);i.globalAlpha=.33*a,Kt(i,0,0,r,1.25,ia);for(let o=0;o<2;o++){i.rotate(Math.PI);const l=o?ia:sn;for(let c=0;c<18;c++){const h=c/18,u=Math.PI*.5+h*1.96;i.beginPath(),i.arc(0,0,r,u,u+.115),i.globalAlpha=(1-h)*a*.29,i.strokeStyle=l,i.lineWidth=(1-h)*t*.77,i.stroke(),i.globalAlpha=(1-h)*a,i.lineWidth=(1-h)*t*.15,i.stroke(),c%4===1&&qe(i,Math.cos(u)*r*1.13,Math.sin(u)*r*1.13,t*.085,t*.16,vt)}i.save(),i.translate(0,r),i.rotate(-Math.PI/2),i.globalAlpha=a,eg(i,t*1.2*a,o===0,s*2),i.restore()}i.restore()}function MT(i,e,t){const n=t*Math.SQRT1_2;i.save(),i.globalCompositeOperation="lighter",i.lineJoin="round";for(const s of e.links){const r=s.age/Gm;if(r>=1)continue;const a=s.x*t,o=(s.z-1)*n,l=(s.toX-s.x)*t,c=(s.toZ-s.z)*n;i.beginPath(),i.moveTo(a,o),i.lineTo(a+l*.42-c*.09,o+c*.42+l*.09),i.lineTo(a+l*.54+c*.12,o+c*.54-l*.12),i.lineTo(a+l,o+c),i.globalAlpha=.55*(1-r),i.strokeStyle="#633aff",i.lineWidth=t*.37,i.stroke(),i.strokeStyle=sn,i.globalAlpha=Math.min(1,1.5*(1-r)),i.lineWidth=t*.103,i.stroke();const h=t*(.28+.38*r);qe(i,a+l,o+c,h*.65,h,vt),Kt(i,a+l,o+c,h,1.3,sn)}i.restore()}function yT(i,e,t){const n=e.flare.age;if(n>=.95)return;const s=t*Math.SQRT1_2,r=t*Eu;i.save(),i.translate(e.flare.x*t,e.flare.z*s),i.globalCompositeOperation="lighter";const a=Math.max(0,1-n/.32);a>0&&(Ft(i,Rc,0,0,r*(.6+.9*a),r*(.6+.9*a)),qe(i,0,0,r*.5*a,r*.5*a,vt));const o=Math.min(1,n/.41),l=1-(1-o)**3;if(i.save(),i.scale(1,Math.SQRT1_2),i.globalAlpha=(1-o)**1.4,Kt(i,0,0,r*(.2+.8*l),2.4*(1-o)+.6,zn),Kt(i,0,0,r*(.12+.74*l),1.1,ua),o<1){i.rotate(.45*o);for(let h=0;h<8;h++){i.rotate(Math.PI/4);const u=r*(.23+l*(h%2?.56:.88));qe(i,0,u,.062*r*(1-o),r*.35*(1-o),h%2?To:zn)}}i.restore();const c=10;for(let h=0;h<c;h++){const u=h/c*.45,f=n-u;if(f<0||f>.6)continue;const d=f/.6,p=h*2.39996,_=r*(.2+.95*(1-(1-d)**2)),m=Math.cos(p)*_,g=Math.sin(p)*_*Math.SQRT1_2-r*.4*d*d,v=r*.1*(1-d);i.globalAlpha=1-d,qe(i,m,g,v,v*1.6,h%2?zn:To)}i.globalAlpha=1,i.restore()}function ST(i,e,t){const n=e.star.age;if(n>=ar+.5)return;i.save(),i.translate(e.star.x*t,e.star.z*t*Math.SQRT1_2),i.scale(1,Math.SQRT1_2),i.globalCompositeOperation="lighter";const s=t*Ru,r=Math.min(1,n/ar);if(i.rotate(-n*2.3),n<ar){i.globalAlpha=.48+.25*r,Kt(i,0,0,s,1,"#bb8eff");for(let a=0;a<6;a++){i.rotate(fi/6),i.beginPath(),i.moveTo(s,0),i.bezierCurveTo(s*.86,-s*.61,s*.14,-s*.52,0,0),i.strokeStyle=a%2?"#bf66ff":"#719aff",i.lineWidth=t*.065,i.stroke();const o=(r*2+a*.42)%1,l=s*(1-o),c=-o*1.45;qe(i,Math.cos(c)*l,Math.sin(c)*l,t*.1,t*.19,vt)}}else{const a=(n-ar)/.5;i.globalAlpha=(1-a)**2;const o=1-(1-a)**4;Ft(i,Us,0,0,s*.86,s*.86),Kt(i,0,0,s*(1+.19*a),t*(.14-.12*a),"#ee9fff"),Kt(i,0,0,s*(.19+.85*o),1.4,sn);for(let l=0;l<12;l++){i.rotate(fi/12);const c=s*(l%2?.62:.9)*(.38+.62*o);i.beginPath(),i.moveTo(t*.35,0),i.quadraticCurveTo(c*.75,-t*.34,c,0),i.quadraticCurveTo(c*.67,t*.18,t*.35,0),i.fillStyle=l%2?"#7331c4":"#964bdb",i.fill(),qe(i,c,0,t*.28,t*.12,sn)}pa(i,s*.87,.25+.75*a,2.3,12,"#dfacff"),qe(i,0,0,t*(1-a),t*1.23*(1-a),vt)}i.restore()}function bT(i,e,t){const n=e.time-e.evolvedAt;if(n>.85)return;const s=n/.85;i.save(),i.translate(e.x*t,(e.z-1)*t*Math.SQRT1_2),i.globalCompositeOperation="lighter",i.globalAlpha=1-s,i.rotate(s*1.2),Kt(i,0,0,t*(1.28+3*s),2,xs),pa(i,4*t,s,.25,14,e.evolution==="eclipse"?ia:sn),i.restore()}function TT(i,e,t){const n=e.star.age-Br;if(n>.38)return;const s=t*Vm;if(i.save(),i.translate(e.star.x*t,e.star.z*t*Math.SQRT1_2),i.globalCompositeOperation="lighter",n<0){const r=1+n/Br;i.save(),i.scale(1,Math.SQRT1_2),i.globalAlpha=Math.min(1,r*6)*.85,Ft(i,Us,0,0,s,s),Kt(i,0,0,s,1,"#83a4ff"),Kt(i,0,0,s*(1-.78*r),1.5,sn),i.rotate(r*1.6);for(let o=0;o<8;o++)i.rotate(fi/8),qe(i,0,s,s*.055,s*(o%2?.07:.17),o%2?sn:vt);i.restore();const a=Math.min(1,-n/.48);i.translate(a*s*1.32,-a*s*2.95),i.rotate(.42),i.globalAlpha=1-a**4,Ft(i,Us,0,-s*.5,s*.49,s*2.3),qe(i,0,-s*.75,s*.11,s*.97,sn);for(let o=0;o<5;o++){const l=(r*2+o*.23)%1;qe(i,Math.cos(o*4.4)*s*.22,-s*l*1.42,s*.046,s*.08,sn)}i.rotate(r*3),jm(i,s*.91,1)}else{const r=n/.38,a=1-(1-r)**3;i.globalAlpha=1-r,i.save(),i.scale(1,Math.SQRT1_2),Ft(i,Us,0,0,s*1.5,s*1.5),Kt(i,0,0,s*(.22+a*.85),1+4*(1-r),sn),i.restore(),Ft(i,da,0,0,s*(1-r),s*(1-r)),qe(i,0,0,s*(1-r)*.55,s*(1-r)*.84,vt),i.rotate(.36+r*.44),qe(i,0,0,s*(1-r)*1.6,s*(1-r)*.12,sn),pa(i,s*1.26,r,e.star.z,18,sn)}i.restore()}function Yp(i,e,t,n,s){const r=n/.3,a=s*(.36+1.18*(1-(1-r)**3));i.save(),i.translate(e*s,t*s*Math.SQRT1_2),i.globalCompositeOperation="lighter",i.globalAlpha=1-r,Ft(i,Bs,0,0,a*1.42,a),Ft(i,da,0,-a*.35,a*.56,a*1.25),pa(i,a*1.17,r,e+t,10,"#ff743c"),i.scale(1,Math.SQRT1_2),Kt(i,0,0,a,1+3*(1-r),"#ff966b"),i.restore()}function Kp(i,e,t,n,s,r,a){const o=r?yo:jl,l=(o-s-Za)/(o-Za),c=a*Math.SQRT1_2,h=e.launchX*a,u=(e.launchZ-(r?3.54:1.72))*c,f=t*a-h,d=n*c-u,p=c*(r?4.5:3.25),_=Math.max(0,l),m=h+_*f,g=u+_*d-4*p*_*(1-_),v=a*(r?.235:.2);if(i.save(),_===0){const w=(o-s)/Za;i.globalAlpha=w,Kt(i,h,u,v*(3-1.7*w),1.6,"#ff987a")}i.globalCompositeOperation="lighter",_<.16&&(i.save(),i.globalAlpha*=1-_/.16,Ft(i,Bs,h,u,a*.8,a*.8),qe(i,h,u,v*2.7,v*2.5,"#ff9037"),i.restore()),i.lineCap="round";let S=m,M=g;for(let w=0;w<10&&_>w*.032;w++){const E=Math.max(0,_-(w+1)*.032),x=h+E*f,b=u+E*d-4*p*E*(1-E),L=1-w*.1;i.beginPath(),i.moveTo(S,M),i.lineTo(x,b),i.strokeStyle="#ff311a",i.lineWidth=v*L*1.46,i.globalAlpha=.46*L,i.stroke(),i.strokeStyle="#ffb251",i.lineWidth=v*L*.42,i.globalAlpha=.88*L,i.stroke(),(w===4||w===7)&&qe(i,x+Math.cos(E*19)*v,b-v*.55,v*.22,v*.32,"#ff7946"),S=x,M=b}Ft(i,Bs,m,g,v*3.3,v*3.3),_>0&&(i.globalAlpha=1),i.globalCompositeOperation="source-over",Kt(i,m,g,v,1.5,"#ffe39c"),i.fillStyle="#671336",i.fill(),qe(i,m,g,v*.73,v*.85,"#ff8843"),qe(i,m,g,v*.39,v*.46,vt),i.restore()}function wT(i,e,t,n,s){i.save(),i.translate(e,t-n);const r=Math.min(1,s/.42),a=Math.max(0,1-s/2.35);i.globalCompositeOperation="lighter",i.globalAlpha=a,Ft(i,da,0,0,n*4*r,n*6*a),qe(i,0,0,n*4*a,n*2*r,vt),Kt(i,0,0,n*(.5+s*5),n*.1*a+.3,xs),pa(i,n*4,Math.min(1,s/1.45),.69,26,xs);for(let o=0;o<18;o++){const l=o*2.4,c=s/(1.3+.7*(o%4)/3);if(c>=1)continue;const h=n*(1-Math.exp(-c*6))*(1.5+o%5),u=n*(.04+.12*Math.sin(c*Math.PI)**2);qe(i,Math.cos(l)*h,Math.sin(l)*h-n*c*2,u,u*1.75,vt)}i.translate(0,-n*(.6+s)),i.scale(n,n),i.rotate(s*.35),i.strokeStyle=vt,i.lineWidth=.055,i.beginPath(),i.moveTo(-.74,-.5),i.lineTo(-.34,-.08),i.lineTo(0,-.68),i.lineTo(.34,-.08),i.lineTo(.74,-.5),i.lineTo(.55,.32),i.lineTo(-.55,.32),i.closePath(),i.stroke(),i.restore()}function ET(i,e,t,n){const s=e.crown,r=fi/s.wheelCount,a=t*zp,o=t*8.5;i.save(),i.scale(1,Math.SQRT1_2),i.rotate(s.wheelAngle);for(let l=0;l<s.wheelCount;l++){const c=!s.embers[l].active,h=c?r-Math.asin(Om/zp):r*.46;if(i.beginPath(),i.arc(0,0,a,-h,h),i.arc(0,0,o,h,-h,!0),i.closePath(),i.fillStyle=c?"#20d3ba5c":"#e5213b35",i.fill(),c){i.lineWidth=2,i.strokeStyle="#7effe9",i.stroke();for(let u=3;u<=7;u+=1.25){const f=u*t;i.beginPath(),i.moveTo(f-t*.28,-t*.37),i.lineTo(f,0),i.lineTo(f-t*.28,t*.37),i.stroke()}}else{i.beginPath(),i.moveTo(a,0),i.lineTo(o,0),i.strokeStyle="#ff756ee0",i.lineWidth=1.5,i.stroke();const u=t*yf;qe(i,t*(1.85+n*1.2),0,u*1.3,u,"#ffd9a9")}i.rotate(r)}Kt(i,0,0,a,2,"#f04255"),i.beginPath(),i.arc(0,0,a,-Math.PI/2,-Math.PI/2+fi*n),i.strokeStyle="#ffedb4",i.lineWidth=3.5,i.stroke(),i.restore()}function AT(i,e,t){const n=e.boss,s=e.crown,r=t*Math.SQRT1_2,a=n.x*t,o=n.z*r;if(i.save(),e.time-Mi<.75){const l=(e.time-Mi)/.75;i.globalCompositeOperation="lighter",i.globalAlpha=(1-l)**2,Ft(i,Us,a,o-t*l,t*3,t*(2.6+l*3)),i.globalAlpha=1-l;for(let c=0;c<12;c++){const h=fi*c/12+l,u=l*(2+c%4*.61);qe(i,a+Math.cos(h)*1.46*t,o+(Math.sin(h)*1.46-u)*r,t*.08,t*.24,c%2?xs:sn)}}else if(s.transition>0){const l=1-s.transition/Sf;i.globalCompositeOperation="lighter",i.globalAlpha=Math.min(1,(1-l)*4),Ft(i,Us,a,o-t,t*2.7,t*3),Kt(i,a,o-t,t*1.66,2,sn);for(let c=0;c<8;c++){const h=l*1.2+c*fi/8;qe(i,a+Math.cos(h)*t*1.66,o+Math.sin(h)*t*1.66-t,t*.11,t*.19,vt)}}else if(s.pattern==="charge"&&s.age>Ti){const l=(s.age-Ti)/bo,c=Math.atan2(s.lane.dz,s.lane.dx);i.translate(a,o),i.scale(1,Math.SQRT1_2),i.rotate(c),i.globalCompositeOperation="lighter",i.globalAlpha=Math.sin(Math.PI*l),Ft(i,Bs,-t,0,t*2.6,t*1.65);for(const h of[-1,1])for(let u=0;u<5;u++){const f=(l*2.3+u*.382)%1,d=Math.sin(f*Math.PI)*t;qe(i,-t*f*2.4,h*t*(.8+u*.09),d*.68,d*.047,vt)}}else if(s.pattern==="wheel"){const l=Math.min(1,s.age/Bi),c=t*yf;if(l<1)i.save(),i.beginPath(),i.rect(-dn*t,-dn*r,2*dn*t,2*dn*r),i.clip(),i.translate(a,o),ET(i,e,t,l),i.restore();else for(const h of s.embers){if(!h.active)continue;const u=h.x*t,f=h.z*r;i.globalCompositeOperation="lighter";const d=Math.min(.11,s.age-Bi);i.beginPath(),i.moveTo(u,f),i.lineTo(u-h.vx*d*t,f-h.vz*d*r),i.lineWidth=c*.86,i.lineCap="round",i.strokeStyle="#fb43248c",i.stroke(),Ft(i,Bs,u,f,c*2.7,c*2.7),i.globalCompositeOperation="source-over",Kt(i,u,f,c,1.6,"#ffd594"),i.fillStyle="#b01834",i.fill(),qe(i,u,f,c*.53,c*.85,vt)}}i.restore()}function RT(i,e,t){for(const s of e.foes)s.hp&&s.warning&&Kp(i,s,s.markX,s.markZ,s.warning,!1,t),e.time-s.burst<.3&&Yp(i,s.markX,s.markZ,e.time-s.burst,t);if(!e.boss)return;const n=e.crown;if(e.bossDefeated){wT(i,e.boss.x*t,e.boss.z*t*Math.SQRT1_2,t,e.triumph);return}for(const s of n.seals)n.sealTime&&(s===n.seals[0]||n.sealTime<yo-Za)&&Kp(i,e.boss,s.x,s.z,n.sealTime,!0,t),e.time-n.sealBurst<.3&&Yp(i,s.x,s.z,e.time-n.sealBurst,t);AT(i,e,t)}function CT(i,e,t){for(const n of e.foes){if(!n.hp||!n.warning)continue;const s=1-n.warning/jl,r=t*Hm;i.save(),i.translate(n.markX*t,n.markZ*t*Math.SQRT1_2),i.scale(1,Math.SQRT1_2),Kt(i,0,0,r,2,"#ff7964"),i.fillStyle="#c417334c",i.fill(),Kt(i,0,0,r*s,1.5,"#ffb37e"),i.fillStyle="#ff343b86",i.fill(),i.strokeStyle="#ffccb4",i.lineWidth=2;for(let a=0;a<4;a++)i.rotate(fi/4),i.beginPath(),i.moveTo(-r*.1,r*.89),i.lineTo(0,r*.7),i.lineTo(r*.1,r*.89),i.stroke();i.restore()}}function LT(i,e,t,n,s,r){const a=e.releaseIn;if(!e.casting||a>12||a<-6)return;const o=a>0?(1-a/12)**2:1+a/6,l=e.attack===2,c=t*(l?.87:.54);i.save(),i.translate(n*t,s*t*Math.SQRT1_2),i.globalCompositeOperation="lighter",i.globalAlpha=o,Ft(i,e.witch==="fern"?Lo:r?l?Rc:Ac:l&&e.ranks.slice?Bs:da,0,0,c,c),qe(i,0,0,c*.66,c*.51,vt),i.rotate(e.time*7);for(let h=0;h<4;h++)i.rotate(fi/4),qe(i,(1-o)*c,0,c*.09,c*.13,r?zn:l?sn:xs);i.restore()}function PT(i,e,t,n,s){if(e.bossDefeated)return;const r=e.witch==="ember";e.evolution&&(bT(i,e,t),e.star.nova?ST(i,e,t):e.evolution==="eclipse"&&vT(i,e,t)),e.witch==="fern"&&gT(i,e,t),TT(i,e,t),LT(i,e,t,n,s,r);for(const o of e.shots)!o.anchored&&o.samples&&(o.launchX=n-o.trailX[0],o.launchZ=s-o.trailZ[0]+1,o.anchored=!0),_T(i,o,t,e.time,e.witch);for(const o of e.impacts)xT(i,o,t,e.witch);if(r&&yT(i,e,t),e.evolution==="loom"&&MT(i,e,t),CT(i,e,t),e.boss)return;i.textAlign="center",i.lineJoin="round",i.font=`700 ${Math.max(14,t*.49)}px "Nunito Sans",sans-serif`;let a=0;for(const o of e.impacts){if(a===La.length)break;if(o.age>=.56||o.kind==="arc")continue;const l=o.age/.56,c=o.x*t+Math.sin(o.angle)*l*.32*t,h=((o.z-1)*Math.SQRT1_2-.52-1.33*Math.sqrt(l))*t;let u=!1;for(let d=0;d<a;d+=2)if(Math.abs(c-La[d])<t*1.1&&Math.abs(h-La[d+1])<t*.6){u=!0;break}if(u)continue;La[a++]=c,La[a++]=h,i.globalAlpha=Math.min(1,(1-l)*2.4);const f=o.count>1?`${o.amount} × ${o.count}`:String(o.amount);i.lineWidth=3,i.strokeStyle="#251532",i.strokeText(f,c,h),i.fillStyle=o.kind==="bloom"?Co:o.killed?"#ffdf85":vt,i.fillText(f,c,h)}i.globalAlpha=1}const La=new Float32Array(24),Ja=Math.PI*2,Du="#fff6e2";function Cc(i){const e=document.createElement("canvas");e.width=e.height=96;const t=e.getContext("2d"),n=t.createRadialGradient(48,48,0,48,48,48);return n.addColorStop(0,i+"f0"),n.addColorStop(.18,i+"9c"),n.addColorStop(.43,i+"44"),n.addColorStop(.7,i+"13"),n.addColorStop(1,i+"00"),t.fillStyle=n,t.fillRect(0,0,96,96),e}const IT=Cc("#ff2d4e"),Ef=Cc("#ff5316"),Jp=Cc("#1be593"),NT=Cc("#b9a98f");function xr(i,e,t,n,s,r){i.drawImage(e,t-s,n-r,s*2,r*2)}function sa(i,e,t,n,s,r){i.fillStyle=r,i.beginPath(),i.moveTo(e,t-s),i.quadraticCurveTo(e+n*.08,t-s*.12,e+n,t),i.quadraticCurveTo(e+n*.08,t+s*.12,e,t+s),i.quadraticCurveTo(e-n*.08,t+s*.12,e-n,t),i.quadraticCurveTo(e-n*.08,t-s*.12,e,t-s),i.fill()}function DT(i,e,t,n,s,r){i.beginPath(),i.arc(e,t,n,0,Ja),i.lineWidth=s,i.strokeStyle=r,i.stroke()}function UT(i,e,t,n){const s=t*Math.SQRT1_2,r=e.aimX-e.originX,a=e.aimZ-e.originZ,o=Math.hypot(r,a)*t;if(o<1)return;const l=e.intent>0,c=l?1-e.intent/ec:1,h=l?0:1-e.dash/nc,u=Wm*t;i.save(),i.translate(e.originX*t,e.originZ*s),i.scale(1,Math.SQRT1_2),i.rotate(Math.atan2(a,r)),i.lineCap="round",l||(i.strokeStyle="#ffc69a42",i.lineWidth=u*.6,i.beginPath(),i.moveTo(0,0),i.lineTo(o*h,0),i.stroke()),i.save();const f=t*.73;i.beginPath(),i.rect(o*h+f,-u-3,o*(1-h)+u,2*u+6),i.clip(),i.beginPath(),i.moveTo(o*h,0),i.lineTo(o,0),i.globalAlpha=.73,i.lineWidth=u*2+2,i.strokeStyle="#f4514d",i.stroke(),i.lineWidth=u*2-1,i.globalAlpha=.47,i.strokeStyle="#461433",i.stroke(),i.strokeStyle="#eb3042",i.globalAlpha=.24+.4*c,i.lineWidth=u*(.25+1.58*c),i.stroke(),l&&e.intent<.16&&(i.strokeStyle="#ffdfae",i.globalAlpha=(.16-e.intent)*2.8,i.stroke()),i.globalAlpha=l?.65+.35*c:.9,i.strokeStyle=l?"#ffdb94":Du,i.lineWidth=t*.065;const d=l?0:o*h;for(let p=d+t*(n*(l?2.4:6.5)%1);p<o;p+=t*.78){const _=u*(.7+.3*c);i.beginPath(),i.moveTo(p-t*.26,-_*.58),i.lineTo(p,0),i.lineTo(p-t*.26,_*.58),i.stroke()}if(i.restore(),i.globalAlpha=1,!l){const p=o*h;i.globalCompositeOperation="lighter",xr(i,IT,p-t*.47,0,t*.88,t*.88);for(let _=0;_<5;_++){const m=(_*.37+n*3%.37)*t,g=Math.sin(_*2.6+e.originX)*u*.9,v=t*(.22-_*.02);i.globalAlpha=.5-_*.08,xr(i,NT,p-m,g,v,v*.8)}i.globalAlpha=.8,i.globalCompositeOperation="source-over",i.strokeStyle=Du,i.lineWidth=t*.05;for(let _=-1;_<=1;_+=2)i.beginPath(),i.moveTo(p-t*.1,_*u*.4),i.quadraticCurveTo(p-t*.55,_*u*.85,p-t*1.2,_*u*.65),i.stroke();i.globalAlpha=1}i.restore()}function OT(i,e,t,n){const s=t*Math.SQRT1_2,r=1-e.intent/tc,a=e.x*t,o=e.z*s,l=e.aimX*t,c=e.aimZ*s;i.save(),i.globalAlpha=.63+.35*r,i.strokeStyle="#9d122f",i.lineWidth=Math.max(3,t*.12),i.beginPath(),i.moveTo(a,o),i.lineTo(l,c),i.stroke(),i.strokeStyle=r>.8?"#fff3c2":"#ff9a69",i.lineWidth=Math.max(1.25,t*.045),i.stroke();const h=n*1.6%1;sa(i,a+(l-a)*h,o+(c-o)*h,t*.1,t*.16,"#ffcf9e"),i.restore(),i.save(),i.translate(a,(e.z-.75)*s),i.globalCompositeOperation="lighter";const u=t*(.16+.42*r*r);i.globalAlpha=.3+.7*r,xr(i,Ef,0,0,u,u),sa(i,0,0,u*.42,u*.64,"#fff3b0"),i.restore()}function FT(i,e,t){const n=t*Math.SQRT1_2,s=Math.atan2(e.vz*Math.SQRT1_2,e.vx),r=t*Xm;i.save(),i.translate(e.x*t,e.z*n),i.rotate(s),i.globalCompositeOperation="lighter",xr(i,Ef,-r*.6,0,r*1.7,r*1.7),i.globalCompositeOperation="source-over",i.beginPath(),i.moveTo(r*1.3,0),i.lineTo(r*.05,-r*.57),i.lineTo(-r*2.7,-r*.08),i.lineTo(-r*2.7,r*.08),i.lineTo(r*.05,r*.57),i.closePath(),i.strokeStyle="#70132b",i.lineWidth=2,i.stroke(),i.fillStyle="#ff412d",i.fill(),i.beginPath(),i.moveTo(r*1.3,0),i.lineTo(-r*.15,-r*.15),i.lineTo(-r*1.7,-r*.04),i.lineTo(-r*1.7,r*.04),i.lineTo(-r*.15,r*.15),i.closePath(),i.fillStyle="#ffd083",i.fill(),sa(i,r*.95,0,r*.34,r*.2,"#fff6d8"),i.restore()}function kT(i,e,t,n){const s=t*Math.SQRT1_2,r=1-e.intent/wf;i.save(),i.translate(e.x*t,(e.z-3.23)*s);const a=Math.max(11,t*.4);i.fillStyle="#152436",i.beginPath(),i.arc(0,0,a,0,Ja),i.fill(),i.lineWidth=2,i.strokeStyle="#66ffbc",i.beginPath(),i.arc(0,0,a,-Math.PI/2,r*Ja-Math.PI/2),i.stroke(),i.scale(a/12,a/12),i.rotate(.2*Math.sin(n*15)),i.fillStyle="#ffdc84",i.beginPath(),i.moveTo(-7,4),i.bezierCurveTo(-3,1,-7,-6,0,-6),i.bezierCurveTo(7,-6,3,1,7,4),i.fill(),i.beginPath(),i.arc(0,5,1.8,0,Math.PI),i.fill(),i.restore(),i.save(),i.translate(e.x*t,e.z*s),i.scale(1,Math.SQRT1_2),i.globalCompositeOperation="lighter",i.globalAlpha=.25+.5*r,xr(i,Jp,0,0,t*1.1,t*1.1);for(let o=0;o<2;o++){const l=t*(.5+o*.42)*(.55+.45*r)+t*.08*Math.sin(n*5+o*2);i.globalAlpha=(.48-o*.14)*(.35+.65*r),DT(i,0,0,l,t*.055,"#1be593")}i.restore();for(let o=0;o<3;o++){const c=o*(Ja/3)+(1-r)*2.3*(o%2?1:-1),h=Cu*r,u=(e.x+Math.sin(c)*h)*t,f=(e.z+Math.cos(c)*h)*s;i.save(),i.translate(u,f),i.globalCompositeOperation="lighter",i.globalAlpha=r*r;const d=t*.3*r;xr(i,Jp,0,0,d,d),sa(i,0,-d*.2,d*.46,d*.76,"#eafff0"),i.restore()}}function BT(i,e,t,n,s){const r=(e.x-n)*t,a=(e.z-s-.75)*t*Math.SQRT1_2,o=innerWidth/2-17,l=Math.max(32,innerHeight/2-(a<0?100:22));if(Math.abs(r)<o&&Math.abs(a)<l)return;const c=Math.min(o/Math.abs(r),l/Math.abs(a));i.save(),i.translate(n*t+r*c,s*t*Math.SQRT1_2+a*c),i.rotate(Math.atan2(a,r)),i.beginPath(),i.moveTo(12,0),i.lineTo(-7,9),i.lineTo(-3,0),i.lineTo(-7,-9),i.closePath(),i.fillStyle="#f33641",i.strokeStyle="#ffdf93",i.lineWidth=1.7,i.fill(),i.stroke(),i.restore()}function zT(i,e,t,n,s){for(const r of e.foes){if(r.kind<Et)continue;const a=e.time-r.silenced;if(a<.29){i.save(),i.translate(r.x*t,(r.z-1.3)*t*Math.SQRT1_2),i.globalAlpha=1-a/.29;for(let o=0;o<7;o++)i.rotate(Ja/7),sa(i,t*(.38+a*3.3),0,t*.21,t*.11,"#87ffdc");i.restore()}if(r.hp)if(r.kind!==Ln&&(r.intent>0||r.dash>0)&&BT(i,r,t,n,s),r.kind===Et)(r.intent>0||r.dash>0)&&UT(i,r,t,e.time);else if(r.kind===fn){r.intent>0&&OT(i,r,t,e.time);const o=e.time-r.released;if(o<.17){const l=t*(1-o/.17),c=r.originX*t,h=(r.originZ-.6)*t*Math.SQRT1_2;xr(i,Ef,c,h,l,l),sa(i,c,h,l*.27,l*.53,Du)}}else r.kind===Ln&&r.intent>0&&kT(i,r,t,e.time)}for(const r of e.thorns)r.life>0&&FT(i,r,t)}const GT=""+new URL("luna-voice-CeIqU98j.mp3",import.meta.url).href,HT=""+new URL("ember-voice-DI6qo7Zc.mp3",import.meta.url).href,VT=""+new URL("fern-voice-CvmyCDte.mp3",import.meta.url).href,WT={luna:GT,ember:HT,fern:VT},XT={start:0,avoid:1,recover:2,evolve:3,king:4,win:5,lose:6},Qp=2,$T=10,qT={bolt:.05,slice:.05,hit:.04,kill:.07,hurt:.08,xp:.03,choose:.05};class ZT{ctx;master;limiter;noiseBuffer;spoken;banks={};witch="luna";request=0;lastRemark=-1/0;voices=0;muted=!1;last={};unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window,t=window.AudioContext??e.webkitAudioContext;if(!t)return;const n=new t;this.ctx=n;const s=n.createDynamicsCompressor();s.threshold.value=-12,s.knee.value=6,s.ratio.value=16,s.attack.value=.002,s.release.value=.12,s.connect(n.destination);const r=n.createGain();r.gain.value=.7,r.connect(s),this.master=r,this.limiter=s,this.noiseBuffer=this.makeNoise(n);const a=n.createBuffer(1,1,n.sampleRate),o=n.createBufferSource();o.buffer=a,o.connect(n.destination),o.start()}silence(){this.request++,this.spoken?.stop(),this.spoken=void 0}prepare(e=this.witch){return this.witch=e,this.banks[e]??=fetch(WT[e]).then(t=>{if(!t.ok)throw new Error(`Voice bank: ${t.status}`);return t.arrayBuffer()}).then(t=>new OfflineAudioContext(1,1,24e3).decodeAudioData(t)).catch(t=>{console.warn("Voice unavailable",t),delete this.banks[e]})}speak(e,t=0){const n=this.ctx,s=this.master;if(!n||!s||this.muted)return;const r=n.currentTime;if((e==="avoid"||e==="recover")&&r-this.lastRemark<36)return;this.lastRemark=r,this.silence();const a=this.request;this.prepare().then(o=>{if(!o||this.request!==a||n.currentTime-r>1.5)return;const l=n.createBufferSource();l.buffer=o,l.connect(s),l.start(Math.max(n.currentTime,r+t),XT[e]*Qp,Qp),this.spoken=l})}mute(e){this.muted=e,e&&this.silence(),this.master&&(this.master.gain.value=e?0:.7)}play(e){const t=this.ctx;if(!t||this.muted)return;t.state==="suspended"&&t.resume();const n=t.currentTime,s=qT[e];if(s!==void 0){const a=this.last[e];if(a!==void 0&&n-a<s)return;this.last[e]=n}if(this.voices>=$T)return;const r=dw[e];this.voices++,r(this,t,n,this.release)}release=()=>{this.voices--};makeNoise(e){const t=e.createBuffer(1,e.sampleRate,e.sampleRate),n=t.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;return t}bus(e){const t=e.createGain();return t.connect(this.master),t}noise(){return this.noiseBuffer}}function Ri(i,e,t,n,s){i.frequency.setValueAtTime(t,e),i.frequency.exponentialRampToValueAtTime(Math.max(1,n),e+s)}function ni(i,e,t,n,s){i.gain.setValueAtTime(0,e),i.gain.linearRampToValueAtTime(t,e+n),i.gain.exponentialRampToValueAtTime(8e-4,e+s)}function On(i,e,t,n,s,r,a,o,l){const c=e.createBufferSource();c.buffer=i.noise();const h=e.createBiquadFilter();h.type=a,h.frequency.value=o,h.Q.value=l;const u=e.createGain();return ni(u,n,r,.002,s),c.connect(h),h.connect(u),u.connect(t),c.start(n),c.stop(n+s+.02),c}function YT(i,e,t,n){const s=i.bus(e),r=.16,a=e.createOscillator();a.type="sine",Ri(a,t,520,1180,r);const o=e.createGain();ni(o,t,.5,.004,r),a.connect(o),o.connect(s),a.start(t),a.stop(t+r+.02);const l=e.createOscillator();l.type="triangle",Ri(l,t,1560,2600,r*.7);const c=e.createGain();ni(c,t,.14,.002,r*.7),l.connect(c),c.connect(s),l.start(t),l.stop(t+r),l.onended=()=>{s.disconnect(),n()}}function KT(i,e,t,n){const s=i.bus(e),r=.14,a=e.createBufferSource();a.buffer=i.noise();const o=e.createBiquadFilter();o.type="bandpass",o.Q.value=1.4,o.frequency.setValueAtTime(3400,t),o.frequency.exponentialRampToValueAtTime(900,t+r);const l=e.createGain();ni(l,t,.42,.001,r),a.connect(o),o.connect(l),l.connect(s),a.start(t),a.stop(t+r+.02),a.onended=()=>{s.disconnect(),n()}}function JT(i,e,t,n){const s=i.bus(e),r=.12,a=e.createOscillator();a.type="sine",Ri(a,t,170,60,r);const o=e.createGain();ni(o,t,.55,.001,r),a.connect(o),o.connect(s),a.start(t),a.stop(t+r+.02),On(i,e,s,t,.03,.22,"highpass",2200,.8),a.onended=()=>{s.disconnect(),n()}}function QT(i,e,t,n){const s=i.bus(e),r=e.createOscillator();r.type="sine",Ri(r,t,220,55,.14);const a=e.createGain();ni(a,t,.5,.001,.14),r.connect(a),a.connect(s),r.start(t),r.stop(t+.16);const o=t+.05,l=On(i,e,s,o,.22,.3,"lowpass",1600,.6);l.playbackRate.setValueAtTime(1,o),l.playbackRate.exponentialRampToValueAtTime(.4,o+.22),l.onended=()=>{s.disconnect(),n()}}function jT(i,e,t,n){const s=i.bus(e),r=.09,a=e.createOscillator();a.type="sine",Ri(a,t,900,1500,r);const o=e.createGain();ni(o,t,.26,.003,r),a.connect(o),o.connect(s),a.start(t),a.stop(t+r+.02),a.onended=()=>{s.disconnect(),n()}}function ew(i,e,t,n){const s=i.bus(e),r=[640,860,1180];r.forEach((a,o)=>{const l=t+o*.07,c=.22,h=e.createOscillator();h.type="triangle",h.frequency.setValueAtTime(a,l);const u=e.createGain();ni(u,l,.3,.006,c),h.connect(u),u.connect(s),h.start(l),h.stop(l+c+.02),o===r.length-1&&(h.onended=()=>{s.disconnect(),n()})}),On(i,e,s,t,.3,.1,"highpass",5e3,.5)}function tw(i,e,t,n){const s=i.bus(e),r=.18,a=e.createOscillator();a.type="sawtooth",Ri(a,t,140,50,r);const o=e.createBiquadFilter();o.type="lowpass",o.frequency.value=900;const l=e.createGain();ni(l,t,.4,.002,r),a.connect(o),o.connect(l),l.connect(s),a.start(t),a.stop(t+r+.02),a.onended=()=>{s.disconnect(),n()}}function nw(i,e,t,n){const s=i.bus(e),r=1.1,a=e.createOscillator();a.type="triangle",Ri(a,t,320,520,.5);const o=e.createGain();o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(.4,t+.1),o.gain.setValueAtTime(.4,t+.6),o.gain.exponentialRampToValueAtTime(8e-4,t+r),a.connect(o),o.connect(s),a.start(t),a.stop(t+r+.05);const l=e.createOscillator();l.type="sine",l.frequency.setValueAtTime(520*1.5,t);const c=e.createGain();c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(.16,t+.25),c.gain.exponentialRampToValueAtTime(6e-4,t+r*.9),l.connect(c),c.connect(s),l.start(t+.08),l.stop(t+r),On(i,e,s,t+.05,r-.1,.1,"highpass",4500,.4),a.onended=()=>{s.disconnect(),n()}}function iw(i,e,t,n){const s=i.bus(e),r=1,a=e.createOscillator();a.type="sawtooth",Ri(a,t,260,60,r);const o=e.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(1400,t),o.frequency.exponentialRampToValueAtTime(140,t+r);const l=e.createGain();l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(.42,t+.08),l.gain.exponentialRampToValueAtTime(7e-4,t+r),a.connect(o),o.connect(l),l.connect(s),a.start(t),a.stop(t+r+.05),On(i,e,s,t,r*.6,.12,"lowpass",600,.6),a.onended=()=>{s.disconnect(),n()}}function sw(i,e,t,n){const s=i.bus(e),a=On(i,e,s,t,.05,.22,"bandpass",2600,1.2);a.onended=()=>{s.disconnect(),n()}}function rw(i,e,t,n){const s=i.bus(e),r=On(i,e,s,t,.56,.38,"bandpass",480,1.3),a=e.createOscillator();a.type="triangle",Ri(a,t,155,380,.44);const o=e.createGain();ni(o,t,.34,.16,.53),a.connect(o).connect(s),a.start(t),a.stop(t+.55),r.onended=()=>{s.disconnect(),n()}}function aw(i,e,t,n){const s=i.bus(e);On(i,e,s,t,.16,.22,"highpass",2100,.8);const r=On(i,e,s,t,.29,.75,"bandpass",1480,10);r.onended=()=>{s.disconnect(),n()}}function ow(i,e,t,n){const s=i.bus(e),r=e.createOscillator(),a=e.createGain();Ri(r,t,140,1510,.29),ni(a,t,.35,.19,.45),r.connect(a).connect(s),r.start(t),r.stop(t+.5);const o=On(i,e,s,t+.22,.68,.44,"bandpass",3280,3);o.playbackRate.exponentialRampToValueAtTime(.35,t+.87),o.onended=()=>{s.disconnect(),n()}}function lw(i,e,t,n){const s=On(i,e,i.bus(e),t,.48,.57,"bandpass",370,2.8);s.playbackRate.exponentialRampToValueAtTime(.43,t+.45),s.onended=n}function cw(i,e,t,n){const s=On(i,e,i.bus(e),t,.55,.33,"bandpass",1360,16);s.playbackRate.exponentialRampToValueAtTime(2.8,t+.55),s.onended=n}function hw(i,e,t,n){const s=i.bus(e);ni(s,t,.22,.005,1.19);for(const r of[396,1054,1911]){const a=e.createOscillator();a.frequency.value=r,a.connect(s),a.start(t),a.stop(t+1.2),r===396&&(a.onended=n)}}function uw(i,e,t,n){const s=i.bus(e);On(i,e,s,t,.061,.31,"bandpass",2400,.84);const r=On(i,e,s,t,.34,.65,"lowpass",880,1.3);r.playbackRate.setValueAtTime(1.35,t),r.playbackRate.exponentialRampToValueAtTime(.34,t+.26),r.onended=()=>{s.disconnect(),n()}}function fw(i,e,t,n){const s=i.bus(e);On(i,e,s,t,.31,.22,"bandpass",2400,2).playbackRate.exponentialRampToValueAtTime(.42,t+.28);const a=e.createOscillator(),o=e.createGain();Ri(a,t,1450,878,.083),ni(o,t,.084,.008,.48),a.connect(o).connect(s),a.start(t),a.stop(t+.51),a.onended=()=>{s.disconnect(),n()}}const dw={bolt:YT,slice:KT,hit:JT,kill:QT,xp:jT,level:ew,hurt:tw,win:nw,lose:iw,choose:sw,warning:rw,ward:aw,evolve:ow,snort:lw,draw:cw,knell:hw,flare:uw,bloom:fw},jp={calm:24,hit:46,joy:19,resolve:33,cheer:11,shock:45,wink:25,down:52},pw=new _n({color:5385010,side:Kn});function e0(i){const e=[],t=[];for(let r=0;r<=20;r++){const a=r/20,o=.121+.417*a,l=1-(2*a-1)**2,c=.56+(i?.088:-.039)*l,h=.582-.64*o*o,u=.008+.023*Math.pow(l,.6);e.push(o,c+u,h,o,c-u*.75,h);const f=r*2;r&&t.push(f-2,f-1,f,f,f-1,f+1)}const n=new Jt;n.setAttribute("position",new ct(e,3)),n.setIndex(t);const s=new Pt(n,pw);return s.visible=!1,s}function mw(i,e){const t=i.geometry,n=t.getAttribute("position"),s=t.getAttribute("uv"),r=new qt(new Float32Array(n.count*3),3),a=new qt(new Float32Array(n.count*3),3),o=new qt(new Float32Array(n.count*3),3);for(let l=0;l<n.count;l++){const c=n.getX(l),h=n.getY(l),u=n.getZ(l),f=Math.abs(c);if(f<.065||f>.632||u<.235||h<3.5||h>4.22)continue;const d=!e&&s.getX(l)>.9,p=Math.min(1,Math.abs(f-.329)/.206),_=e||d?1:st.smoothstep(h,3.52,3.72)*(1-st.smoothstep(h,4,4.19))*st.smoothstep(f,.068,.14)*(1-st.smoothstep(f,.51,.61)),g=3.81+(h-3.83)*(e?.018:d?.17:.08)-h,v=e?-.015:d?.009:0,S=_*(g-.039*(1-p*p)),M=_*(g+.088*(1-p*p));r.setXYZ(l,0,S,v),a.setXYZ(l,0,M,v),c<0&&o.setXYZ(l,0,M,v)}t.morphTargetsRelative=!0,t.morphAttributes.position=[r,a,o],i.updateMorphTargets()}class gw{lids=[];left;right;mouth;cell=-1;relaxed=e0(!1);relaxedRight=this.relaxed.clone();smiling=e0(!0);smilingRight=this.smiling.clone();constructor(e){this.relaxedRight.scale.x=this.smilingRight.scale.x=-1,e.getObjectByName("Head").add(this.relaxed,this.relaxedRight,this.smiling,this.smilingRight),this.left=e.getObjectByName("BrowL"),this.right=e.getObjectByName("BrowR"),e.traverse(t=>{if(!(t instanceof Pt))return;const n=t.material;n.name==="mouth"&&(this.mouth=n.map),(n.name==="face"||n.name==="material")&&(mw(t,n.name==="material"),this.lids.push(t.morphTargetInfluences))})}pose(e,t,n){const s=e==="joy"||e==="cheer"||e==="hit",r=e==="wink",a=s||r?t:0;for(const c of this.lids)c[0]=n*(1-a),c[1]=s?a:0,c[2]=r?a:0;this.relaxed.visible=this.relaxedRight.visible=n>.76&&a<.2,this.smiling.visible=s&&a>.75,this.smilingRight.visible=a>.75;const o=(e==="resolve"?-.36:e==="down"||e==="hit"?.29:0)*t;this.left.rotation.z=o,this.right.rotation.z=-o;const l=t>.3?jp[e]:jp.calm;l!==this.cell&&(this.cell=l,this.mouth.offset.set(l%8/8,(Math.floor(l/8)-3)/8-(l===24?0:.006)))}}const Wt=st.smoothstep,_w=new Gn,t0=new Gt;class ri{saved=new Gt;active=!1;joint;constructor(e,t){this.joint=e.getObjectByName(t)}turn(e,t,n){this.active||this.saved.copy(this.joint.quaternion),this.active=!0,t0.setFromEuler(_w.set(e,t,n)),this.joint.quaternion.premultiply(t0)}restore(){this.active&&(this.joint.quaternion.copy(this.saved),this.active=!1)}}class xw{face;spine;head;right;left;elbow;wrist;wand;thigh;tail;lock;calf;brim;entrance=0;pose="calm";start=-1/0;duration=0;expression="calm";witch;constructor(e,t){this.witch=t,this.face=new gw(e),this.spine=new ri(e,"Spine"),this.head=new ri(e,"Head"),this.right=new ri(e,"UpperArmR"),this.left=new ri(e,"UpperArmL"),this.elbow=new ri(e,"ForearmR"),this.wrist=new ri(e,"HandR"),this.wand=new ri(e,"GripL"),this.thigh=new ri(e,"ThighR"),this.tail=new ri(e,"HairTipL"),this.lock=new ri(e,"HairTipR"),this.calf=new ri(e,"ShinR"),this.brim=new ri(e,"Hat")}restore(){this.spine.restore(),this.head.restore(),this.right.restore(),this.left.restore(),this.elbow.restore(),this.wrist.restore(),this.wand.restore(),this.thigh.restore(),this.tail.restore(),this.lock.restore(),this.calf.restore(),this.brim.restore()}react(e,t,n){this.pose=e,this.start=t,this.duration=n}animate(e,t){const n=e%8.6,s=e-this.start,r=t&&n>2.12&&n<2.92,a=r?"wink":s<this.duration?this.pose:"calm",o=r?Wt(n,2.12,2.27)*(1-Wt(n,2.74,2.92)):Wt(s,0,.06)*(1-Wt(s,this.duration-.15,this.duration)),l=Math.min(Math.abs(n-1.08),Math.abs(n-4.91),Math.abs(n-5.17),Math.abs(n-7.77));if(this.expression=o>.3?a:"calm",this.face.pose(a,o,1-Wt(l,.012,.088)),t){const c=Math.sin(e*2.3);if(this.witch==="ember")this.left.turn(-.12,.14,.22+c*.045),this.wand.turn(-.17,-.18,.07+.05*c),this.right.turn(-.1,.17,-.24),this.elbow.turn(-.26,-.2,.38),this.wrist.turn(.08,.45,-.23);else if(this.witch==="fern"){const h=r?o:0;this.left.turn(-.12,.24,.34+.06*c),this.wand.turn(-.38+.04*c,-.28,.18+.11*h),this.right.turn(-.39-.13*h,-.07,.22),this.elbow.turn(-.76,.12,.32),this.wrist.turn(-.15,.13,.31),this.head.turn(-.04,-.13,.14-.18*h),this.spine.turn(.146*h,-.045,-.058)}this.spine.turn(.014*c,0,.021*c),this.tail.turn(.029*c,0,.081*Math.sin(e*2.3-.54)),this.lock.turn(-.023*c,0,.066*Math.sin(e*2.3-.88)),this.brim.turn(.032*Math.sin(e*2.3-.41),0,0)}r?this.head.turn(-.04*o,0,.16*o):a==="hit"?(this.spine.turn(-.21*o,0,-.08*o),this.head.turn(-.08*o,0,.12*o)):(a==="joy"||a==="wink")&&this.head.turn(-.055*o,0,.09*o)}cast(e,t,n,s){if(this.witch==="luna")return;const r=Wt(t,0,n*.55)*(1-Wt(t,n*.55,n)),a=Wt(t,n*.58,n)*(1-Wt(t,n,1)),o=s*(a-r*.62);if(this.witch==="fern"){const l=e===1,c=s*r;this.left.turn((l?.49:-.22)*o,.16*o,(l?-.43:.37)*o),this.wand.turn((l?-.58:.39)*o,.21*o,(l?-.46:.54)*o),this.right.turn(-.29*c,.22*c,(l?-.71:.43)*o),this.elbow.turn(-.27*o,.17*o,.43*c),this.brim.turn(-.12*o,0,-.084*o);return}if(e===2)this.left.turn(-.52*o,.24*o,.3*o),this.wand.turn(.71*o,0,-.17*o),this.right.turn(-.13*o,0,-.44*o),this.brim.turn(.13*o,0,0);else{const l=e?-o:o;this.left.turn(-.16*o,.37*l,.25*l),this.wand.turn(.33*o,0,.49*l),this.right.turn(.21*o,-.29*l,-.23*l)}}celebrate(e){this.entrance=Math.atan2(Math.sin(e),Math.cos(e))}victory(e,t){const n=Wt(t,.03,.42),s=Wt(t,.19,.41)*(1-Wt(t,.41,.56)),r=st.clamp((t-.48)/.67,0,1),a=4*r*(1-r),o=Wt(t,.45,1.12),l=Wt(t,1.09,1.2)*(1-Wt(t,1.2,1.43)),c=Wt(t,1.22,1.58),h=c*Math.sin((t-1.56)*15)*Math.exp(-Math.max(0,t-1.8)*2.7),u=Math.sin(Math.max(0,t-1.16)*17)*Math.exp(-Math.max(0,t-1.16)*4);if(e.rotation.y=this.entrance*(1-n)+Math.PI*2*o-.18*c,e.position.y=.62*a,e.scale.y=e.scale.x*(1-.072*s-.09*l+.028*u),this.spine.turn(.29*s-.14*a+.25*l,.12*a,-.08*c),this.head.turn(.16*s-.1*a+.15*l-.08*c,.13*c,.105*c+.09*u),this.brim.turn(.14*u,0,.16*a),this.witch==="ember"){const _=Wt(t,1.26,1.52)*(1-Wt(t,1.7,2.14));this.left.turn(-.38*s,.26*c,.86*a+.68*c+.66*_),this.wand.turn(.2*a+.1*c+.3*_-.14*u,-.66*a-.7*c,.77*a+.48*c+.83*_),this.right.turn(-.31*s,.22*c,-1.41*a+.42*c),this.elbow.turn(-.26*c,0,.8*c),this.wrist.turn(0,.61*c,0)}else if(this.witch==="fern"){const _=Wt(t,1.32,1.73)*(1-Wt(t,1.82,2.32));this.spine.turn(.39*_,-.17*c,.13*c),this.head.turn(-.06*c,.09*c,-.14*c),this.right.turn(-.39*c,.17*c,-1.24*a+.14*c),this.elbow.turn(-.97*c,0,.33*c),this.wrist.turn(-.22*c,.15*c,.22*c),this.left.turn(-.36*s,.18*c,.47*a+.31*c+.11*_),this.wand.turn(-.55*c,-.32*c,.07*c-.38*_),this.brim.turn(-.19*_,0,-.07*c),e.scale.y*=1-.064*_}else this.right.turn(-.36*s-.27*c,0,-.93*a-1.08*c+.06*h),this.elbow.turn(-.16*c,0,1.09*c-.26*h),this.wrist.turn(0,.93*c,.19*c-.25*h),this.left.turn(-.44*s,-.15*c,.48*a+.21*c),this.wand.turn(.5*c-.21*u,-.05*c,-.18*c);const f=(this.witch==="fern"?.34:1)*Wt(t,1.28,1.64)*(1-Wt(t,2.04,2.42));this.thigh.turn(-.22*f,0,-.16*f),this.calf.turn(1.02*a+.95*f,0,0),this.tail.turn(.36*a-.23*u,0,.48*a-.13*f),this.lock.turn(.24*a-.17*u,0,.33*a+.16*f);const d=t<.42?"shock":t<1.27?"joy":this.witch==="fern"?t<2.09?"joy":"calm":t<1.77?"cheer":"wink",p=1-Wt(t,2.26,2.5);this.expression=d,this.face.pose(d,p,0)}}const vw=""+new URL("daybreak-DFiKg6dF.svg",import.meta.url).href,ng=new mm().load(vw);ng.colorSpace=Xt;const ic=new oe,ig=new oe,sc=new _n({map:ng,transparent:!0,depthTest:!1,depthWrite:!1}),ma=new Pt(new kn(2,2),sc);ma.frustumCulled=!1;ma.renderOrder=1e3;ma.visible=!1;sc.onBeforeCompile=i=>{i.uniforms.stageCenter={value:ic},i.uniforms.stageScale={value:ig},i.vertexShader=`uniform vec2 stageCenter;
    uniform vec2 stageScale;
    varying vec2 vMapUv;
    void main() {
      vMapUv = (uv - stageCenter) * stageScale + .5;
      gl_Position = vec4(position.xy, 0., 1.);
    }`};function Mw(i,e,t,n,s){const r=st.smootherstep(s,1.75,2.5),a=t>e,o=a?.5:.5-.25*r,l=a?.5-.211*r:.5;ic.set(o,1-l),ig.set(e/(10*n),t/(5*n)),sc.opacity=st.smoothstep(s,.58,1.14),ma.visible=sc.opacity>0,i.setViewOffset(e,t,e*(.5-o),t*(.5-l),e,t)}const ka=2*Math.PI,yw=["#fff4c4","#ffbd65","#ff8e90","#fbe4fd"],n0=new Path2D("M0 -16L8 -3L22 -13L18 7L0 10L3 4L-1 0L2 -5Z"),i0=new Path2D("M0 10L18 7L18 12L0 15Z");function Sw(i,e,t,n,s){const r=(e-.22)/.7,a=st.smoothstep(r,.18,.91),o=Math.min(s/30,2.2)*(.63+.45*Math.sin(r*Math.PI));i.save(),i.translate(t,n-Math.sin(r*Math.PI)*s*1.49),i.globalAlpha=1-st.smoothstep(r,.52,1),i.lineJoin="round",i.lineWidth=1.45,i.strokeStyle="#85283d",i.shadowColor="#ffd564",i.shadowBlur=13;for(let l=-1;l<=1;l+=2)i.save(),i.scale(l*o,o),i.translate(53*a,23*a*a),i.rotate(a*1.8),i.fillStyle="#ffbd4d",i.fill(n0),i.fillStyle="#ffe897",i.fill(i0),i.stroke(n0),i.stroke(i0),i.fillStyle="#b71f4d",i.beginPath(),i.ellipse(11,2,2.3,3.2,.25,0,ka),i.fill(),i.restore();i.globalCompositeOperation="lighter",i.scale(o,o),i.strokeStyle="#ffe79a",i.lineWidth=2.2*(1-a),i.beginPath(),i.arc(0,0,21+51*a,0,ka),i.stroke(),i.fillStyle="#fff7c1";for(let l=0;l<12;l++){i.rotate(ka/12);const c=16+a*(l%2?84:51);i.beginPath(),i.ellipse(c,0,1+11*a,1.5,0,0,ka),i.fill()}i.restore()}function bw(i,e,t,n,s){const r=Math.min(t,n);i.save(),i.translate(t*ic.x,n*(1-ic.y));for(let a=0;a<76;a++){const o=a*.618034%1,l=e-.56-o*.77;if(l<=0)continue;const c=a*2.39996,u=(1-(1-Math.min(1,l*1.7))**3)*(.3+.45*(a*.376%1)),f=Math.cos(c)*u*t,d=Math.sin(c)*u*n-.18*n+(l-.3)**2*.14*n,p=st.smoothstep(Math.abs(f)/r,.13,.26),_=Math.max(1.9,r*.006)*(1+o);i.save(),i.translate(f,d),i.globalAlpha=s*p*Math.min(1,l*7,Math.max(0,(2.3-l)*2)),i.fillStyle=yw[a%4],a%3===0?(i.scale(_,_),i.beginPath(),i.moveTo(0,-2.8),i.quadraticCurveTo(.1,-.17,1.7,0),i.quadraticCurveTo(.1,.17,0,2.8),i.quadraticCurveTo(-.1,.17,-1.7,0),i.quadraticCurveTo(-.1,-.17,0,-2.8),i.fill()):(i.rotate(c+l*4),i.beginPath(),i.ellipse(0,0,_*.78*Math.abs(Math.cos(c+l*6)),_*1.65,0,0,ka),i.fill()),i.restore()}i.restore()}const Tw=`<svg viewBox="0 0 400 165" role="img" aria-label="Midnight Coven" class="wordmark">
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
</svg>`,ww=`<svg class="clock-ribbon" viewBox="0 0 108 84" aria-hidden="true" preserveAspectRatio="none">
  <path d="M8 -6H100L98 52L85 51L82 61L54 70L26 61L23 51L10 52Z" fill="#20142f" stroke="#422035" stroke-width="3"/>
  <path d="M11 -6H97L95 49L84 48L80 58L54 67L28 58L24 48L13 49Z" fill="#481f43" stroke="#e9a357" stroke-width="1.6"/>
  <path d="M16 -6H92L91 44L81 44L77 54L54 62L31 54L27 44L17 44Z" fill="#241431" stroke="#a56a5c" stroke-width=".8"/>
  <path d="M27 54L54 62L81 54L54 66Z" fill="#ffd583"/>
  <path d="M54 53L58 63L67 65L58 68L54 81L50 68L41 65L50 63Z" fill="#fcca77" stroke="#5a3345"/>
  <path d="M54 57L56 65L54 74L52 65Z" fill="#fff0bb"/>
  <path d="M9 37L13 41L17 37L13 32ZM99 37L95 41L91 37L95 32Z" fill="#ffce78"/>
</svg>`,Ew=`<svg class="compass" viewBox="0 0 68 68" aria-hidden="true">
  <path d="M5 34L0 38L7 41L3 47L12 46Q24 67 53 52L62 55L59 46L67 42L62 37L65 32L58 29Q55 8 36 5L28 1L22 7L14 6L13 12L4 15L8 20ZM32 6a26 26 0 1 0 .01 0Z" fill-rule="evenodd" fill="#2e1936" stroke="#ba7149"/>
  <circle cx="32" cy="32" r="26.5" stroke="#ffe596" fill="none" stroke-width="2.3"/>
  <path d="M9 34A24 24 0 0 0 52 45Q34 62 12 38Z" fill="#faac50"/>
  <path d="M17 49C18 55 26 61 32 54C38 61 46 55 47 49L34 52L32 50L30 52Z" fill="#a93959" stroke="#f7b961"/>
  <path d="M32 45L35 52L41 54L35 56L32 66L29 56L23 54L29 52Z" fill="#ffeea6" stroke="#a45b47"/>
  <path d="M32 50L34 54L32 60L30 54Z" fill="#ee5464"/>
</svg>`,lt="#2b1333",Aw="#f9e9c6",Pa="#38213d",Eh="#241023",Ui="#932743",Ur="#5c1529",Ia="#c84f6e",s0="#1d1028",_l="#3a2548",tn="#c99a4a",tr="#8a641f",xi="#f3d68c",vi="#33c9d4",Ah="#1b8891",Bt="#b4f4f0",nr="#fff6da",ft=(i,e,t,n=nr)=>`<path d="M${i} ${e-4*t}Q${i+t} ${e-t} ${i+4*t} ${e}Q${i+t} ${e+t} ${i} ${e+4*t}Q${i-t} ${e+t} ${i-4*t} ${e}Q${i-t} ${e-t} ${i} ${e-4*t}Z" stroke="${tr}" stroke-width=".9" fill="${n}"/>`,Wn='<svg viewBox="-5 -5 74 74" aria-hidden="true">',Uu={slice:`${Wn}
<g transform="rotate(-24 32 32)">
<path d="M14 10 C8 8 6 16 10 18 C4 24 2 36 10 46 C20 56 38 54 46 44 C34 50 18 44 14 32 C11 23 18 14 26 12 C21 8 17 9 14 10Z" fill="${Ui}" stroke="${lt}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M12 16 C8 24 8 34 14 42 C11 32 12 23 18 16Z" fill="${Ur}"/>
<path d="M18 13 C28 11 36 18 40 28 C35 20 27 15 19 16Z" fill="${Ia}"/>
<path d="M44 42 L50 48 L45 50 L41 46Z" fill="${tn}" stroke="${lt}" stroke-width="2"/>
<path d="M46 44 L50 48" stroke="${xi}" stroke-width="1.6"/>
</g>
<path d="M49 9Q38 29 18 33Q40 32 49 9" fill="${tn}"/>
${ft(50,10,2.4)}
${ft(22,50,1.8,Bt)}
</svg>`,return:`${Wn}
<path d="M22 8C56 0 69 46 44 55M43 55C6 68-4 17 22 8Z" fill="none" stroke="${tr}" stroke-width="1.7" stroke-dasharray="1 4" stroke-linecap="round"/>
<g transform="translate(12 8) rotate(14)">
<path d="M18 4 A11 11 0 1 0 18 24 A8 8 0 1 1 18 4Z" fill="${Ui}" stroke="${lt}" stroke-width="2.4"/>
<path d="M17 6A8 8 0 0 0 17 21 A5.5 5.5 0 0 1 17 6Z" fill="${Ia}"/>
<path d="M4 14L-6 10M4 14L-7 16M4 14L-5 19" stroke="${tn}" stroke-width="2" stroke-linecap="round"/>
</g>
<g transform="translate(52 56) rotate(-166)">
<path d="M18 4 A11 11 0 1 0 18 24 A8 8 0 1 1 18 4Z" fill="${vi}" stroke="${lt}" stroke-width="2.4"/>
<path d="M17 6A8 8 0 0 0 17 21 A5.5 5.5 0 0 1 17 6Z" fill="${Bt}"/>
<path d="M4 14L-6 10M4 14L-7 16M4 14L-5 19" stroke="${tn}" stroke-width="2" stroke-linecap="round"/>
</g>
${ft(34,12,1.3)}
${ft(52,44,1.6,Bt)}
</svg>`,volley:`${Wn}
<g transform="translate(32 54)">
<path d="M0 0 L-5 -38 L2 -30 L7 -40 L0 0Z" fill="${vi}" stroke="${lt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M0 0 L2 -30 L-2 -24Z" fill="${Ah}"/>
<path d="M0 0 L-18 -30 L-9 -24 L-7 -34 L0 0Z" fill="${Ui}" stroke="${lt}" stroke-width="2.2" stroke-linejoin="round" transform="rotate(-8)"/>
<path d="M0 0 L22 -28 L12 -22 L12 -32 L0 0Z" fill="${Ui}" stroke="${lt}" stroke-width="2.2" stroke-linejoin="round" transform="rotate(8)"/>
<path d="M0 0 L-9 -24 L-5 -20Z" fill="${Ia}" transform="rotate(-8)"/>
<path d="M0 0 L12 -22 L7 -18Z" fill="${Ia}" transform="rotate(8)"/>
<path d="M-6 2 Q0 -6 6 2 Q0 8 -6 2Z" fill="${tn}" stroke="${lt}" stroke-width="2"/>
</g>
${ft(16,10,2,Bt)}
${ft(48,14,2.3)}
${ft(32,6,1.6,Bt)}
</svg>`,loom:`${Wn}
<path d="M32 6 L56 32 L32 58 L8 32Z" fill="${Pa}" stroke="${tn}" stroke-width="3.6" stroke-linejoin="round"/>
<path d="M32 6 L56 32 L32 32Z" fill="${_l}" opacity="0.45"/>
<path d="M8 32 L32 32 L32 58Z" fill="${Eh}" opacity="0.4"/>
<path d="M16 34 L28 46 M36 22 L50 30 M22 20 L42 44" stroke="${vi}" stroke-width="2.2" stroke-linecap="round" opacity="0.9"/>
${ft(32,6,1.7,xi)}
${ft(56,32,1.7,xi)}
${ft(32,58,1.7,xi)}
${ft(8,32,1.7,xi)}
${ft(16,34,1.8,nr)}
${ft(28,46,1.8,nr)}
${ft(36,22,1.8,nr)}
${ft(50,30,1.8,nr)}
${ft(22,20,1.8,nr)}
${ft(42,44,1.8,nr)}
</svg>`,nova:`${Wn}
<g>
<path d="M32 4L37 24L32 32L27 24Z" fill="${Ui}" stroke="${lt}" stroke-width="2"/>
<path d="M60 32L40 37L32 32L40 27Z" fill="${tn}" stroke="${lt}" stroke-width="2"/>
<path d="M32 60L27 40L32 32L37 40Z" fill="${Ui}" stroke="${lt}" stroke-width="2"/>
<path d="M4 32L24 27L32 32L24 37Z" fill="${tn}" stroke="${lt}" stroke-width="2"/>
<path d="M14 14L26 25L32 32L24 27Z" fill="${Ur}" stroke="${lt}" stroke-width="1.8"/>
<path d="M50 14L38 25L32 32L40 27Z" fill="${tr}" stroke="${lt}" stroke-width="1.8"/>
<path d="M50 50L38 39L32 32L40 37Z" fill="${Ur}" stroke="${lt}" stroke-width="1.8"/>
<path d="M14 50L26 39L32 32L24 37Z" fill="${tr}" stroke="${lt}" stroke-width="1.8"/>
</g>
<circle cx="32" cy="32" r="10.5" fill="${vi}" stroke="${lt}" stroke-width="2.4"/>
<path d="M32 22.5 L37 30 L32 36 L27 30Z" fill="${Bt}"/>
<path d="M27 37A9 9 0 0 1 24 29Z" fill="${Ah}"/>
${ft(50,50,2)}
${ft(14,50,1.8,Bt)}
${ft(14,14,1.8,Bt)}
</svg>`,meteor:`${Wn}
<g transform="rotate(32 32 32)">
<path d="M30 2C20 18 8 26 6 42C14 36 20 32 24 36C20 48 22 54 30 58C28 44 34 36 44 36C38 44 40 50 46 54C44 40 46 30 38 20C34 24 30 24 28 18C32 12 32 6 30 2Z" fill="${Ui}" stroke="${lt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M30 6C24 16 16 24 12 36C18 32 22 30 24 34C28 24 28 16 30 6Z" fill="${tn}"/>
<circle cx="24" cy="18" r="6.5" fill="${Bt}" stroke="${lt}" stroke-width="2"/>
<path d="M21 14A6.5 6.5 0 0 0 21 22Z" fill="${vi}"/>
</g>
${ft(48,14,2)}
${ft(12,44,1.8,Bt)}
${ft(50,40,1.6)}
</svg>`,pierce:`${Wn}
<g transform="rotate(-18 32 32)">
<path d="M4 34C14 30 16 36 24 32C28 42 20 46 10 44C18 50 30 50 36 40" fill="none" stroke="${Pa}" stroke-width="3.2" stroke-linecap="round" opacity="0.5"/>
<path d="M4 30C16 28 26 30 34 30L34 24L60 30L34 36L34 30" fill="${Aw}" stroke="${lt}" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M34 24L52 30L34 36Z" fill="${tn}" stroke="${lt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M34 24L46 29L34 30Z" fill="${xi}"/>
<path d="M4 30C16 29 24 30 30 30" stroke="${Bt}" stroke-width="1.6" opacity="0.8"/>
</g>
${ft(16,16,2.2,Bt)}
${ft(44,48,1.8)}
</svg>`,force:`${Wn}
<path d="M32 4C22 18 14 26 16 38C17 46 23 52 32 52C41 52 47 46 48 38C49 30 44 26 42 20C42 28 38 30 36 26C38 18 34 10 32 4Z" fill="${Ui}" stroke="${lt}" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M30 12C24 22 19 28 20 37C21 43 25 47 30 47C24 44 22 38 23 32C25 24 28 18 30 12Z" fill="${Ur}"/>
<path d="M32 16C27 25 23 31 24 38C25 43 28 46 32 46C36 46 39 43 39 38C40 32 35 28 34 22C34 27 31 28 30 24C32 21 33 18 32 16Z" fill="${tn}" stroke="${lt}" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M31 24C28 30 26 34 27 38C27 41 29 43 31 44C28 40 28 35 29 31Z" fill="${tr}"/>
<path d="M32 30C29 35 28 38 29 41C30 43 32 44 32 44C32 42 30 39 31 36Z" fill="${Bt}"/>
${ft(46,16,2)}
${ft(16,44,1.8,Bt)}
</svg>`,ward:`${Wn}
<path d="M32 4L54 12C54 32 48 50 32 60C16 50 10 32 10 12Z" fill="${s0}" stroke="${lt}" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M32 4L54 12C54 32 48 50 32 60Z" fill="${_l}" opacity="0.6"/>
<path d="M32 8L50 15C49.5 32 45 46 32 55Z" fill="none" stroke="${tn}" stroke-width="2.2"/>
<path d="M14 15L32 8L32 55C19 46 14.5 32 14 15Z" fill="none" stroke="${tr}" stroke-width="2.2"/>
<g transform="translate(32 30)">
<path d="M0-13Q10-23 13-9Q24-5 15 6Q14 18 1 13Q-7 21-13 10Q-24 6-15-5Q-14-18 0-13Z" stroke="${xi}" stroke-width="1.9" fill="#dc496a"/>
<path d="M-14-4Q-5-12 6-7Q11-5 13-10M14 6Q11-5 1-6M-6 13Q4 11 7 4M-13 8Q-2 6-5-8" stroke="${Ur}" stroke-width="2" fill="none"/>
<circle r="5.6" fill="${tn}" stroke="${lt}" stroke-width="1.8"/>
<circle r="2.3" fill="${xi}"/>
</g>
${ft(46,14,1.8,Bt)}
${ft(18,46,1.6,Bt)}
</svg>`,boots:`${Wn}
<g transform="translate(6 6) rotate(-6)">
<path d="M10 10L10 34Q10 42 18 44L44 44L44 36L30 34L28 20L18 16Z" fill="${s0}" stroke="${lt}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M10 10L10 30Q13 26 18 26L18 16Z" fill="${_l}"/>
<path d="M18 44L44 44L44 50L14 50Z" fill="${Eh}" stroke="${lt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M10 20L18 18M10 26L18 24" stroke="${tn}" stroke-width="2" stroke-linecap="round"/>
<rect x="9" y="12" width="10" height="5" rx="1.5" fill="${tn}" stroke="${lt}" stroke-width="1.6" transform="rotate(-10 14 14)"/>
</g>
<g transform="translate(34 16)">
<path d="M0 10C6 2 16 -2 24 2C17 2 12 6 9 12C14 10 19 12 22 18C15 15 9 16 5 20C8 24 7 28 2 30C3 24 0 20 -4 18C-2 14 -2 11 0 10Z" fill="${Ui}" stroke="${lt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M2 12C7 6 14 3 20 4C14 5 9 9 7 14Z" fill="${Ur}"/>
</g>
<path d="M12 50Q4 54 -2 50M12 54Q2 58 -4 52" fill="none" stroke="${vi}" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
${ft(50,50,2,Bt)}
${ft(54,20,1.6)}
</svg>`,magnet:`${Wn}
<path d="M46 8A26 26 0 1 0 46 56L46 44A14 14 0 1 1 46 20Z" fill="${Pa}" stroke="${lt}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M44 10A24 24 0 0 0 44 30Z" fill="${_l}" opacity="0.7"/>
<path d="M46 8L46 20L38 20L38 8Z" fill="${tn}" stroke="${lt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M46 44L46 56L38 56L38 44Z" fill="${tn}" stroke="${lt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M39 10L39 18" stroke="${xi}" stroke-width="1.6"/>
<path d="M39 46L39 54" stroke="${xi}" stroke-width="1.6"/>
<path d="M6 22Q16 30 18 32" stroke="${vi}" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
<path d="M4 34Q15 34 18 34" stroke="${vi}" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
<path d="M6 46Q16 38 18 36" stroke="${vi}" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
${ft(6,22,2,Bt)}
${ft(4,34,2,Bt)}
${ft(6,46,2,Bt)}
</svg>`,ricochet:`${Wn}
<path d="M6 46L22 28L34 43L58 12" fill="none" stroke="${Pa}" stroke-width="4.8" stroke-linejoin="round"/>
<path d="M6 46L22 28L34 43L58 12" fill="none" stroke="${Bt}" stroke-width="1.8"/>
<g transform="translate(22 28)">
<path d="M0 -10L4 -2L10 0L4 2L0 10L-4 2L-10 0L-4 -2Z" fill="${vi}" stroke="${lt}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M0 -10L-4 -2L-10 0Z" fill="${Ah}"/>
<path d="M0 -10L4 -2L0 0Z" fill="${Bt}"/>
</g>
<g transform="translate(58 12)">
<path d="M0 -9L3.6 -1.8L9 0L3.6 1.8L0 9L-3.6 1.8L-9 0L-3.6 -1.8Z" fill="${tn}" stroke="${lt}" stroke-width="2" stroke-linejoin="round"/>
<path d="M0 -9L-3.6 -1.8L-9 0Z" fill="${tr}"/>
</g>
<g transform="translate(6 46)">
<path d="M0 -7L2.8 -1.4L7 0L2.8 1.4L0 7L-2.8 1.4L-7 0L-2.8 -1.4Z" fill="${tn}" stroke="${lt}" stroke-width="1.8" stroke-linejoin="round"/>
</g>
${ft(40,20,1.8,Bt)}
</svg>`,eclipse:`${Wn}
<path d="M32 10L32 3M32 54L32 61M10 32L3 32M54 32L61 32M17 17L12 12M47 17L52 12M17 47L12 52M47 47L52 52" stroke="${tn}" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/>
<circle cx="27" cy="32" r="18" fill="${Ui}" stroke="${lt}" stroke-width="2.4"/>
<circle cx="37" cy="32" r="18" fill="${vi}" stroke="${lt}" stroke-width="2.4"/>
<circle cx="32" cy="32" r="15.5" fill="${Eh}" stroke="${lt}" stroke-width="2.4"/>
<path d="M16 24A15.5 15.5 0 0 0 16 40A20 20 0 0 1 16 24Z" fill="${Ia}" opacity="0.9"/>
<path d="M48 24A15.5 15.5 0 0 1 48 40A20 20 0 0 0 48 24Z" fill="${Bt}" opacity="0.9"/>
<path d="M23 32Q32 23 41 32Q32 41 23 32Z" fill="${xi}"/>
<path d="M32 28L34 32L32 36L30 32Z" fill="${Pa}"/>
${ft(32,3,1.8)}
${ft(32,61,1.8,Bt)}
</svg>`},vs={luna:{name:"Luna",gift:"Moonlight",detail:"Powerful bolts on every cast.",model:Im,portrait:e2,tip:[.085,1.231,.011],gleam:"#ffecce"},ember:{name:"Ember",gift:"Kindle",detail:"Every third shot explodes.",model:t2,portrait:n2,tip:[0,1.231,.011],gleam:"#ffb542"},fern:{name:"Fern",gift:"Briar",detail:"Vines slow and damage foes.",model:i2,portrait:s2,tip:[.491,1.051,0],gleam:"#aaffbe"}},rc=Object.keys(vs);document.body.innerHTML=`<canvas id="world"></canvas><div class="shade"></div><canvas id="effects"></canvas><div id="hurt"></div>
<header><div id="vitals">${Ew}<img id="portrait" alt=""><span id="witch">Luna</span><b id="hp">100</b><div><i id="bar"></i></div></div>${ww}
<time>5:00</time><div id="right"><div id="score" aria-label="Defeated"><svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 2C0 2-1 16 6 17L7 21H17L18 17C25 16 24 2 12 2M5 10L11 12Q6 19 5 10M19 10L13 12Q18 19 19 10"/></svg><span id="kills">0</span></div><button id="pause" aria-label="Pause" disabled></button></div></header>
<div id="hint">${Tw}<div class="invitation">
<div id="roster" role="group" aria-label="Choose a witch">${rc.map(i=>`<button value="${i}" disabled aria-pressed="false">${p2[i]}<strong>${vs[i].name}</strong></button>`).join("")}</div>
<div id="gift" aria-live="polite"></div>
<button class="ribbon" id="enter" disabled>Enter the night</button><div>Slay the Hollow King within five minutes</div>
<span class="controls">Preparing the grounds…</span></div></div>
<div id="encounter" hidden><b>The Hollow King</b><span><progress aria-label="Hollow King health"></progress></span></div>
<div id="banner" hidden></div>
<section id="dialog" hidden><article><span>Moonveil Cemetery</span><strong></strong><div></div><ul id="build"></ul><div id="actions"><button class="ribbon"></button><button id="audio" aria-pressed="true">Sound on</button></div><small></small></article></section>`;document.body.insertAdjacentHTML("beforeend",`
<div id="progress"><b></b><progress aria-label="Experience"></progress><span></span></div>
<section id="level" role="dialog" aria-label="Choose an upgrade" hidden>
  <article><small></small><strong>Choose a blessing</strong><div></div><footer></footer></article>
</section>`);const os=document.querySelector("#progress progress"),r0=os.parentElement,wo=document.querySelector("#encounter"),Ou=wo.querySelector("progress");Ou.max=Mo;const a0=wo.querySelector("b"),o0=["Hollow King · I","Hollow King · II","Hollow King · III"],Rh=document.querySelector("#banner"),Ch=document.querySelector("#build"),xl=document.querySelector("#audio"),Tt=new ZT,Fu=document.querySelector("#vitals"),Rw=document.querySelector("#portrait"),Af=document.querySelectorAll("#roster button");document.querySelector(".invitation").addEventListener("touchstart",i=>{const e=i.target.closest("#roster button");if(!e)return;const t=i.changedTouches[0],n=e.getBoundingClientRect();(t.clientX<n.left||t.clientX>n.right||t.clientY<n.top||t.clientY>n.bottom)&&i.preventDefault()},{passive:!1});const Rf=document.querySelector("#gift");let Yi="luna";const sg=document.querySelector("#enter");sg.onclick=Pf;let Cf=-1/0,xn;xl.onclick=()=>{const i=xl.getAttribute("aria-pressed")==="true";xl.setAttribute("aria-pressed",String(!i)),xl.textContent=i?"Sound off":"Sound on",Tt.mute(i),i||(Tt.unlock(),Tt.play("choose"))};const rr=document.querySelector("#level"),Qa=rr.querySelector("div"),N=new X2,ku=document.querySelector("#world"),Bu=document.querySelector("#effects"),q=Bu.getContext("2d"),vr=document.querySelector("#hint"),li=document.querySelector("#dialog"),Mr=document.querySelector("#pause"),rg=li.querySelector("button"),Cw=document.querySelector("time"),l0=document.querySelector("#hp"),Lw=document.querySelector("#bar"),c0=document.querySelector("#kills"),Pw=document.querySelector("#hurt"),Po=new q0,dt=new Ao(-1,1,1,-1,.1,130);let ci;const ag=new _m(16767920,1.75);ag.position.set(-6,12,6);Po.add(ag,new iv(16773119,7890838,1.65));const Ll=new hT,$n=new jr(new uf(.16),new df({emissive:2314867,flatShading:!0}),Tf);$n.frustumCulled=!1;$n.instanceMatrix.setUsage(ho);$n.instanceColor=new Qr(new Float32Array(3*Tf),3).setUsage(ho);const Iw=[new Q(6553595),new Q(14457855),new Q(16766823)];Po.add($n);const Os=new jr(new _c(1,18).rotateX(-Math.PI/2),new _n({color:1051684,opacity:.43,transparent:!0,depthWrite:!1}),Xn+1);Os.frustumCulled=!1;Os.instanceMatrix.setUsage(ho);const zr=new We;function h0(i,e,t){zr.makeScale(t,1,t*.68).setPosition(i,.045,e),Os.setMatrixAt(Os.count++,zr)}const Ms=new Pt(new ff(.78,.86,48).rotateX(-Math.PI/2),new _n({color:16768911,transparent:!0,depthTest:!1,depthWrite:!1}));Ms.renderOrder=3;const og=new Pt(new _c(1.55,48).rotateX(-Math.PI/2),new Ai({transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 vUv;
      void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,fragmentShader:`varying vec2 vUv;
      void main(){
        float r=length(vUv-0.5)*2.0;
        gl_FragColor=vec4(1.,.60,.19,.38*(1.-smoothstep(.39,1.,r)));
      }`,blending:so}));og.renderOrder=4;Ms.add(og);const zu=new D2(N.crown.seals.length);Po.add(Ll,Os,ma,Ms,$i,ps,zu);let Fi=0,Pl=0,Xr=1,ac=1,$r=0,pt=0,ms=1,An=0,Dn=0;function Lf(i){pt=i,dt.right=innerWidth/(2*pt),dt.left=-dt.right,dt.top=innerHeight/(2*pt),dt.bottom=-dt.top,dt.updateProjectionMatrix()}function u0(){ms=Math.min(devicePixelRatio,2,1500/Math.max(innerWidth,innerHeight)),ci.setDrawingBufferSize(innerWidth,innerHeight,ms),Bu.width=Math.round(innerWidth*ms),Bu.height=Math.round(innerHeight*ms),Xr=Math.max(innerWidth/31,innerHeight/25,Math.min(innerWidth/13,innerHeight/15));const i=parseFloat(getComputedStyle(wo).top)+17;$r=matchMedia("(max-height: 520px) and (orientation: landscape)").matches?i:Math.max(i+36,innerHeight*.13+32),ac=Math.min(Xr,innerWidth/14.5,(innerHeight-$r)/11.8),Lf(st.lerp(Xr,ac,Fi)),yt==="ready"&&Uf()}const qn=new Set;let yt="loading",ur=-1,ja=0,eo=0,Lc=0,Pc=0,lg=0,cg=0;const Ba=49;function Ic(){ur=-1,Lc=Pc=0}function hg(){qr=ir=ls=Fi=Pl=jn.rotation.y=0,Lf(Xr),cc=-1/0,Tt.silence(),xn.react("calm",0,0),jn.scale.y=jn.scale.x,dt.clearViewOffset(),ma.visible=!1,Ms.scale.setScalar(1),document.body.classList.remove("dawn"),li.classList.remove("won"),N.reset(Date.now(),Yi),Io=-1/0,yt="ready",Ms.visible=!1,Mr.disabled=!0,vr.hidden=!1,li.hidden=!0,document.body.classList.add("intro"),vr.querySelector(".controls").textContent=`${navigator.maxTouchPoints||/Android/.test(navigator.userAgent)?"Drag":"WASD or drag"} to move`,sg.disabled=!1,Uf()}function Pf(){yt==="ready"&&(Tt.unlock(),Tt.speak("start",.12),xn.react("joy",0,.86),yt="playing",Ms.visible=!0,vr.hidden=!0,document.body.classList.remove("intro"),dt.clearViewOffset(),Df(1),jn.rotation.y=0,Mr.disabled=!1)}function Nw(i){if(N.evolution)return"";if(i in Bn)return`<em>${Bn[i].map(e=>gn[e][0]).join(" + ")}</em>`;for(const e of Ql){const t=Bn[e];if(!t.includes(i))continue;const n=t[0]===i?t[1]:t[0];return N.ranks[n]===gn[n][2]&&N.ranks[i]+1===gn[i][2]?`<em>Completes ${gn[e][0]} pair</em>`:`<em>${gn[e][0]} · ${gn[n][0]} ${N.ranks[n]}/${gn[n][2]}</em>`}return""}function Dw(i){return Bn[i].map(e=>`${gn[e][0]} ${N.ranks[e]}/${gn[e][2]}`).join(" + ")}function Uw(){yt="choosing",Tt.play("level"),Mr.disabled=!0,Ic(),qr=0,rr.hidden=!1;const i=N.choices.some(e=>e in Bn);if(rr.querySelector("small").textContent=`Level ${N.level}`,rr.querySelector("strong").textContent=i?"Evolution available":"Choose a blessing",Qa.replaceChildren(),rr.querySelector("footer").textContent=`${N.hp} HP  ·  ${N.shields} wards  ·  ${oc(Math.ceil(Ec-N.time))} left`,!N.evolution){const e=document.createElement("div");e.textContent=i?"One evolution per run. Pick another spell to wait.":`Max a spell pair to evolve at level ${bf}+`,rr.querySelector("footer").append(e)}for(const e of N.choices){const[t,n,s]=gn[e],r=document.createElement("button");r.value=e;const a=N.ranks[e],o=e in Bn;o&&(r.className="evolve");const l=o?"Evolve":s===1?"Unlock":`${a+1} / ${s}`;r.innerHTML=`${Uu[e]}<span><b>${t}<small>${l}</small></b>${n}${Nw(e)}</span><i aria-hidden="true">${Qa.childElementCount+1}</i>`,Qa.append(r)}}Qa.onclick=i=>{const e=i.target.closest("button");!e||yt!=="choosing"||(N.choose(e.value),Tt.play(e.value in Bn?"evolve":"choose"),e.value in Bn&&Tt.speak("evolve",.18),xn.react(e.value in Bn?"wink":"joy",N.time,.68),rr.hidden=!0,yt="playing",Mr.disabled=!1,xg())};function Nc(){if(yt==="playing"){yt=N.ended?"over":"paused",Mr.disabled=!0,qn.clear(),Ic(),li.hidden=!1,li.querySelector("strong").textContent=N.ended?N.bossDefeated?"Dawn breaks":N.hp?"Time ran out":`${vs[Yi].name} fell`:"Paused",li.querySelector("div").textContent=`${oc(Math.floor(N.time))} survived · ${N.kills} defeated`,N.ended?N.bossDefeated||(Tt.play("lose"),Tt.speak("lose",.26)):Tt.silence(),li.querySelector("span").textContent=N.ended&&!N.bossDefeated&&N.hp?"The Hollow King survived":N.hp?`Moonveil Cemetery · Lv. ${N.level}`:`Defeated by ${N.lastWound}`,Ch.replaceChildren();for(const i of Object.keys(Uu)){if(!N.ranks[i])continue;const e=document.createElement("li");i===N.evolution&&(e.className="evolve"),e.innerHTML=`${Uu[i]}${gn[i][0]} ${i===N.evolution?"":`<b>${N.ranks[i]}</b>`}`,Ch.append(e)}if(yt==="paused"&&!N.evolution&&!N.boss){const i=document.createElement("li");i.className="recipes",i.innerHTML=`<b>Max a pair · Evolve at level ${bf}+</b>`+Ql.map(e=>`<div>${gn[e][0]}<span>${Dw(e)}</span></div>`).join(""),Ch.append(i)}N.ended&&N.bossDefeated&&(li.classList.add("won"),li.querySelector("span").textContent=`${vs[Yi].name} · Level ${N.level} · King slain`,li.querySelector("div").textContent=`${oc(Math.floor(N.time))} clear · ${N.kills} defeated`),rg.textContent=N.ended?"Play again":"Resume"}}function ug(){if(yt==="over")hg();else if(yt==="paused")li.hidden=!0,yt="playing",Mr.disabled=!1;else return;xg()}Mr.onclick=Nc;rg.onclick=ug;function fg(){Tt.silence(),qn.clear(),Nc()}window.addEventListener("blur",fg);document.addEventListener("visibilitychange",()=>{document.hidden&&fg()});window.addEventListener("keydown",i=>{if(!i.repeat){if(yt==="choosing"&&["1","2","3"].includes(i.key)){Qa.querySelectorAll("button")[Number(i.key)-1]?.click();return}if(i.key==="Escape"){yt==="paused"?ug():Nc();return}["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&(Pf(),(yt==="playing"||yt==="choosing")&&qn.add(i.code))}});window.addEventListener("keyup",i=>qn.delete(i.code));window.addEventListener("pointerdown",i=>{ur!==-1||i.button!==0||i.target.closest("button,#dialog,.invitation")||(Pf(),yt==="playing"&&(ur=i.pointerId,ja=i.clientX,eo=i.clientY,document.body.setPointerCapture(ur)))});window.addEventListener("pointermove",i=>{if(i.pointerId!==ur)return;const e=i.clientX-ja,t=i.clientY-eo,n=Math.max(Ba,Math.hypot(e,t));Lc=e/n,Pc=t/n});for(const i of["pointerup","pointercancel","lostpointercapture"])document.body.addEventListener(i,e=>{e.pointerId===ur&&Ic()});function Ow(){const i=Lc+Number(qn.has("KeyD")||qn.has("ArrowRight"))-Number(qn.has("KeyA")||qn.has("ArrowLeft")),e=Pc+Number(qn.has("KeyS")||qn.has("ArrowDown"))-Number(qn.has("KeyW")||qn.has("ArrowUp")),t=Math.hypot(i,e),n=t<.09?0:1/Math.max(1,t);lg=i*n,cg=e*n}function oc(i){return`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`}function Fw(){if(N.bossDefeated)return"The crown is broken";if(N.flightWarning)return"Bats · Find the gap";if(N.time>=Mi-6&&!N.boss)return"The King approaches";if(N.boss){const i=N.crown;if(i.transition)return i.phase===2?"Phase II · Cinder wheel":"Phase III · Last light";if(i.pattern==="charge"&&i.age<Ti)return"Charge · Sidestep";if(i.pattern==="wheel"&&i.age<Bi)return"Move into the teal gap";if(i.pattern==="seals"&&i.casts===1)return"Dodge the red seals";if(N.time-Mi<1.6)return"Slay the Hollow King";if(N.time>Ec-10)return"Last chance"}if(N.evolution&&N.time-N.evolvedAt<2)return`${gn[N.evolution][0]} awakened`;if(N.time-N.introducedAt<2.4){if(N.introduction===Et)return"Briar ram · Sidestep the charge";if(N.introduction===fn)return"Thorn archer · Dodge the arrow";if(N.introduction===Ln)return"Close in to silence the bell"}return N.surge>0?"Horde incoming":""}let f0=-1,d0=-1;const kw=new Q(16738462),Bw=new Q(16767879);function Lh(){(os.max!==(N.required||1)||os.value!==(N.required?Math.min(N.xp,N.required):1)||os.dataset.level!==String(N.level))&&(os.dataset.level=String(N.level),os.max=N.required||1,os.value=N.required?N.xp:1,os.previousElementSibling.textContent=`Lv. ${N.level}`,os.nextElementSibling.textContent=N.required?N.xp>=N.required?"Ready":`${N.xp} / ${N.required}`:"MAX"),Ms.material.color.copy(N.shields?kw:Bw),r0.hidden!==!!N.boss&&(r0.hidden=!!N.boss),wo.hidden===!!N.boss?.hp&&(wo.hidden=!N.boss?.hp),N.boss?.hp&&Ou.value!==N.boss.hp&&(Ou.value=N.boss.hp),N.boss?.hp&&a0.textContent!==o0[N.crown.phase-1]&&(a0.textContent=o0[N.crown.phase-1]);const i=Fw();Rh.textContent!==i&&(Rh.textContent=i,Rh.hidden=!i);const e=Math.ceil(Ec-N.time);f0!==e&&(Cw.textContent=oc(e),f0=e),l0.textContent!==String(N.hp)&&(l0.textContent=String(N.hp),Lw.style.transform=`scaleX(${N.hp/100})`),c0.textContent!==String(N.kills)&&(c0.textContent=String(N.kills));const t=N.time-Io<.45?0:Math.max(0,N.hurt-.48)*2;d0!==t&&(Pw.style.opacity=String(t),d0=t)}const jn=new Wi,lc=new q0;lc.add(jn);const dg=1;dt.layers.enable(dg);let pg,mg=1,gg,Il,Nl,Gu,Dl,ir=0,ls=0,Gi=0;const p0=[0,15,29,54],zw=[5,21,40],Gw=[5,6,10];let cs,lr,If;const vl=new I,Ph=new I,Hw=new Gt().setFromAxisAngle(new I(1,0,0),-.03),Vw=new Gt().setFromAxisAngle(new I(1,0,0),-.64),to=new Gt,no=new Gt,Ww=new Gt().setFromEuler(new Gn(-.28,.12,.05));let Ul,Ol;const Xw=new Gt().setFromEuler(new Gn(-.69,.17,.29)),$w=new Gt().setFromEuler(new Gn(-.08,-.21,.02)),m0=new Gt,g0=new Gt;function _0(i,e,t,n){const s=e?1:0,r=st.damp(i,s,t,n);return Math.abs(r-s)<5e-4?s:r}function Nf(){return N.bossDefeated?Math.min(zm,N.triumph+qr):0}function qw(i){xn.restore();const e=yt==="playing"&&!N.bossDefeated;ir=_0(ir,e&&N.moving,20,i),ls=_0(ls,e&&N.casting,28,i),Gi+=i;const t=N.tick%qa/qa;Il.time=Gi%Il.getClip().duration,Nl.time=t*Nl.getClip().duration,Dl.time=(N.attack+t)*Dl.getClip().duration/3;const n=N.attack,s=p0[n],r=zw[n],a=p0[n+1],o=Gw[n]/16;Gu.time=(t<o?s+(r-s)*t/o:r+(a-r)*(t-o)/(1-o))/24,Il.weight=(1-ir)*(1-ls),Nl.weight=ir*(1-ls),Gu.weight=(1-ir)*ls,Dl.weight=ir*ls,lr.quaternion.copy(to),cs.quaternion.copy(no),gg.update(0),to.copy(lr.quaternion),no.copy(cs.quaternion),lr.quaternion.multiply(yt==="ready"?Ww:Vw),yt!=="ready"&&cs.quaternion.multiply(Hw);const l=Nf(),c=st.smoothstep(l,.33,1.17),h=yt==="ready"?0:1-c;jn.scale.setScalar(mg*(1+.12*h)),If.scale.set(1+.3*h,1+.04*h,1+.3*h),Yi!=="ember"&&pg.setScalar(1-.24*h),cs.scale.setScalar(yt==="ready"?1:.69+.29*c),cs.position.set(0,1.72-.1*c,-.12);const u=yt==="ready"?1-st.smoothstep(Gi-Cf,0,.54):0,f=(yt==="ready"?-.21+.11*Math.sin(Gi*1.1)+.48*u:N.angle)-jn.rotation.y;jn.rotation.y+=Math.atan2(Math.sin(f),Math.cos(f))*(1-Math.exp(-20*i)),jn.position.set(N.x,.13*Math.sin(u*Math.PI),N.z),Ms.position.set(N.x,.065,N.z),N.bossDefeated?(xn.victory(jn,l),lr.quaternion.slerp(to,.54*st.smoothstep(l,.2,1)),cs.quaternion.slerp(no,.76*c),Ms.scale.setScalar(1-st.smoothstep(l,.66,1.08))):(xn.animate(yt==="ready"?Gi:N.time,yt==="ready"),ls>.001&&xn.cast(n,t,o,ls)),Fu.dataset.mood!==xn.expression&&(Fu.dataset.mood=xn.expression)}let Io=-1/0;function Zw(){const i=N.time-Io;q.save(),q.translate(innerWidth/2+(N.x-An)*pt,innerHeight/2+(N.z-Dn)*pt*Math.SQRT1_2),q.strokeStyle="#ff78aa",q.fillStyle="#fff2c5",q.lineWidth=1.6;for(let e=0;e<N.shields;e++){const t=(e-(N.shields-1)*.5)*.27*pt,n=.57*pt,s=.12*pt;q.beginPath(),q.moveTo(t,n-s),q.lineTo(t+s,n),q.lineTo(t,n+s),q.lineTo(t-s,n),q.closePath(),q.fill(),q.stroke()}i<.4&&(q.globalAlpha=1-i/.4,q.setLineDash([.35*pt,.16*pt]),q.lineWidth=3,q.beginPath(),q.ellipse(0,0,pt*(1+i*2),pt*(1+i*2)*Math.SQRT1_2,0,0,Math.PI*2),q.stroke()),q.restore()}let cc=-1/0,hc=0;function Yw(){const i=N.boss,e=N.time-cc;if(!i?.hp||e>=.54)return;const t=e/.54,n=i.x*pt,s=((i.z-3.9)*Math.SQRT1_2-.36-t*.67)*pt;q.save(),q.globalAlpha=Math.min(1,(1-t)*3),q.font=`700 ${Math.max(15,pt*.66)}px "Nunito Sans",sans-serif`,q.textAlign="center",q.lineJoin="round",q.lineWidth=3,q.strokeStyle="#251532",q.fillStyle=hc>=100?"#ffe695":"#fff4dc";const r=String(hc);q.strokeText(r,n,s),q.fillText(r,n,s),q.restore()}function Kw(){const i=N.boss;if(!i?.hp)return;const e=(i.x-An)*pt,t=(i.z-Dn-1.4)*pt*Math.SQRT1_2,n=(innerHeight+$r)/2,s=t-$r/2,r=(innerHeight-$r)/2;if(Math.abs(e)<=innerWidth/2&&Math.abs(s)<=r)return;const a=Math.min((innerWidth/2-22)/Math.abs(e),(r-22)/Math.abs(s));if(q.save(),q.translate(innerWidth/2+e*a,n+s*a),N.crown.sealTime>0){const o=1+Math.cos(N.crown.sealTime*12);q.strokeStyle="#ff6246",q.lineWidth=2,q.beginPath(),q.arc(0,0,15+o*2,0,Math.PI*2),q.stroke()}q.fillStyle="#411631",q.strokeStyle="#ffbb68",q.lineWidth=1.6,q.beginPath(),q.arc(0,0,13,0,Math.PI*2),q.fill(),q.stroke(),q.fillStyle="#ffe6a0",q.beginPath(),q.moveTo(-7,-4),q.lineTo(-3,0),q.lineTo(0,-6),q.lineTo(3,0),q.lineTo(7,-4),q.lineTo(5,5),q.lineTo(-5,5),q.fill(),q.rotate(Math.atan2(s,e)),q.beginPath(),q.moveTo(15,-4),q.lineTo(20,0),q.lineTo(15,4),q.fill(),q.restore()}function Jw(){const i=N.flightDirection,e=pt*Math.SQRT1_2,t=An*pt-i*(innerWidth/2-20),n=i*Math.max(i*t,i*N.flightOrigin*pt),s=N.flightGap*e;q.save(),q.strokeStyle="#ff876d",q.lineWidth=2,q.translate(n,s),q.scale(i,1);for(let r=-8;r<=8;r++){if(Math.abs(r)<2||Math.abs(N.flightGap+r*1.12)>dn)continue;const a=r*1.12*e,o=(60-N.flightWarning)%20;q.beginPath(),q.moveTo(o-9,a-5),q.lineTo(o,a),q.lineTo(o-9,a+5),q.stroke()}q.restore()}function Df(i){dt.zoom!==i&&(dt.zoom=i,dt.updateProjectionMatrix())}let za=0,io=0;function Uf(){const i=innerHeight>=innerWidth,e=i?vr.querySelector(".wordmark").getBoundingClientRect().bottom:0,t=i?Rf.parentElement.getBoundingClientRect().top:innerHeight;io=(e+t)/2,za=Math.min((t-e)*(i?.85:.69)/2.85,innerWidth*(i?.323:.155)),ku.style.backgroundSize=`${za*7.2}px`,ku.style.backgroundPosition=`${innerWidth*(i?.5:.265)-za*3.6}px calc(50% + ${io-innerHeight/2}px)`,Df(za/pt),dt.setViewOffset(innerWidth,innerHeight,0,innerHeight/2-io,innerWidth,innerHeight)}const Of=new ResizeObserver(()=>{yt==="ready"&&Uf()});Of.observe(vr);Of.observe(Rf.parentElement);Of.observe(vr.querySelector(".wordmark"));function Qw(){const i=innerHeight>=innerWidth,e=za,t=i?0:innerWidth*.235/e;dt.position.set(t,17.5,39),dt.lookAt(t,1.38,0),ci.setClearAlpha(0),m0.copy(Ul.quaternion),g0.copy(Ol.quaternion),Yi!=="fern"&&(Ul.quaternion.premultiply(Xw),Ol.quaternion.premultiply($w)),ci.render(lc,dt),Ul.quaternion.copy(m0),Ol.quaternion.copy(g0),ci.setClearAlpha(1),q.setTransform(ms,0,0,ms,0,0),q.clearRect(0,0,innerWidth,innerHeight);const n=innerWidth*(i?.5:.265),s=(Gi-Cf)/.7;if(s<1){q.save(),q.translate(n,io+1.17*e),q.globalCompositeOperation="lighter",q.fillStyle=vs[Yi].gleam;for(let r=0;r<17;r++){const a=r*2.39996+s*.63,o=Math.max(0,s-.18*(r%3)),l=Math.cos(a)*(1.03+o*.37),c=Math.sin(a)*.31-o*(1.25+r%5*.52),h=e*(.019+.009*(r%4))*Math.sin(o*Math.PI);q.globalAlpha=1-s*s,q.beginPath(),q.ellipse(l*e,c*e,h*.43,h*1.5,a*.05,0,Math.PI*2),q.ellipse(l*e,c*e,h,h*.31,a*.05,0,Math.PI*2),q.fill()}q.restore()}q.fillStyle="#ffdfa6";for(let r=0;r<26;r++){const a=(r*.618+Gi*.09)%1,o=(r%2?1:-1)*(.74+r*.371%1)+.12*Math.sin(r+Gi),l=n+o*e,c=io+(1.35-2.8*a)*e;q.globalAlpha=Math.sin(Math.PI*a)*.8;const h=.7+r%4*.32;q.beginPath(),q.ellipse(l,c,h,h*1.6,0,0,Math.PI*2),q.fill()}q.globalAlpha=1}function jw(){$i.visible=Nf()<=.22,$i.visible&&C2(ci,lc,dt,jn,pt*ms),ci.render(Po,dt),!$i.visible&&(ci.autoClear=!1,ci.clearDepth(),ci.render(lc,dt),ci.autoClear=!0)}function _g(i){if(yt==="ready"){Qw(),Lh();return}const e=N.boss,t=Math.min(15,25-dt.right),n=Math.min(15,25-dt.top*Math.SQRT2),s=st.clamp(N.x,-t,t),r=st.clamp(N.z,-n,n);if(e){Fi<1&&(Fi=st.damp(Fi,1,4,i),Fi>.999&&(Fi=1),Xr!==ac&&Lf(st.lerp(Xr,ac,Fi)));const h=$r*Math.SQRT2/pt,u=dt.right-2.05,f=dt.top*Math.SQRT2-h/2-3,d=N.x+st.clamp((e.x-N.x)*.49,-u,u),p=N.z+st.clamp((e.z-N.z)*.49,-f,f)-1.47-h/2,_=st.damp(An,st.lerp(s,d,Fi),13,i),m=st.damp(Dn,st.lerp(r,p,Fi),13,i),g=dt.top*Math.SQRT2;An=st.clamp(_,N.x-dt.right+1.7,N.x+dt.right-1.7),Dn=st.clamp(m,N.z-g+1.14,N.z+g-h-3.4)}else An=s,Dn=r;const a=Nf(),o=st.smootherstep(a,.22,1.4);if(o){An=st.lerp(An,N.x,o),Dn=st.lerp(Dn,N.z,o);const h=st.smootherstep(a,1.75,2.5),u=Math.min(innerWidth/2.64,innerHeight/4.14),f=innerHeight>innerWidth?Math.min(innerWidth/2.72,innerHeight/5.64):Math.min(innerWidth/4.9,innerHeight/3.8),d=st.lerp(u,f,h);Df(st.lerp(1,d/pt,o)),Mw(dt,innerWidth,innerHeight,d,a)}if(dt.position.set(An,39-23*o,Dn+39),dt.lookAt(An,1.38*o,Dn),Os.count=0,h0(N.x,N.z,.64),ps.visible=!!e?.hp&&N.crown.pattern==="charge",ps.visible&&P2(N.crown),zu.frame(N),e?.hp){const h=N.crown.lane,f=(ps.visible?Math.atan2(h.dx,h.dz):Math.atan2(N.x-e.x,N.z-e.z))-Pl;Pl+=Math.atan2(Math.sin(f),Math.cos(f))*(1-Math.exp(-14*i))}Ll.begin();for(let h=0;h<N.foes.length;h++){const u=N.foes[h];if(!u.hp&&!u.dying||Math.abs(u.x-An)>dt.right+1.2||Math.abs(u.z-Dn)>dt.top*Math.SQRT2+2.4)continue;const f=u.kind===Rn&&N.bossDefeated?Math.min(1,a/.68):u.dying?1-u.dying/wu:0,d=u.kind===Rn?Pl:u.flight?u.flight*Math.PI/2:u.intent||u.dash?Math.atan2(u.aimX-u.originX,u.aimZ-u.originZ):Math.atan2(N.x-u.x,N.z-u.z);Ll.addFoe(u,d,N.time+h*1.36,f,N),h0(u.x,u.z,(u.kind===Rn?1.22:u.kind===2||u.kind>=Et?.68:.42)*(1-f))}Ll.finish(),$n.count=0;for(const h of N.crystals){if(Math.abs(h.x-An)>dt.right+.4||Math.abs(h.z-Dn)>dt.top*Math.SQRT2+.8)continue;const u=h.value>=6?2:h.value>1?1:0,f=.8+u*.22,d=N.time*2+h.x;zr.makeRotationY(d),zr.elements[5]=1.7*f,zr.setPosition(h.x,.37+.05*Math.sin(N.time*4+h.z),h.z),$n.setMatrixAt($n.count,zr),$n.setColorAt($n.count++,Iw[u])}if(Ka($n.instanceMatrix,$n.count),Ka($n.instanceColor,$n.count),Ka(Os.instanceMatrix,Os.count),jw(),q.setTransform(ms,0,0,ms,0,0),q.clearRect(0,0,innerWidth,innerHeight),a>.22){bw(q,a,innerWidth,innerHeight,o),e&&a<.92&&(Ph.set(e.x,1.68,e.z).project(dt),Sw(q,a,(1+Ph.x)*innerWidth*.5,(1-Ph.y)*innerHeight*.5,pt)),Lh();return}q.save(),q.translate(innerWidth/2-An*pt,innerHeight/2-Dn*pt*Math.SQRT1_2),vl.fromArray(vs[Yi].tip).applyMatrix4(If.matrixWorld),PT(q,N,pt,vl.x,vl.z-vl.y),N.boss?.hp&&(N.crown.pattern!=="approach"||N.crown.transition>0)&&(q.save(),q.globalCompositeOperation="destination-out",q.fillStyle=ps.visible||zu.visible?"#0009":"#0006",q.fillRect((An-dt.right)*pt,(Dn*Math.SQRT1_2-dt.top)*pt,innerWidth,innerHeight),q.restore()),N.boss&&Yw(),RT(q,N,pt),N.introduction&&!N.boss&&zT(q,N,pt,An,Dn),N.flightWarning&&Jw(),q.restore(),(N.shields||N.time-Io<.4)&&Zw();const l=innerWidth/2+(N.x-An)*pt,c=innerHeight/2+(N.z-Dn-1.52)*pt*Math.SQRT1_2;if(q.save(),q.globalCompositeOperation="destination-out",q.fillStyle="rgba(0,0,0,.8)",q.beginPath(),q.ellipse(l,c,.69*pt,.84*pt,0,0,Math.PI*2),q.fill(),q.restore(),Kw(),ur!==-1){const h=l-ja,u=c-eo,f=h*h+u*u<(Ba+pt*2)**2;q.globalAlpha=f?.28:e&&N.crown.pattern!=="approach"?.39:.74,q.beginPath(),q.arc(ja,eo,Ba,0,Math.PI*2),q.fillStyle="#210f33ac",q.fill(),q.strokeStyle="#f8ce8d",q.lineWidth=1.4,q.stroke(),q.save(),q.translate(ja,eo),q.fillStyle="#ffd799";for(let d=0;d<4;d++)q.beginPath(),q.moveTo(0,-56),q.lineTo(4,-49),q.lineTo(0,-40),q.lineTo(-4,-49),q.fill(),q.rotate(Math.PI/2);q.translate(Lc*Ba,Pc*Ba),q.beginPath(),q.arc(0,0,21,0,Math.PI*2),q.fillStyle="#8c3053",q.fill(),q.stroke(),q.beginPath(),q.arc(-1,0,13,1.05,5.24),q.bezierCurveTo(-9,-9,-9,9,5.5,11.25),q.fillStyle="#ffdd92",q.fill(),q.restore(),q.globalAlpha=1}Lh()}let uc=0,qr=0,fc=0;function xg(){uc=performance.now(),fc||(fc=requestAnimationFrame(Ff))}function Ff(i){if(fc=0,yt!=="playing"&&yt!=="ready")return;const e=Math.max(0,Math.min(.5,(i-uc)/1e3));if(uc=i,yt==="playing"){Ow(),qr+=e;const{kills:t,hits:n,collected:s,hurt:r,shields:a,flightWarning:o,bossDefeated:l}=N,{casts:c,sealBurst:h}=N.crown,u=!!N.boss,f=N.boss?.hp??Mo,d=N.signal;for(;qr>=it&&!N.ended&&!N.choices.length;)N.update(lg,cg),N.lastCast&&Tt.play(N.lastCast),N.flare.age===0&&Tt.play("flare"),N.witch==="fern"&&(N.blooms[0].ticks===0||N.blooms[1].ticks===0)&&Tt.play("bloom"),qr-=it;N.boss&&N.boss.hp<f&&(N.time-cc>.28&&(hc=0),hc+=f-N.boss.hp,cc=N.time),N.bossDefeated&&!l?(Ic(),qn.clear(),Tt.play("win"),xn.celebrate(jn.rotation.y),Tt.speak("win",1.05),document.body.classList.add("dawn")):!u&&N.boss&&(Tt.speak("king",.4),xn.react("resolve",N.time,1.6)),(N.crown.casts>c||N.flightWarning>o)&&Tt.play("warning"),N.signal!==d&&Tt.play(N.signalKind===Et?"snort":N.signalKind===fn?"draw":"knell"),N.shields<a?(Io=N.time,Tt.play("ward"),xn.react("shock",N.time,.54),Tt.speak("avoid")):N.hurt>r&&(Tt.play("hurt"),xn.react("hit",N.time,.42),N.hp>0&&N.hp<=40&&Tt.speak("recover",.15)),N.kills>t?Tt.play("kill"):(N.hits>n||N.crown.sealBurst!==h)&&Tt.play("hit"),N.collected>s&&Tt.play("xp")}qw(e),_g(e),N.ended?Nc():N.choices.length?Uw():fc=requestAnimationFrame(Ff)}function eE(i){ci=new _b({canvas:ku,alpha:!0,antialias:!/Android/.test(navigator.userAgent),powerPreference:"high-performance"}),ci.setClearColor(2432832),u0(),window.addEventListener("resize",()=>{u0(),yt!=="playing"&&_g(0)}),uc=i,Ff(i)}function x0({id:i,rig:e,height:t,performance:n,animator:s,actions:r}){xn&&(xn.restore(),lr.quaternion.copy(to),cs.quaternion.copy(no)),Yi=i;const a=vs[i];for(const o of Af)o.setAttribute("aria-pressed",String(o.value===i));Rf.innerHTML=`<b>${a.gift}</b> ${a.detail}`,Fu.querySelector("#witch").textContent=a.name,Rw.src=a.portrait,Tt.prepare(i),jn.clear().add(e),mg=2.85/t,$i.material.uniforms.moon.value.set(a.gleam),e.traverse(o=>{o instanceof Pt&&(o.material.name==="outline"&&o.layers.set(dg),o.material.name==="hair"&&(pg=o.material.color))}),If=e.getObjectByName("GripL"),Ul=e.getObjectByName("UpperArmR"),Ol=e.getObjectByName("UpperArmL"),cs=e.getObjectByName("Hat"),lr=e.getObjectByName("Head"),to.copy(lr.quaternion),no.copy(cs.quaternion),xn=n,gg=s,[Il,Nl,Gu,Dl]=r,hg()}function v0(i,e,t){const n=new Ki().setFromObject(e,!0).getSize(new I).y,s=new bv(e),r=["Idle","Run","Cast","Run + Combo"].map(l=>s.clipAction(ql.findByName(t,l)).play()),a={id:i,rig:e,height:n,performance:new xw(e,i),animator:s,actions:r},o=Af[rc.indexOf(i)];o.disabled=!1,o.onclick=()=>{yt!=="ready"||i===Yi||(x0(a),Cf=Gi,Tt.unlock(),Tt.play("choose"),xn.react("wink",Gi,.68))},i===Yi&&x0(a)}async function tE(){const i=new vb,e=i.loadAsync(Im);Tt.prepare(),Po.add(R2());const t=await e;li.querySelector("small").textContent=`Mari remix · ${t.asset.extras.author.split(" (")[0]} · CC BY 4.0`,v0("luna",t.scene,t.animations),requestAnimationFrame(eE);for(const n of rc)n!=="luna"&&i.loadAsync(vs[n].model).then(s=>v0(n,s.scene,t.animations)).catch(s=>{console.warn(`${vs[n].name} unavailable`,s),Af[rc.indexOf(n)].querySelector("strong").textContent="Offline"})}tE().catch(i=>{console.error(i),vr.textContent="Could not load the cemetery. Reload to retry."});

(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Bu="187",Tg=0,ed=1,wg=2,Sl=1,Eg=2,Uo=3,ks=0,Ln=1,_i=2,cr=0,Ho=1,na=2,td=3,nd=4,Ag=5,Ur=100,Rg=101,Cg=102,Lg=103,Pg=104,Ig=200,Ng=201,Dg=202,Ug=203,v0=204,x0=205,Og=206,Fg=207,kg=208,Bg=209,zg=210,Gg=211,Hg=212,Vg=213,Wg=214,Rh=0,Ch=1,Lh=2,ia=3,Ph=4,Ih=5,Nh=6,Dh=7,zu=0,Xg=1,$g=2,ps=0,M0=1,y0=2,S0=3,b0=4,T0=5,w0=6,E0=7,id="attached",qg="detached",A0=300,Kr=301,sa=302,Uc=303,Oc=304,Qr=1e3,Gi=1001,Hl=1002,rn=1003,R0=1004,Oo=1005,_n=1006,bl=1007,Hi=1008,Yn=1009,C0=1010,L0=1011,ra=1012,Gu=1013,$i=1014,ri=1015,qi=1016,Hu=1017,Vu=1018,Jr=1020,P0=35902,I0=35899,N0=1021,D0=1022,Mi=1023,Bs=1026,Ns=1027,Wu=1028,Xu=1029,ur=1030,$u=1031,qu=1033,Tl=33776,wl=33777,El=33778,Al=33779,Uh=35840,Oh=35841,Fh=35842,kh=35843,Bh=36196,zh=37492,Gh=37496,Hh=37488,Vh=37489,Vl=37490,Wh=37491,Xh=37808,$h=37809,qh=37810,Zh=37811,Yh=37812,Kh=37813,Qh=37814,Jh=37815,jh=37816,eu=37817,tu=37818,nu=37819,iu=37820,su=37821,ru=36492,ou=36494,au=36495,lu=36283,cu=36284,Wl=36285,hu=36286,Zg=2200,Yg=2201,Kg=2202,oa=2300,aa=2301,Fc=2302,sd=2303,Or=2400,Fr=2401,Xl=2402,Zu=2500,Qg=2501,Jg=0,U0=1,uu=2,jg=3200,$l=0,e_=1,Ps="",It="srgb",Qn="srgb-linear",ql="linear",wt="srgb",kc=7680,t_=519,n_=512,i_=513,s_=514,O0=515,r_=516,o_=517,F0=518,k0=519,B0=35044,la=35048,rd="300 es",yi=2e3,ca=2001;function a_(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function l_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ha(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function c_(){const i=ha("canvas");return i.style.display="block",i}const od={};function Zl(...i){const e="THREE."+i.shift();console.log(e,...i)}function z0(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ue(...i){i=z0(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=z0(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function zr(...i){const e=i.join(" ");e in od||(od[e]=!0,Ue(...i))}function h_(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const u_={[Rh]:Rh,[Lh]:Nh,[Ph]:Ph,[ia]:Ih,[Ch]:Ch,[Nh]:Lh,[Dh]:Dh,[Ih]:ia};class Vs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ad=1234567;const Vo=Math.PI/180,jr=180/Math.PI;function Ai(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function Yu(i,e){return(i%e+e)%e}function f_(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function d_(i,e,t){return i!==e?(t-i)/(e-i):0}function Wo(i,e,t){return(1-t)*i+t*e}function p_(i,e,t,n){return Wo(i,e,1-Math.exp(-t*n))}function m_(i,e=1){return e-Math.abs(Yu(i,e*2)-e)}function g_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function __(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function v_(i,e){return i+Math.floor(Math.random()*(e-i+1))}function x_(i,e){return i+Math.random()*(e-i)}function M_(i){return i*(.5-Math.random())}function y_(i){i!==void 0&&(ad=i);let e=ad+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function S_(i){return i*Vo}function b_(i){return i*jr}function T_(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function w_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function G0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function E_(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ku(i,e){if(e.constructor===Float32Array)return i;const t=xc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Qu(i,e){if(e.constructor===Float32Array)return i;const t=xc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const et={DEG2RAD:Vo,RAD2DEG:jr,generateUUID:Ai,clamp:it,euclideanModulo:Yu,mapLinear:f_,inverseLerp:d_,lerp:Wo,damp:p_,pingpong:m_,smoothstep:g_,smootherstep:__,randInt:v_,randFloat:x_,randFloatSpread:M_,seededRandom:y_,degToRad:S_,radToDeg:b_,isPowerOfTwo:T_,ceilPowerOfTwo:w_,floorPowerOfTwo:G0,setQuaternionFromProperEuler:E_,normalize:Qu,denormalize:Ku},Bf=class Bf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bf.prototype.isVector2=!0;let ce=Bf;class Bt{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(u!==_||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*_;m<0&&(f=-f,d=-d,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){const v=Math.acos(m),y=Math.sin(v);g=Math.sin(g*v)/y,a=Math.sin(a*v)/y,l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+_*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+_*a;const v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const zf=class zf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ld.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ld.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bc.copy(this).projectOnVector(e),this.sub(Bc)}reflect(e){return this.sub(Bc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zf.prototype.isVector3=!0;let N=zf;const Bc=new N,ld=new Bt,Gf=class Gf{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],v=s[1],y=s[4],M=s[7],w=s[2],E=s[5],x=s[8];return r[0]=o*_+a*v+l*w,r[3]=o*m+a*y+l*E,r[6]=o*g+a*M+l*x,r[1]=c*_+h*v+u*w,r[4]=c*m+h*y+u*E,r[7]=c*g+h*M+u*x,r[2]=f*_+d*v+p*w,r[5]=f*m+d*y+p*E,r[8]=f*g+d*M+p*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return zr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zc.makeScale(e,t)),this}rotate(e){return zr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zc.makeRotation(-e)),this}translate(e,t){return zr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Gf.prototype.isMatrix3=!0;let qe=Gf;const zc=new qe,cd=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hd=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function A_(){const i={enabled:!0,workingColorSpace:Qn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===wt&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ps?ql:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qn]:{primaries:e,whitePoint:n,transfer:ql,toXYZ:cd,fromXYZ:hd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:cd,fromXYZ:hd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),i}const ft=A_();function ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Mr;class R_{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Mr===void 0&&(Mr=ha("canvas")),Mr.width=e.width,Mr.height=e.height;const s=Mr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ha("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ms(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ms(t[n]/255)*255):t[n]=ms(t[n]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let C_=0;class Ju{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:C_++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gc(s[o].image)):r.push(Gc(s[o]))}else r=Gc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Gc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?R_.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}let L_=0;const Hc=new N;class an extends Vs{constructor(e=an.DEFAULT_IMAGE,t=an.DEFAULT_MAPPING,n=Gi,s=Gi,r=_n,o=Hi,a=Mi,l=Yn,c=an.DEFAULT_ANISOTROPY,h=Ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:L_++}),this.uuid=Ai(),this.name="",this.source=new Ju(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hc).x}get height(){return this.source.getSize(Hc).y}get depth(){return this.source.getSize(Hc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==A0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qr:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case Hl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qr:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case Hl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=A0;an.DEFAULT_ANISOTROPY=1;const Hf=class Hf{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,M=(d+1)/2,w=(g+1)/2,E=(h+f)/4,x=(u+_)/4,b=(p+m)/4;return y>M&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=x/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hf.prototype.isVector4=!0;let At=Hf;class P_ extends Vs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ju(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bi extends P_{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class H0 extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class I_ extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const vc=class vc{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,p,_,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,p,_,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vc().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/yr.setFromMatrixColumn(e,0).length(),r=1/yr.setFromMatrixColumn(e,1).length(),o=1/yr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=o*h,d=o*u,p=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*h,d=l*u,p=c*h,_=c*u;t[0]=f+_*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*h,d=l*u,p=c*h,_=c*u;t[0]=f-_*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*h,d=o*u,p=a*h,_=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,d=o*c,p=a*l,_=a*c;t[0]=l*h,t[4]=_-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-_*u}else if(e.order==="XZY"){const f=o*l,d=o*c,p=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(N_,e,D_)}lookAt(e,t,n){const s=this.elements;return Gn.subVectors(e,t),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),ys.crossVectors(n,Gn),ys.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),ys.crossVectors(n,Gn)),ys.normalize(),Ua.crossVectors(Gn,ys),s[0]=ys.x,s[4]=Ua.x,s[8]=Gn.x,s[1]=ys.y,s[5]=Ua.y,s[9]=Gn.y,s[2]=ys.z,s[6]=Ua.z,s[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],y=n[7],M=n[11],w=n[15],E=s[0],x=s[4],b=s[8],C=s[12],R=s[1],D=s[5],F=s[9],W=s[13],P=s[2],V=s[6],q=s[10],z=s[14],oe=s[3],$=s[7],te=s[11],ie=s[15];return r[0]=o*E+a*R+l*P+c*oe,r[4]=o*x+a*D+l*V+c*$,r[8]=o*b+a*F+l*q+c*te,r[12]=o*C+a*W+l*z+c*ie,r[1]=h*E+u*R+f*P+d*oe,r[5]=h*x+u*D+f*V+d*$,r[9]=h*b+u*F+f*q+d*te,r[13]=h*C+u*W+f*z+d*ie,r[2]=p*E+_*R+m*P+g*oe,r[6]=p*x+_*D+m*V+g*$,r[10]=p*b+_*F+m*q+g*te,r[14]=p*C+_*W+m*z+g*ie,r[3]=v*E+y*R+M*P+w*oe,r[7]=v*x+y*D+M*V+w*$,r[11]=v*b+y*F+M*q+w*te,r[15]=v*C+y*W+M*z+w*ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],_=e[7],m=e[11],g=e[15],v=l*d-c*f,y=a*d-c*u,M=a*f-l*u,w=o*d-c*h,E=o*f-l*h,x=o*u-a*h;return t*(_*v-m*y+g*M)-n*(p*v-m*w+g*E)+s*(p*y-_*w+g*x)-r*(p*M-_*E+m*x)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],_=e[13],m=e[14],g=e[15],v=t*a-n*o,y=t*l-s*o,M=t*c-r*o,w=n*l-s*a,E=n*c-r*a,x=s*c-r*l,b=h*_-u*p,C=h*m-f*p,R=h*g-d*p,D=u*m-f*_,F=u*g-d*_,W=f*g-d*m,P=v*W-y*F+M*D+w*R-E*C+x*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/P;return e[0]=(a*W-l*F+c*D)*V,e[1]=(s*F-n*W-r*D)*V,e[2]=(_*x-m*E+g*w)*V,e[3]=(f*E-u*x-d*w)*V,e[4]=(l*R-o*W-c*C)*V,e[5]=(t*W-s*R+r*C)*V,e[6]=(m*M-p*x-g*y)*V,e[7]=(h*x-f*M+d*y)*V,e[8]=(o*F-a*R+c*b)*V,e[9]=(n*R-t*F-r*b)*V,e[10]=(p*E-_*M+g*v)*V,e[11]=(u*M-h*E-d*v)*V,e[12]=(a*C-o*D-l*b)*V,e[13]=(t*D-n*C+s*b)*V,e[14]=(_*y-p*w-m*v)*V,e[15]=(h*w-u*y+f*v)*V,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,_=o*h,m=o*u,g=a*u,v=l*c,y=l*h,M=l*u,w=n.x,E=n.y,x=n.z;return s[0]=(1-(_+g))*w,s[1]=(d+M)*w,s[2]=(p-y)*w,s[3]=0,s[4]=(d-M)*E,s[5]=(1-(f+g))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(p+y)*x,s[9]=(m-v)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=yr.set(s[0],s[1],s[2]).length();const a=yr.set(s[4],s[5],s[6]).length(),l=yr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),hi.copy(this);const c=1/o,h=1/a,u=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=u,hi.elements[9]*=u,hi.elements[10]*=u,t.setFromRotationMatrix(hi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=yi,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===yi)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ca)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=yi,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===yi)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===ca)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};vc.prototype.isMatrix4=!0;let Ve=vc;const yr=new N,hi=new Ve,N_=new N(0,0,0),D_=new N(1,1,1),ys=new N,Ua=new N,Gn=new N,ud=new Ve,fd=new Bt;class Bn{constructor(e=0,t=0,n=0,s=Bn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ud.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ud,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fd.setFromEuler(this),this.setFromQuaternion(fd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bn.DEFAULT_ORDER="XYZ";class V0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let U_=0;const dd=new N,Sr=new Bt,ji=new Ve,Oa=new N,yo=new N,O_=new N,F_=new Bt,pd=new N(1,0,0),md=new N(0,1,0),gd=new N(0,0,1),_d={type:"added"},k_={type:"removed"},br={type:"childadded",child:null},Vc={type:"childremoved",child:null};class zt extends Vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:U_++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zt.DEFAULT_UP.clone();const e=new N,t=new Bn,n=new Bt,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new qe}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new V0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(pd,e)}rotateY(e){return this.rotateOnAxis(md,e)}rotateZ(e){return this.rotateOnAxis(gd,e)}translateOnAxis(e,t){return dd.copy(e).applyQuaternion(this.quaternion),this.position.add(dd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pd,e)}translateY(e){return this.translateOnAxis(md,e)}translateZ(e){return this.translateOnAxis(gd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Oa.copy(e):Oa.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(yo,Oa,this.up):ji.lookAt(Oa,yo,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),Sr.setFromRotationMatrix(ji),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_d),br.child=e,this.dispatchEvent(br),br.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(k_),Vc.child=e,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_d),br.child=e,this.dispatchEvent(br),br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,e,O_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,F_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}zt.DEFAULT_UP=new N(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Si extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const B_={type:"move"};class Wc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(B_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const W0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},Fa={h:0,s:0,l:0};function Xc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class j{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=Yu(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Xc(o,r,e+1/3),this.g=Xc(o,r,e),this.b=Xc(o,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){const n=W0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}copyLinearToSRGB(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return ft.workingToColorSpace(Sn.copy(this),e),Math.round(it(Sn.r*255,0,255))*65536+Math.round(it(Sn.g*255,0,255))*256+Math.round(it(Sn.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(Sn.copy(this),t);const n=Sn.r,s=Sn.g,r=Sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=It){ft.workingToColorSpace(Sn.copy(this),e);const t=Sn.r,n=Sn.g,s=Sn.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ss),this.setHSL(Ss.h+e,Ss.s+t,Ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ss),e.getHSL(Fa);const n=Wo(Ss.h,Fa.h,t),s=Wo(Ss.s,Fa.s,t),r=Wo(Ss.l,Fa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Sn=new j;j.NAMES=W0;class X0 extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ui=new N,es=new N,$c=new N,ts=new N,Tr=new N,wr=new N,vd=new N,qc=new N,Zc=new N,Yc=new N,Kc=new At,Qc=new At,Jc=new At;class vi{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ui.subVectors(e,t),s.cross(ui);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ui.subVectors(s,t),es.subVectors(n,t),$c.subVectors(e,t);const o=ui.dot(ui),a=ui.dot(es),l=ui.dot($c),c=es.dot(es),h=es.dot($c),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(o,ts.y),l.addScaledVector(a,ts.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Kc.setScalar(0),Qc.setScalar(0),Jc.setScalar(0),Kc.fromBufferAttribute(e,t),Qc.fromBufferAttribute(e,n),Jc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Kc,r.x),o.addScaledVector(Qc,r.y),o.addScaledVector(Jc,r.z),o}static isFrontFacing(e,t,n,s){return ui.subVectors(n,t),es.subVectors(e,t),ui.cross(es).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),es.subVectors(this.a,this.b),ui.cross(es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return vi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return vi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return vi.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return vi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return vi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Tr.subVectors(s,n),wr.subVectors(r,n),qc.subVectors(e,n);const l=Tr.dot(qc),c=wr.dot(qc);if(l<=0&&c<=0)return t.copy(n);Zc.subVectors(e,s);const h=Tr.dot(Zc),u=wr.dot(Zc);if(h>=0&&u<=h)return t.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Tr,o);Yc.subVectors(e,r);const d=Tr.dot(Yc),p=wr.dot(Yc);if(p>=0&&d<=p)return t.copy(r);const _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(wr,a);const m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return vd.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(vd,a);const g=1/(m+_+f);return o=_*g,a=f*g,t.copy(n).addScaledVector(Tr,o).addScaledVector(wr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Yi{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ka.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ka.copy(n.boundingBox)),ka.applyMatrix4(e.matrixWorld),this.union(ka)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(So),Ba.subVectors(this.max,So),Er.subVectors(e.a,So),Ar.subVectors(e.b,So),Rr.subVectors(e.c,So),bs.subVectors(Ar,Er),Ts.subVectors(Rr,Ar),Ys.subVectors(Er,Rr);let t=[0,-bs.z,bs.y,0,-Ts.z,Ts.y,0,-Ys.z,Ys.y,bs.z,0,-bs.x,Ts.z,0,-Ts.x,Ys.z,0,-Ys.x,-bs.y,bs.x,0,-Ts.y,Ts.x,0,-Ys.y,Ys.x,0];return!jc(t,Er,Ar,Rr,Ba)||(t=[1,0,0,0,1,0,0,0,1],!jc(t,Er,Ar,Rr,Ba))?!1:(za.crossVectors(bs,Ts),t=[za.x,za.y,za.z],jc(t,Er,Ar,Rr,Ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ns=[new N,new N,new N,new N,new N,new N,new N,new N],fi=new N,ka=new Yi,Er=new N,Ar=new N,Rr=new N,bs=new N,Ts=new N,Ys=new N,So=new N,Ba=new N,za=new N,Ks=new N;function jc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ks.fromArray(i,r);const a=s.x*Math.abs(Ks.x)+s.y*Math.abs(Ks.y)+s.z*Math.abs(Ks.z),l=e.dot(Ks),c=t.dot(Ks),h=n.dot(Ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const jt=new N,Ga=new ce;let z_=0;class Wt extends Vs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:z_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=B0,this.updateRanges=[],this.gpuType=ri,this.version=0,this._normalizationScale=e!==void 0?xc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ga.fromBufferAttribute(this,t),Ga.applyMatrix3(e),this.setXY(t,Ga.x,Ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ku(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qu(e,this.array)}}class $0 extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class q0 extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class lt extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const G_=new Yi,bo=new N,eh=new N;class Ki{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):G_.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bo.subVectors(e,this.center);const t=bo.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(bo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bo.copy(e.center).add(eh)),this.expandByPoint(bo.copy(e.center).sub(eh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let H_=0;const jn=new Ve,th=new zt,Cr=new N,Hn=new Yi,To=new Yi,fn=new N;class Yt extends Vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:H_++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(a_(e)?q0:$0)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return th.lookAt(e),th.updateMatrix(),this.applyMatrix4(th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];To.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(Hn.min,To.min),Hn.expandByPoint(fn),fn.addVectors(Hn.max,To.max),Hn.expandByPoint(fn)):(Hn.expandByPoint(To.min),Hn.expandByPoint(To.max))}Hn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)fn.fromBufferAttribute(a,c),l&&(Cr.fromBufferAttribute(e,c),fn.add(Cr)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Wt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new N,l[C]=new N;const h=new N,u=new N,f=new N,d=new ce,p=new ce,_=new ce,m=new N,g=new N;function v(C,R,D){c[C]=c[R]=c[D]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,D),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,R),_.fromBufferAttribute(r,D),u.sub(h),f.sub(h),p.sub(d),_.sub(d);const F=1/(p.x*_.y-_.x*p.y);isFinite(F)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(F),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(F),a[C].add(m),a[R].add(m),a[D].add(m),l[C].add(g),l[R].add(g),l[D].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,R=y.length;C<R;++C){const D=y[C],F=D.start,W=D.count;for(let P=F,V=F+W;P<V;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const M=new N,w=new N,E=new N,x=new N;function b(C){E.fromBufferAttribute(s,C),x.copy(E);const R=a[C];M.copy(R),M.sub(E.multiplyScalar(E.dot(R))).normalize(),w.crossVectors(x,R);const F=w.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,F)}for(let C=0,R=n.count;C<R;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new Wt(f,h,u)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Yt,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class V_{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=B0,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=xd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=xd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function xd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ai()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const En=new N;class ju{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?xc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Zl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ju(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Zl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ku(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qu(e,this.data.array)}}const nh=new N,W_=new N,X_=new qe;class Rs{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=nh.subVectors(n,t).cross(W_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(nh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||X_.getNormalMatrix(e),s=this.coplanarPoint(nh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let $_=0;class Ti extends Vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$_++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=Ho,this.side=ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=v0,this.blendDst=x0,this.blendEquation=Ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new j(0,0,0),this.blendAlpha=0,this.depthFunc=ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=t_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kc,this.stencilZFail=kc,this.stencilZPass=kc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new j().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Rs().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const is=new N,ih=new N,Ha=new N,Va=new N;class Mc{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ih.copy(e).add(t).multiplyScalar(.5),Ha.copy(t).sub(e).normalize(),Va.copy(this.origin).sub(ih);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Ha),a=Va.dot(this.direction),l=-Va.dot(Ha),c=Va.lengthSq(),h=Math.abs(1-o*o);let u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ih).addScaledVector(Ha,f),d}intersectSphere(e,t){if(e.radius<0)return null;is.subVectors(e.center,this.origin);const n=is.dot(this.direction),s=is.dot(is)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,n,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,g=n.x-o.x,v=n.y-o.y,y=n.z-o.z,M=Math.abs(l),w=Math.abs(c),E=Math.abs(h);let x,b,C,R,D,F,W,P,V,q,z,oe;if(M>=w&&M>=E?(C=l,F=u,V=p,oe=g,l>=0?(x=c,b=h,R=f,D=d,W=_,P=m,q=v,z=y):(x=h,b=c,R=d,D=f,W=m,P=_,q=y,z=v)):w>=E?(C=c,F=f,V=_,oe=v,c>=0?(x=h,b=l,R=d,D=u,W=m,P=p,q=y,z=g):(x=l,b=h,R=u,D=d,W=p,P=m,q=g,z=y)):(C=h,F=d,V=m,oe=y,h>=0?(x=l,b=c,R=u,D=f,W=p,P=_,q=g,z=v):(x=c,b=l,R=f,D=u,W=_,P=p,q=v,z=g)),C===0)return null;const $=x/C,te=b/C,ie=1/C,Re=R-$*F,Ge=D-te*F,Y=W-$*V,Se=P-te*V,Ce=q-$*oe,ke=z-te*oe,be=Ce*Se-ke*Y,Be=Re*ke-Ge*Ce,Dt=Y*Ge-Se*Re;if(s){if(be<0||Be<0||Dt<0)return null}else if((be<0||Be<0||Dt<0)&&(be>0||Be>0||Dt>0))return null;const He=be+Be+Dt;if(He===0)return null;const tt=ie*(be*F+Be*V+Dt*oe);return(He>0?tt<0:tt>0)?null:this.at(tt/He,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class on extends Ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new j(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Md=new Ve,Qs=new Mc,Wa=new Ki,yd=new N,Xa=new N,$a=new N,qa=new N,sh=new N,Za=new N,Sd=new N,Ya=new N;class Rt extends zt{constructor(e=new Yt,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Za.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(sh.fromBufferAttribute(u,e),o?Za.addScaledVector(sh,h):Za.addScaledVector(sh.sub(t),h))}t.add(Za)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(r),Qs.copy(e.ray).recast(e.near),!(Wa.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(Wa,yd)===null||Qs.origin.distanceToSquared(yd)>(e.far-e.near)**2))&&(Md.copy(r).invert(),Qs.copy(e.ray).applyMatrix4(Md),!(n.boundingBox!==null&&Qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,w=y;M<w;M+=3){const E=a.getX(M),x=a.getX(M+1),b=a.getX(M+2);s=Ka(this,g,e,n,c,h,u,E,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){const v=a.getX(m),y=a.getX(m+1),M=a.getX(m+2);s=Ka(this,o,e,n,c,h,u,v,y,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,w=y;M<w;M+=3){const E=M,x=M+1,b=M+2;s=Ka(this,g,e,n,c,h,u,E,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){const v=m,y=m+1,M=m+2;s=Ka(this,o,e,n,c,h,u,v,y,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function q_(i,e,t,n,s,r,o,a){let l;if(e.side===Ln?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ks,a),l===null)return null;Ya.copy(a),Ya.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ya);return c<t.near||c>t.far?null:{distance:c,point:Ya.clone(),object:i}}function Ka(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Xa),i.getVertexPosition(l,$a),i.getVertexPosition(c,qa);const h=q_(i,e,t,n,Xa,$a,qa,Sd);if(h){const u=new N;vi.getBarycoord(Sd,Xa,$a,qa,u),s&&(h.uv=vi.getInterpolatedAttribute(s,a,l,c,u,new ce)),r&&(h.uv1=vi.getInterpolatedAttribute(r,a,l,c,u,new ce)),o&&(h.normal=vi.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new N,materialIndex:0};vi.getNormal(Xa,$a,qa,f.normal),h.face=f,h.barycoord=u}return h}const wo=new At,bd=new At,Td=new At,Z_=new At,wd=new Ve,Qa=new N,rh=new Ki,Ed=new Ve,oh=new Mc;class Y_ extends Rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=id,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Yi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qa),this.boundingBox.expandByPoint(Qa)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ki),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qa),this.boundingSphere.expandByPoint(Qa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rh.copy(this.boundingSphere),rh.applyMatrix4(s),e.ray.intersectsSphere(rh)!==!1&&(Ed.copy(s).invert(),oh.copy(e.ray).applyMatrix4(Ed),!(this.boundingBox!==null&&oh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,oh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new At,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===id?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qg?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ue("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;bd.fromBufferAttribute(s.attributes.skinIndex,e),Td.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(wo.copy(t),t.set(0,0,0,0)):(wo.set(t.x,t.y,t.z,1),t.set(0,0,0)),wo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const o=Td.getComponent(r);if(o!==0){const a=bd.getComponent(r);wd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Z_.copy(wo).applyMatrix4(wd),o)}}return t.isVector4&&(t.w=wo.w),t.applyMatrix4(this.bindMatrixInverse)}}class Z0 extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ef extends an{constructor(e=null,t=1,n=1,s,r,o,a,l,c=rn,h=rn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ad=new Ve,K_=new Ve;class tf{constructor(e=[],t=[]){this.uuid=Ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ue("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:K_;Ad.multiplyMatrices(a,t[r]),Ad.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new tf(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new ef(t,e,e,Mi,ri);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let o=t[r];o===void 0&&(Ue("Skeleton: No bone found with UUID:",r),o=new Z0),this.bones.push(o),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class eo extends Wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Lr=new Ve,Rd=new Ve,Ja=[],Cd=new Yi,Q_=new Ve,Eo=new Rt,Ao=new Ki;class to extends Rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new eo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Q_)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lr),Cd.copy(e.boundingBox).applyMatrix4(Lr),this.boundingBox.union(Cd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ki),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lr),Ao.copy(e.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(Ao)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Eo.geometry=this.geometry,Eo.material=this.material,Eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ao.copy(this.boundingSphere),Ao.applyMatrix4(n),e.ray.intersectsSphere(Ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Lr),Rd.multiplyMatrices(n,Lr),Eo.matrixWorld=Rd,Eo.raycast(e,Ja);for(let o=0,a=Ja.length;o<a;o++){const l=Ja[o];l.instanceId=r,l.object=this,t.push(l)}Ja.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new eo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ef(new Float32Array(s*this.count),s,this.count,Wu,ri));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Js=new Ki,J_=new ce(.5,.5),ja=new N;class ua{constructor(e=new Rs,t=new Rs,n=new Rs,s=new Rs,r=new Rs,o=new Rs){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yi,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],y=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,g-p,w-v).normalize(),s[1].setComponents(c+o,d+h,g+p,w+v).normalize(),s[2].setComponents(c+a,d+u,g+_,w+y).normalize(),s[3].setComponents(c-a,d-u,g-_,w-y).normalize(),n)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,d-f,g-m,w-M).normalize();else if(s[4].setComponents(c-l,d-f,g-m,w-M).normalize(),t===yi)s[5].setComponents(c+l,d+f,g+m,w+M).normalize();else if(t===ca)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(e){Js.center.set(0,0,0);const t=J_.distanceTo(e.center);return Js.radius=.7071067811865476+t,Js.applyMatrix4(e.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ja.x=s.normal.x>0?e.max.x:e.min.x,ja.y=s.normal.y>0?e.max.y:e.min.y,ja.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ja)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ld=new Ve;class nf{constructor(){this.coordinateSystem=yi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Ld.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ua),n[s].setFromProjectionMatrix(Ld,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ua),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new nf().copy(this)}}class Y0 extends Ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new j(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Yl=new N,Kl=new N,Pd=new Ve,Ro=new Mc,el=new Ki,ah=new N,Id=new N;class sf extends zt{constructor(e=new Yt,t=new Y0){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Yl.fromBufferAttribute(t,s-1),Kl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Yl.distanceTo(Kl);e.setAttribute("lineDistance",new lt(n,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(s),el.radius+=r,e.ray.intersectsSphere(el)===!1)return;Pd.copy(s).invert(),Ro.copy(e.ray).applyMatrix4(Pd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=c){const g=h.getX(_),v=h.getX(_+1),y=tl(this,e,Ro,l,g,v,_);y&&t.push(y)}if(this.isLineLoop){const _=h.getX(p-1),m=h.getX(d),g=tl(this,e,Ro,l,_,m,p-1);g&&t.push(g)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=c){const g=tl(this,e,Ro,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){const _=tl(this,e,Ro,l,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function tl(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(Yl.fromBufferAttribute(a,s),Kl.fromBufferAttribute(a,r),t.distanceSqToSegment(Yl,Kl,ah,Id)>n)return;ah.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ah);if(!(c<e.near||c>e.far))return{distance:c,point:Id.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Nd=new N,Dd=new N;class j_ extends sf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Nd.fromBufferAttribute(t,s),Dd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Nd.distanceTo(Dd);e.setAttribute("lineDistance",new lt(n,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ev extends sf{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class K0 extends Ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new j(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ud=new Ve,fu=new Mc,nl=new Ki,il=new N;class tv extends zt{constructor(e=new Yt,t=new K0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(s),nl.radius+=r,e.ray.intersectsSphere(nl)===!1)return;Ud.copy(s).invert(),fu.copy(e.ray).applyMatrix4(Ud);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,_=d;p<_;p++){const m=c.getX(p);il.fromBufferAttribute(u,m),Od(il,m,l,s,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,_=d;p<_;p++)il.fromBufferAttribute(u,p),Od(il,p,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Od(i,e,t,n,s,r,o){const a=fu.distanceSqToPoint(i);if(a<t){const l=new N;fu.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Q0 extends an{constructor(e=[],t=Kr,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class rf extends an{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class no extends an{constructor(e,t,n=$i,s,r,o,a=rn,l=rn,c,h=Bs,u=1){if(h!==Bs&&h!==Ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ju(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class J0 extends no{constructor(e,t=$i,n=Kr,s,r,o=rn,a=rn,l,c=Bs){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class j0 extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class On extends Yt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function p(_,m,g,v,y,M,w,E,x,b,C){const R=M/x,D=w/b,F=M/2,W=w/2,P=E/2,V=x+1,q=b+1;let z=0,oe=0;const $=new N;for(let te=0;te<q;te++){const ie=te*D-W;for(let Re=0;Re<V;Re++){const Ge=Re*R-F;$[_]=Ge*v,$[m]=ie*y,$[g]=P,c.push($.x,$.y,$.z),$[_]=0,$[m]=0,$[g]=E>0?1:-1,h.push($.x,$.y,$.z),u.push(Re/x),u.push(1-te/b),z+=1}}for(let te=0;te<b;te++)for(let ie=0;ie<x;ie++){const Re=f+ie+V*te,Ge=f+ie+V*(te+1),Y=f+(ie+1)+V*(te+1),Se=f+(ie+1)+V*te;l.push(Re,Ge,Se),l.push(Ge,Y,Se),oe+=6}a.addGroup(d,oe,C),d+=oe,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new On(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class of extends Yt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=n*2+r,_=s+1,m=new N,g=new N;for(let v=0;v<=p;v++){let y=0,M=0,w=0,E=0;if(v<=n){const C=v/n,R=C*Math.PI/2;M=-h-e*Math.cos(R),w=e*Math.sin(R),E=-e*Math.cos(R),y=C*u}else if(v<=n+r){const C=(v-n)/r;M=-h+C*t,w=e,E=0,y=u+C*f}else{const C=(v-n-r)/n,R=C*Math.PI/2;M=h+e*Math.sin(R),w=e*Math.cos(R),E=e*Math.sin(R),y=u+f+C*u}const x=Math.max(0,Math.min(1,y/d));let b=0;v===0?b=.5/s:v===p&&(b=-.5/s);for(let C=0;C<=s;C++){const R=C/s,D=R*Math.PI*2,F=Math.sin(D),W=Math.cos(D);g.x=-w*W,g.y=M,g.z=w*F,a.push(g.x,g.y,g.z),m.set(-w*W,E,w*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+b,x)}if(v>0){const C=(v-1)*_;for(let R=0;R<s;R++){const D=C+R,F=C+R+1,W=v*_+R,P=v*_+R+1;o.push(D,F,W),o.push(F,P,W)}}}this.setIndex(o),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new of(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class yc extends Yt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new N,h=new ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(a,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ai extends Yt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const _=[],m=n/2;let g=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(d,2));function v(){const M=new N,w=new N;let E=0;const x=(t-e)/n;for(let b=0;b<=r;b++){const C=[],R=b/r,D=R*(t-e)+e;for(let F=0;F<=s;F++){const W=F/s,P=W*l+a,V=Math.sin(P),q=Math.cos(P);w.x=D*V,w.y=-R*n+m,w.z=D*q,u.push(w.x,w.y,w.z),M.set(V,x,q).normalize(),f.push(M.x,M.y,M.z),d.push(W,1-R),C.push(p++)}_.push(C)}for(let b=0;b<s;b++)for(let C=0;C<r;C++){const R=_[C][b],D=_[C+1][b],F=_[C+1][b+1],W=_[C][b+1];(e>0||C!==0)&&(h.push(R,D,W),E+=3),(t>0||C!==r-1)&&(h.push(D,F,W),E+=3)}c.addGroup(g,E,0),g+=E}function y(M){const w=p,E=new ce,x=new N;let b=0;const C=M===!0?e:t,R=M===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),p++;const D=p;for(let F=0;F<=s;F++){const P=F/s*l+a,V=Math.cos(P),q=Math.sin(P);x.x=C*q,x.y=m*R,x.z=C*V,u.push(x.x,x.y,x.z),f.push(0,R,0),E.x=V*.5+.5,E.y=q*.5*R+.5,d.push(E.x,E.y),p++}for(let F=0;F<s;F++){const W=w+F,P=D+F;M===!0?h.push(P,P+1,W):h.push(P+1,P,W),b+=3}c.addGroup(g,b,M===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ai(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ws extends ai{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ws(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Sc extends Yt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new N,M=new N,w=new N;for(let E=0;E<t.length;E+=3)d(t[E+0],y),d(t[E+1],M),d(t[E+2],w),l(y,M,w,v)}function l(v,y,M,w){const E=w+1,x=[];for(let b=0;b<=E;b++){x[b]=[];const C=v.clone().lerp(M,b/E),R=y.clone().lerp(M,b/E),D=E-b;for(let F=0;F<=D;F++)F===0&&b===E?x[b][F]=C:x[b][F]=C.clone().lerp(R,F/D)}for(let b=0;b<E;b++)for(let C=0;C<2*(E-b)-1;C++){const R=Math.floor(C/2);C%2===0?(f(x[b][R+1]),f(x[b+1][R]),f(x[b][R])):(f(x[b][R+1]),f(x[b+1][R+1]),f(x[b+1][R]))}}function c(v){const y=new N;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(v),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){const v=new N;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];const M=m(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;o.push(M,1-w)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){const y=o[v+0],M=o[v+2],w=o[v+4],E=Math.max(y,M,w),x=Math.min(y,M,w);E>.9&&x<.1&&(y<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,y){const M=v*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function p(){const v=new N,y=new N,M=new N,w=new N,E=new ce,x=new ce,b=new ce;for(let C=0,R=0;C<r.length;C+=9,R+=6){v.set(r[C+0],r[C+1],r[C+2]),y.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),E.set(o[R+0],o[R+1]),x.set(o[R+2],o[R+3]),b.set(o[R+4],o[R+5]),w.copy(v).add(y).add(M).divideScalar(3);const D=m(w);_(E,R+0,v,D),_(x,R+2,y,D),_(b,R+4,M,D)}}function _(v,y,M,w){w<0&&v.x===1&&(o[y]=v.x-1),M.x===0&&M.z===0&&(o[y]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sc(e.vertices,e.indices,e.radius,e.detail)}}class Qi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ue("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ce:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new N,s=[],r=[],o=[],a=new N,l=new Ve;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(it(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(it(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class af extends Qi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ce){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class nv extends af{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function lf(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Fd=new N,kd=new N,lh=new lf,ch=new lf,hh=new lf;class iv extends Qi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(kd.subVectors(s[0],s[1]).add(s[0]),c=kd);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Fd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fd),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),lh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,_,m),ch.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,_,m),hh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(lh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ch.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),hh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(lh.calc(l),ch.calc(l),hh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Bd(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function sv(i,e){const t=1-i;return t*t*e}function rv(i,e){return 2*(1-i)*i*e}function ov(i,e){return i*i*e}function Xo(i,e,t,n){return sv(i,e)+rv(i,t)+ov(i,n)}function av(i,e){const t=1-i;return t*t*t*e}function lv(i,e){const t=1-i;return 3*t*t*i*e}function cv(i,e){return 3*(1-i)*i*i*e}function hv(i,e){return i*i*i*e}function $o(i,e,t,n,s){return av(i,e)+lv(i,t)+cv(i,n)+hv(i,s)}class em extends Qi{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($o(e,s.x,r.x,o.x,a.x),$o(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class uv extends Qi{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($o(e,s.x,r.x,o.x,a.x),$o(e,s.y,r.y,o.y,a.y),$o(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class tm extends Qi{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fv extends Qi{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nm extends Qi{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Xo(e,s.x,r.x,o.x),Xo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dv extends Qi{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Xo(e,s.x,r.x,o.x),Xo(e,s.y,r.y,o.y),Xo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class im extends Qi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Bd(a,l.x,c.x,h.x,u.x),Bd(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ce().fromArray(s))}return this}}var du=Object.freeze({__proto__:null,ArcCurve:nv,CatmullRomCurve3:iv,CubicBezierCurve:em,CubicBezierCurve3:uv,EllipseCurve:af,LineCurve:tm,LineCurve3:fv,QuadraticBezierCurve:nm,QuadraticBezierCurve3:dv,SplineCurve:im});class pv extends Qi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new du[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new du[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class zd extends pv{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new tm(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new nm(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new em(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new im(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){const c=new af(e,t,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class fr extends zd{constructor(e){super(e),this.uuid=Ai(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new zd().fromJSON(s))}return this}}function mv(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=sm(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Mv(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let f=t;f<s;f+=t){const d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return fa(r,o,t,a,l,c,0),o}function sm(i,e,t,n,s){let r;if(s===Pv(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Gd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Gd(o/n|0,i[o],i[o+1],r);return r&&io(r,r.next)&&(pa(r),r=r.next),r}function dr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(io(t,t.next)||Vt(t.prev,t,t.next)===0)){if(pa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function fa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&wv(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?_v(i,n,s,r):gv(i)){e.push(l.i,i.i,c.i),pa(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=vv(dr(i),e),fa(i,e,t,n,s,r,2)):o===2&&xv(i,e,t,n,s,r):fa(dr(i),e,t,n,s,r,1);break}}}function gv(i){const e=i.prev,t=i,n=i.next;if(Vt(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c);let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Fo(s,a,r,l,o,c,p.x,p.y)&&Vt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function _v(i,e,t,n){const s=i.prev,r=i,o=i.next;if(Vt(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),_=Math.max(a,l,c),m=Math.max(h,u,f),g=pu(d,p,e,t,n),v=pu(_,m,e,t,n);let y=i.prevZ,M=i.nextZ;for(;y&&y.z>=g&&M&&M.z<=v;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Fo(a,h,l,u,c,f,y.x,y.y)&&Vt(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Fo(a,h,l,u,c,f,M.x,M.y)&&Vt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Fo(a,h,l,u,c,f,y.x,y.y)&&Vt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Fo(a,h,l,u,c,f,M.x,M.y)&&Vt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function vv(i,e){let t=i;do{const n=t.prev,s=t.next.next;!io(n,s)&&om(n,t,t.next,s)&&da(n,s)&&da(s,n)&&(e.push(n.i,t.i,s.i),pa(t),pa(t.next),t=i=s),t=t.next}while(t!==i);return dr(t)}function xv(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Rv(o,a)){let l=am(o,a);o=dr(o,o.next),l=dr(l,l.next),fa(o,e,t,n,s,r,0),fa(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Mv(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=sm(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Av(c))}s.sort(yv);for(let r=0;r<s.length;r++)t=Sv(s[r],t);return t}function yv(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Sv(i,e){const t=bv(i,e);if(!t)return e;const n=am(t,i);return dr(n,n.next),dr(t,t.next)}function bv(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(io(i,t))return t;do{if(io(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&rm(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);da(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Tv(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Tv(i,e){return Vt(i.prev,i,e.prev)<0&&Vt(e.next,i,i.next)<0}function wv(i,e,t,n){let s=i;do s.z===0&&(s.z=pu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ev(s)}function Ev(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function pu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Av(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function rm(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Fo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&rm(i,e,t,n,s,r,o,a)}function Rv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Cv(i,e)&&(da(i,e)&&da(e,i)&&Lv(i,e)&&(Vt(i.prev,i,e.prev)||Vt(i,e.prev,e))||io(i,e)&&Vt(i.prev,i,i.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function io(i,e){return i.x===e.x&&i.y===e.y}function om(i,e,t,n){const s=rl(Vt(i,e,t)),r=rl(Vt(i,e,n)),o=rl(Vt(t,n,i)),a=rl(Vt(t,n,e));return!!(s!==r&&o!==a||s===0&&sl(i,t,e)||r===0&&sl(i,n,e)||o===0&&sl(t,i,n)||a===0&&sl(t,e,n))}function sl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function rl(i){return i>0?1:i<0?-1:0}function Cv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&om(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function da(i,e){return Vt(i.prev,i,i.next)<0?Vt(i,e,i.next)>=0&&Vt(i,i.prev,e)>=0:Vt(i,e,i.prev)<0||Vt(i,i.next,e)<0}function Lv(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function am(i,e){const t=mu(i.i,i.x,i.y),n=mu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Gd(i,e,t,n){const s=mu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function pa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pv(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Iv{static triangulate(e,t,n=2){return mv(e,t,n)}}class hs{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return hs.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Hd(e),Vd(n,e);let o=e.length;t.forEach(Hd);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Vd(n,t[l]);const a=Iv.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Hd(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Vd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class pr extends Yt{constructor(e=new fr([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Nv;let y,M=!1,w,E,x,b;if(g){y=g.getSpacedPoints(h),M=!0,f=!1;const ne=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,ne),E=new N,x=new N,b=new N}f||(m=0,d=0,p=0,_=0);const C=a.extractPoints(c);let R=C.shape;const D=C.holes;if(!hs.isClockWise(R)){R=R.reverse();for(let ne=0,pe=D.length;ne<pe;ne++){const ue=D[ne];hs.isClockWise(ue)&&(D[ne]=ue.reverse())}}function W(ne){const ue=10000000000000001e-36;let Ae=ne[0];for(let ye=1;ye<=ne.length;ye++){const Ye=ye%ne.length,De=ne[Ye],ht=De.x-Ae.x,dt=De.y-Ae.y,xt=ht*ht+dt*dt,O=Math.max(Math.abs(De.x),Math.abs(De.y),Math.abs(Ae.x),Math.abs(Ae.y)),Qt=ue*O*O;if(xt<=Qt){ne.splice(Ye,1),ye--;continue}Ae=De}}W(R),D.forEach(W);const P=D.length,V=R;for(let ne=0;ne<P;ne++){const pe=D[ne];R=R.concat(pe)}function q(ne,pe,ue){return pe||Xe("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(pe,ue)}const z=R.length;function oe(ne,pe,ue){let Ae,ye,Ye;const De=ne.x-pe.x,ht=ne.y-pe.y,dt=ue.x-ne.x,xt=ue.y-ne.y,O=De*De+ht*ht,Qt=De*xt-ht*dt;if(Math.abs(Qt)>Number.EPSILON){const rt=Math.sqrt(O),Ct=Math.sqrt(dt*dt+xt*xt),ve=pe.x-ht/rt,$t=pe.y+De/rt,ze=ue.x-xt/Ct,We=ue.y+dt/Ct,A=((ze-ve)*xt-(We-$t)*dt)/(De*xt-ht*dt);Ae=ve+De*A-ne.x,ye=$t+ht*A-ne.y;const S=Ae*Ae+ye*ye;if(S<=2)return new ce(Ae,ye);Ye=Math.sqrt(S/2)}else{let rt=!1;De>Number.EPSILON?dt>Number.EPSILON&&(rt=!0):De<-Number.EPSILON?dt<-Number.EPSILON&&(rt=!0):Math.sign(ht)===Math.sign(xt)&&(rt=!0),rt?(Ae=-ht,ye=De,Ye=Math.sqrt(O)):(Ae=De,ye=ht,Ye=Math.sqrt(O/2))}return new ce(Ae/Ye,ye/Ye)}const $=[];for(let ne=0,pe=V.length,ue=pe-1,Ae=ne+1;ne<pe;ne++,ue++,Ae++)ue===pe&&(ue=0),Ae===pe&&(Ae=0),$[ne]=oe(V[ne],V[ue],V[Ae]);const te=[];let ie,Re=$.concat();for(let ne=0,pe=P;ne<pe;ne++){const ue=D[ne];ie=[];for(let Ae=0,ye=ue.length,Ye=ye-1,De=Ae+1;Ae<ye;Ae++,Ye++,De++)Ye===ye&&(Ye=0),De===ye&&(De=0),ie[Ae]=oe(ue[Ae],ue[Ye],ue[De]);te.push(ie),Re=Re.concat(ie)}let Ge;if(m===0)Ge=hs.triangulateShape(V,D);else{const ne=[],pe=[];for(let ue=0;ue<m;ue++){const Ae=ue/m,ye=d*Math.cos(Ae*Math.PI/2),Ye=p*Math.sin(Ae*Math.PI/2)+_;for(let De=0,ht=V.length;De<ht;De++){const dt=q(V[De],$[De],Ye);Be(dt.x,dt.y,-ye),Ae===0&&ne.push(dt)}for(let De=0,ht=P;De<ht;De++){const dt=D[De];ie=te[De];const xt=[];for(let O=0,Qt=dt.length;O<Qt;O++){const rt=q(dt[O],ie[O],Ye);Be(rt.x,rt.y,-ye),Ae===0&&xt.push(rt)}Ae===0&&pe.push(xt)}}Ge=hs.triangulateShape(ne,pe)}const Y=Ge.length,Se=p+_;for(let ne=0;ne<z;ne++){const pe=f?q(R[ne],Re[ne],Se):R[ne];M?(x.copy(w.normals[0]).multiplyScalar(pe.x),E.copy(w.binormals[0]).multiplyScalar(pe.y),b.copy(y[0]).add(x).add(E),Be(b.x,b.y,b.z)):Be(pe.x,pe.y,0)}for(let ne=1;ne<=h;ne++)for(let pe=0;pe<z;pe++){const ue=f?q(R[pe],Re[pe],Se):R[pe];M?(x.copy(w.normals[ne]).multiplyScalar(ue.x),E.copy(w.binormals[ne]).multiplyScalar(ue.y),b.copy(y[ne]).add(x).add(E),Be(b.x,b.y,b.z)):Be(ue.x,ue.y,u/h*ne)}for(let ne=m-1;ne>=0;ne--){const pe=ne/m,ue=d*Math.cos(pe*Math.PI/2),Ae=p*Math.sin(pe*Math.PI/2)+_;for(let ye=0,Ye=V.length;ye<Ye;ye++){const De=q(V[ye],$[ye],Ae);Be(De.x,De.y,u+ue)}for(let ye=0,Ye=D.length;ye<Ye;ye++){const De=D[ye];ie=te[ye];for(let ht=0,dt=De.length;ht<dt;ht++){const xt=q(De[ht],ie[ht],Ae);M?Be(xt.x,xt.y+y[h-1].y,y[h-1].x+ue):Be(xt.x,xt.y,u+ue)}}}Ce(),ke();function Ce(){const ne=s.length/3;if(f){let pe=0,ue=z*pe;for(let Ae=0;Ae<Y;Ae++){const ye=Ge[Ae];Dt(ye[2]+ue,ye[1]+ue,ye[0]+ue)}pe=h+m*2,ue=z*pe;for(let Ae=0;Ae<Y;Ae++){const ye=Ge[Ae];Dt(ye[0]+ue,ye[1]+ue,ye[2]+ue)}}else{for(let pe=0;pe<Y;pe++){const ue=Ge[pe];Dt(ue[2],ue[1],ue[0])}for(let pe=0;pe<Y;pe++){const ue=Ge[pe];Dt(ue[0]+z*h,ue[1]+z*h,ue[2]+z*h)}}n.addGroup(ne,s.length/3-ne,0)}function ke(){const ne=s.length/3;let pe=0;be(V,pe),pe+=V.length;for(let ue=0,Ae=D.length;ue<Ae;ue++){const ye=D[ue];be(ye,pe),pe+=ye.length}n.addGroup(ne,s.length/3-ne,1)}function be(ne,pe){let ue=ne.length;for(;--ue>=0;){const Ae=ue;let ye=ue-1;ye<0&&(ye=ne.length-1);for(let Ye=0,De=h+m*2;Ye<De;Ye++){const ht=z*Ye,dt=z*(Ye+1),xt=pe+Ae+ht,O=pe+ye+ht,Qt=pe+ye+dt,rt=pe+Ae+dt;He(xt,O,Qt,rt)}}}function Be(ne,pe,ue){l.push(ne),l.push(pe),l.push(ue)}function Dt(ne,pe,ue){tt(ne),tt(pe),tt(ue);const Ae=s.length/3,ye=v.generateTopUV(n,s,Ae-3,Ae-2,Ae-1);ct(ye[0]),ct(ye[1]),ct(ye[2])}function He(ne,pe,ue,Ae){tt(ne),tt(pe),tt(Ae),tt(pe),tt(ue),tt(Ae);const ye=s.length/3,Ye=v.generateSideWallUV(n,s,ye-6,ye-3,ye-2,ye-1);ct(Ye[0]),ct(Ye[1]),ct(Ye[3]),ct(Ye[1]),ct(Ye[2]),ct(Ye[3])}function tt(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function ct(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Dv(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new du[s.type]().fromJSON(s)),new pr(n,e.options)}}const Nv={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ce(r,o),new ce(a,l),new ce(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],_=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ce(o,1-l),new ce(c,1-u),new ce(f,1-p),new ce(_,1-g)]:[new ce(a,1-l),new ce(h,1-u),new ce(d,1-p),new ce(m,1-g)]}};function Dv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class cf extends Sc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new cf(e.radius,e.detail)}}class vr extends Sc{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new vr(e.radius,e.detail)}}class vn extends Yt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],_=[],m=[];for(let g=0;g<h;g++){const v=g*f-o;for(let y=0;y<c;y++){const M=y*u-r;p.push(M,-v,0),_.push(0,0,1),m.push(y/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){const y=v+c*g,M=v+c*(g+1),w=v+1+c*(g+1),E=v+1+c*g;d.push(y,M,E),d.push(M,w,E)}this.setIndex(d),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vn(e.width,e.height,e.widthSegments,e.heightSegments)}}class hf extends Yt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=e;const f=(t-e)/s,d=new N,p=new ce;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const g=r+m/n*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let _=0;_<s;_++){const m=_*(n+1);for(let g=0;g<n;g++){const v=g+m,y=v,M=v+n+1,w=v+n+2,E=v+1;a.push(y,M,E),a.push(M,w,E)}}this.setIndex(a),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hf(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class uf extends Yt{constructor(e=new fr([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new lt(s,3)),this.setAttribute("normal",new lt(r,3)),this.setAttribute("uv",new lt(o,2));function c(h){const u=s.length/3,f=h.extractPoints(t);let d=f.shape;const p=f.holes;hs.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){const v=p[m];hs.isClockWise(v)===!0&&(p[m]=v.reverse())}const _=hs.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){const v=p[m];d=d.concat(v)}for(let m=0,g=d.length;m<g;m++){const v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,g=_.length;m<g;m++){const v=_[m],y=v[0]+u,M=v[1]+u,w=v[2]+u;n.push(y,M,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Uv(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new uf(n,e.curveSegments)}}function Uv(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class Ea extends Yt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new N,f=new N,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){const v=[],y=g/n,M=o+y*a,w=e*Math.cos(M),E=Math.sqrt(e*e-w*w);let x=0;g===0&&o===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){const C=b/t,R=s+C*r;u.x=-E*Math.cos(R),u.y=w,u.z=E*Math.sin(R),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(C+x,1-y),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){const y=h[g][v+1],M=h[g][v],w=h[g+1][v],E=h[g+1][v+1];(g!==0||o>0)&&d.push(y,M,E),(g!==n-1||l<Math.PI)&&d.push(M,w,E)}this.setIndex(d),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ea(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class mr extends Yt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],u=[],f=new N,d=new N,p=new N;for(let _=0;_<=n;_++){const m=o+_/n*a;for(let g=0;g<=s;g++){const v=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){const g=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,y=(s+1)*(_-1)+m,M=(s+1)*_+m;l.push(g,v,M),l.push(v,y,M)}this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function so(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Wd(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Wd(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function An(i){const e={};for(let t=0;t<i.length;t++){const n=so(i[t]);for(const s in n)e[s]=n[s]}return e}function Wd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ov(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lm(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const Fv={clone:so,merge:An};var kv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wi extends Ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kv,this.fragmentShader=Bv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=so(e.uniforms),this.uniformsGroups=Ov(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new j().setHex(s.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new At().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class zv extends wi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ff extends Ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new j(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new j(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ri extends ff{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new j(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new j(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new j(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return zr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){zr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class df extends Ti{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new j(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new j(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=zu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Gv extends Ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Hv extends Ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Cs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ko(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Vv(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Xd(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Wv(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}class co{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Xv extends co{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Or,endingEnd:Or}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fr:r=e,a=2*t-n;break;case Xl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fr:o=e,l=2*n-t;break;case Xl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,g=-f*m+2*f*_-f*p,v=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,y=(-1-d)*m+(1.5+d)*_+.5*p,M=d*m-d*_;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+v*o[c+w]+y*o[l+w]+M*o[u+w];return r}}class cm extends co{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}}class $v extends co{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class qv extends co{interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){const p=(n-t)/(s-t),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}const f=a*2,d=e-1;for(let p=0;p!==a;++p){const _=o[c+p],m=o[l+p],g=d*f+p*2,v=u[g],y=u[g+1],M=e*f+p*2,w=h[M],E=h[M+1],x=Yv(n,t,v,w,s);r[p]=hm(x,_,y,E,m)}return r}}function hm(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Zv(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Yv(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){const a=hm(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;const l=Zv(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class Ci{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Cs(t,this.TimeBufferType),this.values=Cs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Cs(e.times,Array),values:Cs(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ko(e.settings)&&(n.settings={inTangents:Cs(e.settings.inTangents,Array),outTangents:Cs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $v(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new qv(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case oa:t=this.InterpolantFactoryMethodDiscrete;break;case aa:t=this.InterpolantFactoryMethodLinear;break;case Fc:t=this.InterpolantFactoryMethodSmooth;break;case sd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ue("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return aa;case this.InterpolantFactoryMethodSmooth:return Fc;case this.InterpolantFactoryMethodBezier:return sd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ko(this.settings)&&($d(this.settings.inTangents,e),$d(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ko(this.settings)&&(qd(this.settings.inTangents,e),qd(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Xe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&l_(s))for(let a=0,l=s.length;a!==l;++a){const c=s[a];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fc,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{const u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){const _=t[u+p];if(_!==t[f+p]||_!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ko(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function $d(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function qd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Ci.prototype.ValueTypeName="";Ci.prototype.TimeBufferType=Float32Array;Ci.prototype.ValueBufferType=Float32Array;Ci.prototype.DefaultInterpolation=aa;class ho extends Ci{constructor(e,t,n){super(e,t,n)}}ho.prototype.ValueTypeName="bool";ho.prototype.ValueBufferType=Array;ho.prototype.DefaultInterpolation=oa;ho.prototype.InterpolantFactoryMethodLinear=void 0;ho.prototype.InterpolantFactoryMethodSmooth=void 0;class um extends Ci{constructor(e,t,n,s){super(e,t,n,s)}}um.prototype.ValueTypeName="color";class ma extends Ci{constructor(e,t,n,s){super(e,t,n,s)}}ma.prototype.ValueTypeName="number";class Kv extends co{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t);let c=e*a;for(let h=c+a;c!==h;c+=4)Bt.slerpFlat(r,0,o,c-a,o,c,l);return r}}class ga extends Ci{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Kv(this.times,this.values,this.getValueSize(),e)}}ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;class uo extends Ci{constructor(e,t,n){super(e,t,n)}}uo.prototype.ValueTypeName="string";uo.prototype.ValueBufferType=Array;uo.prototype.DefaultInterpolation=oa;uo.prototype.InterpolantFactoryMethodLinear=void 0;uo.prototype.InterpolantFactoryMethodSmooth=void 0;class Ql extends Ci{constructor(e,t,n,s){super(e,t,n,s)}}Ql.prototype.ValueTypeName="vector";class Jl{constructor(e="",t=-1,n=[],s=Zu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ai(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Jv(n[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Ci.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=Vv(l);l=Xd(l,1,h),c=Xd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ma(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let f=s[u];f||(s[u]=f=[]),f.push(c)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Qv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ma;case"vector":case"vector2":case"vector3":case"vector4":return Ql;case"color":return um;case"quaternion":return ga;case"bool":case"boolean":return ho;case"string":return uo}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Jv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Qv(i.type);if(i.times===void 0){const n=[],s=[];Wv(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ko(i.settings)&&(t.settings={inTangents:Cs(i.settings.inTangents,Float32Array),outTangents:Cs(i.settings.outTangents,Float32Array)}),t}const us={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Zd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Zd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Zd(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class jv{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const ex=new jv;class fo{constructor(e){this.manager=e!==void 0?e:ex,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}fo.DEFAULT_MATERIAL_NAME="__DEFAULT";const ss={};class tx extends Error{constructor(e,t){super(e),this.response=t}}class fm extends fo{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=us.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ss[e]!==void 0){ss[e].push({onLoad:t,onProgress:n,onError:s});return}ss[e]=[],ss[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ue("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=ss[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let _=0;const m=new ReadableStream({start(g){v();function v(){u.read().then(({done:y,value:M})=>{if(y)g.close();else{_+=M.byteLength;const w=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let E=0,x=h.length;E<x;E++){const b=h[E];b.onProgress&&b.onProgress(w)}g.enqueue(M),v()}},y=>{g.error(y)})}}});return new Response(m)}else throw new tx(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{us.add(`file:${e}`,c);const h=ss[e];delete ss[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=ss[e];if(h===void 0)throw this.manager.itemError(e),c;delete ss[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Pr=new WeakMap;class nx extends fo{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=us.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Pr.get(o);u===void 0&&(u=[],Pr.set(o,u)),u.push({onLoad:t,onError:s})}return o}const a=ha("img");function l(){h(),t&&t(this);const u=Pr.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}Pr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),us.remove(`image:${e}`);const f=Pr.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(u)}Pr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),us.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class ro extends fo{constructor(e){super(e)}load(e,t,n,s){const r=new an,o=new nx(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class bc extends zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new j(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class ix extends bc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new j(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const uh=new Ve,Yd=new N,Kd=new N;class pf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ua,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Yd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yd),Kd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){uh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(uh,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ca||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(uh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ol=new N,al=new Bt,Li=new N;class dm extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ol,al,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,al,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ol,al,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,al,Li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ws=new N,Qd=new ce,Jd=new ce;class Zn extends dm{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=jr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return jr*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ws.x,ws.y).multiplyScalar(-e/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ws.x,ws.y).multiplyScalar(-e/ws.z)}getViewSize(e,t){return this.getViewBounds(e,Qd,Jd),t.subVectors(Jd,Qd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Vo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class sx extends pf{constructor(){super(new Zn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=jr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class rx extends bc{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new sx}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class ox extends pf{constructor(){super(new Zn(90,1,.5,500)),this.isPointLightShadow=!0}}class ax extends bc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ox}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Aa extends dm{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class lx extends pf{constructor(){super(new Aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pm extends bc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new lx}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class qo{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const fh=new WeakMap;class cx extends fo{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ue("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ue("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=us.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{fh.has(o)===!0?(s&&s(fh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}const a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return us.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),fh.set(l,c),us.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});us.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ir=-90,Nr=1;class gu extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Zn(Ir,Nr,e,t);s.layers=this.layers,this.add(s);const r=new Zn(Ir,Nr,e,t);r.layers=this.layers,this.add(r);const o=new Zn(Ir,Nr,e,t);o.layers=this.layers,this.add(o);const a=new Zn(Ir,Nr,e,t);a.layers=this.layers,this.add(a);const l=new Zn(Ir,Nr,e,t);l.layers=this.layers,this.add(l);const c=new Zn(Ir,Nr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ca)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class hx extends Zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class ux{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,s=this.valueSize,r=e*s+s;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){Bt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){const o=this._workIndex*r;Bt.multiplyQuaternionsFlat(e,o,e,t,e,n),Bt.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){const o=1-s;for(let a=0;a!==r;++a){const l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){const a=t+o;e[a]=e[a]+e[n+o]*s}}}const mf="\\[\\]\\.:\\/",fx=new RegExp("["+mf+"]","g"),gf="[^"+mf+"]",dx="[^"+mf.replace("\\.","")+"]",px=/((?:WC+[\/:])*)/.source.replace("WC",gf),mx=/(WCOD+)?/.source.replace("WCOD",dx),gx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gf),_x=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gf),vx=new RegExp("^"+px+mx+gx+_x+"$"),xx=["material","materials","bones","map"];class Mx{constructor(e,t,n){const s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class bt{constructor(e,t,n){this.path=t,this.parsedPath=n||bt.parseTrackName(t),this.node=bt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new bt.Composite(e,t,n):new bt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fx,"")}static parseTrackName(e){const t=vx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);xx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=bt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[s];if(o===void 0){const c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}bt.Composite=Mx;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class yx{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;const r=t.tracks,o=r.length,a=new Array(o),l={endingStart:Or,endingEnd:Or};for(let c=0;c!==o;++c){const h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Yg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const s=this._mixer,r=s.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Qg:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Zu:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let s=this.time+e,r=this._loopCount;const o=n===Kg;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===Zg){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){const a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){const s=this._interpolantSettings;n?(s.endingStart=Fr,s.endingEnd=Fr):(e?s.endingStart=this.zeroSlopeAtStart?Fr:Or:s.endingStart=Xl,t?s.endingEnd=this.zeroSlopeAtEnd?Fr:Or:s.endingEnd=Xl)}_scheduleFading(e,t,n){const s=this._mixer,r=s.time;let o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}}const Sx=new Float32Array(1);class bx extends Vs{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){const n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){const f=s[u],d=f.name;let p=h[d];if(p!==void 0)++p.referenceCount,o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}const _=t&&t._propertyBindings[u].binding.parsedPath;p=new ux(bt.create(n,d,_),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const s=this._actions,r=this._actionsByClip;let o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const s=this._bindingsByRootAndName,r=this._bindings;let o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new cm(new Float32Array(2),new Float32Array(2),1,Sx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const s=t||this._root,r=s.uuid;let o=typeof e=="string"?Jl.findByName(s,e):e;const a=o!==null?o.uuid:e,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Zu),l!==void 0){const u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const h=new yx(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){const n=t||this._root,s=n.uuid,r=typeof e=="string"?Jl.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){const o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function jd(i,e,t,n){const s=Tx(n);switch(t){case N0:return i*e;case Wu:return i*e/s.components*s.byteLength;case Xu:return i*e/s.components*s.byteLength;case ur:return i*e*2/s.components*s.byteLength;case $u:return i*e*2/s.components*s.byteLength;case D0:return i*e*3/s.components*s.byteLength;case Mi:return i*e*4/s.components*s.byteLength;case qu:return i*e*4/s.components*s.byteLength;case Tl:case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case El:case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oh:case kh:return Math.max(i,16)*Math.max(e,8)/4;case Uh:case Fh:return Math.max(i,8)*Math.max(e,8)/2;case Bh:case zh:case Hh:case Vh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gh:case Vl:case Wh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $h:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case qh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Zh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Kh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Qh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Jh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case jh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case eu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case tu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case nu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case iu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case su:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ru:case ou:case au:return Math.ceil(i/4)*Math.ceil(e/4)*16;case lu:case cu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Wl:case hu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tx(i){switch(i){case Yn:case C0:return{byteLength:1,components:1};case ra:case L0:case qi:return{byteLength:2,components:1};case Hu:case Vu:return{byteLength:2,components:4};case $i:case Gu:case ri:return{byteLength:4,components:1};case P0:case I0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bu}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bu);function mm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function wx(i){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],_=u[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const _=u[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ex=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ax=`#ifdef USE_ALPHAHASH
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
#endif`,Rx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Px=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ix=`#ifdef USE_AOMAP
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
#endif`,Nx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dx=`#ifdef USE_BATCHING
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
#endif`,Ux=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ox=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bx=`#ifdef USE_IRIDESCENCE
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
#endif`,zx=`#ifdef USE_BUMPMAP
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
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yx=`#define PI 3.141592653589793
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
} // validated`,Kx=`vec3 transformedNormal = objectNormal;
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
#endif`,Qx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jx=`#ifdef USE_EMISSIVEMAP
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
#endif`,o1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a1=`#ifdef USE_ENVMAP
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
#endif`,v1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x1=`varying vec3 vViewPosition;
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
#endif`,Q1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J1=`#ifdef USE_IRIDESCENCEMAP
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
#endif`,oM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,aM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xM=`#ifdef USE_TRANSMISSION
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
}`,QM=`#define TOON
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
}`,JM=`#define TOON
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
}`,e2=`uniform vec3 diffuse;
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
}`,t2=`#include <common>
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
}`,n2=`uniform vec3 color;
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
}`,i2=`uniform float rotation;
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
}`,s2=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Ex,alphahash_pars_fragment:Ax,alphamap_fragment:Rx,alphamap_pars_fragment:Cx,alphatest_fragment:Lx,alphatest_pars_fragment:Px,aomap_fragment:Ix,aomap_pars_fragment:Nx,batching_pars_vertex:Dx,batching_vertex:Ux,begin_vertex:Ox,beginnormal_vertex:Fx,bsdfs:kx,iridescence_fragment:Bx,bumpmap_pars_fragment:zx,clipping_planes_fragment:Gx,clipping_planes_pars_fragment:Hx,clipping_planes_pars_vertex:Vx,clipping_planes_vertex:Wx,color_fragment:Xx,color_pars_fragment:$x,color_pars_vertex:qx,color_vertex:Zx,common:Yx,defaultnormal_vertex:Kx,displacementmap_pars_vertex:Qx,displacementmap_vertex:Jx,emissivemap_fragment:jx,emissivemap_pars_fragment:e1,colorspace_fragment:t1,colorspace_pars_fragment:n1,envmap_fragment:i1,envmap_common_pars_fragment:s1,envmap_pars_fragment:r1,envmap_pars_vertex:o1,envmap_physical_pars_fragment:_1,envmap_vertex:a1,fog_vertex:l1,fog_pars_vertex:c1,fog_fragment:h1,fog_pars_fragment:u1,gradientmap_pars_fragment:f1,lightmap_pars_fragment:d1,lights_lambert_fragment:p1,lights_lambert_pars_fragment:m1,lights_pars_begin:g1,lights_toon_fragment:v1,lights_toon_pars_fragment:x1,lights_phong_fragment:M1,lights_phong_pars_fragment:y1,lights_physical_fragment:S1,lights_physical_pars_fragment:b1,lights_fragment_begin:T1,lights_fragment_maps:w1,lights_fragment_end:E1,lightprobes_pars_fragment:A1,logdepthbuf_fragment:R1,logdepthbuf_pars_fragment:C1,logdepthbuf_pars_vertex:L1,logdepthbuf_vertex:P1,map_fragment:I1,map_pars_fragment:N1,map_particle_fragment:D1,map_particle_pars_fragment:U1,metalnessmap_fragment:O1,metalnessmap_pars_fragment:F1,morphinstance_vertex:k1,morphcolor_vertex:B1,morphnormal_vertex:z1,morphtarget_pars_vertex:G1,morphtarget_vertex:H1,normal_fragment_begin:V1,normal_fragment_maps:W1,normal_pars_fragment:X1,normal_pars_vertex:$1,normal_vertex:q1,normalmap_pars_fragment:Z1,clearcoat_normal_fragment_begin:Y1,clearcoat_normal_fragment_maps:K1,clearcoat_pars_fragment:Q1,iridescence_pars_fragment:J1,opaque_fragment:j1,packing:eM,premultiplied_alpha_fragment:tM,project_vertex:nM,dithering_fragment:iM,dithering_pars_fragment:sM,roughnessmap_fragment:rM,roughnessmap_pars_fragment:oM,shadowmap_pars_fragment:aM,shadowmap_pars_vertex:lM,shadowmap_vertex:cM,shadowmask_pars_fragment:hM,skinbase_vertex:uM,skinning_pars_vertex:fM,skinning_vertex:dM,skinnormal_vertex:pM,specularmap_fragment:mM,specularmap_pars_fragment:gM,tonemapping_fragment:_M,tonemapping_pars_fragment:vM,transmission_fragment:xM,transmission_pars_fragment:MM,uv_pars_fragment:yM,uv_pars_vertex:SM,uv_vertex:bM,worldpos_vertex:TM,background_vert:wM,background_frag:EM,backgroundCube_vert:AM,backgroundCube_frag:RM,cube_vert:CM,cube_frag:LM,depth_vert:PM,depth_frag:IM,distance_vert:NM,distance_frag:DM,equirect_vert:UM,equirect_frag:OM,linedashed_vert:FM,linedashed_frag:kM,meshbasic_vert:BM,meshbasic_frag:zM,meshlambert_vert:GM,meshlambert_frag:HM,meshmatcap_vert:VM,meshmatcap_frag:WM,meshnormal_vert:XM,meshnormal_frag:$M,meshphong_vert:qM,meshphong_frag:ZM,meshphysical_vert:YM,meshphysical_frag:KM,meshtoon_vert:QM,meshtoon_frag:JM,points_vert:jM,points_frag:e2,shadow_vert:t2,shadow_frag:n2,sprite_vert:i2,sprite_frag:s2},we={common:{diffuse:{value:new j(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new j(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new j(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new j(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Oi={basic:{uniforms:An([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:An([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new j(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:An([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new j(0)},specular:{value:new j(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:An([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new j(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:An([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new j(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:An([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:An([we.points,we.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:An([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:An([we.common,we.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:An([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:An([we.sprite,we.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:An([we.common,we.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:An([we.lights,we.fog,{color:{value:new j(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Oi.physical={uniforms:An([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new j(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new j(0)},specularColor:{value:new j(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const ll={r:0,b:0,g:0},r2=new Ve,gm=new qe;gm.set(-1,0,0,0,1,0,0,0,1);function o2(i,e,t,n,s,r){const o=new j(0);let a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){const M=v.backgroundBlurriness>0;y=e.get(y,M)}return y}function p(v){let y=!1;const M=d(v);M===null?m(o,a):M&&M.isColor&&(m(M,1),y=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,y){const M=d(y);M&&M.isCubeTexture?(c===void 0&&(c=new Rt(new On(1,1,1),new wi({name:"BackgroundCubeMaterial",uniforms:so(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(r2.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gm),c.material.toneMapped=ft.getTransfer(M.colorSpace)!==wt,(h!==M||u!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Rt(new vn(2,2),new wi({name:"BackgroundMaterial",uniforms:so(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:ks,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ft.getTransfer(M.colorSpace)!==wt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,y){v.getRGB(ll,lm(i)),t.buffers.color.setClear(ll.r,ll.g,ll.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),a=y,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:p,addToRenderList:_,dispose:g}}function a2(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(D,F,W,P,V){let q=!1;const z=u(D,P,W,F);r!==z&&(r=z,c(r.object)),q=d(D,P,W,V),q&&p(D,P,W,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,M(D,F,W,P),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,F,W,P){const V=P.wireframe===!0;let q=n[F.id];q===void 0&&(q={},n[F.id]=q);const z=D.isInstancedMesh===!0?D.id:0;let oe=q[z];oe===void 0&&(oe={},q[z]=oe);let $=oe[W.id];$===void 0&&($={},oe[W.id]=$);let te=$[V];return te===void 0&&(te=f(l()),$[V]=te),te}function f(D){const F=[],W=[],P=[];for(let V=0;V<t;V++)F[V]=0,W[V]=0,P[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:W,attributeDivisors:P,object:D,attributes:{},index:null}}function d(D,F,W,P){const V=r.attributes,q=F.attributes;let z=0;const oe=W.getAttributes();for(const $ in oe)if(oe[$].location>=0){const ie=V[$];let Re=q[$];if(Re===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(Re=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(Re=D.instanceColor)),ie===void 0||ie.attribute!==Re||Re&&ie.data!==Re.data)return!0;z++}return r.attributesNum!==z||r.index!==P}function p(D,F,W,P){const V={},q=F.attributes;let z=0;const oe=W.getAttributes();for(const $ in oe)if(oe[$].location>=0){let ie=q[$];ie===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(ie=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(ie=D.instanceColor));const Re={};Re.attribute=ie,ie&&ie.data&&(Re.data=ie.data),V[$]=Re,z++}r.attributes=V,r.attributesNum=z,r.index=P}function _(){const D=r.newAttributes;for(let F=0,W=D.length;F<W;F++)D[F]=0}function m(D){g(D,0)}function g(D,F){const W=r.newAttributes,P=r.enabledAttributes,V=r.attributeDivisors;W[D]=1,P[D]===0&&(i.enableVertexAttribArray(D),P[D]=1),V[D]!==F&&(i.vertexAttribDivisor(D,F),V[D]=F)}function v(){const D=r.newAttributes,F=r.enabledAttributes;for(let W=0,P=F.length;W<P;W++)F[W]!==D[W]&&(i.disableVertexAttribArray(W),F[W]=0)}function y(D,F,W,P,V,q,z){z===!0?i.vertexAttribIPointer(D,F,W,V,q):i.vertexAttribPointer(D,F,W,P,V,q)}function M(D,F,W,P){_();const V=P.attributes,q=W.getAttributes(),z=F.defaultAttributeValues;for(const oe in q){const $=q[oe];if($.location>=0){let te=V[oe];if(te===void 0&&(oe==="instanceMatrix"&&D.instanceMatrix&&(te=D.instanceMatrix),oe==="instanceColor"&&D.instanceColor&&(te=D.instanceColor)),te!==void 0){const ie=te.normalized,Re=te.itemSize,Ge=e.get(te);if(Ge===void 0)continue;const Y=Ge.buffer,Se=Ge.type,Ce=Ge.bytesPerElement,ke=Se===i.INT||Se===i.UNSIGNED_INT||te.gpuType===Gu;if(te.isInterleavedBufferAttribute){const be=te.data,Be=be.isInterleavedBuffer===!0?be.stride:be.itemSize,Dt=te.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let He=0;He<$.locationSize;He++)g($.location+He,be.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let He=0;He<$.locationSize;He++)m($.location+He);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let He=0;He<$.locationSize;He++)y($.location+He,Re/$.locationSize,Se,ie,Be*Ce,(Dt+Re/$.locationSize*He)*Ce,ke)}else{if(te.isInstancedBufferAttribute){for(let be=0;be<$.locationSize;be++)g($.location+be,te.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let be=0;be<$.locationSize;be++)m($.location+be);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let be=0;be<$.locationSize;be++)y($.location+be,Re/$.locationSize,Se,ie,Re*Ce,Re/$.locationSize*be*Ce,ke)}}else if(z!==void 0){const ie=z[oe];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv($.location,ie);break;case 3:i.vertexAttrib3fv($.location,ie);break;case 4:i.vertexAttrib4fv($.location,ie);break;default:i.vertexAttrib1fv($.location,ie)}}}}v()}function w(){C();for(const D in n){const F=n[D];for(const W in F){const P=F[W];for(const V in P){const q=P[V];for(const z in q)h(q[z].object),delete q[z];delete P[V]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;const F=n[D.id];for(const W in F){const P=F[W];for(const V in P){const q=P[V];for(const z in q)h(q[z].object),delete q[z];delete P[V]}}delete n[D.id]}function x(D){for(const F in n){const W=n[F];for(const P in W){const V=W[P];if(V[D.id]===void 0)continue;const q=V[D.id];for(const z in q)h(q[z].object),delete q[z];delete V[D.id]}}}function b(D){for(const F in n){const W=n[F],P=D.isInstancedMesh===!0?D.id:0,V=W[P];if(V!==void 0){for(const q in V){const z=V[q];for(const oe in z)h(z[oe].object),delete z[oe];delete V[q]}delete W[P],Object.keys(W).length===0&&delete n[F]}}}function C(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function l2(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function c2(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Mi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const b=x===qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Yn&&x!==ri&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:M,maxSamples:w,samples:E}}function h2(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Rs,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{const v=r?0:n,y=v*4;let M=g.clippingState||null;l.value=M,M=h(p,f,y,d);for(let w=0;w!==y;++w)M[w]=t[w];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,p!==!0||m===null){const g=d+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,M=d;y!==_;++y,M+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}class _f extends bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Q0(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new On(5,5,5),r=new wi({name:"CubemapFromEquirect",uniforms:so(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:cr});r.uniforms.tEquirect.value=t;const o=new Rt(s,r),a=t.minFilter;return t.minFilter===Hi&&(t.minFilter=_n),new gu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const ep=256,u2=3,f2=20,_m=256,vm=16,d2=3,p2=new N,m2=new j;class jl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gu(1,10,null),this._boxMesh=new Rt(new On(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=p2}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(m2));const m=new gu(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ip(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=np(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ep,G0(e))}_fromTexture(e,t){e.mapping===Kr||e.mapping===sa?this._setSize(e.image.length===0?ep:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=tp(e,!1,!1),n=Math.log2(e)-u2;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Kr||e.mapping===sa?(this._cubemapMaterial===null&&(this._cubemapMaterial=ip()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=np()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=g2(),this._integrationMaterial=_2());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/vm);for(let o=0;o<=n;o++){const a=jl.lodToRoughness(o,n);if(o>n-d2)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(_m*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=v2());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function tp(i,e,t){return new _f(i,{minFilter:Hi,generateMipmaps:e,type:qi,colorSpace:Qn,depthBuffer:t})}function Ra(i,e,t){return new wi({name:i,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:Ln,blending:cr,depthTest:!1,depthWrite:!1})}function g2(){return Ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_m}u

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
	`)}function _2(){return Ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vm}},`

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
	`)}function v2(){return Ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${f2}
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
	`)}function np(){return Ra("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ip(){return Ra("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function x2(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===Uc||d===Oc)if(e.has(f)){const p=e.get(f).texture;return a(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const _=new _f(p.height);return _.fromEquirectangularTexture(i,f),e.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,p=d===Uc||d===Oc,_=d===Kr||d===sa;if(p||_){let m=t.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new jl(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const v=f.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new jl(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===Uc?f.mapping=Kr:d===Oc&&(f.mapping=sa),f}function l(f){let d=0;const p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function c(f){const d=f.target;d.removeEventListener("dispose",c);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function M2(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&zr("WebGLRenderer: "+n+" extension not supported."),s}}}function y2(i,e,t,n){const s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);const _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(p){const _=p.attributes;for(const m in _)e.update(_[m],i.ARRAY_BUFFER)}function u(p){const _=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const v=_!==null?_.array.length:m.array.length/3-1,y=m.count>=65535?q0:$0,M=new y(Math.ceil(v/3)*6,1),w=M.array;if(_!==null){const x=_.array;g=_.version;for(let b=0,C=0;b<v;b+=3){const R=x[b+0],D=x[b+1],F=x[b+2];w[C++]=R,w[C++]=D,w[C++]=D,w[C++]=F,w[C++]=F,w[C++]=R}}else{g=m.version;for(let x=0,b=0;x<v;x+=3){const C=x+0,R=x+1,D=x+2;w[b++]=C,w[b++]=R,w[b++]=R,w[b++]=D,w[b++]=D,w[b++]=C}}M.version=g;const E=r.get(p);E&&e.remove(E),r.set(p,M)}function f(p){const _=r.get(p);if(_){const m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(const p in s){const _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function S2(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let _=0;for(let m=0;m<d;m++)_+=f[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function b2(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Xe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function T2(i,e,t){const n=new WeakMap,s=new At;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let C=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let y=0;d===!0&&(y=1),p===!0&&(y=2),_===!0&&(y=3);let M=a.attributes.position.count*y,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const E=new Float32Array(M*w*4*u),x=new H0(E,M,w,u);x.type=ri,x.needsUpdate=!0;const b=y*4;for(let R=0;R<u;R++){const D=m[R],F=g[R],W=v[R],P=M*w*4*R;for(let V=0;V<D.count;V++){const q=V*b;d===!0&&(s.fromBufferAttribute(D,V),E[P+q+0]=s.x,E[P+q+1]=s.y,E[P+q+2]=s.z,E[P+q+3]=0),p===!0&&(s.fromBufferAttribute(F,V),E[P+q+4]=s.x,E[P+q+5]=s.y,E[P+q+6]=s.z,E[P+q+7]=0),_===!0&&(s.fromBufferAttribute(W,V),E[P+q+8]=s.x,E[P+q+9]=s.y,E[P+q+10]=s.z,E[P+q+11]=W.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new ce(M,w)},n.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];const p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function w2(i,e,t,n,s){let r=new WeakMap;function o(c){const h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}const E2={[M0]:"LINEAR_TONE_MAPPING",[y0]:"REINHARD_TONE_MAPPING",[S0]:"CINEON_TONE_MAPPING",[b0]:"ACES_FILMIC_TONE_MAPPING",[w0]:"AGX_TONE_MAPPING",[E0]:"NEUTRAL_TONE_MAPPING",[T0]:"CUSTOM_TONE_MAPPING"};function A2(i,e,t,n,s,r){const o=new bi(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new Yt;h.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new lt([0,2,0,0,2,0],2));const u=new zv({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Rt(h,u),d=new Aa(-1,1,1,-1,0,1);let p=null,_=null,m=!1,g,v=null,y=[],M=!1;this.setSize=function(w,E){o.setSize(w,E),a!==null&&a.setSize(w,E),l!==null&&l.setSize(w,E);for(let x=0;x<y.length;x++){const b=y[x];b.setSize&&b.setSize(w,E)}},this.setEffects=function(w){y=w,M=y.length>0&&y[0].isRenderPass===!0;const E=o.width,x=o.height;y.length>0&&a===null&&(a=new bi(E,x,{type:qi,depthBuffer:!1,stencilBuffer:!1}),l=new bi(E,x,{type:qi,depthBuffer:!1,stencilBuffer:!1}));const b=s===!0&&y.some(C=>C.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new no(E,x),r===!0&&(c.format=Ns,c.type=Jr)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let C=0;C<y.length;C++){const R=y[C];R.setSize&&R.setSize(E,x),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,E){if(m||w.toneMapping===ps&&y.length===0)return!1;if(v=E,E!==null){const x=E.width,b=E.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return M===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=ps,!0},this.hasRenderPass=function(){return M},this.end=function(w,E){w.toneMapping=g,m=!0;let x=o,b=a;for(let C=0;C<y.length;C++){const R=y[C];R.enabled!==!1&&(R.render(w,b,x,E),R.needsSwap!==!1&&(x=b,b=b===a?l:a))}if(p!==w.outputColorSpace||_!==w.toneMapping){p=w.outputColorSpace,_=w.toneMapping,u.defines={},ft.getTransfer(p)===wt&&(u.defines.SRGB_TRANSFER="");const C=E2[_];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(v),w.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const xm=new an,Mm=new no(1,1),ym=new J0(1),Sm=new H0,bm=new I_,Tm=new Q0,sp=[],rp=[],op=new Float32Array(16),ap=new Float32Array(9),lp=new Float32Array(4);function po(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=sp[s];if(r===void 0&&(r=new Float32Array(s),sp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Tc(i,e){let t=rp[e];t===void 0&&(t=new Int32Array(e),rp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function R2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function C2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function L2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function P2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function I2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;lp.set(n),i.uniformMatrix2fv(this.addr,!1,lp),cn(t,n)}}function N2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;ap.set(n),i.uniformMatrix3fv(this.addr,!1,ap),cn(t,n)}}function D2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;op.set(n),i.uniformMatrix4fv(this.addr,!1,op),cn(t,n)}}function U2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function O2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function F2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function k2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function B2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function z2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function G2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function H2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function wc(i){return i.version===0&&(i.compareFunction=k0,i.needsUpdate=!0),i}function V2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=wc(Mm):r=xm,t.setTexture2D(e||r,s)}function W2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||bm,s)}function X2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=wc(ym):r=Tm,t.setTextureCube(e||r,s)}function $2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Sm,s)}function q2(i){switch(i){case 5126:return R2;case 35664:return C2;case 35665:return L2;case 35666:return P2;case 35674:return I2;case 35675:return N2;case 35676:return D2;case 5124:case 35670:return U2;case 35667:case 35671:return O2;case 35668:case 35672:return F2;case 35669:case 35673:return k2;case 5125:return B2;case 36294:return z2;case 36295:return G2;case 36296:return H2;case 35678:case 36198:case 36298:case 36306:case 35682:return V2;case 35679:case 36299:case 36307:return W2;case 35680:case 36300:case 36308:case 36293:return X2;case 36289:case 36303:case 36311:case 36292:return $2}}function Z2(i,e){i.uniform1fv(this.addr,e)}function Y2(i,e){const t=po(e,this.size,2);i.uniform2fv(this.addr,t)}function K2(i,e){const t=po(e,this.size,3);i.uniform3fv(this.addr,t)}function Q2(i,e){const t=po(e,this.size,4);i.uniform4fv(this.addr,t)}function J2(i,e){const t=po(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function j2(i,e){const t=po(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ey(i,e){const t=po(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ty(i,e){i.uniform1iv(this.addr,e)}function ny(i,e){i.uniform2iv(this.addr,e)}function iy(i,e){i.uniform3iv(this.addr,e)}function sy(i,e){i.uniform4iv(this.addr,e)}function ry(i,e){i.uniform1uiv(this.addr,e)}function oy(i,e){i.uniform2uiv(this.addr,e)}function ay(i,e){i.uniform3uiv(this.addr,e)}function ly(i,e){i.uniform4uiv(this.addr,e)}function cy(i,e,t){const n=this.cache,s=e.length,r=Tc(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=wc(Mm):o=xm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function hy(i,e,t){const n=this.cache,s=e.length,r=Tc(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||bm,r[o])}function uy(i,e,t){const n=this.cache,s=e.length,r=Tc(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=wc(ym):o=Tm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function fy(i,e,t){const n=this.cache,s=e.length,r=Tc(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Sm,r[o])}function dy(i){switch(i){case 5126:return Z2;case 35664:return Y2;case 35665:return K2;case 35666:return Q2;case 35674:return J2;case 35675:return j2;case 35676:return ey;case 5124:case 35670:return ty;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return sy;case 5125:return ry;case 36294:return oy;case 36295:return ay;case 36296:return ly;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return uy;case 36289:case 36303:case 36311:case 36292:return fy}}class py{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=q2(t.type)}}class my{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dy(t.type)}}class gy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const dh=/(\w+)(\])?(\[|\.)?/g;function cp(i,e){i.seq.push(e),i.map[e.id]=e}function _y(i,e,t){const n=i.name,s=n.length;for(dh.lastIndex=0;;){const r=dh.exec(n),o=dh.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){cp(t,c===void 0?new py(a,i,e):new my(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new gy(a),cp(t,u)),t=u}}}class Rl{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);_y(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function hp(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const vy=37297;let xy=0;function My(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const up=new qe;function yy(i){ft._getMatrix(up,ft.workingColorSpace,i);const e=`mat3( ${up.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case ql:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function fp(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+My(i.getShaderSource(e),a)}else return r}function Sy(i,e){const t=yy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const by={[M0]:"Linear",[y0]:"Reinhard",[S0]:"Cineon",[b0]:"ACESFilmic",[w0]:"AgX",[E0]:"Neutral",[T0]:"Custom"};function Ty(i,e){const t=by[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const cl=new N;function wy(){ft.getLuminanceCoefficients(cl);const i=cl.x.toFixed(4),e=cl.y.toFixed(4),t=cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ey(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)}function Ay(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ry(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Bo(i){return i!==""}function dp(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Cy=/^[ \t]*#include +<([\w\d./]+)>/gm;function _u(i){return i.replace(Cy,Ly)}function Ly(i,e){const t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _u(t)}const Py=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mp(i){return i.replace(Py,Iy)}function Iy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Ny={[Sl]:"SHADOWMAP_TYPE_PCF",[Uo]:"SHADOWMAP_TYPE_VSM"};function Dy(i){return Ny[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Uy={[sa]:"ENVMAP_MODE_REFRACTION"};function Oy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Uy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Fy={[zu]:"ENVMAP_BLENDING_MULTIPLY",[Xg]:"ENVMAP_BLENDING_MIX",[$g]:"ENVMAP_BLENDING_ADD"};function ky(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Fy[i.combine]||"ENVMAP_BLENDING_NONE"}function By(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Dy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Oy(t),u=ky(t),f=Ey(t),d=Ay(r),p=s.createProgram();let _,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Bo).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Bo).join(`
`),m.length>0&&(m+=`
`)):(_=[gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),m=[gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ps?"#define TONE_MAPPING":"",t.toneMapping!==ps?je.tonemapping_pars_fragment:"",t.toneMapping!==ps?Ty("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Sy("linearToOutputTexel",t.outputColorSpace),wy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bo).join(`
`)),o=_u(o),o=dp(o,t),o=pp(o,t),a=_u(a),a=dp(a,t),a=pp(a,t),o=mp(o),a=mp(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===rd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=g+_+o,y=g+m+a,M=hp(s,s.VERTEX_SHADER,v),w=hp(s,s.FRAGMENT_SHADER,y);s.attachShader(p,M),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(R){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(M)||"",W=s.getShaderInfoLog(w)||"",P=D.trim(),V=F.trim(),q=W.trim();let z=!0,oe=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,w);else{const $=fp(s,M,"vertex"),te=fp(s,w,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+$+`
`+te)}else P!==""?Ue("WebGLProgram: Program Info Log:",P):(V===""||q==="")&&(oe=!1);oe&&(R.diagnostics={runnable:z,programLog:P,vertexShader:{log:V,prefix:_},fragmentShader:{log:q,prefix:m}})}s.deleteShader(M),s.deleteShader(w),x=new Rl(s,p),b=Ry(s,p)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,vy)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xy++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}let zy=0;class Gy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Hy(e),t.set(e,n)),n}}class Hy{constructor(e){this.id=zy++,this.code=e,this.usedTimes=0}}function Vy(i){return i===ur||i===Vl||i===Wl}function Wy(i,e,t,n,s,r){const o=new V0,a=new Gy,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,C,R,D,F){const W=R.fog,P=D.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=e.get(x.envMap||V,q),oe=f[x.type];let $=n.precision;x.precision!==null&&($=n.getMaxPrecision(x.precision),$!==x.precision&&Ue("WebGLProgram.getParameters:",x.precision,"not supported, using",$,"instead."));const te=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ie=te!==void 0?te.length:0;let Re=0;P.morphAttributes.position!==void 0&&(Re=1),P.morphAttributes.normal!==void 0&&(Re=2),P.morphAttributes.color!==void 0&&(Re=3);let Ge,Y,Se,Ce;if(oe){const Te=Oi[oe];Ge=Te.vertexShader,Y=Te.fragmentShader}else{Ge=x.vertexShader,Y=x.fragmentShader;const Te=a.getVertexShaderStage(x),Tt=a.getFragmentShaderStage(x);a.update(x,Te,Tt),Se=Te.id,Ce=Tt.id}const ke=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Be=D.isInstancedMesh===!0,Dt=D.isBatchedMesh===!0,He=!!x.map,tt=!!x.matcap,ct=!!z,ne=ct&&z.isPMREMTexture===!0,pe=!!x.aoMap,ue=!!x.lightMap,Ae=!!x.bumpMap&&x.wireframe===!1,ye=!!x.normalMap,Ye=!!x.displacementMap,De=!!x.emissiveMap,ht=!!x.metalnessMap,dt=!!x.roughnessMap,xt=x.anisotropy>0,O=x.clearcoat>0,Qt=x.diffuseRoughness>0,rt=x.dispersion>0,Ct=x.retroreflectivity>0,ve=x.iridescence>0,$t=x.sheen>0,ze=x.transmission>0,We=xt&&!!x.anisotropyMap,A=O&&!!x.clearcoatMap,S=O&&!!x.clearcoatNormalMap,G=O&&!!x.clearcoatRoughnessMap,ae=Qt&&!!x.diffuseRoughnessMap,ee=ve&&!!x.iridescenceMap,fe=ve&&!!x.iridescenceThicknessMap,xe=$t&&!!x.sheenColorMap,K=$t&&!!x.sheenRoughnessMap,Q=!!x.specularMap,me=!!x.specularColorMap,L=!!x.specularIntensityMap,J=ze&&!!x.transmissionMap,Z=ze&&!!x.thicknessMap,ge=!!x.gradientMap,he=!!x.alphaMap,de=x.alphaTest>0,Oe=!!x.alphaHash,Je=!!x.extensions;let le=ps;x.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(le=i.toneMapping);const Fe=ne?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ke={shaderID:oe,shaderType:x.type,shaderName:x.name,vertexShader:Ge,fragmentShader:Y,defines:x.defines,customVertexShaderID:Se,customFragmentShaderID:Ce,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:$,batching:Dt,batchingColor:Dt&&D._colorsTexture!==null,instancing:Be,instancingColor:Be&&D.instanceColor!==null,instancingMorph:Be&&D.morphTexture!==null,outputColorSpace:ke===null?i.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:He,matcap:tt,envMap:ct,envMapMode:ct&&z.mapping,envMapPMREM:ne,envMapMaxLod:ne?Fe.length-1:null,envMapSize:ne?Fe[0].width:null,aoMap:pe,lightMap:ue,bumpMap:Ae,normalMap:ye,displacementMap:Ye,emissiveMap:De,normalMapObjectSpace:ye&&x.normalMapType===e_,normalMapTangentSpace:ye&&x.normalMapType===$l,packedNormalMap:ye&&x.normalMapType===$l&&Vy(x.normalMap.format),metalnessMap:ht,roughnessMap:dt,anisotropy:xt,anisotropyMap:We,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:G,diffuseRoughness:Qt,diffuseRoughnessMap:ae,dispersion:rt,retroreflection:Ct,iridescence:ve,iridescenceMap:ee,iridescenceThicknessMap:fe,sheen:$t,sheenColorMap:xe,sheenRoughnessMap:K,specularMap:Q,specularColorMap:me,specularIntensityMap:L,transmission:ze,transmissionMap:J,thicknessMap:Z,gradientMap:ge,opaque:x.transparent===!1&&x.blending===Ho&&x.alphaToCoverage===!1,alphaMap:he,alphaTest:de,alphaHash:Oe,combine:x.combine,mapUv:He&&d(x.map.channel),aoMapUv:pe&&d(x.aoMap.channel),lightMapUv:ue&&d(x.lightMap.channel),bumpMapUv:Ae&&d(x.bumpMap.channel),normalMapUv:ye&&d(x.normalMap.channel),displacementMapUv:Ye&&d(x.displacementMap.channel),emissiveMapUv:De&&d(x.emissiveMap.channel),metalnessMapUv:ht&&d(x.metalnessMap.channel),roughnessMapUv:dt&&d(x.roughnessMap.channel),anisotropyMapUv:We&&d(x.anisotropyMap.channel),clearcoatMapUv:A&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(x.sheenRoughnessMap.channel),specularMapUv:Q&&d(x.specularMap.channel),specularColorMapUv:me&&d(x.specularColorMap.channel),specularIntensityMapUv:L&&d(x.specularIntensityMap.channel),transmissionMapUv:J&&d(x.transmissionMap.channel),thicknessMapUv:Z&&d(x.thicknessMap.channel),alphaMapUv:he&&d(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ye||xt),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(He||he),fog:!!W,useFog:x.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&ye===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:be,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Re,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:F.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:He&&x.map.isVideoTexture===!0&&ft.getTransfer(x.map.colorSpace)===wt,decodeVideoTextureEmissive:De&&x.emissiveMap.isVideoTexture===!0&&ft.getTransfer(x.emissiveMap.colorSpace)===wt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_i,flipSided:x.side===Ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&x.extensions.multiDraw===!0||Dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function _(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const C in x.defines)b.push(C),b.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(b,x),g(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){const b=f[x.type];let C;if(b){const R=Oi[b];C=Fv.clone(R.uniforms)}else C=x.uniforms;return C}function y(x,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new By(i,b,x,s),c.push(C),h.set(b,C)),C}function M(x){if(--x.usedTimes===0){const b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:y,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:E}}function Xy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function $y(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function _p(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vp(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,_,m,g){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},i[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=o(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=m,v.group=g),e++,v}function l(f,d,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);const y=a(f,d,p,_,m,g);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):t.push(y)}function c(f,d,p,_,m,g){const v=a(f,d,p,_,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,d){t.length>1&&t.sort(f||$y),n.length>1&&n.sort(d||_p),s.length>1&&s.sort(d||_p)}function u(){for(let f=e,d=i.length;f<d;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function qy(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new vp,i.set(n,[o])):s>=r.length?(o=new vp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Zy(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new j};break;case"SpotLight":t={position:new N,direction:new N,color:new j,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new j,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new j,groundColor:new j};break;case"RectAreaLight":t={color:new j,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function Yy(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Ky=0;function Qy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Jy(i){const e=new Zy,t=Yy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);const s=new N,r=new Ve,o=new Ve;function a(c){let h=0,u=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let d=0,p=0,_=0,m=0,g=0,v=0,y=0,M=0,w=0,E=0,x=0,b=0,C=0,R=0;c.sort(Qy);for(let F=0,W=c.length;F<W;F++){const P=c[F],V=P.color,q=P.intensity,z=P.distance;let oe=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ur?oe=P.shadow.map.texture:oe=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=V.r*q,u+=V.g*q,f+=V.b*q;else if(P.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(P.sh.coefficients[$],q);R++}else if(P.isSunLight){const $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const te=P.shadow,ie=t.get(P);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),n.sunShadow[p]=ie,n.sunShadowMap[p]=oe;const Re=te.getViewportCount();for(let Ge=0;Ge<Re;Ge++)n.sunShadowMatrix[_+Ge]=te.getMatrix(Ge),n.sunShadowCascade[_+Ge]=te._cascadeData[Ge];_+=Re,p++}n.sun[d]=$,d++}else if(P.isDirectionalLight){const $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const te=P.shadow,ie=t.get(P);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,n.directionalShadow[m]=ie,n.directionalShadowMap[m]=oe,n.directionalShadowMatrix[m]=P.shadow.matrix,w++}n.directional[m]=$,m++}else if(P.isSpotLight){const $=e.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(V).multiplyScalar(q),$.distance=z,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,n.spot[v]=$;const te=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,te.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[v]=te.matrix,P.castShadow){const ie=t.get(P);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,n.spotShadow[v]=ie,n.spotShadowMap[v]=oe,x++}v++}else if(P.isRectAreaLight){const $=e.get(P);$.color.copy(V).multiplyScalar(q),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),n.rectArea[y]=$,y++}else if(P.isPointLight){const $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){const te=P.shadow,ie=t.get(P);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,ie.shadowCameraNear=te.camera.near,ie.shadowCameraFar=te.camera.far,n.pointShadow[g]=ie,n.pointShadowMap[g]=oe,n.pointShadowMatrix[g]=P.shadow.matrix,E++}n.point[g]=$,g++}else if(P.isHemisphereLight){const $=e.get(P);$.skyColor.copy(P.color).multiplyScalar(q),$.groundColor.copy(P.groundColor).multiplyScalar(q),n.hemi[M]=$,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const D=n.hash;(D.sunLength!==d||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==y||D.hemiLength!==M||D.numSunShadows!==p||D.numDirectionalShadows!==w||D.numPointShadows!==E||D.numSpotShadows!==x||D.numSpotMaps!==b||D.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=y,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,D.sunLength=d,D.directionalLength=m,D.pointLength=g,D.spotLength=v,D.rectAreaLength=y,D.hemiLength=M,D.numSunShadows=p,D.numDirectionalShadows=w,D.numPointShadows=E,D.numSpotShadows=x,D.numSpotMaps=b,D.numLightProbes=R,n.version=Ky++)}function l(c,h){let u=0,f=0,d=0,p=0,_=0,m=0;const g=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){const M=c[v];if(M.isSunLight){const w=n.sun[u];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),u++}else if(M.isDirectionalLight){const w=n.directional[f];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),f++}else if(M.isSpotLight){const w=n.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(M.isRectAreaLight){const w=n.rectArea[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){const w=n.point[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){const w=n.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function xp(i){const e=new Jy(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function jy(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new xp(i),e.set(s,[a])):r>=o.length?(a=new xp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const eS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tS=`uniform sampler2D shadow_pass;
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
}`,nS=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],iS=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Mp=new Ve,Co=new N,ph=new N;function sS(i,e,t){let n=new ua;const s=new ce,r=new ce,o=new At,a=new Gv,l=new Hv,c={},h=t.maxTextureSize,u={[ks]:Ln,[Ln]:ks,[_i]:_i},f=new wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:eS,fragmentShader:tS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Yt;p.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Rt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sl;let g=this.type;this.render=function(E,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Eg&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sl);const C=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),F=i.state;F.setBlending(cr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const W=g!==this.type;W&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(V=>V.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,V=E.length;P<V;P++){const q=E[P],z=q.shadow;if(z===void 0){Ue("WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const oe=z.getFrameExtents();s.multiply(oe),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,z.mapSize.y=r.y));const $=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=$,z.map===null||W===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Uo){if(q.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new bi(s.x,s.y,{format:ur,type:qi,minFilter:_n,magFilter:_n,generateMipmaps:!1}),z.map.texture.name=q.name+".shadowMap",z.map.depthTexture=new no(s.x,s.y,ri),z.map.depthTexture.name=q.name+".shadowMapDepth",z.map.depthTexture.format=Bs,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=rn,z.map.depthTexture.magFilter=rn}else q.isPointLight?(z.map=new _f(s.x),z.map.depthTexture=new J0(s.x,$i)):(z.map=new bi(s.x,s.y),z.map.depthTexture=new no(s.x,s.y,$i)),z.map.depthTexture.name=q.name+".shadowMap",z.map.depthTexture.format=Bs,this.type===Sl?(z.map.depthTexture.compareFunction=$?F0:O0,z.map.depthTexture.minFilter=_n,z.map.depthTexture.magFilter=_n):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=rn,z.map.depthTexture.magFilter=rn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const te=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();q.isPointLight!==!0&&z.updateMatrices(q,b);const ie=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let Re=0;Re<te;Re++){const Ge=z.getCamera(Re);if(q.isPointLight){const Y=z.camera,Se=z.matrix,Ce=q.distance||Y.far;Ce!==Y.far&&(Y.far=Ce,Y.updateProjectionMatrix()),Co.setFromMatrixPosition(q.matrixWorld),Y.position.copy(Co),ph.copy(Y.position),ph.add(nS[Re]),Y.up.copy(iS[Re]),Y.lookAt(ph),Y.updateMatrixWorld(),Se.makeTranslation(-Co.x,-Co.y,-Co.z),Mp.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Mp,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,Re),i.clear();else{Re===0&&(i.setRenderTarget(z.map),i.clear());const Y=z.getViewport(Re);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),F.viewport(o)}n=z.getFrustum(Re),M(x,b,Ge,q,ie,this.type)}z.isPointLightShadow!==!0&&this.type===Uo&&v(z,b),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,R,D)};function v(E,x){const b=e.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new bi(s.x,s.y,{format:ur,type:qi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,b,f,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,b,d,_,null)}function y(E,x,b,C){let R=null;const D=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)R=D;else if(R=b.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const F=R.uuid,W=x.uuid;let P=c[F];P===void 0&&(P={},c[F]=P);let V=P[W];V===void 0&&(V=R.clone(),P[W]=V,x.addEventListener("dispose",w)),R=V}if(R.visible=x.visible,R.wireframe=x.wireframe,C===Uo?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const F=i.properties.get(R);F.light=b}return R}function M(E,x,b,C,R,D){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Uo)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);const P=e.update(E),V=E.material;if(Array.isArray(V)){const q=P.groups;for(let z=0,oe=q.length;z<oe;z++){const $=q[z],te=V[$.materialIndex];if(te&&te.visible){const ie=y(E,te,C,D);E.onBeforeShadow(i,E,x,b,P,ie,$),i.renderBufferDirect(b,null,P,ie,E,$),E.onAfterShadow(i,E,x,b,P,ie,$)}}}else if(V.visible){const q=y(E,V,C,D);E.onBeforeShadow(i,E,x,b,P,q,null),i.renderBufferDirect(b,null,P,q,E,null),E.onAfterShadow(i,E,x,b,P,q,null)}}const W=E.children;for(let P=0,V=W.length;P<V;P++)M(W[P],x,b,C,R,D)}function w(E){E.target.removeEventListener("dispose",w);for(const b in c){const C=c[b],R=E.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function rS(i,e){function t(){let L=!1;const J=new At;let Z=null;const ge=new At(0,0,0,0);return{setMask:function(he){Z!==he&&!L&&(i.colorMask(he,he,he,he),Z=he)},setLocked:function(he){L=he},setClear:function(he,de,Oe,Je,le){le===!0&&(he*=Je,de*=Je,Oe*=Je),J.set(he,de,Oe,Je),ge.equals(J)===!1&&(i.clearColor(he,de,Oe,Je),ge.copy(J))},reset:function(){L=!1,Z=null,ge.set(-1,0,0,0)}}}function n(){let L=!1,J=!1,Z=null,ge=null,he=null;return{setReversed:function(de){if(J!==de){const Oe=e.get("EXT_clip_control");de?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),J=de;const Je=he;he=null,this.setClear(Je)}},getReversed:function(){return J},setTest:function(de){de?be(i.DEPTH_TEST):Be(i.DEPTH_TEST)},setMask:function(de){Z!==de&&!L&&(i.depthMask(de),Z=de)},setFunc:function(de){if(J&&(de=u_[de]),ge!==de){switch(de){case Rh:i.depthFunc(i.NEVER);break;case Ch:i.depthFunc(i.ALWAYS);break;case Lh:i.depthFunc(i.LESS);break;case ia:i.depthFunc(i.LEQUAL);break;case Ph:i.depthFunc(i.EQUAL);break;case Ih:i.depthFunc(i.GEQUAL);break;case Nh:i.depthFunc(i.GREATER);break;case Dh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=de}},setLocked:function(de){L=de},setClear:function(de){he!==de&&(he=de,J&&(de=1-de),i.clearDepth(de))},reset:function(){L=!1,Z=null,ge=null,he=null,J=!1}}}function s(){let L=!1,J=null,Z=null,ge=null,he=null,de=null,Oe=null,Je=null,le=null;return{setTest:function(Fe){L||(Fe?be(i.STENCIL_TEST):Be(i.STENCIL_TEST))},setMask:function(Fe){J!==Fe&&!L&&(i.stencilMask(Fe),J=Fe)},setFunc:function(Fe,Ke,Te){(Z!==Fe||ge!==Ke||he!==Te)&&(i.stencilFunc(Fe,Ke,Te),Z=Fe,ge=Ke,he=Te)},setOp:function(Fe,Ke,Te){(de!==Fe||Oe!==Ke||Je!==Te)&&(i.stencilOp(Fe,Ke,Te),de=Fe,Oe=Ke,Je=Te)},setLocked:function(Fe){L=Fe},setClear:function(Fe){le!==Fe&&(i.clearStencil(Fe),le=Fe)},reset:function(){L=!1,J=null,Z=null,ge=null,he=null,de=null,Oe=null,Je=null,le=null}}}const r=new t,o=new n,a=new s;let l={};const c=new WeakMap;let h={},u={},f={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,y=null,M=null,w=null,E=null,x=null,b=new j(0,0,0),C=0,R=!1,D=null,F=null,W=null,P=null,V=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,oe=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec($)[1]),z=oe>=1):$.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),z=oe>=2);let te=null,ie={};const Re=i.getParameter(i.SCISSOR_BOX),Ge=i.getParameter(i.VIEWPORT),Y=new At().fromArray(Re),Se=new At().fromArray(Ge);function Ce(L,J,Z,ge){const he=new Uint8Array(4),de=i.createTexture();i.bindTexture(L,de),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<Z;Oe++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(J+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return de}const ke={};ke[i.TEXTURE_2D]=Ce(i.TEXTURE_2D,i.TEXTURE_2D,1),ke[i.TEXTURE_CUBE_MAP]=Ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[i.TEXTURE_2D_ARRAY]=Ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ke[i.TEXTURE_3D]=Ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),be(i.DEPTH_TEST),o.setFunc(ia),Ae(!1),ye(ed),be(i.CULL_FACE),pe(cr);function be(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Be(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Dt(L,J){return f[L]!==J?(i.bindFramebuffer(L,J),f[L]=J,L===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=J),L===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=J),!0):!1}function He(L,J){let Z=p,ge=!1;if(L){Z=d.get(J),Z===void 0&&(Z=[],d.set(J,Z));const he=L.textures;if(Z.length!==he.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Oe=he.length;de<Oe;de++)Z[de]=i.COLOR_ATTACHMENT0+de;Z.length=he.length,ge=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ge=!0);ge&&i.drawBuffers(Z)}function tt(L){return _!==L?(i.useProgram(L),_=L,!0):!1}const ct={[Ur]:i.FUNC_ADD,[Rg]:i.FUNC_SUBTRACT,[Cg]:i.FUNC_REVERSE_SUBTRACT};ct[Lg]=i.MIN,ct[Pg]=i.MAX;const ne={[Ig]:i.ZERO,[Ng]:i.ONE,[Dg]:i.SRC_COLOR,[v0]:i.SRC_ALPHA,[zg]:i.SRC_ALPHA_SATURATE,[kg]:i.DST_COLOR,[Og]:i.DST_ALPHA,[Ug]:i.ONE_MINUS_SRC_COLOR,[x0]:i.ONE_MINUS_SRC_ALPHA,[Bg]:i.ONE_MINUS_DST_COLOR,[Fg]:i.ONE_MINUS_DST_ALPHA,[Gg]:i.CONSTANT_COLOR,[Hg]:i.ONE_MINUS_CONSTANT_COLOR,[Vg]:i.CONSTANT_ALPHA,[Wg]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(L,J,Z,ge,he,de,Oe,Je,le,Fe){if(L===cr){m===!0&&(Be(i.BLEND),m=!1);return}if(m===!1&&(be(i.BLEND),m=!0),L!==Ag){if(L!==g||Fe!==R){if((v!==Ur||w!==Ur)&&(i.blendEquation(i.FUNC_ADD),v=Ur,w=Ur),Fe)switch(L){case Ho:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case na:i.blendFunc(i.ONE,i.ONE);break;case td:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",L);break}else switch(L){case Ho:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case na:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case td:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nd:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",L);break}y=null,M=null,E=null,x=null,b.set(0,0,0),C=0,g=L,R=Fe}return}he=he||J,de=de||Z,Oe=Oe||ge,(J!==v||he!==w)&&(i.blendEquationSeparate(ct[J],ct[he]),v=J,w=he),(Z!==y||ge!==M||de!==E||Oe!==x)&&(i.blendFuncSeparate(ne[Z],ne[ge],ne[de],ne[Oe]),y=Z,M=ge,E=de,x=Oe),(Je.equals(b)===!1||le!==C)&&(i.blendColor(Je.r,Je.g,Je.b,le),b.copy(Je),C=le),g=L,R=!1}function ue(L,J){L.side===_i?Be(i.CULL_FACE):be(i.CULL_FACE);let Z=L.side===Ln;J&&(Z=!Z),Ae(Z),L.blending===Ho&&L.transparent===!1?pe(cr):pe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);const ge=L.stencilWrite;a.setTest(ge),ge&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),De(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?be(i.SAMPLE_ALPHA_TO_COVERAGE):Be(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(L){D!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),D=L)}function ye(L){L!==Tg?(be(i.CULL_FACE),L!==F&&(L===ed?i.cullFace(i.BACK):L===wg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Be(i.CULL_FACE),F=L}function Ye(L){L!==W&&(z&&i.lineWidth(L),W=L)}function De(L,J,Z){L?(be(i.POLYGON_OFFSET_FILL),(P!==J||V!==Z)&&(P=J,V=Z,o.getReversed()&&(J=-J,Z=-Z),i.polygonOffset(J,Z))):Be(i.POLYGON_OFFSET_FILL)}function ht(L){L?be(i.SCISSOR_TEST):Be(i.SCISSOR_TEST)}function dt(L){L===void 0&&(L=i.TEXTURE0+q-1),te!==L&&(i.activeTexture(L),te=L)}function xt(L,J,Z){Z===void 0&&(te===null?Z=i.TEXTURE0+q-1:Z=te);let ge=ie[Z];ge===void 0&&(ge={type:void 0,texture:void 0},ie[Z]=ge),(ge.type!==L||ge.texture!==J)&&(te!==Z&&(i.activeTexture(Z),te=Z),i.bindTexture(L,J||ke[L]),ge.type=L,ge.texture=J)}function O(){const L=ie[te];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Qt(){try{i.compressedTexImage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function rt(){try{i.compressedTexImage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function Ct(){try{i.texSubImage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function ve(){try{i.texSubImage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function $t(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function We(){try{i.texStorage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function A(){try{i.texStorage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function S(){try{i.texImage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function G(){try{i.texImage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function ae(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function ee(L,J){u[L]!==J&&(i.pixelStorei(L,J),u[L]=J)}function fe(L){Y.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Y.copy(L))}function xe(L){Se.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Se.copy(L))}function K(L,J){let Z=c.get(J);Z===void 0&&(Z=new WeakMap,c.set(J,Z));let ge=Z.get(L);ge===void 0&&(ge=i.getUniformBlockIndex(J,L.name),i.uniformBlockBinding(J,ge,ge),Z.set(L,ge))}function Q(L,J,Z){const he=c.get(J).get(L);l[he]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,he,Z),l[he]=Z)}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},te=null,ie={},f={},l={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,y=null,M=null,w=null,E=null,x=null,b=new j(0,0,0),C=0,R=!1,D=null,F=null,W=null,P=null,V=null,Y.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:be,disable:Be,bindFramebuffer:Dt,drawBuffers:He,useProgram:tt,setBlending:pe,setMaterial:ue,setFlipSided:Ae,setCullFace:ye,setLineWidth:Ye,setPolygonOffset:De,setScissorTest:ht,activeTexture:dt,bindTexture:xt,unbindTexture:O,compressedTexImage2D:Qt,compressedTexImage3D:rt,texImage2D:S,texImage3D:G,pixelStorei:ee,getParameter:ae,updateUBOMapping:K,uniformBlockBinding:Q,texStorage2D:We,texStorage3D:A,texSubImage2D:Ct,texSubImage3D:ve,compressedTexSubImage2D:$t,compressedTexSubImage3D:ze,scissor:fe,viewport:xe,reset:me}}function oS(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,u=new Set;let f;const d=new WeakMap,p=new Set,_=new FinalizationRegistry(A=>p.delete(A));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,S){return m?new OffscreenCanvas(A,S):ha("canvas")}function v(A,S,G){let ae=1;const ee=We(A);if((ee.width>G||ee.height>G)&&(ae=G/Math.max(ee.width,ee.height)),ae<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const fe=Math.floor(ae*ee.width),xe=Math.floor(ae*ee.height);f===void 0&&(f=g(fe,xe));const K=S?g(fe,xe):f;return K.width=fe,K.height=xe,K.getContext("2d").drawImage(A,0,0,fe,xe),Ue("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+fe+"x"+xe+")."),K}else return"data"in A&&Ue("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),A;return A}function y(A){return A.generateMipmaps}function M(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(A,S,G,ae,ee,fe=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let xe;ae&&(xe=e.get("EXT_texture_norm16"),xe||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=S;if(S===i.RED&&(G===i.FLOAT&&(K=i.R32F),G===i.HALF_FLOAT&&(K=i.R16F),G===i.UNSIGNED_BYTE&&(K=i.R8),G===i.UNSIGNED_SHORT&&xe&&(K=xe.R16_EXT),G===i.SHORT&&xe&&(K=xe.R16_SNORM_EXT)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.R8UI),G===i.UNSIGNED_SHORT&&(K=i.R16UI),G===i.UNSIGNED_INT&&(K=i.R32UI),G===i.BYTE&&(K=i.R8I),G===i.SHORT&&(K=i.R16I),G===i.INT&&(K=i.R32I)),S===i.RG&&(G===i.FLOAT&&(K=i.RG32F),G===i.HALF_FLOAT&&(K=i.RG16F),G===i.UNSIGNED_BYTE&&(K=i.RG8),G===i.UNSIGNED_SHORT&&xe&&(K=xe.RG16_EXT),G===i.SHORT&&xe&&(K=xe.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RG8UI),G===i.UNSIGNED_SHORT&&(K=i.RG16UI),G===i.UNSIGNED_INT&&(K=i.RG32UI),G===i.BYTE&&(K=i.RG8I),G===i.SHORT&&(K=i.RG16I),G===i.INT&&(K=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGB8UI),G===i.UNSIGNED_SHORT&&(K=i.RGB16UI),G===i.UNSIGNED_INT&&(K=i.RGB32UI),G===i.BYTE&&(K=i.RGB8I),G===i.SHORT&&(K=i.RGB16I),G===i.INT&&(K=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),G===i.UNSIGNED_INT&&(K=i.RGBA32UI),G===i.BYTE&&(K=i.RGBA8I),G===i.SHORT&&(K=i.RGBA16I),G===i.INT&&(K=i.RGBA32I)),S===i.RGB&&(G===i.UNSIGNED_SHORT&&xe&&(K=xe.RGB16_EXT),G===i.SHORT&&xe&&(K=xe.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),S===i.RGBA){const Q=fe?ql:ft.getTransfer(ee);G===i.FLOAT&&(K=i.RGBA32F),G===i.HALF_FLOAT&&(K=i.RGBA16F),G===i.UNSIGNED_BYTE&&(K=Q===wt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&xe&&(K=xe.RGBA16_EXT),G===i.SHORT&&xe&&(K=xe.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(A,S){let G;return A?S===null||S===$i||S===Jr?G=i.DEPTH24_STENCIL8:S===ri?G=i.DEPTH32F_STENCIL8:S===ra&&(G=i.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===$i||S===Jr?G=i.DEPTH_COMPONENT24:S===ri?G=i.DEPTH_COMPONENT32F:S===ra&&(G=i.DEPTH_COMPONENT16),G}function b(A,S){return y(A)===!0||A.isFramebufferTexture&&A.minFilter!==rn&&A.minFilter!==_n?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function C(A){const S=new WeakRef(A);n.get(A).__ref=S,p.add(S),_.register(A,S,S)}function R(A){const S=n.get(A).__ref;S!==void 0&&(p.delete(S),_.unregister(S))}function D(A){W(A.target)}function F(A){P(A.target)}function W(A){A.removeEventListener("dispose",D),R(A),q(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function P(A){A.removeEventListener("dispose",F),R(A),oe(A)}function V(){for(const A of p){const S=A.deref();S!==void 0&&(S.isRenderTarget===!0?P(S):W(S))}p.clear(),u.clear()}function q(A){const S=n.get(A);if(S.__webglInit===void 0)return;const G=A.source,ae=d.get(G);if(ae){const ee=ae[S.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&z(A),Object.keys(ae).length===0&&d.delete(G)}n.remove(A)}function z(A){const S=n.get(A);i.deleteTexture(S.__webglTexture);const G=A.source,ae=d.get(G);delete ae[S.__cacheKey],o.memory.textures--}function oe(A){const S=n.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();const G=A.depthTexture;if(G&&G.renderTarget===A&&W(G),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let fe=0;fe<S.__webglFramebuffer[ee].length;fe++)i.deleteFramebuffer(S.__webglFramebuffer[ee][fe]);else i.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)i.deleteFramebuffer(S.__webglFramebuffer[ee]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const ae=A.textures;for(let ee=0,fe=ae.length;ee<fe;ee++){const xe=n.get(ae[ee]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),o.memory.textures--),n.remove(ae[ee])}n.remove(A)}let $=0;function te(){$=0}function ie(){return $}function Re(A){$=A}function Ge(){const A=$;return A>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,A}function Y(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function Se(A,S){const G=n.get(A);if(A.isVideoTexture&&$t(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){const ae=A.image;if(ae===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(G,A,S);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function Ce(A,S){const G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){ue(G,A,S);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function ke(A,S){const G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){ue(G,A,S);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function be(A,S){const G=n.get(A);if(A.version>0&&G.__version!==A.version){Ae(G,A,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}const Be={[Qr]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[Hl]:i.MIRRORED_REPEAT},Dt={[rn]:i.NEAREST,[R0]:i.NEAREST_MIPMAP_NEAREST,[Oo]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[bl]:i.LINEAR_MIPMAP_NEAREST,[Hi]:i.LINEAR_MIPMAP_LINEAR},He={[n_]:i.NEVER,[k0]:i.ALWAYS,[i_]:i.LESS,[O0]:i.LEQUAL,[s_]:i.EQUAL,[F0]:i.GEQUAL,[r_]:i.GREATER,[o_]:i.NOTEQUAL};function tt(A,S){if(S.type===ri&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===_n||S.magFilter===bl||S.magFilter===Oo||S.magFilter===Hi||S.minFilter===_n||S.minFilter===bl||S.minFilter===Oo||S.minFilter===Hi)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Be[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Be[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Be[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Dt[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Dt[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,He[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===rn||S.minFilter!==Oo&&S.minFilter!==Hi||S.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ct(A,S){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",D),C(S));const ae=S.source;let ee=d.get(ae);ee===void 0&&(ee={},d.set(ae,ee));const fe=Y(S);if(fe!==A.__cacheKey){ee[fe]===void 0&&(ee[fe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ee[fe].usedTimes++;const xe=ee[A.__cacheKey];xe!==void 0&&(ee[A.__cacheKey].usedTimes--,xe.usedTimes===0&&z(S)),A.__cacheKey=fe,A.__webglTexture=ee[fe].texture}return G}function ne(A,S,G){return Math.floor(Math.floor(A/G)/S)}function pe(A,S,G,ae){const fe=A.updateRanges;if(fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,G,ae,S.data);else{fe.sort((L,J)=>L.start-J.start);let xe=0;for(let L=1;L<fe.length;L++){const J=fe[xe],Z=fe[L],ge=J.start+J.count,he=ne(Z.start,S.width,4),de=ne(J.start,S.width,4);Z.start<=ge+1&&he===de&&ne(Z.start+Z.count-1,S.width,4)===he?J.count=Math.max(J.count,Z.start+Z.count-J.start):(++xe,fe[xe]=Z)}fe.length=xe+1;const K=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let L=0,J=fe.length;L<J;L++){const Z=fe[L],ge=Math.floor(Z.start/4),he=Math.ceil(Z.count/4),de=ge%S.width,Oe=Math.floor(ge/S.width),Je=he,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(i.TEXTURE_2D,0,de,Oe,Je,le,G,ae,S.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function ue(A,S,G){let ae=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ae=i.TEXTURE_3D);const ee=ct(A,S),fe=S.source;t.bindTexture(ae,A.__webglTexture,i.TEXTURE0+G);const xe=n.get(fe);if(fe.version!==xe.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const le=ft.getPrimaries(ft.workingColorSpace),Fe=S.colorSpace===Ps?null:ft.getPrimaries(S.colorSpace),Ke=S.colorSpace===Ps||le===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let Q=v(S.image,!1,s.maxTextureSize);Q=ze(S,Q);const me=r.convert(S.format,S.colorSpace),L=r.convert(S.type);let J=E(S.internalFormat,me,L,S.normalized,S.colorSpace,S.isVideoTexture);tt(ae,S);let Z;const ge=S.mipmaps,he=S.isVideoTexture!==!0,de=xe.__version===void 0||ee===!0,Oe=fe.dataReady,Je=b(S,Q);if(S.isDepthTexture)J=x(S.format===Ns,S.type),de&&(he?t.texStorage2D(i.TEXTURE_2D,1,J,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,J,Q.width,Q.height,0,me,L,null));else if(S.isDataTexture)if(ge.length>0){he&&de&&t.texStorage2D(i.TEXTURE_2D,Je,J,ge[0].width,ge[0].height);for(let le=0,Fe=ge.length;le<Fe;le++)Z=ge[le],he?Oe&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Z.width,Z.height,me,L,Z.data):t.texImage2D(i.TEXTURE_2D,le,J,Z.width,Z.height,0,me,L,Z.data);S.generateMipmaps=!1}else he?(de&&t.texStorage2D(i.TEXTURE_2D,Je,J,Q.width,Q.height),Oe&&pe(S,Q,me,L)):t.texImage2D(i.TEXTURE_2D,0,J,Q.width,Q.height,0,me,L,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){he&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,J,ge[0].width,ge[0].height,Q.depth);for(let le=0,Fe=ge.length;le<Fe;le++)if(Z=ge[le],S.format!==Mi)if(me!==null)if(he){if(Oe)if(S.layerUpdates.size>0){const Ke=jd(Z.width,Z.height,S.format,S.type);for(const Te of S.layerUpdates){const Tt=Z.data.subarray(Te*Ke/Z.data.BYTES_PER_ELEMENT,(Te+1)*Ke/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Te,Z.width,Z.height,1,me,Tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Z.width,Z.height,Q.depth,me,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,J,Z.width,Z.height,Q.depth,0,Z.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Z.width,Z.height,Q.depth,me,L,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,J,Z.width,Z.height,Q.depth,0,me,L,Z.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{he&&de&&t.texStorage2D(i.TEXTURE_2D,Je,J,ge[0].width,ge[0].height);for(let le=0,Fe=ge.length;le<Fe;le++)Z=ge[le],S.format!==Mi?me!==null?he?Oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Z.width,Z.height,me,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,le,J,Z.width,Z.height,0,Z.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Oe&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Z.width,Z.height,me,L,Z.data):t.texImage2D(i.TEXTURE_2D,le,J,Z.width,Z.height,0,me,L,Z.data)}else if(S.isDataArrayTexture)if(he){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,J,Q.width,Q.height,Q.depth),Oe)if(S.layerUpdates.size>0){const le=jd(Q.width,Q.height,S.format,S.type);for(const Fe of S.layerUpdates){const Ke=Q.data.subarray(Fe*le/Q.data.BYTES_PER_ELEMENT,(Fe+1)*le/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Fe,Q.width,Q.height,1,me,L,Ke)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,me,L,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,J,Q.width,Q.height,Q.depth,0,me,L,Q.data);else if(S.isData3DTexture)he?(de&&t.texStorage3D(i.TEXTURE_3D,Je,J,Q.width,Q.height,Q.depth),Oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,me,L,Q.data)):t.texImage3D(i.TEXTURE_3D,0,J,Q.width,Q.height,Q.depth,0,me,L,Q.data);else if(S.isFramebufferTexture){if(de)if(he)t.texStorage2D(i.TEXTURE_2D,Je,J,Q.width,Q.height);else{let le=Q.width,Fe=Q.height;for(let Ke=0;Ke<Je;Ke++)t.texImage2D(i.TEXTURE_2D,Ke,J,le,Fe,0,me,L,null),le>>=1,Fe>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){const le=i.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),Q.parentNode!==le){le.appendChild(Q),u.add(S),le.onpaint=Fe=>{const Ke=Fe.changedElements;for(const Te of u)Ke.includes(Te.image)&&(Te.needsUpdate=!0)},le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{const Ke=i.RGBA,Te=i.RGBA,Tt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ke,Te,Tt,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ge.length>0){if(he&&de){const le=We(ge[0]);t.texStorage2D(i.TEXTURE_2D,Je,J,le.width,le.height)}for(let le=0,Fe=ge.length;le<Fe;le++)Z=ge[le],he?Oe&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,me,L,Z):t.texImage2D(i.TEXTURE_2D,le,J,me,L,Z);S.generateMipmaps=!1}else if(he){if(de){const le=We(Q);t.texStorage2D(i.TEXTURE_2D,Je,J,le.width,le.height)}Oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,L,Q)}else t.texImage2D(i.TEXTURE_2D,0,J,me,L,Q);y(S)&&S.mipmapsAutoUpdate===!0&&M(ae),xe.__version=fe.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Ae(A,S,G){if(S.image.length!==6)return;const ae=ct(A,S),ee=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+G);const fe=n.get(ee);if(ee.version!==fe.__version||ae===!0){t.activeTexture(i.TEXTURE0+G);const xe=ft.getPrimaries(ft.workingColorSpace),K=S.colorSpace===Ps?null:ft.getPrimaries(S.colorSpace),Q=S.colorSpace===Ps||xe===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const me=S.isCompressedTexture||S.image[0].isCompressedTexture,L=S.image[0]&&S.image[0].isDataTexture,J=[];for(let Te=0;Te<6;Te++)!me&&!L?J[Te]=v(S.image[Te],!0,s.maxCubemapSize):J[Te]=L?S.image[Te].image:S.image[Te],J[Te]=ze(S,J[Te]);const Z=J[0],ge=r.convert(S.format,S.colorSpace),he=r.convert(S.type);let de=E(S.internalFormat,ge,he,S.normalized,S.colorSpace);const Oe=S.isVideoTexture!==!0,Je=fe.__version===void 0||ae===!0,le=ee.dataReady;let Fe=b(S,Z);tt(i.TEXTURE_CUBE_MAP,S);let Ke;if(S.isDepthTexture){if(de=x(S.format===Ns,S.type),Je)if(Oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,de,Z.width,Z.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,de,Z.width,Z.height,0,ge,he,null)}else if(me){Oe&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,de,Z.width,Z.height);for(let Te=0;Te<6;Te++){Ke=J[Te].mipmaps;for(let Tt=0;Tt<Ke.length;Tt++){const hn=Ke[Tt];S.format!==Mi?ge!==null?Oe?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Tt,0,0,hn.width,hn.height,ge,hn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Tt,de,hn.width,hn.height,0,hn.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Tt,0,0,hn.width,hn.height,ge,he,hn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Tt,de,hn.width,hn.height,0,ge,he,hn.data)}}}else{if(Ke=S.mipmaps,Oe&&Je){Ke.length>0&&Fe++;const Te=We(J[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,de,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(L){Oe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,J[Te].width,J[Te].height,ge,he,J[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,de,J[Te].width,J[Te].height,0,ge,he,J[Te].data);for(let Tt=0;Tt<Ke.length;Tt++){const xs=Ke[Tt].image[Te].image;Oe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Tt+1,0,0,xs.width,xs.height,ge,he,xs.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Tt+1,de,xs.width,xs.height,0,ge,he,xs.data)}}else{Oe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ge,he,J[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,de,ge,he,J[Te]);for(let Tt=0;Tt<Ke.length;Tt++){const hn=Ke[Tt];Oe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Tt+1,0,0,ge,he,hn.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Tt+1,de,ge,he,hn.image[Te])}}}y(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),fe.__version=ee.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function ye(A,S,G,ae,ee,fe){const xe=r.convert(G.format,G.colorSpace),K=r.convert(G.type),Q=E(G.internalFormat,xe,K,G.normalized,G.colorSpace),me=n.get(S),L=n.get(G);if(L.__renderTarget=S,!me.__hasExternalTextures){const J=Math.max(1,S.width>>fe),Z=Math.max(1,S.height>>fe);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,fe,Q,J,Z,S.depth,0,xe,K,null):t.texImage2D(ee,fe,Q,J,Z,0,xe,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ve(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,ee,L.__webglTexture,0,Ct(S)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,ee,L.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(A,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){const ae=S.depthTexture,ee=ae&&ae.isDepthTexture?ae.type:null,fe=x(S.stencilBuffer,ee),xe=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(S),fe,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(S),fe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,fe,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,A)}else{const ae=S.textures;for(let ee=0;ee<ae.length;ee++){const fe=ae[ee],xe=r.convert(fe.format,fe.colorSpace),K=r.convert(fe.type),Q=E(fe.internalFormat,xe,K,fe.normalized,fe.colorSpace);ve(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(S),Q,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(S),Q,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Q,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(A,S,G){const ae=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=n.get(S.depthTexture);ee.__renderTarget=S;const fe=ae?S.depthTexture.image[0]:S.depthTexture.image;(!ee.__webglTexture||fe.width!==S.width||fe.height!==S.height)&&(fe.width=S.width,fe.height=S.height,S.depthTexture.needsUpdate=!0),ae?be(S.depthTexture,0):Se(S.depthTexture,0);const xe=ee.__webglTexture,K=Ct(S),Q=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,me=S.depthTexture.format===Ns?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Bs)ve(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,Q,xe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,me,Q,xe,0);else if(S.depthTexture.format===Ns)ve(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,Q,xe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,me,Q,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ht(A){const S=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const ae=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ae){const ee=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ae.removeEventListener("dispose",ee)};ae.addEventListener("dispose",ee),S.__depthDisposeCallback=ee}S.__boundDepthTexture=ae}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(G)for(let ae=0;ae<6;ae++)De(S.__webglFramebuffer[ae],A,ae);else A.texture.mipmaps.length>0?De(S.__webglFramebuffer[0],A,0):De(S.__webglFramebuffer,A,0);else if(G){S.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ae]),S.__webglDepthbuffer[ae]===void 0)S.__webglDepthbuffer[ae]=i.createRenderbuffer(),Ye(S.__webglDepthbuffer[ae],A,!1);else{const ee=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=S.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,fe)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ye(S.__webglDepthbuffer,A,!1);else{const ee=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(A,S,G){const ae=n.get(A);S!==void 0&&ye(ae.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ht(A)}function xt(A){const S=A.texture,G=n.get(A),ae=n.get(S);A.addEventListener("dispose",F),C(A);const ee=A.textures,fe=A.isWebGLCubeRenderTarget===!0,xe=ee.length>1;if(xe||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=S.version,o.memory.textures++),fe){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(S.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let Q=0;Q<S.mipmaps.length;Q++)G.__webglFramebuffer[K][Q]=i.createFramebuffer()}else G.__webglFramebuffer[K]=i.createFramebuffer()}else{if(S.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<S.mipmaps.length;K++)G.__webglFramebuffer[K]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(xe)for(let K=0,Q=ee.length;K<Q;K++){const me=n.get(ee[K]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&ve(A)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<ee.length;K++){const Q=ee[K];G.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[K]);const me=r.convert(Q.format,Q.colorSpace),L=r.convert(Q.type),J=E(Q.internalFormat,me,L,Q.normalized,Q.colorSpace,A.isXRRenderTarget===!0),Z=Ct(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,J,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,G.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ye(G.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),tt(i.TEXTURE_CUBE_MAP,S);for(let K=0;K<6;K++)if(S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)ye(G.__webglFramebuffer[K][Q],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else ye(G.__webglFramebuffer[K],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);y(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let K=0,Q=ee.length;K<Q;K++){const me=ee[K],L=n.get(me);let J=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,L.__webglTexture),tt(J,me),ye(G.__webglFramebuffer,A,me,i.COLOR_ATTACHMENT0+K,J,0),y(me)&&M(J)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(K=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,ae.__webglTexture),tt(K,S),S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)ye(G.__webglFramebuffer[Q],A,S,i.COLOR_ATTACHMENT0,K,Q);else ye(G.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,K,0);y(S)?M(K):S.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&ht(A)}function O(A){const S=A.textures;for(let G=0,ae=S.length;G<ae;G++){const ee=S[G];if(y(ee)&&ee.mipmapsAutoUpdate===!0){const fe=w(A),xe=n.get(ee).__webglTexture;t.bindTexture(fe,xe),M(fe),t.unbindTexture()}}}const Qt=[];function rt(A){if(A.samples>0){if(ve(A)===!1){const S=A.textures,G=A.width,ae=A.height;let ee=i.COLOR_BUFFER_BIT;const fe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(A),K=S.length>1;if(K)for(let me=0;me<S.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let me=0;me<S.length;me++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);const L=n.get(S[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,G,ae,0,0,G,ae,ee,i.NEAREST),l===!0&&(Qt.length=0,Qt.push(i.COLOR_ATTACHMENT0+me),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Qt.push(fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let me=0;me<S.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);const L=n.get(S[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,L,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ct(A){return Math.min(s.maxSamples,A.samples)}function ve(A){const S=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function $t(A){const S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function ze(A,S){const G=A.colorSpace,ae=A.format,ee=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==Qn&&G!==Ps&&(ft.getTransfer(G)===wt?(ae!==Mi||ee!==Yn)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",G)),S}function We(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ge,this.resetTextureUnits=te,this.getTextureUnits=ie,this.setTextureUnits=Re,this.setTexture2D=Se,this.setTexture2DArray=Ce,this.setTexture3D=ke,this.setTextureCube=be,this.rebindTextures=dt,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=ve,this.dispose=V}function aS(i,e){function t(n,s=Ps){let r;const o=ft.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===Hu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===P0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===I0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===C0)return i.BYTE;if(n===L0)return i.SHORT;if(n===ra)return i.UNSIGNED_SHORT;if(n===Gu)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===ri)return i.FLOAT;if(n===qi)return i.HALF_FLOAT;if(n===N0)return i.ALPHA;if(n===D0)return i.RGB;if(n===Mi)return i.RGBA;if(n===Bs)return i.DEPTH_COMPONENT;if(n===Ns)return i.DEPTH_STENCIL;if(n===Wu)return i.RED;if(n===Xu)return i.RED_INTEGER;if(n===ur)return i.RG;if(n===$u)return i.RG_INTEGER;if(n===qu)return i.RGBA_INTEGER;if(n===Tl||n===wl||n===El||n===Al)if(o===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Tl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===El)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===El)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Al)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uh||n===Oh||n===Fh||n===kh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Uh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bh||n===zh||n===Gh||n===Hh||n===Vh||n===Vl||n===Wh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bh||n===zh)return o===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hh)return r.COMPRESSED_R11_EAC;if(n===Vh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vl)return r.COMPRESSED_RG11_EAC;if(n===Wh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xh||n===$h||n===qh||n===Zh||n===Yh||n===Kh||n===Qh||n===Jh||n===jh||n===eu||n===tu||n===nu||n===iu||n===su)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$h)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===eu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===iu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===su)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ru||n===ou||n===au)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ru)return o===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ou)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===au)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lu||n===cu||n===Wl||n===hu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===lu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Jr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const lS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cS=`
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

}`;class hS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new j0(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new wi({vertexShader:lS,fragmentShader:cS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class uS extends Vs{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null;const _=typeof XRWebGLBinding<"u",m=new hS,g={},v=t.getContextAttributes();let y=null,M=null;const w=[],E=[],x=new ce;let b=null,C=null;const R=new Zn;R.viewport=new At;const D=new Zn;D.viewport=new At;const F=[R,D],W=new hx;let P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Se=w[Y];return Se===void 0&&(Se=new Wc,w[Y]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(Y){let Se=w[Y];return Se===void 0&&(Se=new Wc,w[Y]=Se),Se.getGripSpace()},this.getHand=function(Y){let Se=w[Y];return Se===void 0&&(Se=new Wc,w[Y]=Se),Se.getHandSpace()};function q(Y){const Se=E.indexOf(Y.inputSource);if(Se===-1)return;const Ce=w[Se];Ce!==void 0&&(Ce.update(Y.inputSource,Y.frame,c||o),Ce.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",oe);for(let Y=0;Y<w.length;Y++){const Se=E[Y];Se!==null&&(E[Y]=null,w[Y].disconnect(Se))}P=null,V=null,m.reset();for(const Y in g)delete g[Y];if(e.setRenderTarget(y),d=null,f=null,u=null,s=null,M=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),C!==null){const Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",z),s.addEventListener("inputsourceschange",oe),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,ke=null,be=null;v.depth&&(be=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=v.stencil?Ns:Bs,ke=v.stencil?Jr:$i);const Be={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Be),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new bi(f.textureWidth,f.textureHeight,{format:Mi,type:Yn,depthTexture:new no(f.textureWidth,f.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Ce={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new bi(d.framebufferWidth,d.framebufferHeight,{format:Mi,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ge.setContext(s),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function oe(Y){for(let Se=0;Se<Y.removed.length;Se++){const Ce=Y.removed[Se],ke=E.indexOf(Ce);ke>=0&&(E[ke]=null,w[ke].disconnect(Ce))}for(let Se=0;Se<Y.added.length;Se++){const Ce=Y.added[Se];let ke=E.indexOf(Ce);if(ke===-1){for(let Be=0;Be<w.length;Be++)if(Be>=E.length){E.push(Ce),ke=Be;break}else if(E[Be]===null){E[Be]=Ce,ke=Be;break}if(ke===-1)break}const be=w[ke];be&&be.connect(Ce)}}function $(Y,Se){Se===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Se.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Se=Y.near,Ce=Y.far;m.texture!==null&&(m.depthNear>0&&(Se=m.depthNear),m.depthFar>0&&(Ce=m.depthFar)),W.near=D.near=R.near=Se,W.far=D.far=R.far=Ce,(P!==W.near||V!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),P=W.near,V=W.far),W.layers.mask=Y.layers.mask|6,R.layers.mask=W.layers.mask&-5,D.layers.mask=W.layers.mask&-3;const ke=Y.parent,be=W.cameras;$(W,ke);for(let Be=0;Be<be.length;Be++)$(be[Be],ke);W.projectionMatrix.copy(R.projectionMatrix),W.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),te(Y,W,ke)};function te(Y,Se,Ce){Ce===null?Y.matrix.copy(Se.matrixWorld):(Y.matrix.copy(Ce.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Se.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Se.projectionMatrix),Y.projectionMatrixInverse.copy(Se.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=jr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(W)},this.getCameraTexture=function(Y){return g[Y]};let ie=null;function Re(Y,Se){if(h=Se.getViewerPose(c||o),p=Se,h!==null){const Ce=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let ke=!1;Ce.length!==W.cameras.length&&(W.cameras.length=0,ke=!0);for(let He=0;He<Ce.length;He++){const tt=Ce[He];let ct=null;if(d!==null)ct=d.getViewport(tt);else{const pe=u.getViewSubImage(f,tt);ct=pe.viewport,He===0&&(e.setRenderTargetTextures(M,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(M))}let ne=F[He];ne===void 0&&(ne=new Zn,ne.layers.enable(He),ne.viewport=new At,F[He]=ne),ne.matrix.fromArray(tt.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(tt.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(ct.x,ct.y,ct.width,ct.height),He===0&&(W.matrix.copy(ne.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),ke===!0&&W.cameras.push(ne)}const be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const He=u.getDepthInformation(Ce[0]);He&&He.isValid&&He.texture&&m.init(He,s.renderState)}if(be&&be.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let He=0;He<Ce.length;He++){const tt=Ce[He].camera;if(tt){let ct=g[tt];ct||(ct=new j0,g[tt]=ct);const ne=u.getCameraImage(tt);ct.sourceTexture=ne}}}}for(let Ce=0;Ce<w.length;Ce++){const ke=E[Ce],be=w[Ce];ke!==null&&be!==void 0&&be.update(ke,Se,c||o)}ie&&ie(Y,Se),Se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Se}),p=null}const Ge=new mm;Ge.setAnimationLoop(Re),this.setAnimationLoop=function(Y){ie=Y},this.dispose=function(){}}}const fS=new Ve,wm=new qe;wm.set(-1,0,0,0,1,0,0,0,1);function dS(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,lm(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ln&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ln&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const v=e.get(g),y=v.envMap,M=v.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(fS.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(wm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=y*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ln&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){const v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function pS(i,e,t,n){let s={},r={};function o(v,y){const M=y.program;n.uniformBlockBinding(v,M,s[v.id])}function a(v,y){let M=s[v.id];M===void 0&&(p(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));const w=y.program;n.updateUBOMapping(v,w);const E=e.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){const y=i.createBuffer(),M=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(v){const y=s[v.id],M=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,x=M.length;E<x;E++){const b=M[E];if(Array.isArray(b))for(let C=0,R=b.length;C<R;C++)h(b[C],E,C,w);else h(b,E,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,y,M,w){if(f(v,y,M,w)===!0){const E=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let C=0;C<x.length;C++){const R=x[C],D=_(R,!0);u(R,v.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,v.__data)}}function u(v,y,M){typeof v=="number"||typeof v=="boolean"?y[M]=v:v.isMatrix3?(y[M]=v.elements[0],y[M+1]=v.elements[1],y[M+2]=v.elements[2],y[M+3]=0,y[M+4]=v.elements[3],y[M+5]=v.elements[4],y[M+6]=v.elements[5],y[M+7]=0,y[M+8]=v.elements[6],y[M+9]=v.elements[7],y[M+10]=v.elements[8],y[M+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-M),M):v.toArray(y,M)}function f(v,y,M,w){const E=v.value,x=y+"_"+M;if(Array.isArray(E)){w[x]===void 0&&(w[x]=[]);const b=w[x];let C=!1;for(let R=0;R<E.length;R++)d(E[R],b,R)===!0&&(C=!0);return C}return d(E,w,x)}function d(v,y,M){if(y[M]===void 0)return typeof v=="number"||typeof v=="boolean"?y[M]=v:ArrayBuffer.isView(v)?y[M]=v.slice():y[M]=v.clone(),!0;{const w=y[M];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return y[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){const y=v.uniforms;let M=0;const w=16;for(let x=0,b=y.length;x<b;x++){const C=Array.isArray(y[x])?y[x]:[y[x]];for(let R=0,D=C.length;R<D;R++){const F=C[R],W=Array.isArray(F.value)?F.value:[F.value],P=Array.isArray(y[x])||Array.isArray(F.value);let V=M;for(let z=0,oe=W.length;z<oe;z++){const $=W[z],te=_($,P),ie=M%w,Re=ie%te.boundary,Ge=ie+Re;M+=Re,Ge!==0&&w-Ge<te.storage&&(M+=w-Ge),z===0&&(V=M),M+=te.storage}const q=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new q((M-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}const E=M%w;return E>0&&(M+=w-E),v.__size=M,v.__cache={},this}function _(v,y){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){const y=v.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}const mS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Pi=null;function gS(){return Pi===null&&(Pi=new ef(mS,16,16,ur,qi),Pi.name="DFG_LUT",Pi.minFilter=_n,Pi.magFilter=_n,Pi.wrapS=Gi,Pi.wrapT=Gi,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}class _S{constructor(e={}){const{canvas:t=c_(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Yn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const _=d,m=new Set([qu,$u,Xu]),g=new Set([Yn,$i,ra,Jr,Hu,Vu]),v=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const x=[],b=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let D=!1,F=null,W=null,P=null,V=null;this._outputColorSpace=It;let q=0,z=0,oe=null,$=-1,te=null;const ie=new At,Re=new At;let Ge=null;const Y=new j(0);let Se=0,Ce=t.width,ke=t.height,be=1,Be=null,Dt=null;const He=new At(0,0,Ce,ke),tt=new At(0,0,Ce,ke);let ct=!1;const ne=new ua,pe=new nf;let ue=!1,Ae=!1;const ye=new Ve,Ye=new N,De=new At,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let dt=!1;function xt(){return oe===null?be:1}let O=n;function Qt(T,U){return t.getContext(T,U)}let rt,Ct,ve,$t,ze,We,A,S,G,ae,ee,fe,xe,K,Q,me,L,J,Z,ge,he,de,Oe;try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Bu}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",Te,!1),O===null){const U="webgl2";if(O=Qt(U,T),O===null)throw Qt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(T){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Xe("WebGLRenderer: "+T.message),T}function Je(){rt=new M2(O),rt.init(),he=new aS(O,rt),Ct=new c2(O,rt,e,he),ve=new rS(O,rt),Ct.reversedDepthBuffer&&f&&ve.buffers.depth.setReversed(!0),W=O.createFramebuffer(),P=O.createFramebuffer(),V=O.createFramebuffer(),$t=new b2(O),ze=new Xy,We=new oS(O,rt,ve,ze,Ct,he,$t),A=new x2(R),S=new wx(O),de=new a2(O,S),G=new y2(O,S,$t,de),ae=new w2(O,G,S,de,$t),J=new T2(O,Ct,We),Q=new h2(ze),ee=new Wy(R,A,rt,Ct,de,Q),fe=new dS(R,ze),xe=new qy,K=new jy(rt),L=new o2(R,A,ve,ae,p,l),me=new sS(R,ae,Ct),Oe=new pS(O,$t,Ct,ve),Z=new l2(O,rt,$t),ge=new S2(O,rt,$t),$t.programs=ee.programs,R.capabilities=Ct,R.extensions=rt,R.properties=ze,R.renderLists=xe,R.shadowMap=me,R.state=ve,R.info=$t}_!==Yn&&(C=new A2(_,t.width,t.height,a,s,r));const le=new uS(R,O);this.xr=le,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const T=rt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=rt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(T){T!==void 0&&(be=T,this.setSize(Ce,ke,!1))},this.getSize=function(T){return T.set(Ce,ke)},this.setSize=function(T,U,X=!0){if(le.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=T,ke=U,t.width=Math.floor(T*be),t.height=Math.floor(U*be),X===!0&&(t.style.width=T+"px",t.style.height=U+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(Ce*be,ke*be).floor()},this.setDrawingBufferSize=function(T,U,X){Ce=T,ke=U,be=X,t.width=Math.floor(T*X),t.height=Math.floor(U*X),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(_===Yn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ie)},this.getViewport=function(T){return T.copy(He)},this.setViewport=function(T,U,X,B){T.isVector4?He.set(T.x,T.y,T.z,T.w):He.set(T,U,X,B),ve.viewport(ie.copy(He).multiplyScalar(xt()).round())},this.getScissor=function(T){return T.copy(tt)},this.setScissor=function(T,U,X,B){T.isVector4?tt.set(T.x,T.y,T.z,T.w):tt.set(T,U,X,B),ve.scissor(Re.copy(tt).multiplyScalar(xt()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(T){ve.setScissorTest(ct=T)},this.setOpaqueSort=function(T){Be=T},this.setTransparentSort=function(T){Dt=T},this.getClearColor=function(T){return T.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,X=!0){let B=0;if(T){let H=!1;if(oe!==null){const Me=oe.texture.format;H=m.has(Me)}if(H){const Me=oe.texture.type,Le=g.has(Me),_e=L.getClearColor(),Ee=L.getClearAlpha(),Ne=_e.r,Ze=_e.g,pt=_e.b;Le?(v[0]=Ne,v[1]=Ze,v[2]=pt,v[3]=Ee,O.clearBufferuiv(O.COLOR,0,v)):(y[0]=Ne,y[1]=Ze,y[2]=pt,y[3]=Ee,O.clearBufferiv(O.COLOR,0,y))}else B|=O.COLOR_BUFFER_BIT}U&&(B|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(B|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&O.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),L.dispose(),xe.dispose(),K.dispose(),We.dispose(),ze.dispose(),A.dispose(),ae.dispose(),G.dispose(),de.dispose(),Oe.dispose(),ee.dispose(),le.dispose(),le.removeEventListener("sessionstart",Wf),le.removeEventListener("sessionend",Xf),$s.stop()};function Fe(T){T.preventDefault(),Zl("WebGLRenderer: Context Lost."),D=!0}function Ke(){Zl("WebGLRenderer: Context Restored."),D=!1;const T=$t.autoReset,U=me.enabled,X=me.autoUpdate,B=me.needsUpdate,H=me.type;Je(),$t.autoReset=T,me.enabled=U,me.autoUpdate=X,me.needsUpdate=B,me.type=H}function Te(T){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Tt(T){const U=T.target;U.removeEventListener("dispose",Tt),hn(U)}function hn(T){xs(T),ze.remove(T)}function xs(T){const U=ze.get(T).programs;U!==void 0&&(U.forEach(function(X){ee.releaseProgram(X)}),T.isShaderMaterial&&ee.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,X,B,H,Me){U===null&&(U=ht);const Le=H.isMesh&&H.matrixWorld.determinantAffine()<0,_e=yg(T,U,X,B,H);ve.setMaterial(B,Le);let Ee=X.index,Ne=1;if(B.wireframe===!0){if(Ee=G.getWireframeAttribute(X),Ee===void 0)return;Ne=2}const Ze=X.drawRange,pt=X.attributes.position;let Pe=Ze.start*Ne,mt=(Ze.start+Ze.count)*Ne;Me!==null&&(Pe=Math.max(Pe,Me.start*Ne),mt=Math.min(mt,(Me.start+Me.count)*Ne)),Ee!==null?(Pe=Math.max(Pe,0),mt=Math.min(mt,Ee.count)):pt!=null&&(Pe=Math.max(Pe,0),mt=Math.min(mt,pt.count));const Jt=mt-Pe;if(Jt<0||Jt===1/0)return;de.setup(H,B,_e,X,Ee);let Pt,Lt=Z;if(Ee!==null&&(Pt=S.get(Ee),Lt=ge,Lt.setIndex(Pt)),H.isMesh)B.wireframe===!0?(ve.setLineWidth(B.wireframeLinewidth*xt()),Lt.setMode(O.LINES)):Lt.setMode(O.TRIANGLES);else if(H.isLine){let xn=B.linewidth;xn===void 0&&(xn=1),ve.setLineWidth(xn*xt()),H.isLineSegments?Lt.setMode(O.LINES):H.isLineLoop?Lt.setMode(O.LINE_LOOP):Lt.setMode(O.LINE_STRIP)}else H.isPoints?Lt.setMode(O.POINTS):H.isSprite&&Lt.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))Lt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const xn=H._multiDrawStarts,Ie=H._multiDrawCounts,wn=H._multiDrawCount,yt=Ee?S.get(Ee).bytesPerElement:1,qs=ze.get(B).currentProgram.getUniforms();for(let Mn=0;Mn<wn;Mn++)qs.setValue(O,"_gl_DrawID",Mn),Lt.render(xn[Mn]/yt,Ie[Mn])}else if(H.isInstancedMesh)Lt.renderInstances(Pe,Jt,H.count);else if(X.isInstancedBufferGeometry){const xn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ie=Math.min(X.instanceCount,xn);Lt.renderInstances(Pe,Jt,Ie)}else Lt.render(Pe,Jt)};function Vf(T,U,X,B){F!==null&&T.isNodeMaterial&&F.setObject(B,T),ue===!0&&Q.setState(T,X,!1),T.transparent===!0&&T.side===_i&&T.forceSinglePass===!1?(T.side=Ln,T.needsUpdate=!0,Mo(T,U,B),T.side=ks,T.needsUpdate=!0,Mo(T,U,B),T.side=_i):Mo(T,U,B)}this.compile=function(T,U,X=null){X===null&&(X=T),F!==null&&F.renderStart(T,U,X),E=K.get(X),E.init(U),b.push(E),X.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),T!==X&&T.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),Ae=this.localClippingEnabled,ue=Q.init(this.clippingPlanes,Ae),ue===!0&&Q.setGlobalState(this.clippingPlanes,U),F!==null&&me.render(E.state.shadowsArray,X,U);const B=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const Me=H.material;if(Me)if(Array.isArray(Me))for(let Le=0;Le<Me.length;Le++){const _e=Me[Le];Vf(_e,X,U,H),B.add(_e)}else Vf(Me,X,U,H),B.add(Me)}),E=b.pop(),F!==null&&F.renderEnd(),B},this.compileAsync=function(T,U,X=null){const B=this.compile(T,U,X);return new Promise(H=>{function Me(){if(B.forEach(function(Le){const Ee=ze.get(Le).currentProgram;(Ee===void 0||Ee.isReady())&&B.delete(Le)}),B.size===0){H(T);return}setTimeout(Me,10)}rt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Nc=null;function xg(T){Nc&&Nc(T)}function Wf(){$s.stop()}function Xf(){$s.start()}const $s=new mm;$s.setAnimationLoop(xg),typeof self<"u"&&$s.setContext(self),this.setAnimationLoop=function(T){Nc=T,le.setAnimationLoop(T),T===null?$s.stop():$s.start()},le.addEventListener("sessionstart",Wf),le.addEventListener("sessionend",Xf),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(T,U);const X=le.enabled===!0&&le.isPresenting===!0,B=C!==null&&(oe===null||X)&&C.begin(R,oe);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(U),U=le.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,U,oe),E=K.get(T,b.length),E.init(U),E.state.textureUnits=We.getTextureUnits(),b.push(E),ye.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?pe.setFromArrayCamera(U):ne.setFromProjectionMatrix(ye,yi,U.reversedDepth),Ae=this.localClippingEnabled,ue=Q.init(this.clippingPlanes,Ae),w=xe.get(T,x.length),w.init(),x.push(w),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){const Le=R.xr.getDepthSensingMesh();Le!==null&&Dc(Le,U,-1/0,R.sortObjects)}Dc(T,U,0,R.sortObjects),w.finish(),F!==null&&F.updateLights(E.state.lightsArray),R.sortObjects===!0&&w.sort(Be,Dt),dt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,dt&&L.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),ue===!0&&Q.beginShadows();const H=E.state.shadowsArray;if(me.render(H,T,U),ue===!0&&Q.endShadows(),(B&&C.hasRenderPass())===!1){const Le=w.opaque,_e=w.transmissive;if(E.setupLights(),U.isArrayCamera){const Ee=U.cameras;if(_e.length>0)for(let Ne=0,Ze=Ee.length;Ne<Ze;Ne++){const pt=Ee[Ne];qf(Le,_e,T,pt)}dt&&L.render(T);for(let Ne=0,Ze=Ee.length;Ne<Ze;Ne++){const pt=Ee[Ne];$f(w,T,pt,pt.viewport)}}else _e.length>0&&qf(Le,_e,T,U),dt&&L.render(T),$f(w,T,U)}oe!==null&&z===0&&(We.updateMultisampleRenderTarget(oe),We.updateRenderTargetMipmap(oe)),B&&C.end(R),T.isScene===!0&&T.onAfterRender(R,T,U),de.resetDefaultState(),$=-1,te=null,b.pop(),b.length>0?(E=b[b.length-1],We.setTextureUnits(E.state.textureUnits),ue===!0&&Q.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,F!==null&&F.renderEnd()};function Dc(T,U,X,B){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){const Le=U.isArrayCamera?pe:ne;if(!T.frustumCulled||T.intersectsFrustum(Le)){B&&De.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ye);const _e=ae.update(T),Ee=T.material;Ee.visible&&w.push(T,_e,Ee,X,De.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){const Le=U.isArrayCamera?pe:ne;if(!T.frustumCulled||T.intersectsFrustum(Le)){const _e=ae.update(T),Ee=T.material;if(B&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),De.copy(T.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),De.copy(_e.boundingSphere.center)),De.applyMatrix4(T.matrixWorld).applyMatrix4(ye)),Array.isArray(Ee)){const Ne=_e.groups;for(let Ze=0,pt=Ne.length;Ze<pt;Ze++){const Pe=Ne[Ze],mt=Ee[Pe.materialIndex];mt&&mt.visible&&w.push(T,_e,mt,X,De.z,Pe,U)}}else Ee.visible&&w.push(T,_e,Ee,X,De.z,null,U)}}}const Me=T.children;for(let Le=0,_e=Me.length;Le<_e;Le++)Dc(Me[Le],U,X,B)}function $f(T,U,X,B){const{opaque:H,transmissive:Me,transparent:Le}=T;E.setupLightsView(X),ue===!0&&Q.setGlobalState(R.clippingPlanes,X),B&&ve.viewport(ie.copy(B)),H.length>0&&Na(H,U,X),Me.length>0&&Na(Me,U,X),Le.length>0&&Na(Le,U,X),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function qf(T,U,X,B){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[B.id]===void 0){const Pe=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[B.id]=new bi(1,1,{generateMipmaps:!0,type:Pe?qi:Yn,minFilter:Hi,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}const Me=E.state.transmissionRenderTarget[B.id],Le=B.viewport||ie;Me.setSize(Le.z*R.transmissionResolutionScale,Le.w*R.transmissionResolutionScale);const _e=R.getRenderTarget(),Ee=R.getActiveCubeFace(),Ne=R.getActiveMipmapLevel();R.setRenderTarget(Me),R.getClearColor(Y),Se=R.getClearAlpha(),Se<1&&R.setClearColor(16777215,.5),R.clear(),dt&&L.render(X);const Ze=R.toneMapping;R.toneMapping=ps;const pt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),E.setupLightsView(B),ue===!0&&Q.setGlobalState(R.clippingPlanes,B),Na(T,X,B),We.updateMultisampleRenderTarget(Me),We.updateRenderTargetMipmap(Me),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let mt=0,Jt=U.length;mt<Jt;mt++){const Pt=U[mt],{object:Lt,geometry:xn,material:Ie,group:wn}=Pt;if(Ie.side===_i&&Lt.layers.test(B.layers)){const yt=Ie.side;Ie.side=Ln,Ie.needsUpdate=!0,Zf(Lt,X,B,xn,Ie,wn),Ie.side=yt,Ie.needsUpdate=!0,Pe=!0}}Pe===!0&&(We.updateMultisampleRenderTarget(Me),We.updateRenderTargetMipmap(Me))}R.setRenderTarget(_e,Ee,Ne),R.setClearColor(Y,Se),pt!==void 0&&(B.viewport=pt),R.toneMapping=Ze}function Na(T,U,X){const B=U.isScene===!0?U.overrideMaterial:null;for(let H=0,Me=T.length;H<Me;H++){const Le=T[H],{object:_e,geometry:Ee,group:Ne}=Le;let Ze=Le.material;Ze.allowOverride===!0&&B!==null&&(Ze=B),_e.layers.test(X.layers)&&Zf(_e,U,X,Ee,Ze,Ne)}}function Zf(T,U,X,B,H,Me){F!==null&&H.isNodeMaterial&&F.setObject(T,H),T.onBeforeRender(R,U,X,B,H,Me),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(R,U,X,B,T,Me),H.transparent===!0&&H.side===_i&&H.forceSinglePass===!1?(H.side=Ln,H.needsUpdate=!0,R.renderBufferDirect(X,U,B,H,T,Me),H.side=ks,H.needsUpdate=!0,R.renderBufferDirect(X,U,B,H,T,Me),H.side=_i):R.renderBufferDirect(X,U,B,H,T,Me),T.onAfterRender(R,U,X,B,H,Me)}function Yf(T){let U=0;for(const X of T)X.texture!==null&&U++;return U}function Mo(T,U,X){U.isScene!==!0&&(U=ht);const B=ze.get(T),H=E.state.lights,Me=E.state.shadowsArray,Le=H.state.version,_e=ee.getParameters(T,H.state,Me,U,X,E.state.lightProbeGridArray),Ee=ee.getProgramCacheKey(_e);let Ne=B.programs;B.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,B.fog=U.fog;const Ze=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;B.envMap=A.get(T.envMap||B.environment,Ze),B.envMapRotation=B.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Ne===void 0&&(T.addEventListener("dispose",Tt),Ne=new Map,B.programs=Ne,B.programVariants=new Map);let pt=Ne.get(Ee);if(pt!==void 0){if(B.currentProgram===pt&&B.lightsStateVersion===Le)return Qf(T,_e),pt}else _e.uniforms=ee.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,X,_e),T.onBeforeCompile(_e,R),pt=ee.acquireProgram(_e,Ee),Ne.set(Ee,pt),B.uniforms=_e.uniforms;const Pe=B.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Pe.clippingPlanes=Q.uniform),Qf(T,_e),B.needsLights=bg(T),B.lightsStateVersion=Le,B.needsLights&&(Pe.ambientLightColor.value=H.state.ambient,Pe.lightProbe.value=H.state.probe,Pe.sunLights.value=H.state.sun,Pe.sunLightShadows.value=H.state.sunShadow,Pe.directionalLights.value=H.state.directional,Pe.directionalLightShadows.value=H.state.directionalShadow,Pe.spotLights.value=H.state.spot,Pe.spotLightShadows.value=H.state.spotShadow,Pe.rectAreaLights.value=H.state.rectArea,Pe.ltc_1.value=H.state.rectAreaLTC1,Pe.ltc_2.value=H.state.rectAreaLTC2,Pe.pointLights.value=H.state.point,Pe.pointLightShadows.value=H.state.pointShadow,Pe.hemisphereLights.value=H.state.hemi,Pe.sunShadowMatrix.value=H.state.sunShadowMatrix,Pe.sunShadowCascade.value=H.state.sunShadowCascade,Pe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Pe.spotLightMatrix.value=H.state.spotLightMatrix,Pe.spotLightMap.value=H.state.spotLightMap,Pe.pointShadowMatrix.value=H.state.pointShadowMatrix),B.numLightProbeGrids=Yf(E.state.lightProbeGridArray),B.currentProgram=pt,B.uniformsList=null,pt}function Mg(T,U,X,B,H){const Me=ze.get(T),Le=Me.currentProgram.id+","+B+","+H;let _e=Me.programVariants.get(Le);return _e===void 0?(_e=Mo(T,U,X),Me.programVariants.set(Le,_e)):(Me.currentProgram=_e,Me.uniformsList=null,Me.outputColorSpace=B,Me.toneMapping=H),_e}function Kf(T){if(T.uniformsList===null){const U=T.currentProgram.getUniforms();T.uniformsList=Rl.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Qf(T,U){const X=ze.get(T);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function yg(T,U,X,B,H){U.isScene!==!0&&(U=ht),We.resetTextureUnits();const Me=U.fog,Le=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?U.environment:null,_e=oe===null?R.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:ft.workingColorSpace,Ee=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ne=A.get(B.envMap||Le,Ee),Ze=B.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pt=!!X.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Pe=!!X.morphAttributes.position,mt=!!X.morphAttributes.normal,Jt=!!X.morphAttributes.color;let Pt=ps;B.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Pt=R.toneMapping);const Lt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,xn=Lt!==void 0?Lt.length:0,Ie=ze.get(B),wn=E.state.lights;if(ue===!0&&(Ae===!0||T!==te)){const Gt=T===te&&B.id===$;Q.setState(B,T,Gt)}let yt=!1,qs=!1;B.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==wn.state.version||H.isBatchedMesh&&Ie.batching===!1||!H.isBatchedMesh&&Ie.batching===!0||H.isBatchedMesh&&Ie.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ie.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ie.instancing===!1||!H.isInstancedMesh&&Ie.instancing===!0||H.isSkinnedMesh&&Ie.skinning===!1||!H.isSkinnedMesh&&Ie.skinning===!0||H.isInstancedMesh&&Ie.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ie.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ie.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ie.instancingMorph===!1&&H.morphTexture!==null||Ie.envMap!==Ne||B.fog===!0&&Ie.fog!==Me||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==Q.numPlanes||Ie.numIntersection!==Q.numIntersection)||Ie.vertexAlphas!==Ze||Ie.vertexTangents!==pt||Ie.morphTargets!==Pe||Ie.morphNormals!==mt||Ie.morphColors!==Jt||Ie.morphTargetsCount!==xn||Ie.numLightProbeGrids!==Yf(E.state.lightProbeGridArray)?yt=!0:(Ie.outputColorSpace!==_e||Ie.toneMapping!==Pt)&&(qs=!0):(yt=!0,Ie.__version=B.version);let Mn=Ie.currentProgram;(yt===!0||qs===!0)&&(Mn=qs===!0?Mg(B,U,H,_e,Pt):Mo(B,U,H),F&&B.isNodeMaterial&&F.onUpdateProgram(B,Mn,Ie));let Da=!1,Ms=!1,Zs=!1;const vt=Mn.getUniforms(),pn=Ie.uniforms;if(ve.useProgram(Mn.program)&&(Da=!0,Ms=!0,Zs=!0),B.id!==$&&($=B.id,Ms=!0),Da||te!==T){ve.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),vt.setValue(O,"projectionMatrix",T.projectionMatrix),vt.setValue(O,"viewMatrix",T.matrixWorldInverse);const un=vt.map.cameraPosition;un!==void 0&&un.setValue(O,Ye.setFromMatrixPosition(T.matrixWorld)),Ct.logarithmicDepthBuffer&&vt.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&vt.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),te!==T&&(te=T,Ms=!0,Zs=!0)}if(Ie.needsLights&&(wn.state.sunShadowMap.length>0&&vt.setValue(O,"sunShadowMap",wn.state.sunShadowMap,We),wn.state.directionalShadowMap.length>0&&vt.setValue(O,"directionalShadowMap",wn.state.directionalShadowMap,We),wn.state.spotShadowMap.length>0&&vt.setValue(O,"spotShadowMap",wn.state.spotShadowMap,We),wn.state.pointShadowMap.length>0&&vt.setValue(O,"pointShadowMap",wn.state.pointShadowMap,We)),H.isSkinnedMesh){vt.setOptional(O,H,"bindMatrix"),vt.setOptional(O,H,"bindMatrixInverse");const Gt=H.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),vt.setValue(O,"boneTexture",Gt.boneTexture,We))}H.isBatchedMesh&&(vt.setOptional(O,H,"batchingTexture"),vt.setValue(O,"batchingTexture",H._matricesTexture,We),vt.setOptional(O,H,"batchingIdTexture"),vt.setValue(O,"batchingIdTexture",H._indirectTexture,We),vt.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&vt.setValue(O,"batchingColorTexture",H._colorsTexture,We));const ci=X.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&J.update(H,X,Mn),(Ms||Ie.receiveShadow!==H.receiveShadow)&&(Ie.receiveShadow=H.receiveShadow,vt.setValue(O,"receiveShadow",H.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&U.environment!==null&&(pn.envMapIntensity.value=U.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=gS()),Ms){if(vt.setValue(O,"toneMappingExposure",R.toneMappingExposure),Ie.needsLights&&Sg(pn,Zs),Me&&B.fog===!0&&fe.refreshFogUniforms(pn,Me),fe.refreshMaterialUniforms(pn,B,be,ke,E.state.transmissionRenderTarget[T.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){const Gt=M;let un=0;for(const Ji of E.state.lightProbeGridArray)Ji.texture!==null&&(Gt.textures[un]=Ji.texture,Gt.min[un]=Ji.boundingBox.min,Gt.max[un]=Ji.boundingBox.max,Gt.resolution[un]=Ji.resolution,un++);for(const Ji in Gt)Gt[Ji].length=un;pn.probesSH.value=Gt.textures,pn.probesMin.value=Gt.min,pn.probesMax.value=Gt.max,pn.probesResolution.value=Gt.resolution}Rl.upload(O,Kf(Ie),pn,We)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Rl.upload(O,Kf(Ie),pn,We),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&vt.setValue(O,"center",H.center),vt.setValue(O,"modelViewMatrix",H.modelViewMatrix),vt.setValue(O,"normalMatrix",H.normalMatrix),vt.setValue(O,"modelMatrix",H.matrixWorld),B.uniformsGroups!==void 0){const Gt=B.uniformsGroups;for(let un=0,Ji=Gt.length;un<Ji;un++){const jf=Gt[un];Oe.update(jf,Mn),Oe.bind(jf,Mn)}}return Mn}function Sg(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function bg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(T,U,X){const B=ze.get(T);B.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),ze.get(T.texture).__webglTexture=U,ze.get(T.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:X,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){const X=ze.get(T);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,X=0){oe=T,q=U,z=X;let B=null,H=!1,Me=!1;if(T){const _e=ze.get(T);if(_e.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(O.FRAMEBUFFER,_e.__webglFramebuffer),ie.copy(T.viewport),Re.copy(T.scissor),Ge=T.scissorTest,ve.viewport(ie),ve.scissor(Re),ve.setScissorTest(Ge),$=-1;return}else if(_e.__webglFramebuffer===void 0)We.setupRenderTarget(T);else if(_e.__hasExternalTextures)We.rebindTextures(T,ze.get(T.texture).__webglTexture,ze.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ze=T.depthTexture;if(_e.__boundDepthTexture!==Ze){if(Ze!==null&&ze.has(Ze)&&(T.width!==Ze.image.width||T.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(T)}}const Ee=T.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(Me=!0);const Ne=ze.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ne[U])?B=Ne[U][X]:B=Ne[U],H=!0):T.samples>0&&We.useMultisampledRTT(T)===!1?B=ze.get(T).__webglMultisampledFramebuffer:Array.isArray(Ne)?B=Ne[X]:B=Ne,ie.copy(T.viewport),Re.copy(T.scissor),Ge=T.scissorTest}else ie.copy(He).multiplyScalar(be).floor(),Re.copy(tt).multiplyScalar(be).floor(),Ge=ct;if(X!==0&&(B=W),ve.bindFramebuffer(O.FRAMEBUFFER,B)&&ve.drawBuffers(T,B),ve.viewport(ie),ve.scissor(Re),ve.setScissorTest(Ge),H){const _e=ze.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,_e.__webglTexture,X)}else if(Me){const _e=U;for(let Ee=0;Ee<T.textures.length;Ee++){const Ne=ze.get(T.textures[Ee]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ee,Ne.__webglTexture,X,_e)}}else if(T!==null&&X!==0){const _e=ze.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_e.__webglTexture,X)}$=-1};function Jf(T){const U=ze.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=Ct.textureFormatReadable(T.format),U.__typeReadable=Ct.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,X,B,H,Me,Le,_e=0){if(!(T&&T.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=ze.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Le!==void 0&&(Ee=Ee[Le],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){ve.bindFramebuffer(O.FRAMEBUFFER,Ee);try{const Ne=T.textures[_e],Ze=Ne.format,pt=Ne.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_e);const Pe=Jf(Ne);if(Pe.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-B&&X>=0&&X<=T.height-H&&O.readPixels(U,X,B,H,he.convert(Ze),he.convert(pt),Me)}finally{const Ne=oe!==null?ze.get(oe).__webglFramebuffer:null;ve.bindFramebuffer(O.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(T,U,X,B,H,Me,Le,_e=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=ze.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Le!==void 0&&(Ee=Ee[Le],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(U>=0&&U<=T.width-B&&X>=0&&X<=T.height-H){ve.bindFramebuffer(O.FRAMEBUFFER,Ee);const Ne=T.textures[_e],Ze=Ne.format,pt=Ne.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_e);const Pe=Jf(Ne);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const mt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,mt),O.bufferData(O.PIXEL_PACK_BUFFER,Me.byteLength,O.STREAM_READ),O.readPixels(U,X,B,H,he.convert(Ze),he.convert(pt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const Jt=oe!==null?ze.get(oe).__webglFramebuffer:null;ve.bindFramebuffer(O.FRAMEBUFFER,Jt);const Pt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await h_(O,Pt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,mt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Me),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(mt),O.deleteSync(Pt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,X=0){const B=Math.pow(2,-X),H=Math.floor(T.image.width*B),Me=Math.floor(T.image.height*B),Le=U!==null?U.x:0,_e=U!==null?U.y:0;We.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,Le,_e,H,Me),ve.unbindTexture()},this.copyTextureToTexture=function(T,U,X=null,B=null,H=0,Me=0){let Le,_e,Ee,Ne,Ze,pt,Pe,mt,Jt;const Pt=T.isCompressedTexture?T.mipmaps[Me]:T.image;if(X!==null)Le=X.max.x-X.min.x,_e=X.max.y-X.min.y,Ee=X.isBox3?X.max.z-X.min.z:1,Ne=X.min.x,Ze=X.min.y,pt=X.isBox3?X.min.z:0;else{const vt=Math.pow(2,-H);Le=Math.floor(Pt.width*vt),_e=Math.floor(Pt.height*vt),T.isDataArrayTexture?Ee=Pt.depth:T.isData3DTexture?Ee=Math.floor(Pt.depth*vt):Ee=1,Ne=0,Ze=0,pt=0}B!==null?(Pe=B.x,mt=B.y,Jt=B.z):(Pe=0,mt=0,Jt=0);const Lt=he.convert(U.format),xn=he.convert(U.type);let Ie;U.isData3DTexture?(We.setTexture3D(U,0),Ie=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(We.setTexture2DArray(U,0),Ie=O.TEXTURE_2D_ARRAY):(We.setTexture2D(U,0),Ie=O.TEXTURE_2D),ve.activeTexture(O.TEXTURE0),ve.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),ve.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ve.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);const wn=ve.getParameter(O.UNPACK_ROW_LENGTH),yt=ve.getParameter(O.UNPACK_IMAGE_HEIGHT),qs=ve.getParameter(O.UNPACK_SKIP_PIXELS),Mn=ve.getParameter(O.UNPACK_SKIP_ROWS),Da=ve.getParameter(O.UNPACK_SKIP_IMAGES);ve.pixelStorei(O.UNPACK_ROW_LENGTH,Pt.width),ve.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Pt.height),ve.pixelStorei(O.UNPACK_SKIP_PIXELS,Ne),ve.pixelStorei(O.UNPACK_SKIP_ROWS,Ze),ve.pixelStorei(O.UNPACK_SKIP_IMAGES,pt);const Ms=T.isDataArrayTexture||T.isData3DTexture,Zs=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){const vt=ze.get(T),pn=ze.get(U),ci=ze.get(vt.__renderTarget),Gt=ze.get(pn.__renderTarget);ve.bindFramebuffer(O.READ_FRAMEBUFFER,ci.__webglFramebuffer),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let un=0;un<Ee;un++)Ms&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ze.get(T).__webglTexture,H,pt+un),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ze.get(U).__webglTexture,Me,Jt+un)),O.blitFramebuffer(Ne,Ze,Ne+Le,Ze+_e,Pe,mt,Pe+Le,mt+_e,O.DEPTH_BUFFER_BIT,O.NEAREST);ve.bindFramebuffer(O.READ_FRAMEBUFFER,null),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||ze.has(T)){const vt=ze.get(T),pn=ze.get(U);ve.bindFramebuffer(O.READ_FRAMEBUFFER,P),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,V);for(let ci=0;ci<Ee;ci++)Ms?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,vt.__webglTexture,H,pt+ci):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,vt.__webglTexture,H),Zs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,pn.__webglTexture,Me,Jt+ci):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,pn.__webglTexture,Me),H!==0?O.blitFramebuffer(Ne,Ze,Ne+Le,Ze+_e,Pe,mt,Pe+Le,mt+_e,O.COLOR_BUFFER_BIT,O.NEAREST):Zs?O.copyTexSubImage3D(Ie,Me,Pe,mt,Jt+ci,Ne,Ze,Le,_e):O.copyTexSubImage2D(Ie,Me,Pe,mt,Ne,Ze,Le,_e);ve.bindFramebuffer(O.READ_FRAMEBUFFER,null),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Zs?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Ie,Me,Pe,mt,Jt,Le,_e,Ee,Lt,xn,Pt.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Ie,Me,Pe,mt,Jt,Le,_e,Ee,Lt,Pt.data):O.texSubImage3D(Ie,Me,Pe,mt,Jt,Le,_e,Ee,Lt,xn,Pt):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Me,Pe,mt,Le,_e,Lt,xn,Pt.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Me,Pe,mt,Pt.width,Pt.height,Lt,Pt.data):O.texSubImage2D(O.TEXTURE_2D,Me,Pe,mt,Le,_e,Lt,xn,Pt);ve.pixelStorei(O.UNPACK_ROW_LENGTH,wn),ve.pixelStorei(O.UNPACK_IMAGE_HEIGHT,yt),ve.pixelStorei(O.UNPACK_SKIP_PIXELS,qs),ve.pixelStorei(O.UNPACK_SKIP_ROWS,Mn),ve.pixelStorei(O.UNPACK_SKIP_IMAGES,Da),Me===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Ie),ve.unbindTexture()},this.initRenderTarget=function(T){ze.get(T).__webglFramebuffer===void 0&&We.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?We.setTextureCube(T,0):T.isData3DTexture?We.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?We.setTexture2DArray(T,0):We.setTexture2D(T,0),ve.unbindTexture()},this.resetState=function(){q=0,z=0,oe=null,ve.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}function Xs(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Yt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=yp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);const p=yp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function yp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new Wt(o,t,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){const _=h.getComponent(f,p);a.setComponent(f+u,p,_)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Sp(i,e){if(e===Jg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===uu||e===U0){let t=i.getIndex();if(t===null){const r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===uu)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function vS(i){const e=new Map,t=new Map,n=i.clone();return Em(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Em(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Em(i.children[n],e.children[n],t)}class xS extends fo{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new TS(t)}),this.register(function(t){return new wS(t)}),this.register(function(t){return new ES(t)}),this.register(function(t){return new US(t)}),this.register(function(t){return new OS(t)}),this.register(function(t){return new FS(t)}),this.register(function(t){return new RS(t)}),this.register(function(t){return new CS(t)}),this.register(function(t){return new LS(t)}),this.register(function(t){return new PS(t)}),this.register(function(t){return new bS(t)}),this.register(function(t){return new IS(t)}),this.register(function(t){return new AS(t)}),this.register(function(t){return new DS(t)}),this.register(function(t){return new NS(t)}),this.register(function(t){return new yS(t)}),this.register(function(t){return new bp(t,st.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new bp(t,st.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new kS(t)})}load(e,t,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=qo.extractUrlBase(e);o=qo.resolveURL(c,this.path)}else o=qo.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new fm(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Am){try{o[st.KHR_BINARY_GLTF]=new BS(e)}catch(u){s&&s(u);return}r=JSON.parse(o[st.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new JS(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case st.KHR_MATERIALS_UNLIT:o[u]=new SS;break;case st.KHR_DRACO_MESH_COMPRESSION:o[u]=new zS(r,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:o[u]=new GS;break;case st.KHR_MESH_QUANTIZATION:o[u]=new HS;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function MS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Xt(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class yS{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new j(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Qn);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new pm(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ax(h),c.distance=u;break;case"spot":c=new rx(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Di(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class SS{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return on}extendParams(e,t,n){const s=[];e.color=new j(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Qn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,It))}return Promise.all(s)}}class bS{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Xt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class TS{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){const n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ce(r,r)}return Promise.all(s)}}class wS{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){const n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class ES{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){const n=Xt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class AS{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){const n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class RS{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){const n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new j(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Qn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,It)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class CS{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){const n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class LS{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){const n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new j().setRGB(r[0],r[1],r[2],Qn),Promise.all(s)}}class PS{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){const n=Xt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class IS{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){const n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new j().setRGB(r[0],r[1],r[2],Qn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,It)),Promise.all(s)}}class NS{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){const n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class DS{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Xt(this.parser,e,this.name)!==null?Ri:null}extendMaterialParams(e,t){const n=Xt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class US{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class OS{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}}class FS{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}}class bp{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}}class kS{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==ii.TRIANGLES&&c.mode!==ii.TRIANGLE_STRIP&&c.mode!==ii.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const p of u){const _=new Ve,m=new N,g=new Bt,v=new N(1,1,1),y=new to(p.geometry,p.material,f);for(let w=0;w<f;w++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,w),l.SCALE&&v.fromBufferAttribute(l.SCALE,w),y.setMatrixAt(w,_.compose(m,g,v));let M=null;for(const w in l)if(w==="_COLOR_0"){const E=l[w];y.instanceColor=new eo(E.array,E.itemSize,E.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(M===null){const x=y.geometry;M=new Yt,M.name=x.name;for(const b in x.attributes)M.setAttribute(b,x.attributes[b]);for(const b in x.morphAttributes)M.morphAttributes[b]=x.morphAttributes[b];x.index!==null&&M.setIndex(x.index),M.morphTargetsRelative=x.morphTargetsRelative;for(const b of x.groups)M.addGroup(b.start,b.count,b.materialIndex);x.boundingBox!==null&&(M.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(M.boundingSphere=x.boundingSphere.clone()),M.drawRange.start=x.drawRange.start,M.drawRange.count=x.drawRange.count,M.userData=Object.assign({},x.userData),y.geometry=M}const E=l[w];M.setAttribute(w,new eo(E.array,E.itemSize,E.normalized))}zt.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const Am="glTF",Lo=12,Tp={JSON:1313821514,BIN:5130562};class BS{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Lo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Am)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Lo,r=new DataView(e,Lo);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===Tp.JSON){const c=new Uint8Array(e,Lo+o,a);this.content=n.decode(c)}else if(l===Tp.BIN){const c=Lo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class zS{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=vu[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=vu[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[e.attributes[h]],d=Hr[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(const p in d.attributes){const _=d.attributes[p],m=l[p];m!==void 0&&(_.normalized=m)}u(d)},a,c,Qn,f)})})}}class GS{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class HS{constructor(){this.name=st.KHR_MESH_QUANTIZATION}}class Rm extends co{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*c,_=p-c,m=-2*d+3*f,g=d-f,v=1-m,y=g-f+u;for(let M=0;M!==a;M++){const w=o[_+M+a],E=o[_+M+l]*h,x=o[p+M+a],b=o[p+M]*h;r[M]=v*w+y*E+m*x+g*b}return r}}const VS=new Bt;class WS extends Rm{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return VS.fromArray(r).normalize().toArray(r),r}}const ii={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Hr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},wp={9728:rn,9729:_n,9984:R0,9985:bl,9986:Oo,9987:Hi},Ep={33071:Gi,33648:Hl,10497:Qr},mh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},vu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Es={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},XS={CUBICSPLINE:void 0,LINEAR:aa,STEP:oa},gh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $S(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ff({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ks})),i.DefaultMaterial}function js(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Di(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function qS(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function ZS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function YS(i){let e;const t=i.extensions&&i.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+_h(t.attributes):e=i.indices+":"+_h(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+_h(i.targets[n]);return e}function _h(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function xu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function KS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const QS=new Ve;class JS{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new MS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new ro(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new cx(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new fm(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return js(r,a,s),Di(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(qo.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=mh[s.type],a=Hr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Wt(c,o,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=mh[s.type],c=Hr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let _,m;if(d&&d!==u){const g=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count;let y=t.cache.get(v);y||(_=new c(a,g*d,s.count*d/h),y=new V_(_,d/h),t.cache.add(v,y)),m=new ju(y,l,f%d/h,p)}else a===null?_=new c(s.count*l):_=new c(a,f,s.count*l),m=new Wt(_,l,p);if(s.sparse!==void 0){const g=mh.SCALAR,v=Hr[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,w=new v(o[1],y,s.sparse.count*g),E=new c(o[2],M,s.sparse.count*l);a!==null&&(m=new Wt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,b=w.length;x<b;x++){const C=w[x];if(m.setX(C,E[x*l]),l>=2&&m.setY(C,E[x*l+1]),l>=3&&m.setZ(C,E[x*l+2]),l>=4&&m.setW(C,E[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return h.magFilter=wp[f.magFilter]||_n,h.minFilter=wp[f.minFilter]||Hi,h.wrapS=Ep[f.wrapS]||Qr,h.wrapT=Ep[f.wrapT]||Qr,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==rn&&h.minFilter!==_n,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const o=s.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;const d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let _=d;t.isImageBitmapLoader===!0&&(_=function(m){const g=new an(m);g.needsUpdate=!0,d(g)}),t.load(qo.resolveURL(f,r.path),_,void 0,p)})})}const u=h.then(function(f){return c===!0&&a.revokeObjectURL(l),Di(f,o),f.userData.mimeType=o.mimeType||KS(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[st.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new K0,Ti.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Y0,Ti.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ff}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[st.KHR_MATERIALS_UNLIT]){const u=s[st.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new j(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Qn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,It)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=_i);const h=r.alphaMode||gh.OPAQUE;if(h===gh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===gh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==on&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ce(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==on&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==on){const u=r.emissiveFactor;a.emissive=new j().setRGB(u[0],u[1],u[2],Qn)}return r.emissiveTexture!==void 0&&o!==on&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,It)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),Di(u,r),t.associations.set(u,{materials:e}),r.extensions&&js(s,u,r),u})}createUniqueName(e){const t=bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Ap(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=YS(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[st.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Ap(new Yt,c,t),c.mode===ii.TRIANGLE_STRIP?f=f.then(d=>Sp(d,U0)):c.mode===ii.TRIANGLE_FAN&&(f=f.then(d=>Sp(d,uu))),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?$S(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){const _=h[d],m=o[d];let g;const v=c[d];if(m.mode===ii.TRIANGLES||m.mode===ii.TRIANGLE_STRIP||m.mode===ii.TRIANGLE_FAN||m.mode===void 0){const y=r.isSkinnedMesh===!0,M=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");y&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=y&&M?new Y_(_,v):new Rt(_,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===ii.LINES)g=new j_(_,v);else if(m.mode===ii.LINE_STRIP)g=new sf(_,v);else if(m.mode===ii.LINE_LOOP)g=new ev(_,v);else if(m.mode===ii.POINTS)g=new tv(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&ZS(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Di(g,r),m.extensions&&js(s,g,m),t.assignFinalMaterial(g),u.push(g)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&js(s,u[0],r),u[0];const f=new Si;r.extensions&&js(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Zn(et.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Aa(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Di(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const f=new Ve;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new tf(a,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){const d=s.channels[u],p=s.samplers[d.sampler],_=d.target,m=_.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],p=u[2],_=u[3],m=u[4],g=[];for(let y=0,M=f.length;y<M;y++){const w=f[y],E=d[y],x=p[y],b=_[y],C=m[y];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();const R=n._createAnimationTracks(w,E,x,b,C);if(R)for(let D=0;D<R.length;D++)g.push(R[D])}const v=new Jl(r,void 0,g);return Di(v,s),v})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,QS)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){const d=h.userData.pivot,p=u[0];h.pivot=new N().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Z0:c.length>1?h=new Si:c.length===1?h=c[0]:h=new zt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Di(h,r),r.extensions&&js(n,h,r),r.matrix!==void 0){const u=new Ve;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Si;n.name&&(r.name=s.createUniqueName(n.name)),Di(r,n),n.extensions&&js(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){const f=l[h];f.parent!==null?r.add(vS(f)):r.add(f)}const c=h=>{const u=new Map;for(const[f,d]of s.associations)(f instanceof Ti||f instanceof an)&&u.set(f,d);return h.traverse(f=>{const d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Es[r.path]===Es.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(Es[r.path]){case Es.weights:h=ma;break;case Es.rotation:h=ga;break;case Es.translation:case Es.scale:h=Ql;break;default:n.itemSize===1?h=ma:h=Ql;break}const u=s.interpolation!==void 0?XS[s.interpolation]:aa,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){const _=new h(l[d]+"."+Es[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=xu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof ga?WS:Rm;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function jS(i,e,t){const n=e.attributes,s=new Yi;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),a.normalized){const h=xu(Hr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new N,l=new N;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const _=xu(Hr[f.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new Ki;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Ap(i,e,t){const n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(const o in n){const a=vu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ft.workingColorSpace!==Qn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ft.workingColorSpace}" not supported.`),Di(i,e),jS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?qS(i,e.targets,t):i})}const Cm=""+new URL("luna-Dat4Ef9a.glb",import.meta.url).href,eb=""+new URL("luna-faces-CRXyAaOR.webp",import.meta.url).href,tb=""+new URL("ember-5j5JS7tI.glb",import.meta.url).href,nb=""+new URL("ember-faces-B5yPam1n.webp",import.meta.url).href,ib=""+new URL("fern-BpZbNrdY.glb",import.meta.url).href,sb=""+new URL("fern-faces-By--Fqlz.webp",import.meta.url).href,rr="#241129",Rp="#c99a4a",Lm="#7f5a1d",hl="#ffe9a8",vh="#f3c25e",cs=(i,e,t,n,s=0)=>`<path transform="rotate(${s} ${i} ${e})" d="M${i} ${e-4*t}Q${i+t*.9} ${e-t*.9} ${i+4*t} ${e}Q${i+t*.9} ${e+t*.9} ${i} ${e+4*t}Q${i-t*.9} ${e+t*.9} ${i-4*t} ${e}Q${i-t*.9} ${e-t*.9} ${i} ${e-4*t}Z" fill="${n}" stroke="${rr}" stroke-width=".9"/>`,rb=`<svg viewBox="0 0 64 64" aria-hidden="true">
<defs>
<linearGradient id="luna-moon" x1="10" y1="6" x2="44" y2="56" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="${hl}"/><stop offset=".55" stop-color="${vh}"/><stop offset="1" stop-color="${Lm}"/>
</linearGradient>
<radialGradient id="luna-halo" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(26 30) scale(22)">
<stop offset="0" stop-color="#8a63c9" stop-opacity=".32"/><stop offset="1" stop-color="#8a63c9" stop-opacity="0"/>
</radialGradient>
</defs>
<circle cx="24" cy="36" r="22" fill="url(#luna-halo)"/>
<g transform="translate(3 9) scale(1.95)" stroke-linejoin="round">
<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" fill="url(#luna-moon)" stroke="${rr}" stroke-width="1.1"/>
<path d="M12.1 4.2A7 7 0 0 0 10.2 17.7 9 9 0 0 1 9.4 5 8.9 8.9 0 0 1 12.1 4.2Z" fill="${hl}" opacity=".8"/>
</g>
${cs(48,12,5,hl,-10)}
${cs(48,12,2.5,"#fff6da",-10)}
${cs(14,52,2.6,vh,8)}
${cs(52,34,1.8,hl,16)}
${cs(11,14,1.4,vh,0)}
</svg>`,ob="#4a3417",xh="#211725",Cp="#9c2d1f",ul="#ef7a2c",er="#ffd872",ab="#ffb14d",lb=`<svg viewBox="0 0 64 64" aria-hidden="true">
<defs>
<radialGradient id="ember-blaze" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32 34) scale(27)">
<stop offset="0" stop-color="${er}"/><stop offset=".45" stop-color="${ul}"/><stop offset="1" stop-color="${Cp}" stop-opacity="0"/>
</radialGradient>
<linearGradient id="ember-brass" x1="18" y1="20" x2="46" y2="54" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="${Rp}"/><stop offset="1" stop-color="${ob}"/>
</linearGradient>
</defs>
<circle cx="32" cy="34" r="25" fill="url(#ember-blaze)"/>
<path d="M13 19C9 25 13 31 11 37C19 33 20 23 13 19Z" fill="${ul}" stroke="${rr}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M14 23C12 27 14 31 13 35C17 32 18 25 14 23Z" fill="${er}"/>
<path d="M51 19C55 25 51 31 53 37C45 33 44 23 51 19Z" fill="${ul}" stroke="${rr}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M50 23C52 27 50 31 51 35C47 32 46 25 50 23Z" fill="${er}"/>
<g stroke="${rr}" stroke-width="2.4" stroke-linejoin="round">
<path d="M24 24L21 20L24 17H40L43 20L40 24Z" fill="${xh}"/>
<path d="M22 24H42L45 29L40 31H24L19 29Z" fill="url(#ember-brass)"/>
<path d="M24 31H40L38 48H26Z" fill="${xh}"/>
<path d="M27 34H37L35.5 45H28.5Z" fill="${ab}" stroke="${Cp}" stroke-width="1.4"/>
<path d="M24 48H40L38 54H26Z" fill="url(#ember-brass)"/>
<path d="M28 54H36L34 58H30Z" fill="${xh}"/>
</g>
<path d="M30 36H34L33 43H31Z" fill="${er}"/>
<path d="M32 5C29 10 35 13 32 18C37 15 36 9 32 5Z" fill="${ul}" stroke="${rr}" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M32 9C31 12 34 13 33 16C35 14 35 11 32 9Z" fill="${er}"/>
<circle cx="32" cy="12" r="2" fill="${Rp}" stroke="${rr}" stroke-width="1.3"/>
${cs(50,14,2,er,10)}
${cs(12,44,1.6,er,-6)}
</svg>`,cb="#fdf6e4",hb="#e7d6ab",ub="#9c7a4a",Po="#1c4d31",fb="#6fbf7f",db=`<svg viewBox="0 0 64 64" aria-hidden="true">
<defs>
<linearGradient id="fern-petal" x1="18" y1="18" x2="40" y2="40" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="${hb}"/>
</linearGradient>
<linearGradient id="fern-leaf" x1="18" y1="28" x2="42" y2="58" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="${fb}"/><stop offset="1" stop-color="${Po}"/>
</linearGradient>
<radialGradient id="fern-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(30 26) scale(22)">
<stop offset="0" stop-color="#ffe9c4" stop-opacity=".4"/><stop offset="1" stop-color="#ffe9c4" stop-opacity="0"/>
</radialGradient>
</defs>
<circle cx="30" cy="30" r="23" fill="url(#fern-glow)"/>
<path d="M28 54C20 59 9 62 6 61C11 58 13 51 12 44C11 36 16 29 23 30C30 31 32 39 27 44C24 47 20 46 20 42"
  fill="none" stroke="url(#fern-leaf)" stroke-width="3.6" stroke-linecap="round"/>
<path d="M18 42C14 45 8 46 4 43C9 44 14 41 17 37Z" fill="url(#fern-leaf)" stroke="${Po}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M13 53C9 57 3 58 0 55C5 56 10 53 12 49Z" fill="url(#fern-leaf)" stroke="${Po}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M30 11L28 6L25 9ZM30 11L32 5L35 9Z" fill="${Po}" stroke="${Po}" stroke-width="1.4" stroke-linejoin="round"/>
<g stroke="${ub}" stroke-width="2.1" stroke-linejoin="round">
<path d="M30 10C25 10 21 15 19 22C17 29 14 33 13 37C12 41 16 43 20 40C22 44 26 47 30 47C34 47 38 44 40 40C44 43 48 41 47 37C46 33 43 29 41 22C39 15 35 10 30 10Z" fill="url(#fern-petal)"/>
<path d="M13 37C18 35 24 34 30 34C36 34 42 35 47 37C44 40 38 43 34 43C33 43 32 41 30 41C28 41 27 43 26 43C22 43 16 40 13 37Z" fill="${cb}" opacity=".9"/>
<path d="M30 10V47M24 15C20 23 18 31 20 40M36 15C40 23 42 31 40 40" stroke-width="1" opacity=".6"/>
</g>
<path d="M13 37Q30 44 47 37" fill="none" stroke="${Lm}" stroke-width=".9" opacity=".55"/>
${cs(47,13,1.9,"#fff4da",8)}
${cs(13,16,1.5,"#fff4da",-10)}
</svg>`,pb={luna:rb,ember:lb,fern:db},mb=""+new URL("nightwood-DkpIQiZ4.webp",import.meta.url).href,gb=""+new URL("moonveil-BgGzUB1B.webp",import.meta.url).href,_b=[[9.4,1.2],[11.2,11.4],[6.5,6.7],[-5.4,14.9],[-9.4,-1.8],[-12.5,-11.6],[-5.9,-7.1],[13.1,-12.2]],vb="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='384'%20height='600'%20viewBox='0%200%20384%20600'%3e%3cdefs%3e%3clinearGradient%20id='sky'%20x2='0'%20y2='1'%3e%3cstop%20stop-color='%23231d48'/%3e%3cstop%20offset='.41'%20stop-color='%23596392'/%3e%3cstop%20offset='.74'%20stop-color='%23826394'/%3e%3cstop%20offset='1'%20stop-color='%23e0a071'/%3e%3c/linearGradient%3e%3clinearGradient%20id='glass'%20x2='0'%20y2='1'%3e%3cstop%20stop-color='%238187d7'/%3e%3cstop%20offset='1'%20stop-color='%233a417e'/%3e%3c/linearGradient%3e%3cradialGradient%20id='light'%3e%3cstop%20stop-color='%23fbd49d'/%3e%3cstop%20offset='.25'%20stop-color='%23d3a3a1'/%3e%3cstop%20offset='.7'%20stop-color='%235e5b93'/%3e%3cstop%20offset='1'%20stop-color='%2323244b'/%3e%3c/radialGradient%3e%3cg%20id='lobe'%20stroke='%23262045'%20stroke-linejoin='round'%3e%3cpath%20d='M0%200Q-59%20-90%200%20-128Q59%20-90%200%200Z'%20fill='url(%23glass)'%20stroke-width='6'/%3e%3cpath%20d='M0%20-46L-19%20-88L0%20-118L19%20-88Z'%20fill='%239699d6'%20stroke-width='4'/%3e%3cpath%20d='M0%20-105L8%20-88L0%20-69L-8%20-88Z'%20fill='%23ffc887'%20stroke-width='2'/%3e%3cpath%20d='M29%20-108L36%20-142L49%20-102L31%20-69Z'%20fill='%238772a9'%20stroke-width='5'/%3e%3c/g%3e%3cg%20id='lightning'%20stroke='%23302046'%20stroke-width='6'%3e%3cpath%20d='M0%2014L36%20102L0%20205L-36%20102Z'%20fill='%23826195'/%3e%3cpath%20d='M0%2050L21%20102L0%20156L-21%20102Z'%20fill='%23b7798e'/%3e%3cpath%20d='M0%2066L6%2096L18%20102L6%20108L0%20136L-6%20108L-18%20102L-6%2096Z'%20fill='%23ffd78b'%20stroke='none'/%3e%3c/g%3e%3cg%20id='half'%20stroke='%2330243f'%20stroke-width='9'%20fill='none'%3e%3cpath%20d='M192%2040Q22%20129%2022%20293V600M192%202Q7%20111%207%20280V600'/%3e%3cpath%20d='M202%2070Q40%20139%2040%20282V600'%20stroke='%23cc9867'%20stroke-width='4'/%3e%3cpath%20d='M104%20218V600M42%20276L115%20377L192%20492M42%20398L115%20481L192%20563M40%20504L104%20579L165%20520L104%20458L42%20534'/%3e%3cpath%20d='M49%20207L80%20130L115%20203L78%20267Z'%20fill='%239d769e'/%3e%3cpath%20d='M81%20167L94%20202L81%20230L67%20201Z'%20fill='%23f8b667'%20stroke-width='4'/%3e%3cuse%20href='%23lightning'%20transform='translate(70%20365)%20scale(.82)'/%3e%3cuse%20href='%23lightning'%20transform='translate(149%20399)%20scale(.92)'/%3e%3c/g%3e%3c/defs%3e%3crect%20width='384'%20height='600'%20fill='url(%23sky)'/%3e%3cuse%20href='%23half'/%3e%3cuse%20href='%23half'%20transform='translate(384)%20scale(-1%201)'/%3e%3cpath%20d='M192%2015L238%2093L192%20151L146%2093Z'%20fill='%236866a6'%20stroke='%23211b3d'%20stroke-width='8'/%3e%3cpath%20d='M192%2036L201%2076L221%2088L201%2098L192%20137L183%2098L163%2088L183%2076Z'%20fill='%23ffdeae'/%3e%3cg%20transform='translate(192%20261)'%3e%3ccircle%20r='145'%20fill='%23191634'%20stroke='%23e0a160'%20stroke-width='6'/%3e%3ccircle%20r='137'%20fill='url(%23light)'%20stroke='%234d3a69'%20stroke-width='6'/%3e%3cuse%20href='%23lobe'/%3e%3cuse%20href='%23lobe'%20transform='rotate(30)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(60)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(90)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(120)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(150)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(180)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(210)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(240)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(270)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(300)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(330)'/%3e%3ccircle%20r='63'%20fill='%23332052'%20stroke='%2316142c'%20stroke-width='9'/%3e%3ccircle%20r='57'%20fill='none'%20stroke='%23ce9d71'%20stroke-width='4'/%3e%3cpath%20d='M0%20-47A47%2047%200%201%200%2044%2018C-10%2046%20-48%20-18%200%20-47Z'%20fill='%23ffcc7b'/%3e%3cpath%20d='M21%20-40L27%20-20L45%20-13L27%20-8L21%2014L16%20-8L-2%20-13L16%20-20Z'%20fill='%23ffefad'/%3e%3c/g%3e%3cpath%20d='M192%20403V600M0%20583H384'%20stroke='%23302046'%20stroke-width='10'/%3e%3c/svg%3e",_a=3900,xi=240,ec=1.34,va=1.45,xa=1.18,Dn=1.12,oo=.54,Fi=1.2,vf=.29,Pm=vf+.16,Lp=2.4,Ec=1.15,xb=[["seals","charge"],["wheel","charge","seals"],["charge","wheel","seals","wheel"]];class Pp{phase=1;transition=0;pattern="approach";age=0;casts=0;sequence=0;cooldown=1.6;hitByCharge=!1;seals=Array.from({length:6},()=>({x:0,z:0}));sealTime=0;sealBurst=-1/0;embers=Array.from({length:18},()=>({x:0,z:0,vx:0,vz:0,active:!1}));lane={x:0,z:0,dx:0,dz:0};wheelAngle=0;wheelCount=0;prepare(e,t,n,s){const r=xb[this.phase-1];if(this.pattern=r[this.sequence++%r.length],this.casts++,this.age=0,e.launchX=e.x,e.launchZ=e.z,this.pattern==="seals"){this.sealTime=va;const o=Math.atan2(-n,-t);for(let a=0;a<this.seals.length;a++){const l=o+a*Math.PI/3;this.seals[a].x=t+(a?Math.cos(l)*3.9:0),this.seals[a].z=n+(a?Math.sin(l)*3.9:0)}}else if(this.pattern==="charge"){this.hitByCharge=!1;const o=this.lane;o.x=e.x,o.z=e.z;const a=Math.atan2(n-e.z,t-e.x),l=t+Math.cos(a)*3.3,c=n+Math.sin(a)*3.3;o.dx=Math.max(-s,Math.min(s,l))-e.x,o.dz=Math.max(-s,Math.min(s,c))-e.z}else{const o=Math.atan2(n-e.z,t-e.x),a=this.phase===2?14:18;this.wheelAngle=o,this.wheelCount=a;const l=this.phase===2?5.2:6.1;for(let c=0;c<a;c++){const h=this.embers[c],u=o+c*Math.PI*2/a;h.x=e.x,h.z=e.z,h.vx=Math.cos(u)*l,h.vz=Math.sin(u)*l,h.active=c!==2&&c!==a-2}}}rest(){this.pattern="approach",this.cooldown=this.phase===3?1.05:1.55,this.age=0}update(e,t,n,s,r,o){const a=e.hp>_a*2/3?1:e.hp>_a/3?2:3;if(this.phase!==a){this.phase=a,this.transition=Ec,this.sequence=0,this.sealTime=0;for(const u of this.embers)u.active=!1;this.rest(),this.cooldown=.2}if(this.transition>0)return this.transition=Math.max(0,this.transition-s),null;this.age+=s;const l=t-e.x,c=n-e.z,h=Math.hypot(l,c);if(this.pattern==="approach"){if(this.cooldown-=s,h>3.15){const u=Math.min(11,2.6+Math.max(0,h-3.8)*2.65);e.x+=s*u*l/h,e.z+=s*u*c/h}this.cooldown<=0&&h<=6.1&&this.prepare(e,t,n,o)}else if(this.pattern==="seals"){if(this.sealTime=Math.max(0,va-this.age),!this.sealTime){this.sealBurst=r,this.rest();for(const u of this.seals)if((u.x-t)**2+(u.z-n)**2<ec**2)return"Royal barrage"}}else if(this.pattern==="charge"){if(this.age<Dn)return null;const u=Math.min(1,(this.age-Dn)/oo),f=this.lane;return e.x=f.x+u*f.dx,e.z=f.z+u*f.dz,u===1&&this.rest(),!this.hitByCharge&&(e.x-t)**2+(e.z-n)**2<xa**2?(this.hitByCharge=!0,"Royal charge"):null}else if(this.age>=Fi){let u=!1;for(const f of this.embers)f.active&&(f.x+=f.vx*s,f.z+=f.vz*s,(f.x-t)**2+(f.z-n)**2<Pm**2&&(f.active=!1,u=!0));if(this.age>=Fi+2.46){for(const f of this.embers)f.active=!1;this.rest()}if(u)return"Cinder wheel"}return h<xa?"Hollow King":null}}const Ac=300,Im=2.5,nt=1/60,Et=18,Wn=384,Mu=.29,Zo=40,Cl=2.2,Ls=90,tc=30,Mb=.32,yu=1.75,yb=5.6,mn={slice:["Crescent Slice","Replace the third bolt with a wide, piercing slice.",1],volley:["Split Star","Add two angled shots to every bolt cast.",2],pierce:["Ghostlight","Each bolt passes through one more enemy.",3],force:["Starfire","Add 8 damage to bolts, slices and Starfall.",4],magnet:["Moonpull","Attract crystals from 2 units farther away.",3],boots:["Nightstep","Gain 10% of base movement speed.",3],ricochet:["Star Skip","Bolts jump to a nearby enemy after their last hit.",2],return:["Moonrise","Your slice returns to you, striking enemies again.",1],meteor:["Starfall","Every third cast marks the target’s ground for a delayed star strike.",1],ward:["Rose Ward","Restore 25 HP and block one hit.",5],eclipse:["Eclipse","Catch a returning slice to spin twin blades around you.",1],loom:["Star Loom","Bend volleys inward and chain lightning through the pack.",1],nova:["Supernova","Starfall pulls enemies in, then explodes a second time.",1]},Ip=Object.keys(mn),Un={eclipse:["slice","return"],loom:["volley","pierce"],nova:["meteor","force"]},nc=Object.keys(Un),xf=7,Su=2.55,Ll=1.28,bu=4.45,or=1.18,Nm=.46,Np=.21,Dp=16,fl=xi-10,Mf=96,bn=3,ic=1.2,Dm=1.45,Yo=.22,kr=.72,Um=2.25,St=4,dn=5,Tn=6,sc=.83,rc=.72,yf=1.45,Om=.68,Fm=.34,oc=.57,Tu=1.1,dl=8.8,pl=12,As=[.39,.34,.61,1.05,.55,.42,.52],km=.13,Bm=1.12,zm=2,Sb=Bm*zm-As[1]-km,Gm=Array.from({length:17},(i,e)=>e-8).filter(i=>Math.abs(i)>=zm).map(i=>i*Bm),bb=[18,12,60,_a,104,58,156],Tb=[1.26,2.68,.91,0,2.04,1.58,1.2],wb=["Wisp","Bat","Pumpkin knight","Hollow King","Briar ram","Thorn archer","Bell cantor"],Eb=[[32,St],[49,St],[65,dn],[77,dn,St],[96,Tn],[107,dn,dn],[123,St,Tn],[133,St,St],[151,dn,Tn],[160,St,dn],[171,St,St],[185,dn,dn,Tn],[195,St,dn,St],[203,Tn,St],[215,St,dn,Tn],[222,St,St]],Up=[24,54,84,114,147,178,208,225],Mh=[12,15,25],Hm=1.6,rs=Math.ceil(2*Et/Hm)+1;function Ii(i){return Math.max(0,Math.min(rs-1,Math.floor((i+Et)/Hm)))}function ei(i){return Math.min(Et,Math.max(-Et,i))}class Ab{x=0;z=0;kind=0;hp=0;hit=0;dying=0;pushX=0;pushZ=0;next=-1;warning=0;markX=0;markZ=0;launchX=0;launchZ=0;burst=-1/0;cooldown=0;flight=0;intent=0;dash=0;released=-1/0;silenced=-1/0;originX=0;originZ=0;aimX=0;aimZ=0}class Rb{trailX=new Float32Array(12);trailZ=new Float32Array(12);samples=0;retired=-1/0;heading=0;launchX=0;launchZ=0;anchored=!1;struck=new Uint8Array(Wn);pierces=0;skips=0;returning=!1;guided=!1;woven=!1;flare=!1;seed=!1;conduct=!1;aimX=0;aimZ=0;x=0;z=0;angle=0;age=0;kind="bolt";id=0}class Cb{kind="bolt";count=1;angle=0;x=0;z=0;amount=0;age=1;killed=!1}class Lb{witch="luna";flare={x:0,z:0,age:1/0};blooms=Array.from({length:2},()=>({x:0,z:0,ticks:Ls}));crystals=[];choices=[];ranks={slice:0,volley:0,pierce:0,force:0,magnet:0,boots:0,ward:0,ricochet:0,return:0,meteor:0,eclipse:0,loom:0,nova:0};evolution;evolvedAt=-1/0;focus;seenThisCycle=new Set;orbit={age:1/0,angle:0,x:0,z:0};cut=new Uint8Array(Wn);links=Array.from({length:5},()=>({x:0,z:0,toX:0,toZ:0,age:1/0}));linked=new Uint8Array(Wn);crown=new Pp;nextChoice=0;boss;bossDefeated=!1;surge=0;flightDirection=0;flightGap=0;flightOrigin=0;flightWarning=0;nextSurge=0;nextCourt=0;nextIntent=0;thorns=Array.from({length:8},()=>({x:0,z:0,vx:0,vz:0,life:0}));signal=0;signalKind=0;introduction=0;introducedAt=-1/0;sweepTime=0;star={x:0,z:0,age:1/0,nova:!1};grace=0;triumph=0;lastWound="";lastCast;collected=0;hits=0;shields=0;level=1;xp=0;get required(){return this.level===Dp?0:3+(this.level-1)*5}foes=Array.from({length:Wn},()=>new Ab);shots=Array.from({length:16},()=>new Rb);impacts=Array.from({length:96},()=>new Cb);heads=new Int16Array(rs*rs);impactIndex=0;serial=0;spawnCredit=0;target;seed=0;tick=0;hp=100;x=0;z=0;kills=0;hurt=0;angle=0;moving=!1;casting=!1;get time(){return this.tick*nt}get releaseIn(){return Mh[this.attack]-this.tick%Zo}get attack(){return Math.floor(this.tick/Zo)%3}get ended(){return this.bossDefeated?this.triumph>=Im:this.hp===0||this.tick>=Ac*60}reset(e,t="luna"){this.witch=t,this.flare.age=1/0;for(const n of this.blooms)n.ticks=Ls;this.seed=e,this.star.nova=!1,this.focus=this.evolution=void 0,this.seenThisCycle.clear(),this.evolvedAt=-1/0,this.orbit.age=1/0;for(const n of this.links)n.age=1/0;this.boss=void 0,this.bossDefeated=!1,this.star.age=1/0,this.grace=0,this.nextChoice=0,this.triumph=0,this.crown=new Pp,this.lastWound="",this.flightWarning=0,this.nextCourt=this.nextIntent=this.signal=this.signalKind=this.introduction=0,this.introducedAt=-1/0;for(const n of this.thorns)n.life=0;this.surge=this.nextSurge=this.sweepTime=0,this.lastCast=void 0,this.collected=this.hits=0,this.level=1,this.xp=this.shields=this.crystals.length=this.choices.length=0;for(const n of Ip)this.ranks[n]=0;this.tick=this.x=this.z=this.kills=this.hurt=this.spawnCredit=0,this.hp=100,this.angle=0,this.moving=this.casting=!1,this.target=void 0;for(const n of this.foes)n.hp=n.dying=n.warning=n.intent=n.dash=0,n.burst=n.released=n.silenced=-1/0;for(const n of this.shots)n.id=n.samples=0,n.flare=n.seed=!1,n.retired=-1/0;for(const n of this.impacts)n.age=1;for(let n=0;n<8;n++)this.spawn(5.4+this.random()*3.5,(n+.3)*Math.PI/4)}random(){return this.seed=Math.imul(1664525,this.seed)+1013904223>>>0,this.seed/4294967296}levelUp(){if(this.tick<this.nextChoice||!this.required||this.xp<this.required||this.ended)return;this.xp-=this.required,this.level++,this.required||(this.crystals.length=this.xp=0);const e=Ip.filter(n=>!(n in Un)&&this.ranks[n]<mn[n][2]&&(n!=="return"||this.ranks.slice>0)&&(n!=="magnet"||this.level<Dp&&this.time<fl));if(this.level===2&&this.choices.push(...e.splice(e.indexOf("slice"),1)),this.level===4&&e.includes("return")&&this.choices.push(...e.splice(e.indexOf("return"),1)),!this.evolution){if(this.level>=xf)for(const n of nc)Un[n].every(s=>this.ranks[s]===mn[s][2])&&this.choices.push(n);this.focus&&this.choices.length<3&&e.includes(this.focus)&&this.choices.push(...e.splice(e.indexOf(this.focus),1))}let t=this.seenThisCycle.size?e.filter(n=>!this.seenThisCycle.has(n)):e;for(;e.length&&this.choices.length<3;){t.length||(this.seenThisCycle.clear(),t=e);const n=Math.floor(this.random()*t.length),s=t[n];t.splice(n,1),t!==e&&e.splice(e.indexOf(s),1),this.evolution&&this.seenThisCycle.add(s),this.choices.push(s)}}choose(e){if(this.choices.includes(e)){if(this.ranks[e]++,this.focus=void 0,e in Un)this.evolution=e,this.evolvedAt=this.time;else if(!this.evolution)for(const t of nc){const n=Un[t];n.includes(e)&&(this.focus=n.find(s=>this.ranks[s]<mn[s][2]))}this.grace=.45,e==="ward"&&(this.hp=Math.min(100,this.hp+25),this.shields++),this.choices.length=0,this.nextChoice=this.tick+4/nt}}collect(){const e=this.sweepTime>0?1/0:4+this.ranks.magnet*2;this.sweepTime=Math.max(0,this.sweepTime-nt);for(let t=this.crystals.length-1;t>=0;t--){const n=this.crystals[t],s=this.x-n.x,r=this.z-n.z,o=s*s+r*r;if(!(o>e*e))if(o<.25){this.xp+=n.value,this.collected++;const a=this.crystals.pop();t<this.crystals.length&&(this.crystals[t]=a)}else{const a=Math.min(1,nt*(this.sweepTime>0?32:15)/Math.sqrt(o));n.x+=s*a,n.z+=r*a}}this.levelUp()}hurtPlayer(e,t){this.grace>0||(this.shields?this.shields--:(this.hp=Math.max(0,this.hp-e),this.lastWound=t),this.hurt=.85)}spawn(e,t,n){const s=n===bn?Wn-1:this.foes.findIndex(Pb);if(s===Wn-1&&n!==bn||s<0)return;const r=this.foes[s],o=this.random();r.kind=n??(this.time>38&&o<.14?2:this.time>14&&o>.76?1:0),n===bn&&(this.boss=r);const a=e*Math.sin(t),l=e*Math.cos(t);r.x=ei(this.x+(Math.abs(this.x+a)>Et?-a:a)),r.z=ei(this.z+(Math.abs(this.z+l)>Et?-l:l)),r.hp=bb[r.kind],r.warning=0,r.burst=r.released=r.silenced=-1/0,r.intent=r.dash=0,r.cooldown=r.kind>=St?.28:2,r.hit=r.pushX=r.pushZ=0;for(const c of this.shots)c.id&&(c.struck[s]=0);return r.flight=0,this.cut[s]=0,r}damage(e,t,n,s,r){if(e.kind===bn&&this.crown.transition>0)return;if(this.hits++,e.hp=Math.max(0,e.hp-t),e.hit=1,s&&(e.pushX=s*Math.sin(n),e.pushZ=s*Math.cos(n)),e.kind===bn&&e.hp){const a=this.impacts[(this.impactIndex+this.impacts.length-1)%this.impacts.length];if(a.age<=.075&&a.kind===r){a.amount+=t;return}}const o=this.impacts[(this.impactIndex+this.impacts.length-1)%this.impacts.length];if(r==="meteor"&&o.kind===r&&o.age===0)o.count++,o.killed||=!e.hp;else{const a=this.impacts[this.impactIndex++%this.impacts.length];a.age=0,a.count=1,a.x=r==="meteor"?this.star.x:e.x,a.z=r==="meteor"?this.star.z:e.z,a.amount=t,a.angle=n,a.kind=r,a.killed=!e.hp}if(!e.hp){if(e.dying=Mu,e.kind===Tn&&e.intent>0&&(e.silenced=this.time),this.kills++,e.kind===bn){this.bossDefeated=!0,this.crown.sealTime=0,this.crown.pattern="approach",this.casting=this.moving=!1,this.star.age=1/0,this.crystals.length=0;return}this.required&&this.drop(e.x,e.z,e.kind===Tn?5:e.kind===2||e.kind>=St?3:1)}}drop(e,t,n){let s=this.crystals.length>=Mf?1/0:1.5625,r;for(const o of this.crystals){const a=(o.x-e)**2+(o.z-t)**2;a<s&&(r=o,s=a)}if(!r){this.crystals.push({x:e,z:t,value:n});return}r.value+=n,r.x+=(e-r.x)*n/r.value,r.z+=(t-r.z)*n/r.value}fire(e,t,n=0){const s=this.shots.find(Ib);s&&(s.id=++this.serial,s.struck.fill(0),s.pierces=this.ranks.pierce,s.skips=this.ranks.ricochet,s.returning=!1,s.woven=e==="bolt"&&this.evolution==="loom",s.flare=this.witch==="ember"&&n===0&&this.attack===2,s.seed=this.witch==="fern"&&n===0&&this.attack===1,s.guided=s.woven&&n<2&&!!this.target,s.conduct=s.woven&&n===0,s.guided&&this.target&&(s.aimX=this.target.x,s.aimZ=this.target.z),this.lastCast=e,s.age=0,s.kind=e,s.x=this.x,s.z=this.z,s.angle=t,s.samples=0,s.heading=t,s.anchored=!1)}redirect(e){let t=30.25,n;for(let s=0;s<Wn;s++){const r=this.foes[s];if(!r.hp||e.struck[s])continue;const o=(r.x-e.x)**2+(r.z-e.z)**2;o<t&&(t=o,n=r)}return n?(e.skips--,e.angle=Math.atan2(n.x-e.x,n.z-e.z),!0):!1}lightning(e){this.linked.fill(0);let t=e;for(const n of this.links){let s=23.04,r=-1;for(let a=0;a<Wn;a++){const l=this.foes[a];if(!l.hp||l===e||this.linked[a])continue;const c=(l.x-t.x)**2+(l.z-t.z)**2;c<s&&(r=a,s=c)}if(r<0)return;const o=this.foes[r];this.linked[r]=1,n.age=0,n.x=t.x,n.z=t.z,n.toX=o.x,n.toZ=o.z,this.damage(o,18+4*this.ranks.force,Math.atan2(o.x-t.x,o.z-t.z),3,"arc"),t=o}}spinBlades(){const e=this.orbit;if(e.age>=Ll)return;const t=Ll/2;e.age<t&&e.age+nt>=t&&this.cut.fill(0),e.age+=nt,e.angle+=nt*2*Math.PI/Ll,e.x=Su*Math.sin(e.angle),e.z=Su*Math.cos(e.angle);for(let n=0;n<Wn;n++){const s=this.foes[n];if(!s.hp||this.cut[n])continue;const r=s.x-this.x,o=s.z-this.z;if(r*r+o*o>25)continue;const a=(.97+As[s.kind])**2;(r-e.x)**2+(o-e.z)**2>a&&(r+e.x)**2+(o+e.z)**2>a||(this.cut[n]=1,this.damage(s,28+4*this.ranks.force,Math.atan2(r,o),5,"slice"))}}plant(e){const t=this.blooms[0].ticks>=Ls?this.blooms[0]:this.blooms[1];t.x=e.x,t.z=e.z,t.ticks=0}brambles(){for(const e of this.blooms)if(!(e.ticks>=Ls)&&(e.ticks++,e.ticks%tc===tc/2))for(const t of this.foes){if(!t.hp)continue;const n=t.x-e.x,s=t.z-e.z;n*n+s*s<=Cl*Cl&&this.damage(t,7+this.ranks.force,Math.atan2(n,s),0,"bloom")}}ignite(e){this.flare.x=e.x,this.flare.z=e.z,this.flare.age=0;for(const t of this.foes){if(!t.hp||t===e)continue;const n=t.x-e.x,s=t.z-e.z;n*n+s*s<=yu*yu&&this.damage(t,18+2*this.ranks.force,Math.atan2(n,s),4,"bolt")}}advance(e){const t=e.kind==="slice";e.age+=nt;const n=e.samples++%e.trailX.length;e.trailX[n]=e.x,e.trailZ[n]=e.z;const s=t?1.32:.2;if(t&&this.ranks.return&&e.age>=.51){e.returning||(e.returning=!0,e.struck.fill(0));const h=this.x-e.x,u=this.z-e.z;if(h*h+u*u<.16){this.evolution==="eclipse"&&(this.orbit.age=0,this.orbit.angle=e.angle,this.cut.fill(0)),e.id=0;return}e.angle=Math.atan2(h,u)}if(e.guided&&e.age>.09&&e.age<.38){const h=e.aimX-e.x,u=e.aimZ-e.z,f=Math.atan2(h,u)-e.angle;Math.cos(f)>0?e.angle+=Math.max(-.087,Math.min(.087,Math.atan2(Math.sin(f),Math.cos(f)))):e.guided=!1}const r=e.angle-e.heading;e.heading+=Math.atan2(Math.sin(r),Math.cos(r))*(t?.36:1);const o=nt*(t&&!e.returning?13:20);e.x+=Math.sin(e.angle)*o,e.z+=Math.cos(e.angle)*o;const a=s+As[bn],l=Ii(e.x+a),c=Ii(e.z+a);for(let h=Ii(e.z-a);h<=c;h++)for(let u=Ii(e.x-a);u<=l;u++){let f=this.heads[h*rs+u];for(;f!==-1;){const d=f,p=this.foes[d];if(f=p.next,!p.hp||e.struck[d])continue;const _=p.x-e.x,m=p.z-e.z,g=s+As[p.kind];if(_*_+m*m>g*g)continue;e.struck[d]=1,e.guided=!1,e.conduct&&(e.conduct=!1,this.lightning(p));let v=(t?24:this.witch==="luna"?18:15)+8*this.ranks.force;if(e.seed&&(e.seed=!1,this.plant(p)),e.flare&&(e.flare=!1,v+=12,this.ignite(p)),this.damage(p,v,e.angle,6,e.kind),!t){if(e.pierces>0){e.pierces--;continue}if(e.skips&&e.age<.94&&this.redirect(e))return;e.id=0;return}}}e.age>=(e.returning?1.52:.96)&&(e.id=0)}starfall(){const e=this.star,t=e.nova;if(e.age>(t?or:kr)+.5)return;const n=e.age;e.age+=nt;const s=t&&e.age<kr,r=t&&n<or&&e.age>=or;if(!(!s&&!r&&!(n<kr&&e.age>=kr)))for(const o of this.foes){if(!o.hp)continue;const a=o.x-e.x,l=o.z-e.z,c=a*a+l*l;s?o.kind!==bn&&!o.flight&&c<bu**2&&(o.pushX=-a*1.9,o.pushZ=-l*1.9):c<=((r?bu:Um)+As[o.kind])**2&&this.damage(o,(r?26:42)+8*this.ranks.force,Math.atan2(a,l),10,"meteor")}}launchBats(){const e=this.flightDirection;for(const t of Gm){const n=this.flightGap+t;if(Math.abs(n)>Et)continue;const s=this.spawn(0,0,1);if(!s)break;s.x=this.flightOrigin,s.z=n,s.flight=e}}court(e,t){const n=Eb[this.nextCourt];if(!n||this.tick!==n[0]*60)return;this.nextCourt++;const s=Math.atan2(e,t)+(this.random()>.5?1:-1)*1.14;for(let r=1;r<n.length;r++){const o=n[r];let a=0;for(const h of this.foes)h.hp&&h.kind===o&&a++;if(a>=2)continue;const l=o>this.introduction,c=this.spawn(l?4.1:5.25,s+(r-1)*2.4,o);c&&l&&(c.cooldown=.1,this.introduction=o,this.introducedAt=this.time)}}arrows(){for(const e of this.thorns)e.life<=0||(e.x+=e.vx*nt,e.z+=e.vz*nt,e.life-=nt,Math.abs(e.x)>Et||Math.abs(e.z)>Et?e.life=0:(this.x-e.x)**2+(this.z-e.z)**2<Fm**2&&(e.life=0,this.hurt||this.hurtPlayer(9,"Thorn arrow")))}releaseIntent(e){if(e.released=this.time,e.kind===St)e.dash=oc,e.cooldown=3.8;else if(e.kind===dn){for(const t of this.thorns)if(!(t.life>0)){t.x=e.x,t.z=e.z,t.vx=(e.aimX-e.x)*dl/pl,t.vz=(e.aimZ-e.z)*dl/pl,t.life=pl/dl;break}e.cooldown=3.15}else{for(let t=0;t<3;t++){const n=t*2*Math.PI/3,s=ei(e.x+Math.sin(n)*Tu),r=ei(e.z+Math.cos(n)*Tu);if((s-this.x)**2+(r-this.z)**2<2.25)continue;const o=this.spawn(0,0,0);if(!o)break;o.x=s,o.z=r}e.cooldown=5.2}}prepare(e,t,n,s){if(e.cooldown-=nt,e.intent>0){e.intent=Math.max(0,e.intent-nt),e.intent||this.releaseIntent(e);return}if(e.cooldown>0||this.time<this.nextIntent||this.flightWarning||this.time>=xi-4||t<1.3||t>(e.kind===Tn?6:5.65))return;const r=this.time<90||e.kind===Tn?0:e.kind===St?sc+.36:rc+t/dl,o=ei(this.x+n*r)-e.x,a=ei(this.z+s*r)-e.z,l=Math.sqrt(o*o+a*a);if(l<.6)return;const c=o/l,h=a/l;let u=pl;e.kind===St&&(u=Math.min(8.5,l+2.8),c&&(u=Math.min(u,(Math.sign(c)*Et-e.x)/c)),h&&(u=Math.min(u,(Math.sign(h)*Et-e.z)/h))),e.originX=e.x,e.originZ=e.z,e.aimX=e.x+c*u,e.aimZ=e.z+h*u,e.intent=e.kind===St?sc:e.kind===dn?rc:yf,this.nextIntent=this.time+.58,this.signalKind=e.kind,this.signal++}waves(e,t){if(this.tick===xi*60){this.flare.age=1/0;for(const o of this.blooms)o.ticks=Ls;for(const o of this.foes)o.hp&&(o.hp=o.warning=o.intent=o.dash=0,o.dying=Mu);for(const o of this.thorns)o.life=0;this.crystals.length=0;for(const o of this.impacts)o.age=1;this.hp=Math.min(100,this.hp+20),this.spawn(6.6,Math.PI,bn)}if(this.boss||(this.arrows(),this.court(e,t),this.tick===fl*60&&(this.sweepTime=xi-fl),this.time>=fl))return;if(this.surge=Math.max(0,this.surge-nt),this.flightWarning>0&&--this.flightWarning===0&&this.launchBats(),this.tick===Up[this.nextSurge]*60)if(this.nextSurge++,this.nextSurge%2)this.flightWarning=60,this.flightDirection=this.x>0?1:-1,this.flightGap=Math.min(15,Math.max(-15,this.z+(this.random()>.5?2:-2))),this.flightOrigin=this.x-this.flightDirection*8;else{this.surge=1.7;const o=6+2*this.nextSurge,a=this.random()*Math.PI*2;for(let l=0;l<o;l++)this.spawn(9,a+l*Math.PI*2/o,0)}const n=this.nextSurge?this.time-Up[this.nextSurge-1]:1/0,s=n>=5&&n<10||this.time>=137&&this.time<145,r=1.2+6.4*this.time/xi;for(this.spawnCredit+=nt*r*(s?.22:1);this.spawnCredit>=1;)this.spawnCredit--,this.spawn(8+this.random()*6,this.random()*Math.PI*2)}steer(e,t,n,s,r){const o=this.x-e.x,a=this.z-e.z,l=Math.sqrt(o*o+a*a)||.001;if(e.kind===bn){const v=this.crown.update(e,this.x,this.z,nt,this.time,Et);v&&!this.hurt&&this.hurtPlayer(12,v);const y=Ii(e.z)*rs+Ii(e.x);return e.next=this.heads[y],this.heads[y]=t,l}e.kind>=St&&this.prepare(e,l,s,r);const c=e.warning>ic-Yo,h=e.kind===dn?4.25:e.kind===Tn?3.8:0;let u=c||l<h?0:Tb[e.kind]*n/l;if(this.witch==="fern"&&u){for(const v of this.blooms)if(v.ticks<Ls&&(e.x-v.x)**2+(e.z-v.z)**2<=Cl**2){u*=Mb;break}}let f=o*u+e.pushX,d=a*u+e.pushZ;const p=Ii(e.x),_=Ii(e.z);for(let v=Math.max(0,_-1);v<=Math.min(rs-1,_+1);v++)for(let y=Math.max(0,p-1);y<=Math.min(rs-1,p+1);y++){let M=this.heads[v*rs+y];for(;M!==-1;){const w=this.foes[M];M=w.next;const E=e.x-w.x,x=e.z-w.z,b=As[e.kind]+As[w.kind]+.18,C=E*E+x*x;if(C>=b*b)continue;const R=14*(b/Math.sqrt(C+1e-4)-1);f+=E*R,d+=x*R,w.pushX-=E*R*.13,w.pushZ-=x*R*.13}}const m=e.dash>0;if(m){e.dash=Math.max(0,e.dash-nt);const v=1-e.dash/oc;e.x=e.originX+(e.aimX-e.originX)*v,e.z=e.originZ+(e.aimZ-e.originZ)*v,!this.hurt&&(this.x-e.x)**2+(this.z-e.z)**2<Om**2&&this.hurtPlayer(13,"Briar charge")}else if(e.intent)e.pushX=e.pushZ=0;else if(e.flight){if(e.x+=e.flight*nt*6.4,Math.abs(e.x)>Et)return e.hp=0,1/0}else e.x=ei(e.x+f*nt),e.z=ei(e.z+d*nt);const g=Ii(e.z)*rs+Ii(e.x);if(e.next=this.heads[g],this.heads[g]=t,c&&(e.launchX=e.x,e.launchZ=e.z),e.kind===2){if(e.cooldown-=nt,e.warning>0)e.warning=Math.max(0,e.warning-nt),e.warning||(e.burst=this.time),!e.warning&&!this.hurt&&(this.x-e.markX)**2+(this.z-e.markZ)**2<Dm**2&&this.hurtPlayer(12,"Pumpkin bomb");else if(l<7&&e.cooldown<=0){const v=this.time>90&&t%3===1?1.05:0;e.markX=ei(this.x+s*v),e.markZ=ei(this.z+r*v),e.launchX=e.x,e.launchZ=e.z,e.warning=ic,e.cooldown=6}}return!m&&!this.hurt&&l<km+As[e.kind]&&(this.hurtPlayer(e.kind===2?7:4,e.flight?"Bat flight":wb[e.kind]),e.pushX=-o/l*14,e.pushZ=-a/l*14),l}update(e,t){if(this.ended||this.choices.length)return;if(this.bossDefeated){this.triumph+=nt,this.lastCast=void 0;for(const h of this.impacts)h.age<1&&(h.age+=nt);return}this.moving=e*e+t*t>.001;const n=yb*(1+.1*this.ranks.boots),s=e*n,r=t*n;this.x=ei(this.x+s*nt),this.z=ei(this.z+r*nt),this.hurt=Math.max(0,this.hurt-nt),this.grace=Math.max(0,this.grace-nt),this.lastCast=void 0,this.waves(s,r),this.flare.age<1&&(this.flare.age+=nt);for(const h of this.links)h.age<Nm&&(h.age+=nt);const o=this.time/xi;for(const h of this.impacts)h.age<1&&(h.age+=nt);this.heads.fill(-1);let a=12,l;for(let h=0;h<Wn;h++){const u=this.foes[h];if(!u.hp&&!u.dying)continue;if(u.hit=Math.max(0,u.hit-nt*6),u.pushX*=.87,u.pushZ*=.87,u.dying){u.dying=Math.max(0,u.dying-nt),u.x+=u.pushX*nt,u.z+=u.pushZ*nt;continue}const f=this.steer(u,h,1+o*.62,s,r),d=u.kind===Tn&&u.intent>0&&f<4?f*.37:f;d<a&&(a=d,l=u)}const c=this.tick%Zo;if(c||(this.target=l,this.casting=!!l),this.casting&&c<=Mh[this.attack]){if(this.target?.hp||(this.target=l),this.target&&(this.angle=Math.atan2(this.target.x-this.x,this.target.z-this.z)),c===Mh[this.attack])if(this.attack===2&&this.ranks.meteor&&this.target&&(this.star.x=this.target.x,this.star.z=this.target.z,this.star.age=0,this.star.nova=this.evolution==="nova"),this.attack===2&&this.ranks.slice)this.fire("slice",this.angle);else{this.fire("bolt",this.angle);for(let h=1;h<=this.ranks.volley;h++)this.fire("bolt",this.angle-Np*h,h),this.fire("bolt",this.angle+Np*h,h)}}else!this.casting&&this.moving&&(this.angle=Math.atan2(e,t));if(this.hp){this.witch==="fern"&&this.brambles();for(const h of this.shots)h.id&&(this.advance(h),h.id||(h.retired=this.time));this.starfall(),this.spinBlades()}this.tick++,this.required&&!this.boss&&this.collect()}}function Pb(i){return!i.hp&&!i.dying}function Ib(i){return!i.id}const{PI:Kt,sin:mi,cos:gi,random:Wi,floor:ac}=Math,Pl=Kt*2,Op=55,Nb=["#211a38","#2a2248","#18132a"],Sf=["#8f82a8","#a397bb","#716789","#5d5471"],Db=["#4a2f55","#3a2444","#5c3c66"],Ub=["#f3c77a","#e8b25f","#f6d89a"],Fp=["#d8d2c0","#c2bba6","#e4ddc8"],Ob=["#e9d9b0","#d8c79a","#f0e3c0"],Us="#554d6f",ki="#342c50",wu="#29203c",Vr="#a36542";function Zi(i){return i[ac(Wi()*i.length)]}function nn(i,e){return i+(Wi()*2-1)*e}function qt(i,e){const t=i.attributes.position.count,n=new Float32Array(t*3);for(let s=0;s<t;s++)e.toArray(n,s*3);return i.setAttribute("color",new Wt(n,3)),i}function Ot(i,e,t,n,s=0,r=0,o=0,a=1){const l=new Ve().makeScale(a,a,a).premultiply(new Ve().makeRotationZ(o)).premultiply(new Ve().makeRotationX(r)).premultiply(new Ve().makeRotationY(s)).premultiply(new Ve().makeTranslation(e,t,n));return i.applyMatrix4(l),i.computeVertexNormals(),i}function zn(i){for(const t of i)if(!t.index){const n=new Uint16Array(t.attributes.position.count);for(let s=0;s<n.length;s++)n[s]=s;t.setIndex(new Wt(n,1))}const e=Xs(i,!1);for(const t of i)t.dispose();return e}function Fb(i,e,t){const s=new N,r=new Map;for(const o of e){o.computeBoundingBox(),o.boundingBox.getCenter(s);const a=`${Math.round(s.x/16)},${Math.round(s.z/16)}`,l=r.get(a);l?l.push(o):r.set(a,[o])}for(const o of r.values())i.add(new Rt(o.length===1?o[0]:zn(o),t))}function yh(i,e,t,n){return{halo:Ot(new vn(n,n),i,e,t,0,-Kt/4),core:Ot(new vn(n*.1,n*.18),i,e+n*.018,t,0,-Kt/4)}}function bf(i){const e=document.createElement("canvas");return e.width=e.height=i,[e,e.getContext("2d")]}function kb(){const[e,t]=bf(256),n=t.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);n.addColorStop(0,"#ffcb77bd"),n.addColorStop(.35,"#ed784144"),n.addColorStop(1,"#f3c77a00"),t.fillStyle=n,t.fillRect(0,0,256,256);const s=new rf(e);return s.colorSpace=It,s}function Bb(){const[i,e]=bf(128),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#ff9236"),t.addColorStop(.67,"#ffe89a"),t.addColorStop(1,"#ff954a"),e.fillStyle=t,e.beginPath(),e.moveTo(78,0),e.bezierCurveTo(70,35,-49,96,59,126),e.bezierCurveTo(141,117,93,49,78,0),e.fill();const n=new rf(i);return n.colorSpace=It,n}function Ft(i,e,t,n,s,r,o){const a=new On(i,e,t);return a.translate(s,r,o),qt(a,new j(n))}function zb(i,e){const t=i/2,n=new fr;n.moveTo(-t,0),n.lineTo(-t,e*.66),n.quadraticCurveTo(-t*.56,e*.68,-t*.56,e*.86),n.lineTo(0,e),n.lineTo(t*.56,e*.86),n.quadraticCurveTo(t*.56,e*.68,t,e*.66),n.lineTo(t,0),n.closePath();const s=new pr(n,{depth:i*.36,curveSegments:3,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1});s.translate(0,0,-i*.18);const r=i*.18+.035;return zn([qt(s,new j(Zi(Sf))),Ft(i+.1,e*.15,i*.57,Us,0,e*.08,0),Ft(.064,.43*e,.016,ki,0,.55*e,r),Ft(.46*i,.062,.016,ki,0,.61*e,r)])}function Gb(i){const e=new On(.12,i,.1);e.translate(0,i/2,0);const t=new On(i*.52,.11,.1);t.translate(0,i*.72,0);const n=new On(.3,.1,.3);return n.translate(0,.05,0),zn([e,t,n])}function Hb(i){const n=new ai(.07,.13,i*.82,4,1);n.rotateY(Kt/4),n.translate(0,i*.41,0);const s=new Ws(.14/2*1.05,i*.18,4);s.rotateY(Kt/4),s.translate(0,i*.82+i*.09,0);const r=new On(.26*1.3,.1,.26*1.3);return r.translate(0,.05,0),zn([n,s,r])}function Vb(){const i=new ai(.12,.16,.3,8);i.translate(0,.15,0);const e=new Ea(.17,10,8);e.scale(1,1.25,1),e.translate(0,.47,0);const t=new ai(.07,.1,.12,8);t.translate(0,.7,0);const n=new Ws(.1,.12,8);return n.translate(0,.82,0),zn([i,e,t,n])}function Wb(i){const e=new On(i,.12,i*.55);e.translate(0,.06,0);const t=new On(i*.92,.1,i*.5);return t.rotateY(nn(0,.3)),t.translate(i*.18,.02,i*.08),zn([qt(e,new j(Zi(Sf))),qt(t,new j(Zi(Db)))])}function Xb(){const i=new cf(.11,1);i.scale(1,.85,1.1),i.translate(0,.1,0);const e=[qt(i,new j(Zi(Fp)))];for(const t of[.55,-.55]){const n=new of(.02,.22,2,4);n.rotateX(Kt/2),n.rotateZ(t),n.translate(0,.03,0),e.push(qt(n,new j(Zi(Fp))))}return zn(e)}function ml(){const i=3+ac(Wi()*3),e=[];for(let t=0;t<i;t++){const n=nn(.16,.06),s=nn(.035,.012),r=Pl*t/i+Wi(),o=nn(.07,.05),a=gi(r)*o,l=mi(r)*o,c=new ai(s*.85,s,n,6);c.translate(a,n/2,l),e.push(qt(c,new j(Zi(Ob))));const h=new Ws(s*.5,n*.22,5);h.translate(a,n+n*.1,l),e.push(qt(h,new j(Zi(Ub))))}return zn(e)}function $b(i){const e=new fr,t=i/2;e.moveTo(-t,-.17),e.lineTo(-t+.08,-.25),e.lineTo(t-.09,-.25),e.lineTo(t,-.14),e.lineTo(t,.18),e.lineTo(t-.07,.25),e.lineTo(-t+.11,.25),e.lineTo(-t,.16),e.closePath();const n=new pr(e,{depth:nn(.15,.05),bevelSegments:1,bevelThickness:.06,bevelSize:.06});return n.rotateX(-Kt/2),qt(n,new j(Zi(["#746781","#756583","#625878","#7b6985"])))}function qb(){const i=new Ws(.37,.34,4,1,!1,Kt/4);i.translate(0,1.66,0);const e=new vr(.095);e.scale(1,1.9,1).translate(0,1.89,0);const t=[Ft(.63,.18,.63,ki,0,.09,0),Ft(.45,.86,.45,Us,0,.5,0),Ft(.58,.14,.58,"#786a85",0,.96,0),Ft(.45,.09,.45,wu,0,1.07,0),Ft(.34,.39,.34,"#edaa52",0,1.3,0),Ft(.47,.08,.47,Vr,0,1.49,0),qt(i,new j(ki)),qt(e,new j("#db9853"))];for(const n of[-.17,.17])for(const s of[-.17,.17])t.push(Ft(.045,.4,.045,wu,n,1.3,s));return zn(t)}function Zb(){const i=[Ft(4,.075,.09,Us,0,.76,0),Ft(4,.12,.12,ki,0,.25,0)];for(let e=-4;e<=4;e++){const t=.97+.21*(e/4)**2,n=new vr(.085);n.scale(1,1.84,1).translate(e*.389,t,0),i.push(Ft(.049,t,.05,wu,e*.389,t*.5,0),qt(n,new j(e%2?Us:Vr)))}return zn(i)}function Yb(i,e){const t=-Et-3.8,n=new fr;n.moveTo(-2.3,0),n.lineTo(-2.3,3.18),n.quadraticCurveTo(-2.2,4.4,0,5.77),n.quadraticCurveTo(2.2,4.4,2.3,3.18),n.lineTo(2.3,0),n.lineTo(1.53,0),n.lineTo(1.53,2.7),n.quadraticCurveTo(1.53,4.17,0,5.02),n.quadraticCurveTo(-1.53,4.17,-1.53,2.7),n.lineTo(-1.53,0),n.closePath();const s=new pr(n,{curveSegments:6,depth:.7,bevelSize:.07,bevelThickness:.08,bevelSegments:1});e.push(Ot(qt(s,new j(Us)),0,0,t));const r=new uf(n,6);e.push(Ot(qt(r,new j("#837292")),0,0,t+.79));const o=new Rt(new vn(3.16,5.02),new on({color:2760772}));o.position.set(0,2.55,t+.25),i.add(o),new ro().load(vb,l=>{l.colorSpace=It,o.material.color.set(12759246),o.material.map=l,o.material.needsUpdate=!0},void 0,l=>console.warn("Moonveil glass unavailable",l));for(let l=0;l<3;l++){const c=3.2-l*.32,h=2.76-l*.6,u=new fr;u.moveTo(-c,0),u.lineTo(-c,-h+.68),u.lineTo(-c+.84,-h),u.lineTo(c-.84,-h),u.lineTo(c,-h+.68),u.lineTo(c,0),u.closePath();const f=new pr(u,{depth:.12,bevelSize:.035,bevelThickness:.03,bevelSegments:1});e.push(Ot(qt(f,new j("#766987")),0,.03+l*.17,t,0,-Kt/2));for(const d of[-1,1])e.push(Ft(.045,.01,.58,ki,d*.89,.185+.17*l,t+h-.29))}for(const l of[-1,1]){const c=l*2.07,h=new ai(.18,.48,3.35,4,1,!1,Kt/4),u=new Ws(.22,.61,4,1,!1,Kt/4);e.push(Ft(.85,.48,.85,ki,c,.37,t+.7),Ft(.71,2.73,.7,Us,c,1.86,t+.7),Ft(.91,.23,.93,ki,c,3.19,t+.7),Ft(.83,.08,.84,Vr,c,3.33,t+.7),Ot(qt(h,new j("#776086")),c+l*.97,1.96,t+.74),Ot(qt(u,new j("#d59953")),c+l*.97,3.91,t+.74),Ft(.94,.36,.96,ki,c+l*.97,.21,t+.74),Ft(1.06,.12,1.12,Us,c+l*.97,.44,t+.74),Ft(.77,.065,.78,Vr,c+l*.97,.54,t+.74),Ft(.42,.065,.46,Vr,c+l*.97,2.11,t+.74));for(const f of[-.24,.24]){const d=new ai(.12,.15,2.55,7);e.push(Ot(qt(d,new j("#a494ac")),c+f,1.86,t+1.11))}for(let f=0;f<6;f++){const d=Ft(.67,.11,.92,ki,0,0,0),p=(f+.5)/6;e.push(Ot(d,l*(2.3*(1-p*p)-.2*p*(1-p)),3.18+2.44*p+.15*p*p,t+.36,0,0,-l*Math.atan2(2.44+.3*p,4.2*p+.2)))}}const a=new vr(.28);a.scale(1,2,1),e.push(Ot(qt(a,new j("#ffd68e")),0,5.43,t+.8))}function Kb(i,e){const t=[],n=[];for(const u of[23,29,35,42]){const f=u===23,d=f?[4,6,0,3,5,7,1,6,2,4]:[2,5,6,3,5,7,6,4];for(const p of[-1,1])for(const _ of[!1,!0]){const m=_?u-2:u;let g=-1;for(let v=-m+Wi()*2;v<m;v+=nn(f?4.1:3.9,1.82)){const y=f?nn(4.35,1.34):nn(5.9,1.95),M=u+nn(0,1.52),w=_?p*M:v,E=_?v:p<0?-M:Math.max(M,Et+1.8+Math.SQRT2*y);if(!_&&f&&Math.abs(w)<3.4)continue;const x=ac(Wi()*d.length),b=d[x]===g?d[(x+1)%d.length]:d[x];g=b;const C=new vn(y*nn(1,.19),y),R=nn(0,.14),D=C.attributes.position;for(let z=0;z<D.count;z++)D.setX(z,D.getX(z)+R*(D.getY(z)+y*.45));const F=C.attributes.uv,W=Wi()<.5;for(let z=0;z<F.count;z++){const oe=W?1-F.getX(z):F.getX(z);F.setXY(z,(b%4+oe)/4,(1-ac(b/4)+F.getY(z))/2)}const P=y*(488/512-.5)*Math.SQRT1_2,V=new vn(y,y*.56);n.push(Ot(V,w+.08*y,.006,E-.09*y,.21,-Kt/2)),Ot(C,w,P,E-P,0,-Kt/4);const q=f?13809362:u<33?9601980:6840975;t.push({z:E,plane:qt(C,new j(q))})}}}const[s,r]=bf(128),o=r.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"#100c22ee"),o.addColorStop(.48,"#120b22bf"),o.addColorStop(1,"#100d2600"),r.fillStyle=o,r.fillRect(0,0,128,128);const a=new rf(s);a.colorSpace=It;const l=new Rt(zn(n),new on({map:a,transparent:!0,depthWrite:!1}));l.renderOrder=-3,i.add(l),e.colorSpace=It;const c=new on({map:e,vertexColors:!0,transparent:!0,depthWrite:!1}),h=new Rt(zn(t.sort((u,f)=>u.z-f.z).map(u=>u.plane)),c);h.renderOrder=-2,i.add(h)}async function Qb(){const i=new Si,e=await new ro().loadAsync(gb);e.colorSpace=It;const t=new Rt(new vn(Op*2,Op*2),new on({color:Nb[0]}));t.rotation.x=-Kt/2,t.position.y=-.02,i.add(t);const n=new Rt(new vn(48,48),new on({map:e}));n.rotation.x=-Kt/2,i.add(n);const s=[],r=[],o=[];for(const[d,[p,_]]of _b.entries())for(let m=-1;m<=1;m++){const g=p+m*1.23,v=_+m*.24;if(m===0){const y=d%3,M=y===0?Gb(nn(1.15,.12)):y===1?Hb(nn(1.3,.15)):Vb();s.push(Ot(qt(M,new j(Zi(Sf))),g,0,v,-.3,0,nn(0,.17)));const w=yh(g+.5,.28,v+.4,1.7);r.push(w.halo),o.push(w.core),s.push(Ot(ml(),g+.5,.045,v+.4))}else Wi()<.3?s.push(Ot(Wb(nn(.62,.1)),g,.14,v,nn(-.3,.45))):s.push(Ot(zb(.72,.9),g,0,v,-.3,0,nn(0,.17)));s.push(Ot(qt(new On(.92,.14,.62),new j(Zi([5392491,4602462]))),g,.07,v,-.3)),m!==0&&Wi()<.2&&s.push(Ot(Xb(),g,.02,v+nn(0,.3),Wi()*Pl))}const a=qb(),l=Zb();for(let d=0;d<4;d++){const p=d*Kt/2;for(let v=-Et+.5;v<Et;v++){const y=$b(.88);s.push(Ot(y,v*gi(p)-Et*mi(p),.03,-Et*gi(p)-v*mi(p),p+nn(0,.026)))}const _=Et*(gi(p)-mi(p)),m=-Et*(gi(p)+mi(p));s.push(Ft(.59,.31,.59,Us,_,.16,m),Ot(Ft(.29,.035,.29,Vr,0,0,0),_,.33,m,Kt/4));const g=Et+2;for(let v=-g;v<g;v+=4){const y=v*gi(p)-g*mi(p),M=-g*gi(p)-v*mi(p);if(d!==0||v!==0){s.push(Ot(a.clone(),y,0,M,p));const w=yh(y,1.35,M+.18,2.86);r.push(w.halo),o.push(w.core)}d===0&&(v===-4||v===0)||s.push(Ot(l.clone(),y+2*gi(p),0,M-2*mi(p),p))}}a.dispose(),l.dispose(),Yb(i,s);const c=kb(),h=Bb();new ro().load(mb,d=>Kb(i,d),void 0,d=>console.warn("Moonveil treeline unavailable",d));for(let d=0;d<5;d++){const p=-Kt/2+d*Pl/5,_=gi(p)*2.34,m=mi(p)*2.34;s.push(Ot(ml(),_,0,m));const g=yh(_,.05,m,.9);r.push(g.halo),o.push(g.core)}for(let d=0;d<6;d+=2){const p=-Kt/2+d*Pl/6-Kt/5,_=-10+gi(p)*1.08,m=9+mi(p)*1.08;s.push(Ot(ml(),_,0,m))}for(let d=0;d<4;d++){const p=d*Kt/2;s.push(Ot(ml(),10+gi(p)*1.16,0,-9+mi(p)*1.16))}Fb(i,s,new df({vertexColors:!0}));const u=new Rt(zn(r),new on({map:c,transparent:!0,opacity:.66,depthWrite:!1,blending:na}));i.add(u);const f=new Rt(zn(o),new on({map:h,transparent:!0,depthWrite:!1,blending:na}));return i.add(f),i}const lc=5.2,gl=lc/2,kp=512,Vm=new bi(kp,kp,{colorSpace:It}),_l=new Aa(-gl,gl,gl,-gl,.1,120),Wm=new wi({uniforms:{figure:{value:Vm.texture},pixel:{value:0},moon:{value:new j("#ffdb9b")}},vertexShader:`varying vec2 vUv;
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
    }`,transparent:!0,depthWrite:!1,depthTest:!1}),Xi=new Rt(new vn(lc,lc),Wm);Xi.renderOrder=10;Xi.frustumCulled=!1;function Jb(i,e,t,n,s){Xi.position.copy(n.position),Xi.position.y+=1.35,_l.quaternion.copy(t.quaternion),_l.position.set(0,0,44).applyQuaternion(_l.quaternion).add(Xi.position),Wm.uniforms.pixel.value=1/(s*lc),i.setRenderTarget(Vm),i.setClearAlpha(0),i.render(e,_l),i.setClearAlpha(1),i.setRenderTarget(null)}const Il=new wi({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{distanceLeft:{value:0},radius:{value:xa},charge:{value:0},age:{value:0}},vertexShader:`varying vec2 lane;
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
    }`}),fs=new Rt(new vn(1,1).rotateX(-Math.PI/2),Il);fs.renderOrder=1;function jb(i){const{x:e,z:t,dx:n,dz:s}=i.lane,r=Math.max(0,(i.age-Dn)/oo),o=Math.hypot(n,s)*(1-r),a=(1+r)*.5;fs.position.set(e+n*a,.018,t+s*a),fs.rotation.y=-Math.atan2(s,n),fs.scale.set(o+2*xa,1,2*xa),Il.uniforms.distanceLeft.value=o,Il.uniforms.age.value=i.age,Il.uniforms.charge.value=Math.min(1,i.age/Dn)}const Xm=new ce,$m=new ce,qm={value:0},eT=new Ve,tT=new wi({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{player:{value:Xm},spin:{value:$m},charge:qm,radius:{value:ec}},vertexShader:`uniform vec2 player, spin;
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
    }`});class nT extends to{constructor(e){super(new vn(2*ec,2*ec).rotateX(-Math.PI/2),tT,e),this.visible=!1,this.frustumCulled=!1,this.renderOrder=1}frame(e){const{sealTime:t,seals:n}=e.crown;if(!t||e.bossDefeated){this.visible=!1;return}if(!this.visible){for(let s=0;s<n.length;s++)this.setMatrixAt(s,eT.makeTranslation(n[s].x,.018,n[s].z));this.instanceMatrix.needsUpdate=!0,this.visible=!0}qm.value=1-t/va,$m.set(Math.cos(t),Math.sin(t)),Xm.set(e.x,e.z)}}const iT="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='560'%20height='896'%20viewBox='0%200%20280%20448'%3e%3cdefs%3e%3clinearGradient%20id='rim'%20x1='0'%20y1='1'%20x2='0.65'%20y2='0'%3e%3cstop%20stop-color='%237c2940'/%3e%3cstop%20offset='.44'%20stop-color='%23ef8740'/%3e%3cstop%20offset='.6'%20stop-color='%23ffdf8c'/%3e%3cstop%20offset='.74'%20stop-color='%23cb5c35'/%3e%3cstop%20offset='.94'%20stop-color='%23ffdc7b'/%3e%3cstop%20offset='1'%20stop-color='%23ffffcf'/%3e%3c/linearGradient%3e%3clinearGradient%20id='ember'%20x1='0'%20y1='1'%20x2='.8'%20y2='0'%3e%3cstop%20stop-color='%23341438'/%3e%3cstop%20offset='.37'%20stop-color='%23851738'/%3e%3cstop%20offset='.73'%20stop-color='%23ff4b32'/%3e%3cstop%20offset='1'%20stop-color='%23ffbf55'/%3e%3c/linearGradient%3e%3clinearGradient%20id='wine'%20x1='0'%20y1='0'%20x2='0'%20y2='1'%3e%3cstop%20stop-color='%233e122b'/%3e%3cstop%20offset='.5'%20stop-color='%23aa1f3f'/%3e%3cstop%20offset='1'%20stop-color='%23fa5d35'/%3e%3c/linearGradient%3e%3cpath%20id='flare'%20d='M0-20Q2-2%2013%200%202%202%200%2020-2%202-13%200-2-2%200-20'/%3e%3c/defs%3e%3cg%20stroke-linejoin='round'%3e%3cpath%20fill='url(%23rim)'%20stroke='%2330102e'%20stroke-width='6'%20d='M26%20173Q141%20137%20154%2040L171%2079Q225%2058%20258%209Q254%2070%20209%20103L232%20104Q212%20147%20153%20158L165%20172Q110%20192%2041%20196Z'/%3e%3cpath%20fill='url(%23ember)'%20stroke='%235c1930'%20stroke-width='5'%20d='M68%20175Q143%20144%20167%2094Q207%2080%20243%2044Q219%2094%20173%20116L209%20114Q184%20148%20124%20155L137%20167Q111%20175%2068%20175Z'/%3e%3cpath%20d='M100%20160Q170%20125%20238%2049Q179%20128%20158%20132L180%20128Q159%20145%20100%20160'%20fill='%23ffb55c'/%3e%3cpath%20d='M150%2070L177%2099L157%20133L131%20110Z'%20fill='%23621632'%20stroke='url(%23rim)'%20stroke-width='7'/%3e%3cpath%20d='M152%2085L164%20100L156%20117L143%20108Z'%20fill='%23ff5251'/%3e%3cpath%20d='M152%2085L164%20100L148%20102Z'%20fill='%23fff7b2'/%3e%3cpath%20d='M244%2016Q237%2031%20215%2043L210%2032Q228%2029%20244%2016ZM250%2099L270%2069Q268%20100%20240%20122Z'%20fill='%23ffce70'/%3e%3cpath%20d='M197%20146Q213%20149%20229%20132Q210%20159%20184%20159Z'%20fill='%23ff743f'/%3e%3cuse%20href='%23flare'%20x='195'%20y='48'%20fill='%23fff3af'/%3e%3cg%20transform='translate(0%20224)'%3e%3cpath%20d='M26%2061Q153%2077%20261%2017Q241%2074%20165%2094L221%2095Q198%20125%20140%20122Q153%20138%20164%20140Q102%20151%2062%2094Z'%20fill='url(%23wine)'%20stroke='%23310d26'%20stroke-width='6'/%3e%3cpath%20d='M55%2067Q159%2080%20257%2021Q236%2071%20151%2093Q206%2074%20229%2048Q161%2084%2055%2082ZM124%20105L219%2096Q194%20123%20150%20119L184%20107Z'%20fill='url(%23rim)'/%3e%3cpath%20d='M105%2078Q142%20112%20197%2076Q180%20128%20155%20125Q123%20126%20105%2078Z'%20fill='%23571835'%20stroke='%23feb852'%20stroke-width='4'/%3e%3cpath%20d='M120%20102Q134%20142%20165%20148Q183%20135%20187%20103M164%20148V172'%20stroke='%23ffbb60'%20stroke-width='4'%20fill='none'/%3e%3cpath%20d='M164%20159L181%20179L165%20206L148%20179Z'%20fill='%23b21a45'%20stroke='%23ffba58'%20stroke-width='5'/%3e%3cpath%20d='M164%20159L174%20175L157%20183Z'%20fill='%23fff1a5'/%3e%3cuse%20href='%23flare'%20x='229'%20y='82'%20fill='%23ffe99f'/%3e%3cuse%20href='%23flare'%20x='144'%20y='101'%20fill='%23ffe481'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e",Tf=new j(2762320),sT=new j(11444966),Bp=new j(6963054),Ma=new j(15777888),zs=new j(16770720),zp=new j(15524560),Io=new j(6637186),rT=new j(14574734),Zm=new j(14254635),Nl=new j(11887388),Wr=new j(3352632),oT=new N(0,1,0);function se(i,e,t,n=0,s=0,r=[0,0,0]){const o=i.clone();o.applyMatrix4(e);const a=o.attributes.position.count,l=new Float32Array(a*3),c=new Float32Array(a),h=new Float32Array(a),u=new Float32Array(a*3),f=i.attributes.position;for(let d=0;d<a;d++)l[d*3]=t.r,l[d*3+1]=t.g,l[d*3+2]=t.b,c[d]=n,h[d]=typeof s=="function"?s(f.getX(d),f.getY(d),f.getZ(d)):s,u[d*3]=r[0],u[d*3+1]=r[1],u[d*3+2]=r[2];return o.setAttribute("color",new Wt(l,3)),o.setAttribute("glow",new Wt(c,1)),o.setAttribute("flexWeight",new Wt(h,1)),o.setAttribute("flexAxis",new Wt(u,3)),o.attributes.normal||o.computeVertexNormals(),o}const Dl=new Ve,ar=new Bt,Vi=new Bn,Bi=new N,si=new N;function re(i,e,t,n=0,s=0,r=0,o=1,a=o,l=o){return Vi.set(n,s,r),ar.setFromEuler(Vi),Bi.set(i,e,t),si.set(o,a,l),Dl.compose(Bi,ar,si)}const kt=new Ea(1,8,6),tn=new Ea(1,6,4),qn=new Ws(1,1,8),Fn=new ai(1,1,1,8),Nn=new On(1,1,1);function aT(){const i=[],e=new j(9014757);i.push(se(kt,re(0,1.04,0,0,0,0,.47,.46,.44),e)),i.push(se(kt,re(0,1.06,.24,-.38,0,0,.38,.345,.28),Tf)),i.push(se(Fn,re(0,.61,0,0,0,0,.345,.53,.32),e)),i.push(se(qn,re(0,1.49,-.04,-.45,0,.22,.28,.37,.28),e)),i.push(se(Nn,re(-.05,1.68,-.12,.6,0,.75,.13,.13,.13),Ma,1)),i.push(se(tn,re(0,.76,.38,0,0,0,.074,.09,.065),Ma,.4));for(const t of[-1,1])i.push(se(tn,re(.143*t,1.15,.49,0,0,0,.062,.109,.052),zs,1)),i.push(se(tn,re(.39*t,.68,.12,.36,0,.65*t,.115,.21,.14),sT,0,1,[1,0,0]));for(let t=0;t<5;t++){const n=t*Math.PI*2/5;i.push(se(tn,re(.245*Math.sin(n),.385,.23*Math.cos(n),-.3,0,0,.165,.22,.16),e,0,1,[1,0,0]))}return Xs(i,!1)}function lT(){const i=[];i.push(se(kt,re(0,.42,0,0,0,0,.26,.24,.22),Io)),i.push(se(kt,re(0,.72,.02,0,0,0,.22,.2,.2),Io)),i.push(se(qn,re(-.14,1,-.02,0,0,-.3,.08,.26,.05),Io)),i.push(se(qn,re(.14,1,-.02,0,0,.3,.08,.26,.05),Io)),i.push(se(qn,re(-.14,.97,.02,0,0,-.3,.045,.16,.03),Bp)),i.push(se(qn,re(.14,.97,.02,0,0,.3,.045,.16,.03),Bp)),i.push(se(tn,re(-.09,.76,.16,0,0,0,.05,.06,.04),zs,1)),i.push(se(tn,re(.09,.76,.16,0,0,0,.05,.06,.04),zs,1)),i.push(se(qn,re(-.05,.6,.19,Math.PI,0,0,.02,.05,.02),zp)),i.push(se(qn,re(.05,.6,.19,Math.PI,0,0,.02,.05,.02),zp)),i.push(se(tn,re(0,.56,.18,0,0,0,.045,.045,.045),Ma,2));for(const e of[-1,1]){const t=new fr;t.moveTo(0,0),t.quadraticCurveTo(e*.25,.52,e*.62,.36),t.lineTo(e*.49,.02),t.quadraticCurveTo(e*.34,.13,e*.26,-.08),t.quadraticCurveTo(e*.16,.03,0,-.16);const n=new pr(t,{depth:.049,bevelEnabled:!1,curveSegments:4}),s=new Uint16Array(n.attributes.position.count);for(let r=0;r<s.length;r++)s[r]=r;n.setIndex(new Wt(s,1)),i.push(se(n,re(e*.16,.62,0,-.62),rT,0,r=>Math.abs(r),[0,.63,.25]))}return i.push(se(qn,re(0,.02,0,0,0,0,.1,.12,.1),Io)),Xs(i,!1)}function cT(){const i=[];for(let t=0;t<7;t++){const n=t/7*Math.PI*2;i.push(se(kt,re(Math.sin(n)*.1,1,Math.cos(n)*.1,0,n,0,.5,.58,.16),t%2===0?Zm:Nl))}i.push(se(Nn,re(0,1.02,.48,0,0,0,.56,.16,.08),Wr)),i.push(se(Nn,re(-.14,1.02,.52,0,0,0,.1,.1,.03),zs,1)),i.push(se(Nn,re(.14,1.02,.52,0,0,0,.1,.1,.03),zs,1)),i.push(se(Fn,re(0,1.56,0,0,0,.15,.08,.22,.08),Nl)),i.push(se(Nn,re(0,1.74,0,.3,.6,0,.1,.1,.1),Ma,2));for(const t of[-1,1])i.push(se(Fn,re(t*.56,.62,0,0,0,t*.5,.13,.4,.13),Nl)),i.push(se(tn,re(t*.74,.42,0,0,0,.14,.14,.14),Wr));i.push(se(Nn,re(-.86,.5,0,0,.2,0,.04,.24,.2),Ma,2));for(const t of[-1,1])i.push(se(Fn,re(t*.22,.14,0,0,0,0,.17,.3,.17),Wr));return Xs(i,!1)}function hT(){const i=[0,.12,.34,.54,.76,.84,.85,.91,.92,1],e=25,t=se(new vn(1,1,e-1,i.length-1),re(0,0,0),Tf,0,0,[0,.29,1]),{position:n,color:s,flexWeight:r}=t.attributes,o=new j(7868466),a=new j(15153749),l=new j(16758086),c=new j;for(let h=0;h<n.count;h++){const u=i[Math.floor(h/e)],f=1-2*(h%e)/(e-1),d=Math.cos(f*Math.PI*4),p=f*f;n.setXYZ(h,f*(.42+u*.32),.93-u*(.84-.18*p),-.56+.29*p-.49*u*u-.067*d*u),u>=.85&&u<=.91||p===1?c.copy(l):c.lerpColors(o,a,.39+.33*d),s.setXYZ(h,c.r,c.g,c.b),r.setX(h,u*u)}return t.computeVertexNormals(),t}function uT(){const i=[],e=new j(9048893),t=new j(15607369),n=new j(12742950),s=new j(16496972),r=new j(2166310),o=new j(5379630),a=new j(16741418),l=new vr(1);l.setIndex(Array.from({length:l.attributes.position.count},(u,f)=>f));const c=new ai(.39,.56,.64,10);i.push(se(c,re(0,.47,-.08),o)),i.push(se(Fn,re(0,.18,-.08,0,0,0,.57,.066,.57),n)),i.push(hT()),i.push(se(kt,re(0,.82,-.36,0,0,0,.55,.15,.29),o)),i.push(se(l,re(0,.74,-.674,0,0,0,.13,.221,.076),s)),i.push(se(l,re(0,.74,-.725,0,0,0,.082,.137,.045),t,.31));for(const u of[-1,1])i.push(se(kt,re(u*.23,.13,.11,0,u*.21,0,.22,.14,.38),Wr)),i.push(se(kt,re(u*.61,.56,.06,0,0,.31*u,.19,.31,.24),o)),i.push(se(tn,re(u*.71,.44,.18,0,0,0,.16,.17,.19),Tf)),i.push(se(kt,re(u*.6,.77,0,0,0,-.36*u,.3,.17,.35),n)),i.push(se(kt,re(u*.592,.825,0,0,0,-.36*u,.289,.17,.35),e)),i.push(se(l,re(u*.66,.97,.04,0,0,-.36*u,.12,.065,.19),s)),i.push(se(l,re(u*.66,1.015,.04,0,0,-.36*u,.075,.052,.121),t,.35));i.push(se(tn,re(0,.58,.51,0,0,0,.15,.14,.076),n)),i.push(se(l,re(0,.58,.57,0,0,0,.083,.115,.066),t,.4));for(let u=0;u<9;u++){const f=u*2*Math.PI/9;i.push(se(kt,re(Math.sin(f)*.27,1.1,Math.cos(f)*.27,0,f,0,.24,.46,.3),u%2?Zm:Nl))}i.push(se(kt,re(0,1.16,.443,-.32,0,0,.498,.3,.225),r));for(const u of[-1,1])i.push(se(tn,re(u*.196,1.24,.62,-.33,u*.34,u*.4,.087,.138,.059),a,.63)),i.push(se(l,re(u*.196,1.26,.66,-.33,u*.34,u*.4,.061,.102,.05),zs,.42)),i.push(se(Nn,re(u*.204,1.377,.565,-.42,u*.33,u*.33,.355,.066,.11),n));i.push(se(Fn,re(0,1.538,-.065,0,0,0,.464,.155,.464),n)),i.push(se(Fn,re(0,1.488,-.065,0,0,0,.473,.044,.473),s)),i.push(se(kt,re(0,1.623,-.065,0,0,0,.414,.234,.414),e));const h=new Ve;for(let u=0;u<8;u++){h.makeRotationY(u*Math.PI/4).setPosition(0,0,-.065);const f=u%2===0,d=f?.286:.155;i.push(se(l,re(0,1.64,.41,.28,0,0,.173,d,.096).premultiply(h),s)),f&&(i.push(se(l,re(0,1.65,.495,.28,0,0,.084,.131,.042).premultiply(h),t,.32)),i.push(se(tn,re(0,1.9,.486,0,0,0,.047).premultiply(h),zs,.13)))}return i.push(se(l,re(0,1.882,-.065,0,0,0,.123,.205,.123),s)),Xs(i,!1).scale(1.78,1.78,1.78)}function fT(){const i=[],e=new j(4347543),t=new j(7445734),n=new j(4863791),s=new j(13605442),r=new j(16043654),o=new j(15350084),a=new j(11871293),l=new j(13497343);i.push(se(kt,re(0,.56,-.12,.08,0,0,.4,.4,.56),e)),i.push(se(kt,re(0,.46,-.62,0,0,0,.27,.3,.26),e)),i.push(se(kt,re(0,.66,.36,0,0,0,.4,.37,.3),t)),i.push(se(kt,re(0,.84,.58,-.15,0,0,.26,.27,.27),e)),i.push(se(kt,re(0,.96,.9,-.08,0,0,.27,.25,.3),e)),i.push(se(kt,re(0,.86,1.16,-.05,0,0,.16,.14,.18),n)),i.push(se(Nn,re(0,1,1.08,-.05,0,0,.28,.09,.07),t));for(const h of[-1,1])i.push(se(tn,re(h*.13,.98,1.1,0,0,0,.046,.042,.03),l,1.3));const c=new mr(.24,.088,6,14,Math.PI*1.3);for(const h of[-1,1])i.push(se(c,re(h*.33,1.06,.8,.22,h>0?Math.PI:0,0,1,1,1),s)),i.push(se(tn,re(h*.33,1.06,.8,0,0,0,.065,.065,.065),r,.4));for(const h of[-1,1])i.push(se(Fn,re(h*.24,.17,.42,0,0,0,.11,.34,.11),e)),i.push(se(Nn,re(h*.24,0,.47,0,0,0,.11,.06,.15),Wr)),i.push(se(Fn,re(h*.26,.16,-.48,0,0,0,.13,.32,.13),e)),i.push(se(Nn,re(h*.26,0,-.48,0,0,0,.12,.06,.16),Wr));for(const h of[-1,1])i.push(se(Nn,re(h*.32,.72,.1,.2,h*.95,0,.095,.05,.42),o,0,(u,f,d)=>Math.max(0,d+.5),[.15,.55,0])),i.push(se(Nn,re(h*.46,.62,-.08,.3,h*1.3,0,.08,.045,.3),a,0,(u,f,d)=>Math.max(0,d+.5),[.2,.5,0]));return i.push(se(tn,re(0,.82,.46,0,0,0,.075,.075,.075),s,.4)),Xs(i,!1)}function dT(){const i=[],e=new j(14960483),t=new j(9709634),n=new j(15760478),s=new j(16757145),r=new j(2560025),o=new j(16508584),a=new j(16769218);i.push(se(kt,re(0,.98,0,0,0,0,.3,.38,.27),e)),i.push(se(Fn,re(0,.55,0,0,0,0,.27,.48,.25),e)),i.push(se(kt,re(0,1.21,.14,-.28,0,0,.24,.22,.2),r));for(const h of[-1,1])i.push(se(tn,re(h*.085,1.21,.31,0,0,0,.046,.058,.036),a,1.4));i.push(se(kt,re(0,1.26,0,0,0,0,.27,.055,.24),n)),i.push(se(qn,re(0,1.4,-.07,-.4,0,.14,.16,.2,.16),n));const l=new mr(.17,.024,5,10,Math.PI*1.3);i.push(se(l,re(.03,1.44,-.24,.9,.3,.5,1,1,1),s,.35,1,[.4,.5,.15]));for(const h of[-1,1])i.push(se(qn,re(h*.3,.98,0,0,0,h*.35,.045,.12,.045),n));for(const h of[-1,1])i.push(se(Fn,re(.17+h*.07,.72,.1,.3,0,h*.3-.3,.048,.26,.048),e)),i.push(se(tn,re(.17+h*.03,.54,.4,0,0,0,.048,.048,.048),n));const c=new mr(.32,.04,6,14,Math.PI);i.push(se(c,re(.17,.54,.44,0,0,Math.PI/2+.2,1,1,1),o,.6)),i.push(se(Nn,re(.2,.54,.42,0,0,.2,.013,.32,.013),o,.4));for(let h=0;h<4;h++){const u=h*Math.PI*2/4+.4;i.push(se(tn,re(.2*Math.sin(u),.33,.18*Math.cos(u),-.3,0,0,.14,.19,.13),h%2===0?e:t,0,1,[1,0,0]))}return Xs(i,!1)}function pT(){const i=[],e=new j(5618336),t=new j(1851987),n=new j(6874301),s=new j(2591608),r=new j(12751407),o=new j(15912318),a=new j(13483936);i.push(se(kt,re(0,1.22,0,0,0,0,.36,.56,.33),e)),i.push(se(Fn,re(0,.6,0,0,0,0,.4,.72,.36),e)),i.push(se(kt,re(0,1.66,.16,-.3,0,0,.27,.25,.22),t));for(const h of[-1,1])i.push(se(tn,re(h*.085,1.64,.3,0,0,0,.04,.05,.03),a,1.3));const l=new mr(.32,.054,5,10,Math.PI*.53);for(const h of[-1,1])i.push(se(l,re(h*.17,2.01,.08,.1,0,h>0?-Math.PI/2:Math.PI,1,1,1),a,.23)),i.push(se(qn,re(h*.487,2.09,.08,0,0,h*.21,.06,.26,.06),a,.27)),i.push(se(qn,re(h*.51,1.97,.08,0,0,-h*.77,.051,.25,.05),a,.27));i.push(se(Fn,re(.24,1.02,.2,0,0,.2,.032,.2,.032),r));const c=new ai(.1,.28,.38,10);i.push(se(c,re(.27,.74,.24,0,0,.2,1,1,1),r)),i.push(se(new mr(.28,.034,6,12),re(.27,.56,.24,Math.PI/2,0,.2,1,1,1),o,.6)),i.push(se(kt,re(.27,.45,.24,0,0,0,.062,.062,.062),o,.65));for(const[h,u,f]of[[-.58,n,0],[-.44,s,.1],[.46,n,.05],[.6,s,-.05]])i.push(se(Nn,re(h,1.42+f,-.05,.35,0,-h*.3,.1,.05,.4),u,0,(d,p,_)=>Math.max(0,_+.5),[.15,.6,0]));for(let h=0;h<3;h++){const u=h*Math.PI*2/3,f=.5;i.push(se(Fn,re(f*Math.sin(u),1,f*Math.cos(u),0,0,0,.035,.12,.035),a,0,1,[0,.5,0])),i.push(se(qn,re(f*Math.sin(u),1.1,f*Math.cos(u),0,0,0,.03,.08,.03),zs,1.4,1,[0,.5,0]))}for(let h=0;h<5;h++){const u=h*Math.PI*2/5;i.push(se(tn,re(.28*Math.sin(u),.26,.26*Math.cos(u),-.3,0,0,.19,.24,.18),e,0,1,[1,0,0]))}return Xs(i,!1)}const Ym=[aT,lT,cT,uT,fT,dT,pT],Gp=[{bobRate:1.6,bobAmp:.1,breatheRate:1.6,breatheAmp:.05,flexRate:1.6,flexAmp:.22},{bobRate:9,bobAmp:.06,breatheRate:2.4,breatheAmp:.03,flexRate:9,flexAmp:.9},{bobRate:1.1,bobAmp:.03,breatheRate:1.1,breatheAmp:.04,flexRate:0,flexAmp:0},{bobRate:2.2,bobAmp:.09,breatheRate:2.2,breatheAmp:.03,flexRate:3.6,flexAmp:.12},{bobRate:3.2,bobAmp:.045,breatheRate:3.2,breatheAmp:.02,flexRate:5,flexAmp:.4},{bobRate:1.8,bobAmp:.12,breatheRate:1.8,breatheAmp:.05,flexRate:2.2,flexAmp:.32},{bobRate:1.3,bobAmp:.14,breatheRate:1.3,breatheAmp:.045,flexRate:1.7,flexAmp:.45}],mT=.042,Km=`
attribute vec3 anim;
attribute float flexWeight;
attribute vec3 flexAxis;
attribute float glow;
varying float vHit;
varying float vDeath;
varying float vGlow;
uniform float flexRate;
uniform float flexAmp;
`,Qm=`
float wave = sin(anim.x * flexRate + flexWeight * 6.2831) * flexAmp;
transformed += flexAxis * flexWeight * wave;
vHit = anim.y;
vDeath = anim.z;
vGlow = glow;
`,Jm=`
varying float vHit;
varying float vDeath;
varying float vGlow;
`,jm=`
if (vDeath > 0.001) {
  float hash = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  if (hash < vDeath) discard;
}
`;function gT(i){const e=new df({vertexColors:!0});return e.onBeforeCompile=t=>{t.uniforms.flexRate={value:i.flexRate},t.uniforms.flexAmp={value:i.flexAmp},t.vertexShader=t.vertexShader.replace("#include <common>",`${Km}
#include <common>`).replace("#include <begin_vertex>",`#include <begin_vertex>
${Qm}`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`${Jm}
#include <common>`).replace("#include <dithering_fragment>",`
        float flash = smoothstep(0.42, 1.0, vHit);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0,0.78,0.53), flash * 0.38);
        gl_FragColor.rgb += gl_FragColor.rgb * vGlow * 1.6;
        ${jm}
        #include <dithering_fragment>`)},e.customProgramCacheKey=()=>"horde-body",e}function _T(i){const e=new on({color:1182750,side:Ln});return e.onBeforeCompile=t=>{t.uniforms.flexRate={value:i.flexRate},t.uniforms.flexAmp={value:i.flexAmp},t.vertexShader=t.vertexShader.replace("#include <common>",`${Km}
#include <common>`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += normal * ${mT};
${Qm}`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`${Jm}
#include <common>`).replace("#include <dithering_fragment>",`
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.,0.64,0.26), smoothstep(0.12,0.86,vHit));
        ${jm}
        #include <dithering_fragment>`)},e.customProgramCacheKey=()=>"horde-outline",e}function Ko(i,e){e&&(i.clearUpdateRanges(),i.addUpdateRange(0,e*i.itemSize),i.needsUpdate=!0)}function vT(i,e){const{age:t,pattern:n}=i,s=et.smoothstep;if(i.transition){const r=Math.sin(Math.PI*i.transition/Ec);Bi.y+=.36*r,Vi.set(-.1*r,e,0,"YXZ")}else if(n==="charge"){const r=s(t,0,Dn-.15),o=s(t,Dn-.15,Dn+.06),a=o*(1-s(t-Dn,oo*.56,oo)),l=r*(1-o);si.y*=1-.18*l,si.z*=1+.14*a,Bi.y+=.16*a,Vi.set(-.13*l+.29*a,e,0,"YXZ")}else if(n==="wheel"){const r=s(t,0,Fi)*(1-s(t,Fi,Fi+.45)),o=s(t,Fi-.32,Fi+.37);Bi.y+=.38*r,Vi.set(0,e+2*Math.PI*o,.08*r,"YXZ")}else return;ar.setFromEuler(Vi)}class xT extends Si{rays=[];constructor(){super(),this.rotation.x=-Math.PI/4;const e=new ro().load(iT);e.colorSpace=It;const t=new on({map:e,transparent:!0,depthTest:!1,depthWrite:!1});for(let n=0;n<2;n++){const s=new vn(1,.8);s.translate(.5,n?-.16:.26,0);const r=s.getAttribute("uv");for(let o=0;o<r.count;o++)r.setY(o,(r.getY(o)+1-n)*.5);for(let o=0;o<2;o++){const a=new Rt(s,t);a.renderOrder=n?1.4:1.5,this.add(a),this.rays.push(a)}}}pose(e,t,n,s){this.visible=!0,this.position.set(0,1.91,-.15).applyMatrix4(e);const r=et.smoothstep(1-t.transition/Ec,.12,.75),o=t.phase===3?r:0,a=t.pattern==="charge"?et.smoothstep(t.age,0,Dn)*(1-et.smoothstep(t.age,Dn,Dn+oo)):0,l=Math.sin(n*3.3)*.05;for(let c=0;c<this.rays.length;c++){const h=this.rays[c],u=c%2?1:-1,f=c>=2,d=f?o:t.phase===2?r:1;if(h.visible=d>0,!h.visible)continue;const p=(1-s)*d*(f?2.32:2.04+.53*o);h.scale.set(p*u,p,1),h.rotation.z=u*(l+.29*a+.52*(1-d)+(f?-.16:-.05+.14*o))}}}class MT{body;outline;mantle;animArray=new Float32Array(Wn*3);animAttr;count=0;constructor(e){const t=Ym[e]();e===St&&t.scale(1.18,1.23,1),e===dn&&t.scale(1.44,1.26,1.32),e===Tn&&t.scale(1.22,1.14,1.22);const n=Gp[e];if(this.body=new to(t,gT(n),Wn),this.body.instanceMatrix.setUsage(la),this.outline=new to(t,_T(n),0),e===bn){this.mantle=new xT;for(const s of[this.body,this.outline]){const r=s.material;r.transparent=!0,r.blending=cr,s.renderOrder=2}}this.body.count=0,this.outline.count=0,this.body.frustumCulled=!1,this.outline.frustumCulled=!1,this.animAttr=new eo(this.animArray,3),this.animAttr.setUsage(la),t.setAttribute("anim",this.animAttr),this.outline.instanceMatrix=this.body.instanceMatrix}begin(){this.count=0,this.mantle&&(this.mantle.visible=!1)}add(e,t,n,s,r){const{x:o,z:a,hit:l}=e,c=Gp[e.kind],h=this.count++,u=Math.sin(n*c.bobRate)*c.bobAmp,f=Math.sin(n*c.breatheRate)*c.breatheAmp,d=e.kind===bn?l*.28:l,p=1-.25*d,_=1+.14*d,m=s*.35,g=Math.max(1e-4,(1+f)*p*Math.pow(1-s,1.6)),v=Math.max(1e-4,(1-f*.5)*_*Math.pow(1-s,.6));if(Bi.set(o,u-m,a),ar.setFromAxisAngle(oT,t),si.set(v,g,v),e.kind===bn&&!s){const y=r.time-xi;if(y<.6){const M=et.smoothstep(y,0,.4),w=et.smoothstep(y,.4,.6);si.y*=.18+.92*M-.1*w,si.x*=.62+.38*M,si.z*=.62+.38*M}vT(r.crown,t)}if(e.kind>=St&&!s){const y=Math.max(0,1-(r.time-e.released)/.24);if(e.kind===St){const M=e.intent?1-e.intent/sc:0;si.y*=1-.25*M,si.z*=1+.21*y,Bi.y+=.13*Math.sin(Math.PI*e.dash/oc),Vi.set(.19*M,t,0,"YXZ"),ar.setFromEuler(Vi)}else if(e.kind===dn){const M=e.intent?1-e.intent/rc:0;Vi.set(.2*y-.16*M,t,.23*M,"YXZ"),ar.setFromEuler(Vi),Bi.y+=.17*M}else{const M=e.intent?1-e.intent/yf:y;Bi.y+=.42*M,si.y*=1+.1*M}}Dl.compose(Bi,ar,si),this.body.setMatrixAt(h,Dl),this.mantle&&r.crown.phase>=2&&this.mantle.pose(Dl,r.crown,r.time,s),this.animArray[h*3]=n,this.animArray[h*3+1]=l,this.animArray[h*3+2]=s}finish(){this.body.count=this.count,this.outline.count=this.count,Ko(this.body.instanceMatrix,this.count),Ko(this.animAttr,this.count)}}class yT extends Si{batches;constructor(){super(),this.batches=Ym.map((e,t)=>new MT(t));for(const e of this.batches)this.add(e.outline,e.body),e.mantle&&this.add(e.mantle)}begin(){for(const e of this.batches)e.begin()}addFoe(e,t,n,s,r){this.batches[e.kind].add(e,t,n,s,r)}finish(){for(const e of this.batches)e.finish()}}const li=Math.PI*2,_t="#fffbea",gs="#ffbc46",ao="#ff538c",sn="#a2f6ff",mo="#ff5f1a",ya="#ff9a3c",kn="#fff2c4",Eu="#c1430f";function go(i){const e=document.createElement("canvas");e.width=e.height=96;const t=e.getContext("2d"),n=t.createRadialGradient(48,48,0,48,48,48);return n.addColorStop(0,i+"f0"),n.addColorStop(.18,i+"9c"),n.addColorStop(.43,i+"44"),n.addColorStop(.7,i+"13"),n.addColorStop(1,i+"00"),t.fillStyle=n,t.fillRect(0,0,96,96),e}const _o=go("#ff9822"),Gs=go("#ff2866"),Os=go("#478aff"),Rc=go(mo),Cc=go(kn),Ca="#75ffd1",Hs="#e4ff92",La=go("#28fda9");function Nt(i,e,t,n,s,r){i.drawImage(e,t-s,n-r,s*2,r*2)}function $e(i,e,t,n,s,r){i.fillStyle=r,i.beginPath(),i.moveTo(e,t-s),i.quadraticCurveTo(e+n*.08,t-s*.12,e+n,t),i.quadraticCurveTo(e+n*.08,t+s*.12,e,t+s),i.quadraticCurveTo(e-n*.08,t+s*.12,e-n,t),i.quadraticCurveTo(e-n*.08,t-s*.12,e,t-s),i.fill()}function Zt(i,e,t,n,s,r){i.beginPath(),i.arc(e,t,n,0,li),i.lineWidth=s,i.strokeStyle=r,i.stroke()}function Au(i){return Math.max(0,1-i/7)**2}function ST(i,e,t,n,s){const r=s==="ember",o=e.trailX.length,a=Math.min(o,e.samples),l=e.kind==="slice",c=s==="fern"&&!e.woven?e.seed?Hs:Ca:l?r?e.returning?Eu:mo:e.returning?sn:ao:e.woven?"#9474ff":r?e.flare?kn:ya:gs,h=t*Math.SQRT1_2,u=Au(e.samples);let f=(e.x+e.launchX*u)*t,d=(e.z-1+e.launchZ*u)*h;i.lineCap="round";for(let p=0;p<a;p++){const _=(e.samples-1-p)%o,m=Au(e.samples-1-p),g=(e.trailX[_]+e.launchX*m)*t,v=(e.trailZ[_]-1+e.launchZ*m)*h,y=(1-p/o)*n,M=t*y;if(i.beginPath(),i.moveTo(f,d),i.lineTo(g,v),i.globalAlpha=.18*y,i.strokeStyle=c,i.lineWidth=M*(l?.85:e.woven?.48:.32),i.stroke(),i.globalAlpha=.8*y,i.strokeStyle=p<3?r?kn:_t:c,i.lineWidth=M*(l?.16:.08),i.stroke(),(e.samples-p+e.id)%4===0){const w=(e.samples-p+e.id)%8===0?1:-1;$e(i,g+w*t*(.1+p*.017),v-p*t*.028,M*.1,M*.14,r?kn:_t)}f=g,d=v}i.globalAlpha=1}function eg(i,e,t){Nt(i,_o,0,0,e*.88,e*1.21),$e(i,0,0,e*.35,e*.53,gs),$e(i,0,0,e*(.17+t*.06),e*.36,_t),$e(i,0,0,e*.48,e*.045,_t)}function bT(i,e,t,n,s){const r=e*(t?.98:.69),o=Math.sin(n*23+s)*.13;i.scale(r,r),Nt(i,Rc,0,-.2,.94,1.28),i.globalCompositeOperation="source-over",i.beginPath(),i.moveTo(0,.43),i.bezierCurveTo(-.38,.33,-.53,-.1,-.32,-.92+o),i.quadraticCurveTo(-.26,-.53,-.18,-.47),i.quadraticCurveTo(-.24,-.81,o,-1.52),i.bezierCurveTo(.01,-.93,.29,-.75,.24,-.44),i.quadraticCurveTo(.37,-.53,.36,-.73-o),i.bezierCurveTo(.54,-.21,.35,.33,0,.43),i.fillStyle=mo,i.fill(),i.beginPath(),i.moveTo(0,.34),i.bezierCurveTo(-.22,.3,-.41,-.11,-.18,-.48),i.lineTo(-.13,-.29),i.quadraticCurveTo(-.06,-.5,o*.6,-1.05),i.bezierCurveTo(.19,-.56,.5,.1,0,.34),i.fillStyle=t?kn:"#ffca46",i.fill(),i.globalCompositeOperation="lighter",Nt(i,Cc,0,.02,.54,.67),$e(i,0,.05,t?.56:.38,.4,_t),t&&(Zt(i,0,-.05,.52+o*.2,.033,kn),$e(i,0,.03,.1,.66,_t));for(let a=0;a<4;a++){const l=(n*3.5+s+a*.37)%1,c=(a%2?1:-1)*(.22+l*.32),h=(1-l)*.075;$e(i,c,-.33-1.35*l,h,h*2.8,a%2?ya:kn)}}function tg(i,e,t,n,s="luna",r=!1){const o=s==="ember",a=s==="fern",l=a?Hs:o?r||!t?kn:Eu:t?sn:ao,c=a?La:o?Rc:t?Os:Gs;i.scale(e,e),Nt(i,c,0,.22,1.36,.83),o&&r&&Nt(i,Cc,0,.18,.95,.62),i.globalCompositeOperation="source-over",i.beginPath(),i.moveTo(-1,-.56),i.bezierCurveTo(-.72,.89,.72,.89,1,-.56),i.quadraticCurveTo(0,.96,-1,-.56),i.fillStyle=a?t?"#50b676":"#16d596":o?t?Eu:mo:t?"#27b9e9":"#fc4178",i.fill(),i.globalCompositeOperation="lighter",i.strokeStyle=a?Hs:o?kn:t?"#a6faff":"#ffbf78",i.lineWidth=.046,i.beginPath(),i.moveTo(-1,-.56),i.bezierCurveTo(-.72,.89,.72,.89,1,-.56),i.stroke(),i.lineWidth=.017,i.beginPath(),i.moveTo(-.86,-.51),i.quadraticCurveTo(.12,.57,.68,-.29),i.strokeStyle=l,i.stroke();for(const h of[-1,1]){const u=(n+h*.2+1)%1,f=h*(.95-.45*u),d=-.45-.78*u;i.globalAlpha=1-u,$e(i,f,d,.072,.135,l),i.globalAlpha=1,Nt(i,c,h*.95,-.43,.25,.55),$e(i,h*.97,-.5,.088,.19,_t)}$e(i,0,.48,.32,.26,_t)}const Hp=new Path2D("M0 .55 Q-.49 .12 -.16 -.33 Q-.06 -.48 0 -.63 Q.39 .06 0 .55Z"),TT=new Path2D("M0 .55 Q-.06 -.05 0 -.63 Q.39 .06 0 .55Z"),Ru=new Path2D("M0 0 C-.24 -.2 -.53 -.8 0 -1 C.48 -.68 .33 -.32 0 0Z"),wT=new Path2D("M0 0 C-.47 -.45 .38 -.75 0 -.99 C-.19 -1.09 -.28 -.85 -.16 -.83 Q-.09 -.83 -.16 -.9");function ET(i,e,t,n){const s=e*(t?1.08:.78);i.scale(s,s),Nt(i,La,0,-.12,.88,1.2),i.globalCompositeOperation="source-over",i.fillStyle="#14bb8a",i.fill(Hp),i.fillStyle=t?Hs:Ca,i.fill(TT),i.strokeStyle=_t,i.lineWidth=.032,i.stroke(Hp),$e(i,-.05,.01,.145,.49,_t),t&&(i.rotate(n*6),i.scale(.36,.36),ng(i))}function ng(i){i.fillStyle="#ffbfa0",i.strokeStyle=_t,i.lineWidth=.09;for(let e=0;e<5;e++)i.rotate(li/5),i.fill(Ru),i.stroke(Ru);$e(i,0,0,.55,.55,_t),$e(i,0,0,.29,.29,gs)}function AT(i,e,t){for(const n of e.blooms){if(n.ticks>=Ls)continue;const s=n.ticks/Ls,r=1-Math.max(0,1-s*6)**3,o=Math.min(1,(1-s)*7),a=n.ticks%tc/tc,l=Math.max(0,1-Math.abs(a-.5)*4)**2,c=t*Cl;i.save(),i.translate(n.x*t,n.z*t*Math.SQRT1_2),i.scale(c,c*Math.SQRT1_2),i.globalCompositeOperation="lighter",i.globalAlpha=o*(.42+.48*l),Nt(i,La,0,0,1.5*r,1.5*r),i.lineCap="round",i.rotate(s*.23),i.scale(r,r);for(let u=0;u<6;u++){i.rotate(li/6),i.globalAlpha=(.58+.37*l)*o,i.strokeStyle=Ca,i.lineWidth=.018,i.stroke(wT),i.beginPath(),i.arc(0,0,1,-1.56,-.93),i.lineWidth=.014,i.stroke(),i.save(),i.translate(.089,-.63),i.rotate(1.07),i.scale(.158,.226+.13*l),i.fillStyle=Hs,i.fill(Ru),i.restore(),i.globalAlpha=o,$e(i,-.155,-.88,.056+l*.075,.116+l*.11,Hs);const f=(s*2+u*.37)%1;i.globalAlpha=o*Math.sin(f*Math.PI),$e(i,.25+.19*f,-.58-.46*f,.038,.083,_t)}i.globalCompositeOperation="source-over",i.globalAlpha=o;const h=.192+.062*l;i.scale(h,h*1.3),ng(i),i.restore()}}function RT(i,e,t,n,s){const r=e.id?1:1-(n-e.retired)/.14;if(!(r<=0)){if(i.save(),i.globalCompositeOperation="lighter",ST(i,e,t,r,s),e.id){const o=Au(e.samples);i.translate((e.x+e.launchX*o)*t,(e.z-1+e.launchZ*o)*t*Math.SQRT1_2),i.rotate(-Math.atan2(Math.sin(e.heading),Math.cos(e.heading)*Math.SQRT1_2)),e.kind==="slice"?tg(i,t*1.34*Math.min(1,.42+e.age*7),e.returning,e.age*3,s,e.flare):e.woven?(Nt(i,Os,0,0,t*.7,t*1.18),i.scale(t,t),i.globalCompositeOperation="source-over",i.beginPath(),i.moveTo(0,.61),i.lineTo(-.22,-.07),i.lineTo(0,-.51),i.lineTo(.22,-.07),i.closePath(),i.fillStyle="#7352bf",i.fill(),i.strokeStyle=sn,i.lineWidth=.05,i.stroke(),$e(i,0,-.06,.38,.45,_t)):s==="ember"?bT(i,t,e.flare,n,e.id*2.7):s==="fern"?ET(i,t,e.seed,e.age):eg(i,t,Math.sin(n*18+e.id*2.7))}i.restore()}}function vo(i,e,t,n,s,r){const o=1-(1-t)**3;for(let a=0;a<s;a++){const l=n+a*2.4,c=Math.sin(l),h=Math.cos(l),f=e*(.55+.45*Math.cos(n+a*4.1)**2)*o,d=f*c,p=f*h+e*.25*t*t,_=(1-t)*e*.055;i.fillStyle=a%3?r:_t,i.beginPath(),i.moveTo(d,p),i.lineTo(d-h*_-c*_*2,p+c*_-h*_*2),i.lineTo(d-c*_*7,p-h*_*7),i.lineTo(d+h*_-c*_*2,p-c*_-h*_*2),i.fill(),a%3===0&&$e(i,d,p,_*1.2,_*2,_t)}}function CT(i,e,t,n){const s=n==="ember",r=n==="fern",o=e.age/.4;if(o>=1||e.kind==="arc"||e.kind==="meteor")return;const a=e.kind==="slice",l=r?Ca:a?s?mo:ao:s?ya:gs,c=t*(e.killed?1.15:.91);if(i.save(),i.translate(e.x*t,(e.z-1)*t*Math.SQRT1_2),i.globalCompositeOperation="lighter",i.globalAlpha=(1-o)**2*(a?.62:.38),e.kind==="bloom"){i.globalAlpha=1-o,$e(i,0,0,c*.16*(1-o),c*.47*(1-o),Hs),i.restore();return}if(Nt(i,r?La:s?Rc:a?Gs:_o,0,0,c,c),i.globalAlpha=1-o,o<.42){const h=1-o/.42;if(i.save(),i.rotate(-e.angle+(a?Math.PI/2:.34)),a){const u=c*(1-h);i.lineWidth=1.8*h,i.strokeStyle=r?Hs:s?kn:"#ff94c7",i.beginPath(),i.moveTo(-u*.29,-c),i.quadraticCurveTo(.3*c,0,-u*.29,c),i.stroke(),$e(i,0,u,.09*c*h,.65*c*h,_t),$e(i,0,-u,.09*c*h,.65*c*h,_t)}$e(i,0,0,c*h*.25,c*h*(a?1.17:.67),_t),i.restore(),i.globalAlpha=h*.7,Zt(i,0,0,c*(.72-.56*h*h),1+2*h,l)}i.globalAlpha=(1-o)*.87,vo(i,c*1.26,o,e.angle+e.x*.31,e.killed?9:5,l),i.restore()}function LT(i,e,t){const n=e.orbit,s=n.age/Ll;if(s>=1)return;const r=t*Su;i.save(),i.translate(e.x*t,(e.z-.8)*t*Math.SQRT1_2),i.scale(1,Math.SQRT1_2),i.rotate(-n.angle),i.globalCompositeOperation="lighter";const o=Math.min(1,(1-s)*9,s*16);i.globalAlpha=.33*o,Zt(i,0,0,r,1.25,ao);for(let a=0;a<2;a++){i.rotate(Math.PI);const l=a?ao:sn;for(let c=0;c<18;c++){const h=c/18,u=Math.PI*.5+h*1.96;i.beginPath(),i.arc(0,0,r,u,u+.115),i.globalAlpha=(1-h)*o*.29,i.strokeStyle=l,i.lineWidth=(1-h)*t*.77,i.stroke(),i.globalAlpha=(1-h)*o,i.lineWidth=(1-h)*t*.15,i.stroke(),c%4===1&&$e(i,Math.cos(u)*r*1.13,Math.sin(u)*r*1.13,t*.085,t*.16,_t)}i.save(),i.translate(0,r),i.rotate(-Math.PI/2),i.globalAlpha=o,tg(i,t*1.2*o,a===0,s*2),i.restore()}i.restore()}function PT(i,e,t){const n=t*Math.SQRT1_2;i.save(),i.globalCompositeOperation="lighter",i.lineJoin="round";for(const s of e.links){const r=s.age/Nm;if(r>=1)continue;const o=s.x*t,a=(s.z-1)*n,l=(s.toX-s.x)*t,c=(s.toZ-s.z)*n;i.beginPath(),i.moveTo(o,a),i.lineTo(o+l*.42-c*.09,a+c*.42+l*.09),i.lineTo(o+l*.54+c*.12,a+c*.54-l*.12),i.lineTo(o+l,a+c),i.globalAlpha=.55*(1-r),i.strokeStyle="#633aff",i.lineWidth=t*.37,i.stroke(),i.strokeStyle=sn,i.globalAlpha=Math.min(1,1.5*(1-r)),i.lineWidth=t*.103,i.stroke();const h=t*(.28+.38*r);$e(i,o+l,a+c,h*.65,h,_t),Zt(i,o+l,a+c,h,1.3,sn)}i.restore()}function IT(i,e,t){const n=e.flare.age;if(n>=.95)return;const s=t*Math.SQRT1_2,r=t*yu;i.save(),i.translate(e.flare.x*t,e.flare.z*s),i.globalCompositeOperation="lighter";const o=Math.max(0,1-n/.32);o>0&&(Nt(i,Cc,0,0,r*(.6+.9*o),r*(.6+.9*o)),$e(i,0,0,r*.5*o,r*.5*o,_t));const a=Math.min(1,n/.41),l=1-(1-a)**3;if(i.save(),i.scale(1,Math.SQRT1_2),i.globalAlpha=(1-a)**1.4,Zt(i,0,0,r*(.2+.8*l),2.4*(1-a)+.6,kn),Zt(i,0,0,r*(.12+.74*l),1.1,mo),a<1){i.rotate(.45*a);for(let h=0;h<8;h++){i.rotate(Math.PI/4);const u=r*(.23+l*(h%2?.56:.88));$e(i,0,u,.062*r*(1-a),r*.35*(1-a),h%2?ya:kn)}}i.restore();const c=10;for(let h=0;h<c;h++){const u=h/c*.45,f=n-u;if(f<0||f>.6)continue;const d=f/.6,p=h*2.39996,_=r*(.2+.95*(1-(1-d)**2)),m=Math.cos(p)*_,g=Math.sin(p)*_*Math.SQRT1_2-r*.4*d*d,v=r*.1*(1-d);i.globalAlpha=1-d,$e(i,m,g,v,v*1.6,h%2?kn:ya)}i.globalAlpha=1,i.restore()}function NT(i,e,t){const n=e.star.age;if(n>=or+.5)return;i.save(),i.translate(e.star.x*t,e.star.z*t*Math.SQRT1_2),i.scale(1,Math.SQRT1_2),i.globalCompositeOperation="lighter";const s=t*bu,r=Math.min(1,n/or);if(i.rotate(-n*2.3),n<or){i.globalAlpha=.48+.25*r,Zt(i,0,0,s,1,"#bb8eff");for(let o=0;o<6;o++){i.rotate(li/6),i.beginPath(),i.moveTo(s,0),i.bezierCurveTo(s*.86,-s*.61,s*.14,-s*.52,0,0),i.strokeStyle=o%2?"#bf66ff":"#719aff",i.lineWidth=t*.065,i.stroke();const a=(r*2+o*.42)%1,l=s*(1-a),c=-a*1.45;$e(i,Math.cos(c)*l,Math.sin(c)*l,t*.1,t*.19,_t)}}else{const o=(n-or)/.5;i.globalAlpha=(1-o)**2;const a=1-(1-o)**4;Nt(i,Os,0,0,s*.86,s*.86),Zt(i,0,0,s*(1+.19*o),t*(.14-.12*o),"#ee9fff"),Zt(i,0,0,s*(.19+.85*a),1.4,sn);for(let l=0;l<12;l++){i.rotate(li/12);const c=s*(l%2?.62:.9)*(.38+.62*a);i.beginPath(),i.moveTo(t*.35,0),i.quadraticCurveTo(c*.75,-t*.34,c,0),i.quadraticCurveTo(c*.67,t*.18,t*.35,0),i.fillStyle=l%2?"#7331c4":"#964bdb",i.fill(),$e(i,c,0,t*.28,t*.12,sn)}vo(i,s*.87,.25+.75*o,2.3,12,"#dfacff"),$e(i,0,0,t*(1-o),t*1.23*(1-o),_t)}i.restore()}function DT(i,e,t){const n=e.time-e.evolvedAt;if(n>.85)return;const s=n/.85;i.save(),i.translate(e.x*t,(e.z-1)*t*Math.SQRT1_2),i.globalCompositeOperation="lighter",i.globalAlpha=1-s,i.rotate(s*1.2),Zt(i,0,0,t*(1.28+3*s),2,gs),vo(i,4*t,s,.25,14,e.evolution==="eclipse"?ao:sn),i.restore()}function UT(i,e,t){const n=e.star.age-kr;if(n>.38)return;const s=t*Um;if(i.save(),i.translate(e.star.x*t,e.star.z*t*Math.SQRT1_2),i.globalCompositeOperation="lighter",n<0){const r=1+n/kr;i.save(),i.scale(1,Math.SQRT1_2),i.globalAlpha=Math.min(1,r*6)*.85,Nt(i,Os,0,0,s,s),Zt(i,0,0,s,1,"#83a4ff"),Zt(i,0,0,s*(1-.78*r),1.5,sn),i.rotate(r*1.6);for(let a=0;a<8;a++)i.rotate(li/8),$e(i,0,s,s*.055,s*(a%2?.07:.17),a%2?sn:_t);i.restore();const o=Math.min(1,-n/.48);i.translate(o*s*1.32,-o*s*2.95),i.rotate(.42),i.globalAlpha=1-o**4,Nt(i,Os,0,-s*.5,s*.49,s*2.3),$e(i,0,-s*.75,s*.11,s*.97,sn);for(let a=0;a<5;a++){const l=(r*2+a*.23)%1;$e(i,Math.cos(a*4.4)*s*.22,-s*l*1.42,s*.046,s*.08,sn)}i.rotate(r*3),eg(i,s*.91,1)}else{const r=n/.38,o=1-(1-r)**3;i.globalAlpha=1-r,i.save(),i.scale(1,Math.SQRT1_2),Nt(i,Os,0,0,s*1.5,s*1.5),Zt(i,0,0,s*(.22+o*.85),1+4*(1-r),sn),i.restore(),Nt(i,_o,0,0,s*(1-r),s*(1-r)),$e(i,0,0,s*(1-r)*.55,s*(1-r)*.84,_t),i.rotate(.36+r*.44),$e(i,0,0,s*(1-r)*1.6,s*(1-r)*.12,sn),vo(i,s*1.26,r,e.star.z,18,sn)}i.restore()}function Vp(i,e,t,n,s){const r=n/.3,o=s*(.36+1.18*(1-(1-r)**3));i.save(),i.translate(e*s,t*s*Math.SQRT1_2),i.globalCompositeOperation="lighter",i.globalAlpha=1-r,Nt(i,Gs,0,0,o*1.42,o),Nt(i,_o,0,-o*.35,o*.56,o*1.25),vo(i,o*1.17,r,e+t,10,"#ff743c"),i.scale(1,Math.SQRT1_2),Zt(i,0,0,o,1+3*(1-r),"#ff966b"),i.restore()}function Wp(i,e,t,n,s,r,o){const a=r?va:ic,l=(a-s-Yo)/(a-Yo),c=o*Math.SQRT1_2,h=e.launchX*o,u=(e.launchZ-(r?3.54:1.72))*c,f=t*o-h,d=n*c-u,p=c*(r?4.5:3.25),_=Math.max(0,l),m=h+_*f,g=u+_*d-4*p*_*(1-_),v=o*(r?.235:.2);if(i.save(),_===0){const w=(a-s)/Yo;i.globalAlpha=w,Zt(i,h,u,v*(3-1.7*w),1.6,"#ff987a")}i.globalCompositeOperation="lighter",_<.16&&(i.save(),i.globalAlpha*=1-_/.16,Nt(i,Gs,h,u,o*.8,o*.8),$e(i,h,u,v*2.7,v*2.5,"#ff9037"),i.restore()),i.lineCap="round";let y=m,M=g;for(let w=0;w<10&&_>w*.032;w++){const E=Math.max(0,_-(w+1)*.032),x=h+E*f,b=u+E*d-4*p*E*(1-E),C=1-w*.1;i.beginPath(),i.moveTo(y,M),i.lineTo(x,b),i.strokeStyle="#ff311a",i.lineWidth=v*C*1.46,i.globalAlpha=.46*C,i.stroke(),i.strokeStyle="#ffb251",i.lineWidth=v*C*.42,i.globalAlpha=.88*C,i.stroke(),(w===4||w===7)&&$e(i,x+Math.cos(E*19)*v,b-v*.55,v*.22,v*.32,"#ff7946"),y=x,M=b}Nt(i,Gs,m,g,v*3.3,v*3.3),_>0&&(i.globalAlpha=1),i.globalCompositeOperation="source-over",Zt(i,m,g,v,1.5,"#ffe39c"),i.fillStyle="#671336",i.fill(),$e(i,m,g,v*.73,v*.85,"#ff8843"),$e(i,m,g,v*.39,v*.46,_t),i.restore()}function OT(i,e,t,n,s){i.save(),i.translate(e,t-n);const r=Math.min(1,s/.42),o=Math.max(0,1-s/2.35);i.globalCompositeOperation="lighter",i.globalAlpha=o,Nt(i,_o,0,0,n*4*r,n*6*o),$e(i,0,0,n*4*o,n*2*r,_t),Zt(i,0,0,n*(.5+s*5),n*.1*o+.3,gs),vo(i,n*4,Math.min(1,s/1.45),.69,26,gs);for(let a=0;a<18;a++){const l=a*2.4,c=s/(1.3+.7*(a%4)/3);if(c>=1)continue;const h=n*(1-Math.exp(-c*6))*(1.5+a%5),u=n*(.04+.12*Math.sin(c*Math.PI)**2);$e(i,Math.cos(l)*h,Math.sin(l)*h-n*c*2,u,u*1.75,_t)}i.translate(0,-n*(.6+s)),i.scale(n,n),i.rotate(s*.35),i.strokeStyle=_t,i.lineWidth=.055,i.beginPath(),i.moveTo(-.74,-.5),i.lineTo(-.34,-.08),i.lineTo(0,-.68),i.lineTo(.34,-.08),i.lineTo(.74,-.5),i.lineTo(.55,.32),i.lineTo(-.55,.32),i.closePath(),i.stroke(),i.restore()}function FT(i,e,t,n){const s=e.crown,r=li/s.wheelCount,o=t*Lp,a=t*8.5;i.save(),i.scale(1,Math.SQRT1_2),i.rotate(s.wheelAngle);for(let l=0;l<s.wheelCount;l++){const c=!s.embers[l].active,h=c?r-Math.asin(Pm/Lp):r*.46;if(i.beginPath(),i.arc(0,0,o,-h,h),i.arc(0,0,a,h,-h,!0),i.closePath(),i.fillStyle=c?"#20d3ba5c":"#e5213b35",i.fill(),c){i.lineWidth=2,i.strokeStyle="#7effe9",i.stroke();for(let u=3;u<=7;u+=1.25){const f=u*t;i.beginPath(),i.moveTo(f-t*.28,-t*.37),i.lineTo(f,0),i.lineTo(f-t*.28,t*.37),i.stroke()}}else{i.beginPath(),i.moveTo(o,0),i.lineTo(a,0),i.strokeStyle="#ff756ee0",i.lineWidth=1.5,i.stroke();const u=t*vf;$e(i,t*(1.85+n*1.2),0,u*1.3,u,"#ffd9a9")}i.rotate(r)}Zt(i,0,0,o,2,"#f04255"),i.beginPath(),i.arc(0,0,o,-Math.PI/2,-Math.PI/2+li*n),i.strokeStyle="#ffedb4",i.lineWidth=3.5,i.stroke(),i.restore()}function kT(i,e,t){const n=e.boss,s=e.crown,r=t*Math.SQRT1_2,o=n.x*t,a=n.z*r;if(i.save(),e.time-xi<.75){const l=(e.time-xi)/.75;i.globalCompositeOperation="lighter",i.globalAlpha=(1-l)**2,Nt(i,Os,o,a-t*l,t*3,t*(2.6+l*3)),i.globalAlpha=1-l;for(let c=0;c<12;c++){const h=li*c/12+l,u=l*(2+c%4*.61);$e(i,o+Math.cos(h)*1.46*t,a+(Math.sin(h)*1.46-u)*r,t*.08,t*.24,c%2?gs:sn)}}else if(s.transition>0){const l=1-s.transition/Ec;i.globalCompositeOperation="lighter",i.globalAlpha=Math.min(1,(1-l)*4),Nt(i,Os,o,a-t,t*2.7,t*3),Zt(i,o,a-t,t*1.66,2,sn);for(let c=0;c<8;c++){const h=l*1.2+c*li/8;$e(i,o+Math.cos(h)*t*1.66,a+Math.sin(h)*t*1.66-t,t*.11,t*.19,_t)}}else if(s.pattern==="charge"&&s.age>Dn){const l=(s.age-Dn)/oo,c=Math.atan2(s.lane.dz,s.lane.dx);i.translate(o,a),i.scale(1,Math.SQRT1_2),i.rotate(c),i.globalCompositeOperation="lighter",i.globalAlpha=Math.sin(Math.PI*l),Nt(i,Gs,-t,0,t*2.6,t*1.65);for(const h of[-1,1])for(let u=0;u<5;u++){const f=(l*2.3+u*.382)%1,d=Math.sin(f*Math.PI)*t;$e(i,-t*f*2.4,h*t*(.8+u*.09),d*.68,d*.047,_t)}}else if(s.pattern==="wheel"){const l=Math.min(1,s.age/Fi),c=t*vf;if(l<1)i.save(),i.beginPath(),i.rect(-Et*t,-Et*r,2*Et*t,2*Et*r),i.clip(),i.translate(o,a),FT(i,e,t,l),i.restore();else for(const h of s.embers){if(!h.active)continue;const u=h.x*t,f=h.z*r;i.globalCompositeOperation="lighter";const d=Math.min(.11,s.age-Fi);i.beginPath(),i.moveTo(u,f),i.lineTo(u-h.vx*d*t,f-h.vz*d*r),i.lineWidth=c*.86,i.lineCap="round",i.strokeStyle="#fb43248c",i.stroke(),Nt(i,Gs,u,f,c*2.7,c*2.7),i.globalCompositeOperation="source-over",Zt(i,u,f,c,1.6,"#ffd594"),i.fillStyle="#b01834",i.fill(),$e(i,u,f,c*.53,c*.85,_t)}}i.restore()}function BT(i,e,t){for(const s of e.foes)s.hp&&s.warning&&Wp(i,s,s.markX,s.markZ,s.warning,!1,t),e.time-s.burst<.3&&Vp(i,s.markX,s.markZ,e.time-s.burst,t);if(!e.boss)return;const n=e.crown;if(e.bossDefeated){OT(i,e.boss.x*t,e.boss.z*t*Math.SQRT1_2,t,e.triumph);return}for(const s of n.seals)n.sealTime&&(s===n.seals[0]||n.sealTime<va-Yo)&&Wp(i,e.boss,s.x,s.z,n.sealTime,!0,t),e.time-n.sealBurst<.3&&Vp(i,s.x,s.z,e.time-n.sealBurst,t);kT(i,e,t)}function zT(i,e,t){for(const n of e.foes){if(!n.hp||!n.warning)continue;const s=1-n.warning/ic,r=t*Dm;i.save(),i.translate(n.markX*t,n.markZ*t*Math.SQRT1_2),i.scale(1,Math.SQRT1_2),Zt(i,0,0,r,2,"#ff7964"),i.fillStyle="#c417334c",i.fill(),Zt(i,0,0,r*s,1.5,"#ffb37e"),i.fillStyle="#ff343b86",i.fill(),i.strokeStyle="#ffccb4",i.lineWidth=2;for(let o=0;o<4;o++)i.rotate(li/4),i.beginPath(),i.moveTo(-r*.1,r*.89),i.lineTo(0,r*.7),i.lineTo(r*.1,r*.89),i.stroke();i.restore()}}function GT(i,e,t,n,s,r){const o=e.releaseIn;if(!e.casting||o>12||o<-6)return;const a=o>0?(1-o/12)**2:1+o/6,l=e.attack===2,c=t*(l?.87:.54);i.save(),i.translate(n*t,s*t*Math.SQRT1_2),i.globalCompositeOperation="lighter",i.globalAlpha=a,Nt(i,e.witch==="fern"?La:r?l?Cc:Rc:l&&e.ranks.slice?Gs:_o,0,0,c,c),$e(i,0,0,c*.66,c*.51,_t),i.rotate(e.time*7);for(let h=0;h<4;h++)i.rotate(li/4),$e(i,(1-a)*c,0,c*.09,c*.13,r?kn:l?sn:gs);i.restore()}function HT(i,e,t,n,s){if(e.bossDefeated)return;const r=e.witch==="ember";e.evolution&&(DT(i,e,t),e.star.nova?NT(i,e,t):e.evolution==="eclipse"&&LT(i,e,t)),e.witch==="fern"&&AT(i,e,t),UT(i,e,t),GT(i,e,t,n,s,r);for(const h of e.shots)!h.anchored&&h.samples&&(h.launchX=n-h.trailX[0],h.launchZ=s-h.trailZ[0]+1,h.anchored=!0),RT(i,h,t,e.time,e.witch);for(const h of e.impacts)CT(i,h,t,e.witch);if(r&&IT(i,e,t),e.evolution==="loom"&&PT(i,e,t),zT(i,e,t),e.boss)return;i.textAlign="center",i.lineJoin="round";const o=Math.max(14,t*.49),a=e.x*t,l=(e.z-1.52)*Math.SQRT1_2*t;i.font=`700 ${o}px "Nunito Sans",sans-serif`;let c=0;for(const h of e.impacts){if(c===tr.length)break;if(h.age>=.56||h.kind==="arc")continue;const u=h.age/.56,f=h.x*t+Math.sin(h.angle)*u*.32*t,d=((h.z-1)*Math.SQRT1_2-.52-1.33*Math.sqrt(u))*t,p=o*(h.count>1?2:1.15);if(Math.abs(f-a)<p+.7*t&&Math.abs(d-o*.4-l)<.85*t+o*.65)continue;let _=!1;for(let g=0;g<c;g+=3)if(Math.abs(f-tr[g])<p+tr[g+2]&&Math.abs(d-tr[g+1])<o*1.28){_=!0;break}if(_)continue;tr[c++]=f,tr[c++]=d,tr[c++]=p,i.globalAlpha=Math.min(1,(1-u)*2.4);const m=h.count>1?`${h.amount} × ${h.count}`:String(h.amount);i.lineWidth=3,i.strokeStyle="#251532",i.strokeText(m,f,d),i.fillStyle=h.kind==="bloom"?Ca:h.killed?"#ffdf85":_t,i.fillText(m,f,d)}i.globalAlpha=1}const tr=new Float32Array(24),Qo=Math.PI*2,Cu="#fff6e2";function Lc(i){const e=document.createElement("canvas");e.width=e.height=96;const t=e.getContext("2d"),n=t.createRadialGradient(48,48,0,48,48,48);return n.addColorStop(0,i+"f0"),n.addColorStop(.18,i+"9c"),n.addColorStop(.43,i+"44"),n.addColorStop(.7,i+"13"),n.addColorStop(1,i+"00"),t.fillStyle=n,t.fillRect(0,0,96,96),e}const VT=Lc("#ff2d4e"),wf=Lc("#ff5316"),Xp=Lc("#1be593"),WT=Lc("#b9a98f");function gr(i,e,t,n,s,r){i.drawImage(e,t-s,n-r,s*2,r*2)}function lo(i,e,t,n,s,r){i.fillStyle=r,i.beginPath(),i.moveTo(e,t-s),i.quadraticCurveTo(e+n*.08,t-s*.12,e+n,t),i.quadraticCurveTo(e+n*.08,t+s*.12,e,t+s),i.quadraticCurveTo(e-n*.08,t+s*.12,e-n,t),i.quadraticCurveTo(e-n*.08,t-s*.12,e,t-s),i.fill()}function XT(i,e,t,n,s,r){i.beginPath(),i.arc(e,t,n,0,Qo),i.lineWidth=s,i.strokeStyle=r,i.stroke()}function $T(i,e,t,n){const s=t*Math.SQRT1_2,r=e.aimX-e.originX,o=e.aimZ-e.originZ,a=Math.hypot(r,o)*t;if(a<1)return;const l=e.intent>0,c=l?1-e.intent/sc:1,h=l?0:1-e.dash/oc,u=Om*t;i.save(),i.translate(e.originX*t,e.originZ*s),i.scale(1,Math.SQRT1_2),i.rotate(Math.atan2(o,r)),i.lineCap="round",l||(i.strokeStyle="#ffc69a42",i.lineWidth=u*.6,i.beginPath(),i.moveTo(0,0),i.lineTo(a*h,0),i.stroke()),i.save();const f=t*.73;i.beginPath(),i.rect(a*h+f,-u-3,a*(1-h)+u,2*u+6),i.clip(),i.beginPath(),i.moveTo(a*h,0),i.lineTo(a,0),i.globalAlpha=.73,i.lineWidth=u*2+2,i.strokeStyle="#f4514d",i.stroke(),i.lineWidth=u*2-1,i.globalAlpha=.47,i.strokeStyle="#461433",i.stroke(),i.strokeStyle="#eb3042",i.globalAlpha=.24+.4*c,i.lineWidth=u*(.25+1.58*c),i.stroke(),l&&e.intent<.16&&(i.strokeStyle="#ffdfae",i.globalAlpha=(.16-e.intent)*2.8,i.stroke()),i.globalAlpha=l?.65+.35*c:.9,i.strokeStyle=l?"#ffdb94":Cu,i.lineWidth=t*.065;const d=l?0:a*h;for(let p=d+t*(n*(l?2.4:6.5)%1);p<a;p+=t*.78){const _=u*(.7+.3*c);i.beginPath(),i.moveTo(p-t*.26,-_*.58),i.lineTo(p,0),i.lineTo(p-t*.26,_*.58),i.stroke()}if(i.restore(),i.globalAlpha=1,!l){const p=a*h;i.globalCompositeOperation="lighter",gr(i,VT,p-t*.47,0,t*.88,t*.88);for(let _=0;_<5;_++){const m=(_*.37+n*3%.37)*t,g=Math.sin(_*2.6+e.originX)*u*.9,v=t*(.22-_*.02);i.globalAlpha=.5-_*.08,gr(i,WT,p-m,g,v,v*.8)}i.globalAlpha=.8,i.globalCompositeOperation="source-over",i.strokeStyle=Cu,i.lineWidth=t*.05;for(let _=-1;_<=1;_+=2)i.beginPath(),i.moveTo(p-t*.1,_*u*.4),i.quadraticCurveTo(p-t*.55,_*u*.85,p-t*1.2,_*u*.65),i.stroke();i.globalAlpha=1}i.restore()}function qT(i,e,t,n){const s=t*Math.SQRT1_2,r=1-e.intent/rc,o=e.x*t,a=e.z*s,l=e.aimX*t,c=e.aimZ*s;i.save(),i.globalAlpha=.63+.35*r,i.strokeStyle="#9d122f",i.lineWidth=Math.max(3,t*.12),i.beginPath(),i.moveTo(o,a),i.lineTo(l,c),i.stroke(),i.strokeStyle=r>.8?"#fff3c2":"#ff9a69",i.lineWidth=Math.max(1.25,t*.045),i.stroke();const h=n*1.6%1;lo(i,o+(l-o)*h,a+(c-a)*h,t*.1,t*.16,"#ffcf9e"),i.restore(),i.save(),i.translate(o,(e.z-.75)*s),i.globalCompositeOperation="lighter";const u=t*(.16+.42*r*r);i.globalAlpha=.3+.7*r,gr(i,wf,0,0,u,u),lo(i,0,0,u*.42,u*.64,"#fff3b0"),i.restore()}function ZT(i,e,t){const n=t*Math.SQRT1_2,s=Math.atan2(e.vz*Math.SQRT1_2,e.vx),r=t*Fm;i.save(),i.translate(e.x*t,e.z*n),i.rotate(s),i.globalCompositeOperation="lighter",gr(i,wf,-r*.6,0,r*1.7,r*1.7),i.globalCompositeOperation="source-over",i.beginPath(),i.moveTo(r*1.3,0),i.lineTo(r*.05,-r*.57),i.lineTo(-r*2.7,-r*.08),i.lineTo(-r*2.7,r*.08),i.lineTo(r*.05,r*.57),i.closePath(),i.strokeStyle="#70132b",i.lineWidth=2,i.stroke(),i.fillStyle="#ff412d",i.fill(),i.beginPath(),i.moveTo(r*1.3,0),i.lineTo(-r*.15,-r*.15),i.lineTo(-r*1.7,-r*.04),i.lineTo(-r*1.7,r*.04),i.lineTo(-r*.15,r*.15),i.closePath(),i.fillStyle="#ffd083",i.fill(),lo(i,r*.95,0,r*.34,r*.2,"#fff6d8"),i.restore()}function YT(i,e,t,n){const s=t*Math.SQRT1_2,r=1-e.intent/yf;i.save(),i.translate(e.x*t,(e.z-3.23)*s);const o=Math.max(11,t*.4);i.fillStyle="#152436",i.beginPath(),i.arc(0,0,o,0,Qo),i.fill(),i.lineWidth=2,i.strokeStyle="#66ffbc",i.beginPath(),i.arc(0,0,o,-Math.PI/2,r*Qo-Math.PI/2),i.stroke(),i.scale(o/12,o/12),i.rotate(.2*Math.sin(n*15)),i.fillStyle="#ffdc84",i.beginPath(),i.moveTo(-7,4),i.bezierCurveTo(-3,1,-7,-6,0,-6),i.bezierCurveTo(7,-6,3,1,7,4),i.fill(),i.beginPath(),i.arc(0,5,1.8,0,Math.PI),i.fill(),i.restore(),i.save(),i.translate(e.x*t,e.z*s),i.scale(1,Math.SQRT1_2),i.globalCompositeOperation="lighter",i.globalAlpha=.25+.5*r,gr(i,Xp,0,0,t*1.1,t*1.1);for(let a=0;a<2;a++){const l=t*(.5+a*.42)*(.55+.45*r)+t*.08*Math.sin(n*5+a*2);i.globalAlpha=(.48-a*.14)*(.35+.65*r),XT(i,0,0,l,t*.055,"#1be593")}i.restore();for(let a=0;a<3;a++){const c=a*(Qo/3)+(1-r)*2.3*(a%2?1:-1),h=Tu*r,u=(e.x+Math.sin(c)*h)*t,f=(e.z+Math.cos(c)*h)*s;i.save(),i.translate(u,f),i.globalCompositeOperation="lighter",i.globalAlpha=r*r;const d=t*.3*r;gr(i,Xp,0,0,d,d),lo(i,0,-d*.2,d*.46,d*.76,"#eafff0"),i.restore()}}function KT(i,e,t,n,s){const r=(e.x-n)*t,o=(e.z-s-.75)*t*Math.SQRT1_2,a=innerWidth/2-17,l=Math.max(32,innerHeight/2-(o<0?100:22));if(Math.abs(r)<a&&Math.abs(o)<l)return;const c=Math.min(a/Math.abs(r),l/Math.abs(o));i.save(),i.translate(n*t+r*c,s*t*Math.SQRT1_2+o*c),i.rotate(Math.atan2(o,r)),i.beginPath(),i.moveTo(12,0),i.lineTo(-7,9),i.lineTo(-3,0),i.lineTo(-7,-9),i.closePath(),i.fillStyle="#f33641",i.strokeStyle="#ffdf93",i.lineWidth=1.7,i.fill(),i.stroke(),i.restore()}function QT(i,e,t,n,s){for(const r of e.foes){if(r.kind<St)continue;const o=e.time-r.silenced;if(o<.29){i.save(),i.translate(r.x*t,(r.z-1.3)*t*Math.SQRT1_2),i.globalAlpha=1-o/.29;for(let a=0;a<7;a++)i.rotate(Qo/7),lo(i,t*(.38+o*3.3),0,t*.21,t*.11,"#87ffdc");i.restore()}if(r.hp)if(r.kind!==Tn&&(r.intent>0||r.dash>0)&&KT(i,r,t,n,s),r.kind===St)(r.intent>0||r.dash>0)&&$T(i,r,t,e.time);else if(r.kind===dn){r.intent>0&&qT(i,r,t,e.time);const a=e.time-r.released;if(a<.17){const l=t*(1-a/.17),c=r.originX*t,h=(r.originZ-.6)*t*Math.SQRT1_2;gr(i,wf,c,h,l,l),lo(i,c,h,l*.27,l*.53,Cu)}}else r.kind===Tn&&r.intent>0&&YT(i,r,t,e.time)}for(const r of e.thorns)r.life>0&&ZT(i,r,t)}const JT=""+new URL("luna-voice-CeIqU98j.mp3",import.meta.url).href,jT=""+new URL("ember-voice-DI6qo7Zc.mp3",import.meta.url).href,e3=""+new URL("fern-voice-CvmyCDte.mp3",import.meta.url).href,t3={luna:JT,ember:jT,fern:e3},n3={start:0,avoid:1,recover:2,evolve:3,king:4,win:5,lose:6},$p=2,i3=10,s3={bolt:.05,slice:.05,hit:.04,kill:.07,hurt:.08,xp:.03,choose:.05};class r3{ctx;master;limiter;noiseBuffer;spoken;banks={};witch="luna";request=0;lastRemark=-1/0;voices=0;muted=!1;last={};unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window,t=window.AudioContext??e.webkitAudioContext;if(!t)return;const n=new t;this.ctx=n;const s=n.createDynamicsCompressor();s.threshold.value=-12,s.knee.value=6,s.ratio.value=16,s.attack.value=.002,s.release.value=.12,s.connect(n.destination);const r=n.createGain();r.gain.value=.7,r.connect(s),this.master=r,this.limiter=s,this.noiseBuffer=this.makeNoise(n);const o=n.createBuffer(1,1,n.sampleRate),a=n.createBufferSource();a.buffer=o,a.connect(n.destination),a.start()}silence(){this.request++,this.spoken?.stop(),this.spoken=void 0}prepare(e=this.witch){return this.witch=e,this.banks[e]??=fetch(t3[e]).then(t=>{if(!t.ok)throw new Error(`Voice bank: ${t.status}`);return t.arrayBuffer()}).then(t=>new OfflineAudioContext(1,1,24e3).decodeAudioData(t)).catch(t=>{console.warn("Voice unavailable",t),delete this.banks[e]})}speak(e,t=0){const n=this.ctx,s=this.master;if(!n||!s||this.muted)return;const r=n.currentTime;if((e==="avoid"||e==="recover")&&r-this.lastRemark<36)return;this.lastRemark=r,this.silence();const o=this.request;this.prepare().then(a=>{if(!a||this.request!==o||n.currentTime-r>1.5)return;const l=n.createBufferSource();l.buffer=a,l.connect(s),l.start(Math.max(n.currentTime,r+t),n3[e]*$p,$p),this.spoken=l})}mute(e){this.muted=e,e&&this.silence(),this.master&&(this.master.gain.value=e?0:.7)}play(e){const t=this.ctx;if(!t||this.muted)return;t.state==="suspended"&&t.resume();const n=t.currentTime,s=s3[e];if(s!==void 0){const o=this.last[e];if(o!==void 0&&n-o<s)return;this.last[e]=n}if(this.voices>=i3)return;const r=T3[e];this.voices++,r(this,t,n,this.release)}release=()=>{this.voices--};makeNoise(e){const t=e.createBuffer(1,e.sampleRate,e.sampleRate),n=t.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;return t}bus(e){const t=e.createGain();return t.connect(this.master),t}noise(){return this.noiseBuffer}}function Ei(i,e,t,n,s){i.frequency.setValueAtTime(t,e),i.frequency.exponentialRampToValueAtTime(Math.max(1,n),e+s)}function Jn(i,e,t,n,s){i.gain.setValueAtTime(0,e),i.gain.linearRampToValueAtTime(t,e+n),i.gain.exponentialRampToValueAtTime(8e-4,e+s)}function Pn(i,e,t,n,s,r,o,a,l){const c=e.createBufferSource();c.buffer=i.noise();const h=e.createBiquadFilter();h.type=o,h.frequency.value=a,h.Q.value=l;const u=e.createGain();return Jn(u,n,r,.002,s),c.connect(h),h.connect(u),u.connect(t),c.start(n),c.stop(n+s+.02),c}function o3(i,e,t,n){const s=i.bus(e),r=.16,o=e.createOscillator();o.type="sine",Ei(o,t,520,1180,r);const a=e.createGain();Jn(a,t,.5,.004,r),o.connect(a),a.connect(s),o.start(t),o.stop(t+r+.02);const l=e.createOscillator();l.type="triangle",Ei(l,t,1560,2600,r*.7);const c=e.createGain();Jn(c,t,.14,.002,r*.7),l.connect(c),c.connect(s),l.start(t),l.stop(t+r),l.onended=()=>{s.disconnect(),n()}}function a3(i,e,t,n){const s=i.bus(e),r=.14,o=e.createBufferSource();o.buffer=i.noise();const a=e.createBiquadFilter();a.type="bandpass",a.Q.value=1.4,a.frequency.setValueAtTime(3400,t),a.frequency.exponentialRampToValueAtTime(900,t+r);const l=e.createGain();Jn(l,t,.42,.001,r),o.connect(a),a.connect(l),l.connect(s),o.start(t),o.stop(t+r+.02),o.onended=()=>{s.disconnect(),n()}}function l3(i,e,t,n){const s=i.bus(e),r=.12,o=e.createOscillator();o.type="sine",Ei(o,t,170,60,r);const a=e.createGain();Jn(a,t,.55,.001,r),o.connect(a),a.connect(s),o.start(t),o.stop(t+r+.02),Pn(i,e,s,t,.03,.22,"highpass",2200,.8),o.onended=()=>{s.disconnect(),n()}}function c3(i,e,t,n){const s=i.bus(e),r=e.createOscillator();r.type="sine",Ei(r,t,220,55,.14);const o=e.createGain();Jn(o,t,.5,.001,.14),r.connect(o),o.connect(s),r.start(t),r.stop(t+.16);const a=t+.05,l=Pn(i,e,s,a,.22,.3,"lowpass",1600,.6);l.playbackRate.setValueAtTime(1,a),l.playbackRate.exponentialRampToValueAtTime(.4,a+.22),l.onended=()=>{s.disconnect(),n()}}function h3(i,e,t,n){const s=i.bus(e),r=.09,o=e.createOscillator();o.type="sine",Ei(o,t,900,1500,r);const a=e.createGain();Jn(a,t,.26,.003,r),o.connect(a),a.connect(s),o.start(t),o.stop(t+r+.02),o.onended=()=>{s.disconnect(),n()}}function u3(i,e,t,n){const s=i.bus(e),r=[640,860,1180];r.forEach((o,a)=>{const l=t+a*.07,c=.22,h=e.createOscillator();h.type="triangle",h.frequency.setValueAtTime(o,l);const u=e.createGain();Jn(u,l,.3,.006,c),h.connect(u),u.connect(s),h.start(l),h.stop(l+c+.02),a===r.length-1&&(h.onended=()=>{s.disconnect(),n()})}),Pn(i,e,s,t,.3,.1,"highpass",5e3,.5)}function f3(i,e,t,n){const s=i.bus(e),r=.18,o=e.createOscillator();o.type="sawtooth",Ei(o,t,140,50,r);const a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=900;const l=e.createGain();Jn(l,t,.4,.002,r),o.connect(a),a.connect(l),l.connect(s),o.start(t),o.stop(t+r+.02),o.onended=()=>{s.disconnect(),n()}}function d3(i,e,t,n){const s=i.bus(e),r=1.1,o=e.createOscillator();o.type="triangle",Ei(o,t,320,520,.5);const a=e.createGain();a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(.4,t+.1),a.gain.setValueAtTime(.4,t+.6),a.gain.exponentialRampToValueAtTime(8e-4,t+r),o.connect(a),a.connect(s),o.start(t),o.stop(t+r+.05);const l=e.createOscillator();l.type="sine",l.frequency.setValueAtTime(520*1.5,t);const c=e.createGain();c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(.16,t+.25),c.gain.exponentialRampToValueAtTime(6e-4,t+r*.9),l.connect(c),c.connect(s),l.start(t+.08),l.stop(t+r),Pn(i,e,s,t+.05,r-.1,.1,"highpass",4500,.4),o.onended=()=>{s.disconnect(),n()}}function p3(i,e,t,n){const s=i.bus(e),r=1,o=e.createOscillator();o.type="sawtooth",Ei(o,t,260,60,r);const a=e.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(1400,t),a.frequency.exponentialRampToValueAtTime(140,t+r);const l=e.createGain();l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(.42,t+.08),l.gain.exponentialRampToValueAtTime(7e-4,t+r),o.connect(a),a.connect(l),l.connect(s),o.start(t),o.stop(t+r+.05),Pn(i,e,s,t,r*.6,.12,"lowpass",600,.6),o.onended=()=>{s.disconnect(),n()}}function m3(i,e,t,n){const s=i.bus(e),o=Pn(i,e,s,t,.05,.22,"bandpass",2600,1.2);o.onended=()=>{s.disconnect(),n()}}function g3(i,e,t,n){const s=i.bus(e),r=Pn(i,e,s,t,.56,.38,"bandpass",480,1.3),o=e.createOscillator();o.type="triangle",Ei(o,t,155,380,.44);const a=e.createGain();Jn(a,t,.34,.16,.53),o.connect(a).connect(s),o.start(t),o.stop(t+.55),r.onended=()=>{s.disconnect(),n()}}function _3(i,e,t,n){const s=i.bus(e);Pn(i,e,s,t,.16,.22,"highpass",2100,.8);const r=Pn(i,e,s,t,.29,.75,"bandpass",1480,10);r.onended=()=>{s.disconnect(),n()}}function v3(i,e,t,n){const s=i.bus(e),r=e.createOscillator(),o=e.createGain();Ei(r,t,140,1510,.29),Jn(o,t,.35,.19,.45),r.connect(o).connect(s),r.start(t),r.stop(t+.5);const a=Pn(i,e,s,t+.22,.68,.44,"bandpass",3280,3);a.playbackRate.exponentialRampToValueAtTime(.35,t+.87),a.onended=()=>{s.disconnect(),n()}}function x3(i,e,t,n){const s=Pn(i,e,i.bus(e),t,.48,.57,"bandpass",370,2.8);s.playbackRate.exponentialRampToValueAtTime(.43,t+.45),s.onended=n}function M3(i,e,t,n){const s=Pn(i,e,i.bus(e),t,.55,.33,"bandpass",1360,16);s.playbackRate.exponentialRampToValueAtTime(2.8,t+.55),s.onended=n}function y3(i,e,t,n){const s=i.bus(e);Jn(s,t,.22,.005,1.19);for(const r of[396,1054,1911]){const o=e.createOscillator();o.frequency.value=r,o.connect(s),o.start(t),o.stop(t+1.2),r===396&&(o.onended=n)}}function S3(i,e,t,n){const s=i.bus(e);Pn(i,e,s,t,.061,.31,"bandpass",2400,.84);const r=Pn(i,e,s,t,.34,.65,"lowpass",880,1.3);r.playbackRate.setValueAtTime(1.35,t),r.playbackRate.exponentialRampToValueAtTime(.34,t+.26),r.onended=()=>{s.disconnect(),n()}}function b3(i,e,t,n){const s=i.bus(e);Pn(i,e,s,t,.31,.22,"bandpass",2400,2).playbackRate.exponentialRampToValueAtTime(.42,t+.28);const o=e.createOscillator(),a=e.createGain();Ei(o,t,1450,878,.083),Jn(a,t,.084,.008,.48),o.connect(a).connect(s),o.start(t),o.stop(t+.51),o.onended=()=>{s.disconnect(),n()}}const T3={bolt:o3,slice:a3,hit:l3,kill:c3,xp:h3,level:u3,hurt:f3,win:d3,lose:p3,choose:m3,warning:g3,ward:_3,evolve:v3,snort:x3,draw:M3,knell:y3,flare:S3,bloom:b3},qp={calm:24,hit:46,joy:19,resolve:33,cheer:11,shock:45,wink:25,down:52},w3=new on({color:5385010,side:_i});function Zp(i){const e=[],t=[];for(let r=0;r<=20;r++){const o=r/20,a=.121+.417*o,l=1-(2*o-1)**2,c=.56+(i?.088:-.039)*l,h=.582-.64*a*a,u=.008+.023*Math.pow(l,.6);e.push(a,c+u,h,a,c-u*.75,h);const f=r*2;r&&t.push(f-2,f-1,f,f,f-1,f+1)}const n=new Yt;n.setAttribute("position",new lt(e,3)),n.setIndex(t);const s=new Rt(n,w3);return s.visible=!1,s}function E3(i,e){const t=i.geometry,n=t.getAttribute("position"),s=t.getAttribute("uv"),r=new Wt(new Float32Array(n.count*3),3),o=new Wt(new Float32Array(n.count*3),3),a=new Wt(new Float32Array(n.count*3),3);for(let l=0;l<n.count;l++){const c=n.getX(l),h=n.getY(l),u=n.getZ(l),f=Math.abs(c);if(f<.065||f>.632||u<.235||h<3.5||h>4.22)continue;const d=!e&&s.getX(l)>.9,p=Math.min(1,Math.abs(f-.329)/.206),_=e||d?1:et.smoothstep(h,3.52,3.72)*(1-et.smoothstep(h,4,4.19))*et.smoothstep(f,.068,.14)*(1-et.smoothstep(f,.51,.61)),g=3.81+(h-3.83)*(e?.018:d?.17:.08)-h,v=e?-.015:d?.009:0,y=_*(g-.039*(1-p*p)),M=_*(g+.088*(1-p*p));r.setXYZ(l,0,y,v),o.setXYZ(l,0,M,v),c<0&&a.setXYZ(l,0,M,v)}t.morphTargetsRelative=!0,t.morphAttributes.position=[r,o,a],i.updateMorphTargets()}class A3{lids=[];left;right;mouth;cell=-1;relaxed=Zp(!1);relaxedRight=this.relaxed.clone();smiling=Zp(!0);smilingRight=this.smiling.clone();constructor(e){this.relaxedRight.scale.x=this.smilingRight.scale.x=-1,e.getObjectByName("Head").add(this.relaxed,this.relaxedRight,this.smiling,this.smilingRight),this.left=e.getObjectByName("BrowL"),this.right=e.getObjectByName("BrowR"),e.traverse(t=>{if(!(t instanceof Rt))return;const n=t.material;n.name==="mouth"&&(this.mouth=n.map),(n.name==="face"||n.name==="material")&&(E3(t,n.name==="material"),this.lids.push(t.morphTargetInfluences))})}pose(e,t,n){const s=e==="joy"||e==="cheer"||e==="hit",r=e==="wink",o=s||r?t:0;for(const c of this.lids)c[0]=n*(1-o),c[1]=s?o:0,c[2]=r?o:0;this.relaxed.visible=this.relaxedRight.visible=n>.76&&o<.2,this.smiling.visible=s&&o>.75,this.smilingRight.visible=o>.75;const a=(e==="resolve"?-.36:e==="down"||e==="hit"?.29:0)*t;this.left.rotation.z=a,this.right.rotation.z=-a;const l=t>.3?qp[e]:qp.calm;l!==this.cell&&(this.cell=l,this.mouth.offset.set(l%8/8,(Math.floor(l/8)-3)/8-(l===24?0:.006)))}}const Ht=et.smoothstep,R3=new Bn,Yp=new Bt;class ti{saved=new Bt;active=!1;joint;constructor(e,t){this.joint=e.getObjectByName(t)}turn(e,t,n){this.active||this.saved.copy(this.joint.quaternion),this.active=!0,Yp.setFromEuler(R3.set(e,t,n)),this.joint.quaternion.premultiply(Yp)}restore(){this.active&&(this.joint.quaternion.copy(this.saved),this.active=!1)}}class C3{face;spine;head;right;left;elbow;wrist;wand;thigh;tail;lock;calf;brim;entrance=0;pose="calm";start=-1/0;duration=0;expression="calm";witch;constructor(e,t){this.witch=t,this.face=new A3(e),this.spine=new ti(e,"Spine"),this.head=new ti(e,"Head"),this.right=new ti(e,"UpperArmR"),this.left=new ti(e,"UpperArmL"),this.elbow=new ti(e,"ForearmR"),this.wrist=new ti(e,"HandR"),this.wand=new ti(e,"GripL"),this.thigh=new ti(e,"ThighR"),this.tail=new ti(e,"HairTipL"),this.lock=new ti(e,"HairTipR"),this.calf=new ti(e,"ShinR"),this.brim=new ti(e,"Hat")}restore(){this.spine.restore(),this.head.restore(),this.right.restore(),this.left.restore(),this.elbow.restore(),this.wrist.restore(),this.wand.restore(),this.thigh.restore(),this.tail.restore(),this.lock.restore(),this.calf.restore(),this.brim.restore()}react(e,t,n){this.pose=e,this.start=t,this.duration=n}animate(e,t){const n=e%8.6,s=e-this.start,r=t&&n>2.12&&n<2.92,o=r?"wink":s<this.duration?this.pose:"calm",a=r?Ht(n,2.12,2.27)*(1-Ht(n,2.74,2.92)):Ht(s,0,.06)*(1-Ht(s,this.duration-.15,this.duration)),l=Math.min(Math.abs(n-1.08),Math.abs(n-4.91),Math.abs(n-5.17),Math.abs(n-7.77));if(this.expression=a>.3?o:"calm",this.face.pose(o,a,1-Ht(l,.012,.088)),t){const c=Math.sin(e*2.3);if(this.witch==="ember")this.left.turn(-.12,.14,.22+c*.045),this.wand.turn(-.17,-.18,.07+.05*c),this.right.turn(-.1,.17,-.24),this.elbow.turn(-.26,-.2,.38),this.wrist.turn(.08,.45,-.23);else if(this.witch==="fern"){const h=r?a:0;this.left.turn(-.12,.24,.34+.06*c),this.wand.turn(-.38+.04*c,-.28,.18+.11*h),this.right.turn(-.39-.13*h,-.07,.22),this.elbow.turn(-.76,.12,.32),this.wrist.turn(-.15,.13,.31),this.head.turn(-.04,-.13,.14-.18*h),this.spine.turn(.146*h,-.045,-.058)}this.spine.turn(.014*c,0,.021*c),this.tail.turn(.029*c,0,.081*Math.sin(e*2.3-.54)),this.lock.turn(-.023*c,0,.066*Math.sin(e*2.3-.88)),this.brim.turn(.032*Math.sin(e*2.3-.41),0,0)}r?this.head.turn(-.04*a,0,.16*a):o==="hit"?(this.spine.turn(-.21*a,0,-.08*a),this.head.turn(-.08*a,0,.12*a)):(o==="joy"||o==="wink")&&this.head.turn(-.055*a,0,.09*a)}cast(e,t,n,s){if(this.witch==="luna")return;const r=Ht(t,0,n*.55)*(1-Ht(t,n*.55,n)),o=Ht(t,n*.58,n)*(1-Ht(t,n,1)),a=s*(o-r*.62);if(this.witch==="fern"){const l=e===1,c=s*r;this.left.turn((l?.49:-.22)*a,.16*a,(l?-.43:.37)*a),this.wand.turn((l?-.58:.39)*a,.21*a,(l?-.46:.54)*a),this.right.turn(-.29*c,.22*c,(l?-.71:.43)*a),this.elbow.turn(-.27*a,.17*a,.43*c),this.brim.turn(-.12*a,0,-.084*a);return}if(e===2)this.left.turn(-.52*a,.24*a,.3*a),this.wand.turn(.71*a,0,-.17*a),this.right.turn(-.13*a,0,-.44*a),this.brim.turn(.13*a,0,0);else{const l=e?-a:a;this.left.turn(-.16*a,.37*l,.25*l),this.wand.turn(.33*a,0,.49*l),this.right.turn(.21*a,-.29*l,-.23*l)}}celebrate(e){this.entrance=Math.atan2(Math.sin(e),Math.cos(e))}victory(e,t){const n=Ht(t,.03,.42),s=Ht(t,.19,.41)*(1-Ht(t,.41,.56)),r=et.clamp((t-.48)/.67,0,1),o=4*r*(1-r),a=Ht(t,.45,1.12),l=Ht(t,1.09,1.2)*(1-Ht(t,1.2,1.43)),c=Ht(t,1.22,1.58),h=c*Math.sin((t-1.56)*15)*Math.exp(-Math.max(0,t-1.8)*2.7),u=Math.sin(Math.max(0,t-1.16)*17)*Math.exp(-Math.max(0,t-1.16)*4);if(e.rotation.y=this.entrance*(1-n)+Math.PI*2*a-.18*c,e.position.y=.62*o,e.scale.y=e.scale.x*(1-.072*s-.09*l+.028*u),this.spine.turn(.29*s-.14*o+.25*l,.12*o,-.08*c),this.head.turn(.16*s-.1*o+.15*l-.08*c,.13*c,.105*c+.09*u),this.brim.turn(.14*u,0,.16*o),this.witch==="ember"){const _=Ht(t,1.26,1.52)*(1-Ht(t,1.7,2.14));this.left.turn(-.38*s,.26*c,.86*o+.68*c+.66*_),this.wand.turn(.2*o+.1*c+.3*_-.14*u,-.66*o-.7*c,.77*o+.48*c+.83*_),this.right.turn(-.31*s,.22*c,-1.41*o+.42*c),this.elbow.turn(-.26*c,0,.8*c),this.wrist.turn(0,.61*c,0)}else if(this.witch==="fern"){const _=Ht(t,1.32,1.73)*(1-Ht(t,1.82,2.32));this.spine.turn(.39*_,-.17*c,.13*c),this.head.turn(-.06*c,.09*c,-.14*c),this.right.turn(-.39*c,.17*c,-1.24*o+.14*c),this.elbow.turn(-.97*c,0,.33*c),this.wrist.turn(-.22*c,.15*c,.22*c),this.left.turn(-.36*s,.18*c,.47*o+.31*c+.11*_),this.wand.turn(-.55*c,-.32*c,.07*c-.38*_),this.brim.turn(-.19*_,0,-.07*c),e.scale.y*=1-.064*_}else this.right.turn(-.36*s-.27*c,0,-.93*o-1.08*c+.06*h),this.elbow.turn(-.16*c,0,1.09*c-.26*h),this.wrist.turn(0,.93*c,.19*c-.25*h),this.left.turn(-.44*s,-.15*c,.48*o+.21*c),this.wand.turn(.5*c-.21*u,-.05*c,-.18*c);const f=(this.witch==="fern"?.34:1)*Ht(t,1.28,1.64)*(1-Ht(t,2.04,2.42));this.thigh.turn(-.22*f,0,-.16*f),this.calf.turn(1.02*o+.95*f,0,0),this.tail.turn(.36*o-.23*u,0,.48*o-.13*f),this.lock.turn(.24*o-.17*u,0,.33*o+.16*f);const d=t<.42?"shock":t<1.27?"joy":this.witch==="fern"?t<2.09?"joy":"calm":t<1.77?"cheer":"wink",p=1-Ht(t,2.26,2.5);this.expression=d,this.face.pose(d,p,0)}}const L3=""+new URL("daybreak-DFiKg6dF.svg",import.meta.url).href,ig=new ro().load(L3);ig.colorSpace=It;const cc=new ce,sg=new ce,hc=new on({map:ig,transparent:!0,depthTest:!1,depthWrite:!1}),xo=new Rt(new vn(2,2),hc);xo.frustumCulled=!1;xo.renderOrder=1e3;xo.visible=!1;hc.onBeforeCompile=i=>{i.uniforms.stageCenter={value:cc},i.uniforms.stageScale={value:sg},i.vertexShader=`uniform vec2 stageCenter;
    uniform vec2 stageScale;
    varying vec2 vMapUv;
    void main() {
      vMapUv = (uv - stageCenter) * stageScale + .5;
      gl_Position = vec4(position.xy, 0., 1.);
    }`};function P3(i,e,t,n,s){const r=et.smootherstep(s,1.75,2.5),o=t>e,a=o?.5:.5-.25*r,l=o?.5-.211*r:.5;cc.set(a,1-l),sg.set(e/(10*n),t/(5*n)),hc.opacity=et.smoothstep(s,.58,1.14),xo.visible=hc.opacity>0,i.setViewOffset(e,t,e*(.5-a),t*(.5-l),e,t)}const zo=2*Math.PI,I3=["#fff4c4","#ffbd65","#ff8e90","#fbe4fd"],Kp=new Path2D("M0 -16L8 -3L22 -13L18 7L0 10L3 4L-1 0L2 -5Z"),Qp=new Path2D("M0 10L18 7L18 12L0 15Z");function N3(i,e,t,n,s){const r=(e-.22)/.7,o=et.smoothstep(r,.18,.91),a=Math.min(s/30,2.2)*(.63+.45*Math.sin(r*Math.PI));i.save(),i.translate(t,n-Math.sin(r*Math.PI)*s*1.49),i.globalAlpha=1-et.smoothstep(r,.52,1),i.lineJoin="round",i.lineWidth=1.45,i.strokeStyle="#85283d",i.shadowColor="#ffd564",i.shadowBlur=13;for(let l=-1;l<=1;l+=2)i.save(),i.scale(l*a,a),i.translate(53*o,23*o*o),i.rotate(o*1.8),i.fillStyle="#ffbd4d",i.fill(Kp),i.fillStyle="#ffe897",i.fill(Qp),i.stroke(Kp),i.stroke(Qp),i.fillStyle="#b71f4d",i.beginPath(),i.ellipse(11,2,2.3,3.2,.25,0,zo),i.fill(),i.restore();i.globalCompositeOperation="lighter",i.scale(a,a),i.strokeStyle="#ffe79a",i.lineWidth=2.2*(1-o),i.beginPath(),i.arc(0,0,21+51*o,0,zo),i.stroke(),i.fillStyle="#fff7c1";for(let l=0;l<12;l++){i.rotate(zo/12);const c=16+o*(l%2?84:51);i.beginPath(),i.ellipse(c,0,1+11*o,1.5,0,0,zo),i.fill()}i.restore()}function D3(i,e,t,n,s){const r=Math.min(t,n);i.save(),i.translate(t*cc.x,n*(1-cc.y));for(let o=0;o<76;o++){const a=o*.618034%1,l=e-.56-a*.77;if(l<=0)continue;const c=o*2.39996,u=(1-(1-Math.min(1,l*1.7))**3)*(.3+.45*(o*.376%1)),f=Math.cos(c)*u*t,d=Math.sin(c)*u*n-.18*n+(l-.3)**2*.14*n,p=et.smoothstep(Math.abs(f)/r,.13,.26),_=Math.max(1.9,r*.006)*(1+a);i.save(),i.translate(f,d),i.globalAlpha=s*p*Math.min(1,l*7,Math.max(0,(2.3-l)*2)),i.fillStyle=I3[o%4],o%3===0?(i.scale(_,_),i.beginPath(),i.moveTo(0,-2.8),i.quadraticCurveTo(.1,-.17,1.7,0),i.quadraticCurveTo(.1,.17,0,2.8),i.quadraticCurveTo(-.1,.17,-1.7,0),i.quadraticCurveTo(-.1,-.17,0,-2.8),i.fill()):(i.rotate(c+l*4),i.beginPath(),i.ellipse(0,0,_*.78*Math.abs(Math.cos(c+l*6)),_*1.65,0,0,zo),i.fill()),i.restore()}i.restore()}const U3=`<svg viewBox="0 0 400 165" role="img" aria-label="Midnight Coven" class="wordmark">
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
</svg>`,O3=`<svg class="clock-ribbon" viewBox="0 0 108 84" aria-hidden="true" preserveAspectRatio="none">
  <path d="M8 -6H100L98 52L85 51L82 61L54 70L26 61L23 51L10 52Z" fill="#20142f" stroke="#422035" stroke-width="3"/>
  <path d="M11 -6H97L95 49L84 48L80 58L54 67L28 58L24 48L13 49Z" fill="#481f43" stroke="#e9a357" stroke-width="1.6"/>
  <path d="M16 -6H92L91 44L81 44L77 54L54 62L31 54L27 44L17 44Z" fill="#241431" stroke="#a56a5c" stroke-width=".8"/>
  <path d="M27 54L54 62L81 54L54 66Z" fill="#ffd583"/>
  <path d="M54 53L58 63L67 65L58 68L54 81L50 68L41 65L50 63Z" fill="#fcca77" stroke="#5a3345"/>
  <path d="M54 57L56 65L54 74L52 65Z" fill="#fff0bb"/>
  <path d="M9 37L13 41L17 37L13 32ZM99 37L95 41L91 37L95 32Z" fill="#ffce78"/>
</svg>`,Jp=`<svg class="compass" viewBox="0 0 68 68" aria-hidden="true">
  <path d="M5 34L0 38L7 41L3 47L12 46Q24 67 53 52L62 55L59 46L67 42L62 37L65 32L58 29Q55 8 36 5L28 1L22 7L14 6L13 12L4 15L8 20ZM32 6a26 26 0 1 0 .01 0Z" fill-rule="evenodd" fill="#2e1936" stroke="#ba7149"/>
  <circle cx="32" cy="32" r="26.5" stroke="#ffe596" fill="none" stroke-width="2.3"/>
  <path d="M9 34A24 24 0 0 0 52 45Q34 62 12 38Z" fill="#faac50"/>
  <path d="M17 49C18 55 26 61 32 54C38 61 46 55 47 49L34 52L32 50L30 52Z" fill="#a93959" stroke="#f7b961"/>
  <path d="M32 45L35 52L41 54L35 56L32 66L29 56L23 54L29 52Z" fill="#ffeea6" stroke="#a45b47"/>
  <path d="M32 50L34 54L32 60L30 54Z" fill="#ee5464"/>
</svg>`,ot="#2b1333",F3="#f9e9c6",No="#38213d",Sh="#241023",Ni="#932743",Dr="#5c1529",Do="#c84f6e",jp="#1d1028",vl="#3a2548",en="#c99a4a",nr="#8a641f",di="#f3d68c",pi="#33c9d4",bh="#1b8891",Ut="#b4f4f0",ir="#fff6da",ut=(i,e,t,n=ir)=>`<path d="M${i} ${e-4*t}Q${i+t} ${e-t} ${i+4*t} ${e}Q${i+t} ${e+t} ${i} ${e+4*t}Q${i-t} ${e+t} ${i-4*t} ${e}Q${i-t} ${e-t} ${i} ${e-4*t}Z" stroke="${nr}" stroke-width=".9" fill="${n}"/>`,Vn='<svg viewBox="-5 -5 74 74" aria-hidden="true">',Lu={slice:`${Vn}
<g transform="rotate(-24 32 32)">
<path d="M14 10 C8 8 6 16 10 18 C4 24 2 36 10 46 C20 56 38 54 46 44 C34 50 18 44 14 32 C11 23 18 14 26 12 C21 8 17 9 14 10Z" fill="${Ni}" stroke="${ot}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M12 16 C8 24 8 34 14 42 C11 32 12 23 18 16Z" fill="${Dr}"/>
<path d="M18 13 C28 11 36 18 40 28 C35 20 27 15 19 16Z" fill="${Do}"/>
<path d="M44 42 L50 48 L45 50 L41 46Z" fill="${en}" stroke="${ot}" stroke-width="2"/>
<path d="M46 44 L50 48" stroke="${di}" stroke-width="1.6"/>
</g>
<path d="M49 9Q38 29 18 33Q40 32 49 9" fill="${en}"/>
${ut(50,10,2.4)}
${ut(22,50,1.8,Ut)}
</svg>`,return:`${Vn}
<path d="M22 8C56 0 69 46 44 55M43 55C6 68-4 17 22 8Z" fill="none" stroke="${nr}" stroke-width="1.7" stroke-dasharray="1 4" stroke-linecap="round"/>
<g transform="translate(12 8) rotate(14)">
<path d="M18 4 A11 11 0 1 0 18 24 A8 8 0 1 1 18 4Z" fill="${Ni}" stroke="${ot}" stroke-width="2.4"/>
<path d="M17 6A8 8 0 0 0 17 21 A5.5 5.5 0 0 1 17 6Z" fill="${Do}"/>
<path d="M4 14L-6 10M4 14L-7 16M4 14L-5 19" stroke="${en}" stroke-width="2" stroke-linecap="round"/>
</g>
<g transform="translate(52 56) rotate(-166)">
<path d="M18 4 A11 11 0 1 0 18 24 A8 8 0 1 1 18 4Z" fill="${pi}" stroke="${ot}" stroke-width="2.4"/>
<path d="M17 6A8 8 0 0 0 17 21 A5.5 5.5 0 0 1 17 6Z" fill="${Ut}"/>
<path d="M4 14L-6 10M4 14L-7 16M4 14L-5 19" stroke="${en}" stroke-width="2" stroke-linecap="round"/>
</g>
${ut(34,12,1.3)}
${ut(52,44,1.6,Ut)}
</svg>`,volley:`${Vn}
<g transform="translate(32 54)">
<path d="M0 0 L-5 -38 L2 -30 L7 -40 L0 0Z" fill="${pi}" stroke="${ot}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M0 0 L2 -30 L-2 -24Z" fill="${bh}"/>
<path d="M0 0 L-18 -30 L-9 -24 L-7 -34 L0 0Z" fill="${Ni}" stroke="${ot}" stroke-width="2.2" stroke-linejoin="round" transform="rotate(-8)"/>
<path d="M0 0 L22 -28 L12 -22 L12 -32 L0 0Z" fill="${Ni}" stroke="${ot}" stroke-width="2.2" stroke-linejoin="round" transform="rotate(8)"/>
<path d="M0 0 L-9 -24 L-5 -20Z" fill="${Do}" transform="rotate(-8)"/>
<path d="M0 0 L12 -22 L7 -18Z" fill="${Do}" transform="rotate(8)"/>
<path d="M-6 2 Q0 -6 6 2 Q0 8 -6 2Z" fill="${en}" stroke="${ot}" stroke-width="2"/>
</g>
${ut(16,10,2,Ut)}
${ut(48,14,2.3)}
${ut(32,6,1.6,Ut)}
</svg>`,loom:`${Vn}
<path d="M32 6 L56 32 L32 58 L8 32Z" fill="${No}" stroke="${en}" stroke-width="3.6" stroke-linejoin="round"/>
<path d="M32 6 L56 32 L32 32Z" fill="${vl}" opacity="0.45"/>
<path d="M8 32 L32 32 L32 58Z" fill="${Sh}" opacity="0.4"/>
<path d="M16 34 L28 46 M36 22 L50 30 M22 20 L42 44" stroke="${pi}" stroke-width="2.2" stroke-linecap="round" opacity="0.9"/>
${ut(32,6,1.7,di)}
${ut(56,32,1.7,di)}
${ut(32,58,1.7,di)}
${ut(8,32,1.7,di)}
${ut(16,34,1.8,ir)}
${ut(28,46,1.8,ir)}
${ut(36,22,1.8,ir)}
${ut(50,30,1.8,ir)}
${ut(22,20,1.8,ir)}
${ut(42,44,1.8,ir)}
</svg>`,nova:`${Vn}
<g>
<path d="M32 4L37 24L32 32L27 24Z" fill="${Ni}" stroke="${ot}" stroke-width="2"/>
<path d="M60 32L40 37L32 32L40 27Z" fill="${en}" stroke="${ot}" stroke-width="2"/>
<path d="M32 60L27 40L32 32L37 40Z" fill="${Ni}" stroke="${ot}" stroke-width="2"/>
<path d="M4 32L24 27L32 32L24 37Z" fill="${en}" stroke="${ot}" stroke-width="2"/>
<path d="M14 14L26 25L32 32L24 27Z" fill="${Dr}" stroke="${ot}" stroke-width="1.8"/>
<path d="M50 14L38 25L32 32L40 27Z" fill="${nr}" stroke="${ot}" stroke-width="1.8"/>
<path d="M50 50L38 39L32 32L40 37Z" fill="${Dr}" stroke="${ot}" stroke-width="1.8"/>
<path d="M14 50L26 39L32 32L24 37Z" fill="${nr}" stroke="${ot}" stroke-width="1.8"/>
</g>
<circle cx="32" cy="32" r="10.5" fill="${pi}" stroke="${ot}" stroke-width="2.4"/>
<path d="M32 22.5 L37 30 L32 36 L27 30Z" fill="${Ut}"/>
<path d="M27 37A9 9 0 0 1 24 29Z" fill="${bh}"/>
${ut(50,50,2)}
${ut(14,50,1.8,Ut)}
${ut(14,14,1.8,Ut)}
</svg>`,meteor:`${Vn}
<g transform="rotate(32 32 32)">
<path d="M30 2C20 18 8 26 6 42C14 36 20 32 24 36C20 48 22 54 30 58C28 44 34 36 44 36C38 44 40 50 46 54C44 40 46 30 38 20C34 24 30 24 28 18C32 12 32 6 30 2Z" fill="${Ni}" stroke="${ot}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M30 6C24 16 16 24 12 36C18 32 22 30 24 34C28 24 28 16 30 6Z" fill="${en}"/>
<circle cx="24" cy="18" r="6.5" fill="${Ut}" stroke="${ot}" stroke-width="2"/>
<path d="M21 14A6.5 6.5 0 0 0 21 22Z" fill="${pi}"/>
</g>
${ut(48,14,2)}
${ut(12,44,1.8,Ut)}
${ut(50,40,1.6)}
</svg>`,pierce:`${Vn}
<g transform="rotate(-18 32 32)">
<path d="M4 34C14 30 16 36 24 32C28 42 20 46 10 44C18 50 30 50 36 40" fill="none" stroke="${No}" stroke-width="3.2" stroke-linecap="round" opacity="0.5"/>
<path d="M4 30C16 28 26 30 34 30L34 24L60 30L34 36L34 30" fill="${F3}" stroke="${ot}" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M34 24L52 30L34 36Z" fill="${en}" stroke="${ot}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M34 24L46 29L34 30Z" fill="${di}"/>
<path d="M4 30C16 29 24 30 30 30" stroke="${Ut}" stroke-width="1.6" opacity="0.8"/>
</g>
${ut(16,16,2.2,Ut)}
${ut(44,48,1.8)}
</svg>`,force:`${Vn}
<path d="M32 4C22 18 14 26 16 38C17 46 23 52 32 52C41 52 47 46 48 38C49 30 44 26 42 20C42 28 38 30 36 26C38 18 34 10 32 4Z" fill="${Ni}" stroke="${ot}" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M30 12C24 22 19 28 20 37C21 43 25 47 30 47C24 44 22 38 23 32C25 24 28 18 30 12Z" fill="${Dr}"/>
<path d="M32 16C27 25 23 31 24 38C25 43 28 46 32 46C36 46 39 43 39 38C40 32 35 28 34 22C34 27 31 28 30 24C32 21 33 18 32 16Z" fill="${en}" stroke="${ot}" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M31 24C28 30 26 34 27 38C27 41 29 43 31 44C28 40 28 35 29 31Z" fill="${nr}"/>
<path d="M32 30C29 35 28 38 29 41C30 43 32 44 32 44C32 42 30 39 31 36Z" fill="${Ut}"/>
${ut(46,16,2)}
${ut(16,44,1.8,Ut)}
</svg>`,ward:`${Vn}
<path d="M32 4L54 12C54 32 48 50 32 60C16 50 10 32 10 12Z" fill="${jp}" stroke="${ot}" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M32 4L54 12C54 32 48 50 32 60Z" fill="${vl}" opacity="0.6"/>
<path d="M32 8L50 15C49.5 32 45 46 32 55Z" fill="none" stroke="${en}" stroke-width="2.2"/>
<path d="M14 15L32 8L32 55C19 46 14.5 32 14 15Z" fill="none" stroke="${nr}" stroke-width="2.2"/>
<g transform="translate(32 30)">
<path d="M0-13Q10-23 13-9Q24-5 15 6Q14 18 1 13Q-7 21-13 10Q-24 6-15-5Q-14-18 0-13Z" stroke="${di}" stroke-width="1.9" fill="#dc496a"/>
<path d="M-14-4Q-5-12 6-7Q11-5 13-10M14 6Q11-5 1-6M-6 13Q4 11 7 4M-13 8Q-2 6-5-8" stroke="${Dr}" stroke-width="2" fill="none"/>
<circle r="5.6" fill="${en}" stroke="${ot}" stroke-width="1.8"/>
<circle r="2.3" fill="${di}"/>
</g>
${ut(46,14,1.8,Ut)}
${ut(18,46,1.6,Ut)}
</svg>`,boots:`${Vn}
<g transform="translate(6 6) rotate(-6)">
<path d="M10 10L10 34Q10 42 18 44L44 44L44 36L30 34L28 20L18 16Z" fill="${jp}" stroke="${ot}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M10 10L10 30Q13 26 18 26L18 16Z" fill="${vl}"/>
<path d="M18 44L44 44L44 50L14 50Z" fill="${Sh}" stroke="${ot}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M10 20L18 18M10 26L18 24" stroke="${en}" stroke-width="2" stroke-linecap="round"/>
<rect x="9" y="12" width="10" height="5" rx="1.5" fill="${en}" stroke="${ot}" stroke-width="1.6" transform="rotate(-10 14 14)"/>
</g>
<g transform="translate(34 16)">
<path d="M0 10C6 2 16 -2 24 2C17 2 12 6 9 12C14 10 19 12 22 18C15 15 9 16 5 20C8 24 7 28 2 30C3 24 0 20 -4 18C-2 14 -2 11 0 10Z" fill="${Ni}" stroke="${ot}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M2 12C7 6 14 3 20 4C14 5 9 9 7 14Z" fill="${Dr}"/>
</g>
<path d="M12 50Q4 54 -2 50M12 54Q2 58 -4 52" fill="none" stroke="${pi}" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
${ut(50,50,2,Ut)}
${ut(54,20,1.6)}
</svg>`,magnet:`${Vn}
<path d="M46 8A26 26 0 1 0 46 56L46 44A14 14 0 1 1 46 20Z" fill="${No}" stroke="${ot}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M44 10A24 24 0 0 0 44 30Z" fill="${vl}" opacity="0.7"/>
<path d="M46 8L46 20L38 20L38 8Z" fill="${en}" stroke="${ot}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M46 44L46 56L38 56L38 44Z" fill="${en}" stroke="${ot}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M39 10L39 18" stroke="${di}" stroke-width="1.6"/>
<path d="M39 46L39 54" stroke="${di}" stroke-width="1.6"/>
<path d="M6 22Q16 30 18 32" stroke="${pi}" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
<path d="M4 34Q15 34 18 34" stroke="${pi}" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
<path d="M6 46Q16 38 18 36" stroke="${pi}" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
${ut(6,22,2,Ut)}
${ut(4,34,2,Ut)}
${ut(6,46,2,Ut)}
</svg>`,ricochet:`${Vn}
<path d="M6 46L22 28L34 43L58 12" fill="none" stroke="${No}" stroke-width="4.8" stroke-linejoin="round"/>
<path d="M6 46L22 28L34 43L58 12" fill="none" stroke="${Ut}" stroke-width="1.8"/>
<g transform="translate(22 28)">
<path d="M0 -10L4 -2L10 0L4 2L0 10L-4 2L-10 0L-4 -2Z" fill="${pi}" stroke="${ot}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M0 -10L-4 -2L-10 0Z" fill="${bh}"/>
<path d="M0 -10L4 -2L0 0Z" fill="${Ut}"/>
</g>
<g transform="translate(58 12)">
<path d="M0 -9L3.6 -1.8L9 0L3.6 1.8L0 9L-3.6 1.8L-9 0L-3.6 -1.8Z" fill="${en}" stroke="${ot}" stroke-width="2" stroke-linejoin="round"/>
<path d="M0 -9L-3.6 -1.8L-9 0Z" fill="${nr}"/>
</g>
<g transform="translate(6 46)">
<path d="M0 -7L2.8 -1.4L7 0L2.8 1.4L0 7L-2.8 1.4L-7 0L-2.8 -1.4Z" fill="${en}" stroke="${ot}" stroke-width="1.8" stroke-linejoin="round"/>
</g>
${ut(40,20,1.8,Ut)}
</svg>`,eclipse:`${Vn}
<path d="M32 10L32 3M32 54L32 61M10 32L3 32M54 32L61 32M17 17L12 12M47 17L52 12M17 47L12 52M47 47L52 52" stroke="${en}" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/>
<circle cx="27" cy="32" r="18" fill="${Ni}" stroke="${ot}" stroke-width="2.4"/>
<circle cx="37" cy="32" r="18" fill="${pi}" stroke="${ot}" stroke-width="2.4"/>
<circle cx="32" cy="32" r="15.5" fill="${Sh}" stroke="${ot}" stroke-width="2.4"/>
<path d="M16 24A15.5 15.5 0 0 0 16 40A20 20 0 0 1 16 24Z" fill="${Do}" opacity="0.9"/>
<path d="M48 24A15.5 15.5 0 0 1 48 40A20 20 0 0 0 48 24Z" fill="${Ut}" opacity="0.9"/>
<path d="M23 32Q32 23 41 32Q32 41 23 32Z" fill="${di}"/>
<path d="M32 28L34 32L32 36L30 32Z" fill="${No}"/>
${ut(32,3,1.8)}
${ut(32,61,1.8,Ut)}
</svg>`},_s={luna:{name:"Luna",gift:"Moonlight",detail:"Powerful bolts on every cast.",model:Cm,portrait:eb,tip:[.085,1.231,.011],gleam:"#ffecce"},ember:{name:"Ember",gift:"Kindle",detail:"Every third shot explodes.",model:tb,portrait:nb,tip:[0,1.231,.011],gleam:"#ffb542"},fern:{name:"Fern",gift:"Briar",detail:"Vines slow and damage foes.",model:ib,portrait:sb,tip:[.491,1.051,0],gleam:"#aaffbe"}},uc=Object.keys(_s);document.body.innerHTML=`<canvas id="world"></canvas><div class="shade"></div><canvas id="effects"></canvas><div id="hurt"></div>
<header><div id="vitals">${Jp}<img id="portrait" alt=""><span id="witch">Luna</span><b id="hp">100</b><div><i id="bar"></i></div></div>${O3}
<time>5:00</time><div id="right"><div id="score" aria-label="Defeated"><span id="kills">0</span></div><button id="pause" aria-label="Pause" disabled></button></div></header>
<div id="hint" class="summoning">${U3}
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
<div id="roster" role="group" aria-label="Choose a witch">${uc.map(i=>`<button value="${i}" disabled aria-pressed="false">${pb[i]}<strong>${_s[i].name}</strong></button>`).join("")}</div>
<div id="gift" aria-live="polite"></div>
<button class="ribbon" id="enter" disabled>Enter the night</button><div>Slay the Hollow King within five minutes</div>
<span class="controls"></span></div></div>
<div id="encounter" hidden><b>The Hollow King</b><span><progress aria-label="Hollow King health"></progress></span></div>
<div id="banner" hidden></div>
<section id="dialog" hidden><article>
<aside id="locket" aria-hidden="true"><img alt="">${Jp}</aside>
<span>Moonveil Cemetery</span><strong></strong><div></div><ul id="build"></ul>
<div id="actions"><button class="ribbon"></button><button id="audio" aria-pressed="true">Sound on</button></div><small></small></article></section>`;document.body.insertAdjacentHTML("beforeend",`
<div id="progress"><b></b><progress aria-label="Experience"></progress><span></span></div>
<section id="level" role="dialog" aria-label="Choose an upgrade" hidden>
  <article><small></small><strong>Choose a blessing</strong><div></div><footer></footer></article>
</section>`);const os=document.querySelector("#progress progress"),e0=os.parentElement,Sa=document.querySelector("#encounter"),Pu=Sa.querySelector("progress");Pu.max=_a;const t0=Sa.querySelector("b"),n0=["Hollow King · I","Hollow King · II","Hollow King · III"],xl=document.querySelector("#banner"),Th=document.querySelector("#build"),Ml=document.querySelector("#audio"),Mt=new r3,Iu=document.querySelector("#vitals"),rg=document.querySelector("#portrait"),Ef=document.querySelectorAll("#roster button");document.querySelector(".invitation").addEventListener("touchstart",i=>{const e=i.target.closest("#roster button");if(!e)return;const t=i.changedTouches[0],n=e.getBoundingClientRect();(t.clientX<n.left||t.clientX>n.right||t.clientY<n.top||t.clientY>n.bottom)&&i.preventDefault()},{passive:!1});const Af=document.querySelector("#gift");let oi="luna";const Rf=document.querySelector("#enter");Rf.onclick=Pf;let Cf=-1/0,gn;Ml.onclick=()=>{const i=Ml.getAttribute("aria-pressed")==="true";Ml.setAttribute("aria-pressed",String(!i)),Ml.textContent=i?"Sound off":"Sound on",Mt.mute(i),i||(Mt.unlock(),Mt.play("choose"))};const Is=document.querySelector("#level"),Jo=Is.querySelector("div"),I=new Lb,Nu=document.querySelector("#world"),Du=document.querySelector("#effects"),k=Du.getContext("2d"),_r=document.querySelector("#hint"),Rn=document.querySelector("#dialog"),xr=document.querySelector("#pause"),og=Rn.querySelector("button"),k3=document.querySelector("time"),i0=document.querySelector("#hp"),B3=document.querySelector("#bar"),s0=document.querySelector("#kills"),z3=document.querySelector("#hurt"),Pa=new X0,at=new Aa(-1,1,1,-1,.1,130);let Cn;const ag=new pm(16767920,1.75);ag.position.set(-6,12,6);Pa.add(ag,new ix(16773119,7890838,1.65));const Ul=new yT,Xn=new to(new vr(.16),new df({emissive:2314867,flatShading:!0}),Mf);Xn.frustumCulled=!1;Xn.instanceMatrix.setUsage(la);Xn.instanceColor=new eo(new Float32Array(3*Mf),3).setUsage(la);const G3=[new j(6553595),new j(14457855),new j(16766823)];Pa.add(Xn);const Fs=new to(new yc(1,18).rotateX(-Math.PI/2),new on({color:1051684,opacity:.43,transparent:!0,depthWrite:!1}),Wn+1);Fs.frustumCulled=!1;Fs.instanceMatrix.setUsage(la);const Br=new Ve;function r0(i,e,t){Br.makeScale(t,1,t*.68).setPosition(i,.045,e),Fs.setMatrixAt(Fs.count++,Br)}const vs=new Rt(new hf(.78,.86,48).rotateX(-Math.PI/2),new on({color:16768911,transparent:!0,depthTest:!1,depthWrite:!1}));vs.renderOrder=3;const lg=new Rt(new yc(1.55,48).rotateX(-Math.PI/2),new wi({transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 vUv;
      void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,fragmentShader:`varying vec2 vUv;
      void main(){
        float r=length(vUv-0.5)*2.0;
        gl_FragColor=vec4(1.,.60,.19,.38*(1.-smoothstep(.39,1.,r)));
      }`,blending:na}));lg.renderOrder=4;vs.add(lg);const Uu=new nT(I.crown.seals.length);Pa.add(Ul,Fs,xo,vs,Xi,fs,Uu);let Ui=0,Ol=0,Xr=1,fc=1,$r=0,Qe=0,ds=1,In=0,ni=0;function Lf(i){Qe=i,at.right=innerWidth/(2*Qe),at.left=-at.right,at.top=innerHeight/(2*Qe),at.bottom=-at.top,at.updateProjectionMatrix()}function o0(){ds=Math.min(devicePixelRatio,2,1500/Math.max(innerWidth,innerHeight)),Cn.setDrawingBufferSize(innerWidth,innerHeight,ds),Du.width=Math.round(innerWidth*ds),Du.height=Math.round(innerHeight*ds),Xr=Math.max(innerWidth/31,innerHeight/25,Math.min(innerWidth/13,innerHeight/15));const i=parseFloat(getComputedStyle(Sa).top)+17;$r=matchMedia("(max-height: 520px) and (orientation: landscape)").matches?i:Math.max(i+36,innerHeight*.13+32),fc=Math.min(Xr,innerWidth/14.5,(innerHeight-$r)/11.8),Lf(et.lerp(Xr,fc,Ui)),gt==="ready"&&Uf()}const $n=new Set;let gt="loading",hr=-1,qr=0,Zr=0,ba=0,Ta=0,Ou=0,Fu=0;const Ds=49,wh=.09;function Pc(){hr=-1,ba=Ta=0}function cg(){Yr=sr=as=Ui=Ol=Kn.rotation.y=0,Lf(Xr),mc=-1/0,Mt.silence(),gn.react("calm",0,0),Kn.scale.y=Kn.scale.x,at.clearViewOffset(),xo.visible=!1,vs.scale.setScalar(1),document.body.classList.remove("dawn"),Rn.classList.remove("won","lost"),I.reset(Date.now(),oi),Is.dataset.witch=oi,Ia=-1/0,gt="ready",vs.visible=!1,xr.disabled=!0,_r.hidden=!1,Rn.hidden=!0,document.body.classList.add("intro"),_r.querySelector(".controls").textContent=`${navigator.maxTouchPoints||/Android/.test(navigator.userAgent)?"Drag":"WASD or drag"} to move`,Rf.disabled=!1,Cn&&Uf()}function Pf(){gt==="ready"&&(Mt.unlock(),Mt.speak("start",.12),gn.react("joy",0,.86),gt="playing",vs.visible=!0,_r.hidden=!0,document.body.classList.remove("intro"),at.clearViewOffset(),Df(1),Kn.rotation.y=0,xr.disabled=!1,Cn&&(gg(0),Ff(0),wa=performance.now()))}function H3(i){if(I.evolution)return"";if(i in Un)return`<em>${Un[i].map(e=>mn[e][0]).join(" + ")}</em>`;for(const e of nc){const t=Un[e];if(!t.includes(i))continue;const n=t[0]===i?t[1]:t[0];return I.ranks[n]===mn[n][2]&&I.ranks[i]+1===mn[i][2]?`<em>Completes ${mn[e][0]} pair</em>`:`<em>${mn[e][0]} · ${mn[n][0]} ${I.ranks[n]}/${mn[n][2]}</em>`}return""}function V3(i){return Un[i].map(e=>`${mn[e][0]} ${I.ranks[e]}/${mn[e][2]}`).join(" + ")}function W3(){gt="choosing",Mt.play("level"),xr.disabled=!0,Pc(),Yr=0,Is.hidden=!1;const i=I.choices.some(e=>e in Un);if(Is.querySelector("small").textContent=`Level ${I.level}`,Is.querySelector("strong").textContent=i?"Evolution available":"Choose a blessing",Jo.replaceChildren(),Is.querySelector("footer").textContent=`${I.hp} HP  ·  ${I.shields} wards  ·  ${dc(Math.ceil(Ac-I.time))} left`,!I.evolution){const e=document.createElement("div");e.textContent=i?"One evolution per run. You can wait.":`Max a spell pair to evolve at level ${xf}+`,Is.querySelector("footer").append(e)}for(const e of I.choices){const[t,n,s]=mn[e],r=document.createElement("button");r.value=e;const o=I.ranks[e],a=e in Un;a&&(r.className="evolve");const l=a?"Evolve":s===1?"Unlock":`${o+1} / ${s}`;r.innerHTML=`<span class="miniature">${Lu[e]}</span><span><b>${t}<small>${l}</small></b>${n}${H3(e)}</span><i aria-hidden="true">${Jo.childElementCount+1}</i>`,Jo.append(r)}}Jo.onclick=i=>{const e=i.target.closest("button");!e||gt!=="choosing"||(I.choose(e.value),Mt.play(e.value in Un?"evolve":"choose"),e.value in Un&&Mt.speak("evolve",.18),gn.react(e.value in Un?"wink":"joy",I.time,.68),Is.hidden=!0,gt="playing",xr.disabled=!1,_g())};function Ic(){if(gt==="playing"){gt=I.ended?"over":"paused",xr.disabled=!0,$n.clear(),Pc(),Rn.hidden=!1,Rn.querySelector("strong").textContent=I.ended?I.bossDefeated?"Dawn breaks":I.hp?"Time ran out":`${_s[oi].name} fell`:"Paused",Rn.querySelector("div").textContent=`${dc(Math.floor(I.time))} survived · ${I.kills} defeated`,I.ended?I.bossDefeated||(Rn.classList.add("lost"),Rn.dataset.witch=oi,Rn.querySelector("#locket img").src=rg.src,Mt.play("lose"),Mt.speak("lose",.26)):Mt.silence(),Rn.querySelector("span").textContent=I.ended&&!I.bossDefeated&&I.hp?"The Hollow King survived":I.hp?`Moonveil Cemetery · Lv. ${I.level}`:`Defeated by ${I.lastWound}`,Th.replaceChildren();for(const i of Object.keys(Lu)){if(!I.ranks[i])continue;const e=document.createElement("li");i===I.evolution&&(e.className="evolve"),e.innerHTML=`${Lu[i]}${mn[i][0]} ${i===I.evolution?"":`<b>${I.ranks[i]}</b>`}`,Th.append(e)}if(gt==="paused"&&!I.evolution&&!I.boss){const i=document.createElement("li");i.className="recipes",i.innerHTML=`<b>Max a pair · Evolve at level ${xf}+</b>`+nc.map(e=>`<div>${mn[e][0]}<span>${V3(e)}</span></div>`).join(""),Th.append(i)}I.ended&&I.bossDefeated&&(Rn.classList.add("won"),Rn.querySelector("span").textContent=`${_s[oi].name} · Level ${I.level} · King slain`,Rn.querySelector("div").textContent=`${dc(Math.floor(I.time))} clear · ${I.kills} defeated`),og.textContent=I.ended?"Play again":"Resume"}}function hg(){if(gt==="over")cg();else if(gt==="paused")Rn.hidden=!0,gt="playing",xr.disabled=!1;else return;_g()}xr.onclick=Ic;og.onclick=hg;function ug(){Mt.silence(),$n.clear(),Ic()}window.addEventListener("blur",ug);document.addEventListener("visibilitychange",()=>{document.hidden&&ug()});window.addEventListener("keydown",i=>{if(!i.repeat){if(gt==="choosing"&&["1","2","3"].includes(i.key)){Jo.querySelectorAll("button")[Number(i.key)-1]?.click();return}if(i.key==="Escape"){gt==="paused"?hg():Ic();return}["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&(Pf(),(gt==="playing"||gt==="choosing")&&$n.add(i.code))}});window.addEventListener("keyup",i=>$n.delete(i.code));window.addEventListener("pointerdown",i=>{hr!==-1||i.button!==0||i.target.closest("button,#dialog,.invitation")||(Pf(),gt==="playing"&&(hr=i.pointerId,qr=i.clientX,Zr=i.clientY,document.body.setPointerCapture(hr)))});window.addEventListener("pointermove",i=>{if(i.pointerId!==hr)return;const e=i.clientX-qr,t=i.clientY-Zr,n=Math.hypot(e,t),s=Math.max(Ds,n);ba=e/s,Ta=t/s,n>Ds&&i.pointerType!=="mouse"&&(qr=i.clientX-ba*Ds,Zr=i.clientY-Ta*Ds)});for(const i of["pointerup","pointercancel","lostpointercapture"])document.body.addEventListener(i,e=>{e.pointerId===hr&&Pc()});function X3(){const i=ba+Number($n.has("KeyD")||$n.has("ArrowRight"))-Number($n.has("KeyA")||$n.has("ArrowLeft")),e=Ta+Number($n.has("KeyS")||$n.has("ArrowDown"))-Number($n.has("KeyW")||$n.has("ArrowUp")),t=Math.min(1,Math.hypot(i,e));if(t<=wh){Ou=Fu=0;return}const n=e*Math.SQRT2,s=(t-wh)/((1-wh)*Math.hypot(i,n));Ou=i*s,Fu=n*s}function dc(i){return`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`}function $3(){if(I.bossDefeated)return"The crown is broken";if(I.flightWarning)return"Bats · Find the teal gap";if(I.time>=xi-6&&!I.boss)return"The King approaches";if(I.boss){const i=I.crown;if(i.transition)return i.phase===2?"Phase II · Cinder wheel":"Phase III · Last light";if(i.pattern==="charge"&&i.age<Dn)return"Charge · Sidestep";if(i.pattern==="wheel"&&i.age<Fi)return"Move into the teal gap";if(i.pattern==="seals"&&i.casts===1)return"Dodge the red seals";if(I.time-xi<1.6)return"Slay the Hollow King";if(I.time>Ac-10)return"Last chance"}if(I.evolution&&I.time-I.evolvedAt<2)return`${mn[I.evolution][0]} awakened`;if(I.time-I.introducedAt<2.4){if(I.introduction===St)return"Briar ram · Sidestep the charge";if(I.introduction===dn)return"Thorn archer · Dodge the arrow";if(I.introduction===Tn)return"Close in to silence the bell"}return I.surge>0?"Horde incoming":""}let a0=-1,l0=-1;const q3=new j(16738462),Z3=new j(16767879);function Eh(){(os.max!==(I.required||1)||os.value!==(I.required?Math.min(I.xp,I.required):1)||os.dataset.level!==String(I.level))&&(os.dataset.level=String(I.level),os.max=I.required||1,os.value=I.required?I.xp:1,os.previousElementSibling.textContent=`Lv. ${I.level}`,os.nextElementSibling.textContent=I.required?I.xp>=I.required?"Ready":`${I.xp} / ${I.required}`:"MAX"),vs.material.color.copy(I.shields?q3:Z3),e0.hidden!==!!I.boss&&(e0.hidden=!!I.boss),Sa.hidden===!!I.boss?.hp&&(Sa.hidden=!I.boss?.hp),I.boss?.hp&&Pu.value!==I.boss.hp&&(Pu.value=I.boss.hp),I.boss?.hp&&t0.textContent!==n0[I.crown.phase-1]&&(t0.textContent=n0[I.crown.phase-1]);const i=$3();xl.textContent!==i&&(xl.textContent=i,xl.classList.toggle("phase",!!I.boss?.hp&&I.crown.transition>0),xl.hidden=!i);const e=Math.ceil(Ac-I.time);a0!==e&&(k3.textContent=dc(e),a0=e),i0.textContent!==String(I.hp)&&(i0.textContent=String(I.hp),B3.style.transform=`scaleX(${I.hp/100})`),s0.textContent!==String(I.kills)&&(s0.textContent=String(I.kills));const t=I.time-Ia<.45?0:Math.max(0,I.hurt-.48)*2;l0!==t&&(z3.style.opacity=String(t),l0=t)}const Kn=new Si,pc=new X0;pc.add(Kn);const fg=1;at.layers.enable(fg);let dg,pg=1,mg,Fl,kl,ku,Bl,sr=0,as=0,zi=0;const c0=[0,15,29,54],Y3=[5,21,40],K3=[5,6,10];let ls,lr,If;const yl=new N,Ah=new N,Q3=new Bt().setFromAxisAngle(new N(1,0,0),-.03),J3=new Bt().setFromAxisAngle(new N(1,0,0),-.64),jo=new Bt,ea=new Bt,j3=new Bt().setFromEuler(new Bn(-.28,.12,.05));let zl,Gl;const ew=new Bt().setFromEuler(new Bn(-.69,.17,.29)),tw=new Bt().setFromEuler(new Bn(-.08,-.21,.02)),h0=new Bt,u0=new Bt;function f0(i,e,t,n){const s=e?1:0,r=et.damp(i,s,t,n);return Math.abs(r-s)<5e-4?s:r}function Nf(){return I.bossDefeated?Math.min(Im,I.triumph+Yr):0}function gg(i){gn.restore();const e=gt==="playing"&&!I.bossDefeated;sr=f0(sr,e&&I.moving,20,i),as=f0(as,e&&I.casting,28,i),zi+=i;const t=I.tick%Zo/Zo;Fl.time=zi%Fl.getClip().duration,kl.time=t*kl.getClip().duration,Bl.time=(I.attack+t)*Bl.getClip().duration/3;const n=I.attack,s=c0[n],r=Y3[n],o=c0[n+1],a=K3[n]/16;ku.time=(t<a?s+(r-s)*t/a:r+(o-r)*(t-a)/(1-a))/24,Fl.weight=(1-sr)*(1-as),kl.weight=sr*(1-as),ku.weight=(1-sr)*as,Bl.weight=sr*as,lr.quaternion.copy(jo),ls.quaternion.copy(ea),mg.update(0),jo.copy(lr.quaternion),ea.copy(ls.quaternion),lr.quaternion.multiply(gt==="ready"?j3:J3),gt!=="ready"&&ls.quaternion.multiply(Q3);const l=Nf(),c=et.smoothstep(l,.33,1.17),h=gt==="ready"?0:1-c;Kn.scale.setScalar(pg*(1+.12*h)),If.scale.set(1+.3*h,1+.04*h,1+.3*h),oi!=="ember"&&dg.setScalar(1-.24*h),ls.scale.setScalar(gt==="ready"?1:.69+.29*c),ls.position.set(0,1.72-.1*c,-.12);const u=gt==="ready"?1-et.smoothstep(zi-Cf,0,.54):0,f=(gt==="ready"?-.21+.11*Math.sin(zi*1.1)+.48*u:I.angle)-Kn.rotation.y;Kn.rotation.y+=Math.atan2(Math.sin(f),Math.cos(f))*(1-Math.exp(-20*i)),Kn.position.set(I.x,.13*Math.sin(u*Math.PI),I.z),vs.position.set(I.x,.065,I.z),I.bossDefeated?(gn.victory(Kn,l),lr.quaternion.slerp(jo,.54*et.smoothstep(l,.2,1)),ls.quaternion.slerp(ea,.76*c),vs.scale.setScalar(1-et.smoothstep(l,.66,1.08))):(gn.animate(gt==="ready"?zi:I.time,gt==="ready"),as>.001&&gn.cast(n,t,a,as)),Iu.dataset.mood!==gn.expression&&(Iu.dataset.mood=gn.expression)}let Ia=-1/0;function nw(){const i=I.time-Ia;k.save(),k.translate(innerWidth/2+(I.x-In)*Qe,innerHeight/2+(I.z-ni)*Qe*Math.SQRT1_2),k.strokeStyle="#ff78aa",k.fillStyle="#fff2c5",k.lineWidth=1.6;for(let e=0;e<I.shields;e++){const t=(e-(I.shields-1)*.5)*.27*Qe,n=.57*Qe,s=.12*Qe;k.beginPath(),k.moveTo(t,n-s),k.lineTo(t+s,n),k.lineTo(t,n+s),k.lineTo(t-s,n),k.closePath(),k.fill(),k.stroke()}i<.4&&(k.globalAlpha=1-i/.4,k.setLineDash([.35*Qe,.16*Qe]),k.lineWidth=3,k.beginPath(),k.ellipse(0,0,Qe*(1+i*2),Qe*(1+i*2)*Math.SQRT1_2,0,0,Math.PI*2),k.stroke()),k.restore()}let mc=-1/0,gc=0;function iw(){const i=I.boss,e=I.time-mc;if(!i?.hp||e>=.54)return;const t=e/.54,n=i.x*Qe,s=((i.z-3.9)*Math.SQRT1_2-.36-t*.67)*Qe;k.save(),k.globalAlpha=Math.min(1,(1-t)*3),k.font=`700 ${Math.max(15,Qe*.66)}px "Nunito Sans",sans-serif`,k.textAlign="center",k.lineJoin="round",k.lineWidth=3,k.strokeStyle="#251532",k.fillStyle=gc>=100?"#ffe695":"#fff4dc";const r=String(gc);k.strokeText(r,n,s),k.fillText(r,n,s),k.restore()}function sw(){const i=I.boss;if(!i?.hp)return;const e=(i.x-In)*Qe,t=(i.z-ni-1.4)*Qe*Math.SQRT1_2,n=(innerHeight+$r)/2,s=t-$r/2,r=(innerHeight-$r)/2;if(Math.abs(e)<=innerWidth/2&&Math.abs(s)<=r)return;const o=Math.min((innerWidth/2-22)/Math.abs(e),(r-22)/Math.abs(s));if(k.save(),k.translate(innerWidth/2+e*o,n+s*o),I.crown.sealTime>0){const a=1+Math.cos(I.crown.sealTime*12);k.strokeStyle="#ff6246",k.lineWidth=2,k.beginPath(),k.arc(0,0,15+a*2,0,Math.PI*2),k.stroke()}k.fillStyle="#411631",k.strokeStyle="#ffbb68",k.lineWidth=1.6,k.beginPath(),k.arc(0,0,13,0,Math.PI*2),k.fill(),k.stroke(),k.fillStyle="#ffe6a0",k.beginPath(),k.moveTo(-7,-4),k.lineTo(-3,0),k.lineTo(0,-6),k.lineTo(3,0),k.lineTo(7,-4),k.lineTo(5,5),k.lineTo(-5,5),k.fill(),k.rotate(Math.atan2(s,e)),k.beginPath(),k.moveTo(15,-4),k.lineTo(20,0),k.lineTo(15,4),k.fill(),k.restore()}const d0=new Path2D("M-11 -9Q0 -9 7 0Q0 9 -11 9Q-3 5 -7 2Q-3 0 -7 -2Q-3 -5 -11 -9Z"),rw=new Path2D("M-2 -5L6 0L-2 5L1 0Z"),p0=new Path2D("M-12 -5Q-4 -5 0 -2Q4 -5 12 -5Q4 -1 0 7Q-4 -1 -12 -5Z"),m0=new Path2D("M0 -6Q1 -1 6 0Q1 1 0 6Q-1 1 -6 0Q-1 -1 0 -6Z");function ow(i){const e=I.flightDirection,t=e*(I.x-i);if(t<=-1.2)return;const n=Qe*Math.SQRT1_2,s=In*Qe-e*(innerWidth/2-17),r=e*Math.max(e*s,e*i*Qe),o=I.flightGap*n,a=Sb*n,l=Math.min(11*Qe,e*(In*Qe-r)+innerWidth/2,Et*Qe-e*r);if(l<1)return;k.save(),k.translate(r,o),k.scale(e,1),k.globalAlpha=Math.min(1,(t+1.2)/2);const c=k.createLinearGradient(0,0,l,0);c.addColorStop(0,"#43ffdf24"),c.addColorStop(.15,"#36f9d855"),c.addColorStop(.65,"#30e4c41f"),c.addColorStop(1,"#30e4c400"),k.fillStyle=c,k.fillRect(0,-a,l,2*a);const h=Math.min(l,Qe*4),u=.5+.5*Math.cos(I.time*12);k.lineJoin="round";for(let f=-1;f<=1;f+=2)k.save(),k.scale(1,f),k.translate(0,-a),k.beginPath(),k.moveTo(0,10),k.quadraticCurveTo(1,1,12,0),k.lineTo(h,0),k.lineWidth=3.5,k.strokeStyle="#122639",k.stroke(),k.lineWidth=1.6,k.strokeStyle="#96ffe1",k.stroke(),k.fillStyle="#ffe4a0",k.fill(m0),k.translate(h,0),k.fillStyle="#bcfff5",k.fill(m0),k.translate(-h*.65,7+u*4),k.strokeStyle="#073d52",k.lineWidth=3,k.stroke(p0),k.fillStyle="#adfff0",k.fill(p0),k.restore();if(I.flightWarning){k.translate(u*7,0),k.strokeStyle="#380d28",k.lineWidth=3;for(const f of Gm)Math.abs(I.flightGap+f)>Et||(k.save(),k.translate(0,f*n),k.scale(.9,Math.min(.9,n/20)),k.stroke(d0),k.fillStyle="#fb455c",k.fill(d0),k.fillStyle="#ffcc8c",k.fill(rw),k.restore())}k.restore()}function Df(i){at.zoom!==i&&(at.zoom=i,at.updateProjectionMatrix())}let Go=0,ta=0;function Uf(){const i=innerHeight>=innerWidth,e=i?_r.querySelector(".wordmark").getBoundingClientRect().bottom:0,t=i?Af.parentElement.getBoundingClientRect().top:innerHeight;ta=(e+t)/2,Go=Math.min((t-e)*(i?.85:.69)/2.85,innerWidth*(i?.323:.155)),Nu.style.backgroundSize=`${Go*7.2}px`,Nu.style.backgroundPosition=`${innerWidth*(i?.5:.265)-Go*3.6}px calc(50% + ${ta-innerHeight/2}px)`,Df(Go/Qe),at.setViewOffset(innerWidth,innerHeight,0,innerHeight/2-ta,innerWidth,innerHeight)}const Of=new ResizeObserver(()=>{Cn&&gt==="ready"&&Uf()});Of.observe(_r);Of.observe(Af.parentElement);Of.observe(_r.querySelector(".wordmark"));function aw(){const i=innerHeight>=innerWidth,e=Go,t=i?0:innerWidth*.235/e;at.position.set(t,17.5,39),at.lookAt(t,1.38,0),Cn.setClearAlpha(0),h0.copy(zl.quaternion),u0.copy(Gl.quaternion),oi!=="fern"&&(zl.quaternion.premultiply(ew),Gl.quaternion.premultiply(tw)),Cn.render(pc,at),zl.quaternion.copy(h0),Gl.quaternion.copy(u0),Cn.setClearAlpha(1),k.setTransform(ds,0,0,ds,0,0),k.clearRect(0,0,innerWidth,innerHeight);const n=innerWidth*(i?.5:.265),s=(zi-Cf)/.7;if(s<1){k.save(),k.translate(n,ta+1.17*e),k.globalCompositeOperation="lighter",k.fillStyle=_s[oi].gleam;for(let r=0;r<17;r++){const o=r*2.39996+s*.63,a=Math.max(0,s-.18*(r%3)),l=Math.cos(o)*(1.03+a*.37),c=Math.sin(o)*.31-a*(1.25+r%5*.52),h=e*(.019+.009*(r%4))*Math.sin(a*Math.PI);k.globalAlpha=1-s*s,k.beginPath(),k.ellipse(l*e,c*e,h*.43,h*1.5,o*.05,0,Math.PI*2),k.ellipse(l*e,c*e,h,h*.31,o*.05,0,Math.PI*2),k.fill()}k.restore()}k.fillStyle="#ffdfa6";for(let r=0;r<26;r++){const o=(r*.618+zi*.09)%1,a=(r%2?1:-1)*(.74+r*.371%1)+.12*Math.sin(r+zi),l=n+a*e,c=ta+(1.35-2.8*o)*e;k.globalAlpha=Math.sin(Math.PI*o)*.8;const h=.7+r%4*.32;k.beginPath(),k.ellipse(l,c,h,h*1.6,0,0,Math.PI*2),k.fill()}k.globalAlpha=1}function lw(){Xi.visible=Nf()<=.22,Xi.visible&&Jb(Cn,pc,at,Kn,Qe*ds),Cn.render(Pa,at),!Xi.visible&&(Cn.autoClear=!1,Cn.clearDepth(),Cn.render(pc,at),Cn.autoClear=!0)}function Ff(i){if(gt==="ready"){aw(),Eh();return}const e=I.boss,t=Math.min(15,25-at.right),n=Math.min(15,25-at.top*Math.SQRT2),s=et.clamp(I.x,-t,t),r=et.clamp(I.z,-n,n);if(e){Ui<1&&(Ui=et.damp(Ui,1,4,i),Ui>.999&&(Ui=1),Xr!==fc&&Lf(et.lerp(Xr,fc,Ui)));const p=$r*Math.SQRT2/Qe,_=at.right-2.05,m=at.top*Math.SQRT2-p/2-3,g=I.x+et.clamp((e.x-I.x)*.49,-_,_),v=I.z+et.clamp((e.z-I.z)*.49,-m,m)-1.47-p/2,y=et.damp(In,et.lerp(s,g,Ui),13,i),M=et.damp(ni,et.lerp(r,v,Ui),13,i),w=at.top*Math.SQRT2;In=et.clamp(y,I.x-at.right+1.7,I.x+at.right-1.7),ni=et.clamp(M,I.z-w+1.14,I.z+w-p-3.4)}else In=s,ni=r;const o=Nf(),a=et.smootherstep(o,.22,1.4);if(a){const p=et.smootherstep(o,1.75,2.5),_=Math.min(innerWidth/2.64,innerHeight/4.14),m=innerHeight>innerWidth?Math.min(innerWidth/2.72,innerHeight/5.64):Math.min(innerWidth/4.9,innerHeight/3.8),g=et.lerp(_,m,p);Df(et.lerp(1,g/Qe,a)),P3(at,innerWidth,innerHeight,g,o)}const l=(1-a)/at.zoom,c=I.x+(In-I.x)*l,h=I.z+(ni-I.z)*l;if(at.position.set(c,39-23*a,h+39),at.lookAt(c,1.38*a,h),Fs.count=0,r0(I.x,I.z,.64),fs.visible=!!e?.hp&&I.crown.pattern==="charge",fs.visible&&jb(I.crown),Uu.frame(I),e?.hp){const p=I.crown.lane,m=(fs.visible?Math.atan2(p.dx,p.dz):Math.atan2(I.x-e.x,I.z-e.z))-Ol;Ol+=Math.atan2(Math.sin(m),Math.cos(m))*(1-Math.exp(-14*i))}let u=I.flightWarning?I.flightOrigin:void 0;Ul.begin();for(let p=0;p<I.foes.length;p++){const _=I.foes[p];if(!_.hp&&!_.dying||(_.flight&&_.hp&&(u=_.x),Math.abs(_.x-In)>at.right+1.2||Math.abs(_.z-ni)>at.top*Math.SQRT2+2.4))continue;const m=_.kind===bn&&I.bossDefeated?Math.min(1,o/.68):_.dying?1-_.dying/Mu:0,g=_.kind===bn?Ol:_.flight?_.flight*Math.PI/2:_.intent||_.dash?Math.atan2(_.aimX-_.originX,_.aimZ-_.originZ):Math.atan2(I.x-_.x,I.z-_.z);Ul.addFoe(_,g,I.time+p*1.36,m,I),r0(_.x,_.z,(_.kind===bn?1.22:_.kind===2||_.kind>=St?.68:.42)*(1-m))}Ul.finish(),Xn.count=0;for(const p of I.crystals){if(Math.abs(p.x-In)>at.right+.4||Math.abs(p.z-ni)>at.top*Math.SQRT2+.8)continue;const _=p.value>=6?2:p.value>1?1:0,m=.8+_*.22,g=I.time*2+p.x;Br.makeRotationY(g),Br.elements[5]=1.7*m,Br.setPosition(p.x,.37+.05*Math.sin(I.time*4+p.z),p.z),Xn.setMatrixAt(Xn.count,Br),Xn.setColorAt(Xn.count++,G3[_])}if(Ko(Xn.instanceMatrix,Xn.count),Ko(Xn.instanceColor,Xn.count),Ko(Fs.instanceMatrix,Fs.count),lw(),k.setTransform(ds,0,0,ds,0,0),k.clearRect(0,0,innerWidth,innerHeight),o>.22){D3(k,o,innerWidth,innerHeight,a),e&&o<.92&&(Ah.set(e.x,1.68,e.z).project(at),N3(k,o,(1+Ah.x)*innerWidth*.5,(1-Ah.y)*innerHeight*.5,Qe)),Eh();return}k.save(),k.translate(innerWidth/2-In*Qe,innerHeight/2-ni*Qe*Math.SQRT1_2),yl.fromArray(_s[oi].tip).applyMatrix4(If.matrixWorld),HT(k,I,Qe,yl.x,yl.z-yl.y),I.boss?.hp&&(I.crown.pattern!=="approach"||I.crown.transition>0)&&(k.save(),k.globalCompositeOperation="destination-out",k.fillStyle=fs.visible||Uu.visible?"#0009":"#0006",k.fillRect((In-at.right)*Qe,(ni*Math.SQRT1_2-at.top)*Qe,innerWidth,innerHeight),k.restore()),I.boss&&iw(),BT(k,I,Qe),I.introduction&&!I.boss&&QT(k,I,Qe,In,ni),u!==void 0&&ow(u),k.restore(),(I.shields||I.time-Ia<.4)&&nw();const f=innerWidth/2+(I.x-In)*Qe,d=innerHeight/2+(I.z-ni-1.52)*Qe*Math.SQRT1_2;if(k.save(),k.globalCompositeOperation="destination-out",k.fillStyle="rgba(0,0,0,.8)",k.beginPath(),k.ellipse(f,d,.69*Qe,.84*Qe,0,0,Math.PI*2),k.fill(),k.restore(),sw(),hr!==-1){const p=f-qr,_=d-Zr,m=p*p+_*_<(Ds+Qe*2)**2,g=e||u!==void 0;k.globalAlpha=g?m?.14:.22:m?.28:.57,k.beginPath(),k.arc(qr,Zr,Ds,0,Math.PI*2),g||(k.fillStyle="#210f3375",k.fill()),k.strokeStyle="#f8ce8d",k.lineWidth=1.4,k.stroke(),k.save(),k.translate(qr,Zr),k.fillStyle="#ffd799";for(let v=0;v<4;v++)k.beginPath(),k.moveTo(0,-56),k.lineTo(4,-49),k.lineTo(0,-40),k.lineTo(-4,-49),k.fill(),k.rotate(Math.PI/2);k.translate(ba*Ds,Ta*Ds),k.beginPath(),k.arc(0,0,21,0,Math.PI*2),k.fillStyle="#8c3053",k.fill(),k.stroke(),k.beginPath(),k.arc(-1,0,13,1.05,5.24),k.bezierCurveTo(-9,-9,-9,9,5.5,11.25),k.fillStyle="#ffdd92",k.fill(),k.restore(),k.globalAlpha=1}Eh()}let wa=0,Yr=0,_c=0;function _g(){wa=performance.now(),_c||(_c=requestAnimationFrame(kf))}function kf(i){if(_c=0,gt!=="playing"&&gt!=="ready")return;const e=Math.max(0,Math.min(.5,(i-wa)/1e3));if(wa=i,gt==="playing"){X3(),Yr+=e;const{kills:t,hits:n,collected:s,hurt:r,shields:o,flightWarning:a,bossDefeated:l}=I,{casts:c,sealBurst:h}=I.crown,u=!!I.boss,f=I.boss?.hp??_a,d=I.signal;for(;Yr>=nt&&!I.ended&&!I.choices.length;)I.update(Ou,Fu),I.lastCast&&Mt.play(I.lastCast),I.flare.age===0&&Mt.play("flare"),I.witch==="fern"&&(I.blooms[0].ticks===0||I.blooms[1].ticks===0)&&Mt.play("bloom"),Yr-=nt;I.boss&&I.boss.hp<f&&(I.time-mc>.28&&(gc=0),gc+=f-I.boss.hp,mc=I.time),I.bossDefeated&&!l?(Pc(),$n.clear(),Mt.play("win"),gn.celebrate(Kn.rotation.y),Mt.speak("win",1.05),document.body.classList.add("dawn")):!u&&I.boss&&(Mt.speak("king",.4),gn.react("resolve",I.time,1.6)),(I.crown.casts>c||I.flightWarning>a)&&Mt.play("warning"),I.signal!==d&&Mt.play(I.signalKind===St?"snort":I.signalKind===dn?"draw":"knell"),I.shields<o?(Ia=I.time,Mt.play("ward"),gn.react("shock",I.time,.54),Mt.speak("avoid")):I.hurt>r&&(Mt.play("hurt"),gn.react("hit",I.time,.42),I.hp>0&&I.hp<=40&&Mt.speak("recover",.15)),I.kills>t?Mt.play("kill"):(I.hits>n||I.crown.sealBurst!==h)&&Mt.play("hit"),I.collected>s&&Mt.play("xp")}gg(e),Ff(e),I.ended?Ic():I.choices.length?W3():_c=requestAnimationFrame(kf)}function cw(i){try{Cn=new _S({canvas:Nu,alpha:!0,antialias:!/Android/.test(navigator.userAgent),powerPreference:"high-performance"})}catch(e){gt="loading",Rf.disabled=!0,vg("WebGL 2 is unavailable. Enable hardware acceleration to play.",e);return}_r.classList.remove("summoning"),Cn.setClearColor(2432832),o0(),window.addEventListener("resize",()=>{o0(),gt!=="playing"&&Ff(0)}),wa=i,kf(i)}function g0({id:i,rig:e,height:t,performance:n,animator:s,actions:r}){gn&&(gn.restore(),lr.quaternion.copy(jo),ls.quaternion.copy(ea)),oi=i;const o=_s[i];for(const a of Ef)a.setAttribute("aria-pressed",String(a.value===i));Af.innerHTML=`<b>${o.gift}</b> ${o.detail}`,Iu.querySelector("#witch").textContent=o.name,rg.src=o.portrait,Mt.prepare(i),Kn.clear().add(e),pg=2.85/t,Xi.material.uniforms.moon.value.set(o.gleam),e.traverse(a=>{a instanceof Rt&&(a.material.name==="outline"&&a.layers.set(fg),a.material.name==="hair"&&(dg=a.material.color))}),If=e.getObjectByName("GripL"),zl=e.getObjectByName("UpperArmR"),Gl=e.getObjectByName("UpperArmL"),ls=e.getObjectByName("Hat"),lr=e.getObjectByName("Head"),jo.copy(lr.quaternion),ea.copy(ls.quaternion),gn=n,mg=s,[Fl,kl,ku,Bl]=r,cg()}function _0(i,e,t){const n=new Yi().setFromObject(e,!0).getSize(new N).y,s=new bx(e),r=["Idle","Run","Cast","Run + Combo"].map(l=>s.clipAction(Jl.findByName(t,l)).play()),o={id:i,rig:e,height:n,performance:new C3(e,i),animator:s,actions:r},a=Ef[uc.indexOf(i)];a.disabled=!1,a.onclick=()=>{gt!=="ready"||i===oi||(g0(o),Cf=zi,Mt.unlock(),Mt.play("choose"),gn.react("wink",zi,.68))},i===oi&&g0(o)}async function hw(){const i=new xS;Mt.prepare();const[e,t]=await Promise.all([i.loadAsync(Cm),Qb()]);Pa.add(t),Rn.querySelector("small").textContent=`Mari remix · ${e.asset.extras.author.split(" (")[0]} · CC BY 4.0`,_0("luna",e.scene,e.animations),requestAnimationFrame(cw);for(const n of uc)n!=="luna"&&i.loadAsync(_s[n].model).then(s=>_0(n,s.scene,e.animations)).catch(s=>{console.warn(`${_s[n].name} unavailable`,s),Ef[uc.indexOf(n)].querySelector("strong").textContent="Offline"})}function vg(i,e){console.error(e);const t=document.querySelector("#threshold");t.querySelector("span").textContent=i,t.classList.add("failed");const n=t.querySelector("button");n.onclick=()=>location.reload(),n.hidden=!1}hw().catch(i=>vg("Could not load the cemetery.",i));

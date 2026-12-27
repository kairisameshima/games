(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Mf="187",F1=0,Vd=1,B1=2,Ql=1,z1=2,ra=3,Ks=0,Xn=1,Ci=2,Sr=0,ga=1,gr=2,Wd=3,$d=4,G1=5,Qr=100,H1=101,V1=102,W1=103,$1=104,X1=200,q1=201,Z1=202,Y1=203,um=204,fm=205,K1=206,Q1=207,J1=208,j1=209,e_=210,t_=211,n_=212,i_=213,s_=214,au=0,lu=1,cu=2,Pa=3,hu=4,uu=5,fu=6,du=7,yf=0,r_=1,o_=2,Ss=0,dm=1,pm=2,mm=3,gm=4,_m=5,vm=6,xm=7,Xd="attached",a_="detached",Mm=300,po=301,Ia=302,hh=303,uh=304,Ar=1e3,Qi=1001,gc=1002,_n=1003,ym=1004,oa=1005,Pn=1006,Jl=1007,Ji=1008,hi=1009,bm=1010,Sm=1011,Na=1012,bf=1013,es=1014,vi=1015,ts=1016,Sf=1017,wf=1018,mo=1020,wm=35902,Tm=35899,Am=1021,Em=1022,Di=1023,Qs=1026,Gs=1027,Tf=1028,Af=1029,Er=1030,Ef=1031,Rf=1033,jl=33776,ec=33777,tc=33778,nc=33779,pu=35840,mu=35841,gu=35842,_u=35843,vu=36196,xu=37492,Mu=37496,yu=37488,bu=37489,_c=37490,Su=37491,wu=37808,Tu=37809,Au=37810,Eu=37811,Ru=37812,Cu=37813,Lu=37814,Pu=37815,Iu=37816,Nu=37817,Du=37818,ku=37819,Uu=37820,Ou=37821,Fu=36492,Bu=36494,zu=36495,Gu=36283,Hu=36284,vc=36285,Vu=36286,l_=2200,c_=2201,h_=2202,Da=2300,ka=2301,fh=2302,qd=2303,jr=2400,eo=2401,xc=2402,Cf=2500,u_=2501,f_=0,Rm=1,Wu=2,d_=3200,Mc=0,p_=1,Fs="",$t="srgb",di="srgb-linear",yc="linear",kt="srgb",dh=7680,m_=519,g_=512,__=513,v_=514,Cm=515,x_=516,M_=517,Lm=518,Pm=519,Im=35044,Ua=35048,Zd="300 es",ki=2e3,Oa=2001;function y_(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function b_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Fa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function S_(){const n=Fa("canvas");return n.style.display="block",n}const Yd={};function bc(...n){const e="THREE."+n.shift();console.log(e,...n)}function Nm(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Be(...n){n=Nm(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=Nm(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function io(...n){const e=n.join(" ");e in Yd||(Yd[e]=!0,Be(...n))}function w_(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const T_={[au]:au,[cu]:fu,[hu]:hu,[Pa]:uu,[lu]:lu,[fu]:cu,[du]:du,[uu]:Pa};class er{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Kd=1234567;const _a=Math.PI/180,go=180/Math.PI;function Fi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]).toLowerCase()}function pt(n,e,t){return Math.max(e,Math.min(t,n))}function Lf(n,e){return(n%e+e)%e}function A_(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function E_(n,e,t){return n!==e?(t-n)/(e-n):0}function va(n,e,t){return(1-t)*n+t*e}function R_(n,e,t,i){return va(n,e,1-Math.exp(-t*i))}function C_(n,e=1){return e-Math.abs(Lf(n,e*2)-e)}function L_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function P_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function I_(n,e){return n+Math.floor(Math.random()*(e-n+1))}function N_(n,e){return n+Math.random()*(e-n)}function D_(n){return n*(.5-Math.random())}function k_(n){n!==void 0&&(Kd=n);let e=Kd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function U_(n){return n*_a}function O_(n){return n*go}function F_(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function B_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Dm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function z_(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*d,a*h,a*c);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pf(n,e){if(e.constructor===Float32Array)return n;const t=qc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function If(n,e){if(e.constructor===Float32Array)return n;const t=qc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const it={DEG2RAD:_a,RAD2DEG:go,generateUUID:Fi,clamp:pt,euclideanModulo:Lf,mapLinear:A_,inverseLerp:E_,lerp:va,damp:R_,pingpong:C_,smoothstep:L_,smootherstep:P_,randInt:I_,randFloat:N_,randFloatSpread:D_,seededRandom:k_,degToRad:U_,radToDeg:O_,isPowerOfTwo:F_,ceilPowerOfTwo:B_,floorPowerOfTwo:Dm,setQuaternionFromProperEuler:z_,normalize:If,denormalize:Pf},Rd=class Rd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rd.prototype.isVector2=!0;let le=Rd;class pn{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(u!==_||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*_;m<0&&(f=-f,d=-d,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){const v=Math.acos(m),y=Math.sin(v);g=Math.sin(g*v)/y,a=Math.sin(a*v)/y,l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+_*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+_*a;const v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Cd=class Cd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ph.copy(this).projectOnVector(e),this.sub(ph)}reflect(e){return this.sub(ph.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Cd.prototype.isVector3=!0;let L=Cd;const ph=new L,Qd=new pn,Ld=class Ld{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],_=s[0],m=s[3],g=s[6],v=s[1],y=s[4],M=s[7],T=s[2],A=s[5],x=s[8];return r[0]=o*_+a*v+l*T,r[3]=o*m+a*y+l*A,r[6]=o*g+a*M+l*x,r[1]=c*_+h*v+u*T,r[4]=c*m+h*y+u*A,r[7]=c*g+h*M+u*x,r[2]=f*_+d*v+p*T,r[5]=f*m+d*y+p*A,r[8]=f*g+d*M+p*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return io("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mh.makeScale(e,t)),this}rotate(e){return io("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mh.makeRotation(-e)),this}translate(e,t){return io("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ld.prototype.isMatrix3=!0;let Je=Ld;const mh=new Je,Jd=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jd=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function G_(){const n={enabled:!0,workingColorSpace:di,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===kt&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===kt&&(s.r=so(s.r),s.g=so(s.g),s.b=so(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fs?yc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[di]:{primaries:e,whitePoint:i,transfer:yc,toXYZ:Jd,fromXYZ:jd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:i,transfer:kt,toXYZ:Jd,fromXYZ:jd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),n}const yt=G_();function ws(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function so(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let kr;class H_{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{kr===void 0&&(kr=Fa("canvas")),kr.width=e.width,kr.height=e.height;const s=kr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=kr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Fa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ws(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ws(t[i]/255)*255):t[i]=ws(t[i]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let V_=0;class Nf{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:V_++}),this.uuid=Fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gh(s[o].image)):r.push(gh(s[o]))}else r=gh(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function gh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?H_.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}let W_=0;const _h=new L;class vn extends er{constructor(e=vn.DEFAULT_IMAGE,t=vn.DEFAULT_MAPPING,i=Qi,s=Qi,r=Pn,o=Ji,a=Di,l=hi,c=vn.DEFAULT_ANISOTROPY,h=Fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W_++}),this.uuid=Fi(),this.name="",this.source=new Nf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_h).x}get height(){return this.source.getSize(_h).y}get depth(){return this.source.getSize(_h).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ar:e.x=e.x-Math.floor(e.x);break;case Qi:e.x=e.x<0?0:1;break;case gc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ar:e.y=e.y-Math.floor(e.y);break;case Qi:e.y=e.y<0?0:1;break;case gc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Mm;vn.DEFAULT_ANISOTROPY=1;const Pd=class Pd{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,M=(d+1)/2,T=(g+1)/2,A=(h+f)/4,x=(u+_)/4,S=(p+m)/4;return y>M&&y>T?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=A/i,r=x/i):M>T?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=A/s,r=S/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=x/r,s=S/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Pd.prototype.isVector4=!0;let Bt=Pd;class $_ extends er{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Nf(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ui extends $_{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class km extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class X_ extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Xc=class Xc{constructor(e,t,i,s,r,o,a,l,c,h,u,f,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,f,d,p,_,m)}set(e,t,i,s,r,o,a,l,c,h,u,f,d,p,_,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xc().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Ur.setFromMatrixColumn(e,0).length(),r=1/Ur.setFromMatrixColumn(e,1).length(),o=1/Ur.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=o*h,d=o*u,p=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*h,d=l*u,p=c*h,_=c*u;t[0]=f+_*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*h,d=l*u,p=c*h,_=c*u;t[0]=f-_*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*h,d=o*u,p=a*h,_=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,d=o*c,p=a*l,_=a*c;t[0]=l*h,t[4]=_-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-_*u}else if(e.order==="XZY"){const f=o*l,d=o*c,p=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(q_,e,Z_)}lookAt(e,t,i){const s=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Ls.crossVectors(i,ti),Ls.lengthSq()===0&&(Math.abs(i.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Ls.crossVectors(i,ti)),Ls.normalize(),fl.crossVectors(ti,Ls),s[0]=Ls.x,s[4]=fl.x,s[8]=ti.x,s[1]=Ls.y,s[5]=fl.y,s[9]=ti.y,s[2]=Ls.z,s[6]=fl.z,s[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],_=i[6],m=i[10],g=i[14],v=i[3],y=i[7],M=i[11],T=i[15],A=s[0],x=s[4],S=s[8],P=s[12],C=s[1],D=s[5],F=s[9],Z=s[13],N=s[2],$=s[6],K=s[10],X=s[14],oe=s[3],Y=s[7],ie=s[11],re=s[15];return r[0]=o*A+a*C+l*N+c*oe,r[4]=o*x+a*D+l*$+c*Y,r[8]=o*S+a*F+l*K+c*ie,r[12]=o*P+a*Z+l*X+c*re,r[1]=h*A+u*C+f*N+d*oe,r[5]=h*x+u*D+f*$+d*Y,r[9]=h*S+u*F+f*K+d*ie,r[13]=h*P+u*Z+f*X+d*re,r[2]=p*A+_*C+m*N+g*oe,r[6]=p*x+_*D+m*$+g*Y,r[10]=p*S+_*F+m*K+g*ie,r[14]=p*P+_*Z+m*X+g*re,r[3]=v*A+y*C+M*N+T*oe,r[7]=v*x+y*D+M*$+T*Y,r[11]=v*S+y*F+M*K+T*ie,r[15]=v*P+y*Z+M*X+T*re,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],_=e[7],m=e[11],g=e[15],v=l*d-c*f,y=a*d-c*u,M=a*f-l*u,T=o*d-c*h,A=o*f-l*h,x=o*u-a*h;return t*(_*v-m*y+g*M)-i*(p*v-m*T+g*A)+s*(p*y-_*T+g*x)-r*(p*M-_*A+m*x)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],_=e[13],m=e[14],g=e[15],v=t*a-i*o,y=t*l-s*o,M=t*c-r*o,T=i*l-s*a,A=i*c-r*a,x=s*c-r*l,S=h*_-u*p,P=h*m-f*p,C=h*g-d*p,D=u*m-f*_,F=u*g-d*_,Z=f*g-d*m,N=v*Z-y*F+M*D+T*C-A*P+x*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const $=1/N;return e[0]=(a*Z-l*F+c*D)*$,e[1]=(s*F-i*Z-r*D)*$,e[2]=(_*x-m*A+g*T)*$,e[3]=(f*A-u*x-d*T)*$,e[4]=(l*C-o*Z-c*P)*$,e[5]=(t*Z-s*C+r*P)*$,e[6]=(m*M-p*x-g*y)*$,e[7]=(h*x-f*M+d*y)*$,e[8]=(o*F-a*C+c*S)*$,e[9]=(i*C-t*F-r*S)*$,e[10]=(p*A-_*M+g*v)*$,e[11]=(u*M-h*A-d*v)*$,e[12]=(a*P-o*D-l*S)*$,e[13]=(t*D-i*P+s*S)*$,e[14]=(_*y-p*T-m*v)*$,e[15]=(h*T-u*y+f*v)*$,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,_=o*h,m=o*u,g=a*u,v=l*c,y=l*h,M=l*u,T=i.x,A=i.y,x=i.z;return s[0]=(1-(_+g))*T,s[1]=(d+M)*T,s[2]=(p-y)*T,s[3]=0,s[4]=(d-M)*A,s[5]=(1-(f+g))*A,s[6]=(m+v)*A,s[7]=0,s[8]=(p+y)*x,s[9]=(m-v)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Ur.set(s[0],s[1],s[2]).length();const a=Ur.set(s[4],s[5],s[6]).length(),l=Ur.set(s[8],s[9],s[10]).length();r<0&&(o=-o),wi.copy(this);const c=1/o,h=1/a,u=1/l;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=h,wi.elements[5]*=h,wi.elements[6]*=h,wi.elements[8]*=u,wi.elements[9]*=u,wi.elements[10]*=u,t.setFromRotationMatrix(wi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=ki,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s);let p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===ki)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Oa)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ki,l=!1){const c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s);let p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===ki)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Oa)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Xc.prototype.isMatrix4=!0;let Ge=Xc;const Ur=new L,wi=new Ge,q_=new L(0,0,0),Z_=new L(1,1,1),Ls=new L,fl=new L,ti=new L,ep=new Ge,tp=new pn;class Mi{constructor(e=0,t=0,i=0,s=Mi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ep.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ep,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tp.setFromEuler(this),this.setFromQuaternion(tp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mi.DEFAULT_ORDER="XYZ";class Um{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Y_=0;const np=new L,Or=new pn,as=new Ge,dl=new L,Go=new L,K_=new L,Q_=new pn,ip=new L(1,0,0),sp=new L(0,1,0),rp=new L(0,0,1),op={type:"added"},J_={type:"removed"},Fr={type:"childadded",child:null},vh={type:"childremoved",child:null};class Yt extends er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y_++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Yt.DEFAULT_UP.clone();const e=new L,t=new Mi,i=new pn,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new Je}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=Yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Um,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.multiply(Or),this}rotateOnWorldAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.premultiply(Or),this}rotateX(e){return this.rotateOnAxis(ip,e)}rotateY(e){return this.rotateOnAxis(sp,e)}rotateZ(e){return this.rotateOnAxis(rp,e)}translateOnAxis(e,t){return np.copy(e).applyQuaternion(this.quaternion),this.position.add(np.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ip,e)}translateY(e){return this.translateOnAxis(sp,e)}translateZ(e){return this.translateOnAxis(rp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?dl.copy(e):dl.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(Go,dl,this.up):as.lookAt(dl,Go,this.up),this.quaternion.setFromRotationMatrix(as),s&&(as.extractRotation(s.matrixWorld),Or.setFromRotationMatrix(as),this.quaternion.premultiply(Or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(op),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(J_),vh.child=e,this.dispatchEvent(vh),vh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),as.multiply(e.parent.matrixWorld)),e.applyMatrix4(as),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(op),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,e,K_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,Q_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Yt.DEFAULT_UP=new L(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class fi extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const j_={type:"move"};class xh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(j_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new fi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ps={h:0,s:0,l:0},pl={h:0,s:0,l:0};function Mh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class W{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=yt.workingColorSpace){if(e=Lf(e,1),t=pt(t,0,1),i=pt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Mh(o,r,e+1/3),this.g=Mh(o,r,e),this.b=Mh(o,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=$t){function i(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){const i=Om[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}copyLinearToSRGB(e){return this.r=so(e.r),this.g=so(e.g),this.b=so(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return yt.workingToColorSpace(Un.copy(this),e),Math.round(pt(Un.r*255,0,255))*65536+Math.round(pt(Un.g*255,0,255))*256+Math.round(pt(Un.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(Un.copy(this),t);const i=Un.r,s=Un.g,r=Un.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=$t){yt.workingToColorSpace(Un.copy(this),e);const t=Un.r,i=Un.g,s=Un.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ps),this.setHSL(Ps.h+e,Ps.s+t,Ps.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ps),e.getHSL(pl);const i=va(Ps.h,pl.h,t),s=va(Ps.s,pl.s,t),r=va(Ps.l,pl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Un=new W;W.NAMES=Om;class Df extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ti=new L,ls=new L,yh=new L,cs=new L,Br=new L,zr=new L,ap=new L,bh=new L,Sh=new L,wh=new L,Th=new Bt,Ah=new Bt,Eh=new Bt;class Li{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ti.subVectors(e,t),s.cross(Ti);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ti.subVectors(s,t),ls.subVectors(i,t),yh.subVectors(e,t);const o=Ti.dot(Ti),a=Ti.dot(ls),l=Ti.dot(yh),c=ls.dot(ls),h=ls.dot(yh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cs.x),l.addScaledVector(o,cs.y),l.addScaledVector(a,cs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Th.setScalar(0),Ah.setScalar(0),Eh.setScalar(0),Th.fromBufferAttribute(e,t),Ah.fromBufferAttribute(e,i),Eh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Th,r.x),o.addScaledVector(Ah,r.y),o.addScaledVector(Eh,r.z),o}static isFrontFacing(e,t,i,s){return Ti.subVectors(i,t),ls.subVectors(e,t),Ti.cross(ls).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Ti.cross(ls).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Li.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Li.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;Br.subVectors(s,i),zr.subVectors(r,i),bh.subVectors(e,i);const l=Br.dot(bh),c=zr.dot(bh);if(l<=0&&c<=0)return t.copy(i);Sh.subVectors(e,s);const h=Br.dot(Sh),u=zr.dot(Sh);if(h>=0&&u<=h)return t.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(Br,o);wh.subVectors(e,r);const d=Br.dot(wh),p=zr.dot(wh);if(p>=0&&d<=p)return t.copy(r);const _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(zr,a);const m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return ap.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(ap,a);const g=1/(m+_+f);return o=_*g,a=f*g,t.copy(i).addScaledVector(Br,o).addScaledVector(zr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class is{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ai):Ai.fromBufferAttribute(r,o),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ml.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ml.copy(i.boundingBox)),ml.applyMatrix4(e.matrixWorld),this.union(ml)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ho),gl.subVectors(this.max,Ho),Gr.subVectors(e.a,Ho),Hr.subVectors(e.b,Ho),Vr.subVectors(e.c,Ho),Is.subVectors(Hr,Gr),Ns.subVectors(Vr,Hr),rr.subVectors(Gr,Vr);let t=[0,-Is.z,Is.y,0,-Ns.z,Ns.y,0,-rr.z,rr.y,Is.z,0,-Is.x,Ns.z,0,-Ns.x,rr.z,0,-rr.x,-Is.y,Is.x,0,-Ns.y,Ns.x,0,-rr.y,rr.x,0];return!Rh(t,Gr,Hr,Vr,gl)||(t=[1,0,0,0,1,0,0,0,1],!Rh(t,Gr,Hr,Vr,gl))?!1:(_l.crossVectors(Is,Ns),t=[_l.x,_l.y,_l.z],Rh(t,Gr,Hr,Vr,gl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const hs=[new L,new L,new L,new L,new L,new L,new L,new L],Ai=new L,ml=new is,Gr=new L,Hr=new L,Vr=new L,Is=new L,Ns=new L,rr=new L,Ho=new L,gl=new L,_l=new L,or=new L;function Rh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){or.fromArray(n,r);const a=s.x*Math.abs(or.x)+s.y*Math.abs(or.y)+s.z*Math.abs(or.z),l=e.dot(or),c=t.dot(or),h=i.dot(or);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const hn=new L,vl=new le;let e2=0;class jt extends er{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:e2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Im,this.updateRanges=[],this.gpuType=vi,this.version=0,this._normalizationScale=e!==void 0?qc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)vl.fromBufferAttribute(this,t),vl.applyMatrix3(e),this.setXY(t,vl.x,vl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Pf(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):If(e,this.array)}}class Fm extends jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Bm extends jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class at extends jt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const t2=new is,Vo=new L,Ch=new L;class ss{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):t2.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vo.subVectors(e,this.center);const t=Vo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Vo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ch.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vo.copy(e.center).add(Ch)),this.expandByPoint(Vo.copy(e.center).sub(Ch))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let n2=0;const gi=new Ge,Lh=new Yt,Wr=new L,ni=new is,Wo=new is,wn=new L;class nn extends er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:n2++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(y_(e)?Bm:Fm)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gi.makeRotationFromQuaternion(e),this.applyMatrix4(gi),this}rotateX(e){return gi.makeRotationX(e),this.applyMatrix4(gi),this}rotateY(e){return gi.makeRotationY(e),this.applyMatrix4(gi),this}rotateZ(e){return gi.makeRotationZ(e),this.applyMatrix4(gi),this}translate(e,t,i){return gi.makeTranslation(e,t,i),this.applyMatrix4(gi),this}scale(e,t,i){return gi.makeScale(e,t,i),this.applyMatrix4(gi),this}lookAt(e){return Lh.lookAt(e),Lh.updateMatrix(),this.applyMatrix4(Lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const i=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Wo.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(ni.min,Wo.min),ni.expandByPoint(wn),wn.addVectors(ni.max,Wo.max),ni.expandByPoint(wn)):(ni.expandByPoint(Wo.min),ni.expandByPoint(Wo.max))}ni.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)wn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(wn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)wn.fromBufferAttribute(a,c),l&&(Wr.fromBufferAttribute(e,c),wn.add(Wr)),s=Math.max(s,i.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new jt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new L,l[P]=new L;const h=new L,u=new L,f=new L,d=new le,p=new le,_=new le,m=new L,g=new L;function v(P,C,D){c[P]=c[C]=c[D]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,C),f.fromBufferAttribute(i,D),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,C),_.fromBufferAttribute(r,D),u.sub(h),f.sub(h),p.sub(d),_.sub(d);const F=1/(p.x*_.y-_.x*p.y);isFinite(F)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(F),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(F),a[P].add(m),a[C].add(m),a[D].add(m),l[P].add(g),l[C].add(g),l[D].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,C=y.length;P<C;++P){const D=y[P],F=D.start,Z=D.count;for(let N=F,$=F+Z;N<$;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const M=new L,T=new L,A=new L,x=new L;function S(P){A.fromBufferAttribute(s,P),x.copy(A);const C=a[P];M.copy(C),M.sub(A.multiplyScalar(A.dot(C))).normalize(),T.crossVectors(x,C);const F=T.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,F)}for(let P=0,C=i.count;P<C;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new jt(f,h,u)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new nn,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class i2{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Im,this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=lp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=lp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function lp(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Fi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Gn=new L;class kf{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?qc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){bc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new kf(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){bc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Pf(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):If(e,this.data.array)}}const Ph=new L,s2=new L,r2=new Je;class Us{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Ph.subVectors(i,t).cross(s2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Ph),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||r2.getNormalMatrix(e),s=this.coplanarPoint(Ph).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let o2=0;class Oi extends er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o2++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=ga,this.side=Ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=um,this.blendDst=fm,this.blendEquation=Qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=Pa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=m_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dh,this.stencilZFail=dh,this.stencilZPass=dh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Us().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new le().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const us=new L,Ih=new L,xl=new L,Ml=new L;class Zc{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,us)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=us.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(us.copy(this.origin).addScaledVector(this.direction,t),us.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ih.copy(e).add(t).multiplyScalar(.5),xl.copy(t).sub(e).normalize(),Ml.copy(this.origin).sub(Ih);const r=e.distanceTo(t)*.5,o=-this.direction.dot(xl),a=Ml.dot(this.direction),l=-Ml.dot(xl),c=Ml.lengthSq(),h=Math.abs(1-o*o);let u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ih).addScaledVector(xl,f),d}intersectSphere(e,t){if(e.radius<0)return null;us.subVectors(e.center,this.origin);const i=us.dot(this.direction),s=us.dot(us)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,us)!==null}intersectTriangle(e,t,i,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,g=i.x-o.x,v=i.y-o.y,y=i.z-o.z,M=Math.abs(l),T=Math.abs(c),A=Math.abs(h);let x,S,P,C,D,F,Z,N,$,K,X,oe;if(M>=T&&M>=A?(P=l,F=u,$=p,oe=g,l>=0?(x=c,S=h,C=f,D=d,Z=_,N=m,K=v,X=y):(x=h,S=c,C=d,D=f,Z=m,N=_,K=y,X=v)):T>=A?(P=c,F=f,$=_,oe=v,c>=0?(x=h,S=l,C=d,D=u,Z=m,N=p,K=y,X=g):(x=l,S=h,C=u,D=d,Z=p,N=m,K=g,X=y)):(P=h,F=d,$=m,oe=y,h>=0?(x=l,S=c,C=u,D=f,Z=p,N=_,K=g,X=v):(x=c,S=l,C=f,D=u,Z=_,N=p,K=v,X=g)),P===0)return null;const Y=x/P,ie=S/P,re=1/P,Pe=C-Y*F,qe=D-ie*F,J=Z-Y*$,Se=N-ie*$,Ie=K-Y*oe,Ve=X-ie*oe,we=Ie*Se-Ve*J,We=Pe*Ve-qe*Ie,Zt=J*qe-Se*Pe;if(s){if(we<0||We<0||Zt<0)return null}else if((we<0||We<0||Zt<0)&&(we>0||We>0||Zt>0))return null;const Ye=we+We+Zt;if(Ye===0)return null;const ft=re*(we*F+We*$+Zt*oe);return(Ye>0?ft<0:ft>0)?null:this.at(ft/Ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gn extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new W(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=yf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const cp=new Ge,ar=new Zc,yl=new ss,hp=new L,bl=new L,Sl=new L,wl=new L,Nh=new L,Tl=new L,up=new L,Al=new L;class Et extends Yt{constructor(e=new nn,t=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Tl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Nh.fromBufferAttribute(u,e),o?Tl.addScaledVector(Nh,h):Tl.addScaledVector(Nh.sub(t),h))}t.add(Tl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yl.copy(i.boundingSphere),yl.applyMatrix4(r),ar.copy(e.ray).recast(e.near),!(yl.containsPoint(ar.origin)===!1&&(ar.intersectSphere(yl,hp)===null||ar.origin.distanceToSquared(hp)>(e.far-e.near)**2))&&(cp.copy(r).invert(),ar.copy(e.ray).applyMatrix4(cp),!(i.boundingBox!==null&&ar.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ar)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,T=y;M<T;M+=3){const A=a.getX(M),x=a.getX(M+1),S=a.getX(M+2);s=El(this,g,e,i,c,h,u,A,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){const v=a.getX(m),y=a.getX(m+1),M=a.getX(m+2);s=El(this,o,e,i,c,h,u,v,y,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,T=y;M<T;M+=3){const A=M,x=M+1,S=M+2;s=El(this,g,e,i,c,h,u,A,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){const v=m,y=m+1,M=m+2;s=El(this,o,e,i,c,h,u,v,y,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function a2(n,e,t,i,s,r,o,a){let l;if(e.side===Xn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Ks,a),l===null)return null;Al.copy(a),Al.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Al);return c<t.near||c>t.far?null:{distance:c,point:Al.clone(),object:n}}function El(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,bl),n.getVertexPosition(l,Sl),n.getVertexPosition(c,wl);const h=a2(n,e,t,i,bl,Sl,wl,up);if(h){const u=new L;Li.getBarycoord(up,bl,Sl,wl,u),s&&(h.uv=Li.getInterpolatedAttribute(s,a,l,c,u,new le)),r&&(h.uv1=Li.getInterpolatedAttribute(r,a,l,c,u,new le)),o&&(h.normal=Li.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new L,materialIndex:0};Li.getNormal(bl,Sl,wl,f.normal),h.face=f,h.barycoord=u}return h}const $o=new Bt,fp=new Bt,dp=new Bt,l2=new Bt,pp=new Ge,Rl=new L,Dh=new ss,mp=new Ge,kh=new Zc;class c2 extends Et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xd,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new is),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Rl),this.boundingBox.expandByPoint(Rl)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ss),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Rl),this.boundingSphere.expandByPoint(Rl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dh.copy(this.boundingSphere),Dh.applyMatrix4(s),e.ray.intersectsSphere(Dh)!==!1&&(mp.copy(s).invert(),kh.copy(e.ray).applyMatrix4(mp),!(this.boundingBox!==null&&kh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,kh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Bt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Xd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===a_?this.bindMatrixInverse.copy(this.bindMatrix).invert():Be("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,s=this.geometry;fp.fromBufferAttribute(s.attributes.skinIndex,e),dp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?($o.copy(t),t.set(0,0,0,0)):($o.set(t.x,t.y,t.z,1),t.set(0,0,0)),$o.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const o=dp.getComponent(r);if(o!==0){const a=fp.getComponent(r);pp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(l2.copy($o).applyMatrix4(pp),o)}}return t.isVector4&&(t.w=$o.w),t.applyMatrix4(this.bindMatrixInverse)}}class zm extends Yt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Uf extends vn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=_n,h=_n,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const gp=new Ge,h2=new Ge;class Of{constructor(e=[],t=[]){this.uuid=Fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Be("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new Ge;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:h2;gp.multiplyMatrices(a,t[r]),gp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Of(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new Uf(t,e,e,Di,vi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){const r=e.bones[i];let o=t[r];o===void 0&&(Be("Skeleton: No bone found with UUID:",r),o=new zm),this.bones.push(o),this.boneInverses.push(new Ge().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=i[s];e.boneInverses.push(a.toArray())}return e}}class _o extends jt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const $r=new Ge,_p=new Ge,Cl=[],vp=new is,u2=new Ge,Xo=new Et,qo=new ss;class vo extends Et{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _o(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,u2)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new is),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$r),vp.copy(e.boundingBox).applyMatrix4($r),this.boundingBox.union(vp)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$r),qo.copy(e.boundingSphere).applyMatrix4($r),this.boundingSphere.union(qo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Xo.geometry=this.geometry,Xo.material=this.material,Xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qo.copy(this.boundingSphere),qo.applyMatrix4(i),e.ray.intersectsSphere(qo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$r),_p.multiplyMatrices(i,$r),Xo.matrixWorld=_p,Xo.raycast(e,Cl);for(let o=0,a=Cl.length;o<a;o++){const l=Cl[o];l.instanceId=r,l.object=this,t.push(l)}Cl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _o(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Uf(new Float32Array(s*this.count),s,this.count,Tf,vi));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const lr=new ss,f2=new le(.5,.5),Ll=new L;class Ba{constructor(e=new Us,t=new Us,i=new Us,s=new Us,r=new Us,o=new Us){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ki,i=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],y=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-o,d-h,g-p,T-v).normalize(),s[1].setComponents(c+o,d+h,g+p,T+v).normalize(),s[2].setComponents(c+a,d+u,g+_,T+y).normalize(),s[3].setComponents(c-a,d-u,g-_,T-y).normalize(),i)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,d-f,g-m,T-M).normalize();else if(s[4].setComponents(c-l,d-f,g-m,T-M).normalize(),t===ki)s[5].setComponents(c+l,d+f,g+m,T+M).normalize();else if(t===Oa)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(e){lr.center.set(0,0,0);const t=f2.distanceTo(e.center);return lr.radius=.7071067811865476+t,lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Ll.x=s.normal.x>0?e.max.x:e.min.x,Ll.y=s.normal.y>0?e.max.y:e.min.y,Ll.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ll)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const xp=new Ge;class Ff{constructor(){this.coordinateSystem=ki,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];xp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ba),i[s].setFromProjectionMatrix(xp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ba),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new Ff().copy(this)}}class Gm extends Oi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new W(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Sc=new L,wc=new L,Mp=new Ge,Zo=new Zc,Pl=new ss,Uh=new L,yp=new L;class Bf extends Yt{constructor(e=new nn,t=new Gm){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Sc.fromBufferAttribute(t,s-1),wc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Sc.distanceTo(wc);e.setAttribute("lineDistance",new at(i,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pl.copy(i.boundingSphere),Pl.applyMatrix4(s),Pl.radius+=r,e.ray.intersectsSphere(Pl)===!1)return;Mp.copy(s).invert(),Zo.copy(e.ray).applyMatrix4(Mp);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=c){const g=h.getX(_),v=h.getX(_+1),y=Il(this,e,Zo,l,g,v,_);y&&t.push(y)}if(this.isLineLoop){const _=h.getX(p-1),m=h.getX(d),g=Il(this,e,Zo,l,_,m,p-1);g&&t.push(g)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=c){const g=Il(this,e,Zo,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){const _=Il(this,e,Zo,l,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Il(n,e,t,i,s,r,o){const a=n.geometry.attributes.position;if(Sc.fromBufferAttribute(a,s),wc.fromBufferAttribute(a,r),t.distanceSqToSegment(Sc,wc,Uh,yp)>i)return;Uh.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Uh);if(!(c<e.near||c>e.far))return{distance:c,point:yp.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const bp=new L,Sp=new L;class d2 extends Bf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)bp.fromBufferAttribute(t,s),Sp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+bp.distanceTo(Sp);e.setAttribute("lineDistance",new at(i,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class p2 extends Bf{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Hm extends Oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new W(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const wp=new Ge,$u=new Zc,Nl=new ss,Dl=new L;class m2 extends Yt{constructor(e=new nn,t=new Hm){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Nl.copy(i.boundingSphere),Nl.applyMatrix4(s),Nl.radius+=r,e.ray.intersectsSphere(Nl)===!1)return;wp.copy(s).invert(),$u.copy(e.ray).applyMatrix4(wp);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,_=d;p<_;p++){const m=c.getX(p);Dl.fromBufferAttribute(u,m),Tp(Dl,m,l,s,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,_=d;p<_;p++)Dl.fromBufferAttribute(u,p),Tp(Dl,p,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Tp(n,e,t,i,s,r,o){const a=$u.distanceSqToPoint(n);if(a<t){const l=new L;$u.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Vm extends vn{constructor(e=[],t=po,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class zf extends vn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class xo extends vn{constructor(e,t,i=es,s,r,o,a=_n,l=_n,c,h=Qs,u=1){if(h!==Qs&&h!==Gs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Wm extends xo{constructor(e,t=es,i=po,s,r,o=_n,a=_n,l,c=Qs){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class $m extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Qn extends nn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function p(_,m,g,v,y,M,T,A,x,S,P){const C=M/x,D=T/S,F=M/2,Z=T/2,N=A/2,$=x+1,K=S+1;let X=0,oe=0;const Y=new L;for(let ie=0;ie<K;ie++){const re=ie*D-Z;for(let Pe=0;Pe<$;Pe++){const qe=Pe*C-F;Y[_]=qe*v,Y[m]=re*y,Y[g]=N,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[m]=0,Y[g]=A>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(Pe/x),u.push(1-ie/S),X+=1}}for(let ie=0;ie<S;ie++)for(let re=0;re<x;re++){const Pe=f+re+$*ie,qe=f+re+$*(ie+1),J=f+(re+1)+$*(ie+1),Se=f+(re+1)+$*ie;l.push(Pe,qe,Se),l.push(qe,J,Se),oe+=6}a.addGroup(d,oe,P),d+=oe,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Gf extends nn{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=i*2+r,_=s+1,m=new L,g=new L;for(let v=0;v<=p;v++){let y=0,M=0,T=0,A=0;if(v<=i){const P=v/i,C=P*Math.PI/2;M=-h-e*Math.cos(C),T=e*Math.sin(C),A=-e*Math.cos(C),y=P*u}else if(v<=i+r){const P=(v-i)/r;M=-h+P*t,T=e,A=0,y=u+P*f}else{const P=(v-i-r)/i,C=P*Math.PI/2;M=h+e*Math.sin(C),T=e*Math.cos(C),A=e*Math.sin(C),y=u+f+P*u}const x=Math.max(0,Math.min(1,y/d));let S=0;v===0?S=.5/s:v===p&&(S=-.5/s);for(let P=0;P<=s;P++){const C=P/s,D=C*Math.PI*2,F=Math.sin(D),Z=Math.cos(D);g.x=-T*Z,g.y=M,g.z=T*F,a.push(g.x,g.y,g.z),m.set(-T*Z,A,T*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+S,x)}if(v>0){const P=(v-1)*_;for(let C=0;C<s;C++){const D=P+C,F=P+C+1,Z=v*_+C,N=v*_+C+1;o.push(D,F,Z),o.push(F,N,Z)}}}this.setIndex(o),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gf(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Yc extends nn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new L,h=new le;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=i+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Jn extends nn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const _=[],m=i/2;let g=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(d,2));function v(){const M=new L,T=new L;let A=0;const x=(t-e)/i;for(let S=0;S<=r;S++){const P=[],C=S/r,D=C*(t-e)+e;for(let F=0;F<=s;F++){const Z=F/s,N=Z*l+a,$=Math.sin(N),K=Math.cos(N);T.x=D*$,T.y=-C*i+m,T.z=D*K,u.push(T.x,T.y,T.z),M.set($,x,K).normalize(),f.push(M.x,M.y,M.z),d.push(Z,1-C),P.push(p++)}_.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){const C=_[P][S],D=_[P+1][S],F=_[P+1][S+1],Z=_[P][S+1];(e>0||P!==0)&&(h.push(C,D,Z),A+=3),(t>0||P!==r-1)&&(h.push(D,F,Z),A+=3)}c.addGroup(g,A,0),g+=A}function y(M){const T=p,A=new le,x=new L;let S=0;const P=M===!0?e:t,C=M===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*C,0),f.push(0,C,0),d.push(.5,.5),p++;const D=p;for(let F=0;F<=s;F++){const N=F/s*l+a,$=Math.cos(N),K=Math.sin(N);x.x=P*K,x.y=m*C,x.z=P*$,u.push(x.x,x.y,x.z),f.push(0,C,0),A.x=$*.5+.5,A.y=K*.5*C+.5,d.push(A.x,A.y),p++}for(let F=0;F<s;F++){const Z=T+F,N=D+F;M===!0?h.push(N,N+1,Z):h.push(N+1,N,Z),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Es extends Jn{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Es(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Kc extends nn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new L,M=new L,T=new L;for(let A=0;A<t.length;A+=3)d(t[A+0],y),d(t[A+1],M),d(t[A+2],T),l(y,M,T,v)}function l(v,y,M,T){const A=T+1,x=[];for(let S=0;S<=A;S++){x[S]=[];const P=v.clone().lerp(M,S/A),C=y.clone().lerp(M,S/A),D=A-S;for(let F=0;F<=D;F++)F===0&&S===A?x[S][F]=P:x[S][F]=P.clone().lerp(C,F/D)}for(let S=0;S<A;S++)for(let P=0;P<2*(A-S)-1;P++){const C=Math.floor(P/2);P%2===0?(f(x[S][C+1]),f(x[S+1][C]),f(x[S][C])):(f(x[S][C+1]),f(x[S+1][C+1]),f(x[S+1][C]))}}function c(v){const y=new L;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(v),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){const v=new L;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];const M=m(v)/2/Math.PI+.5,T=g(v)/Math.PI+.5;o.push(M,1-T)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){const y=o[v+0],M=o[v+2],T=o[v+4],A=Math.max(y,M,T),x=Math.min(y,M,T);A>.9&&x<.1&&(y<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,y){const M=v*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function p(){const v=new L,y=new L,M=new L,T=new L,A=new le,x=new le,S=new le;for(let P=0,C=0;P<r.length;P+=9,C+=6){v.set(r[P+0],r[P+1],r[P+2]),y.set(r[P+3],r[P+4],r[P+5]),M.set(r[P+6],r[P+7],r[P+8]),A.set(o[C+0],o[C+1]),x.set(o[C+2],o[C+3]),S.set(o[C+4],o[C+5]),T.copy(v).add(y).add(M).divideScalar(3);const D=m(T);_(A,C+0,v,D),_(x,C+2,y,D),_(S,C+4,M,D)}}function _(v,y,M,T){T<0&&v.x===1&&(o[y]=v.x-1),M.x===0&&M.z===0&&(o[y]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kc(e.vertices,e.indices,e.radius,e.detail)}}class rs{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new le:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new L,s=[],r=[],o=[],a=new L,l=new Ge;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(pt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(pt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Hf extends rs{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new le){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class g2 extends Hf{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Vf(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return n+e*r+t*o+i*a}}}const Ap=new L,Ep=new L,Oh=new Vf,Fh=new Vf,Bh=new Vf;class Xm extends rs{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){const i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ep.subVectors(s[0],s[1]).add(s[0]),c=Ep);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ap.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ap),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Oh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,_,m),Fh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,_,m),Bh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(Oh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Fh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Bh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Oh.calc(l),Fh.calc(l),Bh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Rp(n,e,t,i,s){const r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function _2(n,e){const t=1-n;return t*t*e}function v2(n,e){return 2*(1-n)*n*e}function x2(n,e){return n*n*e}function xa(n,e,t,i){return _2(n,e)+v2(n,t)+x2(n,i)}function M2(n,e){const t=1-n;return t*t*t*e}function y2(n,e){const t=1-n;return 3*t*t*n*e}function b2(n,e){return 3*(1-n)*n*n*e}function S2(n,e){return n*n*n*e}function Ma(n,e,t,i,s){return M2(n,e)+y2(n,t)+b2(n,i)+S2(n,s)}class qm extends rs{constructor(e=new le,t=new le,i=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new le){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ma(e,s.x,r.x,o.x,a.x),Ma(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class w2 extends rs{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ma(e,s.x,r.x,o.x,a.x),Ma(e,s.y,r.y,o.y,a.y),Ma(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Zm extends rs{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class T2 extends rs{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ym extends rs{constructor(e=new le,t=new le,i=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new le){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(xa(e,s.x,r.x,o.x),xa(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Km extends rs{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(xa(e,s.x,r.x,o.x),xa(e,s.y,r.y,o.y),xa(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qm extends rs{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){const i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Rp(a,l.x,c.x,h.x,u.x),Rp(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new le().fromArray(s))}return this}}var Tc=Object.freeze({__proto__:null,ArcCurve:g2,CatmullRomCurve3:Xm,CubicBezierCurve:qm,CubicBezierCurve3:w2,EllipseCurve:Hf,LineCurve:Zm,LineCurve3:T2,QuadraticBezierCurve:Ym,QuadraticBezierCurve3:Km,SplineCurve:Qm});class A2 extends rs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tc[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new Tc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Cp extends A2{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Zm(this.currentPoint.clone(),new le(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new Ym(this.currentPoint.clone(),new le(e,t),new le(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){const a=new qm(this.currentPoint.clone(),new le(e,t),new le(i,s),new le(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Qm(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){const c=new Hf(e,t,i,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Mo extends Cp{constructor(e){super(e),this.uuid=Fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new Cp().fromJSON(s))}return this}}function E2(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=Jm(n,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=I2(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let h=a,u=l;for(let f=t;f<s;f+=t){const d=n[f],p=n[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return za(r,o,t,a,l,c,0),o}function Jm(n,e,t,i,s){let r;if(s===V2(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Lp(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Lp(o/i|0,n[o],n[o+1],r);return r&&yo(r,r.next)&&(Ha(r),r=r.next),r}function Rr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(yo(t,t.next)||Jt(t.prev,t,t.next)===0)){if(Ha(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function za(n,e,t,i,s,r,o){if(!n)return;!o&&r&&O2(n,i,s,r);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?C2(n,i,s,r):R2(n)){e.push(l.i,n.i,c.i),Ha(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=L2(Rr(n),e),za(n,e,t,i,s,r,2)):o===2&&P2(n,e,t,i,s,r):za(Rr(n),e,t,i,s,r,1);break}}}function R2(n){const e=n.prev,t=n,i=n.next;if(Jt(e,t,i)>=0)return!1;const s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c);let p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&aa(s,a,r,l,o,c,p.x,p.y)&&Jt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function C2(n,e,t,i){const s=n.prev,r=n,o=n.next;if(Jt(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),_=Math.max(a,l,c),m=Math.max(h,u,f),g=Xu(d,p,e,t,i),v=Xu(_,m,e,t,i);let y=n.prevZ,M=n.nextZ;for(;y&&y.z>=g&&M&&M.z<=v;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&aa(a,h,l,u,c,f,y.x,y.y)&&Jt(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&aa(a,h,l,u,c,f,M.x,M.y)&&Jt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&aa(a,h,l,u,c,f,y.x,y.y)&&Jt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&aa(a,h,l,u,c,f,M.x,M.y)&&Jt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function L2(n,e){let t=n;do{const i=t.prev,s=t.next.next;!yo(i,s)&&eg(i,t,t.next,s)&&Ga(i,s)&&Ga(s,i)&&(e.push(i.i,t.i,s.i),Ha(t),Ha(t.next),t=n=s),t=t.next}while(t!==n);return Rr(t)}function P2(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&z2(o,a)){let l=tg(o,a);o=Rr(o,o.next),l=Rr(l,l.next),za(o,e,t,i,s,r,0),za(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function I2(n,e,t,i){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=Jm(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(B2(c))}s.sort(N2);for(let r=0;r<s.length;r++)t=D2(s[r],t);return t}function N2(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function D2(n,e){const t=k2(n,e);if(!t)return e;const i=tg(t,n);return Rr(i,i.next),Rr(t,t.next)}function k2(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,o;if(yo(n,t))return t;do{if(yo(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&jm(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){const u=Math.abs(s-t.y)/(i-t.x);Ga(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&U2(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function U2(n,e){return Jt(n.prev,n,e.prev)<0&&Jt(e.next,n,n.next)<0}function O2(n,e,t,i){let s=n;do s.z===0&&(s.z=Xu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,F2(s)}function F2(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Xu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function B2(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function jm(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function aa(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&jm(n,e,t,i,s,r,o,a)}function z2(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!G2(n,e)&&(Ga(n,e)&&Ga(e,n)&&H2(n,e)&&(Jt(n.prev,n,e.prev)||Jt(n,e.prev,e))||yo(n,e)&&Jt(n.prev,n,n.next)>0&&Jt(e.prev,e,e.next)>0)}function Jt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function yo(n,e){return n.x===e.x&&n.y===e.y}function eg(n,e,t,i){const s=Ul(Jt(n,e,t)),r=Ul(Jt(n,e,i)),o=Ul(Jt(t,i,n)),a=Ul(Jt(t,i,e));return!!(s!==r&&o!==a||s===0&&kl(n,t,e)||r===0&&kl(n,i,e)||o===0&&kl(t,n,i)||a===0&&kl(t,e,i))}function kl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ul(n){return n>0?1:n<0?-1:0}function G2(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&eg(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ga(n,e){return Jt(n.prev,n,n.next)<0?Jt(n,e,n.next)>=0&&Jt(n,n.prev,e)>=0:Jt(n,e,n.prev)<0||Jt(n,n.next,e)<0}function H2(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function tg(n,e){const t=qu(n.i,n.x,n.y),i=qu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Lp(n,e,t,i){const s=qu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ha(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function qu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function V2(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class W2{static triangulate(e,t,i=2){return E2(e,t,i)}}class vs{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return vs.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];Pp(e),Ip(i,e);let o=e.length;t.forEach(Pp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Ip(i,t[l]);const a=W2.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Pp(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ip(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class bo extends nn{constructor(e=new Mo([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new at(s,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:$2;let y,M=!1,T,A,x,S;if(g){y=g.getSpacedPoints(h),M=!0,f=!1;const se=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,se),A=new L,x=new L,S=new L}f||(m=0,d=0,p=0,_=0);const P=a.extractPoints(c);let C=P.shape;const D=P.holes;if(!vs.isClockWise(C)){C=C.reverse();for(let se=0,pe=D.length;se<pe;se++){const ue=D[se];vs.isClockWise(ue)&&(D[se]=ue.reverse())}}function Z(se){const ue=10000000000000001e-36;let Le=se[0];for(let be=1;be<=se.length;be++){const tt=be%se.length,Fe=se[tt],Mt=Fe.x-Le.x,wt=Fe.y-Le.y,Lt=Mt*Mt+wt*wt,U=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(Le.x),Math.abs(Le.y)),ln=ue*U*U;if(Lt<=ln){se.splice(tt,1),be--;continue}Le=Fe}}Z(C),D.forEach(Z);const N=D.length,$=C;for(let se=0;se<N;se++){const pe=D[se];C=C.concat(pe)}function K(se,pe,ue){return pe||Qe("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(pe,ue)}const X=C.length;function oe(se,pe,ue){let Le,be,tt;const Fe=se.x-pe.x,Mt=se.y-pe.y,wt=ue.x-se.x,Lt=ue.y-se.y,U=Fe*Fe+Mt*Mt,ln=Fe*Lt-Mt*wt;if(Math.abs(ln)>Number.EPSILON){const _t=Math.sqrt(U),Gt=Math.sqrt(wt*wt+Lt*Lt),ve=pe.x-Mt/_t,sn=pe.y+Fe/_t,$e=ue.x-Lt/Gt,Ke=ue.y+wt/Gt,E=(($e-ve)*Lt-(Ke-sn)*wt)/(Fe*Lt-Mt*wt);Le=ve+Fe*E-se.x,be=sn+Mt*E-se.y;const b=Le*Le+be*be;if(b<=2)return new le(Le,be);tt=Math.sqrt(b/2)}else{let _t=!1;Fe>Number.EPSILON?wt>Number.EPSILON&&(_t=!0):Fe<-Number.EPSILON?wt<-Number.EPSILON&&(_t=!0):Math.sign(Mt)===Math.sign(Lt)&&(_t=!0),_t?(Le=-Mt,be=Fe,tt=Math.sqrt(U)):(Le=Fe,be=Mt,tt=Math.sqrt(U/2))}return new le(Le/tt,be/tt)}const Y=[];for(let se=0,pe=$.length,ue=pe-1,Le=se+1;se<pe;se++,ue++,Le++)ue===pe&&(ue=0),Le===pe&&(Le=0),Y[se]=oe($[se],$[ue],$[Le]);const ie=[];let re,Pe=Y.concat();for(let se=0,pe=N;se<pe;se++){const ue=D[se];re=[];for(let Le=0,be=ue.length,tt=be-1,Fe=Le+1;Le<be;Le++,tt++,Fe++)tt===be&&(tt=0),Fe===be&&(Fe=0),re[Le]=oe(ue[Le],ue[tt],ue[Fe]);ie.push(re),Pe=Pe.concat(re)}let qe;if(m===0)qe=vs.triangulateShape($,D);else{const se=[],pe=[];for(let ue=0;ue<m;ue++){const Le=ue/m,be=d*Math.cos(Le*Math.PI/2),tt=p*Math.sin(Le*Math.PI/2)+_;for(let Fe=0,Mt=$.length;Fe<Mt;Fe++){const wt=K($[Fe],Y[Fe],tt);We(wt.x,wt.y,-be),Le===0&&se.push(wt)}for(let Fe=0,Mt=N;Fe<Mt;Fe++){const wt=D[Fe];re=ie[Fe];const Lt=[];for(let U=0,ln=wt.length;U<ln;U++){const _t=K(wt[U],re[U],tt);We(_t.x,_t.y,-be),Le===0&&Lt.push(_t)}Le===0&&pe.push(Lt)}}qe=vs.triangulateShape(se,pe)}const J=qe.length,Se=p+_;for(let se=0;se<X;se++){const pe=f?K(C[se],Pe[se],Se):C[se];M?(x.copy(T.normals[0]).multiplyScalar(pe.x),A.copy(T.binormals[0]).multiplyScalar(pe.y),S.copy(y[0]).add(x).add(A),We(S.x,S.y,S.z)):We(pe.x,pe.y,0)}for(let se=1;se<=h;se++)for(let pe=0;pe<X;pe++){const ue=f?K(C[pe],Pe[pe],Se):C[pe];M?(x.copy(T.normals[se]).multiplyScalar(ue.x),A.copy(T.binormals[se]).multiplyScalar(ue.y),S.copy(y[se]).add(x).add(A),We(S.x,S.y,S.z)):We(ue.x,ue.y,u/h*se)}for(let se=m-1;se>=0;se--){const pe=se/m,ue=d*Math.cos(pe*Math.PI/2),Le=p*Math.sin(pe*Math.PI/2)+_;for(let be=0,tt=$.length;be<tt;be++){const Fe=K($[be],Y[be],Le);We(Fe.x,Fe.y,u+ue)}for(let be=0,tt=D.length;be<tt;be++){const Fe=D[be];re=ie[be];for(let Mt=0,wt=Fe.length;Mt<wt;Mt++){const Lt=K(Fe[Mt],re[Mt],Le);M?We(Lt.x,Lt.y+y[h-1].y,y[h-1].x+ue):We(Lt.x,Lt.y,u+ue)}}}Ie(),Ve();function Ie(){const se=s.length/3;if(f){let pe=0,ue=X*pe;for(let Le=0;Le<J;Le++){const be=qe[Le];Zt(be[2]+ue,be[1]+ue,be[0]+ue)}pe=h+m*2,ue=X*pe;for(let Le=0;Le<J;Le++){const be=qe[Le];Zt(be[0]+ue,be[1]+ue,be[2]+ue)}}else{for(let pe=0;pe<J;pe++){const ue=qe[pe];Zt(ue[2],ue[1],ue[0])}for(let pe=0;pe<J;pe++){const ue=qe[pe];Zt(ue[0]+X*h,ue[1]+X*h,ue[2]+X*h)}}i.addGroup(se,s.length/3-se,0)}function Ve(){const se=s.length/3;let pe=0;we($,pe),pe+=$.length;for(let ue=0,Le=D.length;ue<Le;ue++){const be=D[ue];we(be,pe),pe+=be.length}i.addGroup(se,s.length/3-se,1)}function we(se,pe){let ue=se.length;for(;--ue>=0;){const Le=ue;let be=ue-1;be<0&&(be=se.length-1);for(let tt=0,Fe=h+m*2;tt<Fe;tt++){const Mt=X*tt,wt=X*(tt+1),Lt=pe+Le+Mt,U=pe+be+Mt,ln=pe+be+wt,_t=pe+Le+wt;Ye(Lt,U,ln,_t)}}}function We(se,pe,ue){l.push(se),l.push(pe),l.push(ue)}function Zt(se,pe,ue){ft(se),ft(pe),ft(ue);const Le=s.length/3,be=v.generateTopUV(i,s,Le-3,Le-2,Le-1);xt(be[0]),xt(be[1]),xt(be[2])}function Ye(se,pe,ue,Le){ft(se),ft(pe),ft(Le),ft(pe),ft(ue),ft(Le);const be=s.length/3,tt=v.generateSideWallUV(i,s,be-6,be-3,be-2,be-1);xt(tt[0]),xt(tt[1]),xt(tt[3]),xt(tt[1]),xt(tt[2]),xt(tt[3])}function ft(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function xt(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return X2(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];i.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Tc[s.type]().fromJSON(s)),new bo(i,e.options)}}const $2={generateTopUV:function(n,e,t,i,s){const r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new le(r,o),new le(a,l),new le(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],_=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new le(o,1-l),new le(c,1-u),new le(f,1-p),new le(_,1-g)]:[new le(a,1-l),new le(h,1-u),new le(d,1-p),new le(m,1-g)]}};function X2(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Wf extends Kc{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Wf(e.radius,e.detail)}}class tr extends Kc{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new tr(e.radius,e.detail)}}class In extends nn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],_=[],m=[];for(let g=0;g<h;g++){const v=g*f-o;for(let y=0;y<c;y++){const M=y*u-r;p.push(M,-v,0),_.push(0,0,1),m.push(y/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){const y=v+c*g,M=v+c*(g+1),T=v+1+c*(g+1),A=v+1+c*g;d.push(y,M,A),d.push(M,T,A)}this.setIndex(d),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(_,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new In(e.width,e.height,e.widthSegments,e.heightSegments)}}class $f extends nn{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=e;const f=(t-e)/s,d=new L,p=new le;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const g=r+m/i*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let _=0;_<s;_++){const m=_*(i+1);for(let g=0;g<i;g++){const v=g+m,y=v,M=v+i+1,T=v+i+2,A=v+1;a.push(y,M,A),a.push(M,T,A)}}this.setIndex(a),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $f(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Xf extends nn{constructor(e=new Mo([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new at(s,3)),this.setAttribute("normal",new at(r,3)),this.setAttribute("uv",new at(o,2));function c(h){const u=s.length/3,f=h.extractPoints(t);let d=f.shape;const p=f.holes;vs.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){const v=p[m];vs.isClockWise(v)===!0&&(p[m]=v.reverse())}const _=vs.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){const v=p[m];d=d.concat(v)}for(let m=0,g=d.length;m<g;m++){const v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,g=_.length;m<g;m++){const v=_[m],y=v[0]+u,M=v[1]+u,T=v[2]+u;i.push(y,M,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return q2(t,e)}static fromJSON(e,t){const i=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];i.push(o)}return new Xf(i,e.curveSegments)}}function q2(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}class nl extends nn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new L,f=new L,d=[],p=[],_=[],m=[];for(let g=0;g<=i;g++){const v=[],y=g/i,M=o+y*a,T=e*Math.cos(M),A=Math.sqrt(e*e-T*T);let x=0;g===0&&o===0?x=.5/t:g===i&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){const P=S/t,C=s+P*r;u.x=-A*Math.cos(C),u.y=T,u.z=A*Math.sin(C),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(P+x,1-y),v.push(c++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){const y=h[g][v+1],M=h[g][v],T=h[g+1][v],A=h[g+1][v+1];(g!==0||o>0)&&d.push(y,M,A),(g!==i-1||l<Math.PI)&&d.push(M,T,A)}this.setIndex(d),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(_,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Js extends nn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],h=[],u=[],f=new L,d=new L,p=new L;for(let _=0;_<=i;_++){const m=o+_/i*a;for(let g=0;g<=s;g++){const v=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){const g=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,y=(s+1)*(_-1)+m,M=(s+1)*_+m;l.push(g,v,M),l.push(v,y,M)}this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Js(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class qf extends nn{constructor(e=new Km(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,l=new L,c=new le;let h=new L;const u=[],f=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(d,2));function _(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),v(),g()}function m(y){h=e.getPointAt(y/t,h);const M=o.normals[y],T=o.binormals[y];for(let A=0;A<=s;A++){const x=A/s*Math.PI*2,S=Math.sin(x),P=-Math.cos(x);l.x=P*M.x+S*T.x,l.y=P*M.y+S*T.y,l.z=P*M.z+S*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let y=1;y<=t;y++)for(let M=1;M<=s;M++){const T=(s+1)*(y-1)+(M-1),A=(s+1)*y+(M-1),x=(s+1)*y+M,S=(s+1)*(y-1)+M;p.push(T,A,S),p.push(A,x,S)}}function v(){for(let y=0;y<=t;y++)for(let M=0;M<=s;M++)c.x=y/t,c.y=M/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new qf(new Tc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function So(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Np(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Np(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Vn(n){const e={};for(let t=0;t<n.length;t++){const i=So(n[t]);for(const s in i)e[s]=i[s]}return e}function Np(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Z2(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ng(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}const Y2={clone:So,merge:Vn};var K2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Q2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pi extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=K2,this.fragmentShader=Q2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=So(e.uniforms),this.uniformsGroups=Z2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new W().setHex(s.value);break;case"v2":this.uniforms[i].value=new le().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Bt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ge().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class J2 extends pi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Zf extends Oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new W(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mc,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Bi extends Zf{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new W(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new W(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new W(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return io('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){io('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Ac extends Oi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new W(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mc,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=yf,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class j2 extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=d_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ev extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Os(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function la(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function tv(n){function e(s,r){return n[s]-n[r]}const t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Dp(n,e,t){const i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){const a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function nv(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}class Co{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){const a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class iv extends Co{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jr,endingEnd:jr}}intervalChanged_(e,t,i){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case eo:r=e,a=2*t-i;break;case xc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case eo:o=e,l=2*i-t;break;case xc:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}const c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),_=p*p,m=_*p,g=-f*m+2*f*_-f*p,v=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,y=(-1-d)*m+(1.5+d)*_+.5*p,M=d*m-d*_;for(let T=0;T!==a;++T)r[T]=g*o[h+T]+v*o[c+T]+y*o[l+T]+M*o[u+T];return r}}class ig extends Co{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}}class sv extends Co{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class rv extends Co{interpolate_(e,t,i,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){const p=(i-t)/(s-t),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}const f=a*2,d=e-1;for(let p=0;p!==a;++p){const _=o[c+p],m=o[l+p],g=d*f+p*2,v=u[g],y=u[g+1],M=e*f+p*2,T=h[M],A=h[M+1],x=av(i,t,v,T,s);r[p]=sg(x,_,y,A,m)}return r}}function sg(n,e,t,i,s){const r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function ov(n,e,t,i,s){const r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function av(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){const a=sg(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;const l=ov(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class zi{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Os(t,this.TimeBufferType),this.values=Os(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Os(e.times,Array),values:Os(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),la(e.settings)&&(i.settings={inTangents:Os(e.settings.inTangents,Array),outTangents:Os(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new sv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ig(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new iv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new rv(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Da:t=this.InterpolantFactoryMethodDiscrete;break;case ka:t=this.InterpolantFactoryMethodLinear;break;case fh:t=this.InterpolantFactoryMethodSmooth;break;case qd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Be("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return ka;case this.InterpolantFactoryMethodSmooth:return fh;case this.InterpolantFactoryMethodBezier:return qd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;la(this.settings)&&(kp(this.settings.inTangents,e),kp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;la(this.settings)&&(Up(this.settings.inTangents,e),Up(this.settings.outTangents,e))}return this}trim(e,t){const i=this.times,s=i.length;let r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,s=this.values,r=i.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=i[a];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Qe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&b_(s))for(let a=0,l=s.length;a!==l;++a){const c=s[a];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===fh,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{const u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){const _=t[u+p];if(_!==t[f+p]||_!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,la(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function kp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Up(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}zi.prototype.ValueTypeName="";zi.prototype.TimeBufferType=Float32Array;zi.prototype.ValueBufferType=Float32Array;zi.prototype.DefaultInterpolation=ka;class Lo extends zi{constructor(e,t,i){super(e,t,i)}}Lo.prototype.ValueTypeName="bool";Lo.prototype.ValueBufferType=Array;Lo.prototype.DefaultInterpolation=Da;Lo.prototype.InterpolantFactoryMethodLinear=void 0;Lo.prototype.InterpolantFactoryMethodSmooth=void 0;class rg extends zi{constructor(e,t,i,s){super(e,t,i,s)}}rg.prototype.ValueTypeName="color";class Va extends zi{constructor(e,t,i,s){super(e,t,i,s)}}Va.prototype.ValueTypeName="number";class lv extends Co{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t);let c=e*a;for(let h=c+a;c!==h;c+=4)pn.slerpFlat(r,0,o,c-a,o,c,l);return r}}class Wa extends zi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new lv(this.times,this.values,this.getValueSize(),e)}}Wa.prototype.ValueTypeName="quaternion";Wa.prototype.InterpolantFactoryMethodSmooth=void 0;class Po extends zi{constructor(e,t,i){super(e,t,i)}}Po.prototype.ValueTypeName="string";Po.prototype.ValueBufferType=Array;Po.prototype.DefaultInterpolation=Da;Po.prototype.InterpolantFactoryMethodLinear=void 0;Po.prototype.InterpolantFactoryMethodSmooth=void 0;class Ec extends zi{constructor(e,t,i,s){super(e,t,i,s)}}Ec.prototype.ValueTypeName="vector";class $a{constructor(e="",t=-1,i=[],s=Cf){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Fi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(hv(i[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(zi.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=tv(l);l=Dp(l,1,h),c=Dp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Va(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let f=s[u];f||(s[u]=f=[]),f.push(c)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}resetDuration(){const e=this.tracks;let t=0;for(let i=0,s=e.length;i!==s;++i){const r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function cv(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Va;case"vector":case"vector2":case"vector3":case"vector4":return Ec;case"color":return rg;case"quaternion":return Wa;case"bool":case"boolean":return Lo;case"string":return Po}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function hv(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=cv(n.type);if(n.times===void 0){const i=[],s=[];nv(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),la(n.settings)&&(t.settings={inTangents:Os(n.settings.inTangents,Float32Array),outTangents:Os(n.settings.outTangents,Float32Array)}),t}const xs={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Op(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Op(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Op(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class uv{constructor(e,t,i){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const fv=new uv;class Io{constructor(e){this.manager=e!==void 0?e:fv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Io.DEFAULT_MATERIAL_NAME="__DEFAULT";const fs={};class dv extends Error{constructor(e,t){super(e),this.response=t}}class og extends Io{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=xs.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(fs[e]!==void 0){fs[e].push({onLoad:t,onProgress:i,onError:s});return}fs[e]=[],fs[e].push({onLoad:t,onProgress:i,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Be("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=fs[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let _=0;const m=new ReadableStream({start(g){v();function v(){u.read().then(({done:y,value:M})=>{if(y)g.close();else{_+=M.byteLength;const T=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let A=0,x=h.length;A<x;A++){const S=h[A];S.onProgress&&S.onProgress(T)}g.enqueue(M),v()}},y=>{g.error(y)})}}});return new Response(m)}else throw new dv(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{xs.add(`file:${e}`,c);const h=fs[e];delete fs[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=fs[e];if(h===void 0)throw this.manager.itemError(e),c;delete fs[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Xr=new WeakMap;class pv extends Io{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=xs.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Xr.get(o);u===void 0&&(u=[],Xr.set(o,u)),u.push({onLoad:t,onError:s})}return o}const a=Fa("img");function l(){h(),t&&t(this);const u=Xr.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}Xr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),xs.remove(`image:${e}`);const f=Xr.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(u)}Xr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),xs.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class No extends Io{constructor(e){super(e)}load(e,t,i,s){const r=new vn,o=new pv(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}class Qc extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class mv extends Qc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const zh=new Ge,Fp=new L,Bp=new L;class Yf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ba,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Fp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fp),Bp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){zh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(zh,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Oa||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(zh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ol=new L,Fl=new pn,Hi=new L;class ag extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ol,Fl,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ol,Fl,Hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ol,Fl,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ol,Fl,Hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ds=new L,zp=new le,Gp=new le;class ci extends ag{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=go*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(_a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return go*2*Math.atan(Math.tan(_a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z)}getViewSize(e,t){return this.getViewBounds(e,zp,Gp),t.subVectors(Gp,zp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(_a*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class gv extends Yf{constructor(){super(new ci(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=go*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class _v extends Qc{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new gv}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class vv extends Yf{constructor(){super(new ci(90,1,.5,500)),this.isPointLightShadow=!0}}class xv extends Qc{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new vv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class il extends ag{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Mv extends Yf{constructor(){super(new il(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class lg extends Qc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new Mv}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class ya{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Gh=new WeakMap;class yv extends Io{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Be("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Be("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=xs.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Gh.has(o)===!0?(s&&s(Gh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}const a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return xs.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Gh.set(l,c),xs.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});xs.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const qr=-90,Zr=1;class Zu extends Yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ci(qr,Zr,e,t);s.layers=this.layers,this.add(s);const r=new ci(qr,Zr,e,t);r.layers=this.layers,this.add(r);const o=new ci(qr,Zr,e,t);o.layers=this.layers,this.add(o);const a=new ci(qr,Zr,e,t);a.layers=this.layers,this.add(a);const l=new ci(qr,Zr,e,t);l.layers=this.layers,this.add(l);const c=new ci(qr,Zr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class bv extends ci{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Sv{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const i=this.buffer,s=this.valueSize,r=e*s+s;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)i[r+a]=i[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(i,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(i,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){a.setValue(i,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,o=s;r!==o;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[i+o]}_slerp(e,t,i,s){pn.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){const o=this._workIndex*r;pn.multiplyQuaternionsFlat(e,o,e,t,e,i),pn.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,i,s,r){const o=1-s;for(let a=0;a!==r;++a){const l=t+a;e[l]=e[l]*o+e[i+a]*s}}_lerpAdditive(e,t,i,s,r){for(let o=0;o!==r;++o){const a=t+o;e[a]=e[a]+e[i+o]*s}}}const Kf="\\[\\]\\.:\\/",wv=new RegExp("["+Kf+"]","g"),Qf="[^"+Kf+"]",Tv="[^"+Kf.replace("\\.","")+"]",Av=/((?:WC+[\/:])*)/.source.replace("WC",Qf),Ev=/(WCOD+)?/.source.replace("WCOD",Tv),Rv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qf),Cv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qf),Lv=new RegExp("^"+Av+Ev+Rv+Cv+"$"),Pv=["material","materials","bones","map"];class Iv{constructor(e,t,i){const s=i||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class Nt{constructor(e,t,i){this.path=t,this.parsedPath=i||Nt.parseTrackName(t),this.node=Nt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new Nt.Composite(e,t,i):new Nt(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wv,"")}static parseTrackName(e){const t=Lv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=i.nodeName.substring(s+1);Pv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=Nt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[s];if(o===void 0){const c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Nt.Composite=Iv;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Nv{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;const r=t.tracks,o=r.length,a=new Array(o),l={endingStart:jr,endingEnd:jr};for(let c=0;c!==o;++c){const h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=c_,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){const s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){const s=this._mixer,r=s.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/o,c[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case u_:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Cf:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const i=this._weightInterpolant;if(i!==null){const s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const i=this._timeScaleInterpolant;if(i!==null){const s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,i=this.loop;let s=this.time+e,r=this._loopCount;const o=i===h_;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(i===l_){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){const a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){const s=this._interpolantSettings;i?(s.endingStart=eo,s.endingEnd=eo):(e?s.endingStart=this.zeroSlopeAtStart?eo:jr:s.endingStart=xc,t?s.endingEnd=this.zeroSlopeAtEnd?eo:jr:s.endingEnd=xc)}_scheduleFading(e,t,i){const s=this._mixer,r=s.time;let o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=i,this}}const Dv=new Float32Array(1);class kv extends er{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){const i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){const f=s[u],d=f.name;let p=h[d];if(p!==void 0)++p.referenceCount,o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}const _=t&&t._propertyBindings[u].binding.parsedPath;p=new Sv(Nt.create(i,d,_),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}const t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){const r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){const r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){const s=this._actions,r=this._actionsByClip;let o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[i]=e}_removeInactiveAction(e){const t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){const r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){const t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){const s=this._bindingsByRootAndName,r=this._bindings;let o=s[t];o===void 0&&(o={},s[t]=o),o[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){const t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){const t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let i=e[t];return i===void 0&&(i=new ig(new Float32Array(2),new Float32Array(2),1,Dv),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){const t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){const s=t||this._root,r=s.uuid;let o=typeof e=="string"?$a.findByName(s,e):e;const a=o!==null?o.uuid:e,l=this._actionsByClip[a];let c=null;if(i===void 0&&(o!==null?i=o.blendMode:i=Cf),l!==void 0){const u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===i)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const h=new Nv(this,o,t,i);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){const i=t||this._root,s=i.uuid,r=typeof e=="string"?$a.findByName(i,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;const t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){const o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[i]}}uncacheRoot(e){const t=e.uuid,i=this._actionsByClip;for(const o in i){const a=i[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}}function Hp(n,e,t,i){const s=Uv(i);switch(t){case Am:return n*e;case Tf:return n*e/s.components*s.byteLength;case Af:return n*e/s.components*s.byteLength;case Er:return n*e*2/s.components*s.byteLength;case Ef:return n*e*2/s.components*s.byteLength;case Em:return n*e*3/s.components*s.byteLength;case Di:return n*e*4/s.components*s.byteLength;case Rf:return n*e*4/s.components*s.byteLength;case jl:case ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case tc:case nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mu:case _u:return Math.max(n,16)*Math.max(e,8)/4;case pu:case gu:return Math.max(n,8)*Math.max(e,8)/2;case vu:case xu:case yu:case bu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Mu:case _c:case Su:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Au:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Eu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ru:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Cu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Lu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Pu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Iu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Nu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Du:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ku:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Uu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ou:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Fu:case Bu:case zu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Gu:case Hu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case vc:case Vu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Uv(n){switch(n){case hi:case bm:return{byteLength:1,components:1};case Na:case Sm:case ts:return{byteLength:2,components:1};case Sf:case wf:return{byteLength:2,components:4};case es:case bf:case vi:return{byteLength:4,components:1};case wm:case Tm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mf}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mf);function cg(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Ov(n){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],_=u[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const _=u[d];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Fv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bv=`#ifdef USE_ALPHAHASH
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
#endif`,zv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wv=`#ifdef USE_AOMAP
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
#endif`,$v=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xv=`#ifdef USE_BATCHING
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
#endif`,qv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qv=`#ifdef USE_IRIDESCENCE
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
#endif`,Jv=`#ifdef USE_BUMPMAP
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
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ax=`#define PI 3.141592653589793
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
} // validated`,lx=`vec3 transformedNormal = objectNormal;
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
#endif`,cx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ux=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dx="gl_FragColor = linearToOutputTexel( gl_FragColor );",px=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mx=`#ifdef USE_ENVMAP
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
#endif`,gx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_x=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xx=`#ifdef USE_ENVMAP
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
#endif`,Mx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wx=`#ifdef USE_GRADIENTMAP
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
}`,Tx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ax=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Lx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ix=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dx=`PhysicalMaterial material;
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
#endif`,kx=`uniform sampler2D dfgLUT;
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
}`,Ux=`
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
#endif`,Ox=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$x=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qx=`#if defined( USE_POINTS_UV )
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
#endif`,Zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jx=`#ifdef USE_MORPHTARGETS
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
#endif`,eM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,iM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,oM=`#ifdef USE_NORMALMAP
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
#endif`,aM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_M=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,MM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bM=`float getShadowMask() {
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
}`,SM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wM=`#ifdef USE_SKINNING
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
#endif`,TM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,AM=`#ifdef USE_SKINNING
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
#endif`,EM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,RM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,CM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,LM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,PM=`#ifdef USE_TRANSMISSION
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
#endif`,IM=`#ifdef USE_TRANSMISSION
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
#endif`,NM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,UM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const OM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,FM=`uniform sampler2D t2D;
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
}`,BM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zM=`uniform float backgroundBlurriness;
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
}`,GM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,HM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VM=`#include <common>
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
}`,WM=`#if DEPTH_PACKING == 3200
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
}`,$M=`#define DISTANCE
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
}`,XM=`#define DISTANCE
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
}`,qM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ZM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YM=`uniform float scale;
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
}`,KM=`uniform vec3 diffuse;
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
}`,QM=`#include <common>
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
}`,JM=`uniform vec3 diffuse;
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
}`,jM=`#define LAMBERT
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
}`,ey=`#define LAMBERT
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
}`,ty=`#define MATCAP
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
}`,ny=`#define MATCAP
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
}`,iy=`#define NORMAL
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
}`,sy=`#define NORMAL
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
}`,ry=`#define PHONG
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
}`,oy=`#define PHONG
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
}`,ay=`#define STANDARD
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
}`,ly=`#define STANDARD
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
}`,cy=`#define TOON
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
}`,hy=`#define TOON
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
}`,uy=`uniform float size;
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
}`,fy=`uniform vec3 diffuse;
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
}`,dy=`#include <common>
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
}`,py=`uniform vec3 color;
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
}`,my=`uniform float rotation;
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
}`,gy=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Fv,alphahash_pars_fragment:Bv,alphamap_fragment:zv,alphamap_pars_fragment:Gv,alphatest_fragment:Hv,alphatest_pars_fragment:Vv,aomap_fragment:Wv,aomap_pars_fragment:$v,batching_pars_vertex:Xv,batching_vertex:qv,begin_vertex:Zv,beginnormal_vertex:Yv,bsdfs:Kv,iridescence_fragment:Qv,bumpmap_pars_fragment:Jv,clipping_planes_fragment:jv,clipping_planes_pars_fragment:ex,clipping_planes_pars_vertex:tx,clipping_planes_vertex:nx,color_fragment:ix,color_pars_fragment:sx,color_pars_vertex:rx,color_vertex:ox,common:ax,defaultnormal_vertex:lx,displacementmap_pars_vertex:cx,displacementmap_vertex:hx,emissivemap_fragment:ux,emissivemap_pars_fragment:fx,colorspace_fragment:dx,colorspace_pars_fragment:px,envmap_fragment:mx,envmap_common_pars_fragment:gx,envmap_pars_fragment:_x,envmap_pars_vertex:vx,envmap_physical_pars_fragment:Cx,envmap_vertex:xx,fog_vertex:Mx,fog_pars_vertex:yx,fog_fragment:bx,fog_pars_fragment:Sx,gradientmap_pars_fragment:wx,lightmap_pars_fragment:Tx,lights_lambert_fragment:Ax,lights_lambert_pars_fragment:Ex,lights_pars_begin:Rx,lights_toon_fragment:Lx,lights_toon_pars_fragment:Px,lights_phong_fragment:Ix,lights_phong_pars_fragment:Nx,lights_physical_fragment:Dx,lights_physical_pars_fragment:kx,lights_fragment_begin:Ux,lights_fragment_maps:Ox,lights_fragment_end:Fx,lightprobes_pars_fragment:Bx,logdepthbuf_fragment:zx,logdepthbuf_pars_fragment:Gx,logdepthbuf_pars_vertex:Hx,logdepthbuf_vertex:Vx,map_fragment:Wx,map_pars_fragment:$x,map_particle_fragment:Xx,map_particle_pars_fragment:qx,metalnessmap_fragment:Zx,metalnessmap_pars_fragment:Yx,morphinstance_vertex:Kx,morphcolor_vertex:Qx,morphnormal_vertex:Jx,morphtarget_pars_vertex:jx,morphtarget_vertex:eM,normal_fragment_begin:tM,normal_fragment_maps:nM,normal_pars_fragment:iM,normal_pars_vertex:sM,normal_vertex:rM,normalmap_pars_fragment:oM,clearcoat_normal_fragment_begin:aM,clearcoat_normal_fragment_maps:lM,clearcoat_pars_fragment:cM,iridescence_pars_fragment:hM,opaque_fragment:uM,packing:fM,premultiplied_alpha_fragment:dM,project_vertex:pM,dithering_fragment:mM,dithering_pars_fragment:gM,roughnessmap_fragment:_M,roughnessmap_pars_fragment:vM,shadowmap_pars_fragment:xM,shadowmap_pars_vertex:MM,shadowmap_vertex:yM,shadowmask_pars_fragment:bM,skinbase_vertex:SM,skinning_pars_vertex:wM,skinning_vertex:TM,skinnormal_vertex:AM,specularmap_fragment:EM,specularmap_pars_fragment:RM,tonemapping_fragment:CM,tonemapping_pars_fragment:LM,transmission_fragment:PM,transmission_pars_fragment:IM,uv_pars_fragment:NM,uv_pars_vertex:DM,uv_vertex:kM,worldpos_vertex:UM,background_vert:OM,background_frag:FM,backgroundCube_vert:BM,backgroundCube_frag:zM,cube_vert:GM,cube_frag:HM,depth_vert:VM,depth_frag:WM,distance_vert:$M,distance_frag:XM,equirect_vert:qM,equirect_frag:ZM,linedashed_vert:YM,linedashed_frag:KM,meshbasic_vert:QM,meshbasic_frag:JM,meshlambert_vert:jM,meshlambert_frag:ey,meshmatcap_vert:ty,meshmatcap_frag:ny,meshnormal_vert:iy,meshnormal_frag:sy,meshphong_vert:ry,meshphong_frag:oy,meshphysical_vert:ay,meshphysical_frag:ly,meshtoon_vert:cy,meshtoon_frag:hy,points_vert:uy,points_frag:fy,shadow_vert:dy,shadow_frag:py,sprite_vert:my,sprite_frag:gy},Ee={common:{diffuse:{value:new W(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new W(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new W(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Zi={basic:{uniforms:Vn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Vn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Vn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Vn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Vn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new W(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Vn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Vn([Ee.points,Ee.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Vn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Vn([Ee.common,Ee.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Vn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Vn([Ee.sprite,Ee.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:Vn([Ee.common,Ee.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:Vn([Ee.lights,Ee.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Zi.physical={uniforms:Vn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const Bl={r:0,b:0,g:0},_y=new Ge,hg=new Je;hg.set(-1,0,0,0,1,0,0,0,1);function vy(n,e,t,i,s,r){const o=new W(0);let a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){const M=v.backgroundBlurriness>0;y=e.get(y,M)}return y}function p(v){let y=!1;const M=d(v);M===null?m(o,a):M&&M.isColor&&(m(M,1),y=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,y){const M=d(y);M&&M.isCubeTexture?(c===void 0&&(c=new Et(new Qn(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:So(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_y.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hg),c.material.toneMapped=yt.getTransfer(M.colorSpace)!==kt,(h!==M||u!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Et(new In(2,2),new pi({name:"BackgroundMaterial",uniforms:So(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Ks,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=yt.getTransfer(M.colorSpace)!==kt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,y){v.getRGB(Bl,ng(n)),t.buffers.color.setClear(Bl.r,Bl.g,Bl.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),a=y,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:p,addToRenderList:_,dispose:g}}function xy(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(D,F,Z,N,$){let K=!1;const X=u(D,N,Z,F);r!==X&&(r=X,c(r.object)),K=d(D,N,Z,$),K&&p(D,N,Z,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,M(D,F,Z,N),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function u(D,F,Z,N){const $=N.wireframe===!0;let K=i[F.id];K===void 0&&(K={},i[F.id]=K);const X=D.isInstancedMesh===!0?D.id:0;let oe=K[X];oe===void 0&&(oe={},K[X]=oe);let Y=oe[Z.id];Y===void 0&&(Y={},oe[Z.id]=Y);let ie=Y[$];return ie===void 0&&(ie=f(l()),Y[$]=ie),ie}function f(D){const F=[],Z=[],N=[];for(let $=0;$<t;$++)F[$]=0,Z[$]=0,N[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:Z,attributeDivisors:N,object:D,attributes:{},index:null}}function d(D,F,Z,N){const $=r.attributes,K=F.attributes;let X=0;const oe=Z.getAttributes();for(const Y in oe)if(oe[Y].location>=0){const re=$[Y];let Pe=K[Y];if(Pe===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(Pe=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(Pe=D.instanceColor)),re===void 0||re.attribute!==Pe||Pe&&re.data!==Pe.data)return!0;X++}return r.attributesNum!==X||r.index!==N}function p(D,F,Z,N){const $={},K=F.attributes;let X=0;const oe=Z.getAttributes();for(const Y in oe)if(oe[Y].location>=0){let re=K[Y];re===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(re=D.instanceColor));const Pe={};Pe.attribute=re,re&&re.data&&(Pe.data=re.data),$[Y]=Pe,X++}r.attributes=$,r.attributesNum=X,r.index=N}function _(){const D=r.newAttributes;for(let F=0,Z=D.length;F<Z;F++)D[F]=0}function m(D){g(D,0)}function g(D,F){const Z=r.newAttributes,N=r.enabledAttributes,$=r.attributeDivisors;Z[D]=1,N[D]===0&&(n.enableVertexAttribArray(D),N[D]=1),$[D]!==F&&(n.vertexAttribDivisor(D,F),$[D]=F)}function v(){const D=r.newAttributes,F=r.enabledAttributes;for(let Z=0,N=F.length;Z<N;Z++)F[Z]!==D[Z]&&(n.disableVertexAttribArray(Z),F[Z]=0)}function y(D,F,Z,N,$,K,X){X===!0?n.vertexAttribIPointer(D,F,Z,$,K):n.vertexAttribPointer(D,F,Z,N,$,K)}function M(D,F,Z,N){_();const $=N.attributes,K=Z.getAttributes(),X=F.defaultAttributeValues;for(const oe in K){const Y=K[oe];if(Y.location>=0){let ie=$[oe];if(ie===void 0&&(oe==="instanceMatrix"&&D.instanceMatrix&&(ie=D.instanceMatrix),oe==="instanceColor"&&D.instanceColor&&(ie=D.instanceColor)),ie!==void 0){const re=ie.normalized,Pe=ie.itemSize,qe=e.get(ie);if(qe===void 0)continue;const J=qe.buffer,Se=qe.type,Ie=qe.bytesPerElement,Ve=Se===n.INT||Se===n.UNSIGNED_INT||ie.gpuType===bf;if(ie.isInterleavedBufferAttribute){const we=ie.data,We=we.isInterleavedBuffer===!0?we.stride:we.itemSize,Zt=ie.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let Ye=0;Ye<Y.locationSize;Ye++)g(Y.location+Ye,we.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let Ye=0;Ye<Y.locationSize;Ye++)m(Y.location+Ye);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Ye=0;Ye<Y.locationSize;Ye++)y(Y.location+Ye,Pe/Y.locationSize,Se,re,We*Ie,(Zt+Pe/Y.locationSize*Ye)*Ie,Ve)}else{if(ie.isInstancedBufferAttribute){for(let we=0;we<Y.locationSize;we++)g(Y.location+we,ie.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let we=0;we<Y.locationSize;we++)m(Y.location+we);n.bindBuffer(n.ARRAY_BUFFER,J);for(let we=0;we<Y.locationSize;we++)y(Y.location+we,Pe/Y.locationSize,Se,re,Pe*Ie,Pe/Y.locationSize*we*Ie,Ve)}}else if(X!==void 0){const re=X[oe];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(Y.location,re);break;case 3:n.vertexAttrib3fv(Y.location,re);break;case 4:n.vertexAttrib4fv(Y.location,re);break;default:n.vertexAttrib1fv(Y.location,re)}}}}v()}function T(){P();for(const D in i){const F=i[D];for(const Z in F){const N=F[Z];for(const $ in N){const K=N[$];for(const X in K)h(K[X].object),delete K[X];delete N[$]}}delete i[D]}}function A(D){if(i[D.id]===void 0)return;const F=i[D.id];for(const Z in F){const N=F[Z];for(const $ in N){const K=N[$];for(const X in K)h(K[X].object),delete K[X];delete N[$]}}delete i[D.id]}function x(D){for(const F in i){const Z=i[F];for(const N in Z){const $=Z[N];if($[D.id]===void 0)continue;const K=$[D.id];for(const X in K)h(K[X].object),delete K[X];delete $[D.id]}}}function S(D){for(const F in i){const Z=i[F],N=D.isInstancedMesh===!0?D.id:0,$=Z[N];if($!==void 0){for(const K in $){const X=$[K];for(const oe in X)h(X[oe].object),delete X[oe];delete $[K]}delete Z[N],Object.keys(Z).length===0&&delete i[F]}}}function P(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function My(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function yy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Di&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const S=x===ts&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==hi&&x!==vi&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Be("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:M,maxSamples:T,samples:A}}function by(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new Us,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{const v=r?0:i,y=v*4;let M=g.clippingState||null;l.value=M,M=h(p,f,y,d);for(let T=0;T!==y;++T)M[T]=t[T];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,p){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,p!==!0||m===null){const g=d+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,M=d;y!==_;++y,M+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}class Jf extends Ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Vm(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qn(5,5,5),r=new pi({name:"CubemapFromEquirect",uniforms:So(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xn,blending:Sr});r.uniforms.tEquirect.value=t;const o=new Et(s,r),a=t.minFilter;return t.minFilter===Ji&&(t.minFilter=Pn),new Zu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}const Vp=256,Sy=3,wy=20,ug=256,fg=16,Ty=3,Ay=new L,Ey=new W;class Rc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zu(1,10,null),this._boxMesh=new Et(new Qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:a=Ay}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Ey));const m=new Zu(i,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$p(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vp,Dm(e))}_fromTexture(e,t){e.mapping===po||e.mapping===Ia?this._setSize(e.image.length===0?Vp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Wp(e,!1,!1),i=Math.log2(e)-Sy;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Wp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===po||e.mapping===Ia?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$p()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ry(),this._integrationMaterial=Cy());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/fg);for(let o=0;o<=i;o++){const a=Rc.lodToRoughness(o,i);if(o>i-Ty)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(ug*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ly());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function Wp(n,e,t){return new Jf(n,{minFilter:Ji,generateMipmaps:e,type:ts,colorSpace:di,depthBuffer:t})}function sl(n,e,t){return new pi({name:n,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:Xn,blending:Sr,depthTest:!1,depthWrite:!1})}function Ry(){return sl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ug}u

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
	`)}function Cy(){return sl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fg}},`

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
	`)}function Ly(){return sl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wy}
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
	`)}function $p(){return sl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xp(){return sl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Py(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===hh||d===uh)if(e.has(f)){const p=e.get(f).texture;return a(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const _=new Jf(p.height);return _.fromEquirectangularTexture(n,f),e.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,p=d===hh||d===uh,_=d===po||d===Ia;if(p||_){let m=t.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Rc(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const v=f.image;return p&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new Rc(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===hh?f.mapping=po:d===uh&&(f.mapping=Ia),f}function l(f){let d=0;const p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function c(f){const d=f.target;d.removeEventListener("dispose",c);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Iy(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&io("WebGLRenderer: "+i+" extension not supported."),s}}}function Ny(n,e,t,i){const s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);const _=r.get(p);_&&(e.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(p){const _=p.attributes;for(const m in _)e.update(_[m],n.ARRAY_BUFFER)}function u(p){const _=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const v=_!==null?_.array.length:m.array.length/3-1,y=m.count>=65535?Bm:Fm,M=new y(Math.ceil(v/3)*6,1),T=M.array;if(_!==null){const x=_.array;g=_.version;for(let S=0,P=0;S<v;S+=3){const C=x[S+0],D=x[S+1],F=x[S+2];T[P++]=C,T[P++]=D,T[P++]=D,T[P++]=F,T[P++]=F,T[P++]=C}}else{g=m.version;for(let x=0,S=0;x<v;x+=3){const P=x+0,C=x+1,D=x+2;T[S++]=P,T[S++]=C,T[S++]=C,T[S++]=D,T[S++]=D,T[S++]=P}}M.version=g;const A=r.get(p);A&&e.remove(A),r.set(p,M)}function f(p){const _=r.get(p);if(_){const m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(const p in s){const _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Dy(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),t.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),t.update(f,i,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let _=0;for(let m=0;m<d;m++)_+=f[m];t.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ky(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Uy(n,e,t){const i=new WeakMap,s=new Bt;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let P=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let y=0;d===!0&&(y=1),p===!0&&(y=2),_===!0&&(y=3);let M=a.attributes.position.count*y,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const A=new Float32Array(M*T*4*u),x=new km(A,M,T,u);x.type=vi,x.needsUpdate=!0;const S=y*4;for(let C=0;C<u;C++){const D=m[C],F=g[C],Z=v[C],N=M*T*4*C;for(let $=0;$<D.count;$++){const K=$*S;d===!0&&(s.fromBufferAttribute(D,$),A[N+K+0]=s.x,A[N+K+1]=s.y,A[N+K+2]=s.z,A[N+K+3]=0),p===!0&&(s.fromBufferAttribute(F,$),A[N+K+4]=s.x,A[N+K+5]=s.y,A[N+K+6]=s.z,A[N+K+7]=0),_===!0&&(s.fromBufferAttribute(Z,$),A[N+K+8]=s.x,A[N+K+9]=s.y,A[N+K+10]=s.z,A[N+K+11]=Z.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new le(M,T)},i.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];const p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Oy(n,e,t,i,s){let r=new WeakMap;function o(c){const h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}const Fy={[dm]:"LINEAR_TONE_MAPPING",[pm]:"REINHARD_TONE_MAPPING",[mm]:"CINEON_TONE_MAPPING",[gm]:"ACES_FILMIC_TONE_MAPPING",[vm]:"AGX_TONE_MAPPING",[xm]:"NEUTRAL_TONE_MAPPING",[_m]:"CUSTOM_TONE_MAPPING"};function By(n,e,t,i,s,r){const o=new Ui(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new nn;h.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new at([0,2,0,0,2,0],2));const u=new J2({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Et(h,u),d=new il(-1,1,1,-1,0,1);let p=null,_=null,m=!1,g,v=null,y=[],M=!1;this.setSize=function(T,A){o.setSize(T,A),a!==null&&a.setSize(T,A),l!==null&&l.setSize(T,A);for(let x=0;x<y.length;x++){const S=y[x];S.setSize&&S.setSize(T,A)}},this.setEffects=function(T){y=T,M=y.length>0&&y[0].isRenderPass===!0;const A=o.width,x=o.height;y.length>0&&a===null&&(a=new Ui(A,x,{type:ts,depthBuffer:!1,stencilBuffer:!1}),l=new Ui(A,x,{type:ts,depthBuffer:!1,stencilBuffer:!1}));const S=s===!0&&y.some(P=>P.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new xo(A,x),r===!0&&(c.format=Gs,c.type=mo)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let P=0;P<y.length;P++){const C=y[P];C.setSize&&C.setSize(A,x),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,A){if(m||T.toneMapping===Ss&&y.length===0)return!1;if(v=A,A!==null){const x=A.width,S=A.height;(o.width!==x||o.height!==S)&&this.setSize(x,S)}return M===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=Ss,!0},this.hasRenderPass=function(){return M},this.end=function(T,A){T.toneMapping=g,m=!0;let x=o,S=a;for(let P=0;P<y.length;P++){const C=y[P];C.enabled!==!1&&(C.render(T,S,x,A),C.needsSwap!==!1&&(x=S,S=S===a?l:a))}if(p!==T.outputColorSpace||_!==T.toneMapping){p=T.outputColorSpace,_=T.toneMapping,u.defines={},yt.getTransfer(p)===kt&&(u.defines.SRGB_TRANSFER="");const P=Fy[_];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(v),T.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const dg=new vn,pg=new xo(1,1),mg=new Wm(1),gg=new km,_g=new X_,vg=new Vm,qp=[],Zp=[],Yp=new Float32Array(16),Kp=new Float32Array(9),Qp=new Float32Array(4);function Do(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=qp[s];if(r===void 0&&(r=new Float32Array(s),qp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function xn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Jc(n,e){let t=Zp[e];t===void 0&&(t=new Int32Array(e),Zp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function zy(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Gy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2fv(this.addr,e),Mn(t,e)}}function Hy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;n.uniform3fv(this.addr,e),Mn(t,e)}}function Vy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4fv(this.addr,e),Mn(t,e)}}function Wy(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(xn(t,i))return;Qp.set(i),n.uniformMatrix2fv(this.addr,!1,Qp),Mn(t,i)}}function $y(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(xn(t,i))return;Kp.set(i),n.uniformMatrix3fv(this.addr,!1,Kp),Mn(t,i)}}function Xy(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(xn(t,i))return;Yp.set(i),n.uniformMatrix4fv(this.addr,!1,Yp),Mn(t,i)}}function qy(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Zy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2iv(this.addr,e),Mn(t,e)}}function Yy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;n.uniform3iv(this.addr,e),Mn(t,e)}}function Ky(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4iv(this.addr,e),Mn(t,e)}}function Qy(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Jy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2uiv(this.addr,e),Mn(t,e)}}function jy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;n.uniform3uiv(this.addr,e),Mn(t,e)}}function eb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4uiv(this.addr,e),Mn(t,e)}}function jc(n){return n.version===0&&(n.compareFunction=Pm,n.needsUpdate=!0),n}function tb(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=jc(pg):r=dg,t.setTexture2D(e||r,s)}function nb(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||_g,s)}function ib(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=jc(mg):r=vg,t.setTextureCube(e||r,s)}function sb(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||gg,s)}function rb(n){switch(n){case 5126:return zy;case 35664:return Gy;case 35665:return Hy;case 35666:return Vy;case 35674:return Wy;case 35675:return $y;case 35676:return Xy;case 5124:case 35670:return qy;case 35667:case 35671:return Zy;case 35668:case 35672:return Yy;case 35669:case 35673:return Ky;case 5125:return Qy;case 36294:return Jy;case 36295:return jy;case 36296:return eb;case 35678:case 36198:case 36298:case 36306:case 35682:return tb;case 35679:case 36299:case 36307:return nb;case 35680:case 36300:case 36308:case 36293:return ib;case 36289:case 36303:case 36311:case 36292:return sb}}function ob(n,e){n.uniform1fv(this.addr,e)}function ab(n,e){const t=Do(e,this.size,2);n.uniform2fv(this.addr,t)}function lb(n,e){const t=Do(e,this.size,3);n.uniform3fv(this.addr,t)}function cb(n,e){const t=Do(e,this.size,4);n.uniform4fv(this.addr,t)}function hb(n,e){const t=Do(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ub(n,e){const t=Do(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function fb(n,e){const t=Do(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function db(n,e){n.uniform1iv(this.addr,e)}function pb(n,e){n.uniform2iv(this.addr,e)}function mb(n,e){n.uniform3iv(this.addr,e)}function gb(n,e){n.uniform4iv(this.addr,e)}function _b(n,e){n.uniform1uiv(this.addr,e)}function vb(n,e){n.uniform2uiv(this.addr,e)}function xb(n,e){n.uniform3uiv(this.addr,e)}function Mb(n,e){n.uniform4uiv(this.addr,e)}function yb(n,e,t){const i=this.cache,s=e.length,r=Jc(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=jc(pg):o=dg;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function bb(n,e,t){const i=this.cache,s=e.length,r=Jc(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||_g,r[o])}function Sb(n,e,t){const i=this.cache,s=e.length,r=Jc(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=jc(mg):o=vg;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function wb(n,e,t){const i=this.cache,s=e.length,r=Jc(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||gg,r[o])}function Tb(n){switch(n){case 5126:return ob;case 35664:return ab;case 35665:return lb;case 35666:return cb;case 35674:return hb;case 35675:return ub;case 35676:return fb;case 5124:case 35670:return db;case 35667:case 35671:return pb;case 35668:case 35672:return mb;case 35669:case 35673:return gb;case 5125:return _b;case 36294:return vb;case 36295:return xb;case 36296:return Mb;case 35678:case 36198:case 36298:case 36306:case 35682:return yb;case 35679:case 36299:case 36307:return bb;case 35680:case 36300:case 36308:case 36293:return Sb;case 36289:case 36303:case 36311:case 36292:return wb}}class Ab{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=rb(t.type)}}class Eb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tb(t.type)}}class Rb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const Hh=/(\w+)(\])?(\[|\.)?/g;function Jp(n,e){n.seq.push(e),n.map[e.id]=e}function Cb(n,e,t){const i=n.name,s=i.length;for(Hh.lastIndex=0;;){const r=Hh.exec(i),o=Hh.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Jp(t,c===void 0?new Ab(a,n,e):new Eb(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Rb(a),Jp(t,u)),t=u}}}class ic{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Cb(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function jp(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Lb=37297;let Pb=0;function Ib(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const e0=new Je;function Nb(n){yt._getMatrix(e0,yt.workingColorSpace,n);const e=`mat3( ${e0.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(n)){case yc:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function t0(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Ib(n.getShaderSource(e),a)}else return r}function Db(n,e){const t=Nb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const kb={[dm]:"Linear",[pm]:"Reinhard",[mm]:"Cineon",[gm]:"ACESFilmic",[vm]:"AgX",[xm]:"Neutral",[_m]:"Custom"};function Ub(n,e){const t=kb[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const zl=new L;function Ob(){yt.getLuminanceCoefficients(zl);const n=zl.x.toFixed(4),e=zl.y.toFixed(4),t=zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function Bb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function zb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ca(n){return n!==""}function n0(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function i0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Gb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yu(n){return n.replace(Gb,Hb)}function Hb(n,e){const t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yu(t)}const Vb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function s0(n){return n.replace(Vb,Wb)}function Wb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function r0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const $b={[Ql]:"SHADOWMAP_TYPE_PCF",[ra]:"SHADOWMAP_TYPE_VSM"};function Xb(n){return $b[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const qb={[Ia]:"ENVMAP_MODE_REFRACTION"};function Zb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":qb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Yb={[yf]:"ENVMAP_BLENDING_MULTIPLY",[r_]:"ENVMAP_BLENDING_MIX",[o_]:"ENVMAP_BLENDING_ADD"};function Kb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Yb[n.combine]||"ENVMAP_BLENDING_NONE"}function Qb(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Xb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Zb(t),u=Kb(t),f=Fb(t),d=Bb(r),p=s.createProgram();let _,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ca).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ca).join(`
`),m.length>0&&(m+=`
`)):(_=[r0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),m=[r0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ss?"#define TONE_MAPPING":"",t.toneMapping!==Ss?ct.tonemapping_pars_fragment:"",t.toneMapping!==Ss?Ub("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Db("linearToOutputTexel",t.outputColorSpace),Ob(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ca).join(`
`)),o=Yu(o),o=n0(o,t),o=i0(o,t),a=Yu(a),a=n0(a,t),a=i0(a,t),o=s0(o),a=s0(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Zd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=g+_+o,y=g+m+a,M=jp(s,s.VERTEX_SHADER,v),T=jp(s,s.FRAGMENT_SHADER,y);s.attachShader(p,M),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function A(C){if(n.debug.checkShaderErrors){const D=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(M)||"",Z=s.getShaderInfoLog(T)||"",N=D.trim(),$=F.trim(),K=Z.trim();let X=!0,oe=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,T);else{const Y=t0(s,M,"vertex"),ie=t0(s,T,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+Y+`
`+ie)}else N!==""?Be("WebGLProgram: Program Info Log:",N):($===""||K==="")&&(oe=!1);oe&&(C.diagnostics={runnable:X,programLog:N,vertexShader:{log:$,prefix:_},fragmentShader:{log:K,prefix:m}})}s.deleteShader(M),s.deleteShader(T),x=new ic(s,p),S=zb(s,p)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,Lb)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Pb++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}let Jb=0;class jb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new eS(e),t.set(e,i)),i}}class eS{constructor(e){this.id=Jb++,this.code=e,this.usedTimes=0}}function tS(n){return n===Er||n===_c||n===vc}function nS(n,e,t,i,s,r){const o=new Um,a=new jb,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,P,C,D,F){const Z=C.fog,N=D.geometry,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=e.get(x.envMap||$,K),oe=f[x.type];let Y=i.precision;x.precision!==null&&(Y=i.getMaxPrecision(x.precision),Y!==x.precision&&Be("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));const ie=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,re=ie!==void 0?ie.length:0;let Pe=0;N.morphAttributes.position!==void 0&&(Pe=1),N.morphAttributes.normal!==void 0&&(Pe=2),N.morphAttributes.color!==void 0&&(Pe=3);let qe,J,Se,Ie;if(oe){const Te=Zi[oe];qe=Te.vertexShader,J=Te.fragmentShader}else{qe=x.vertexShader,J=x.fragmentShader;const Te=a.getVertexShaderStage(x),Dt=a.getFragmentShaderStage(x);a.update(x,Te,Dt),Se=Te.id,Ie=Dt.id}const Ve=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),We=D.isInstancedMesh===!0,Zt=D.isBatchedMesh===!0,Ye=!!x.map,ft=!!x.matcap,xt=!!X,se=xt&&X.isPMREMTexture===!0,pe=!!x.aoMap,ue=!!x.lightMap,Le=!!x.bumpMap&&x.wireframe===!1,be=!!x.normalMap,tt=!!x.displacementMap,Fe=!!x.emissiveMap,Mt=!!x.metalnessMap,wt=!!x.roughnessMap,Lt=x.anisotropy>0,U=x.clearcoat>0,ln=x.diffuseRoughness>0,_t=x.dispersion>0,Gt=x.retroreflectivity>0,ve=x.iridescence>0,sn=x.sheen>0,$e=x.transmission>0,Ke=Lt&&!!x.anisotropyMap,E=U&&!!x.clearcoatMap,b=U&&!!x.clearcoatNormalMap,H=U&&!!x.clearcoatRoughnessMap,ae=ln&&!!x.diffuseRoughnessMap,ne=ve&&!!x.iridescenceMap,fe=ve&&!!x.iridescenceThicknessMap,xe=sn&&!!x.sheenColorMap,j=sn&&!!x.sheenRoughnessMap,ee=!!x.specularMap,me=!!x.specularColorMap,I=!!x.specularIntensityMap,te=$e&&!!x.transmissionMap,Q=$e&&!!x.thicknessMap,ge=!!x.gradientMap,he=!!x.alphaMap,de=x.alphaTest>0,ze=!!x.alphaHash,lt=!!x.extensions;let ce=Ss;x.toneMapped&&(Ve===null||Ve.isXRRenderTarget===!0)&&(ce=n.toneMapping);const He=se?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,st={shaderID:oe,shaderType:x.type,shaderName:x.name,vertexShader:qe,fragmentShader:J,defines:x.defines,customVertexShaderID:Se,customFragmentShaderID:Ie,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:Zt,batchingColor:Zt&&D._colorsTexture!==null,instancing:We,instancingColor:We&&D.instanceColor!==null,instancingMorph:We&&D.morphTexture!==null,outputColorSpace:Ve===null?n.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ye,matcap:ft,envMap:xt,envMapMode:xt&&X.mapping,envMapPMREM:se,envMapMaxLod:se?He.length-1:null,envMapSize:se?He[0].width:null,aoMap:pe,lightMap:ue,bumpMap:Le,normalMap:be,displacementMap:tt,emissiveMap:Fe,normalMapObjectSpace:be&&x.normalMapType===p_,normalMapTangentSpace:be&&x.normalMapType===Mc,packedNormalMap:be&&x.normalMapType===Mc&&tS(x.normalMap.format),metalnessMap:Mt,roughnessMap:wt,anisotropy:Lt,anisotropyMap:Ke,clearcoat:U,clearcoatMap:E,clearcoatNormalMap:b,clearcoatRoughnessMap:H,diffuseRoughness:ln,diffuseRoughnessMap:ae,dispersion:_t,retroreflection:Gt,iridescence:ve,iridescenceMap:ne,iridescenceThicknessMap:fe,sheen:sn,sheenColorMap:xe,sheenRoughnessMap:j,specularMap:ee,specularColorMap:me,specularIntensityMap:I,transmission:$e,transmissionMap:te,thicknessMap:Q,gradientMap:ge,opaque:x.transparent===!1&&x.blending===ga&&x.alphaToCoverage===!1,alphaMap:he,alphaTest:de,alphaHash:ze,combine:x.combine,mapUv:Ye&&d(x.map.channel),aoMapUv:pe&&d(x.aoMap.channel),lightMapUv:ue&&d(x.lightMap.channel),bumpMapUv:Le&&d(x.bumpMap.channel),normalMapUv:be&&d(x.normalMap.channel),displacementMapUv:tt&&d(x.displacementMap.channel),emissiveMapUv:Fe&&d(x.emissiveMap.channel),metalnessMapUv:Mt&&d(x.metalnessMap.channel),roughnessMapUv:wt&&d(x.roughnessMap.channel),anisotropyMapUv:Ke&&d(x.anisotropyMap.channel),clearcoatMapUv:E&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(x.sheenRoughnessMap.channel),specularMapUv:ee&&d(x.specularMap.channel),specularColorMapUv:me&&d(x.specularColorMap.channel),specularIntensityMapUv:I&&d(x.specularIntensityMap.channel),transmissionMapUv:te&&d(x.transmissionMap.channel),thicknessMapUv:Q&&d(x.thicknessMap.channel),alphaMapUv:he&&d(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(be||Lt),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(Ye||he),fog:!!Z,useFog:x.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&be===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:we,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:Pe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:Ye&&x.map.isVideoTexture===!0&&yt.getTransfer(x.map.colorSpace)===kt,decodeVideoTextureEmissive:Fe&&x.emissiveMap.isVideoTexture===!0&&yt.getTransfer(x.emissiveMap.colorSpace)===kt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ci,flipSided:x.side===Xn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:lt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&x.extensions.multiDraw===!0||Zt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function _(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){const S=f[x.type];let P;if(S){const C=Zi[S];P=Y2.clone(C.uniforms)}else P=x.uniforms;return P}function y(x,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new Qb(n,S,x,s),c.push(P),h.set(S,P)),P}function M(x){if(--x.usedTimes===0){const S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function A(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:y,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:A}}function iS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function sS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function o0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function a0(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,_,m,g){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},n[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=o(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=m,v.group=g),e++,v}function l(f,d,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);const y=a(f,d,p,_,m,g);p.transmission>0?i.push(y):p.transparent===!0?s.push(y):t.push(y)}function c(f,d,p,_,m,g){const v=a(f,d,p,_,m,g);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,d){t.length>1&&t.sort(f||sS),i.length>1&&i.sort(d||o0),s.length>1&&s.sort(d||o0)}function u(){for(let f=e,d=n.length;f<d;f++){const p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function rS(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new a0,n.set(i,[o])):s>=r.length?(o=new a0,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function oS(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new W};break;case"SpotLight":t={position:new L,direction:new L,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new W,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new W,groundColor:new W};break;case"RectAreaLight":t={color:new W,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function aS(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let lS=0;function cS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function hS(n){const e=new oS,t=aS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);const s=new L,r=new Ge,o=new Ge;function a(c){let h=0,u=0,f=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let d=0,p=0,_=0,m=0,g=0,v=0,y=0,M=0,T=0,A=0,x=0,S=0,P=0,C=0;c.sort(cS);for(let F=0,Z=c.length;F<Z;F++){const N=c[F],$=N.color,K=N.intensity,X=N.distance;let oe=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Er?oe=N.shadow.map.texture:oe=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=$.r*K,u+=$.g*K,f+=$.b*K;else if(N.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(N.sh.coefficients[Y],K);C++}else if(N.isSunLight){const Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const ie=N.shadow,re=t.get(N);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),i.sunShadow[p]=re,i.sunShadowMap[p]=oe;const Pe=ie.getViewportCount();for(let qe=0;qe<Pe;qe++)i.sunShadowMatrix[_+qe]=ie.getMatrix(qe),i.sunShadowCascade[_+qe]=ie._cascadeData[qe];_+=Pe,p++}i.sun[d]=Y,d++}else if(N.isDirectionalLight){const Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const ie=N.shadow,re=t.get(N);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize=ie.mapSize,i.directionalShadow[m]=re,i.directionalShadowMap[m]=oe,i.directionalShadowMatrix[m]=N.shadow.matrix,T++}i.directional[m]=Y,m++}else if(N.isSpotLight){const Y=e.get(N);Y.position.setFromMatrixPosition(N.matrixWorld),Y.color.copy($).multiplyScalar(K),Y.distance=X,Y.coneCos=Math.cos(N.angle),Y.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Y.decay=N.decay,i.spot[v]=Y;const ie=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,ie.updateMatrices(N),N.castShadow&&P++),i.spotLightMatrix[v]=ie.matrix,N.castShadow){const re=t.get(N);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize=ie.mapSize,i.spotShadow[v]=re,i.spotShadowMap[v]=oe,x++}v++}else if(N.isRectAreaLight){const Y=e.get(N);Y.color.copy($).multiplyScalar(K),Y.halfWidth.set(N.width*.5,0,0),Y.halfHeight.set(0,N.height*.5,0),i.rectArea[y]=Y,y++}else if(N.isPointLight){const Y=e.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),Y.distance=N.distance,Y.decay=N.decay,N.castShadow){const ie=N.shadow,re=t.get(N);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize=ie.mapSize,re.shadowCameraNear=ie.camera.near,re.shadowCameraFar=ie.camera.far,i.pointShadow[g]=re,i.pointShadowMap[g]=oe,i.pointShadowMatrix[g]=N.shadow.matrix,A++}i.point[g]=Y,g++}else if(N.isHemisphereLight){const Y=e.get(N);Y.skyColor.copy(N.color).multiplyScalar(K),Y.groundColor.copy(N.groundColor).multiplyScalar(K),i.hemi[M]=Y,M++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const D=i.hash;(D.sunLength!==d||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==y||D.hemiLength!==M||D.numSunShadows!==p||D.numDirectionalShadows!==T||D.numPointShadows!==A||D.numSpotShadows!==x||D.numSpotMaps!==S||D.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=m,i.spot.length=v,i.rectArea.length=y,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=C,D.sunLength=d,D.directionalLength=m,D.pointLength=g,D.spotLength=v,D.rectAreaLength=y,D.hemiLength=M,D.numSunShadows=p,D.numDirectionalShadows=T,D.numPointShadows=A,D.numSpotShadows=x,D.numSpotMaps=S,D.numLightProbes=C,i.version=lS++)}function l(c,h){let u=0,f=0,d=0,p=0,_=0,m=0;const g=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){const M=c[v];if(M.isSunLight){const T=i.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),u++}else if(M.isDirectionalLight){const T=i.directional[f];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(M.isSpotLight){const T=i.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(M.isRectAreaLight){const T=i.rectArea[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){const T=i.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){const T=i.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function l0(n){const e=new hS(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function uS(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new l0(n),e.set(s,[a])):r>=o.length?(a=new l0(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const fS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dS=`uniform sampler2D shadow_pass;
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
}`,pS=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],mS=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],c0=new Ge,Yo=new L,Vh=new L;function gS(n,e,t){let i=new Ba;const s=new le,r=new le,o=new Bt,a=new j2,l=new ev,c={},h=t.maxTextureSize,u={[Ks]:Xn,[Xn]:Ks,[Ci]:Ci},f=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:fS,fragmentShader:dS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new nn;p.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Et(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ql;let g=this.type;this.render=function(A,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===z1&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ql);const P=n.getRenderTarget(),C=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Sr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const Z=g!==this.type;Z&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach($=>$.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,$=A.length;N<$;N++){const K=A[N],X=K.shadow;if(X===void 0){Be("WebGLShadowMap:",K,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const oe=X.getFrameExtents();s.multiply(oe),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,X.mapSize.y=r.y));const Y=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Y,X.map===null||Z===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===ra){if(K.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Ui(s.x,s.y,{format:Er,type:ts,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),X.map.texture.name=K.name+".shadowMap",X.map.depthTexture=new xo(s.x,s.y,vi),X.map.depthTexture.name=K.name+".shadowMapDepth",X.map.depthTexture.format=Qs,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=_n,X.map.depthTexture.magFilter=_n}else K.isPointLight?(X.map=new Jf(s.x),X.map.depthTexture=new Wm(s.x,es)):(X.map=new Ui(s.x,s.y),X.map.depthTexture=new xo(s.x,s.y,es)),X.map.depthTexture.name=K.name+".shadowMap",X.map.depthTexture.format=Qs,this.type===Ql?(X.map.depthTexture.compareFunction=Y?Lm:Cm,X.map.depthTexture.minFilter=Pn,X.map.depthTexture.magFilter=Pn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=_n,X.map.depthTexture.magFilter=_n);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);const ie=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();K.isPointLight!==!0&&X.updateMatrices(K,S);const re=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:S.layers;for(let Pe=0;Pe<ie;Pe++){const qe=X.getCamera(Pe);if(K.isPointLight){const J=X.camera,Se=X.matrix,Ie=K.distance||J.far;Ie!==J.far&&(J.far=Ie,J.updateProjectionMatrix()),Yo.setFromMatrixPosition(K.matrixWorld),J.position.copy(Yo),Vh.copy(J.position),Vh.add(pS[Pe]),J.up.copy(mS[Pe]),J.lookAt(Vh),J.updateMatrixWorld(),Se.makeTranslation(-Yo.x,-Yo.y,-Yo.z),c0.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),X._frustum.setFromProjectionMatrix(c0,J.coordinateSystem,J.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,Pe),n.clear();else{Pe===0&&(n.setRenderTarget(X.map),n.clear());const J=X.getViewport(Pe);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),F.viewport(o)}i=X.getFrustum(Pe),M(x,S,qe,K,re,this.type)}X.isPointLightShadow!==!0&&this.type===ra&&v(X,S),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(P,C,D)};function v(A,x){const S=e.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new Ui(s.x,s.y,{format:Er,type:ts}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(x,null,S,f,_,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(x,null,S,d,_,null)}function y(A,x,S,P){let C=null;const D=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)C=D;else if(C=S.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const F=C.uuid,Z=x.uuid;let N=c[F];N===void 0&&(N={},c[F]=N);let $=N[Z];$===void 0&&($=C.clone(),N[Z]=$,x.addEventListener("dispose",T)),C=$}if(C.visible=x.visible,C.wireframe=x.wireframe,P===ra?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:u[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const F=n.properties.get(C);F.light=S}return C}function M(A,x,S,P,C,D){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&D===ra)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);const N=e.update(A),$=A.material;if(Array.isArray($)){const K=N.groups;for(let X=0,oe=K.length;X<oe;X++){const Y=K[X],ie=$[Y.materialIndex];if(ie&&ie.visible){const re=y(A,ie,P,D);A.onBeforeShadow(n,A,x,S,N,re,Y),n.renderBufferDirect(S,null,N,re,A,Y),A.onAfterShadow(n,A,x,S,N,re,Y)}}}else if($.visible){const K=y(A,$,P,D);A.onBeforeShadow(n,A,x,S,N,K,null),n.renderBufferDirect(S,null,N,K,A,null),A.onAfterShadow(n,A,x,S,N,K,null)}}const Z=A.children;for(let N=0,$=Z.length;N<$;N++)M(Z[N],x,S,P,C,D)}function T(A){A.target.removeEventListener("dispose",T);for(const S in c){const P=c[S],C=A.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function _S(n,e){function t(){let I=!1;const te=new Bt;let Q=null;const ge=new Bt(0,0,0,0);return{setMask:function(he){Q!==he&&!I&&(n.colorMask(he,he,he,he),Q=he)},setLocked:function(he){I=he},setClear:function(he,de,ze,lt,ce){ce===!0&&(he*=lt,de*=lt,ze*=lt),te.set(he,de,ze,lt),ge.equals(te)===!1&&(n.clearColor(he,de,ze,lt),ge.copy(te))},reset:function(){I=!1,Q=null,ge.set(-1,0,0,0)}}}function i(){let I=!1,te=!1,Q=null,ge=null,he=null;return{setReversed:function(de){if(te!==de){const ze=e.get("EXT_clip_control");de?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),te=de;const lt=he;he=null,this.setClear(lt)}},getReversed:function(){return te},setTest:function(de){de?we(n.DEPTH_TEST):We(n.DEPTH_TEST)},setMask:function(de){Q!==de&&!I&&(n.depthMask(de),Q=de)},setFunc:function(de){if(te&&(de=T_[de]),ge!==de){switch(de){case au:n.depthFunc(n.NEVER);break;case lu:n.depthFunc(n.ALWAYS);break;case cu:n.depthFunc(n.LESS);break;case Pa:n.depthFunc(n.LEQUAL);break;case hu:n.depthFunc(n.EQUAL);break;case uu:n.depthFunc(n.GEQUAL);break;case fu:n.depthFunc(n.GREATER);break;case du:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=de}},setLocked:function(de){I=de},setClear:function(de){he!==de&&(he=de,te&&(de=1-de),n.clearDepth(de))},reset:function(){I=!1,Q=null,ge=null,he=null,te=!1}}}function s(){let I=!1,te=null,Q=null,ge=null,he=null,de=null,ze=null,lt=null,ce=null;return{setTest:function(He){I||(He?we(n.STENCIL_TEST):We(n.STENCIL_TEST))},setMask:function(He){te!==He&&!I&&(n.stencilMask(He),te=He)},setFunc:function(He,st,Te){(Q!==He||ge!==st||he!==Te)&&(n.stencilFunc(He,st,Te),Q=He,ge=st,he=Te)},setOp:function(He,st,Te){(de!==He||ze!==st||lt!==Te)&&(n.stencilOp(He,st,Te),de=He,ze=st,lt=Te)},setLocked:function(He){I=He},setClear:function(He){ce!==He&&(n.clearStencil(He),ce=He)},reset:function(){I=!1,te=null,Q=null,ge=null,he=null,de=null,ze=null,lt=null,ce=null}}}const r=new t,o=new i,a=new s;let l={};const c=new WeakMap;let h={},u={},f={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,y=null,M=null,T=null,A=null,x=null,S=new W(0,0,0),P=0,C=!1,D=null,F=null,Z=null,N=null,$=null;const K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,oe=0;const Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=oe>=1):Y.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=oe>=2);let ie=null,re={};const Pe=n.getParameter(n.SCISSOR_BOX),qe=n.getParameter(n.VIEWPORT),J=new Bt().fromArray(Pe),Se=new Bt().fromArray(qe);function Ie(I,te,Q,ge){const he=new Uint8Array(4),de=n.createTexture();n.bindTexture(I,de),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ze=0;ze<Q;ze++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,he):n.texImage2D(te+ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,he);return de}const Ve={};Ve[n.TEXTURE_2D]=Ie(n.TEXTURE_2D,n.TEXTURE_2D,1),Ve[n.TEXTURE_CUBE_MAP]=Ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ve[n.TEXTURE_2D_ARRAY]=Ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ve[n.TEXTURE_3D]=Ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),we(n.DEPTH_TEST),o.setFunc(Pa),Le(!1),be(Vd),we(n.CULL_FACE),pe(Sr);function we(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function We(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Zt(I,te){return f[I]!==te?(n.bindFramebuffer(I,te),f[I]=te,I===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=te),I===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=te),!0):!1}function Ye(I,te){let Q=p,ge=!1;if(I){Q=d.get(te),Q===void 0&&(Q=[],d.set(te,Q));const he=I.textures;if(Q.length!==he.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let de=0,ze=he.length;de<ze;de++)Q[de]=n.COLOR_ATTACHMENT0+de;Q.length=he.length,ge=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,ge=!0);ge&&n.drawBuffers(Q)}function ft(I){return _!==I?(n.useProgram(I),_=I,!0):!1}const xt={[Qr]:n.FUNC_ADD,[H1]:n.FUNC_SUBTRACT,[V1]:n.FUNC_REVERSE_SUBTRACT};xt[W1]=n.MIN,xt[$1]=n.MAX;const se={[X1]:n.ZERO,[q1]:n.ONE,[Z1]:n.SRC_COLOR,[um]:n.SRC_ALPHA,[e_]:n.SRC_ALPHA_SATURATE,[J1]:n.DST_COLOR,[K1]:n.DST_ALPHA,[Y1]:n.ONE_MINUS_SRC_COLOR,[fm]:n.ONE_MINUS_SRC_ALPHA,[j1]:n.ONE_MINUS_DST_COLOR,[Q1]:n.ONE_MINUS_DST_ALPHA,[t_]:n.CONSTANT_COLOR,[n_]:n.ONE_MINUS_CONSTANT_COLOR,[i_]:n.CONSTANT_ALPHA,[s_]:n.ONE_MINUS_CONSTANT_ALPHA};function pe(I,te,Q,ge,he,de,ze,lt,ce,He){if(I===Sr){m===!0&&(We(n.BLEND),m=!1);return}if(m===!1&&(we(n.BLEND),m=!0),I!==G1){if(I!==g||He!==C){if((v!==Qr||T!==Qr)&&(n.blendEquation(n.FUNC_ADD),v=Qr,T=Qr),He)switch(I){case ga:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gr:n.blendFunc(n.ONE,n.ONE);break;case Wd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $d:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",I);break}else switch(I){case ga:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Wd:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $d:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",I);break}y=null,M=null,A=null,x=null,S.set(0,0,0),P=0,g=I,C=He}return}he=he||te,de=de||Q,ze=ze||ge,(te!==v||he!==T)&&(n.blendEquationSeparate(xt[te],xt[he]),v=te,T=he),(Q!==y||ge!==M||de!==A||ze!==x)&&(n.blendFuncSeparate(se[Q],se[ge],se[de],se[ze]),y=Q,M=ge,A=de,x=ze),(lt.equals(S)===!1||ce!==P)&&(n.blendColor(lt.r,lt.g,lt.b,ce),S.copy(lt),P=ce),g=I,C=!1}function ue(I,te){I.side===Ci?We(n.CULL_FACE):we(n.CULL_FACE);let Q=I.side===Xn;te&&(Q=!Q),Le(Q),I.blending===ga&&I.transparent===!1?pe(Sr):pe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);const ge=I.stencilWrite;a.setTest(ge),ge&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Fe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?we(n.SAMPLE_ALPHA_TO_COVERAGE):We(n.SAMPLE_ALPHA_TO_COVERAGE)}function Le(I){D!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),D=I)}function be(I){I!==F1?(we(n.CULL_FACE),I!==F&&(I===Vd?n.cullFace(n.BACK):I===B1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):We(n.CULL_FACE),F=I}function tt(I){I!==Z&&(X&&n.lineWidth(I),Z=I)}function Fe(I,te,Q){I?(we(n.POLYGON_OFFSET_FILL),(N!==te||$!==Q)&&(N=te,$=Q,o.getReversed()&&(te=-te,Q=-Q),n.polygonOffset(te,Q))):We(n.POLYGON_OFFSET_FILL)}function Mt(I){I?we(n.SCISSOR_TEST):We(n.SCISSOR_TEST)}function wt(I){I===void 0&&(I=n.TEXTURE0+K-1),ie!==I&&(n.activeTexture(I),ie=I)}function Lt(I,te,Q){Q===void 0&&(ie===null?Q=n.TEXTURE0+K-1:Q=ie);let ge=re[Q];ge===void 0&&(ge={type:void 0,texture:void 0},re[Q]=ge),(ge.type!==I||ge.texture!==te)&&(ie!==Q&&(n.activeTexture(Q),ie=Q),n.bindTexture(I,te||Ve[I]),ge.type=I,ge.texture=te)}function U(){const I=re[ie];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ln(){try{n.compressedTexImage2D(...arguments)}catch(I){Qe("WebGLState:",I)}}function _t(){try{n.compressedTexImage3D(...arguments)}catch(I){Qe("WebGLState:",I)}}function Gt(){try{n.texSubImage2D(...arguments)}catch(I){Qe("WebGLState:",I)}}function ve(){try{n.texSubImage3D(...arguments)}catch(I){Qe("WebGLState:",I)}}function sn(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Qe("WebGLState:",I)}}function $e(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Qe("WebGLState:",I)}}function Ke(){try{n.texStorage2D(...arguments)}catch(I){Qe("WebGLState:",I)}}function E(){try{n.texStorage3D(...arguments)}catch(I){Qe("WebGLState:",I)}}function b(){try{n.texImage2D(...arguments)}catch(I){Qe("WebGLState:",I)}}function H(){try{n.texImage3D(...arguments)}catch(I){Qe("WebGLState:",I)}}function ae(I){return u[I]!==void 0?u[I]:n.getParameter(I)}function ne(I,te){u[I]!==te&&(n.pixelStorei(I,te),u[I]=te)}function fe(I){J.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),J.copy(I))}function xe(I){Se.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),Se.copy(I))}function j(I,te){let Q=c.get(te);Q===void 0&&(Q=new WeakMap,c.set(te,Q));let ge=Q.get(I);ge===void 0&&(ge=n.getUniformBlockIndex(te,I.name),n.uniformBlockBinding(te,ge,ge),Q.set(I,ge))}function ee(I,te,Q){const he=c.get(te).get(I);l[he]!==Q&&(n.bindBufferBase(n.UNIFORM_BUFFER,he,Q),l[he]=Q)}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},ie=null,re={},f={},l={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,y=null,M=null,T=null,A=null,x=null,S=new W(0,0,0),P=0,C=!1,D=null,F=null,Z=null,N=null,$=null,J.set(0,0,n.canvas.width,n.canvas.height),Se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:we,disable:We,bindFramebuffer:Zt,drawBuffers:Ye,useProgram:ft,setBlending:pe,setMaterial:ue,setFlipSided:Le,setCullFace:be,setLineWidth:tt,setPolygonOffset:Fe,setScissorTest:Mt,activeTexture:wt,bindTexture:Lt,unbindTexture:U,compressedTexImage2D:ln,compressedTexImage3D:_t,texImage2D:b,texImage3D:H,pixelStorei:ne,getParameter:ae,updateUBOMapping:j,uniformBlockBinding:ee,texStorage2D:Ke,texStorage3D:E,texSubImage2D:Gt,texSubImage3D:ve,compressedTexSubImage2D:sn,compressedTexSubImage3D:$e,scissor:fe,viewport:xe,reset:me}}function vS(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap,u=new Set;let f;const d=new WeakMap,p=new Set,_=new FinalizationRegistry(E=>p.delete(E));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,b){return m?new OffscreenCanvas(E,b):Fa("canvas")}function v(E,b,H){let ae=1;const ne=Ke(E);if((ne.width>H||ne.height>H)&&(ae=H/Math.max(ne.width,ne.height)),ae<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const fe=Math.floor(ae*ne.width),xe=Math.floor(ae*ne.height);f===void 0&&(f=g(fe,xe));const j=b?g(fe,xe):f;return j.width=fe,j.height=xe,j.getContext("2d").drawImage(E,0,0,fe,xe),Be("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+fe+"x"+xe+")."),j}else return"data"in E&&Be("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),E;return E}function y(E){return E.generateMipmaps}function M(E){n.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(E,b,H,ae,ne,fe=!1){if(E!==null){if(n[E]!==void 0)return n[E];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let xe;ae&&(xe=e.get("EXT_texture_norm16"),xe||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===n.RED&&(H===n.FLOAT&&(j=n.R32F),H===n.HALF_FLOAT&&(j=n.R16F),H===n.UNSIGNED_BYTE&&(j=n.R8),H===n.UNSIGNED_SHORT&&xe&&(j=xe.R16_EXT),H===n.SHORT&&xe&&(j=xe.R16_SNORM_EXT)),b===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.R8UI),H===n.UNSIGNED_SHORT&&(j=n.R16UI),H===n.UNSIGNED_INT&&(j=n.R32UI),H===n.BYTE&&(j=n.R8I),H===n.SHORT&&(j=n.R16I),H===n.INT&&(j=n.R32I)),b===n.RG&&(H===n.FLOAT&&(j=n.RG32F),H===n.HALF_FLOAT&&(j=n.RG16F),H===n.UNSIGNED_BYTE&&(j=n.RG8),H===n.UNSIGNED_SHORT&&xe&&(j=xe.RG16_EXT),H===n.SHORT&&xe&&(j=xe.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RG8UI),H===n.UNSIGNED_SHORT&&(j=n.RG16UI),H===n.UNSIGNED_INT&&(j=n.RG32UI),H===n.BYTE&&(j=n.RG8I),H===n.SHORT&&(j=n.RG16I),H===n.INT&&(j=n.RG32I)),b===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGB8UI),H===n.UNSIGNED_SHORT&&(j=n.RGB16UI),H===n.UNSIGNED_INT&&(j=n.RGB32UI),H===n.BYTE&&(j=n.RGB8I),H===n.SHORT&&(j=n.RGB16I),H===n.INT&&(j=n.RGB32I)),b===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),H===n.UNSIGNED_INT&&(j=n.RGBA32UI),H===n.BYTE&&(j=n.RGBA8I),H===n.SHORT&&(j=n.RGBA16I),H===n.INT&&(j=n.RGBA32I)),b===n.RGB&&(H===n.UNSIGNED_SHORT&&xe&&(j=xe.RGB16_EXT),H===n.SHORT&&xe&&(j=xe.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),b===n.RGBA){const ee=fe?yc:yt.getTransfer(ne);H===n.FLOAT&&(j=n.RGBA32F),H===n.HALF_FLOAT&&(j=n.RGBA16F),H===n.UNSIGNED_BYTE&&(j=ee===kt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&xe&&(j=xe.RGBA16_EXT),H===n.SHORT&&xe&&(j=xe.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(E,b){let H;return E?b===null||b===es||b===mo?H=n.DEPTH24_STENCIL8:b===vi?H=n.DEPTH32F_STENCIL8:b===Na&&(H=n.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===es||b===mo?H=n.DEPTH_COMPONENT24:b===vi?H=n.DEPTH_COMPONENT32F:b===Na&&(H=n.DEPTH_COMPONENT16),H}function S(E,b){return y(E)===!0||E.isFramebufferTexture&&E.minFilter!==_n&&E.minFilter!==Pn?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function P(E){const b=new WeakRef(E);i.get(E).__ref=b,p.add(b),_.register(E,b,b)}function C(E){const b=i.get(E).__ref;b!==void 0&&(p.delete(b),_.unregister(b))}function D(E){Z(E.target)}function F(E){N(E.target)}function Z(E){E.removeEventListener("dispose",D),C(E),K(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function N(E){E.removeEventListener("dispose",F),C(E),oe(E)}function $(){for(const E of p){const b=E.deref();b!==void 0&&(b.isRenderTarget===!0?N(b):Z(b))}p.clear(),u.clear()}function K(E){const b=i.get(E);if(b.__webglInit===void 0)return;const H=E.source,ae=d.get(H);if(ae){const ne=ae[b.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&X(E),Object.keys(ae).length===0&&d.delete(H)}i.remove(E)}function X(E){const b=i.get(E);n.deleteTexture(b.__webglTexture);const H=E.source,ae=d.get(H);delete ae[b.__cacheKey],o.memory.textures--}function oe(E){const b=i.get(E);b.__depthDisposeCallback&&b.__depthDisposeCallback();const H=E.depthTexture;if(H&&H.renderTarget===E&&Z(H),E.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(b.__webglFramebuffer[ne]))for(let fe=0;fe<b.__webglFramebuffer[ne].length;fe++)n.deleteFramebuffer(b.__webglFramebuffer[ne][fe]);else n.deleteFramebuffer(b.__webglFramebuffer[ne]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[ne])}else{if(Array.isArray(b.__webglFramebuffer))for(let ne=0;ne<b.__webglFramebuffer.length;ne++)n.deleteFramebuffer(b.__webglFramebuffer[ne]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ne=0;ne<b.__webglColorRenderbuffer.length;ne++)b.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[ne]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const ae=E.textures;for(let ne=0,fe=ae.length;ne<fe;ne++){const xe=i.get(ae[ne]);xe.__webglTexture&&(n.deleteTexture(xe.__webglTexture),o.memory.textures--),i.remove(ae[ne])}i.remove(E)}let Y=0;function ie(){Y=0}function re(){return Y}function Pe(E){Y=E}function qe(){const E=Y;return E>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,E}function J(E){const b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.mipmapsAutoUpdate),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function Se(E,b){const H=i.get(E);if(E.isVideoTexture&&sn(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&H.__version!==E.version){const ae=E.image;if(ae===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(H,E,b);return}}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+b)}function Ie(E,b){const H=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){ue(H,E,b);return}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+b)}function Ve(E,b){const H=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){ue(H,E,b);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+b)}function we(E,b){const H=i.get(E);if(E.version>0&&H.__version!==E.version){Le(H,E,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+b)}const We={[Ar]:n.REPEAT,[Qi]:n.CLAMP_TO_EDGE,[gc]:n.MIRRORED_REPEAT},Zt={[_n]:n.NEAREST,[ym]:n.NEAREST_MIPMAP_NEAREST,[oa]:n.NEAREST_MIPMAP_LINEAR,[Pn]:n.LINEAR,[Jl]:n.LINEAR_MIPMAP_NEAREST,[Ji]:n.LINEAR_MIPMAP_LINEAR},Ye={[g_]:n.NEVER,[Pm]:n.ALWAYS,[__]:n.LESS,[Cm]:n.LEQUAL,[v_]:n.EQUAL,[Lm]:n.GEQUAL,[x_]:n.GREATER,[M_]:n.NOTEQUAL};function ft(E,b){if(b.type===vi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Pn||b.magFilter===Jl||b.magFilter===oa||b.magFilter===Ji||b.minFilter===Pn||b.minFilter===Jl||b.minFilter===oa||b.minFilter===Ji)&&Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,We[b.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,We[b.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,We[b.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,Zt[b.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,Zt[b.minFilter]),b.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Ye[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===_n||b.minFilter!==oa&&b.minFilter!==Ji||b.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function xt(E,b){let H=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",D),P(b));const ae=b.source;let ne=d.get(ae);ne===void 0&&(ne={},d.set(ae,ne));const fe=J(b);if(fe!==E.__cacheKey){ne[fe]===void 0&&(ne[fe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ne[fe].usedTimes++;const xe=ne[E.__cacheKey];xe!==void 0&&(ne[E.__cacheKey].usedTimes--,xe.usedTimes===0&&X(b)),E.__cacheKey=fe,E.__webglTexture=ne[fe].texture}return H}function se(E,b,H){return Math.floor(Math.floor(E/H)/b)}function pe(E,b,H,ae){const fe=E.updateRanges;if(fe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,H,ae,b.data);else{fe.sort((I,te)=>I.start-te.start);let xe=0;for(let I=1;I<fe.length;I++){const te=fe[xe],Q=fe[I],ge=te.start+te.count,he=se(Q.start,b.width,4),de=se(te.start,b.width,4);Q.start<=ge+1&&he===de&&se(Q.start+Q.count-1,b.width,4)===he?te.count=Math.max(te.count,Q.start+Q.count-te.start):(++xe,fe[xe]=Q)}fe.length=xe+1;const j=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let I=0,te=fe.length;I<te;I++){const Q=fe[I],ge=Math.floor(Q.start/4),he=Math.ceil(Q.count/4),de=ge%b.width,ze=Math.floor(ge/b.width),lt=he,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,ze),t.texSubImage2D(n.TEXTURE_2D,0,de,ze,lt,ce,H,ae,b.data)}E.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function ue(E,b,H){let ae=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ae=n.TEXTURE_3D);const ne=xt(E,b),fe=b.source;t.bindTexture(ae,E.__webglTexture,n.TEXTURE0+H);const xe=i.get(fe);if(fe.version!==xe.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const ce=yt.getPrimaries(yt.workingColorSpace),He=b.colorSpace===Fs?null:yt.getPrimaries(b.colorSpace),st=b.colorSpace===Fs||ce===He?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let ee=v(b.image,!1,s.maxTextureSize);ee=$e(b,ee);const me=r.convert(b.format,b.colorSpace),I=r.convert(b.type);let te=A(b.internalFormat,me,I,b.normalized,b.colorSpace,b.isVideoTexture);ft(ae,b);let Q;const ge=b.mipmaps,he=b.isVideoTexture!==!0,de=xe.__version===void 0||ne===!0,ze=fe.dataReady,lt=S(b,ee);if(b.isDepthTexture)te=x(b.format===Gs,b.type),de&&(he?t.texStorage2D(n.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,me,I,null));else if(b.isDataTexture)if(ge.length>0){he&&de&&t.texStorage2D(n.TEXTURE_2D,lt,te,ge[0].width,ge[0].height);for(let ce=0,He=ge.length;ce<He;ce++)Q=ge[ce],he?ze&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Q.width,Q.height,me,I,Q.data):t.texImage2D(n.TEXTURE_2D,ce,te,Q.width,Q.height,0,me,I,Q.data);b.generateMipmaps=!1}else he?(de&&t.texStorage2D(n.TEXTURE_2D,lt,te,ee.width,ee.height),ze&&pe(b,ee,me,I)):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,me,I,ee.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){he&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,lt,te,ge[0].width,ge[0].height,ee.depth);for(let ce=0,He=ge.length;ce<He;ce++)if(Q=ge[ce],b.format!==Di)if(me!==null)if(he){if(ze)if(b.layerUpdates.size>0){const st=Hp(Q.width,Q.height,b.format,b.type);for(const Te of b.layerUpdates){const Dt=Q.data.subarray(Te*st/Q.data.BYTES_PER_ELEMENT,(Te+1)*st/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,Te,Q.width,Q.height,1,me,Dt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Q.width,Q.height,ee.depth,me,Q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,te,Q.width,Q.height,ee.depth,0,Q.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?ze&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Q.width,Q.height,ee.depth,me,I,Q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,te,Q.width,Q.height,ee.depth,0,me,I,Q.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{he&&de&&t.texStorage2D(n.TEXTURE_2D,lt,te,ge[0].width,ge[0].height);for(let ce=0,He=ge.length;ce<He;ce++)Q=ge[ce],b.format!==Di?me!==null?he?ze&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Q.width,Q.height,me,Q.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,te,Q.width,Q.height,0,Q.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?ze&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Q.width,Q.height,me,I,Q.data):t.texImage2D(n.TEXTURE_2D,ce,te,Q.width,Q.height,0,me,I,Q.data)}else if(b.isDataArrayTexture)if(he){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,lt,te,ee.width,ee.height,ee.depth),ze)if(b.layerUpdates.size>0){const ce=Hp(ee.width,ee.height,b.format,b.type);for(const He of b.layerUpdates){const st=ee.data.subarray(He*ce/ee.data.BYTES_PER_ELEMENT,(He+1)*ce/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,He,ee.width,ee.height,1,me,I,st)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,me,I,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,me,I,ee.data);else if(b.isData3DTexture)he?(de&&t.texStorage3D(n.TEXTURE_3D,lt,te,ee.width,ee.height,ee.depth),ze&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,me,I,ee.data)):t.texImage3D(n.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,me,I,ee.data);else if(b.isFramebufferTexture){if(de)if(he)t.texStorage2D(n.TEXTURE_2D,lt,te,ee.width,ee.height);else{let ce=ee.width,He=ee.height;for(let st=0;st<lt;st++)t.texImage2D(n.TEXTURE_2D,st,te,ce,He,0,me,I,null),ce>>=1,He>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){const ce=n.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),ee.parentNode!==ce){ce.appendChild(ee),u.add(b),ce.onpaint=He=>{const st=He.changedElements;for(const Te of u)st.includes(Te.image)&&(Te.needsUpdate=!0)},ce.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ee);else{const st=n.RGBA,Te=n.RGBA,Dt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,st,Te,Dt,ee)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ge.length>0){if(he&&de){const ce=Ke(ge[0]);t.texStorage2D(n.TEXTURE_2D,lt,te,ce.width,ce.height)}for(let ce=0,He=ge.length;ce<He;ce++)Q=ge[ce],he?ze&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,me,I,Q):t.texImage2D(n.TEXTURE_2D,ce,te,me,I,Q);b.generateMipmaps=!1}else if(he){if(de){const ce=Ke(ee);t.texStorage2D(n.TEXTURE_2D,lt,te,ce.width,ce.height)}ze&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,I,ee)}else t.texImage2D(n.TEXTURE_2D,0,te,me,I,ee);y(b)&&b.mipmapsAutoUpdate===!0&&M(ae),xe.__version=fe.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Le(E,b,H){if(b.image.length!==6)return;const ae=xt(E,b),ne=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+H);const fe=i.get(ne);if(ne.version!==fe.__version||ae===!0){t.activeTexture(n.TEXTURE0+H);const xe=yt.getPrimaries(yt.workingColorSpace),j=b.colorSpace===Fs?null:yt.getPrimaries(b.colorSpace),ee=b.colorSpace===Fs||xe===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const me=b.isCompressedTexture||b.image[0].isCompressedTexture,I=b.image[0]&&b.image[0].isDataTexture,te=[];for(let Te=0;Te<6;Te++)!me&&!I?te[Te]=v(b.image[Te],!0,s.maxCubemapSize):te[Te]=I?b.image[Te].image:b.image[Te],te[Te]=$e(b,te[Te]);const Q=te[0],ge=r.convert(b.format,b.colorSpace),he=r.convert(b.type);let de=A(b.internalFormat,ge,he,b.normalized,b.colorSpace);const ze=b.isVideoTexture!==!0,lt=fe.__version===void 0||ae===!0,ce=ne.dataReady;let He=S(b,Q);ft(n.TEXTURE_CUBE_MAP,b);let st;if(b.isDepthTexture){if(de=x(b.format===Gs,b.type),lt)if(ze)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,de,Q.width,Q.height);else for(let Te=0;Te<6;Te++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,de,Q.width,Q.height,0,ge,he,null)}else if(me){ze&&lt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,He,de,Q.width,Q.height);for(let Te=0;Te<6;Te++){st=te[Te].mipmaps;for(let Dt=0;Dt<st.length;Dt++){const bn=st[Dt];b.format!==Di?ge!==null?ze?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Dt,0,0,bn.width,bn.height,ge,bn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Dt,de,bn.width,bn.height,0,bn.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Dt,0,0,bn.width,bn.height,ge,he,bn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Dt,de,bn.width,bn.height,0,ge,he,bn.data)}}}else{if(st=b.mipmaps,ze&&lt){st.length>0&&He++;const Te=Ke(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,He,de,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(I){ze?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,te[Te].width,te[Te].height,ge,he,te[Te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,de,te[Te].width,te[Te].height,0,ge,he,te[Te].data);for(let Dt=0;Dt<st.length;Dt++){const Rs=st[Dt].image[Te].image;ze?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Dt+1,0,0,Rs.width,Rs.height,ge,he,Rs.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Dt+1,de,Rs.width,Rs.height,0,ge,he,Rs.data)}}else{ze?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ge,he,te[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,de,ge,he,te[Te]);for(let Dt=0;Dt<st.length;Dt++){const bn=st[Dt];ze?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Dt+1,0,0,ge,he,bn.image[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Dt+1,de,ge,he,bn.image[Te])}}}y(b)&&b.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),fe.__version=ne.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function be(E,b,H,ae,ne,fe){const xe=r.convert(H.format,H.colorSpace),j=r.convert(H.type),ee=A(H.internalFormat,xe,j,H.normalized,H.colorSpace),me=i.get(b),I=i.get(H);if(I.__renderTarget=b,!me.__hasExternalTextures){const te=Math.max(1,b.width>>fe),Q=Math.max(1,b.height>>fe);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,fe,ee,te,Q,b.depth,0,xe,j,null):t.texImage2D(ne,fe,ee,te,Q,0,xe,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),ve(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,ne,I.__webglTexture,0,Gt(b)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,ne,I.__webglTexture,fe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(E,b,H){if(n.bindRenderbuffer(n.RENDERBUFFER,E),b.depthBuffer){const ae=b.depthTexture,ne=ae&&ae.isDepthTexture?ae.type:null,fe=x(b.stencilBuffer,ne),xe=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ve(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Gt(b),fe,b.width,b.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt(b),fe,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,fe,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,E)}else{const ae=b.textures;for(let ne=0;ne<ae.length;ne++){const fe=ae[ne],xe=r.convert(fe.format,fe.colorSpace),j=r.convert(fe.type),ee=A(fe.internalFormat,xe,j,fe.normalized,fe.colorSpace);ve(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Gt(b),ee,b.width,b.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt(b),ee,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ee,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Fe(E,b,H){const ae=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=i.get(b.depthTexture);ne.__renderTarget=b;const fe=ae?b.depthTexture.image[0]:b.depthTexture.image;(!ne.__webglTexture||fe.width!==b.width||fe.height!==b.height)&&(fe.width=b.width,fe.height=b.height,b.depthTexture.needsUpdate=!0),ae?we(b.depthTexture,0):Se(b.depthTexture,0);const xe=ne.__webglTexture,j=Gt(b),ee=ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,me=b.depthTexture.format===Gs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Qs)ve(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ee,xe,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,me,ee,xe,0);else if(b.depthTexture.format===Gs)ve(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ee,xe,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,me,ee,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mt(E){const b=i.get(E),H=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){const ae=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ae){const ne=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ae.removeEventListener("dispose",ne)};ae.addEventListener("dispose",ne),b.__depthDisposeCallback=ne}b.__boundDepthTexture=ae}if(E.depthTexture&&!b.__autoAllocateDepthBuffer)if(H)for(let ae=0;ae<6;ae++)Fe(b.__webglFramebuffer[ae],E,ae);else E.texture.mipmaps.length>0?Fe(b.__webglFramebuffer[0],E,0):Fe(b.__webglFramebuffer,E,0);else if(H){b.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ae]),b.__webglDepthbuffer[ae]===void 0)b.__webglDepthbuffer[ae]=n.createRenderbuffer(),tt(b.__webglDepthbuffer[ae],E,!1);else{const ne=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=b.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,fe)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),tt(b.__webglDepthbuffer,E,!1);else{const ne=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,fe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function wt(E,b,H){const ae=i.get(E);b!==void 0&&be(ae.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Mt(E)}function Lt(E){const b=E.texture,H=i.get(E),ae=i.get(b);E.addEventListener("dispose",F),P(E);const ne=E.textures,fe=E.isWebGLCubeRenderTarget===!0,xe=ne.length>1;if(xe||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=b.version,o.memory.textures++),fe){H.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){H.__webglFramebuffer[j]=[];for(let ee=0;ee<b.mipmaps.length;ee++)H.__webglFramebuffer[j][ee]=n.createFramebuffer()}else H.__webglFramebuffer[j]=n.createFramebuffer()}else{if(b.mipmaps.length>0){H.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)H.__webglFramebuffer[j]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(xe)for(let j=0,ee=ne.length;j<ee;j++){const me=i.get(ne[j]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&ve(E)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let j=0;j<ne.length;j++){const ee=ne[j];H.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[j]);const me=r.convert(ee.format,ee.colorSpace),I=r.convert(ee.type),te=A(ee.internalFormat,me,I,ee.normalized,ee.colorSpace,E.isXRRenderTarget===!0),Q=Gt(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,te,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,H.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),tt(H.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),ft(n.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)be(H.__webglFramebuffer[j][ee],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ee);else be(H.__webglFramebuffer[j],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);y(b)?M(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let j=0,ee=ne.length;j<ee;j++){const me=ne[j],I=i.get(me);let te=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(te=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,I.__webglTexture),ft(te,me),be(H.__webglFramebuffer,E,me,n.COLOR_ATTACHMENT0+j,te,0),y(me)&&M(te)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(j=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,ae.__webglTexture),ft(j,b),b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)be(H.__webglFramebuffer[ee],E,b,n.COLOR_ATTACHMENT0,j,ee);else be(H.__webglFramebuffer,E,b,n.COLOR_ATTACHMENT0,j,0);y(b)?M(j):b.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&Mt(E)}function U(E){const b=E.textures;for(let H=0,ae=b.length;H<ae;H++){const ne=b[H];if(y(ne)&&ne.mipmapsAutoUpdate===!0){const fe=T(E),xe=i.get(ne).__webglTexture;t.bindTexture(fe,xe),M(fe),t.unbindTexture()}}}const ln=[];function _t(E){if(E.samples>0){if(ve(E)===!1){const b=E.textures,H=E.width,ae=E.height;let ne=n.COLOR_BUFFER_BIT;const fe=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(E),j=b.length>1;if(j)for(let me=0;me<b.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let me=0;me<b.length;me++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);const I=i.get(b[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,H,ae,0,0,H,ae,ne,n.NEAREST),l===!0&&(ln.length=0,ln.push(n.COLOR_ATTACHMENT0+me),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&ln.push(fe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ln))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let me=0;me<b.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);const I=i.get(b[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,I,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){const b=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Gt(E){return Math.min(s.maxSamples,E.samples)}function ve(E){const b=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function sn(E){const b=o.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function $e(E,b){const H=E.colorSpace,ae=E.format,ne=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||H!==di&&H!==Fs&&(yt.getTransfer(H)===kt?(ae!==Di||ne!==hi)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",H)),b}function Ke(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=qe,this.resetTextureUnits=ie,this.getTextureUnits=re,this.setTextureUnits=Pe,this.setTexture2D=Se,this.setTexture2DArray=Ie,this.setTexture3D=Ve,this.setTextureCube=we,this.rebindTextures=wt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=be,this.useMultisampledRTT=ve,this.dispose=$}function xS(n,e){function t(i,s=Fs){let r;const o=yt.getTransfer(s);if(i===hi)return n.UNSIGNED_BYTE;if(i===Sf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===wm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Tm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===bm)return n.BYTE;if(i===Sm)return n.SHORT;if(i===Na)return n.UNSIGNED_SHORT;if(i===bf)return n.INT;if(i===es)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===ts)return n.HALF_FLOAT;if(i===Am)return n.ALPHA;if(i===Em)return n.RGB;if(i===Di)return n.RGBA;if(i===Qs)return n.DEPTH_COMPONENT;if(i===Gs)return n.DEPTH_STENCIL;if(i===Tf)return n.RED;if(i===Af)return n.RED_INTEGER;if(i===Er)return n.RG;if(i===Ef)return n.RG_INTEGER;if(i===Rf)return n.RGBA_INTEGER;if(i===jl||i===ec||i===tc||i===nc)if(o===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===jl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===jl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ec)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===tc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===nc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===pu||i===mu||i===gu||i===_u)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===pu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===mu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_u)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vu||i===xu||i===Mu||i===yu||i===bu||i===_c||i===Su)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===vu||i===xu)return o===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Mu)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===yu)return r.COMPRESSED_R11_EAC;if(i===bu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===_c)return r.COMPRESSED_RG11_EAC;if(i===Su)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wu||i===Tu||i===Au||i===Eu||i===Ru||i===Cu||i===Lu||i===Pu||i===Iu||i===Nu||i===Du||i===ku||i===Uu||i===Ou)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wu)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Tu)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Au)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Eu)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ru)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Cu)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Lu)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pu)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Iu)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nu)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Du)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ku)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Uu)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ou)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fu||i===Bu||i===zu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Fu)return o===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gu||i===Hu||i===vc||i===Vu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Gu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Hu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===mo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const MS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yS=`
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

}`;class bS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new $m(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new pi({vertexShader:MS,fragmentShader:yS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new In(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class SS extends er{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null;const _=typeof XRWebGLBinding<"u",m=new bS,g={},v=t.getContextAttributes();let y=null,M=null;const T=[],A=[],x=new le;let S=null,P=null;const C=new ci;C.viewport=new Bt;const D=new ci;D.viewport=new Bt;const F=[C,D],Z=new bv;let N=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Se=T[J];return Se===void 0&&(Se=new xh,T[J]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(J){let Se=T[J];return Se===void 0&&(Se=new xh,T[J]=Se),Se.getGripSpace()},this.getHand=function(J){let Se=T[J];return Se===void 0&&(Se=new xh,T[J]=Se),Se.getHandSpace()};function K(J){const Se=A.indexOf(J.inputSource);if(Se===-1)return;const Ie=T[Se];Ie!==void 0&&(Ie.update(J.inputSource,J.frame,c||o),Ie.dispatchEvent({type:J.type,data:J.inputSource}))}function X(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",oe);for(let J=0;J<T.length;J++){const Se=A[J];Se!==null&&(A[J]=null,T[J].disconnect(Se))}N=null,$=null,m.reset();for(const J in g)delete g[J];if(e.setRenderTarget(y),d=null,f=null,u=null,s=null,M=null,qe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),P!==null){const J=P.camera;J.fov=P.fov,J.zoom=P.zoom,J.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",X),s.addEventListener("inputsourceschange",oe),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,Ve=null,we=null;v.depth&&(we=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=v.stencil?Gs:Qs,Ve=v.stencil?mo:es);const We={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(We),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Ui(f.textureWidth,f.textureHeight,{format:Di,type:hi,depthTexture:new xo(f.textureWidth,f.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Ie={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Ui(d.framebufferWidth,d.framebufferHeight,{format:Di,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),qe.setContext(s),qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function oe(J){for(let Se=0;Se<J.removed.length;Se++){const Ie=J.removed[Se],Ve=A.indexOf(Ie);Ve>=0&&(A[Ve]=null,T[Ve].disconnect(Ie))}for(let Se=0;Se<J.added.length;Se++){const Ie=J.added[Se];let Ve=A.indexOf(Ie);if(Ve===-1){for(let We=0;We<T.length;We++)if(We>=A.length){A.push(Ie),Ve=We;break}else if(A[We]===null){A[We]=Ie,Ve=We;break}if(Ve===-1)break}const we=T[Ve];we&&we.connect(Ie)}}function Y(J,Se){Se===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Se.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let Se=J.near,Ie=J.far;m.texture!==null&&(m.depthNear>0&&(Se=m.depthNear),m.depthFar>0&&(Ie=m.depthFar)),Z.near=D.near=C.near=Se,Z.far=D.far=C.far=Ie,(N!==Z.near||$!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),N=Z.near,$=Z.far),Z.layers.mask=J.layers.mask|6,C.layers.mask=Z.layers.mask&-5,D.layers.mask=Z.layers.mask&-3;const Ve=J.parent,we=Z.cameras;Y(Z,Ve);for(let We=0;We<we.length;We++)Y(we[We],Ve);Z.projectionMatrix.copy(C.projectionMatrix),Z.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&J.isPerspectiveCamera&&(P={camera:J,fov:J.fov,zoom:J.zoom}),ie(J,Z,Ve)};function ie(J,Se,Ie){Ie===null?J.matrix.copy(Se.matrixWorld):(J.matrix.copy(Ie.matrixWorld),J.matrix.invert(),J.matrix.multiply(Se.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Se.projectionMatrix),J.projectionMatrixInverse.copy(Se.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=go*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Z)},this.getCameraTexture=function(J){return g[J]};let re=null;function Pe(J,Se){if(h=Se.getViewerPose(c||o),p=Se,h!==null){const Ie=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Ve=!1;Ie.length!==Z.cameras.length&&(Z.cameras.length=0,Ve=!0);for(let Ye=0;Ye<Ie.length;Ye++){const ft=Ie[Ye];let xt=null;if(d!==null)xt=d.getViewport(ft);else{const pe=u.getViewSubImage(f,ft);xt=pe.viewport,Ye===0&&(e.setRenderTargetTextures(M,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(M))}let se=F[Ye];se===void 0&&(se=new ci,se.layers.enable(Ye),se.viewport=new Bt,F[Ye]=se),se.matrix.fromArray(ft.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(ft.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(xt.x,xt.y,xt.width,xt.height),Ye===0&&(Z.matrix.copy(se.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Ve===!0&&Z.cameras.push(se)}const we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const Ye=u.getDepthInformation(Ie[0]);Ye&&Ye.isValid&&Ye.texture&&m.init(Ye,s.renderState)}if(we&&we.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let Ye=0;Ye<Ie.length;Ye++){const ft=Ie[Ye].camera;if(ft){let xt=g[ft];xt||(xt=new $m,g[ft]=xt);const se=u.getCameraImage(ft);xt.sourceTexture=se}}}}for(let Ie=0;Ie<T.length;Ie++){const Ve=A[Ie],we=T[Ie];Ve!==null&&we!==void 0&&we.update(Ve,Se,c||o)}re&&re(J,Se),Se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Se}),p=null}const qe=new cg;qe.setAnimationLoop(Pe),this.setAnimationLoop=function(J){re=J},this.dispose=function(){}}}const wS=new Ge,xg=new Je;xg.set(-1,0,0,0,1,0,0,0,1);function TS(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,ng(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Xn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Xn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const v=e.get(g),y=v.envMap,M=v.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(wS.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(xg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=y*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Xn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){const v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function AS(n,e,t,i){let s={},r={};function o(v,y){const M=y.program;i.uniformBlockBinding(v,M,s[v.id])}function a(v,y){let M=s[v.id];M===void 0&&(p(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));const T=y.program;i.updateUBOMapping(v,T);const A=e.render.frame;r[v.id]!==A&&(c(v),r[v.id]=A)}function l(v){const y=n.createBuffer(),M=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(v){const y=s[v.id],M=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,x=M.length;A<x;A++){const S=M[A];if(Array.isArray(S))for(let P=0,C=S.length;P<C;P++)h(S[P],A,P,T);else h(S,A,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,y,M,T){if(f(v,y,M,T)===!0){const A=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){const C=x[P],D=_(C,!0);u(C,v.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,v.__data)}}function u(v,y,M){typeof v=="number"||typeof v=="boolean"?y[M]=v:v.isMatrix3?(y[M]=v.elements[0],y[M+1]=v.elements[1],y[M+2]=v.elements[2],y[M+3]=0,y[M+4]=v.elements[3],y[M+5]=v.elements[4],y[M+6]=v.elements[5],y[M+7]=0,y[M+8]=v.elements[6],y[M+9]=v.elements[7],y[M+10]=v.elements[8],y[M+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-M),M):v.toArray(y,M)}function f(v,y,M,T){const A=v.value,x=y+"_"+M;if(Array.isArray(A)){T[x]===void 0&&(T[x]=[]);const S=T[x];let P=!1;for(let C=0;C<A.length;C++)d(A[C],S,C)===!0&&(P=!0);return P}return d(A,T,x)}function d(v,y,M){if(y[M]===void 0)return typeof v=="number"||typeof v=="boolean"?y[M]=v:ArrayBuffer.isView(v)?y[M]=v.slice():y[M]=v.clone(),!0;{const T=y[M];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return y[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){const y=v.uniforms;let M=0;const T=16;for(let x=0,S=y.length;x<S;x++){const P=Array.isArray(y[x])?y[x]:[y[x]];for(let C=0,D=P.length;C<D;C++){const F=P[C],Z=Array.isArray(F.value)?F.value:[F.value],N=Array.isArray(y[x])||Array.isArray(F.value);let $=M;for(let X=0,oe=Z.length;X<oe;X++){const Y=Z[X],ie=_(Y,N),re=M%T,Pe=re%ie.boundary,qe=re+Pe;M+=Pe,qe!==0&&T-qe<ie.storage&&(M+=T-qe),X===0&&($=M),M+=ie.storage}const K=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new K((M-$)/Float32Array.BYTES_PER_ELEMENT),F.__offset=$}}const A=M%T;return A>0&&(M+=T-A),v.__size=M,v.__cache={},this}function _(v,y){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){const y=v.target;y.removeEventListener("dispose",m),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(const v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}const ES=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Vi=null;function RS(){return Vi===null&&(Vi=new Uf(ES,16,16,Er,ts),Vi.name="DFG_LUT",Vi.minFilter=Pn,Vi.magFilter=Pn,Vi.wrapS=Qi,Vi.wrapT=Qi,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}class CS{constructor(e={}){const{canvas:t=S_(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=hi}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const _=d,m=new Set([Rf,Ef,Af]),g=new Set([hi,es,Na,mo,Sf,wf]),v=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let T=null,A=null;const x=[],S=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ss,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let D=!1,F=null,Z=null,N=null,$=null;this._outputColorSpace=$t;let K=0,X=0,oe=null,Y=-1,ie=null;const re=new Bt,Pe=new Bt;let qe=null;const J=new W(0);let Se=0,Ie=t.width,Ve=t.height,we=1,We=null,Zt=null;const Ye=new Bt(0,0,Ie,Ve),ft=new Bt(0,0,Ie,Ve);let xt=!1;const se=new Ba,pe=new Ff;let ue=!1,Le=!1;const be=new Ge,tt=new L,Fe=new Bt,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let wt=!1;function Lt(){return oe===null?we:1}let U=i;function ln(w,k){return t.getContext(w,k)}let _t,Gt,ve,sn,$e,Ke,E,b,H,ae,ne,fe,xe,j,ee,me,I,te,Q,ge,he,de,ze;try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Mf}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",Te,!1),U===null){const k="webgl2";if(U=ln(k,w),U===null)throw ln(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(w){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Qe("WebGLRenderer: "+w.message),w}function lt(){_t=new Iy(U),_t.init(),he=new xS(U,_t),Gt=new yy(U,_t,e,he),ve=new _S(U,_t),Gt.reversedDepthBuffer&&f&&ve.buffers.depth.setReversed(!0),Z=U.createFramebuffer(),N=U.createFramebuffer(),$=U.createFramebuffer(),sn=new ky(U),$e=new iS,Ke=new vS(U,_t,ve,$e,Gt,he,sn),E=new Py(C),b=new Ov(U),de=new xy(U,b),H=new Ny(U,b,sn,de),ae=new Oy(U,H,b,de,sn),te=new Uy(U,Gt,Ke),ee=new by($e),ne=new nS(C,E,_t,Gt,de,ee),fe=new TS(C,$e),xe=new rS,j=new uS(_t),I=new vy(C,E,ve,ae,p,l),me=new gS(C,ae,Gt),ze=new AS(U,sn,Gt,ve),Q=new My(U,_t,sn),ge=new Dy(U,_t,sn),sn.programs=ne.programs,C.capabilities=Gt,C.extensions=_t,C.properties=$e,C.renderLists=xe,C.shadowMap=me,C.state=ve,C.info=sn}_!==hi&&(P=new By(_,t.width,t.height,a,s,r));const ce=new SS(C,U);this.xr=ce,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const w=_t.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=_t.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(w){w!==void 0&&(we=w,this.setSize(Ie,Ve,!1))},this.getSize=function(w){return w.set(Ie,Ve)},this.setSize=function(w,k,q=!0){if(ce.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=w,Ve=k,t.width=Math.floor(w*we),t.height=Math.floor(k*we),q===!0&&(t.style.width=w+"px",t.style.height=k+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(Ie*we,Ve*we).floor()},this.setDrawingBufferSize=function(w,k,q){Ie=w,Ve=k,we=q,t.width=Math.floor(w*q),t.height=Math.floor(k*q),this.setViewport(0,0,w,k)},this.setEffects=function(w){if(_===hi){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let k=0;k<w.length;k++)if(w[k].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(re)},this.getViewport=function(w){return w.copy(Ye)},this.setViewport=function(w,k,q,G){w.isVector4?Ye.set(w.x,w.y,w.z,w.w):Ye.set(w,k,q,G),ve.viewport(re.copy(Ye).multiplyScalar(Lt()).round())},this.getScissor=function(w){return w.copy(ft)},this.setScissor=function(w,k,q,G){w.isVector4?ft.set(w.x,w.y,w.z,w.w):ft.set(w,k,q,G),ve.scissor(Pe.copy(ft).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(w){ve.setScissorTest(xt=w)},this.setOpaqueSort=function(w){We=w},this.setTransparentSort=function(w){Zt=w},this.getClearColor=function(w){return w.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,q=!0){let G=0;if(w){let V=!1;if(oe!==null){const Me=oe.texture.format;V=m.has(Me)}if(V){const Me=oe.texture.type,Ne=g.has(Me),_e=I.getClearColor(),Re=I.getClearAlpha(),Oe=_e.r,je=_e.g,Tt=_e.b;Ne?(v[0]=Oe,v[1]=je,v[2]=Tt,v[3]=Re,U.clearBufferuiv(U.COLOR,0,v)):(y[0]=Oe,y[1]=je,y[2]=Tt,y[3]=Re,U.clearBufferiv(U.COLOR,0,y))}else G|=U.COLOR_BUFFER_BIT}k&&(G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),I.dispose(),xe.dispose(),j.dispose(),Ke.dispose(),$e.dispose(),E.dispose(),ae.dispose(),H.dispose(),de.dispose(),ze.dispose(),ne.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Nd),ce.removeEventListener("sessionend",Dd),nr.stop()};function He(w){w.preventDefault(),bc("WebGLRenderer: Context Lost."),D=!0}function st(){bc("WebGLRenderer: Context Restored."),D=!1;const w=sn.autoReset,k=me.enabled,q=me.autoUpdate,G=me.needsUpdate,V=me.type;lt(),sn.autoReset=w,me.enabled=k,me.autoUpdate=q,me.needsUpdate=G,me.type=V}function Te(w){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Dt(w){const k=w.target;k.removeEventListener("dispose",Dt),bn(k)}function bn(w){Rs(w),$e.remove(w)}function Rs(w){const k=$e.get(w).programs;k!==void 0&&(k.forEach(function(q){ne.releaseProgram(q)}),w.isShaderMaterial&&ne.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,q,G,V,Me){k===null&&(k=Mt);const Ne=V.isMesh&&V.matrixWorld.determinantAffine()<0,_e=k1(w,k,q,G,V);ve.setMaterial(G,Ne);let Re=q.index,Oe=1;if(G.wireframe===!0){if(Re=H.getWireframeAttribute(q),Re===void 0)return;Oe=2}const je=q.drawRange,Tt=q.attributes.position;let De=je.start*Oe,At=(je.start+je.count)*Oe;Me!==null&&(De=Math.max(De,Me.start*Oe),At=Math.min(At,(Me.start+Me.count)*Oe)),Re!==null?(De=Math.max(De,0),At=Math.min(At,Re.count)):Tt!=null&&(De=Math.max(De,0),At=Math.min(At,Tt.count));const cn=At-De;if(cn<0||cn===1/0)return;de.setup(V,G,_e,q,Re);let Wt,Ht=Q;if(Re!==null&&(Wt=b.get(Re),Ht=ge,Ht.setIndex(Wt)),V.isMesh)G.wireframe===!0?(ve.setLineWidth(G.wireframeLinewidth*Lt()),Ht.setMode(U.LINES)):Ht.setMode(U.TRIANGLES);else if(V.isLine){let Nn=G.linewidth;Nn===void 0&&(Nn=1),ve.setLineWidth(Nn*Lt()),V.isLineSegments?Ht.setMode(U.LINES):V.isLineLoop?Ht.setMode(U.LINE_LOOP):Ht.setMode(U.LINE_STRIP)}else V.isPoints?Ht.setMode(U.POINTS):V.isSprite&&Ht.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(_t.get("WEBGL_multi_draw"))Ht.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Nn=V._multiDrawStarts,ke=V._multiDrawCounts,zn=V._multiDrawCount,Pt=Re?b.get(Re).bytesPerElement:1,ir=$e.get(G).currentProgram.getUniforms();for(let Dn=0;Dn<zn;Dn++)ir.setValue(U,"_gl_DrawID",Dn),Ht.render(Nn[Dn]/Pt,ke[Dn])}else if(V.isInstancedMesh)Ht.renderInstances(De,cn,V.count);else if(q.isInstancedBufferGeometry){const Nn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,ke=Math.min(q.instanceCount,Nn);Ht.renderInstances(De,cn,ke)}else Ht.render(De,cn)};function Id(w,k,q,G){F!==null&&w.isNodeMaterial&&F.setObject(G,w),ue===!0&&ee.setState(w,q,!1),w.transparent===!0&&w.side===Ci&&w.forceSinglePass===!1?(w.side=Xn,w.needsUpdate=!0,zo(w,k,G),w.side=Ks,w.needsUpdate=!0,zo(w,k,G),w.side=Ci):zo(w,k,G)}this.compile=function(w,k,q=null){q===null&&(q=w),F!==null&&F.renderStart(w,k,q),A=j.get(q),A.init(k),S.push(A),q.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),w!==q&&w.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),A.setupLights(),F!==null&&F.updateLights(A.state.lightsArray),Le=this.localClippingEnabled,ue=ee.init(this.clippingPlanes,Le),ue===!0&&ee.setGlobalState(this.clippingPlanes,k),F!==null&&me.render(A.state.shadowsArray,q,k);const G=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const Me=V.material;if(Me)if(Array.isArray(Me))for(let Ne=0;Ne<Me.length;Ne++){const _e=Me[Ne];Id(_e,q,k,V),G.add(_e)}else Id(Me,q,k,V),G.add(Me)}),A=S.pop(),F!==null&&F.renderEnd(),G},this.compileAsync=function(w,k,q=null){const G=this.compile(w,k,q);return new Promise(V=>{function Me(){if(G.forEach(function(Ne){const Re=$e.get(Ne).currentProgram;(Re===void 0||Re.isReady())&&G.delete(Ne)}),G.size===0){V(w);return}setTimeout(Me,10)}_t.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let lh=null;function N1(w){lh&&lh(w)}function Nd(){nr.stop()}function Dd(){nr.start()}const nr=new cg;nr.setAnimationLoop(N1),typeof self<"u"&&nr.setContext(self),this.setAnimationLoop=function(w){lh=w,ce.setAnimationLoop(w),w===null?nr.stop():nr.start()},ce.addEventListener("sessionstart",Nd),ce.addEventListener("sessionend",Dd),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(w,k);const q=ce.enabled===!0&&ce.isPresenting===!0,G=P!==null&&(oe===null||q)&&P.begin(C,oe);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(k),k=ce.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,k,oe),A=j.get(w,S.length),A.init(k),A.state.textureUnits=Ke.getTextureUnits(),S.push(A),be.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?pe.setFromArrayCamera(k):se.setFromProjectionMatrix(be,ki,k.reversedDepth),Le=this.localClippingEnabled,ue=ee.init(this.clippingPlanes,Le),T=xe.get(w,x.length),T.init(),x.push(T),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){const Ne=C.xr.getDepthSensingMesh();Ne!==null&&ch(Ne,k,-1/0,C.sortObjects)}ch(w,k,0,C.sortObjects),T.finish(),F!==null&&F.updateLights(A.state.lightsArray),C.sortObjects===!0&&T.sort(We,Zt),wt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,wt&&I.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),ue===!0&&ee.beginShadows();const V=A.state.shadowsArray;if(me.render(V,w,k),ue===!0&&ee.endShadows(),(G&&P.hasRenderPass())===!1){const Ne=T.opaque,_e=T.transmissive;if(A.setupLights(),k.isArrayCamera){const Re=k.cameras;if(_e.length>0)for(let Oe=0,je=Re.length;Oe<je;Oe++){const Tt=Re[Oe];Ud(Ne,_e,w,Tt)}wt&&I.render(w);for(let Oe=0,je=Re.length;Oe<je;Oe++){const Tt=Re[Oe];kd(T,w,Tt,Tt.viewport)}}else _e.length>0&&Ud(Ne,_e,w,k),wt&&I.render(w),kd(T,w,k)}oe!==null&&X===0&&(Ke.updateMultisampleRenderTarget(oe),Ke.updateRenderTargetMipmap(oe)),G&&P.end(C),w.isScene===!0&&w.onAfterRender(C,w,k),de.resetDefaultState(),Y=-1,ie=null,S.pop(),S.length>0?(A=S[S.length-1],Ke.setTextureUnits(A.state.textureUnits),ue===!0&&ee.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,F!==null&&F.renderEnd()};function ch(w,k,q,G){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)A.pushLight(w),w.castShadow&&A.pushShadow(w);else if(w.isSprite){const Ne=k.isArrayCamera?pe:se;if(!w.frustumCulled||w.intersectsFrustum(Ne)){G&&Fe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(be);const _e=ae.update(w),Re=w.material;Re.visible&&T.push(w,_e,Re,q,Fe.z,null,k)}}else if(w.isMesh||w.isLine||w.isPoints){const Ne=k.isArrayCamera?pe:se;if(!w.frustumCulled||w.intersectsFrustum(Ne)){const _e=ae.update(w),Re=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Fe.copy(w.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Fe.copy(_e.boundingSphere.center)),Fe.applyMatrix4(w.matrixWorld).applyMatrix4(be)),Array.isArray(Re)){const Oe=_e.groups;for(let je=0,Tt=Oe.length;je<Tt;je++){const De=Oe[je],At=Re[De.materialIndex];At&&At.visible&&T.push(w,_e,At,q,Fe.z,De,k)}}else Re.visible&&T.push(w,_e,Re,q,Fe.z,null,k)}}}const Me=w.children;for(let Ne=0,_e=Me.length;Ne<_e;Ne++)ch(Me[Ne],k,q,G)}function kd(w,k,q,G){const{opaque:V,transmissive:Me,transparent:Ne}=w;A.setupLightsView(q),ue===!0&&ee.setGlobalState(C.clippingPlanes,q),G&&ve.viewport(re.copy(G)),V.length>0&&hl(V,k,q),Me.length>0&&hl(Me,k,q),Ne.length>0&&hl(Ne,k,q),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Ud(w,k,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[G.id]===void 0){const De=_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[G.id]=new Ui(1,1,{generateMipmaps:!0,type:De?ts:hi,minFilter:Ji,samples:Math.max(4,Gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}const Me=A.state.transmissionRenderTarget[G.id],Ne=G.viewport||re;Me.setSize(Ne.z*C.transmissionResolutionScale,Ne.w*C.transmissionResolutionScale);const _e=C.getRenderTarget(),Re=C.getActiveCubeFace(),Oe=C.getActiveMipmapLevel();C.setRenderTarget(Me),C.getClearColor(J),Se=C.getClearAlpha(),Se<1&&C.setClearColor(16777215,.5),C.clear(),wt&&I.render(q);const je=C.toneMapping;C.toneMapping=Ss;const Tt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),A.setupLightsView(G),ue===!0&&ee.setGlobalState(C.clippingPlanes,G),hl(w,q,G),Ke.updateMultisampleRenderTarget(Me),Ke.updateRenderTargetMipmap(Me),_t.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let At=0,cn=k.length;At<cn;At++){const Wt=k[At],{object:Ht,geometry:Nn,material:ke,group:zn}=Wt;if(ke.side===Ci&&Ht.layers.test(G.layers)){const Pt=ke.side;ke.side=Xn,ke.needsUpdate=!0,Od(Ht,q,G,Nn,ke,zn),ke.side=Pt,ke.needsUpdate=!0,De=!0}}De===!0&&(Ke.updateMultisampleRenderTarget(Me),Ke.updateRenderTargetMipmap(Me))}C.setRenderTarget(_e,Re,Oe),C.setClearColor(J,Se),Tt!==void 0&&(G.viewport=Tt),C.toneMapping=je}function hl(w,k,q){const G=k.isScene===!0?k.overrideMaterial:null;for(let V=0,Me=w.length;V<Me;V++){const Ne=w[V],{object:_e,geometry:Re,group:Oe}=Ne;let je=Ne.material;je.allowOverride===!0&&G!==null&&(je=G),_e.layers.test(q.layers)&&Od(_e,k,q,Re,je,Oe)}}function Od(w,k,q,G,V,Me){F!==null&&V.isNodeMaterial&&F.setObject(w,V),w.onBeforeRender(C,k,q,G,V,Me),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(C,k,q,G,w,Me),V.transparent===!0&&V.side===Ci&&V.forceSinglePass===!1?(V.side=Xn,V.needsUpdate=!0,C.renderBufferDirect(q,k,G,V,w,Me),V.side=Ks,V.needsUpdate=!0,C.renderBufferDirect(q,k,G,V,w,Me),V.side=Ci):C.renderBufferDirect(q,k,G,V,w,Me),w.onAfterRender(C,k,q,G,V,Me)}function Fd(w){let k=0;for(const q of w)q.texture!==null&&k++;return k}function zo(w,k,q){k.isScene!==!0&&(k=Mt);const G=$e.get(w),V=A.state.lights,Me=A.state.shadowsArray,Ne=V.state.version,_e=ne.getParameters(w,V.state,Me,k,q,A.state.lightProbeGridArray),Re=ne.getProgramCacheKey(_e);let Oe=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,G.fog=k.fog;const je=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;G.envMap=E.get(w.envMap||G.environment,je),G.envMapRotation=G.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Oe===void 0&&(w.addEventListener("dispose",Dt),Oe=new Map,G.programs=Oe,G.programVariants=new Map);let Tt=Oe.get(Re);if(Tt!==void 0){if(G.currentProgram===Tt&&G.lightsStateVersion===Ne)return zd(w,_e),Tt}else _e.uniforms=ne.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,q,_e),w.onBeforeCompile(_e,C),Tt=ne.acquireProgram(_e,Re),Oe.set(Re,Tt),G.uniforms=_e.uniforms;const De=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(De.clippingPlanes=ee.uniform),zd(w,_e),G.needsLights=O1(w),G.lightsStateVersion=Ne,G.needsLights&&(De.ambientLightColor.value=V.state.ambient,De.lightProbe.value=V.state.probe,De.sunLights.value=V.state.sun,De.sunLightShadows.value=V.state.sunShadow,De.directionalLights.value=V.state.directional,De.directionalLightShadows.value=V.state.directionalShadow,De.spotLights.value=V.state.spot,De.spotLightShadows.value=V.state.spotShadow,De.rectAreaLights.value=V.state.rectArea,De.ltc_1.value=V.state.rectAreaLTC1,De.ltc_2.value=V.state.rectAreaLTC2,De.pointLights.value=V.state.point,De.pointLightShadows.value=V.state.pointShadow,De.hemisphereLights.value=V.state.hemi,De.sunShadowMatrix.value=V.state.sunShadowMatrix,De.sunShadowCascade.value=V.state.sunShadowCascade,De.directionalShadowMatrix.value=V.state.directionalShadowMatrix,De.spotLightMatrix.value=V.state.spotLightMatrix,De.spotLightMap.value=V.state.spotLightMap,De.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=Fd(A.state.lightProbeGridArray),G.currentProgram=Tt,G.uniformsList=null,Tt}function D1(w,k,q,G,V){const Me=$e.get(w),Ne=Me.currentProgram.id+","+G+","+V;let _e=Me.programVariants.get(Ne);return _e===void 0?(_e=zo(w,k,q),Me.programVariants.set(Ne,_e)):(Me.currentProgram=_e,Me.uniformsList=null,Me.outputColorSpace=G,Me.toneMapping=V),_e}function Bd(w){if(w.uniformsList===null){const k=w.currentProgram.getUniforms();w.uniformsList=ic.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function zd(w,k){const q=$e.get(w);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function k1(w,k,q,G,V){k.isScene!==!0&&(k=Mt),Ke.resetTextureUnits();const Me=k.fog,Ne=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?k.environment:null,_e=oe===null?C.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:yt.workingColorSpace,Re=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Oe=E.get(G.envMap||Ne,Re),je=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Tt=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),De=!!q.morphAttributes.position,At=!!q.morphAttributes.normal,cn=!!q.morphAttributes.color;let Wt=Ss;G.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Wt=C.toneMapping);const Ht=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Nn=Ht!==void 0?Ht.length:0,ke=$e.get(G),zn=A.state.lights;if(ue===!0&&(Le===!0||w!==ie)){const Kt=w===ie&&G.id===Y;ee.setState(G,w,Kt)}let Pt=!1,ir=!1;G.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==zn.state.version||V.isBatchedMesh&&ke.batching===!1||!V.isBatchedMesh&&ke.batching===!0||V.isBatchedMesh&&ke.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&ke.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&ke.instancing===!1||!V.isInstancedMesh&&ke.instancing===!0||V.isSkinnedMesh&&ke.skinning===!1||!V.isSkinnedMesh&&ke.skinning===!0||V.isInstancedMesh&&ke.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&ke.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&ke.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&ke.instancingMorph===!1&&V.morphTexture!==null||ke.envMap!==Oe||G.fog===!0&&ke.fog!==Me||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ee.numPlanes||ke.numIntersection!==ee.numIntersection)||ke.vertexAlphas!==je||ke.vertexTangents!==Tt||ke.morphTargets!==De||ke.morphNormals!==At||ke.morphColors!==cn||ke.morphTargetsCount!==Nn||ke.numLightProbeGrids!==Fd(A.state.lightProbeGridArray)?Pt=!0:(ke.outputColorSpace!==_e||ke.toneMapping!==Wt)&&(ir=!0):(Pt=!0,ke.__version=G.version);let Dn=ke.currentProgram;(Pt===!0||ir===!0)&&(Dn=ir===!0?D1(G,k,V,_e,Wt):zo(G,k,V),F&&G.isNodeMaterial&&F.onUpdateProgram(G,Dn,ke));let ul=!1,Cs=!1,sr=!1;const Ct=Dn.getUniforms(),Rn=ke.uniforms;if(ve.useProgram(Dn.program)&&(ul=!0,Cs=!0,sr=!0),G.id!==Y&&(Y=G.id,Cs=!0),ul||ie!==w){ve.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ct.setValue(U,"projectionMatrix",w.projectionMatrix),Ct.setValue(U,"viewMatrix",w.matrixWorldInverse);const Sn=Ct.map.cameraPosition;Sn!==void 0&&Sn.setValue(U,tt.setFromMatrixPosition(w.matrixWorld)),Gt.logarithmicDepthBuffer&&Ct.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Ct.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),ie!==w&&(ie=w,Cs=!0,sr=!0)}if(ke.needsLights&&(zn.state.sunShadowMap.length>0&&Ct.setValue(U,"sunShadowMap",zn.state.sunShadowMap,Ke),zn.state.directionalShadowMap.length>0&&Ct.setValue(U,"directionalShadowMap",zn.state.directionalShadowMap,Ke),zn.state.spotShadowMap.length>0&&Ct.setValue(U,"spotShadowMap",zn.state.spotShadowMap,Ke),zn.state.pointShadowMap.length>0&&Ct.setValue(U,"pointShadowMap",zn.state.pointShadowMap,Ke)),V.isSkinnedMesh){Ct.setOptional(U,V,"bindMatrix"),Ct.setOptional(U,V,"bindMatrixInverse");const Kt=V.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),Ct.setValue(U,"boneTexture",Kt.boneTexture,Ke))}V.isBatchedMesh&&(Ct.setOptional(U,V,"batchingTexture"),Ct.setValue(U,"batchingTexture",V._matricesTexture,Ke),Ct.setOptional(U,V,"batchingIdTexture"),Ct.setValue(U,"batchingIdTexture",V._indirectTexture,Ke),Ct.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&Ct.setValue(U,"batchingColorTexture",V._colorsTexture,Ke));const Si=q.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&te.update(V,q,Dn),(Cs||ke.receiveShadow!==V.receiveShadow)&&(ke.receiveShadow=V.receiveShadow,Ct.setValue(U,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&k.environment!==null&&(Rn.envMapIntensity.value=k.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=RS()),Cs){if(Ct.setValue(U,"toneMappingExposure",C.toneMappingExposure),ke.needsLights&&U1(Rn,sr),Me&&G.fog===!0&&fe.refreshFogUniforms(Rn,Me),fe.refreshMaterialUniforms(Rn,G,we,Ve,A.state.transmissionRenderTarget[w.id]),ke.needsLights&&ke.numLightProbeGrids>0){const Kt=M;let Sn=0;for(const os of A.state.lightProbeGridArray)os.texture!==null&&(Kt.textures[Sn]=os.texture,Kt.min[Sn]=os.boundingBox.min,Kt.max[Sn]=os.boundingBox.max,Kt.resolution[Sn]=os.resolution,Sn++);for(const os in Kt)Kt[os].length=Sn;Rn.probesSH.value=Kt.textures,Rn.probesMin.value=Kt.min,Rn.probesMax.value=Kt.max,Rn.probesResolution.value=Kt.resolution}ic.upload(U,Bd(ke),Rn,Ke)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ic.upload(U,Bd(ke),Rn,Ke),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Ct.setValue(U,"center",V.center),Ct.setValue(U,"modelViewMatrix",V.modelViewMatrix),Ct.setValue(U,"normalMatrix",V.normalMatrix),Ct.setValue(U,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){const Kt=G.uniformsGroups;for(let Sn=0,os=Kt.length;Sn<os;Sn++){const Hd=Kt[Sn];ze.update(Hd,Dn),ze.bind(Hd,Dn)}}return Dn}function U1(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.sunLights.needsUpdate=k,w.sunLightShadows.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function O1(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(w,k,q){const G=$e.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),$e.get(w.texture).__webglTexture=k,$e.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){const q=$e.get(w);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,q=0){oe=w,K=k,X=q;let G=null,V=!1,Me=!1;if(w){const _e=$e.get(w);if(_e.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(U.FRAMEBUFFER,_e.__webglFramebuffer),re.copy(w.viewport),Pe.copy(w.scissor),qe=w.scissorTest,ve.viewport(re),ve.scissor(Pe),ve.setScissorTest(qe),Y=-1;return}else if(_e.__webglFramebuffer===void 0)Ke.setupRenderTarget(w);else if(_e.__hasExternalTextures)Ke.rebindTextures(w,$e.get(w.texture).__webglTexture,$e.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const je=w.depthTexture;if(_e.__boundDepthTexture!==je){if(je!==null&&$e.has(je)&&(w.width!==je.image.width||w.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(w)}}const Re=w.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(Me=!0);const Oe=$e.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Oe[k])?G=Oe[k][q]:G=Oe[k],V=!0):w.samples>0&&Ke.useMultisampledRTT(w)===!1?G=$e.get(w).__webglMultisampledFramebuffer:Array.isArray(Oe)?G=Oe[q]:G=Oe,re.copy(w.viewport),Pe.copy(w.scissor),qe=w.scissorTest}else re.copy(Ye).multiplyScalar(we).floor(),Pe.copy(ft).multiplyScalar(we).floor(),qe=xt;if(q!==0&&(G=Z),ve.bindFramebuffer(U.FRAMEBUFFER,G)&&ve.drawBuffers(w,G),ve.viewport(re),ve.scissor(Pe),ve.setScissorTest(qe),V){const _e=$e.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,_e.__webglTexture,q)}else if(Me){const _e=k;for(let Re=0;Re<w.textures.length;Re++){const Oe=$e.get(w.textures[Re]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Re,Oe.__webglTexture,q,_e)}}else if(w!==null&&q!==0){const _e=$e.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_e.__webglTexture,q)}Y=-1};function Gd(w){const k=$e.get(w);return(k.__readFormat!==w.format||k.__readType!==w.type)&&(k.__readFormat=w.format,k.__readType=w.type,k.__formatReadable=Gt.textureFormatReadable(w.format),k.__typeReadable=Gt.textureTypeReadable(w.type)),k}this.readRenderTargetPixels=function(w,k,q,G,V,Me,Ne,_e=0){if(!(w&&w.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=$e.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ne!==void 0&&(Re=Re[Ne],Array.isArray(Re)&&(Re=Re[0])),Re){ve.bindFramebuffer(U.FRAMEBUFFER,Re);try{const Oe=w.textures[_e],je=Oe.format,Tt=Oe.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+_e);const De=Gd(Oe);if(De.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-G&&q>=0&&q<=w.height-V&&U.readPixels(k,q,G,V,he.convert(je),he.convert(Tt),Me)}finally{const Oe=oe!==null?$e.get(oe).__webglFramebuffer:null;ve.bindFramebuffer(U.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(w,k,q,G,V,Me,Ne,_e=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=$e.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ne!==void 0&&(Re=Re[Ne],Array.isArray(Re)&&(Re=Re[0])),Re)if(k>=0&&k<=w.width-G&&q>=0&&q<=w.height-V){ve.bindFramebuffer(U.FRAMEBUFFER,Re);const Oe=w.textures[_e],je=Oe.format,Tt=Oe.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+_e);const De=Gd(Oe);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const At=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,At),U.bufferData(U.PIXEL_PACK_BUFFER,Me.byteLength,U.STREAM_READ),U.readPixels(k,q,G,V,he.convert(je),he.convert(Tt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);const cn=oe!==null?$e.get(oe).__webglFramebuffer:null;ve.bindFramebuffer(U.FRAMEBUFFER,cn);const Wt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await w_(U,Wt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,At),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Me),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(At),U.deleteSync(Wt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,q=0){const G=Math.pow(2,-q),V=Math.floor(w.image.width*G),Me=Math.floor(w.image.height*G),Ne=k!==null?k.x:0,_e=k!==null?k.y:0;Ke.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,Ne,_e,V,Me),ve.unbindTexture()},this.copyTextureToTexture=function(w,k,q=null,G=null,V=0,Me=0){let Ne,_e,Re,Oe,je,Tt,De,At,cn;const Wt=w.isCompressedTexture?w.mipmaps[Me]:w.image;if(q!==null)Ne=q.max.x-q.min.x,_e=q.max.y-q.min.y,Re=q.isBox3?q.max.z-q.min.z:1,Oe=q.min.x,je=q.min.y,Tt=q.isBox3?q.min.z:0;else{const Ct=Math.pow(2,-V);Ne=Math.floor(Wt.width*Ct),_e=Math.floor(Wt.height*Ct),w.isDataArrayTexture?Re=Wt.depth:w.isData3DTexture?Re=Math.floor(Wt.depth*Ct):Re=1,Oe=0,je=0,Tt=0}G!==null?(De=G.x,At=G.y,cn=G.z):(De=0,At=0,cn=0);const Ht=he.convert(k.format),Nn=he.convert(k.type);let ke;k.isData3DTexture?(Ke.setTexture3D(k,0),ke=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ke.setTexture2DArray(k,0),ke=U.TEXTURE_2D_ARRAY):(Ke.setTexture2D(k,0),ke=U.TEXTURE_2D),ve.activeTexture(U.TEXTURE0),ve.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),ve.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ve.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);const zn=ve.getParameter(U.UNPACK_ROW_LENGTH),Pt=ve.getParameter(U.UNPACK_IMAGE_HEIGHT),ir=ve.getParameter(U.UNPACK_SKIP_PIXELS),Dn=ve.getParameter(U.UNPACK_SKIP_ROWS),ul=ve.getParameter(U.UNPACK_SKIP_IMAGES);ve.pixelStorei(U.UNPACK_ROW_LENGTH,Wt.width),ve.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Wt.height),ve.pixelStorei(U.UNPACK_SKIP_PIXELS,Oe),ve.pixelStorei(U.UNPACK_SKIP_ROWS,je),ve.pixelStorei(U.UNPACK_SKIP_IMAGES,Tt);const Cs=w.isDataArrayTexture||w.isData3DTexture,sr=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){const Ct=$e.get(w),Rn=$e.get(k),Si=$e.get(Ct.__renderTarget),Kt=$e.get(Rn.__renderTarget);ve.bindFramebuffer(U.READ_FRAMEBUFFER,Si.__webglFramebuffer),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let Sn=0;Sn<Re;Sn++)Cs&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$e.get(w).__webglTexture,V,Tt+Sn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$e.get(k).__webglTexture,Me,cn+Sn)),U.blitFramebuffer(Oe,je,Oe+Ne,je+_e,De,At,De+Ne,At+_e,U.DEPTH_BUFFER_BIT,U.NEAREST);ve.bindFramebuffer(U.READ_FRAMEBUFFER,null),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||$e.has(w)){const Ct=$e.get(w),Rn=$e.get(k);ve.bindFramebuffer(U.READ_FRAMEBUFFER,N),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,$);for(let Si=0;Si<Re;Si++)Cs?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ct.__webglTexture,V,Tt+Si):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ct.__webglTexture,V),sr?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Rn.__webglTexture,Me,cn+Si):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Rn.__webglTexture,Me),V!==0?U.blitFramebuffer(Oe,je,Oe+Ne,je+_e,De,At,De+Ne,At+_e,U.COLOR_BUFFER_BIT,U.NEAREST):sr?U.copyTexSubImage3D(ke,Me,De,At,cn+Si,Oe,je,Ne,_e):U.copyTexSubImage2D(ke,Me,De,At,Oe,je,Ne,_e);ve.bindFramebuffer(U.READ_FRAMEBUFFER,null),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else sr?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(ke,Me,De,At,cn,Ne,_e,Re,Ht,Nn,Wt.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(ke,Me,De,At,cn,Ne,_e,Re,Ht,Wt.data):U.texSubImage3D(ke,Me,De,At,cn,Ne,_e,Re,Ht,Nn,Wt):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Me,De,At,Ne,_e,Ht,Nn,Wt.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Me,De,At,Wt.width,Wt.height,Ht,Wt.data):U.texSubImage2D(U.TEXTURE_2D,Me,De,At,Ne,_e,Ht,Nn,Wt);ve.pixelStorei(U.UNPACK_ROW_LENGTH,zn),ve.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Pt),ve.pixelStorei(U.UNPACK_SKIP_PIXELS,ir),ve.pixelStorei(U.UNPACK_SKIP_ROWS,Dn),ve.pixelStorei(U.UNPACK_SKIP_IMAGES,ul),Me===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&U.generateMipmap(ke),ve.unbindTexture()},this.initRenderTarget=function(w){$e.get(w).__webglFramebuffer===void 0&&Ke.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ke.setTextureCube(w,0):w.isData3DTexture?Ke.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ke.setTexture2DArray(w,0):Ke.setTexture2D(w,0),ve.unbindTexture()},this.resetState=function(){K=0,X=0,oe=null,ve.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}}function Gi(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new nn;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){const u=n[h];let f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0;const u=[];for(let f=0;f<n.length;++f){const d=n[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=h0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);const p=h0(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function h0(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new jt(o,t,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){const _=h.getComponent(f,p);a.setComponent(f+u,p,_)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function u0(n,e){if(e===f_)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Wu||e===Rm){let t=n.getIndex();if(t===null){const r=[],o=n.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,s=[];if(e===Wu)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function LS(n){const e=new Map,t=new Map,i=n.clone();return Mg(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Mg(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Mg(n.children[i],e.children[i],t)}class PS extends Io{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new US(t)}),this.register(function(t){return new OS(t)}),this.register(function(t){return new FS(t)}),this.register(function(t){return new qS(t)}),this.register(function(t){return new ZS(t)}),this.register(function(t){return new YS(t)}),this.register(function(t){return new zS(t)}),this.register(function(t){return new GS(t)}),this.register(function(t){return new HS(t)}),this.register(function(t){return new VS(t)}),this.register(function(t){return new kS(t)}),this.register(function(t){return new WS(t)}),this.register(function(t){return new BS(t)}),this.register(function(t){return new XS(t)}),this.register(function(t){return new $S(t)}),this.register(function(t){return new NS(t)}),this.register(function(t){return new f0(t,mt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new f0(t,mt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new KS(t)})}load(e,t,i,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=ya.extractUrlBase(e);o=ya.resolveURL(c,this.path)}else o=ya.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new og(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===yg){try{o[mt.KHR_BINARY_GLTF]=new QS(e)}catch(u){s&&s(u);return}r=JSON.parse(o[mt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new h3(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case mt.KHR_MATERIALS_UNLIT:o[u]=new DS;break;case mt.KHR_DRACO_MESH_COMPRESSION:o[u]=new JS(r,this.dracoLoader);break;case mt.KHR_TEXTURE_TRANSFORM:o[u]=new jS;break;case mt.KHR_MESH_QUANTIZATION:o[u]=new e3;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){const i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}}function IS(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function tn(n,e,t){const i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class NS{constructor(e){this.parser=e,this.name=mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){const r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let s=t.cache.get(i);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new W(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],di);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new lg(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new xv(h),c.distance=u;break;case"spot":c=new _v(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Xi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}}class DS{constructor(){this.name=mt.KHR_MATERIALS_UNLIT}getMaterialType(){return gn}extendParams(e,t,i){const s=[];e.color=new W(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],di),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,$t))}return Promise.all(s)}}class kS{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=tn(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class US{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Bi:null}extendMaterialParams(e,t){const i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(r,r)}return Promise.all(s)}}class OS{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Bi:null}extendMaterialParams(e,t){const i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}}class FS{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Bi:null}extendMaterialParams(e,t){const i=tn(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class BS{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Bi:null}extendMaterialParams(e,t){const i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}}class zS{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SHEEN}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Bi:null}extendMaterialParams(e,t){const i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];if(t.sheenColor=new W(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],di)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,$t)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}}class GS{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Bi:null}extendMaterialParams(e,t){const i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}}class HS{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_VOLUME}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Bi:null}extendMaterialParams(e,t){const i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const r=i.attenuationColor||[1,1,1];return t.attenuationColor=new W().setRGB(r[0],r[1],r[2],di),Promise.all(s)}}class VS{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IOR}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Bi:null}extendMaterialParams(e,t){const i=tn(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class WS{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Bi:null}extendMaterialParams(e,t){const i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const r=i.specularColorFactor||[1,1,1];return t.specularColor=new W().setRGB(r[0],r[1],r[2],di),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,$t)),Promise.all(s)}}class $S{constructor(e){this.parser=e,this.name=mt.EXT_MATERIALS_BUMP}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Bi:null}extendMaterialParams(e,t){const i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}}class XS{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Bi:null}extendMaterialParams(e,t){const i=tn(this.parser,e,this.name);if(i===null)return Promise.resolve();const s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}}class qS{constructor(e){this.parser=e,this.name=mt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class ZS{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let l=i.textureLoader;if(a.uri){const c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}}class YS{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let l=i.textureLoader;if(a.uri){const c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}}class f0{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}}class KS{constructor(e){this.name=mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const s=t.meshes[i.mesh];for(const c of s.primitives)if(c.mode!==_i.TRIANGLES&&c.mode!==_i.TRIANGLE_STRIP&&c.mode!==_i.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=i.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const p of u){const _=new Ge,m=new L,g=new pn,v=new L(1,1,1),y=new vo(p.geometry,p.material,f);for(let T=0;T<f;T++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,T),l.SCALE&&v.fromBufferAttribute(l.SCALE,T),y.setMatrixAt(T,_.compose(m,g,v));let M=null;for(const T in l)if(T==="_COLOR_0"){const A=l[T];y.instanceColor=new _o(A.array,A.itemSize,A.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(M===null){const x=y.geometry;M=new nn,M.name=x.name;for(const S in x.attributes)M.setAttribute(S,x.attributes[S]);for(const S in x.morphAttributes)M.morphAttributes[S]=x.morphAttributes[S];x.index!==null&&M.setIndex(x.index),M.morphTargetsRelative=x.morphTargetsRelative;for(const S of x.groups)M.addGroup(S.start,S.count,S.materialIndex);x.boundingBox!==null&&(M.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(M.boundingSphere=x.boundingSphere.clone()),M.drawRange.start=x.drawRange.start,M.drawRange.count=x.drawRange.count,M.userData=Object.assign({},x.userData),y.geometry=M}const A=l[T];M.setAttribute(T,new _o(A.array,A.itemSize,A.normalized))}Yt.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const yg="glTF",Ko=12,d0={JSON:1313821514,BIN:5130562};class QS{constructor(e){this.name=mt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ko),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==yg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Ko,r=new DataView(e,Ko);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===d0.JSON){const c=new Uint8Array(e,Ko+o,a);this.content=i.decode(c)}else if(l===d0.BIN){const c=Ko+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class JS{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=Ku[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=Ku[h]||h.toLowerCase();if(o[h]!==void 0){const f=i.accessors[e.attributes[h]],d=ro[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(const p in d.attributes){const _=d.attributes[p],m=l[p];m!==void 0&&(_.normalized=m)}u(d)},a,c,di,f)})})}}class jS{constructor(){this.name=mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class e3{constructor(){this.name=mt.KHR_MESH_QUANTIZATION}}class bg extends Co{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(i-t)/h,f=u*u,d=f*u,p=e*c,_=p-c,m=-2*d+3*f,g=d-f,v=1-m,y=g-f+u;for(let M=0;M!==a;M++){const T=o[_+M+a],A=o[_+M+l]*h,x=o[p+M+a],S=o[p+M]*h;r[M]=v*T+y*A+m*x+g*S}return r}}const t3=new pn;class n3 extends bg{interpolate_(e,t,i,s){const r=super.interpolate_(e,t,i,s);return t3.fromArray(r).normalize().toArray(r),r}}const _i={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ro={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},p0={9728:_n,9729:Pn,9984:ym,9985:Jl,9986:oa,9987:Ji},m0={33071:Qi,33648:gc,10497:Ar},Wh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ku={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ks={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},i3={CUBICSPLINE:void 0,LINEAR:ka,STEP:Da},$h={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function s3(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Zf({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ks})),n.DefaultMaterial}function cr(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Xi(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function r3(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);const o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(i){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;o.push(f)}if(s){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;a.push(f)}if(r){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function o3(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function a3(n){let e;const t=n.extensions&&n.extensions[mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xh(t.attributes):e=n.indices+":"+Xh(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Xh(n.targets[i]);return e}function Xh(n){let e="";const t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Qu(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function l3(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const c3=new Ge;class h3{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new IS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?(this.textureLoader=new No(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new yv(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new og(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return cr(r,a,s),Xi(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const s=i.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const s=e(t[i]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){const i=e+":"+t;let s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[mt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){i.load(ya.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){const t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=Wh[s.type],a=ro[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new jt(c,o,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Wh[s.type],c=ro[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let _,m;if(d&&d!==u){const g=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count;let y=t.cache.get(v);y||(_=new c(a,g*d,s.count*d/h),y=new i2(_,d/h),t.cache.add(v,y)),m=new kf(y,l,f%d/h,p)}else a===null?_=new c(s.count*l):_=new c(a,f,s.count*l),m=new jt(_,l,p);if(s.sparse!==void 0){const g=Wh.SCALAR,v=ro[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,T=new v(o[1],y,s.sparse.count*g),A=new c(o[2],M,s.sparse.count*l);a!==null&&(m=new jt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,S=T.length;x<S;x++){const P=T[x];if(m.setX(P,A[x*l]),l>=2&&m.setY(P,A[x*l+1]),l>=3&&m.setZ(P,A[x*l+2]),l>=4&&m.setW(P,A[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){const s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return h.magFilter=p0[f.magFilter]||Pn,h.minFilter=p0[f.minFilter]||Ji,h.wrapS=m0[f.wrapS]||Ar,h.wrapT=m0[f.wrapT]||Ar,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==_n&&h.minFilter!==Pn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const o=s.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=i.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(f){c=!0;const d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let _=d;t.isImageBitmapLoader===!0&&(_=function(m){const g=new vn(m);g.needsUpdate=!0,d(g)}),t.load(ya.resolveURL(f,r.path),_,void 0,p)})})}const u=h.then(function(f){return c===!0&&a.revokeObjectURL(l),Xi(f,o),f.userData.mimeType=o.mimeType||l3(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){const r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[mt.KHR_TEXTURE_TRANSFORM]){const a=i.extensions!==void 0?i.extensions[mt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[mt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+i.uuid;let l=this.cache.get(a);l||(l=new Hm,Oi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){const a="LineBasicMaterial:"+i.uuid;let l=this.cache.get(a);l||(l=new Gm,Oi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Zf}loadMaterial(e){const t=this,i=this.json,s=this.extensions,r=i.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[mt.KHR_MATERIALS_UNLIT]){const u=s[mt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new W(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],di),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,$t)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ci);const h=r.alphaMode||$h.OPAQUE;if(h===$h.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===$h.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==gn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new le(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==gn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==gn){const u=r.emissiveFactor;a.emissive=new W().setRGB(u[0],u[1],u[2],di)}return r.emissiveTexture!==void 0&&o!==gn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,$t)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),Xi(u,r),t.associations.set(u,{materials:e}),r.extensions&&cr(s,u,r),u})}createUniqueName(e){const t=Nt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return g0(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=a3(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[mt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=g0(new nn,c,t),c.mode===_i.TRIANGLE_STRIP?f=f.then(d=>u0(d,Rm)):c.mode===_i.TRIANGLE_FAN&&(f=f.then(d=>u0(d,Wu))),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?s3(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){const _=h[d],m=o[d];let g;const v=c[d];if(m.mode===_i.TRIANGLES||m.mode===_i.TRIANGLE_STRIP||m.mode===_i.TRIANGLE_FAN||m.mode===void 0){const y=r.isSkinnedMesh===!0,M=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");y&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=y&&M?new c2(_,v):new Et(_,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===_i.LINES)g=new d2(_,v);else if(m.mode===_i.LINE_STRIP)g=new Bf(_,v);else if(m.mode===_i.LINE_LOOP)g=new p2(_,v);else if(m.mode===_i.POINTS)g=new m2(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&o3(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Xi(g,r),m.extensions&&cr(s,g,m),t.assignFinalMaterial(g),u.push(g)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&cr(s,u[0],r),u[0];const f=new fi;r.extensions&&cr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t;const i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new ci(it.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new il(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Xi(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){const r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const f=new Ge;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Of(a,l)})}loadAnimation(e){const t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){const d=s.channels[u],p=s.samplers[d.sampler],_=d.target,m=_.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],p=u[2],_=u[3],m=u[4],g=[];for(let y=0,M=f.length;y<M;y++){const T=f[y],A=d[y],x=p[y],S=_[y],P=m[y];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();const C=i._createAnimationTracks(T,A,x,S,P);if(C)for(let D=0;D<C.length;D++)g.push(C[D])}const v=new $a(r,void 0,g);return Xi(v,s),v})}createNodeMesh(e){const t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){const o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){const t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(i.getDependency("node",a[c]));const l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,c3)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){const d=h.userData.pivot,p=u[0];h.pivot=new L().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new zm:c.length>1?h=new fi:c.length===1?h=c[0]:h=new Yt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Xi(h,r),r.extensions&&cr(i,h,r),r.matrix!==void 0){const u=new Ge;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],s=this,r=new fi;i.name&&(r.name=s.createUniqueName(i.name)),Xi(r,i),i.extensions&&cr(t,r,i);const o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){const f=l[h];f.parent!==null?r.add(LS(f)):r.add(f)}const c=h=>{const u=new Map;for(const[f,d]of s.associations)(f instanceof Oi||f instanceof vn)&&u.set(f,d);return h.traverse(f=>{const d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){const o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}ks[r.path]===ks.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(ks[r.path]){case ks.weights:h=Va;break;case ks.rotation:h=Wa;break;case ks.translation:case ks.scale:h=Ec;break;default:i.itemSize===1?h=Va:h=Ec;break}const u=s.interpolation!==void 0?i3[s.interpolation]:ka,f=this._getArrayFromAccessor(i);for(let d=0,p=l.length;d<p;d++){const _=new h(l[d]+"."+ks[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=Qu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const s=this instanceof Wa?n3:bg;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function u3(n,e,t){const i=e.attributes,s=new is;if(i.POSITION!==void 0){const a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){const h=Qu(ro[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new L,l=new L;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const _=Qu(ro[f.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;const o=new ss;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function g0(n,e,t){const i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(const o in i){const a=Ku[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){const o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return yt.workingColorSpace!==di&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${yt.workingColorSpace}" not supported.`),Xi(n,e),u3(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?r3(n,e.targets,t):n})}const Sg=""+new URL("luna-Dat4Ef9a.glb",import.meta.url).href,f3=""+new URL("luna-faces-CRXyAaOR.webp",import.meta.url).href,d3=""+new URL("ember-BD12DRq_.glb",import.meta.url).href,p3=""+new URL("ember-faces-BY_urhM0.webp",import.meta.url).href,m3=""+new URL("fern-BTArVjds.glb",import.meta.url).href,g3=""+new URL("fern-faces-C956DVQV.webp",import.meta.url).href,mr="#241129",_0="#c99a4a",wg="#7f5a1d",Gl="#ffe9a8",qh="#f3c25e",_s=(n,e,t,i,s=0)=>`<path transform="rotate(${s} ${n} ${e})" d="M${n} ${e-4*t}Q${n+t*.9} ${e-t*.9} ${n+4*t} ${e}Q${n+t*.9} ${e+t*.9} ${n} ${e+4*t}Q${n-t*.9} ${e+t*.9} ${n-4*t} ${e}Q${n-t*.9} ${e-t*.9} ${n} ${e-4*t}Z" fill="${i}" stroke="${mr}" stroke-width=".9"/>`,_3=`<svg viewBox="0 0 64 64" aria-hidden="true">
<defs>
<linearGradient id="luna-moon" x1="10" y1="6" x2="44" y2="56" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="${Gl}"/><stop offset=".55" stop-color="${qh}"/><stop offset="1" stop-color="${wg}"/>
</linearGradient>
<radialGradient id="luna-halo" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(26 30) scale(22)">
<stop offset="0" stop-color="#8a63c9" stop-opacity=".32"/><stop offset="1" stop-color="#8a63c9" stop-opacity="0"/>
</radialGradient>
</defs>
<circle cx="24" cy="36" r="22" fill="url(#luna-halo)"/>
<g transform="translate(3 9) scale(1.95)" stroke-linejoin="round">
<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" fill="url(#luna-moon)" stroke="${mr}" stroke-width="1.1"/>
<path d="M12.1 4.2A7 7 0 0 0 10.2 17.7 9 9 0 0 1 9.4 5 8.9 8.9 0 0 1 12.1 4.2Z" fill="${Gl}" opacity=".8"/>
</g>
${_s(48,12,5,Gl,-10)}
${_s(48,12,2.5,"#fff6da",-10)}
${_s(14,52,2.6,qh,8)}
${_s(52,34,1.8,Gl,16)}
${_s(11,14,1.4,qh,0)}
</svg>`,v3="#4a3417",Zh="#211725",v0="#9c2d1f",Hl="#ef7a2c",hr="#ffd872",x3="#ffb14d",M3=`<svg viewBox="0 0 64 64" aria-hidden="true">
<defs>
<radialGradient id="ember-blaze" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32 34) scale(27)">
<stop offset="0" stop-color="${hr}"/><stop offset=".45" stop-color="${Hl}"/><stop offset="1" stop-color="${v0}" stop-opacity="0"/>
</radialGradient>
<linearGradient id="ember-brass" x1="18" y1="20" x2="46" y2="54" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="${_0}"/><stop offset="1" stop-color="${v3}"/>
</linearGradient>
</defs>
<circle cx="32" cy="34" r="25" fill="url(#ember-blaze)"/>
<path d="M13 19C9 25 13 31 11 37C19 33 20 23 13 19Z" fill="${Hl}" stroke="${mr}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M14 23C12 27 14 31 13 35C17 32 18 25 14 23Z" fill="${hr}"/>
<path d="M51 19C55 25 51 31 53 37C45 33 44 23 51 19Z" fill="${Hl}" stroke="${mr}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M50 23C52 27 50 31 51 35C47 32 46 25 50 23Z" fill="${hr}"/>
<g stroke="${mr}" stroke-width="2.4" stroke-linejoin="round">
<path d="M24 24L21 20L24 17H40L43 20L40 24Z" fill="${Zh}"/>
<path d="M22 24H42L45 29L40 31H24L19 29Z" fill="url(#ember-brass)"/>
<path d="M24 31H40L38 48H26Z" fill="${Zh}"/>
<path d="M27 34H37L35.5 45H28.5Z" fill="${x3}" stroke="${v0}" stroke-width="1.4"/>
<path d="M24 48H40L38 54H26Z" fill="url(#ember-brass)"/>
<path d="M28 54H36L34 58H30Z" fill="${Zh}"/>
</g>
<path d="M30 36H34L33 43H31Z" fill="${hr}"/>
<path d="M32 5C29 10 35 13 32 18C37 15 36 9 32 5Z" fill="${Hl}" stroke="${mr}" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M32 9C31 12 34 13 33 16C35 14 35 11 32 9Z" fill="${hr}"/>
<circle cx="32" cy="12" r="2" fill="${_0}" stroke="${mr}" stroke-width="1.3"/>
${_s(50,14,2,hr,10)}
${_s(12,44,1.6,hr,-6)}
</svg>`,y3="#fdf6e4",b3="#e7d6ab",S3="#9c7a4a",Qo="#1c4d31",w3="#6fbf7f",T3=`<svg viewBox="0 0 64 64" aria-hidden="true">
<defs>
<linearGradient id="fern-petal" x1="18" y1="18" x2="40" y2="40" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="${b3}"/>
</linearGradient>
<linearGradient id="fern-leaf" x1="18" y1="28" x2="42" y2="58" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="${w3}"/><stop offset="1" stop-color="${Qo}"/>
</linearGradient>
<radialGradient id="fern-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(30 26) scale(22)">
<stop offset="0" stop-color="#ffe9c4" stop-opacity=".4"/><stop offset="1" stop-color="#ffe9c4" stop-opacity="0"/>
</radialGradient>
</defs>
<circle cx="30" cy="30" r="23" fill="url(#fern-glow)"/>
<path d="M28 54C20 59 9 62 6 61C11 58 13 51 12 44C11 36 16 29 23 30C30 31 32 39 27 44C24 47 20 46 20 42"
  fill="none" stroke="url(#fern-leaf)" stroke-width="3.6" stroke-linecap="round"/>
<path d="M18 42C14 45 8 46 4 43C9 44 14 41 17 37Z" fill="url(#fern-leaf)" stroke="${Qo}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M13 53C9 57 3 58 0 55C5 56 10 53 12 49Z" fill="url(#fern-leaf)" stroke="${Qo}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M30 11L28 6L25 9ZM30 11L32 5L35 9Z" fill="${Qo}" stroke="${Qo}" stroke-width="1.4" stroke-linejoin="round"/>
<g stroke="${S3}" stroke-width="2.1" stroke-linejoin="round">
<path d="M30 10C25 10 21 15 19 22C17 29 14 33 13 37C12 41 16 43 20 40C22 44 26 47 30 47C34 47 38 44 40 40C44 43 48 41 47 37C46 33 43 29 41 22C39 15 35 10 30 10Z" fill="url(#fern-petal)"/>
<path d="M13 37C18 35 24 34 30 34C36 34 42 35 47 37C44 40 38 43 34 43C33 43 32 41 30 41C28 41 27 43 26 43C22 43 16 40 13 37Z" fill="${y3}" opacity=".9"/>
<path d="M30 10V47M24 15C20 23 18 31 20 40M36 15C40 23 42 31 40 40" stroke-width="1" opacity=".6"/>
</g>
<path d="M13 37Q30 44 47 37" fill="none" stroke="${wg}" stroke-width=".9" opacity=".55"/>
${_s(47,13,1.9,"#fff4da",8)}
${_s(13,16,1.5,"#fff4da",-10)}
</svg>`,A3={luna:_3,ember:M3,fern:T3},E3=""+new URL("nightwood-DkpIQiZ4.webp",import.meta.url).href,R3=""+new URL("moonveil-BgGzUB1B.webp",import.meta.url).href,C3=""+new URL("heath-DAAL0Uxm.webp",import.meta.url).href,ha=2,Ju=56,x0=ha*Ju;function L3(n,e,t){n.position.set(Math.round(e/ha)*ha,0,Math.round(t/ha)*ha)}async function P3(){const n=new No,[e,t]=await Promise.all([n.loadAsync(R3),n.loadAsync(C3)]);e.colorSpace=t.colorSpace=$t,t.wrapS=t.wrapT=Ar;const i=new pi({uniforms:{sanctuary:{value:e},wilds:{value:t},daylight:{value:new L(1,1,1)},windowLight:{value:new L}},vertexShader:`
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
      }`}),s=new Et(new In(x0,x0,Ju,Ju),i);return s.rotation.x=-Math.PI/2,s}const I3=[[9.4,1.2],[11.2,11.4],[6.5,6.7],[-5.4,14.9],[-9.4,-1.8],[-12.5,-11.6],[-5.9,-7.1],[13.1,-12.2]],N3="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='384'%20height='600'%20viewBox='0%200%20384%20600'%3e%3cdefs%3e%3clinearGradient%20id='sky'%20x2='0'%20y2='1'%3e%3cstop%20stop-color='%23231d48'/%3e%3cstop%20offset='.41'%20stop-color='%23596392'/%3e%3cstop%20offset='.74'%20stop-color='%23826394'/%3e%3cstop%20offset='1'%20stop-color='%23e0a071'/%3e%3c/linearGradient%3e%3clinearGradient%20id='glass'%20x2='0'%20y2='1'%3e%3cstop%20stop-color='%238187d7'/%3e%3cstop%20offset='1'%20stop-color='%233a417e'/%3e%3c/linearGradient%3e%3cradialGradient%20id='light'%3e%3cstop%20stop-color='%23fbd49d'/%3e%3cstop%20offset='.25'%20stop-color='%23d3a3a1'/%3e%3cstop%20offset='.7'%20stop-color='%235e5b93'/%3e%3cstop%20offset='1'%20stop-color='%2323244b'/%3e%3c/radialGradient%3e%3cg%20id='lobe'%20stroke='%23262045'%20stroke-linejoin='round'%3e%3cpath%20d='M0%200Q-59%20-90%200%20-128Q59%20-90%200%200Z'%20fill='url(%23glass)'%20stroke-width='6'/%3e%3cpath%20d='M0%20-46L-19%20-88L0%20-118L19%20-88Z'%20fill='%239699d6'%20stroke-width='4'/%3e%3cpath%20d='M0%20-105L8%20-88L0%20-69L-8%20-88Z'%20fill='%23ffc887'%20stroke-width='2'/%3e%3cpath%20d='M29%20-108L36%20-142L49%20-102L31%20-69Z'%20fill='%238772a9'%20stroke-width='5'/%3e%3c/g%3e%3cg%20id='lightning'%20stroke='%23302046'%20stroke-width='6'%3e%3cpath%20d='M0%2014L36%20102L0%20205L-36%20102Z'%20fill='%23826195'/%3e%3cpath%20d='M0%2050L21%20102L0%20156L-21%20102Z'%20fill='%23b7798e'/%3e%3cpath%20d='M0%2066L6%2096L18%20102L6%20108L0%20136L-6%20108L-18%20102L-6%2096Z'%20fill='%23ffd78b'%20stroke='none'/%3e%3c/g%3e%3cg%20id='half'%20stroke='%2330243f'%20stroke-width='9'%20fill='none'%3e%3cpath%20d='M192%2040Q22%20129%2022%20293V600M192%202Q7%20111%207%20280V600'/%3e%3cpath%20d='M202%2070Q40%20139%2040%20282V600'%20stroke='%23cc9867'%20stroke-width='4'/%3e%3cpath%20d='M104%20218V600M42%20276L115%20377L192%20492M42%20398L115%20481L192%20563M40%20504L104%20579L165%20520L104%20458L42%20534'/%3e%3cpath%20d='M49%20207L80%20130L115%20203L78%20267Z'%20fill='%239d769e'/%3e%3cpath%20d='M81%20167L94%20202L81%20230L67%20201Z'%20fill='%23f8b667'%20stroke-width='4'/%3e%3cuse%20href='%23lightning'%20transform='translate(70%20365)%20scale(.82)'/%3e%3cuse%20href='%23lightning'%20transform='translate(149%20399)%20scale(.92)'/%3e%3c/g%3e%3c/defs%3e%3crect%20width='384'%20height='600'%20fill='url(%23sky)'/%3e%3cuse%20href='%23half'/%3e%3cuse%20href='%23half'%20transform='translate(384)%20scale(-1%201)'/%3e%3cpath%20d='M192%2015L238%2093L192%20151L146%2093Z'%20fill='%236866a6'%20stroke='%23211b3d'%20stroke-width='8'/%3e%3cpath%20d='M192%2036L201%2076L221%2088L201%2098L192%20137L183%2098L163%2088L183%2076Z'%20fill='%23ffdeae'/%3e%3cg%20transform='translate(192%20261)'%3e%3ccircle%20r='145'%20fill='%23191634'%20stroke='%23e0a160'%20stroke-width='6'/%3e%3ccircle%20r='137'%20fill='url(%23light)'%20stroke='%234d3a69'%20stroke-width='6'/%3e%3cuse%20href='%23lobe'/%3e%3cuse%20href='%23lobe'%20transform='rotate(30)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(60)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(90)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(120)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(150)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(180)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(210)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(240)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(270)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(300)'/%3e%3cuse%20href='%23lobe'%20transform='rotate(330)'/%3e%3ccircle%20r='63'%20fill='%23332052'%20stroke='%2316142c'%20stroke-width='9'/%3e%3ccircle%20r='57'%20fill='none'%20stroke='%23ce9d71'%20stroke-width='4'/%3e%3cpath%20d='M0%20-47A47%2047%200%201%200%2044%2018C-10%2046%20-48%20-18%200%20-47Z'%20fill='%23ffcc7b'/%3e%3cpath%20d='M21%20-40L27%20-20L45%20-13L27%20-8L21%2014L16%20-8L-2%20-13L16%20-20Z'%20fill='%23ffefad'/%3e%3c/g%3e%3cpath%20d='M192%20403V600M0%20583H384'%20stroke='%23302046'%20stroke-width='10'/%3e%3c/svg%3e",oo=18,{PI:on,sin:Ms,cos:ys,floor:yi}=Math;let Rt=Math.random;const li=on*2;function Tg(n){let e=n>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ag(n,e,t){let i=Math.imul(n,668265261)^Math.imul(e,374761393)^Math.imul(t,2654435769);return i=Math.imul(i^i>>>15,1|i),i^=i+Math.imul(i^i>>>7,61|i),(i^i>>>14)>>>0}const wr=["#8f82a8","#a397bb","#716789","#5d5471"],Eg=["#4a2f55","#3a2444","#5c3c66"],D3=["#f3c77a","#e8b25f","#f6d89a"],M0=["#d8d2c0","#c2bba6","#e4ddc8"],k3=["#e9d9b0","#d8c79a","#f0e3c0"],Xs="#554d6f",Pi="#342c50",Cc="#29203c",ao="#a36542";function qn(n){return n[yi(Rt()*n.length)]}function Ut(n,e){return n+(Rt()*2-1)*e}function Xt(n,e){const t=n.attributes.position.count,i=new Float32Array(t*3);for(let s=0;s<t;s++)e.toArray(i,s*3);return n.setAttribute("color",new jt(i,3)),n}function bt(n,e,t,i,s=0,r=0,o=0,a=1){const l=new Ge().makeScale(a,a,a).premultiply(new Ge().makeRotationZ(o)).premultiply(new Ge().makeRotationX(r)).premultiply(new Ge().makeRotationY(s)).premultiply(new Ge().makeTranslation(e,t,i));return n.applyMatrix4(l),n.computeVertexNormals(),n}function an(n){for(const t of n)if(!t.index){const i=new Uint16Array(t.attributes.position.count);for(let s=0;s<i.length;s++)i[s]=s;t.setIndex(new jt(i,1))}const e=Gi(n,!1);for(const t of n)t.dispose();return e}function U3(n,e,t){const s=new L,r=new Map;for(const o of e){o.computeBoundingBox(),o.boundingBox.getCenter(s);const a=`${Math.round(s.x/16)},${Math.round(s.z/16)}`,l=r.get(a);l?l.push(o):r.set(a,[o])}for(const o of r.values())n.add(new Et(o.length===1?o[0]:an(o),t))}function _r(n,e,t,i){return{halo:bt(new In(i,i),n,e,t,0,-on/4),core:bt(new In(i*.1,i*.18),n,e+i*.018,t,0,-on/4)}}function jf(n){const e=document.createElement("canvas");return e.width=e.height=n,[e,e.getContext("2d")]}function O3(){const[e,t]=jf(256),i=t.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);i.addColorStop(0,"#ffcb77bd"),i.addColorStop(.35,"#ed784144"),i.addColorStop(1,"#f3c77a00"),t.fillStyle=i,t.fillRect(0,0,256,256);const s=new zf(e);return s.colorSpace=$t,s}function F3(){const[n,e]=jf(128),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#ff9236"),t.addColorStop(.67,"#ffe89a"),t.addColorStop(1,"#ff954a"),e.fillStyle=t,e.beginPath(),e.moveTo(78,0),e.bezierCurveTo(70,35,-49,96,59,126),e.bezierCurveTo(141,117,93,49,78,0),e.fill();const i=new zf(n);return i.colorSpace=$t,i}function Vt(n,e,t,i,s,r,o){const a=new Qn(n,e,t);return a.translate(s,r,o),Xt(a,new W(i))}function Rg(n,e){const t=n/2,i=new Mo;i.moveTo(-t,0),i.lineTo(-t,e*.66),i.quadraticCurveTo(-t*.56,e*.68,-t*.56,e*.86),i.lineTo(0,e),i.lineTo(t*.56,e*.86),i.quadraticCurveTo(t*.56,e*.68,t,e*.66),i.lineTo(t,0),i.closePath();const s=new bo(i,{depth:n*.36,curveSegments:3,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1});s.translate(0,0,-n*.18);const r=n*.18+.035;return an([Xt(s,new W(qn(wr))),Vt(n+.1,e*.15,n*.57,Xs,0,e*.08,0),Vt(.064,.43*e,.016,Pi,0,.55*e,r),Vt(.46*n,.062,.016,Pi,0,.61*e,r)])}function Cg(n){const e=new Qn(.12,n,.1);e.translate(0,n/2,0);const t=new Qn(n*.52,.11,.1);t.translate(0,n*.72,0);const i=new Qn(.3,.1,.3);return i.translate(0,.05,0),an([e,t,i])}function ju(n){const i=new Jn(.07,.13,n*.82,4,1);i.rotateY(on/4),i.translate(0,n*.41,0);const s=new Es(.14/2*1.05,n*.18,4);s.rotateY(on/4),s.translate(0,n*.82+n*.09,0);const r=new Qn(.26*1.3,.1,.26*1.3);return r.translate(0,.05,0),an([i,s,r])}function B3(){const n=new Jn(.12,.16,.3,8);n.translate(0,.15,0);const e=new nl(.17,10,8);e.scale(1,1.25,1),e.translate(0,.47,0);const t=new Jn(.07,.1,.12,8);t.translate(0,.7,0);const i=new Es(.1,.12,8);return i.translate(0,.82,0),an([n,e,t,i])}function Lg(n){const e=new Qn(n,.12,n*.55);e.translate(0,.06,0);const t=new Qn(n*.92,.1,n*.5);return t.rotateY(Ut(0,.3)),t.translate(n*.18,.02,n*.08),an([Xt(e,new W(qn(wr))),Xt(t,new W(qn(Eg)))])}function Pg(){const n=new Wf(.11,1);n.scale(1,.85,1.1),n.translate(0,.1,0);const e=[Xt(n,new W(qn(M0)))];for(const t of[.55,-.55]){const i=new Gf(.02,.22,2,4);i.rotateX(on/2),i.rotateZ(t),i.translate(0,.03,0),e.push(Xt(i,new W(qn(M0))))}return an(e)}function ua(){const n=3+yi(Rt()*3),e=[];for(let t=0;t<n;t++){const i=Ut(.16,.06),s=Ut(.035,.012),r=li*t/n+Rt(),o=Ut(.07,.05),a=ys(r)*o,l=Ms(r)*o,c=new Jn(s*.85,s,i,6);c.translate(a,i/2,l),e.push(Xt(c,new W(qn(k3))));const h=new Es(s*.5,i*.22,5);h.translate(a,i+i*.1,l),e.push(Xt(h,new W(qn(D3))))}return an(e)}function ef(){const n=new Es(.37,.34,4,1,!1,on/4);n.translate(0,1.66,0);const e=new tr(.095);e.scale(1,1.9,1).translate(0,1.89,0);const t=[Vt(.63,.18,.63,Pi,0,.09,0),Vt(.45,.86,.45,Xs,0,.5,0),Vt(.58,.14,.58,"#786a85",0,.96,0),Vt(.45,.09,.45,Cc,0,1.07,0),Vt(.34,.39,.34,"#edaa52",0,1.3,0),Vt(.47,.08,.47,ao,0,1.49,0),Xt(n,new W(Pi)),Xt(e,new W("#db9853"))];for(const i of[-.17,.17])for(const s of[-.17,.17])t.push(Vt(.045,.4,.045,Cc,i,1.3,s));return an(t)}function z3(){const n=[Vt(4,.075,.09,Xs,0,.76,0),Vt(4,.12,.12,Pi,0,.25,0)];for(let e=-4;e<=4;e++){const t=.97+.21*(e/4)**2,i=new tr(.085);i.scale(1,1.84,1).translate(e*.389,t,0),n.push(Vt(.049,t,.05,Cc,e*.389,t*.5,0),Xt(i,new W(e%2?Xs:ao)))}return an(n)}function G3(n,e){const t=-oo-3.8,i=new Mo;i.moveTo(-2.3,0),i.lineTo(-2.3,3.18),i.quadraticCurveTo(-2.2,4.4,0,5.77),i.quadraticCurveTo(2.2,4.4,2.3,3.18),i.lineTo(2.3,0),i.lineTo(1.53,0),i.lineTo(1.53,2.7),i.quadraticCurveTo(1.53,4.17,0,5.02),i.quadraticCurveTo(-1.53,4.17,-1.53,2.7),i.lineTo(-1.53,0),i.closePath();const s=new bo(i,{curveSegments:6,depth:.7,bevelSize:.07,bevelThickness:.08,bevelSegments:1});e.push(bt(Xt(s,new W(Xs)),0,0,t));const r=new Xf(i,6);e.push(bt(Xt(r,new W("#837292")),0,0,t+.79));const o=new Et(new In(3.16,5.02),new gn({color:2760772}));o.position.set(0,2.55,t+.25),n.add(o),new No().load(N3,l=>{l.colorSpace=$t,o.material.color.set(12759246),o.material.map=l,o.material.needsUpdate=!0},void 0,l=>console.warn("Moonveil glass unavailable",l));for(let l=0;l<3;l++){const c=3.2-l*.32,h=2.76-l*.6,u=new Mo;u.moveTo(-c,0),u.lineTo(-c,-h+.68),u.lineTo(-c+.84,-h),u.lineTo(c-.84,-h),u.lineTo(c,-h+.68),u.lineTo(c,0),u.closePath();const f=new bo(u,{depth:.12,bevelSize:.035,bevelThickness:.03,bevelSegments:1});e.push(bt(Xt(f,new W("#766987")),0,.03+l*.17,t,0,-on/2));for(const d of[-1,1])e.push(Vt(.045,.01,.58,Pi,d*.89,.185+.17*l,t+h-.29))}for(const l of[-1,1]){const c=l*2.07,h=new Jn(.18,.48,3.35,4,1,!1,on/4),u=new Es(.22,.61,4,1,!1,on/4);e.push(Vt(.85,.48,.85,Pi,c,.37,t+.7),Vt(.71,2.73,.7,Xs,c,1.86,t+.7),Vt(.91,.23,.93,Pi,c,3.19,t+.7),Vt(.83,.08,.84,ao,c,3.33,t+.7),bt(Xt(h,new W("#776086")),c+l*.97,1.96,t+.74),bt(Xt(u,new W("#d59953")),c+l*.97,3.91,t+.74),Vt(.94,.36,.96,Pi,c+l*.97,.21,t+.74),Vt(1.06,.12,1.12,Xs,c+l*.97,.44,t+.74),Vt(.77,.065,.78,ao,c+l*.97,.54,t+.74),Vt(.42,.065,.46,ao,c+l*.97,2.11,t+.74));for(const f of[-.24,.24]){const d=new Jn(.12,.15,2.55,7);e.push(bt(Xt(d,new W("#a494ac")),c+f,1.86,t+1.11))}for(let f=0;f<6;f++){const d=Vt(.67,.11,.92,Pi,0,0,0),p=(f+.5)/6;e.push(bt(d,l*(2.3*(1-p*p)-.2*p*(1-p)),3.18+2.44*p+.15*p*p,t+.36,0,0,-l*Math.atan2(2.44+.3*p,4.2*p+.2)))}}const a=new tr(.28);a.scale(1,2,1),e.push(bt(Xt(a,new W("#ffd68e")),0,5.43,t+.8))}function H3(){const[n,e]=jf(128),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"#100c22ee"),t.addColorStop(.48,"#120b22bf"),t.addColorStop(1,"#100d2600"),e.fillStyle=t,e.fillRect(0,0,128,128);const i=new zf(n);return i.colorSpace=$t,i}function V3(){const n=Ut(1.5,.2),e=Ut(1.3,.15),t=Ut(1.7,.2),i=Vt(n,t,e,qn(wr),0,t/2,0),s=new Es(Math.max(n,e)*.78,.65,4,1,!1,on/4);s.scale(1,1,e/n),s.translate(0,t+.32,0);const r=new tr(.12);return r.scale(1,1.6,1).translate(0,t+.72,0),an([i,Xt(s,new W(qn(Eg))),Vt(n*.42,.55,.05,Cc,0,t*.42,e/2+.03),Vt(n*.9,.12,e*.3,Xs,0,.06,e/2+.2),Xt(r,new W(ao))])}function W3(){const n=[];for(let e=0;e<8;e++){const t=new In(1,1),i=t.attributes.uv;for(let s=0;s<i.count;s++){const r=i.getX(s);i.setXY(s,(e%4+r)/4,(1-yi(e/4)+i.getY(s))/2)}n.push(t)}return n}function $3(n,e,t,i,s,r,o){const a=n.clone(),l=new Ge().makeScale(o?-s:s,r,1).premultiply(new Ge().makeRotationX(-on/4)).premultiply(new Ge().makeTranslation(e,t,i));return a.applyMatrix4(l),a.computeVertexNormals(),a}function X3(n,e,t,i,s){const r=2+yi(Rt()*3);let o=-1;for(let a=0;a<r;a++){const l=Rt()*li,c=Ut(2.2,1.7),h=e+ys(l)*c,u=t+Ms(l)*c,f=Ut(5,1.6),d=f*Ut(1,.19),p=yi(Rt()*8),_=p===o?(p+1)%8:p;o=_;const m=Rt()<.5,g=f*(488/512-.5)*Math.SQRT1_2,v=$3(n.templates.treeSpecies[_],h,g,u-g,d,f,m),y=qn([13809362,9601980,6840975]);i.push({z:u,plane:Xt(v,new W(y))}),s.push(bt(n.templates.treeRoot.clone(),h+.08*f,.006,u-.09*f,.21,-on/2,0,f))}}function q3(){return{gravestones:Array.from({length:6},()=>Rg(Ut(.68,.12),Ut(.85,.14))),crosses:Array.from({length:5},()=>Xt(Cg(Ut(1.05,.22)),new W(qn(wr)))),slabs:Array.from({length:5},()=>Lg(Ut(.6,.12))),bones:Array.from({length:4},()=>Pg()),obelisks:Array.from({length:4},()=>Xt(ju(Ut(1.2,.22)),new W(qn(wr)))),tallObelisks:Array.from({length:4},()=>Xt(ju(Ut(1.7,.3)),new W(qn(wr)))),mausoleums:Array.from({length:4},()=>V3()),candles:Array.from({length:4},()=>ua()),lamp:ef(),iron:z3(),treeSpecies:W3(),treeRoot:new In(1,.56)}}let Ig=null;function y0(n){return{size:n,cache:new Map,pending:[]}}const vr=16,Bs=28,b0=40,S0=55,Z3=22,Y3=2,K3=1,Q3=oo+6,J3=oo+9,j3=4.2,ew=-28,tw=-16;function nw(n,e){return Math.hypot(n,e)<Q3?!0:Math.abs(n)<j3&&e>ew&&e<tw}function iw(n,e){return Math.hypot(n,e)<J3}function sw(n){n.traverse(e=>{e instanceof Et&&e.geometry.dispose()})}function w0(n,e,t,i,s,r){const o=Math.floor((e-i)/n.size),a=Math.floor((e+i)/n.size),l=Math.floor((t-s)/n.size),c=Math.floor((t+s)/n.size);n.pending.length=0;for(let u=o;u<=a;u++)for(let f=l;f<=c;f++){const d=`${u},${f}`;if(n.cache.has(d))continue;const p=(u+.5)*n.size-e,_=(f+.5)*n.size-t;n.pending.push({key:d,cx:u,cz:f,distance:p*p+_*_})}n.pending.sort((u,f)=>f.distance-u.distance);const h=Z3+n.size/2;for(const[u,f]of n.cache)Math.abs(f.x-e)<=i+h&&Math.abs(f.z-t)<=s+h||(r.remove(f.group),sw(f.group),n.cache.delete(u))}function T0(n,e,t,i){for(let s=0;s<t&&e.pending.length;s++){const{key:r,cx:o,cz:a}=e.pending.pop(),l=i(n,o,a);e.cache.set(r,{x:(o+.5)*e.size,z:(a+.5)*e.size,group:l}),n.group.add(l)}}function Ri(n){return n[yi(Rt()*n.length)]}function Ng(n,e,t,i){return bt(n.templates.treeRoot.clone(),e+i*.074,.009,t-i*.048,.26,-on/2,0,i)}function Dg(n,e,t){if(!t.length)return;const i=new Et(an(t),n.rootMaterial);i.renderOrder=-3,e.add(i)}function rw(n,e,t){const i=Rt;Rt=Tg(Ag(e,t,1));const s=new fi;try{const r=n.templates,o=e*vr,a=t*vr,l=[],c=[],h=[],u=[],f=1+yi(Rt()*3);for(let d=0;d<f;d++){const p=o+Rt()*vr,_=a+Rt()*vr;if(nw(p,_))continue;u.push(Ng(n,p,_,1.75));const m=Rt()*li,g=Ut(0,.15),v=Rt();if(v<.34?l.push(bt(Ri(r.gravestones).clone(),p,0,_,m,0,g)):v<.5?l.push(bt(Ri(r.crosses).clone(),p,0,_,m,0,g)):v<.68?l.push(bt(Ri(r.slabs).clone(),p,.02,_,m)):v<.84?l.push(bt(Ri(r.bones).clone(),p,.02,_,m)):l.push(bt(Ri(r.obelisks).clone(),p,0,_,m,0,g)),Rt()<.1){l.push(bt(Ri(r.candles).clone(),p+Ut(0,.4),.03,_+Ut(0,.4)));const y=_r(p,.26,_,.9);c.push(y.halo),h.push(y.core)}}Dg(n,s,u),l.length&&s.add(new Et(an(l),n.stoneMaterial)),c.length&&s.add(new Et(an(c),n.glowMaterial)),h.length&&s.add(new Et(an(h),n.coreMaterial))}finally{Rt=i}return s}function ow(n,e,t){const i=Rt;Rt=Tg(Ag(e,t,2));const s=new fi;try{if(Rt()>.67)return s;const r=n.templates,o=Bs*.2,a=e*Bs+o+Rt()*(Bs-o*2),l=t*Bs+o+Rt()*(Bs-o*2);if(iw(a,l))return s;const c=[],h=[],u=[],f=[],d=[],p=yi(Rt()*8);switch(p<5&&d.push(Ng(n,a,l,p===0?2.35:4.3)),p){case 0:{c.push(bt(r.lamp.clone(),a,0,l,Rt()*li)),c.push(bt(Ri(r.candles).clone(),a+Ut(0,.55),.03,l+Ut(0,.55)));const _=_r(a,1.35,l+.18,2.86);h.push(_.halo),u.push(_.core);break}case 1:c.push(bt(Ri(r.mausoleums).clone(),a,0,l,Rt()*li));break;case 2:for(let _=0;_<3;_++){const m=_/3*li+Rt(),g=Ut(1.1,.3);c.push(bt(Ri(r.tallObelisks).clone(),a+ys(m)*g,0,l+Ms(m)*g,Rt()*li))}break;case 3:{for(let m=0;m<4;m++){const g=m/4*li;c.push(bt(Ri(r.bones).clone(),a+ys(g)*.6,0,l+Ms(g)*.6,Rt()*li))}c.push(bt(Ri(r.candles).clone(),a,.03,l));const _=_r(a,.2,l,1.1);h.push(_.halo),u.push(_.core);break}case 4:{const _=Rt()*li,m=1.556,g=a+m*ys(_),v=l+m*Ms(_);c.push(bt(r.iron.clone(),a,0,l,_)),c.push(bt(r.iron.clone(),g+m*ys(_+on/2),0,v+m*Ms(_+on/2),_+on/2)),c.push(Vt(.55,.3,.55,Pi,a,.15,l));break}default:X3(n,a,l,f,d);break}if(c.length&&s.add(new Et(an(c),n.stoneMaterial)),h.length&&s.add(new Et(an(h),n.glowMaterial)),u.length&&s.add(new Et(an(u),n.coreMaterial)),f.length){const _=new Et(an(f.sort((m,g)=>m.z-g.z).map(m=>m.plane)),n.treeMaterial);_.renderOrder=-2,s.add(_)}Dg(n,s,d)}finally{Rt=i}return s}const A0=[{ground:new L(1,1,1),beams:new L,stone:new W(1,1,1)},{ground:new L(1.67,.81,.68),beams:new L(.027,.005,.001),stone:new W(1.38,.76,.65)},{ground:new L(.53,1.34,1.14),beams:new L(.001,.024,.027),stone:new W(.56,1.17,1.42)},{ground:new L(1.13,.57,.92),beams:new L(.02,.002,.037),stone:new W(1.1,.61,1.19)},{ground:new L(2.19,1.36,.91),beams:new L(.153,.064,.019),stone:new W(1.82,1.32,.97)}],kg=new W(12498386);function aw(n,e){if(n.light===e)return;n.light=e;const t=A0[yi(e)],i=A0[Math.ceil(e)],s=e-yi(e),r=n.backdrop.material.uniforms;r.daylight.value.lerpVectors(t.ground,i.ground,s),r.windowLight.value.lerpVectors(t.beams,i.beams,s);const o=n.chapelStone.color.copy(t.stone).lerp(i.stone,s);n.stoneMaterial.color.copy(o).multiply(kg),n.treeMaterial.color.copy(o)}let tf=1/0,nf=1/0;function lw(n,e,t){const i=Ig;if(!i)return;aw(i,t),L3(i.backdrop,n,e);const s=yi(n/(vr/2)),r=yi(e/(vr/2));(s!==tf||r!==nf)&&(tf=s,nf=r,w0(i.terrain,n,e,b0,S0,i.group),w0(i.landmarks,n,e,b0+Bs,S0+Bs,i.group)),T0(i,i.terrain,Y3,rw),T0(i,i.landmarks,K3,ow)}async function cw(){const n=new fi,e=await P3();n.add(e);const t=[],i=[],s=[];for(const[u,[f,d]]of I3.entries())for(let p=-1;p<=1;p++){const _=f+p*1.23,m=d+p*.24;if(p===0){const g=u%3,v=g===0?Cg(Ut(1.15,.12)):g===1?ju(Ut(1.3,.15)):B3();t.push(bt(Xt(v,new W(qn(wr))),_,0,m,-.3,0,Ut(0,.17)));const y=_r(_+.5,.28,m+.4,1.7);i.push(y.halo),s.push(y.core),t.push(bt(ua(),_+.5,.045,m+.4))}else Rt()<.3?t.push(bt(Lg(Ut(.62,.1)),_,.14,m,Ut(-.3,.45))):t.push(bt(Rg(.72,.9),_,0,m,-.3,0,Ut(0,.17)));t.push(bt(Xt(new Qn(.92,.14,.62),new W(qn([5392491,4602462]))),_,.07,m,-.3)),p!==0&&Rt()<.2&&t.push(bt(Pg(),_,.02,m+Ut(0,.3),Rt()*li))}for(const u of[-1,1]){for(const p of[-1,1]){const _=u*(oo-.2),m=-u*10+p*2.16;t.push(bt(ef(),_,0,m));const g=_r(_,1.35,m+.18,2.7);i.push(g.halo),s.push(g.core)}const f=2.86*u;t.push(bt(ef(),f,0,oo));const d=_r(f,1.35,oo+.18,2.7);i.push(d.halo),s.push(d.core)}G3(n,t);const r=O3(),o=F3();for(let u=0;u<5;u++){const f=-on/2+u*li/5,d=ys(f)*2.34,p=Ms(f)*2.34;t.push(bt(ua(),d,0,p));const _=_r(d,.05,p,.9);i.push(_.halo),s.push(_.core)}for(let u=0;u<6;u+=2){const f=-on/2+u*li/6-on/5,d=-10+ys(f)*1.08,p=9+Ms(f)*1.08;t.push(bt(ua(),d,0,p))}for(let u=0;u<4;u++){const f=u*on/2;t.push(bt(ua(),10+ys(f)*1.16,0,-9+Ms(f)*1.16))}const a=new Ac({vertexColors:!0});U3(n,t,a);const l=new Et(an(i),new gn({map:r,transparent:!0,opacity:.66,depthWrite:!1,blending:gr}));n.add(l);const c=new Et(an(s),new gn({map:o,transparent:!0,depthWrite:!1,blending:gr}));n.add(c);const h={group:n,backdrop:e,light:0,chapelStone:a,stoneMaterial:new Ac({vertexColors:!0,color:kg}),glowMaterial:new gn({map:r,transparent:!0,opacity:.66,depthWrite:!1,blending:gr}),coreMaterial:new gn({map:o,transparent:!0,depthWrite:!1,blending:gr}),treeMaterial:new gn({vertexColors:!0,transparent:!0,depthWrite:!1,visible:!1}),rootMaterial:new gn({map:H3(),transparent:!0,depthWrite:!1}),templates:q3(),terrain:y0(vr),landmarks:y0(Bs)};return Ig=h,tf=nf=1/0,new No().load(E3,u=>{u.colorSpace=$t,h.treeMaterial.map=u,h.treeMaterial.needsUpdate=!0,h.treeMaterial.visible=!0},void 0,u=>console.warn("Moonveil treeline unavailable",u)),n}const Lc=5.2,Vl=Lc/2,E0=512,Ug=new Ui(E0,E0,{colorSpace:$t}),Wl=new il(-Vl,Vl,Vl,-Vl,.1,120),Og=new pi({uniforms:{figure:{value:Ug.texture},pixel:{value:0},moon:{value:new W("#ffdb9b")}},vertexShader:`varying vec2 vUv;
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
      // At duel zoom a fixed texture offset can fall between adjacent screen pixels.
      float reach = max(0.005, pixel * 1.23);
      float top = texture2D(figure, vUv + vec2(.68, -.94) * reach).a;
      float edge = max(texture2D(figure, vUv + vec2(-.91, -.31) * reach).a,
                       texture2D(figure, vUv + vec2(0., .84) * reach).a);
      float rim = max(0.95 * top, 0.67 * edge) * (1. - s.a);
      float coverage = s.a + rim;
      if (coverage == 0.) discard;
      // Filtering the transparent target gives premultiplied linear color. Convert
      // to straight alpha before the canvas color transform and normal blending.
      gl_FragColor = vec4((s.rgb + moon * rim) / coverage, coverage);
      #include <colorspace_fragment>
    }`,transparent:!0,depthWrite:!1,depthTest:!1}),ji=new Et(new In(Lc,Lc),Og);ji.renderOrder=10;ji.frustumCulled=!1;function hw(n,e,t,i,s){ji.position.copy(i.position),ji.position.y+=1.35,Wl.quaternion.copy(t.quaternion),Wl.position.set(0,0,44).applyQuaternion(Wl.quaternion).add(ji.position),Og.uniforms.pixel.value=1/(s*Lc),n.setRenderTarget(Ug),n.setClearAlpha(0),n.render(e,Wl),n.setClearAlpha(1),n.setRenderTarget(null)}const Pc=1.34,Xa=1.45,qa=1.18,Kn=1.12,wo=.54,Ki=1.2,ed=.29,Fg=ed+.16,R0=2.4,eh=1.15,To=1.3,th=60,dn=[{name:"Briar Matriarch",health:1490,arrival:240,phases:[["charge"],["charge","slam"]],wheelCount:[0,0],wheelSpeed:[0,0],chargeReach:2.8,slamRadius:2.3,sealsName:"",chargeName:"Root charge",wheelName:"",slamName:"Bramble slam"},{name:"Ashen Marshal",health:3400,arrival:540,phases:[["slam","charge"],["wheel","slam","charge"]],wheelCount:[0,14],wheelSpeed:[0,5.6],chargeReach:3.6,slamRadius:2.8,sealsName:"",chargeName:"Marshal's charge",wheelName:"Ember volley",slamName:"Ground slam"},{name:"Veil Warden",health:5350,arrival:840,phases:[["seals"],["seals","wheel"],["wheel","seals","slam"]],wheelCount:[0,12,16],wheelSpeed:[0,5,5.8],chargeReach:0,slamRadius:3,sealsName:"Veil barrage",chargeName:"",wheelName:"Spirit wheel",slamName:"Warden's collapse"},{name:"Hollow King",health:8200,arrival:1140,phases:[["seals","charge"],["wheel","charge","seals"],["charge","wheel","seals","wheel"]],wheelCount:[18,14,18],wheelSpeed:[6.1,5.2,6.1],chargeReach:3.3,slamRadius:0,sealsName:"Royal barrage",chargeName:"Royal charge",wheelName:"Cinder wheel",slamName:""}],Jo=dn.map(n=>n.arrival);class C0{index=3;phase=1;transition=0;pattern="approach";age=0;casts=0;sequence=0;cooldown=1.6;hitByCharge=!1;seals=Array.from({length:6},()=>({x:0,z:0}));sealTime=0;sealBurst=-1/0;slamBurst=-1/0;slamX=0;slamZ=0;get slamRadius(){return dn[this.index].slamRadius}get name(){return dn[this.index].name}get maxHp(){return dn[this.index].health}embers=Array.from({length:18},()=>({x:0,z:0,vx:0,vz:0,active:!1}));lane={x:0,z:0,dx:0,dz:0};wheelAngle=0;wheelCount=0;start(e){this.index=e,this.phase=1,this.transition=0,this.wheelCount=0,this.sequence=0,this.cooldown=1.6,this.hitByCharge=!1,this.sealTime=0,this.sealBurst=this.slamBurst=-1/0,this.casts=0;for(const t of this.embers)t.active=!1;this.rest()}prepare(e,t,i,s){const r=dn[this.index];if(this.sequence++,this.pattern=s,this.casts++,this.age=0,e.launchX=e.x,e.launchZ=e.z,this.pattern==="seals"){this.sealTime=Xa;const o=Math.atan2(i-e.z,t-e.x);for(let a=0;a<this.seals.length;a++){const l=o+a*Math.PI/3;this.seals[a].x=t+(a?Math.cos(l)*3.9:0),this.seals[a].z=i+(a?Math.sin(l)*3.9:0)}}else if(this.pattern==="charge"){this.hitByCharge=!1;const o=this.lane;o.x=e.x,o.z=e.z;const a=Math.atan2(i-e.z,t-e.x);o.dx=t-e.x+Math.cos(a)*r.chargeReach,o.dz=i-e.z+Math.sin(a)*r.chargeReach}else if(this.pattern==="wheel"){const o=Math.atan2(i-e.z,t-e.x),a=r.wheelCount[this.phase-1];this.wheelAngle=o,this.wheelCount=a;const l=r.wheelSpeed[this.phase-1];for(let c=0;c<this.embers.length;c++){const h=this.embers[c];if(c>=a){h.active=!1;continue}const u=o+c*Math.PI*2/a;h.x=e.x,h.z=e.z,h.vx=Math.cos(u)*l,h.vz=Math.sin(u)*l,h.active=c!==2&&c!==a-2}}else this.slamX=e.x,this.slamZ=e.z}rest(){this.pattern="approach";const e=dn[this.index];this.cooldown=this.phase===e.phases.length?1.05:1.55,this.age=0}update(e,t,i,s,r){const o=dn[this.index],a=o.phases.length,l=e.hp/o.health;let c=a;for(let d=1;d<a;d++)if(l>(a-d)/a){c=d;break}if(this.phase!==c){this.phase=c,this.transition=eh,this.sequence=0,this.sealTime=0;for(const d of this.embers)d.active=!1;this.rest(),this.cooldown=.2}if(this.transition>0)return this.transition=Math.max(0,this.transition-s),null;this.age+=s;const h=t-e.x,u=i-e.z,f=Math.hypot(h,u);if(this.pattern==="approach"){this.cooldown-=s;const d=o.phases[this.phase-1],p=d[this.sequence%d.length],_=p==="slam",m=_?o.slamRadius*.66:3.15;if(f>m){const v=_?9.8:Math.min(11,2.6+Math.max(0,f-3.8)*2.65),y=Math.min(f-m,v*s)/f;e.x+=y*h,e.z+=y*u}const g=_?o.slamRadius*.9:6.1;this.cooldown<=0&&f<=g&&this.prepare(e,t,i,p)}else if(this.pattern==="seals"){if(this.sealTime=Math.max(0,Xa-this.age),!this.sealTime){this.sealBurst=r,this.rest();for(const d of this.seals)if((d.x-t)**2+(d.z-i)**2<Pc**2)return o.sealsName}}else if(this.pattern==="charge"){if(this.age<Kn)return null;const d=Math.min(1,(this.age-Kn)/wo),p=this.lane;return e.x=p.x+d*p.dx,e.z=p.z+d*p.dz,d===1&&this.rest(),!this.hitByCharge&&(e.x-t)**2+(e.z-i)**2<qa**2?(this.hitByCharge=!0,o.chargeName):null}else if(this.pattern==="slam"){if(this.age>=To&&(this.rest(),this.slamBurst=r,(this.slamX-t)**2+(this.slamZ-i)**2<o.slamRadius**2))return o.slamName}else if(this.age>=Ki){let d=!1;for(const p of this.embers)p.active&&(p.x+=p.vx*s,p.z+=p.vz*s,(p.x-t)**2+(p.z-i)**2<Fg**2&&(p.active=!1,d=!0));if(this.age>=Ki+2.46){for(const p of this.embers)p.active=!1;this.rest()}if(d)return o.wheelName}return f<qa?o.name:null}}const sc=new pi({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{distanceLeft:{value:0},radius:{value:qa},charge:{value:0},age:{value:0}},vertexShader:`varying vec2 lane;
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
    }`}),bs=new Et(new In(1,1).rotateX(-Math.PI/2),sc);bs.renderOrder=1;function uw(n){const{x:e,z:t,dx:i,dz:s}=n.lane,r=Math.max(0,(n.age-Kn)/wo),o=Math.hypot(i,s)*(1-r),a=(1+r)*.5;bs.position.set(e+i*a,.018,t+s*a),bs.rotation.y=-Math.atan2(s,i),bs.scale.set(o+2*qa,1,2*qa),sc.uniforms.distanceLeft.value=o,sc.uniforms.age.value=n.age,sc.uniforms.charge.value=Math.min(1,n.age/Kn)}const L0=.36,rc=new pi({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{windup:{value:0},impact:{value:0},danger:{value:0}},vertexShader:`varying vec2 stone;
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
      vec3 base = mix(vec3(.48,.013,.12), vec3(.95,.065,.12), tide);
      vec3 foil = mix(vec3(1.,.51,.19),vec3(1.,.95,.71), max(danger, windup));
      vec3 color = mix(base, foil, ink);
      float opacity = max(ink, .45 + .18 * tide + .11 * danger);
      if (impact > 0.) {
        float vein = abs(p.y - .03 - .035 * sin(23. * p.x) - .012 * sin(62. * p.x));
        float cracks = 1. - smoothstep(.005, .01+aa, vein);
        float edge = 1. - smoothstep(.02,.12,abs(r-impact));
        color = mix(vec3(1.,.27,.055),vec3(1.,.95,.71),max(edge,cracks));
        opacity = impact * max(max(rim,cracks),max(edge,.34*impact));
      }
      gl_FragColor = vec4(color, opacity * (1. - smoothstep(1.-aa,1.,r)));
    }`}),xr=new Et(new In(2,2).rotateX(-Math.PI/2),rc);xr.renderOrder=1;function fw(n){const{crown:e}=n,t=e.pattern==="slam"&&e.age<To,i=n.time-e.slamBurst;if(xr.visible=!!n.boss?.hp&&(t||i<L0),!xr.visible)return;const{slamX:s,slamZ:r,slamRadius:o}=e;xr.position.set(s,.018,r),xr.scale.set(o,1,o),rc.uniforms.windup.value=Math.min(1,e.age/To),rc.uniforms.impact.value=t?0:1-i/L0,rc.uniforms.danger.value=+((n.x-s)**2+(n.z-r)**2<o**2)}const Bg=new le,zg=new le,Gg={value:0},dw=new Ge,pw=new pi({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{player:{value:Bg},spin:{value:zg},charge:Gg,radius:{value:Pc}},vertexShader:`uniform vec2 player, spin;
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
    }`});class mw extends vo{constructor(e){super(new In(2*Pc,2*Pc).rotateX(-Math.PI/2),pw,e),this.visible=!1,this.frustumCulled=!1,this.renderOrder=1}frame(e){const{sealTime:t,seals:i}=e.crown;if(!t){this.visible=!1;return}if(!this.visible){for(let s=0;s<i.length;s++)this.setMatrixAt(s,dw.makeTranslation(i[s].x,.018,i[s].z));this.instanceMatrix.needsUpdate=!0,this.visible=!0}Gg.value=1-t/Xa,zg.set(Math.cos(t),Math.sin(t)),Bg.set(e.x,e.z)}}const gw="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='560'%20height='896'%20viewBox='0%200%20280%20448'%3e%3cdefs%3e%3clinearGradient%20id='rim'%20x1='0'%20y1='1'%20x2='0.65'%20y2='0'%3e%3cstop%20stop-color='%237c2940'/%3e%3cstop%20offset='.44'%20stop-color='%23ef8740'/%3e%3cstop%20offset='.6'%20stop-color='%23ffdf8c'/%3e%3cstop%20offset='.74'%20stop-color='%23cb5c35'/%3e%3cstop%20offset='.94'%20stop-color='%23ffdc7b'/%3e%3cstop%20offset='1'%20stop-color='%23ffffcf'/%3e%3c/linearGradient%3e%3clinearGradient%20id='ember'%20x1='0'%20y1='1'%20x2='.8'%20y2='0'%3e%3cstop%20stop-color='%23341438'/%3e%3cstop%20offset='.37'%20stop-color='%23851738'/%3e%3cstop%20offset='.73'%20stop-color='%23ff4b32'/%3e%3cstop%20offset='1'%20stop-color='%23ffbf55'/%3e%3c/linearGradient%3e%3clinearGradient%20id='wine'%20x1='0'%20y1='0'%20x2='0'%20y2='1'%3e%3cstop%20stop-color='%233e122b'/%3e%3cstop%20offset='.5'%20stop-color='%23aa1f3f'/%3e%3cstop%20offset='1'%20stop-color='%23fa5d35'/%3e%3c/linearGradient%3e%3cpath%20id='flare'%20d='M0-20Q2-2%2013%200%202%202%200%2020-2%202-13%200-2-2%200-20'/%3e%3c/defs%3e%3cg%20stroke-linejoin='round'%3e%3cpath%20fill='url(%23rim)'%20stroke='%2330102e'%20stroke-width='6'%20d='M26%20173Q141%20137%20154%2040L171%2079Q225%2058%20258%209Q254%2070%20209%20103L232%20104Q212%20147%20153%20158L165%20172Q110%20192%2041%20196Z'/%3e%3cpath%20fill='url(%23ember)'%20stroke='%235c1930'%20stroke-width='5'%20d='M68%20175Q143%20144%20167%2094Q207%2080%20243%2044Q219%2094%20173%20116L209%20114Q184%20148%20124%20155L137%20167Q111%20175%2068%20175Z'/%3e%3cpath%20d='M100%20160Q170%20125%20238%2049Q179%20128%20158%20132L180%20128Q159%20145%20100%20160'%20fill='%23ffb55c'/%3e%3cpath%20d='M150%2070L177%2099L157%20133L131%20110Z'%20fill='%23621632'%20stroke='url(%23rim)'%20stroke-width='7'/%3e%3cpath%20d='M152%2085L164%20100L156%20117L143%20108Z'%20fill='%23ff5251'/%3e%3cpath%20d='M152%2085L164%20100L148%20102Z'%20fill='%23fff7b2'/%3e%3cpath%20d='M244%2016Q237%2031%20215%2043L210%2032Q228%2029%20244%2016ZM250%2099L270%2069Q268%20100%20240%20122Z'%20fill='%23ffce70'/%3e%3cpath%20d='M197%20146Q213%20149%20229%20132Q210%20159%20184%20159Z'%20fill='%23ff743f'/%3e%3cuse%20href='%23flare'%20x='195'%20y='48'%20fill='%23fff3af'/%3e%3cg%20transform='translate(0%20224)'%3e%3cpath%20d='M26%2061Q153%2077%20261%2017Q241%2074%20165%2094L221%2095Q198%20125%20140%20122Q153%20138%20164%20140Q102%20151%2062%2094Z'%20fill='url(%23wine)'%20stroke='%23310d26'%20stroke-width='6'/%3e%3cpath%20d='M55%2067Q159%2080%20257%2021Q236%2071%20151%2093Q206%2074%20229%2048Q161%2084%2055%2082ZM124%20105L219%2096Q194%20123%20150%20119L184%20107Z'%20fill='url(%23rim)'/%3e%3cpath%20d='M105%2078Q142%20112%20197%2076Q180%20128%20155%20125Q123%20126%20105%2078Z'%20fill='%23571835'%20stroke='%23feb852'%20stroke-width='4'/%3e%3cpath%20d='M120%20102Q134%20142%20165%20148Q183%20135%20187%20103M164%20148V172'%20stroke='%23ffbb60'%20stroke-width='4'%20fill='none'/%3e%3cpath%20d='M164%20159L181%20179L165%20206L148%20179Z'%20fill='%23b21a45'%20stroke='%23ffba58'%20stroke-width='5'/%3e%3cpath%20d='M164%20159L174%20175L157%20183Z'%20fill='%23fff1a5'/%3e%3cuse%20href='%23flare'%20x='229'%20y='82'%20fill='%23ffe99f'/%3e%3cuse%20href='%23flare'%20x='144'%20y='101'%20fill='%23ffe481'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e",Cr=1200,Hg=2.5,Vg=1.37,nt=1/60,Hs=18,ri=384,oc=.29,ba=40,Jr=2.2,fa=90,Sa=30,_w=.32,P0=1.75,I0=3,N0=.22,sf=1.75,vw=6.4,xw=3.4,Mw=5.6,fn={slice:["Crescent Slice","Replace the third bolt with a wide, piercing slice.",1],volley:["Split Star","Add two angled shots to every bolt cast.",4],pierce:["Ghostlight","Each bolt passes through one more enemy.",5],ricochet:["Star Skip","Bolts jump to a nearby enemy after their last hit.",4],return:["Moonrise","Your slice returns to you, striking enemies again.",1],meteor:["Starfall","Every third cast marks the target’s ground for a delayed star strike.",1],eclipse:["Eclipse","Catch a returning slice to spin twin blades around you.",1],loom:["Star Loom","Bend volleys inward and chain lightning through the pack.",1],nova:["Supernova","Starfall pulls enemies in, then explodes a second time.",1],broadside:["Broadside","Add two angled shots to each twin volley.",4],cinder:["Cinder Rounds","Shots scorch nearby foes. +3 splash damage per rank.",5],keg:["Powder Keg","Firebombs leave burning ground. +3 damage per pulse.",5],hook:["Boarding Hook","Reel in a foe. Each rank hits harder and reels faster.",4],wildfire:["Wildfire","All shots spread fire. Flames burn hotter and longer.",1],maelstrom:["Maelstrom","Drag foes together, then detonate the hook.",1],seedling:["Wild Seeding","Fire two more seeds on the second cast.",4],thornlash:["Thornlash","Seeds pierce one more foe, planting blooms on hit.",5],overgrowth:["Overgrowth","Link blooms with thorns. +3 bloom damage per pulse.",5],tangle:["Tangle Vine","Pull foes into a ring of whips. Add two whips per rank.",4],wildwood:["Wildwood","Double the lifetime of blooms and their thorn links.",1],thicket:["Thicket","Your third cast also detonates every active bloom.",1],afterglow:["Afterglow","Also fire two stars behind you on the third cast per rank.",4],flashpoint:["Flashpoint","Firebombs explode in a wider circle. +9 blast damage per rank.",4],quickbloom:["Quickbloom","Blooms and thorn links pulse faster with every rank.",4],force:["Fervor","Add damage to every attack and spell.",8],magnet:["Lodestone","Pull crystals in from farther away.",4],boots:["Swift Step","Move 10% faster.",6],ward:["Ward","Restore 25 HP and block the next hit.",6]},D0=Object.keys(fn),xi={eclipse:["slice","return"],loom:["volley","pierce"],nova:["meteor","force"],wildfire:["cinder","keg"],maelstrom:["broadside","hook"],wildwood:["seedling","overgrowth"],thicket:["thornlash","tangle"]},Ic={luna:["eclipse","loom","nova"],ember:["wildfire","maelstrom"],fern:["wildwood","thicket"]},yw={luna:["slice","volley","pierce","ricochet","return","meteor"],ember:["broadside","cinder","keg","hook"],fern:["seedling","thornlash","overgrowth","tangle"]},Yh=["force","magnet","boots","ward"],bw={luna:"afterglow",ember:"flashpoint",fern:"quickbloom"},k0=18,U0={luna:"slice",ember:"hook",fern:"tangle"},O0={luna:"return",ember:"keg",fern:"thornlash"},td=12,rf=2.55,ac=1.28,of=4.45,Mr=1.18,Wg=.46,jo=.21,$g=28,Sw=Array.from({length:$g-1},(n,e)=>3+4*e+Math.floor(.7*e*e)),nd=96,id=3,sd=7,rd=8,od=9,ww=[sd,rd,od,id];function Yi(n){return n===id||n===sd||n===rd||n===od}const Nc=1.2,Xg=1.45,wa=.22,to=.72,qg=2.25,Ce=4,Ue=5,Xe=6,Dc=.83,kc=.72,ad=1.45,Zg=.68,Yg=.34,Uc=.57,af=1.1,$l=8.8,Xl=12,gs=[.39,.34,.61,1.05,.55,.42,.52,.95,1.15,.9],Tw=Math.max(...gs),Kg=.13,Qg=1.12,Jg=2,Aw=Qg*Jg-gs[1]-Kg,jg=Array.from({length:17},(n,e)=>e-8).filter(n=>Math.abs(n)>=Jg).map(n=>n*Qg),Ew=[18,12,60,dn[3].health,104,58,156,dn[0].health,dn[1].health,dn[2].health],Rw=[1.26,2.68,.91,0,2.04,1.58,1.2,0,0,0],Cw=["Wisp","Bat","Pumpkin knight","Hollow King","Briar ram","Thorn archer","Bell cantor",dn[0].name,dn[1].name,dn[2].name],Lw=[[32,Ce],[49,Ce],[65,Ue],[77,Ue,Ce],[96,Xe],[107,Ue,Ue],[123,Ce,Xe],[133,Ce,Ce],[151,Ue,Xe],[160,Ce,Ue],[171,Ce,Ce],[185,Ue,Ue,Xe],[195,Ce,Ue,Ce],[203,Xe,Ce],[215,Ce,Ue,Xe],[222,Ce,Ce],[309,Ce,Ce],[320,Ue],[334,Ce,Xe],[352,Ce,Ce],[366,Ue,Ue],[376,Ce],[393,Ce,Ue,Ce],[416,Xe],[422,Ue,Ce],[438,Ce,Ce],[449,Ue,Ue],[464,Ce,Ue],[478,Ce,Xe],[487,Ce,Ce,Ue],[503,Xe,Ce,Ue],[517,Ce,Ce],[524,Ue,Ue],[606,Xe,Ue],[622,Xe,Xe],[634,Ue,Ue],[649,Ce,Xe],[663,Xe,Ue,Xe],[674,Ue],[688,Xe,Xe],[696,Ce,Ue],[718,Xe,Ue],[729,Ue,Ue,Xe],[743,Ce,Ce],[758,Xe,Xe],[770,Ue,Xe],[783,Ue,Ce,Ue],[794,Xe,Xe],[808,Ue,Ue],[821,Ue,Xe,Xe],[905,Ce,Ue,Xe],[916,Ue,Ue],[927,Ce,Ce],[939,Ue,Xe,Ue],[952,Ce,Xe],[967,Xe,Xe,Ce],[978,Ue,Ce,Ce],[988,Ue,Ue],[1009,Ce,Ue,Xe],[1021,Ce,Ce],[1034,Xe,Xe,Ue],[1042,Ce,Ue],[1055,Ue,Ue,Xe],[1066,Xe,Ce,Ce],[1077,Ue,Xe],[1090,Ce,Ce,Xe],[1103,Ue,Ce],[1113,Xe,Ue,Ue],[1123,Ce,Ue,Xe]],Kh=[24,54,84,114,147,178,208,225,315,342,358,383,402,431,455,471,495,513,613,629,644,653,681,702,713,735,751,764,789,814,910,922,944,958,973,995,1014,1028,1048,1060,1071,1084,1096,1118],Qh=[12,15,25],e1=1.6,ds=Math.ceil(2*Hs/e1)+1,ql=Hs+14;function Wi(n,e){return Math.max(0,Math.min(ds-1,Math.floor((n-e+Hs)/e1)))}class Pw{x=0;z=0;kind=0;hp=0;hit=0;dying=0;pushX=0;pushZ=0;next=-1;warning=0;markX=0;markZ=0;launchX=0;launchZ=0;burst=-1/0;cooldown=0;flight=0;intent=0;dash=0;released=-1/0;silenced=-1/0;originX=0;originZ=0;aimX=0;aimZ=0}class Iw{trailX=new Float32Array(12);trailZ=new Float32Array(12);samples=0;retired=-1/0;heading=0;launchX=0;launchZ=0;anchored=!1;struck=new Uint8Array(ri);pierces=0;skips=0;returning=!1;guided=!1;woven=!1;flare=!1;seed=!1;conduct=!1;aimX=0;aimZ=0;x=0;z=0;angle=0;age=0;kind="bolt";id=0}class Nw{kind="bolt";count=1;angle=0;x=0;z=0;amount=0;age=1;killed=!1}function Jh(n,e,t){let i=n[0];for(const s of n){if(s.ticks===0&&(s.x-e)**2+(s.z-t)**2<.25)return;s.ticks>i.ticks&&(i=s)}i.x=e,i.z=t,i.ticks=0}class Dw{witch="luna";flare={x:0,z:0,age:1/0,radius:P0};blooms=Array.from({length:3},()=>({x:0,z:0,ticks:1/0}));kegs=Array.from({length:3},()=>({x:0,z:0,ticks:1/0}));hookCooldown=0;hook={x:0,z:0,toX:0,toZ:0,age:1/0};crystals=[];choices=[];ranks={slice:0,volley:0,pierce:0,ricochet:0,return:0,meteor:0,eclipse:0,loom:0,nova:0,broadside:0,cinder:0,keg:0,hook:0,wildfire:0,maelstrom:0,seedling:0,thornlash:0,overgrowth:0,tangle:0,wildwood:0,thicket:0,afterglow:0,flashpoint:0,quickbloom:0,force:0,magnet:0,boots:0,ward:0};evolution;evolvedAt=-1/0;focus;seenThisCycle=new Set;orbit={age:1/0,angle:0,x:0,z:0};cut=new Uint8Array(ri);links=Array.from({length:5},()=>({x:0,z:0,toX:0,toZ:0,age:1/0}));linked=new Uint8Array(ri);crown=new C0;nextChoice=0;boss;rush;chapter=1;slain=0;get bossArrival(){return Jo[this.chapter-1]}get bossMaxHp(){return dn[this.chapter-1].health}get currentBossName(){return dn[this.chapter-1].name}surge=0;flightDirection=0;flightGap=0;flightOrigin=0;flightWarning=0;nextSurge=0;nextCourt=0;nextIntent=0;thorns=Array.from({length:8},()=>({x:0,z:0,vx:0,vz:0,life:0}));signal=0;signalKind=0;introduction=0;introducedAt=-1/0;sweepTime=0;star={x:0,z:0,age:1/0,nova:!1};grace=0;triumph=0;lastWound="";lastCast;collected=0;hits=0;shields=0;level=1;xp=0;get required(){return Sw[this.level-1]??0}foes=Array.from({length:ri},()=>new Pw);shots=Array.from({length:Math.max(2*(2+2*fn.broadside[2]),2*(1+2*fn.volley[2])+2*fn.afterglow[2])},()=>new Iw);impacts=Array.from({length:96},()=>new Nw);heads=new Int16Array(ds*ds);impactIndex=0;serial=0;spawnCredit=0;target;seed=0;tick=0;hp=100;x=0;z=0;kills=0;hurt=0;angle=0;moving=!1;casting=!1;get time(){return this.tick*nt}get releaseIn(){return Qh[this.attack]-this.tick%ba}get attack(){return Math.floor(this.tick/ba)%3}get atDawn(){return this.rush!==void 0&&this.tick>=Cr*60}get ended(){return this.atDawn?this.triumph>=Hg:this.hp===0||this.tick>=Cr*60}clearGroundSpells(){this.flare.age=this.hook.age=1/0;for(const e of this.blooms)e.ticks=1/0;for(const e of this.kegs)e.ticks=1/0}reset(e,t="luna"){this.witch=t,this.clearGroundSpells(),this.hookCooldown=0,this.seed=e,this.star.nova=!1,this.focus=this.evolution=void 0,this.seenThisCycle.clear(),this.evolvedAt=-1/0,this.orbit.age=1/0;for(const i of this.links)i.age=1/0;this.boss=void 0,this.rush=void 0,this.chapter=1,this.slain=0,this.star.age=1/0,this.grace=0,this.nextChoice=0,this.triumph=0,this.crown=new C0,this.lastWound="",this.flightWarning=0,this.nextCourt=this.nextIntent=this.signal=this.signalKind=this.introduction=0,this.introducedAt=-1/0;for(const i of this.thorns)i.life=0;this.surge=this.nextSurge=this.sweepTime=0,this.lastCast=void 0,this.collected=this.hits=0,this.level=1,this.xp=this.shields=this.crystals.length=this.choices.length=0;for(const i of D0)this.ranks[i]=0;this.tick=this.x=this.z=this.kills=this.hurt=this.spawnCredit=0,this.hp=100,this.angle=0,this.moving=this.casting=!1,this.target=void 0;for(const i of this.foes)i.hp=i.dying=i.warning=i.intent=i.dash=0,i.burst=i.released=i.silenced=-1/0;for(const i of this.shots)i.id=i.samples=0,i.flare=i.seed=!1,i.retired=-1/0;for(const i of this.impacts)i.age=1;for(let i=0;i<8;i++)this.spawn(5.4+this.random()*3.5,(i+.3)*Math.PI/4)}random(){return this.seed=Math.imul(1664525,this.seed)+1013904223>>>0,this.seed/4294967296}levelUp(){if(this.tick<this.nextChoice||!this.required||this.xp<this.required||this.ended)return;this.xp-=this.required,this.level++,this.required||(this.crystals.length=this.xp=0);const e=yw[this.witch],t=bw[this.witch],i=D0.filter(r=>(Yh.includes(r)||e.includes(r)||this.level>=k0&&r===t)&&this.ranks[r]<fn[r][2]&&(r!=="return"||this.ranks.slice>0)&&(r!=="magnet"||this.level<$g&&this.time<Jo[3]-10));if(this.level===2&&i.includes(U0[this.witch])&&this.choices.push(...i.splice(i.indexOf(U0[this.witch]),1)),this.level===4&&i.includes(O0[this.witch])&&this.choices.push(...i.splice(i.indexOf(O0[this.witch]),1)),!this.evolution){if(this.level>=td)for(const r of Ic[this.witch])xi[r].every(o=>this.ranks[o]===fn[o][2])&&this.choices.push(r);this.focus&&this.choices.length<3&&i.includes(this.focus)&&this.choices.push(...i.splice(i.indexOf(this.focus),1))}this.level===k0&&this.choices.length<3&&this.choices.push(...i.splice(i.indexOf(t),1));let s=this.seenThisCycle.size?i.filter(r=>!this.seenThisCycle.has(r)):i;for(;i.length&&this.choices.length<3;){s.length||(this.seenThisCycle.clear(),s=i);let r=s;if(this.choices.length===2&&this.choices.every(a=>Yh.includes(a))){const a=i.filter(l=>!Yh.includes(l));a.length&&(r=a)}const o=r[Math.floor(this.random()*r.length)];if(i.splice(i.indexOf(o),1),s!==i){const a=s.indexOf(o);a!==-1&&s.splice(a,1)}this.evolution&&this.seenThisCycle.add(o),this.choices.push(o)}}choose(e){if(this.choices.includes(e)){if(this.ranks[e]++,this.focus=void 0,e in xi)this.evolution=e,this.evolvedAt=this.time;else if(!this.evolution)for(const t of Ic[this.witch]){const i=xi[t];i.includes(e)&&(this.focus=i.find(s=>this.ranks[s]<fn[s][2]))}this.grace=.45,e==="ward"&&(this.hp=Math.min(100,this.hp+25),this.shields++),this.choices.length=0,this.nextChoice=this.tick+9/nt}}collect(){const e=this.sweepTime>0?1/0:4+this.ranks.magnet*2;this.sweepTime=Math.max(0,this.sweepTime-nt);for(let t=this.crystals.length-1;t>=0;t--){const i=this.crystals[t],s=this.x-i.x,r=this.z-i.z,o=s*s+r*r;if(!(o>e*e))if(o<.25){this.xp+=i.value,this.collected++;const a=this.crystals.pop();t<this.crystals.length&&(this.crystals[t]=a)}else{const a=Math.min(1,this.sweepTime>0?Math.max(nt*2,nt*32/Math.sqrt(o)):nt*15/Math.sqrt(o));i.x+=s*a,i.z+=r*a}}this.levelUp()}hurtPlayer(e,t){this.grace>0||(this.shields?this.shields--:(this.hp=Math.max(0,this.hp-e),this.lastWound=t),this.hurt=.85)}spawn(e,t,i){const s=i!==void 0&&Yi(i),r=s?ri-1:this.foes.findIndex(kw);if(r===ri-1&&!s||r<0)return;const o=this.foes[r],a=this.random();o.kind=i??(this.time>38&&a<.14?2:this.time>14&&a>.76?1:0),s&&(this.boss=o),o.x=this.x+e*Math.sin(t),o.z=this.z+e*Math.cos(t),o.hp=Ew[o.kind],o.warning=0,o.burst=o.released=o.silenced=-1/0,o.intent=o.dash=0,o.cooldown=o.kind>=Ce&&o.kind<=Xe?.28:2,o.hit=o.pushX=o.pushZ=0;for(const l of this.shots)l.id&&(l.struck[r]=0);return o.flight=0,this.cut[r]=0,o}damage(e,t,i,s,r){if(Yi(e.kind)&&this.crown.transition>0)return;if(this.hits++,e.hp=Math.max(0,e.hp-t),e.hit=1,s&&(e.pushX=s*Math.sin(i),e.pushZ=s*Math.cos(i)),Yi(e.kind)&&e.hp){const a=this.impacts[(this.impactIndex+this.impacts.length-1)%this.impacts.length];if(a.age<=.075&&a.kind===r){a.amount+=t;return}}const o=this.impacts[(this.impactIndex+this.impacts.length-1)%this.impacts.length];if(r==="meteor"&&o.kind===r&&o.age===0)o.count++,o.killed||=!e.hp;else{const a=this.impacts[this.impactIndex++%this.impacts.length];a.age=0,a.count=1,a.x=r==="meteor"?this.star.x:e.x,a.z=r==="meteor"?this.star.z:e.z,a.amount=t,a.angle=i,a.kind=r,a.killed=!e.hp}if(!e.hp){if(e.dying=oc,e.kind===Xe&&e.intent>0&&(e.silenced=this.time),this.kills++,Yi(e.kind)){const a=this.chapter===4;this.slain|=1<<this.chapter-1,this.chapter=Math.min(4,this.chapter+1),this.crown.sealTime=0,this.crown.pattern="approach",this.boss=void 0,a?(this.rush={x:e.x,z:e.z,start:this.time,score:this.kills},this.hurt=0):(this.hp=Math.min(100,this.hp+15),this.required&&this.drop(e.x,e.z,20));return}this.required&&!this.rush&&this.drop(e.x,e.z,e.kind===Xe?5:e.kind===2||e.kind>=Ce?3:1)}}drop(e,t,i){let s=this.crystals.length>=nd?1/0:1.5625,r;for(const o of this.crystals){const a=(o.x-e)**2+(o.z-t)**2;a<s&&(r=o,s=a)}if(!r){this.crystals.push({x:e,z:t,value:i});return}r.value+=i,r.x+=(e-r.x)*i/r.value,r.z+=(t-r.z)*i/r.value}fire(e,t,i=0){const s=this.shots.find(Uw);s&&(s.id=++this.serial,s.struck.fill(0),s.skips=this.ranks.ricochet,s.returning=!1,s.woven=e==="bolt"&&this.evolution==="loom",s.flare=this.witch==="ember"&&i===0&&this.attack===2,s.seed=this.witch==="fern"&&this.attack===1,s.pierces=this.ranks.pierce+(s.seed?this.ranks.thornlash:0),s.guided=s.woven&&i<2&&!!this.target,s.conduct=s.woven&&i===0,s.guided&&this.target&&(s.aimX=this.target.x,s.aimZ=this.target.z),this.lastCast=e,s.age=0,s.kind=e,s.x=this.x,s.z=this.z,s.angle=t,s.samples=0,s.heading=t,s.anchored=!1)}redirect(e){let t=30.25,i;for(let s=0;s<ri;s++){const r=this.foes[s];if(!r.hp||e.struck[s])continue;const o=(r.x-e.x)**2+(r.z-e.z)**2;o<t&&(t=o,i=r)}return i?(e.skips--,e.angle=Math.atan2(i.x-e.x,i.z-e.z),!0):!1}lightning(e){this.linked.fill(0);let t=e;for(const i of this.links){let s=23.04,r=-1;for(let a=0;a<ri;a++){const l=this.foes[a];if(!l.hp||l===e||this.linked[a])continue;const c=(l.x-t.x)**2+(l.z-t.z)**2;c<s&&(r=a,s=c)}if(r<0)return;const o=this.foes[r];this.linked[r]=1,i.age=0,i.x=t.x,i.z=t.z,i.toX=o.x,i.toZ=o.z,this.damage(o,18+4*this.ranks.force,Math.atan2(o.x-t.x,o.z-t.z),3,"arc"),t=o}}spinBlades(){const e=this.orbit;if(e.age>=ac)return;const t=ac/2;e.age<t&&e.age+nt>=t&&this.cut.fill(0),e.age+=nt,e.angle+=nt*2*Math.PI/ac,e.x=rf*Math.sin(e.angle),e.z=rf*Math.cos(e.angle);for(let i=0;i<ri;i++){const s=this.foes[i];if(!s.hp||this.cut[i])continue;const r=s.x-this.x,o=s.z-this.z;if(r*r+o*o>25)continue;const a=(.97+gs[s.kind])**2;(r-e.x)**2+(o-e.z)**2>a&&(r+e.x)**2+(o+e.z)**2>a||(this.cut[i]=1,this.damage(s,28+4*this.ranks.force,Math.atan2(r,o),5,"slice"))}}get bloomDuration(){return this.evolution==="wildwood"?fa*2:fa}get bloomInterval(){return Sa-4*this.ranks.quickbloom}brambles(){const e=this.bloomDuration,t=this.bloomInterval,i=this.ranks.overgrowth;for(const s of this.blooms)if(s.ticks!==1/0){if(++s.ticks>=e){s.ticks=1/0;continue}if(s.ticks%t===t/2)for(const r of this.foes){if(!r.hp)continue;const o=r.x-s.x,a=r.z-s.z;o*o+a*a<=Jr*Jr&&this.damage(r,7+3*i+this.ranks.force,Math.atan2(o,a),0,"bloom")}}if(!(!i||this.tick%t!==0))for(let s=0;s<this.blooms.length;s++){const r=this.blooms[s];if(!(r.ticks>=e))for(let o=s+1;o<this.blooms.length;o++){const a=this.blooms[o];if(a.ticks>=e)continue;const l=a.x-r.x,c=a.z-r.z,h=l*l+c*c;if(!(h<.01))for(const u of this.foes){if(!u.hp)continue;const f=Math.max(0,Math.min(1,((u.x-r.x)*l+(u.z-r.z)*c)/h)),d=r.x+l*f,p=r.z+c*f,_=u.x-d,m=u.z-p;_*_+m*m<=.65*.65&&this.damage(u,6+this.ranks.force,Math.atan2(_,m),2,"bloom")}}}}get kegDuration(){return this.evolution==="wildfire"?fa*1.6:fa}hearth(){if(!this.ranks.keg)return;const e=this.evolution==="wildfire";for(const t of this.kegs)if(t.ticks!==1/0){if(++t.ticks>=this.kegDuration){t.ticks=1/0;continue}if(t.ticks%Sa===Sa/2)for(const i of this.foes){if(!i.hp)continue;const s=i.x-t.x,r=i.z-t.z;s*s+r*r<=sf*sf&&this.damage(i,(e?8:4)+3*this.ranks.keg+this.ranks.force,Math.atan2(s,r),0,"keg")}}}grapple(){const e=this.ranks.hook;if(!e||(this.hook.age<N0&&(this.hook.age+=nt,this.hook.age>=N0&&this.evolution==="maelstrom"&&this.blast(this.hook.toX,this.hook.toZ,I0,20+6*this.ranks.force)),this.hookCooldown-=nt,this.hookCooldown>0))return;let t=vw**2,i;for(const r of this.foes){if(!r.hp)continue;const o=(r.x-this.x)**2+(r.z-this.z)**2;o<t&&(t=o,i=r)}if(!i)return;this.hookCooldown=xw-(e-1)*.5,this.hook.x=this.x,this.hook.z=this.z,this.hook.toX=i.x,this.hook.toZ=i.z,this.hook.age=0;const s=this.evolution==="maelstrom";for(const r of this.foes){if(!r.hp)continue;const o=r.x-i.x,a=r.z-i.z;if(r!==i&&(!s||o*o+a*a>I0**2))continue;const l=s?Math.atan2(-o,-a):Math.atan2(this.x-r.x,this.z-r.z);this.damage(r,10+6*e+5*this.ranks.force,l,s&&i===r?0:9,"bolt")}}blast(e,t,i,s,r){this.flare.x=e,this.flare.z=t,this.flare.radius=i,this.flare.age=0;for(const o of this.foes){if(!o.hp||o===r)continue;const a=o.x-e,l=o.z-t;a*a+l*l<=i*i&&this.damage(o,s,Math.atan2(a,l),4,"bolt")}}advance(e){const t=e.kind==="slice";e.age+=nt;const i=e.samples++%e.trailX.length;e.trailX[i]=e.x,e.trailZ[i]=e.z;const s=t?1.32:.2;if(t&&this.ranks.return&&e.age>=.51){e.returning||(e.returning=!0,e.struck.fill(0));const h=this.x-e.x,u=this.z-e.z;if(h*h+u*u<.16){this.evolution==="eclipse"&&(this.orbit.age=0,this.orbit.angle=e.angle,this.cut.fill(0)),e.id=0;return}e.angle=Math.atan2(h,u)}if(e.guided&&e.age>.09&&e.age<.38){const h=e.aimX-e.x,u=e.aimZ-e.z,f=Math.atan2(h,u)-e.angle;Math.cos(f)>0?e.angle+=Math.max(-.087,Math.min(.087,Math.atan2(Math.sin(f),Math.cos(f)))):e.guided=!1}const r=e.angle-e.heading;e.heading+=Math.atan2(Math.sin(r),Math.cos(r))*(t?.36:1);const o=nt*(t&&!e.returning?13:20);e.x+=Math.sin(e.angle)*o,e.z+=Math.cos(e.angle)*o;const a=s+Tw,l=Wi(e.x+a,this.x),c=Wi(e.z+a,this.z);for(let h=Wi(e.z-a,this.z);h<=c;h++)for(let u=Wi(e.x-a,this.x);u<=l;u++){let f=this.heads[h*ds+u];for(;f!==-1;){const d=f,p=this.foes[d];if(f=p.next,!p.hp||e.struck[d])continue;const _=p.x-e.x,m=p.z-e.z,g=s+gs[p.kind];if(_*_+m*m>g*g)continue;e.struck[d]=1,e.guided=!1,e.conduct&&(e.conduct=!1,this.lightning(p));let v=(t?24:this.witch==="luna"?18:15)+8*this.ranks.force;if(e.seed&&Jh(this.blooms,p.x,p.z),e.flare){e.flare=!1,v+=12;const y=this.ranks.flashpoint;this.blast(p.x,p.z,P0+.45*y,18+2*this.ranks.force+9*y,p),this.ranks.keg&&Jh(this.kegs,p.x,p.z)}if(this.damage(p,v,e.angle,6,e.kind),this.witch==="ember"&&this.ranks.cinder&&e.kind==="bolt"){const y=1.2100000000000002;for(const M of this.foes){if(M===p||!M.hp)continue;const T=M.x-p.x,A=M.z-p.z;T*T+A*A>y||this.damage(M,3+3*this.ranks.cinder+2*this.ranks.force,Math.atan2(T,A),2,"bolt")}this.evolution==="wildfire"&&Jh(this.kegs,p.x,p.z)}if(!t){if(e.pierces>0){e.pierces--;continue}if(e.skips&&e.age<.94&&this.redirect(e))return;e.id=0;return}}}e.age>=(e.returning?1.52:.96)&&(e.id=0)}starfall(){const e=this.star,t=e.nova;if(e.age>(t?Mr:to)+.5)return;const i=e.age;e.age+=nt;const s=t&&e.age<to,r=t&&i<Mr&&e.age>=Mr;if(!(!s&&!r&&!(i<to&&e.age>=to)))for(const o of this.foes){if(!o.hp)continue;const a=o.x-e.x,l=o.z-e.z,c=a*a+l*l;s?!Yi(o.kind)&&!o.flight&&c<of**2&&(o.pushX=-a*1.9,o.pushZ=-l*1.9):c<=((r?of:qg)+gs[o.kind])**2&&this.damage(o,(r?26:42)+8*this.ranks.force,Math.atan2(a,l),10,"meteor")}}launchBats(){const e=this.flightDirection;for(const t of jg){const i=this.flightGap+t;if(Math.abs(i-this.z)>Hs)continue;const s=this.spawn(0,0,1);if(!s)break;s.x=this.flightOrigin,s.z=i,s.flight=e}}court(e,t){const i=Lw[this.nextCourt];if(!i||this.tick!==i[0]*60)return;this.nextCourt++;const s=Math.atan2(e,t)+(this.random()>.5?1:-1)*1.14;for(let r=1;r<i.length;r++){const o=i[r];let a=0;for(const h of this.foes)h.hp&&h.kind===o&&a++;if(a>=2)continue;const l=o>this.introduction,c=this.spawn(l?4.1:5.25,s+(r-1)*2.4,o);c&&l&&(c.cooldown=.1,this.introduction=o,this.introducedAt=this.time)}}arrows(){for(const e of this.thorns)e.life<=0||(e.x+=e.vx*nt,e.z+=e.vz*nt,e.life-=nt,Math.abs(e.x-this.x)>ql||Math.abs(e.z-this.z)>ql?e.life=0:(this.x-e.x)**2+(this.z-e.z)**2<Yg**2&&(e.life=0,this.hurt||this.hurtPlayer(9,"Thorn arrow")))}releaseIntent(e){if(e.released=this.time,e.kind===Ce)e.dash=Uc,e.cooldown=3.8;else if(e.kind===Ue){for(const t of this.thorns)if(!(t.life>0)){t.x=e.x,t.z=e.z,t.vx=(e.aimX-e.x)*$l/Xl,t.vz=(e.aimZ-e.z)*$l/Xl,t.life=Xl/$l;break}e.cooldown=3.15}else{for(let t=0;t<3;t++){const i=t*2*Math.PI/3,s=e.x+Math.sin(i)*af,r=e.z+Math.cos(i)*af;if((s-this.x)**2+(r-this.z)**2<2.25)continue;const o=this.spawn(0,0,0);if(!o)break;o.x=s,o.z=r}e.cooldown=5.2}}prepare(e,t,i,s){if(e.cooldown-=nt,e.intent>0){e.intent=Math.max(0,e.intent-nt),e.intent||this.releaseIntent(e);return}if(e.cooldown>0||this.time<this.nextIntent||this.flightWarning||this.time>=this.bossArrival-4||t<1.3||t>(e.kind===Xe?6:5.65))return;const r=this.time<90||e.kind===Xe?0:e.kind===Ce?Dc+.36:kc+t/$l,o=this.x+i*r-e.x,a=this.z+s*r-e.z,l=Math.sqrt(o*o+a*a);if(l<.6)return;const c=o/l,h=a/l,u=e.kind===Ce?Math.min(8.5,l+2.8):Xl;e.originX=e.x,e.originZ=e.z,e.aimX=e.x+c*u,e.aimZ=e.z+h*u,e.intent=e.kind===Ce?Dc:e.kind===Ue?kc:ad,this.nextIntent=this.time+.58,this.signalKind=e.kind,this.signal++}waves(e,t){if(this.rush){const h=this.time-this.rush.start;if(h>.6&&this.tick%12===0){const u=h*.88;for(let f=0;f<3;f++){const d=u+f*(Math.PI*2/3);this.spawn(7.8,d,0),this.tick%24===0&&this.spawn(10,-d,1)}}return}const i=this.chapter-1,s=Jo[i];if(!this.boss&&this.tick===s*60){this.clearGroundSpells();for(const h of this.foes)h.hp&&(h.hp=h.warning=h.intent=h.dash=0,h.dying=oc);for(const h of this.thorns)h.life=0;this.crystals.length=0;for(const h of this.impacts)h.age=1;this.hp=Math.min(100,this.hp+20),this.spawn(6.6,Math.PI,ww[i]),this.crown.start(i)}if(this.boss){this.boss.hp&&i<3&&this.time>=s+th&&(this.boss.hp=this.boss.warning=this.boss.intent=this.boss.dash=0,this.boss.dying=oc,this.crown.pattern="approach",this.boss=void 0,this.chapter=Math.min(4,this.chapter+1));return}this.arrows(),this.court(e,t);const r=s-10;if(this.tick===r*60&&(this.sweepTime=s-r),this.time>=r)return;if(this.surge=Math.max(0,this.surge-nt),this.flightWarning>0&&--this.flightWarning===0&&this.launchBats(),this.tick===Kh[this.nextSurge]*60)if(this.nextSurge++,this.nextSurge%2)this.flightWarning=60,this.flightDirection=e>0?-1:e<0||this.random()<.5?1:-1,this.flightGap=this.z+(this.random()>.5?2:-2),this.flightOrigin=this.x-this.flightDirection*8;else{this.surge=1.7;const h=10+4*(this.nextSurge/2-1),u=this.random()*Math.PI*2;for(let f=0;f<h;f++){const d=i===1&&f%8===0,p=i>=2&&f%(i===2?5:4)===0;this.spawn(d?8.2:p?10:9,u+f*Math.PI*2/h,d?2:p?1:0)}}const o=this.nextSurge?this.time-Kh[this.nextSurge-1]:1/0;this.nextSurge&&this.tick===(Kh[this.nextSurge-1]+5)*60&&(this.sweepTime=2.5);const a=s-this.time,l=o>=5&&o<10||a>95&&a<=103,c=1.2+6.4*this.time/Jo[3];for(this.spawnCredit+=nt*c*(l?.22:1);this.spawnCredit>=1;)this.spawnCredit--,this.spawn(8+this.random()*6,this.random()*Math.PI*2)}steer(e,t,i,s,r){const o=this.x-e.x,a=this.z-e.z,l=Math.sqrt(o*o+a*a)||.001;if(Yi(e.kind)){const v=this.crown.update(e,this.x,this.z,nt,this.time);v&&!this.hurt&&this.hurtPlayer(12,v);const y=Wi(e.z,this.z)*ds+Wi(e.x,this.x);return e.next=this.heads[y],this.heads[y]=t,l}if(l>ql)return e.hp=0,1/0;if(this.rush&&l<Vg+gs[e.kind])return this.damage(e,e.hp,Math.atan2(-o,-a),6,"arc"),1/0;e.kind>=Ce&&this.prepare(e,l,s,r);const c=e.warning>Nc-wa,h=e.kind===Ue?4.25:e.kind===Xe?3.8:0;let u=c||l<h?0:Rw[e.kind]*i/l;if(this.witch==="fern"&&u){for(const v of this.blooms)if(v.ticks<this.bloomDuration&&(e.x-v.x)**2+(e.z-v.z)**2<=Jr**2){u*=_w;break}}let f=o*u+e.pushX,d=a*u+e.pushZ;const p=Wi(e.x,this.x),_=Wi(e.z,this.z);for(let v=Math.max(0,_-1);v<=Math.min(ds-1,_+1);v++)for(let y=Math.max(0,p-1);y<=Math.min(ds-1,p+1);y++){let M=this.heads[v*ds+y];for(;M!==-1;){const T=this.foes[M];M=T.next;const A=e.x-T.x,x=e.z-T.z,S=gs[e.kind]+gs[T.kind]+.18,P=A*A+x*x;if(P>=S*S)continue;const C=14*(S/Math.sqrt(P+1e-4)-1);f+=A*C,d+=x*C,T.pushX-=A*C*.13,T.pushZ-=x*C*.13}}const m=e.dash>0;if(m){e.dash=Math.max(0,e.dash-nt);const v=1-e.dash/Uc;e.x=e.originX+(e.aimX-e.originX)*v,e.z=e.originZ+(e.aimZ-e.originZ)*v,!this.hurt&&(this.x-e.x)**2+(this.z-e.z)**2<Zg**2&&this.hurtPlayer(13,"Briar charge")}else if(e.intent)e.pushX=e.pushZ=0;else if(e.flight){if(e.x+=e.flight*nt*6.4,Math.abs(e.x-this.x)>ql)return e.hp=0,1/0}else e.x+=f*nt,e.z+=d*nt;const g=Wi(e.z,this.z)*ds+Wi(e.x,this.x);if(e.next=this.heads[g],this.heads[g]=t,c&&(e.launchX=e.x,e.launchZ=e.z),e.kind===2){if(e.cooldown-=nt,e.warning>0)e.warning=Math.max(0,e.warning-nt),e.warning||(e.burst=this.time),!e.warning&&!this.hurt&&(this.x-e.markX)**2+(this.z-e.markZ)**2<Xg**2&&this.hurtPlayer(12,"Pumpkin bomb");else if(l<7&&e.cooldown<=0){const v=this.time>90&&t%3===1?1.05:0;e.markX=this.x+s*v,e.markZ=this.z+r*v,e.launchX=e.x,e.launchZ=e.z,e.warning=Nc,e.cooldown=6}}return!m&&!this.hurt&&l<Kg+gs[e.kind]&&(this.hurtPlayer(e.kind===2?7:4,e.flight?"Bat flight":Cw[e.kind]),e.pushX=-o/l*14,e.pushZ=-a/l*14),l}update(e,t){if(this.ended||this.choices.length)return;if(this.atDawn){this.triumph+=nt,this.lastCast=void 0;for(const h of this.impacts)h.age<1&&(h.age+=nt);return}this.moving=e*e+t*t>.001;const i=Mw*(1+.1*this.ranks.boots),s=e*i,r=t*i;this.x+=s*nt,this.z+=r*nt,this.hurt=Math.max(0,this.hurt-nt),this.grace=Math.max(0,this.grace-nt),this.lastCast=void 0,this.waves(s,r),this.flare.age<1&&(this.flare.age+=nt);for(const h of this.links)h.age<Wg&&(h.age+=nt);const o=this.time/Jo[3];for(const h of this.impacts)h.age<1&&(h.age+=nt);this.heads.fill(-1);let a=12,l;for(let h=0;h<ri;h++){const u=this.foes[h];if(!u.hp&&!u.dying)continue;if(u.hit=Math.max(0,u.hit-nt*6),u.pushX*=.87,u.pushZ*=.87,u.dying){u.dying=Math.max(0,u.dying-nt),u.x+=u.pushX*nt,u.z+=u.pushZ*nt;continue}const f=this.steer(u,h,1+o*.62,s,r),d=u.kind===Xe&&u.intent>0&&f<4?f*.37:f;d<a&&(a=d,l=u)}const c=this.tick%ba;if(c||(this.target=l,this.casting=!!l),this.casting&&c<=Qh[this.attack]){if(this.target?.hp||(this.target=l),this.target&&(this.angle=Math.atan2(this.target.x-this.x,this.target.z-this.z)),c===Qh[this.attack]){if(this.attack===2&&this.witch==="luna"&&this.ranks.meteor&&this.target&&(this.star.x=this.target.x,this.star.z=this.target.z,this.star.age=0,this.star.nova=this.evolution==="nova"),this.attack===2)for(let h=0;h<this.ranks.afterglow;h++){const u=(h+.5)*jo*1.5;this.fire("bolt",this.angle+Math.PI+u,h+2),this.fire("bolt",this.angle+Math.PI-u,h+2)}if(this.attack===2&&this.witch==="fern")if(this.ranks.tangle){for(const u of this.foes){if(!u.hp)continue;const f=u.x-this.x,d=u.z-this.z,p=f*f+d*d;p>16||p<.04||(u.pushX-=f*2.6,u.pushZ-=d*2.6)}const h=2+2*this.ranks.tangle;for(let u=0;u<h;u++)this.fire("slice",this.angle+u*Math.PI*2/h);if(this.evolution==="thicket"){for(const u of this.blooms)if(!(u.ticks>=this.bloomDuration))for(const f of this.foes){if(!f.hp)continue;const d=f.x-u.x,p=f.z-u.z;d*d+p*p<=Jr*Jr&&this.damage(f,22+3*this.ranks.force,Math.atan2(d,p),4,"bloom")}}}else this.fire("slice",this.angle);else if(this.attack===2&&this.witch==="luna"&&this.ranks.slice)this.fire("slice",this.angle);else if(this.attack===2&&this.witch==="ember")this.fire("bolt",this.angle);else if(this.witch==="ember"){this.fire("bolt",this.angle-.075),this.fire("bolt",this.angle+.075,1);for(let h=1;h<=this.ranks.broadside;h++)this.fire("bolt",this.angle-jo*(h+1),h+1),this.fire("bolt",this.angle+jo*(h+1),h+1)}else{this.fire("bolt",this.angle);const h=this.witch==="fern"&&this.attack===1?this.ranks.seedling:this.ranks.volley;for(let u=1;u<=h;u++)this.fire("bolt",this.angle-jo*u,u),this.fire("bolt",this.angle+jo*u,u)}}}else!this.casting&&this.moving&&(this.angle=Math.atan2(e,t));if(this.hp){this.witch==="fern"?this.brambles():this.witch==="ember"&&(this.hearth(),this.grapple());for(const h of this.shots)h.id&&(this.advance(h),h.id||(h.retired=this.time));this.starfall(),this.spinBlades()}this.tick++,this.atDawn?this.casting=this.moving=!1:this.required&&!this.boss&&!this.rush&&this.collect()}}function kw(n){return!n.hp&&!n.dying}function Uw(n){return!n.id}const ld=new W(2762320),Ow=new W(11444966),F0=new W(6963054),Yn=new W(15777888),mi=new W(16770720),Za=new W(15524560),ea=new W(6637186),Fw=new W(14574734),t1=new W(14254635),lc=new W(11887388),lo=new W(3352632),Bw=new L(0,1,0);function B(n,e,t,i=0,s=0,r=[0,0,0]){const o=n.clone();o.applyMatrix4(e);const a=o.attributes.position.count,l=new Float32Array(a*3),c=new Float32Array(a),h=new Float32Array(a),u=new Float32Array(a*3),f=n.attributes.position;for(let d=0;d<a;d++)l[d*3]=t.r,l[d*3+1]=t.g,l[d*3+2]=t.b,c[d]=i,h[d]=typeof s=="function"?s(f.getX(d),f.getY(d),f.getZ(d)):s,u[d*3]=r[0],u[d*3+1]=r[1],u[d*3+2]=r[2];return o.setAttribute("color",new jt(l,3)),o.setAttribute("glow",new jt(c,1)),o.setAttribute("flexWeight",new jt(h,1)),o.setAttribute("flexAxis",new jt(u,3)),o.attributes.normal||o.computeVertexNormals(),o}const cc=new Ge,yr=new pn,Ii=new Mi,Ni=new L,$n=new L;function O(n,e,t,i=0,s=0,r=0,o=1,a=o,l=o){return Ii.set(i,s,r),yr.setFromEuler(Ii),Ni.set(n,e,t),$n.set(o,a,l),cc.compose(Ni,yr,$n)}const gt=new nl(1,8,6),en=new nl(1,6,4),Tn=new Es(1,1,8),Qt=new Jn(1,1,1,8),En=new Qn(1,1,1),ht=new tr(1);ht.setIndex(Array.from({length:ht.attributes.position.count},(n,e)=>e));function zw(){const n=[],e=new W(9014757);n.push(B(gt,O(0,1.04,0,0,0,0,.47,.46,.44),e)),n.push(B(gt,O(0,1.06,.24,-.38,0,0,.38,.345,.28),ld)),n.push(B(Qt,O(0,.61,0,0,0,0,.345,.53,.32),e)),n.push(B(Tn,O(0,1.49,-.04,-.45,0,.22,.28,.37,.28),e)),n.push(B(En,O(-.05,1.68,-.12,.6,0,.75,.13,.13,.13),Yn,1)),n.push(B(en,O(0,.76,.38,0,0,0,.074,.09,.065),Yn,.4));for(const t of[-1,1])n.push(B(en,O(.143*t,1.15,.49,0,0,0,.062,.109,.052),mi,1)),n.push(B(en,O(.39*t,.68,.12,.36,0,.65*t,.115,.21,.14),Ow,0,1,[1,0,0]));for(let t=0;t<5;t++){const i=t*Math.PI*2/5;n.push(B(en,O(.245*Math.sin(i),.385,.23*Math.cos(i),-.3,0,0,.165,.22,.16),e,0,1,[1,0,0]))}return Gi(n,!1)}function Gw(){const n=[];n.push(B(gt,O(0,.42,0,0,0,0,.26,.24,.22),ea)),n.push(B(gt,O(0,.72,.02,0,0,0,.22,.2,.2),ea)),n.push(B(Tn,O(-.14,1,-.02,0,0,-.3,.08,.26,.05),ea)),n.push(B(Tn,O(.14,1,-.02,0,0,.3,.08,.26,.05),ea)),n.push(B(Tn,O(-.14,.97,.02,0,0,-.3,.045,.16,.03),F0)),n.push(B(Tn,O(.14,.97,.02,0,0,.3,.045,.16,.03),F0)),n.push(B(en,O(-.09,.76,.16,0,0,0,.05,.06,.04),mi,1)),n.push(B(en,O(.09,.76,.16,0,0,0,.05,.06,.04),mi,1)),n.push(B(Tn,O(-.05,.6,.19,Math.PI,0,0,.02,.05,.02),Za)),n.push(B(Tn,O(.05,.6,.19,Math.PI,0,0,.02,.05,.02),Za)),n.push(B(en,O(0,.56,.18,0,0,0,.045,.045,.045),Yn,2));for(const e of[-1,1]){const t=new Mo;t.moveTo(0,0),t.quadraticCurveTo(e*.25,.52,e*.62,.36),t.lineTo(e*.49,.02),t.quadraticCurveTo(e*.34,.13,e*.26,-.08),t.quadraticCurveTo(e*.16,.03,0,-.16);const i=new bo(t,{depth:.049,bevelEnabled:!1,curveSegments:4}),s=new Uint16Array(i.attributes.position.count);for(let r=0;r<s.length;r++)s[r]=r;i.setIndex(new jt(s,1)),n.push(B(i,O(e*.16,.62,0,-.62),Fw,0,r=>Math.abs(r),[0,.63,.25]))}return n.push(B(Tn,O(0,.02,0,0,0,0,.1,.12,.1),ea)),Gi(n,!1)}function Hw(){const n=[];for(let t=0;t<7;t++){const i=t/7*Math.PI*2;n.push(B(gt,O(Math.sin(i)*.1,1,Math.cos(i)*.1,0,i,0,.5,.58,.16),t%2===0?t1:lc))}n.push(B(En,O(0,1.02,.48,0,0,0,.56,.16,.08),lo)),n.push(B(En,O(-.14,1.02,.52,0,0,0,.1,.1,.03),mi,1)),n.push(B(En,O(.14,1.02,.52,0,0,0,.1,.1,.03),mi,1)),n.push(B(Qt,O(0,1.56,0,0,0,.15,.08,.22,.08),lc)),n.push(B(En,O(0,1.74,0,.3,.6,0,.1,.1,.1),Yn,2));for(const t of[-1,1])n.push(B(Qt,O(t*.56,.62,0,0,0,t*.5,.13,.4,.13),lc)),n.push(B(en,O(t*.74,.42,0,0,0,.14,.14,.14),lo));n.push(B(En,O(-.86,.5,0,0,.2,0,.04,.24,.2),Yn,2));for(const t of[-1,1])n.push(B(Qt,O(t*.22,.14,0,0,0,0,.17,.3,.17),lo));return Gi(n,!1)}function Vw(){const n=[0,.12,.34,.54,.76,.84,.85,.91,.92,1],e=25,t=B(new In(1,1,e-1,n.length-1),O(0,0,0),ld,0,0,[0,.29,1]),{position:i,color:s,flexWeight:r}=t.attributes,o=new W(7868466),a=new W(15153749),l=new W(16758086),c=new W;for(let h=0;h<i.count;h++){const u=n[Math.floor(h/e)],f=1-2*(h%e)/(e-1),d=Math.cos(f*Math.PI*4),p=f*f;i.setXYZ(h,f*(.42+u*.32),.93-u*(.84-.18*p),-.56+.29*p-.49*u*u-.067*d*u),u>=.85&&u<=.91||p===1?c.copy(l):c.lerpColors(o,a,.39+.33*d),s.setXYZ(h,c.r,c.g,c.b),r.setX(h,u*u)}return t.computeVertexNormals(),t}function Ww(){const n=[],e=new W(9048893),t=new W(15607369),i=new W(12742950),s=new W(16496972),r=new W(2166310),o=new W(5379630),a=new W(16741418),l=new Jn(.39,.56,.64,10);n.push(B(l,O(0,.47,-.08),o)),n.push(B(Qt,O(0,.18,-.08,0,0,0,.57,.066,.57),i)),n.push(Vw()),n.push(B(gt,O(0,.82,-.36,0,0,0,.55,.15,.29),o)),n.push(B(ht,O(0,.74,-.674,0,0,0,.13,.221,.076),s)),n.push(B(ht,O(0,.74,-.725,0,0,0,.082,.137,.045),t,.31));for(const h of[-1,1])n.push(B(gt,O(h*.23,.13,.11,0,h*.21,0,.22,.14,.38),lo)),n.push(B(gt,O(h*.61,.56,.06,0,0,.31*h,.19,.31,.24),o)),n.push(B(en,O(h*.71,.44,.18,0,0,0,.16,.17,.19),ld)),n.push(B(gt,O(h*.6,.77,0,0,0,-.36*h,.3,.17,.35),i)),n.push(B(gt,O(h*.592,.825,0,0,0,-.36*h,.289,.17,.35),e)),n.push(B(ht,O(h*.66,.97,.04,0,0,-.36*h,.12,.065,.19),s)),n.push(B(ht,O(h*.66,1.015,.04,0,0,-.36*h,.075,.052,.121),t,.35));n.push(B(en,O(0,.58,.51,0,0,0,.15,.14,.076),i)),n.push(B(ht,O(0,.58,.57,0,0,0,.083,.115,.066),t,.4));for(let h=0;h<9;h++){const u=h*2*Math.PI/9;n.push(B(gt,O(Math.sin(u)*.27,1.1,Math.cos(u)*.27,0,u,0,.24,.46,.3),h%2?t1:lc))}n.push(B(gt,O(0,1.16,.443,-.32,0,0,.498,.3,.225),r));for(const h of[-1,1])n.push(B(en,O(h*.196,1.24,.62,-.33,h*.34,h*.4,.087,.138,.059),a,.63)),n.push(B(ht,O(h*.196,1.26,.66,-.33,h*.34,h*.4,.061,.102,.05),mi,.42)),n.push(B(En,O(h*.204,1.377,.565,-.42,h*.33,h*.33,.355,.066,.11),i));n.push(B(Qt,O(0,1.538,-.065,0,0,0,.464,.155,.464),i)),n.push(B(Qt,O(0,1.488,-.065,0,0,0,.473,.044,.473),s)),n.push(B(gt,O(0,1.623,-.065,0,0,0,.414,.234,.414),e));const c=new Ge;for(let h=0;h<8;h++){c.makeRotationY(h*Math.PI/4).setPosition(0,0,-.065);const u=h%2===0,f=u?.286:.155;n.push(B(ht,O(0,1.64,.41,.28,0,0,.173,f,.096).premultiply(c),s)),u&&(n.push(B(ht,O(0,1.65,.495,.28,0,0,.084,.131,.042).premultiply(c),t,.32)),n.push(B(en,O(0,1.9,.486,0,0,0,.047).premultiply(c),mi,.13)))}return n.push(B(ht,O(0,1.882,-.065,0,0,0,.123,.205,.123),s)),Gi(n,!1).scale(1.78,1.78,1.78)}function $w(){const n=[],e=new W(4347543),t=new W(7445734),i=new W(4863791),s=new W(13605442),r=new W(16043654),o=new W(15350084),a=new W(11871293),l=new W(13497343);n.push(B(gt,O(0,.56,-.12,.08,0,0,.4,.4,.56),e)),n.push(B(gt,O(0,.46,-.62,0,0,0,.27,.3,.26),e)),n.push(B(gt,O(0,.66,.36,0,0,0,.4,.37,.3),t)),n.push(B(gt,O(0,.84,.58,-.15,0,0,.26,.27,.27),e)),n.push(B(gt,O(0,.96,.9,-.08,0,0,.27,.25,.3),e)),n.push(B(gt,O(0,.86,1.16,-.05,0,0,.16,.14,.18),i)),n.push(B(En,O(0,1,1.08,-.05,0,0,.28,.09,.07),t));for(const h of[-1,1])n.push(B(en,O(h*.13,.98,1.1,0,0,0,.046,.042,.03),l,1.3));const c=new Js(.24,.088,6,14,Math.PI*1.3);for(const h of[-1,1])n.push(B(c,O(h*.33,1.06,.8,.22,h>0?Math.PI:0,0,1,1,1),s)),n.push(B(en,O(h*.33,1.06,.8,0,0,0,.065,.065,.065),r,.4));for(const h of[-1,1])n.push(B(Qt,O(h*.24,.17,.42,0,0,0,.11,.34,.11),e)),n.push(B(En,O(h*.24,0,.47,0,0,0,.11,.06,.15),lo)),n.push(B(Qt,O(h*.26,.16,-.48,0,0,0,.13,.32,.13),e)),n.push(B(En,O(h*.26,0,-.48,0,0,0,.12,.06,.16),lo));for(const h of[-1,1])n.push(B(En,O(h*.32,.72,.1,.2,h*.95,0,.095,.05,.42),o,0,(u,f,d)=>Math.max(0,d+.5),[.15,.55,0])),n.push(B(En,O(h*.46,.62,-.08,.3,h*1.3,0,.08,.045,.3),a,0,(u,f,d)=>Math.max(0,d+.5),[.2,.5,0]));return n.push(B(en,O(0,.82,.46,0,0,0,.075,.075,.075),s,.4)),Gi(n,!1)}function Xw(){const n=[],e=new W(14960483),t=new W(9709634),i=new W(15760478),s=new W(16757145),r=new W(2560025),o=new W(16508584),a=new W(16769218);n.push(B(gt,O(0,.98,0,0,0,0,.3,.38,.27),e)),n.push(B(Qt,O(0,.55,0,0,0,0,.27,.48,.25),e)),n.push(B(gt,O(0,1.21,.14,-.28,0,0,.24,.22,.2),r));for(const h of[-1,1])n.push(B(en,O(h*.085,1.21,.31,0,0,0,.046,.058,.036),a,1.4));n.push(B(gt,O(0,1.26,0,0,0,0,.27,.055,.24),i)),n.push(B(Tn,O(0,1.4,-.07,-.4,0,.14,.16,.2,.16),i));const l=new Js(.17,.024,5,10,Math.PI*1.3);n.push(B(l,O(.03,1.44,-.24,.9,.3,.5,1,1,1),s,.35,1,[.4,.5,.15]));for(const h of[-1,1])n.push(B(Tn,O(h*.3,.98,0,0,0,h*.35,.045,.12,.045),i));for(const h of[-1,1])n.push(B(Qt,O(.17+h*.07,.72,.1,.3,0,h*.3-.3,.048,.26,.048),e)),n.push(B(en,O(.17+h*.03,.54,.4,0,0,0,.048,.048,.048),i));const c=new Js(.32,.04,6,14,Math.PI);n.push(B(c,O(.17,.54,.44,0,0,Math.PI/2+.2,1,1,1),o,.6)),n.push(B(En,O(.2,.54,.42,0,0,.2,.013,.32,.013),o,.4));for(let h=0;h<4;h++){const u=h*Math.PI*2/4+.4;n.push(B(en,O(.2*Math.sin(u),.33,.18*Math.cos(u),-.3,0,0,.14,.19,.13),h%2===0?e:t,0,1,[1,0,0]))}return Gi(n,!1)}function qw(){const n=[],e=new W(5618336),t=new W(1851987),i=new W(6874301),s=new W(2591608),r=new W(12751407),o=new W(15912318),a=new W(13483936);n.push(B(gt,O(0,1.22,0,0,0,0,.36,.56,.33),e)),n.push(B(Qt,O(0,.6,0,0,0,0,.4,.72,.36),e)),n.push(B(gt,O(0,1.66,.16,-.3,0,0,.27,.25,.22),t));for(const h of[-1,1])n.push(B(en,O(h*.085,1.64,.3,0,0,0,.04,.05,.03),a,1.3));const l=new Js(.32,.054,5,10,Math.PI*.53);for(const h of[-1,1])n.push(B(l,O(h*.17,2.01,.08,.1,0,h>0?-Math.PI/2:Math.PI,1,1,1),a,.23)),n.push(B(Tn,O(h*.487,2.09,.08,0,0,h*.21,.06,.26,.06),a,.27)),n.push(B(Tn,O(h*.51,1.97,.08,0,0,-h*.77,.051,.25,.05),a,.27));n.push(B(Qt,O(.24,1.02,.2,0,0,.2,.032,.2,.032),r));const c=new Jn(.1,.28,.38,10);n.push(B(c,O(.27,.74,.24,0,0,.2,1,1,1),r)),n.push(B(new Js(.28,.034,6,12),O(.27,.56,.24,Math.PI/2,0,.2,1,1,1),o,.6)),n.push(B(gt,O(.27,.45,.24,0,0,0,.062,.062,.062),o,.65));for(const[h,u,f]of[[-.58,i,0],[-.44,s,.1],[.46,i,.05],[.6,s,-.05]])n.push(B(En,O(h,1.42+f,-.05,.35,0,-h*.3,.1,.05,.4),u,0,(d,p,_)=>Math.max(0,_+.5),[.15,.6,0]));for(let h=0;h<3;h++){const u=h*Math.PI*2/3,f=.5;n.push(B(Qt,O(f*Math.sin(u),1,f*Math.cos(u),0,0,0,.035,.12,.035),a,0,1,[0,.5,0])),n.push(B(Tn,O(f*Math.sin(u),1.1,f*Math.cos(u),0,0,0,.03,.08,.03),mi,1.4,1,[0,.5,0]))}for(let h=0;h<5;h++){const u=h*Math.PI*2/5;n.push(B(en,O(.28*Math.sin(u),.26,.26*Math.cos(u),-.3,0,0,.19,.24,.18),e,0,1,[1,0,0]))}return Gi(n,!1)}function ta(n,e,t,i,s,r){const o=O(e,t,i,-.83,0,r,s).clone(),a=new W(14688600),l=new W(16745107);for(let c=0;c<5;c++){const h=c*Math.PI*.4;n.push(B(en,O(Math.sin(h)*.53,Math.cos(h)*.53,0,.25,0,-h,.47,.55,.29).premultiply(o),a,.12)),n.push(B(ht,O(Math.sin(h+.4)*.32,Math.cos(h+.4)*.32,.23,-.1,0,-h,.32,.51,.22).premultiply(o),l,.15))}n.push(B(en,O(0,0,.43,0,0,0,.31).premultiply(o),mi,.48))}function Zw(){const n=[],e=new W(5841997),t=new W(11024742),i=new W(4425859),s=new W(3174760),r=new W(2494257),o=new W(16730466),a=new W(16759975),l=new Jn(.24,.6,.74,10);n.push(B(l,O(0,.61,-.07),e));for(let c=0;c<8;c++){const h=c*Math.PI/4,u=new Ge().makeRotationY(h).setPosition(0,0,-.07);n.push(B(gt,O(0,.49,.46,-.45,0,-.12,.239,.44,.132).premultiply(u),c%2?t:e)),n.push(B(ht,O(0,.35,.644,-.33,0,0,.079,.17,.055).premultiply(u),c%2?a:Yn,.2)),n.push(B(ht,O(0,.91,.42,.95,0,.34,.18,.31,.085).premultiply(u),i))}n.push(B(gt,O(0,1.26,-.02,0,0,0,.56,.51,.52),t)),n.push(B(gt,O(0,1.34,.292,-.49,0,0,.48,.37,.3),a)),n.push(B(gt,O(0,1.347,.35,-.49,0,0,.436,.333,.287),r)),n.push(B(ht,O(0,1.59,.538,-.65,0,0,.086,.133,.065),Yn,.25)),n.push(B(ht,O(0,.92,.55,-.31,0,0,.18,.209,.075),Yn)),n.push(B(ht,O(0,.935,.6,-.31,0,0,.125,.17,.062),o,.36));for(const c of[-1,1]){n.push(B(en,O(c*.159,1.43,.606,-.56,c*.18,c*.26,.078,.131,.052),o,.8)),n.push(B(ht,O(c*.159,1.454,.648,-.55,0,c*.24,.053,.095,.038),mi,.35));const h=new Xm([new L(.36*c,.92,.04),new L(.79*c,.63,.13),new L(1.03*c,.83,.23),new L(1.06*c,1.21,.26),new L(.87*c,1.36,.38),new L(.771*c,1.2,.45)]);n.push(B(new qf(h,16,.075,6),O(0,0,0),s)),n.push(B(ht,O(1.14*c,1.17,.27,-.38,0,-c*.85,.093,.2,.08),i)),n.push(B(Tn,O(.94*c,.62,.21,0,0,c*2.67,.091,.26,.091),Za)),n.push(B(ht,O(.56*c,1.65,-.195,0,0,-c*.85,.119,.493,.139),i)),n.push(B(ht,O(.57*c,1.66,-.072,0,0,-c*.85,.047,.41,.046),Yn)),n.push(B(Tn,O(.61*c,1.926,-.14,-.16,0,-c*.22,.092,.49,.09),Za)),n.push(B(Tn,O(.87*c,1.938,-.18,0,0,-c*.51,.065,.345,.072),mi)),ta(n,.79*c,1.166,.43,.19,c*.73),ta(n,.47*c,1.59,-.2,.22,c*.51)}return ta(n,-.146,1.76,.105,.3,.45),ta(n,.214,1.698,.126,.182,-.74),ta(n,0,1.316,-.487,.287,-.22),Gi(n,!1)}function Yw(){const n=[],e=new W(4277087),t=new W(1972784),i=new W(7566746),s=new W(12345650),r=new W(16140310),o=new W(16756022),a=new W(16360513);n.push(B(gt,O(0,.85,-.04,0,0,0,.62,.59,.45),t)),n.push(B(Qt,O(0,.63,0,0,0,0,.53,.18,.39),s)),n.push(B(Qt,O(0,.67,0,0,0,0,.54,.046,.4),a)),n.push(B(gt,O(0,1.02,.211,0,0,0,.586,.346,.37),i)),n.push(B(ht,O(0,.938,.563,-.2,0,0,.327,.336,.1),s)),n.push(B(ht,O(0,.938,.608,-.2,0,0,.18,.23,.078),o,.58));for(const[l,c,h,u,f]of[[1.396,.423,.324,t,0],[1.535,.44,.112,r,.76],[1.627,.473,.11,s,0],[1.688,.473,.052,a,.065]])n.push(B(Qt,O(0,l,.115,-.25,0,0,c,h,c),u,f));n.push(B(gt,O(0,1.695,.093,0,0,0,.463,.301,.43),e)),n.push(B(gt,O(0,1.581,.476,-.55,0,0,.438,.276,.193),t));for(const l of[-1,1]){n.push(B(En,O(.19*l,1.666,.63,-.45,.35*l,l*.24,.28,.116,.08),o,.7)),n.push(B(En,O(.19*l,1.761,.574,-.45,.35*l,l*.24,.403,.094,.08),a)),n.push(B(gt,O(.302*l,.291,0,0,0,.11*l,.25,.33,.268),e)),n.push(B(gt,O(.326*l,.145,.141,0,-.23*l,0,.277,.16,.365),t)),n.push(B(En,O(.326*l,.193,.35,-.22,-.23*l,0,.38,.09,.25),s)),n.push(B(Qt,O(.739*l,.956,0,0,0,.19*l,.234,.86,.23),e));for(const[h,u,f]of[[1.19,.436,t],[1.254,.444,a],[1.352,.425,i],[1.406,.39,e]])n.push(B(gt,O(.701*l,h,0,0,0,-.21*l,u,.203,u*1.1),f));n.push(B(ht,O(.725*l,1.619,.074,-.27,0,-l*.15,.157,.082,.219),a)),n.push(B(Tn,O(.966*l,1.53,-.155,-.29,0,-.68*l,.12,.46,.12),Za));const c=O(.881*l,.629,.307,-.63,0,-.09*l).clone();for(const[h,u,f,d,p]of[[0,.76,.327,t,0],[-.27,.21,.346,i,0],[.28,.123,.378,s,0],[.21,.063,.37,a,0],[-.13,.083,.33,r,.75]])n.push(B(Qt,O(0,h,0,0,0,0,f,u,f).premultiply(c),d,p));for(const h of[-.14,0,.14])n.push(B(En,O(h,.046,.311,0,0,0,.069,.19,.067).premultiply(c),o,.27));n.push(B(Qt,O(l*.434,1.254,-.401,0,0,-l*.13,.15,.917,.15),s)),n.push(B(Qt,O(l*.49,1.674,-.401,0,0,-l*.13,.181,.13,.183),t)),n.push(B(Qt,O(l*.5,1.74,-.401,0,0,-l*.13,.124,.035,.124),o,.37))}n.push(B(ht,O(0,1.649,.672,-.48,0,0,.116,.289,.076),s));for(let l=-2;l<=2;l++){const c=.023+l*.153,h=1.958-.028*l*l;n.push(B(ht,O(0,h,c,-.63+l*.18,0,0,.143,.305,.143),r,.1)),n.push(B(ht,O(0,h+.075,c-.03,-.63+l*.18,0,0,.09,.245,.132),o,.11))}return Gi(n,!1)}function Kw(){const n=[],e=new W(1415069),t=new W(1462904),i=new W(1122365),s=new W(11337715),r=new W(4646362),o=new W(16762233);n.push(B(new Jn(.215,.413,1.18,10),O(0,.9,-.04),t));for(let l=0;l<8;l++){const c=l*Math.PI/4,h=new Ge().makeRotationY(c).setPosition(0,0,-.04),u=l%2===0;n.push(B(ht,O(0,.75,.328,-.205,0,0,.203,u?.73:.585,.114).premultiply(h),u?e:t,0,.5,[1,0,0])),n.push(B(ht,O(0,.54,.488,-.24,0,0,.08,u?.23:.123,.055).premultiply(h),u?r:mi,.14,.5,[1,0,0]))}const a=new Js(.81,.047,6,32);n.push(B(a,O(0,1.627,-.314,-.74),Yn,.14));for(let l=0;l<13;l++){const c=(l-6)*Math.PI/10,h=l%2?.131:.225;n.push(B(ht,O(.883*Math.sin(c),1.627+.652*Math.cos(c),-.314-.595*Math.cos(c),-.74,0,-c,.058,h,.056),l%2?s:Yn,.22))}n.push(B(gt,O(0,1.553,0,0,0,0,.509,.595,.493),e)),n.push(B(gt,O(0,1.667,.288,-.64,0,0,.428,.445,.261),s)),n.push(B(gt,O(0,1.67,.335,-.64,0,0,.374,.391,.24),i)),n.push(B(ht,O(0,1.958,.41,-.74,0,0,.143,.219,.108),Yn)),n.push(B(ht,O(0,1.998,.485,-.74,0,0,.08,.119,.072),r,.3)),n.push(B(ht,O(0,1.151,.447,-.43,0,0,.155,.265,.098),Yn)),n.push(B(ht,O(0,1.18,.516,-.43,0,0,.107,.2,.05),s,.19));for(const l of[-1,1]){n.push(B(ht,O(l*.143,1.759,.552,-.55,0,l*.17,.066,.154,.067),r,.48)),n.push(B(ht,O(l*.14,1.622,.586,-.35,0,0,.039,.076,.043),mi,.25)),n.push(B(ht,O(l*.456,1.251,.008,.213,0,l*.278,.207,.857,.222),e,.02,.49,[l,0,0])),n.push(B(ht,O(l*.613,1.28,.031,.094,0,l*.631,.095,.536,.2),r,.02,.24,[0,1,0]));for(let c=0;c<2;c++){const h=O(l*(c?.842:.684),c?1.047:.9,c?.429:-.484,0,0,0,c?1:.74).clone();n.push(B(ht,O(0,0,0,0,0,0,.196,.376,.178).premultiply(h),o,.37,1,[0,.32,0]));for(const u of[-1,1])n.push(B(Tn,O(0,u*.26,0,u>0?0:Math.PI,0,0,.186,.226,.17).premultiply(h),t,.07,1,[0,.32,0]));n.push(B(Qt,O(0,.166,0,0,0,0,.199,.058,.193).premultiply(h),Yn,.18,1,[0,.32,0])),n.push(B(ht,O(0,-.425,0,0,0,0,.061,.14,.063).premultiply(h),r,.34,1,[0,.32,0]))}}return Gi(n,!1)}const n1=[zw,Gw,Hw,Ww,$w,Xw,qw,Zw,Yw,Kw],B0=[{bobRate:1.6,bobAmp:.1,breatheRate:1.6,breatheAmp:.05,flexRate:1.6,flexAmp:.22},{bobRate:9,bobAmp:.06,breatheRate:2.4,breatheAmp:.03,flexRate:9,flexAmp:.9},{bobRate:1.1,bobAmp:.03,breatheRate:1.1,breatheAmp:.04,flexRate:0,flexAmp:0},{bobRate:2.2,bobAmp:.09,breatheRate:2.2,breatheAmp:.03,flexRate:3.6,flexAmp:.12},{bobRate:3.2,bobAmp:.045,breatheRate:3.2,breatheAmp:.02,flexRate:5,flexAmp:.4},{bobRate:1.8,bobAmp:.12,breatheRate:1.8,breatheAmp:.05,flexRate:2.2,flexAmp:.32},{bobRate:1.3,bobAmp:.14,breatheRate:1.3,breatheAmp:.045,flexRate:1.7,flexAmp:.45},{bobRate:1.2,bobAmp:.1,breatheRate:1.2,breatheAmp:.04,flexRate:2,flexAmp:.3},{bobRate:.9,bobAmp:.025,breatheRate:.9,breatheAmp:.025,flexRate:1.4,flexAmp:.18},{bobRate:1,bobAmp:.12,breatheRate:1,breatheAmp:.035,flexRate:1.3,flexAmp:.4}],Qw=.042,i1=`
attribute vec3 anim;
attribute float flexWeight;
attribute vec3 flexAxis;
attribute float glow;
varying float vHit;
varying float vDeath;
varying float vGlow;
uniform float flexRate;
uniform float flexAmp;
`,s1=`
float wave = sin(anim.x * flexRate + flexWeight * 6.2831) * flexAmp;
transformed += flexAxis * flexWeight * wave;
vHit = anim.y;
vDeath = anim.z;
vGlow = glow;
`,r1=`
varying float vHit;
varying float vDeath;
varying float vGlow;
`,o1=`
if (vDeath > 0.001) {
  float hash = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  if (hash < vDeath) discard;
}
`;function Jw(n){const e=new Ac({vertexColors:!0});return e.onBeforeCompile=t=>{t.uniforms.flexRate={value:n.flexRate},t.uniforms.flexAmp={value:n.flexAmp},t.vertexShader=t.vertexShader.replace("#include <common>",`${i1}
#include <common>`).replace("#include <begin_vertex>",`#include <begin_vertex>
${s1}`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`${r1}
#include <common>`).replace("#include <dithering_fragment>",`
        float flash = smoothstep(0.42, 1.0, vHit);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0,0.78,0.53), flash * 0.38);
        gl_FragColor.rgb += gl_FragColor.rgb * vGlow * 1.6;
        ${o1}
        #include <dithering_fragment>`)},e.customProgramCacheKey=()=>"horde-body",e}function jw(n){const e=new gn({color:1182750,side:Xn});return e.onBeforeCompile=t=>{t.uniforms.flexRate={value:n.flexRate},t.uniforms.flexAmp={value:n.flexAmp},t.vertexShader=t.vertexShader.replace("#include <common>",`${i1}
#include <common>`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += normal * ${Qw};
${s1}`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`${r1}
#include <common>`).replace("#include <dithering_fragment>",`
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.,0.64,0.26), smoothstep(0.12,0.86,vHit));
        ${o1}
        #include <dithering_fragment>`)},e.customProgramCacheKey=()=>"horde-outline",e}function Ta(n,e){e&&(n.clearUpdateRanges(),n.addUpdateRange(0,e*n.itemSize),n.needsUpdate=!0)}function eT(n,e,t){const{age:i,pattern:s}=n,r=it.smoothstep;if(n.transition){const o=Math.sin(Math.PI*n.transition/eh);Ni.y+=.36*o,Ii.set(-.1*o,e,0,"YXZ")}else if(s==="charge"){const o=r(i,0,Kn-.15),a=r(i,Kn-.15,Kn+.06),l=a*(1-r(i-Kn,wo*.56,wo)),c=o*(1-a);$n.y*=1-.18*c,$n.z*=1+.14*l,Ni.y+=.16*l,Ii.set(-.13*c+.29*l,e,0,"YXZ")}else if(s==="wheel"){const o=r(i,0,Ki)*(1-r(i,Ki,Ki+.45)),a=r(i,Ki-.32,Ki+.37);Ni.y+=.38*o,Ii.set(0,e+2*Math.PI*a,.08*o,"YXZ")}else if(s==="slam"||t-n.slamBurst<.4){const o=s==="slam"?i-To:t-n.slamBurst,a=r(o,-To,-.14)*(1-r(o,-.14,0)),l=r(o,-.14,0)*(1-r(o,0,.31));$n.y*=1-.3*a+.22*l,$n.x*=1+.12*a,$n.z*=1+.12*a,Ni.y-=.22*l,Ii.set(0,e,0,"YXZ")}else return;yr.setFromEuler(Ii)}class tT extends fi{rays=[];constructor(){super(),this.rotation.x=-Math.PI/4;const e=new No().load(gw);e.colorSpace=$t;const t=new gn({map:e,transparent:!0,depthTest:!1,depthWrite:!1});for(let i=0;i<2;i++){const s=new In(1,.8);s.translate(.5,i?-.16:.26,0);const r=s.getAttribute("uv");for(let o=0;o<r.count;o++)r.setY(o,(r.getY(o)+1-i)*.5);for(let o=0;o<2;o++){const a=new Et(s,t);a.renderOrder=i?1.4:1.5,this.add(a),this.rays.push(a)}}}pose(e,t,i,s){this.visible=!0,this.position.set(0,1.91,-.15).applyMatrix4(e);const r=it.smoothstep(1-t.transition/eh,.12,.75),o=t.phase===3?r:0,a=t.pattern==="charge"?it.smoothstep(t.age,0,Kn)*(1-it.smoothstep(t.age,Kn,Kn+wo)):0,l=Math.sin(i*3.3)*.05;for(let c=0;c<this.rays.length;c++){const h=this.rays[c],u=c%2?1:-1,f=c>=2,d=f?o:t.phase===2?r:1;if(h.visible=d>0,!h.visible)continue;const p=(1-s)*d*(f?2.32:2.04+.53*o);h.scale.set(p*u,p,1),h.rotation.z=u*(l+.29*a+.52*(1-d)+(f?-.16:-.05+.14*o))}}}class nT{body;outline;mantle;animArray=new Float32Array(ri*3);animAttr;count=0;constructor(e){const t=n1[e]();e===Ce&&t.scale(1.18,1.23,1),e===Ue&&t.scale(1.44,1.26,1.32),e===Xe&&t.scale(1.22,1.14,1.22),e===sd&&t.scale(1.51,1.54,1.51),e===rd&&t.scale(1.53,1.49,1.53),e===od&&t.scale(1.52,1.43,1.52);const i=B0[e];if(this.body=new vo(t,Jw(i),ri),this.body.instanceMatrix.setUsage(Ua),this.outline=new vo(t,jw(i),0),e===id&&(this.mantle=new tT),Yi(e))for(const s of[this.body,this.outline]){const r=s.material;r.transparent=!0,r.blending=Sr,s.renderOrder=2}this.body.count=0,this.outline.count=0,this.body.frustumCulled=!1,this.outline.frustumCulled=!1,this.animAttr=new _o(this.animArray,3),this.animAttr.setUsage(Ua),t.setAttribute("anim",this.animAttr),this.outline.instanceMatrix=this.body.instanceMatrix}begin(){this.count=0,this.mantle&&(this.mantle.visible=!1)}add(e,t,i,s,r){const{x:o,z:a,hit:l}=e,c=B0[e.kind],h=this.count++,u=Math.sin(i*c.bobRate)*c.bobAmp,f=Math.sin(i*c.breatheRate)*c.breatheAmp,d=Yi(e.kind)?l*.28:l,p=1-.25*d,_=1+.14*d,m=s*.35,g=Math.max(1e-4,(1+f)*p*Math.pow(1-s,1.6)),v=Math.max(1e-4,(1-f*.5)*_*Math.pow(1-s,.6));if(Ni.set(o,u-m,a),yr.setFromAxisAngle(Bw,t),$n.set(v,g,v),Yi(e.kind)&&!s){const y=r.time-r.bossArrival;if(y<.6){const M=it.smoothstep(y,0,.4),T=it.smoothstep(y,.4,.6);$n.y*=.18+.92*M-.1*T,$n.x*=.62+.38*M,$n.z*=.62+.38*M}eT(r.crown,t,r.time)}if(e.kind>=Ce&&e.kind<=Xe&&!s){const y=Math.max(0,1-(r.time-e.released)/.24);if(e.kind===Ce){const M=e.intent?1-e.intent/Dc:0;$n.y*=1-.25*M,$n.z*=1+.21*y,Ni.y+=.13*Math.sin(Math.PI*e.dash/Uc),Ii.set(.19*M,t,0,"YXZ"),yr.setFromEuler(Ii)}else if(e.kind===Ue){const M=e.intent?1-e.intent/kc:0;Ii.set(.2*y-.16*M,t,.23*M,"YXZ"),yr.setFromEuler(Ii),Ni.y+=.17*M}else{const M=e.intent?1-e.intent/ad:y;Ni.y+=.42*M,$n.y*=1+.1*M}}cc.compose(Ni,yr,$n),this.body.setMatrixAt(h,cc),this.mantle&&r.crown.phase>=2&&this.mantle.pose(cc,r.crown,r.time,s),this.animArray[h*3]=i,this.animArray[h*3+1]=l,this.animArray[h*3+2]=s}finish(){this.body.count=this.count,this.outline.count=this.count,Ta(this.body.instanceMatrix,this.count),Ta(this.animAttr,this.count)}}class iT extends fi{batches;constructor(){super(),this.batches=n1.map((e,t)=>new nT(t));for(const e of this.batches)this.add(e.outline,e.body),e.mantle&&this.add(e.mantle)}begin(){for(const e of this.batches)e.begin()}addFoe(e,t,i,s,r){this.batches[e.kind].add(e,t,i,s,r)}finish(){for(const e of this.batches)e.finish()}}const jn=Math.PI*2,St="#fffbea",ns="#ffbc46",Ao="#ff538c",mn="#a2f6ff",rl="#ff5f1a",Lr="#ff9a3c",Zn="#fff2c4";function ko(n){const e=document.createElement("canvas");e.width=e.height=96;const t=e.getContext("2d"),i=t.createRadialGradient(48,48,0,48,48,48);return i.addColorStop(0,n+"f0"),i.addColorStop(.18,n+"9c"),i.addColorStop(.43,n+"44"),i.addColorStop(.7,n+"13"),i.addColorStop(1,n+"00"),t.fillStyle=i,t.fillRect(0,0,96,96),e}const Uo=ko("#ff9822"),js=ko("#ff2866"),qs=ko("#478aff"),ol=ko(rl),cd=ko(Zn),al="#75ffd1",Zs="#e4ff92",ll=ko("#28fda9");function zt(n,e,t,i,s,r){n.drawImage(e,t-s,i-r,s*2,r*2)}function Ze(n,e,t,i,s,r){n.fillStyle=r,n.beginPath(),n.moveTo(e,t-s),n.quadraticCurveTo(e+i*.08,t-s*.12,e+i,t),n.quadraticCurveTo(e+i*.08,t+s*.12,e,t+s),n.quadraticCurveTo(e-i*.08,t+s*.12,e-i,t),n.quadraticCurveTo(e-i*.08,t-s*.12,e,t-s),n.fill()}function qt(n,e,t,i,s,r){n.beginPath(),n.arc(e,t,i,0,jn),n.lineWidth=s,n.strokeStyle=r,n.stroke()}function lf(n){return Math.max(0,1-n/7)**2}function sT(n,e,t,i,s){const r=s==="ember",o=e.trailX.length,a=e.kind==="slice",l=r&&!e.flare,c=Math.min(l?5:o,e.samples);let h=ns;s==="fern"?h=e.seed?Zs:al:r?h=e.flare?Zn:Lr:a?h=e.returning?mn:Ao:e.woven&&(h="#9474ff");const u=t*Math.SQRT1_2,f=lf(e.samples);let d=(e.x+e.launchX*f)*t,p=(e.z-1+e.launchZ*f)*u;n.lineCap="round";for(let _=0;_<c;_++){const m=(e.samples-1-_)%o,g=lf(e.samples-1-_),v=(e.trailX[m]+e.launchX*g)*t,y=(e.trailZ[m]-1+e.launchZ*g)*u,M=(1-_/o)*i,T=t*M;if((!l||_%2===0)&&(n.beginPath(),n.moveTo(d,p),n.lineTo(v,y),n.globalAlpha=(l?.3:.18)*M,n.strokeStyle=h,n.lineWidth=T*(a?.85:e.woven?.48:l?.46:.32),n.stroke(),n.globalAlpha=.8*M,n.strokeStyle=_<3?r?Zn:St:h,n.lineWidth=T*(a?.16:.08),n.stroke()),l&&_<4||(e.samples-_+e.id)%4===0){const A=(e.samples-_+e.id)%8===0?1:-1;Ze(n,v+A*t*(.1+_*.017),y-_*t*.028,T*.1,T*.14,r?Zn:St)}d=v,p=y}n.globalAlpha=1}function a1(n,e,t){zt(n,Uo,0,0,e*.88,e*1.21),Ze(n,0,0,e*.35,e*.53,ns),Ze(n,0,0,e*(.17+t*.06),e*.36,St),Ze(n,0,0,e*.48,e*.045,St)}function rT(n,e,t,i,s){const r=e*(t?.78:.56);n.scale(r,r),zt(n,ol,0,-.04,.95,1.05),n.globalCompositeOperation="source-over",n.beginPath(),n.moveTo(0,-.62),n.quadraticCurveTo(.44,-.3,.38,.12),n.quadraticCurveTo(.24,.46,0,.5),n.quadraticCurveTo(-.24,.46,-.38,.12),n.quadraticCurveTo(-.44,-.3,0,-.62),n.fillStyle=rl,n.fill(),n.beginPath(),n.ellipse(0,-.1,.24,.32,0,0,jn),n.fillStyle=t?Zn:"#ffca46",n.fill(),n.globalCompositeOperation="lighter",zt(n,cd,0,0,.5,.56),Ze(n,0,-.03,t?.42:.3,.3,St),t&&qt(n,0,-.04,.48+Math.sin(i*23+s)*.05,.03,Zn);for(let o=0;o<4;o++){const a=(i*5+s+o*.41)%1,c=(o%2?1:-1)*(.3+a*.44),h=-.5+a*(o%2?.6:-.36),u=(1-a)*.085;Ze(n,c,h,u,u*2.2,o%2?Lr:Zn)}}function l1(n,e,t,i){const s=t?mn:Ao,r=t?qs:js;n.scale(e,e),zt(n,r,0,.22,1.36,.83),n.globalCompositeOperation="source-over",n.beginPath(),n.moveTo(-1,-.56),n.bezierCurveTo(-.72,.89,.72,.89,1,-.56),n.quadraticCurveTo(0,.96,-1,-.56),n.fillStyle=t?"#27b9e9":"#fc4178",n.fill(),n.globalCompositeOperation="lighter",n.strokeStyle=t?"#a6faff":"#ffbf78",n.lineWidth=.046,n.beginPath(),n.moveTo(-1,-.56),n.bezierCurveTo(-.72,.89,.72,.89,1,-.56),n.stroke(),n.lineWidth=.017,n.beginPath(),n.moveTo(-.86,-.51),n.quadraticCurveTo(.12,.57,.68,-.29),n.strokeStyle=s,n.stroke();for(const o of[-1,1]){const a=(i+o*.2+1)%1,l=o*(.95-.45*a),c=-.45-.78*a;n.globalAlpha=1-a,Ze(n,l,c,.072,.135,s),n.globalAlpha=1,zt(n,r,o*.95,-.43,.25,.55),Ze(n,o*.97,-.5,.088,.19,St)}Ze(n,0,.48,.32,.26,St)}const oT=[[0,-.92,.33,-.56],[-.06,-.6,.3,-.68],[-.28,-.12,-.6,-.26],[-.1,.32,-.36,.44],[.16,.6,.4,.52]];function aT(n,e,t){n.scale(e,-e),zt(n,ll,0,.1,1.15,1.15),n.globalCompositeOperation="source-over",n.lineCap="round",n.beginPath(),n.moveTo(0,-.95),n.quadraticCurveTo(.46,-.52,-.2,-.08),n.quadraticCurveTo(-.54,.26,.1,.56),n.quadraticCurveTo(.32,.68,.22,.92),n.strokeStyle="#163f28",n.lineWidth=.24,n.stroke(),n.strokeStyle="#14bb8a",n.lineWidth=.09,n.stroke(),n.strokeStyle="#0c2a1b",n.lineWidth=.045;for(const[i,s,r,o]of oT)n.beginPath(),n.moveTo(i,s),n.lineTo(r,o),n.stroke(),n.beginPath(),n.moveTo(i,s),n.lineTo(-r*.4+i*1.4,-o*.4+s*1.4),n.stroke();n.globalCompositeOperation="lighter",n.save(),n.translate(0,-.95),n.rotate(t*.5),n.scale(.28,.28),hd(n),n.restore(),Ze(n,.2,.9,.11,.22,St),Ze(n,-.3,-.1,.09,.16,Zs)}const z0=new Path2D("M0 .55 Q-.49 .12 -.16 -.33 Q-.06 -.48 0 -.63 Q.39 .06 0 .55Z"),lT=new Path2D("M0 .55 Q-.06 -.05 0 -.63 Q.39 .06 0 .55Z"),cf=new Path2D("M0 0 C-.24 -.2 -.53 -.8 0 -1 C.48 -.68 .33 -.32 0 0Z"),cT=new Path2D("M0 0 C-.47 -.45 .38 -.75 0 -.99 C-.19 -1.09 -.28 -.85 -.16 -.83 Q-.09 -.83 -.16 -.9");function hT(n,e,t,i){const s=e*(t?1.08:.78);n.scale(s,s),zt(n,ll,0,-.12,.88,1.2),n.globalCompositeOperation="source-over",n.fillStyle="#14bb8a",n.fill(z0),n.fillStyle=t?Zs:al,n.fill(lT),n.strokeStyle=St,n.lineWidth=.032,n.stroke(z0),Ze(n,-.05,.01,.145,.49,St),t&&(n.rotate(i*6),n.scale(.36,.36),hd(n))}function hd(n){n.fillStyle="#ffbfa0",n.strokeStyle=St,n.lineWidth=.09;for(let e=0;e<5;e++)n.rotate(jn/5),n.fill(cf),n.stroke(cf);Ze(n,0,0,.55,.55,St),Ze(n,0,0,.29,.29,ns)}function uT(n,e,t){const i=e.kegDuration;for(const s of e.kegs){if(s.ticks>=i)continue;const r=s.ticks%Sa/Sa,o=Math.max(0,1-Math.abs(r-.5)*4)**2,a=t*sf;n.save(),n.translate(s.x*t,s.z*t*Math.SQRT1_2),n.scale(a,a*Math.SQRT1_2),n.globalCompositeOperation="lighter",n.globalAlpha=.4+.45*o,zt(n,ol,0,0,1.1,1.1),qt(n,0,0,.7+.1*o,.09,Lr);for(let l=0;l<5;l++){const c=l*1.26+s.ticks*.05,h=.4+.3*Math.sin(s.ticks*.21+l);Ze(n,Math.cos(c)*h,Math.sin(c)*h-.2,.06+.04*o,.15+.08*o,Zn)}n.restore()}}function fT(n,e,t){const i=e.hook.age;if(i>=.22)return;const s=t*Math.SQRT1_2,r=e.hook.x*t,o=e.hook.z*s,a=e.hook.toX*t,l=e.hook.toZ*s,c=1-i/.22;n.save(),n.globalCompositeOperation="lighter",n.globalAlpha=c,n.lineCap="round",n.beginPath(),n.moveTo(r,o),n.lineTo(a,l),n.strokeStyle=rl,n.lineWidth=t*.1,n.stroke(),n.strokeStyle=Zn,n.lineWidth=t*.035,n.stroke(),zt(n,ol,a,l,t*.7,t*.7),Ze(n,a,l,t*.22,t*.3,Zn),n.restore()}function dT(n,e,t){const i=e.bloomDuration;for(const s of e.blooms){if(s.ticks>=i)continue;const r=s.ticks/i,o=1-Math.max(0,1-s.ticks/fa)**3,a=Math.min(1,(1-r)*7),l=s.ticks%e.bloomInterval/e.bloomInterval,c=Math.max(0,1-Math.abs(l-.5)*4)**2,h=t*Jr;n.save(),n.translate(s.x*t,s.z*t*Math.SQRT1_2),n.scale(h,h*Math.SQRT1_2),n.globalCompositeOperation="lighter",n.globalAlpha=a*(.42+.48*c),zt(n,ll,0,0,1.5*o,1.5*o),n.lineCap="round",n.rotate(r*.23),n.scale(o,o);for(let f=0;f<6;f++){n.rotate(jn/6),n.globalAlpha=(.58+.37*c)*a,n.strokeStyle=al,n.lineWidth=.018,n.stroke(cT),n.beginPath(),n.arc(0,0,1,-1.56,-.93),n.lineWidth=.014,n.stroke(),n.save(),n.translate(.089,-.63),n.rotate(1.07),n.scale(.158,.226+.13*c),n.fillStyle=Zs,n.fill(cf),n.restore(),n.globalAlpha=a,Ze(n,-.155,-.88,.056+c*.075,.116+c*.11,Zs);const d=(r*2+f*.37)%1;n.globalAlpha=a*Math.sin(d*Math.PI),Ze(n,.25+.19*d,-.58-.46*d,.038,.083,St)}n.globalCompositeOperation="source-over",n.globalAlpha=a;const u=.192+.062*c;n.scale(u,u*1.3),hd(n),n.restore()}if(e.ranks.overgrowth)for(let s=0;s<e.blooms.length;s++){const r=e.blooms[s];if(!(r.ticks>=i))for(let o=s+1;o<e.blooms.length;o++){const a=e.blooms[o];if(a.ticks>=i)continue;const l=r.x*t,c=r.z*t*Math.SQRT1_2,h=a.x*t,u=a.z*t*Math.SQRT1_2;n.save(),n.globalCompositeOperation="lighter",n.globalAlpha=.55,n.lineCap="round",n.beginPath(),n.moveTo(l,c),n.lineTo(h,u),n.strokeStyle="#0c2a1b",n.lineWidth=t*.045,n.stroke(),n.strokeStyle="#14bb8a",n.lineWidth=t*.016,n.stroke();const f=6;for(let d=1;d<f;d++){const p=d/f,_=l+(h-l)*p,m=c+(u-c)*p,g=d%2?1:-1,v=Math.sin(p*Math.PI*3+e.time*2)*t*.05;n.globalAlpha=.65,Ze(n,_+g*v,m-t*.03,t*.045,t*.075,Zs)}n.restore()}}}function pT(n,e,t,i,s){const r=e.id?1:1-(i-e.retired)/.14;if(!(r<=0)){if(n.save(),n.globalCompositeOperation="lighter",sT(n,e,t,r,s),e.id){const o=lf(e.samples);if(n.translate((e.x+e.launchX*o)*t,(e.z-1+e.launchZ*o)*t*Math.SQRT1_2),n.rotate(-Math.atan2(Math.sin(e.heading),Math.cos(e.heading)*Math.SQRT1_2)),e.kind==="slice"){const a=t*1.34*Math.min(1,.42+e.age*7);s==="fern"?aT(n,a,e.age*3):l1(n,a,e.returning,e.age*3)}else e.woven?(zt(n,qs,0,0,t*.7,t*1.18),n.scale(t,t),n.globalCompositeOperation="source-over",n.beginPath(),n.moveTo(0,.61),n.lineTo(-.22,-.07),n.lineTo(0,-.51),n.lineTo(.22,-.07),n.closePath(),n.fillStyle="#7352bf",n.fill(),n.strokeStyle=mn,n.lineWidth=.05,n.stroke(),Ze(n,0,-.06,.38,.45,St)):s==="ember"?rT(n,t,e.flare,i,e.id*2.7):s==="fern"?hT(n,t,e.seed,e.age):a1(n,t,Math.sin(i*18+e.id*2.7))}n.restore()}}function Oo(n,e,t,i,s,r){const o=1-(1-t)**3;for(let a=0;a<s;a++){const l=i+a*2.4,c=Math.sin(l),h=Math.cos(l),f=e*(.55+.45*Math.cos(i+a*4.1)**2)*o,d=f*c,p=f*h+e*.25*t*t,_=(1-t)*e*.055;n.fillStyle=a%3?r:St,n.beginPath(),n.moveTo(d,p),n.lineTo(d-h*_-c*_*2,p+c*_-h*_*2),n.lineTo(d-c*_*7,p-h*_*7),n.lineTo(d+h*_-c*_*2,p-c*_-h*_*2),n.fill(),a%3===0&&Ze(n,d,p,_*1.2,_*2,St)}}function mT(n,e,t,i){const s=i==="ember",r=i==="fern",o=e.age/.4;if(o>=1||e.kind==="arc"||e.kind==="meteor")return;const a=e.kind==="slice",l=r?al:a?s?rl:Ao:s?Lr:ns,c=t*(e.killed?1.15:.91);if(n.save(),n.translate(e.x*t,(e.z-1)*t*Math.SQRT1_2),n.globalCompositeOperation="lighter",n.globalAlpha=(1-o)**2*(a?.62:.38),e.kind==="bloom"||e.kind==="keg"){n.globalAlpha=1-o,Ze(n,0,0,c*.16*(1-o),c*.47*(1-o),e.kind==="keg"?Lr:Zs),n.restore();return}if(zt(n,r?ll:s?ol:a?js:Uo,0,0,c,c),n.globalAlpha=1-o,o<.42){const h=1-o/.42;if(n.save(),n.rotate(-e.angle+(a?Math.PI/2:.34)),a){const u=c*(1-h);n.lineWidth=1.8*h,n.strokeStyle=r?Zs:s?Zn:"#ff94c7",n.beginPath(),n.moveTo(-u*.29,-c),n.quadraticCurveTo(.3*c,0,-u*.29,c),n.stroke(),Ze(n,0,u,.09*c*h,.65*c*h,St),Ze(n,0,-u,.09*c*h,.65*c*h,St)}Ze(n,0,0,c*h*.25,c*h*(a?1.17:.67),St),n.restore(),n.globalAlpha=h*.7,qt(n,0,0,c*(.72-.56*h*h),1+2*h,l)}n.globalAlpha=(1-o)*.87,Oo(n,c*1.26,o,e.angle+e.x*.31,e.killed?9:5,l),n.restore()}function gT(n,e,t){const i=e.orbit,s=i.age/ac;if(s>=1)return;const r=t*rf;n.save(),n.translate(e.x*t,(e.z-.8)*t*Math.SQRT1_2),n.scale(1,Math.SQRT1_2),n.rotate(-i.angle),n.globalCompositeOperation="lighter";const o=Math.min(1,(1-s)*9,s*16);n.globalAlpha=.33*o,qt(n,0,0,r,1.25,Ao);for(let a=0;a<2;a++){n.rotate(Math.PI);const l=a?Ao:mn;for(let c=0;c<18;c++){const h=c/18,u=Math.PI*.5+h*1.96;n.beginPath(),n.arc(0,0,r,u,u+.115),n.globalAlpha=(1-h)*o*.29,n.strokeStyle=l,n.lineWidth=(1-h)*t*.77,n.stroke(),n.globalAlpha=(1-h)*o,n.lineWidth=(1-h)*t*.15,n.stroke(),c%4===1&&Ze(n,Math.cos(u)*r*1.13,Math.sin(u)*r*1.13,t*.085,t*.16,St)}n.save(),n.translate(0,r),n.rotate(-Math.PI/2),n.globalAlpha=o,l1(n,t*1.2*o,a===0,s*2),n.restore()}n.restore()}function _T(n,e,t){const i=t*Math.SQRT1_2;n.save(),n.globalCompositeOperation="lighter",n.lineJoin="round";for(const s of e.links){const r=s.age/Wg;if(r>=1)continue;const o=s.x*t,a=(s.z-1)*i,l=(s.toX-s.x)*t,c=(s.toZ-s.z)*i;n.beginPath(),n.moveTo(o,a),n.lineTo(o+l*.42-c*.09,a+c*.42+l*.09),n.lineTo(o+l*.54+c*.12,a+c*.54-l*.12),n.lineTo(o+l,a+c),n.globalAlpha=.55*(1-r),n.strokeStyle="#633aff",n.lineWidth=t*.37,n.stroke(),n.strokeStyle=mn,n.globalAlpha=Math.min(1,1.5*(1-r)),n.lineWidth=t*.103,n.stroke();const h=t*(.28+.38*r);Ze(n,o+l,a+c,h*.65,h,St),qt(n,o+l,a+c,h,1.3,mn)}n.restore()}function vT(n,e,t){const i=e.flare.age;if(i>=.95)return;const s=t*Math.SQRT1_2,r=t*e.flare.radius;n.save(),n.translate(e.flare.x*t,e.flare.z*s),n.globalCompositeOperation="lighter";const o=Math.max(0,1-i/.32);o>0&&(zt(n,cd,0,0,r*(.6+.9*o),r*(.6+.9*o)),Ze(n,0,0,r*.5*o,r*.5*o,St));const a=Math.min(1,i/.41),l=1-(1-a)**3;if(n.save(),n.scale(1,Math.SQRT1_2),n.globalAlpha=(1-a)**1.4,qt(n,0,0,r*(.2+.8*l),2.4*(1-a)+.6,Zn),qt(n,0,0,r*(.12+.74*l),1.1,rl),a<1){n.rotate(.45*a);for(let h=0;h<8;h++){n.rotate(Math.PI/4);const u=r*(.23+l*(h%2?.56:.88));Ze(n,0,u,.062*r*(1-a),r*.35*(1-a),h%2?Lr:Zn)}}n.restore();const c=10;for(let h=0;h<c;h++){const u=h/c*.45,f=i-u;if(f<0||f>.6)continue;const d=f/.6,p=h*2.39996,_=r*(.2+.95*(1-(1-d)**2)),m=Math.cos(p)*_,g=Math.sin(p)*_*Math.SQRT1_2-r*.4*d*d,v=r*.1*(1-d);n.globalAlpha=1-d,Ze(n,m,g,v,v*1.6,h%2?Zn:Lr)}n.globalAlpha=1,n.restore()}function xT(n,e,t){const i=e.star.age;if(i>=Mr+.5)return;n.save(),n.translate(e.star.x*t,e.star.z*t*Math.SQRT1_2),n.scale(1,Math.SQRT1_2),n.globalCompositeOperation="lighter";const s=t*of,r=Math.min(1,i/Mr);if(n.rotate(-i*2.3),i<Mr){n.globalAlpha=.48+.25*r,qt(n,0,0,s,1,"#bb8eff");for(let o=0;o<6;o++){n.rotate(jn/6),n.beginPath(),n.moveTo(s,0),n.bezierCurveTo(s*.86,-s*.61,s*.14,-s*.52,0,0),n.strokeStyle=o%2?"#bf66ff":"#719aff",n.lineWidth=t*.065,n.stroke();const a=(r*2+o*.42)%1,l=s*(1-a),c=-a*1.45;Ze(n,Math.cos(c)*l,Math.sin(c)*l,t*.1,t*.19,St)}}else{const o=(i-Mr)/.5;n.globalAlpha=(1-o)**2;const a=1-(1-o)**4;zt(n,qs,0,0,s*.86,s*.86),qt(n,0,0,s*(1+.19*o),t*(.14-.12*o),"#ee9fff"),qt(n,0,0,s*(.19+.85*a),1.4,mn);for(let l=0;l<12;l++){n.rotate(jn/12);const c=s*(l%2?.62:.9)*(.38+.62*a);n.beginPath(),n.moveTo(t*.35,0),n.quadraticCurveTo(c*.75,-t*.34,c,0),n.quadraticCurveTo(c*.67,t*.18,t*.35,0),n.fillStyle=l%2?"#7331c4":"#964bdb",n.fill(),Ze(n,c,0,t*.28,t*.12,mn)}Oo(n,s*.87,.25+.75*o,2.3,12,"#dfacff"),Ze(n,0,0,t*(1-o),t*1.23*(1-o),St)}n.restore()}function MT(n,e,t){const i=e.time-e.evolvedAt;if(i>.85)return;const s=i/.85;n.save(),n.translate(e.x*t,(e.z-1)*t*Math.SQRT1_2),n.globalCompositeOperation="lighter",n.globalAlpha=1-s,n.rotate(s*1.2),qt(n,0,0,t*(1.28+3*s),2,ns),Oo(n,4*t,s,.25,14,e.evolution==="eclipse"?Ao:mn),n.restore()}function yT(n,e,t){const i=e.star.age-to;if(i>.38)return;const s=t*qg;if(n.save(),n.translate(e.star.x*t,e.star.z*t*Math.SQRT1_2),n.globalCompositeOperation="lighter",i<0){const r=1+i/to;n.save(),n.scale(1,Math.SQRT1_2),n.globalAlpha=Math.min(1,r*6)*.85,zt(n,qs,0,0,s,s),qt(n,0,0,s,1,"#83a4ff"),qt(n,0,0,s*(1-.78*r),1.5,mn),n.rotate(r*1.6);for(let a=0;a<8;a++)n.rotate(jn/8),Ze(n,0,s,s*.055,s*(a%2?.07:.17),a%2?mn:St);n.restore();const o=Math.min(1,-i/.48);n.translate(o*s*1.32,-o*s*2.95),n.rotate(.42),n.globalAlpha=1-o**4,zt(n,qs,0,-s*.5,s*.49,s*2.3),Ze(n,0,-s*.75,s*.11,s*.97,mn);for(let a=0;a<5;a++){const l=(r*2+a*.23)%1;Ze(n,Math.cos(a*4.4)*s*.22,-s*l*1.42,s*.046,s*.08,mn)}n.rotate(r*3),a1(n,s*.91,1)}else{const r=i/.38,o=1-(1-r)**3;n.globalAlpha=1-r,n.save(),n.scale(1,Math.SQRT1_2),zt(n,qs,0,0,s*1.5,s*1.5),qt(n,0,0,s*(.22+o*.85),1+4*(1-r),mn),n.restore(),zt(n,Uo,0,0,s*(1-r),s*(1-r)),Ze(n,0,0,s*(1-r)*.55,s*(1-r)*.84,St),n.rotate(.36+r*.44),Ze(n,0,0,s*(1-r)*1.6,s*(1-r)*.12,mn),Oo(n,s*1.26,r,e.star.z,18,mn)}n.restore()}function G0(n,e,t,i,s){const r=i/.3,o=s*(.36+1.18*(1-(1-r)**3));n.save(),n.translate(e*s,t*s*Math.SQRT1_2),n.globalCompositeOperation="lighter",n.globalAlpha=1-r,zt(n,js,0,0,o*1.42,o),zt(n,Uo,0,-o*.35,o*.56,o*1.25),Oo(n,o*1.17,r,e+t,10,"#ff743c"),n.scale(1,Math.SQRT1_2),qt(n,0,0,o,1+3*(1-r),"#ff966b"),n.restore()}function H0(n,e,t,i,s,r,o){const a=r?Xa:Nc,l=(a-s-wa)/(a-wa),c=o*Math.SQRT1_2,h=e.launchX*o,u=(e.launchZ-(r?3.54:1.72))*c,f=t*o-h,d=i*c-u,p=c*(r?4.5:3.25),_=Math.max(0,l),m=h+_*f,g=u+_*d-4*p*_*(1-_),v=o*(r?.235:.2);if(n.save(),_===0){const T=(a-s)/wa;n.globalAlpha=T,qt(n,h,u,v*(3-1.7*T),1.6,"#ff987a")}n.globalCompositeOperation="lighter",_<.16&&(n.save(),n.globalAlpha*=1-_/.16,zt(n,js,h,u,o*.8,o*.8),Ze(n,h,u,v*2.7,v*2.5,"#ff9037"),n.restore()),n.lineCap="round";let y=m,M=g;for(let T=0;T<10&&_>T*.032;T++){const A=Math.max(0,_-(T+1)*.032),x=h+A*f,S=u+A*d-4*p*A*(1-A),P=1-T*.1;n.beginPath(),n.moveTo(y,M),n.lineTo(x,S),n.strokeStyle="#ff311a",n.lineWidth=v*P*1.46,n.globalAlpha=.46*P,n.stroke(),n.strokeStyle="#ffb251",n.lineWidth=v*P*.42,n.globalAlpha=.88*P,n.stroke(),(T===4||T===7)&&Ze(n,x+Math.cos(A*19)*v,S-v*.55,v*.22,v*.32,"#ff7946"),y=x,M=S}zt(n,js,m,g,v*3.3,v*3.3),_>0&&(n.globalAlpha=1),n.globalCompositeOperation="source-over",qt(n,m,g,v,1.5,"#ffe39c"),n.fillStyle="#671336",n.fill(),Ze(n,m,g,v*.73,v*.85,"#ff8843"),Ze(n,m,g,v*.39,v*.46,St),n.restore()}function bT(n,e,t,i,s){n.save(),n.translate(e,t-i);const r=Math.min(1,s/.42),o=Math.max(0,1-s/2.35);n.globalCompositeOperation="lighter",n.globalAlpha=o,zt(n,Uo,0,0,i*4*r,i*6*o),Ze(n,0,0,i*4*o,i*2*r,St),qt(n,0,0,i*(.5+s*5),i*.1*o+.3,ns),Oo(n,i*4,Math.min(1,s/1.45),.69,26,ns);for(let a=0;a<18;a++){const l=a*2.4,c=s/(1.3+.7*(a%4)/3);if(c>=1)continue;const h=i*(1-Math.exp(-c*6))*(1.5+a%5),u=i*(.04+.12*Math.sin(c*Math.PI)**2);Ze(n,Math.cos(l)*h,Math.sin(l)*h-i*c*2,u,u*1.75,St)}n.translate(0,-i*(.6+s)),n.scale(i,i),n.rotate(s*.35),n.strokeStyle=St,n.lineWidth=.055,n.beginPath(),n.moveTo(-.74,-.5),n.lineTo(-.34,-.08),n.lineTo(0,-.68),n.lineTo(.34,-.08),n.lineTo(.74,-.5),n.lineTo(.55,.32),n.lineTo(-.55,.32),n.closePath(),n.stroke(),n.restore()}function ST(n,e,t,i){const s=e.crown,r=jn/s.wheelCount,o=t*R0,a=t*8.5;n.save(),n.scale(1,Math.SQRT1_2),n.rotate(s.wheelAngle);for(let l=0;l<s.wheelCount;l++){const c=!s.embers[l].active,h=c?r-Math.asin(Fg/R0):r*.46;if(n.beginPath(),n.arc(0,0,o,-h,h),n.arc(0,0,a,h,-h,!0),n.closePath(),n.fillStyle=c?"#20d3ba5c":"#e5213b35",n.fill(),c){n.lineWidth=2,n.strokeStyle="#7effe9",n.stroke();for(let u=3;u<=7;u+=1.25){const f=u*t;n.beginPath(),n.moveTo(f-t*.28,-t*.37),n.lineTo(f,0),n.lineTo(f-t*.28,t*.37),n.stroke()}}else{n.beginPath(),n.moveTo(o,0),n.lineTo(a,0),n.strokeStyle="#ff756ee0",n.lineWidth=1.5,n.stroke();const u=t*ed;Ze(n,t*(1.85+i*1.2),0,u*1.3,u,"#ffd9a9")}n.rotate(r)}qt(n,0,0,o,2,"#f04255"),n.beginPath(),n.arc(0,0,o,-Math.PI/2,-Math.PI/2+jn*i),n.strokeStyle="#ffedb4",n.lineWidth=3.5,n.stroke(),n.restore()}function wT(n,e,t){const i=e.boss,s=e.crown,r=t*Math.SQRT1_2,o=i.x*t,a=i.z*r;if(n.save(),e.time-e.bossArrival<.75){const l=(e.time-e.bossArrival)/.75;n.globalCompositeOperation="lighter",n.globalAlpha=(1-l)**2,zt(n,qs,o,a-t*l,t*3,t*(2.6+l*3)),n.globalAlpha=1-l;for(let c=0;c<12;c++){const h=jn*c/12+l,u=l*(2+c%4*.61);Ze(n,o+Math.cos(h)*1.46*t,a+(Math.sin(h)*1.46-u)*r,t*.08,t*.24,c%2?ns:mn)}}else if(s.transition>0){const l=1-s.transition/eh;n.globalCompositeOperation="lighter",n.globalAlpha=Math.min(1,(1-l)*4),zt(n,qs,o,a-t,t*2.7,t*3),qt(n,o,a-t,t*1.66,2,mn);for(let c=0;c<8;c++){const h=l*1.2+c*jn/8;Ze(n,o+Math.cos(h)*t*1.66,a+Math.sin(h)*t*1.66-t,t*.11,t*.19,St)}}else if(s.pattern==="charge"&&s.age>Kn){const l=(s.age-Kn)/wo,c=Math.atan2(s.lane.dz,s.lane.dx);n.translate(o,a),n.scale(1,Math.SQRT1_2),n.rotate(c),n.globalCompositeOperation="lighter",n.globalAlpha=Math.sin(Math.PI*l),zt(n,js,-t,0,t*2.6,t*1.65);for(const h of[-1,1])for(let u=0;u<5;u++){const f=(l*2.3+u*.382)%1,d=Math.sin(f*Math.PI)*t;Ze(n,-t*f*2.4,h*t*(.8+u*.09),d*.68,d*.047,St)}}else if(s.pattern==="wheel"){const l=Math.min(1,s.age/Ki),c=t*ed;if(l<1)n.save(),n.beginPath(),n.rect((e.x-Hs)*t,(e.z-Hs)*r,2*Hs*t,2*Hs*r),n.clip(),n.translate(o,a),ST(n,e,t,l),n.restore();else for(const h of s.embers){if(!h.active)continue;const u=h.x*t,f=h.z*r;n.globalCompositeOperation="lighter";const d=Math.min(.11,s.age-Ki);n.beginPath(),n.moveTo(u,f),n.lineTo(u-h.vx*d*t,f-h.vz*d*r),n.lineWidth=c*.86,n.lineCap="round",n.strokeStyle="#fb43248c",n.stroke(),zt(n,js,u,f,c*2.7,c*2.7),n.globalCompositeOperation="source-over",qt(n,u,f,c,1.6,"#ffd594"),n.fillStyle="#b01834",n.fill(),Ze(n,u,f,c*.53,c*.85,St)}}n.restore()}function TT(n,e,t){for(const s of e.foes)s.hp&&s.warning&&H0(n,s,s.markX,s.markZ,s.warning,!1,t),e.time-s.burst<.3&&G0(n,s.markX,s.markZ,e.time-s.burst,t);if(e.rush&&e.time-e.rush.start<2.35&&bT(n,e.rush.x*t,e.rush.z*t*Math.SQRT1_2,t,e.time-e.rush.start),!e.boss)return;const i=e.crown;for(const s of i.seals)i.sealTime&&(s===i.seals[0]||i.sealTime<Xa-wa)&&H0(n,e.boss,s.x,s.z,i.sealTime,!0,t),e.time-i.sealBurst<.3&&G0(n,s.x,s.z,e.time-i.sealBurst,t);wT(n,e,t)}function AT(n,e,t){for(const i of e.foes){if(!i.hp||!i.warning)continue;const s=1-i.warning/Nc,r=t*Xg;n.save(),n.translate(i.markX*t,i.markZ*t*Math.SQRT1_2),n.scale(1,Math.SQRT1_2),qt(n,0,0,r,2,"#ff7964"),n.fillStyle="#c417334c",n.fill(),qt(n,0,0,r*s,1.5,"#ffb37e"),n.fillStyle="#ff343b86",n.fill(),n.strokeStyle="#ffccb4",n.lineWidth=2;for(let o=0;o<4;o++)n.rotate(jn/4),n.beginPath(),n.moveTo(-r*.1,r*.89),n.lineTo(0,r*.7),n.lineTo(r*.1,r*.89),n.stroke();n.restore()}}function ET(n,e,t,i,s,r){const o=e.releaseIn;if(!e.casting||o>12||o<-6)return;const a=o>0?(1-o/12)**2:1+o/6,l=e.attack===2,c=t*(l?.87:.54);n.save(),n.translate(i*t,s*t*Math.SQRT1_2),n.globalCompositeOperation="lighter",n.globalAlpha=a,zt(n,e.witch==="fern"?ll:r?l?cd:ol:l&&e.ranks.slice?js:Uo,0,0,c,c),Ze(n,0,0,c*.66,c*.51,St),n.rotate(e.time*7);for(let h=0;h<4;h++)n.rotate(jn/4),Ze(n,(1-a)*c,0,c*.09,c*.13,r?Zn:l?mn:ns);n.restore()}function RT(n,e,t){const i=Vg*t;n.save(),n.translate(e.x*t,e.z*t*Math.SQRT1_2),n.scale(1,Math.SQRT1_2),n.rotate(e.time*2),n.globalCompositeOperation="lighter",qt(n,0,0,i,t*.19,"#ff942338"),qt(n,0,0,i,t*.051,ns),qt(n,0,0,i*.91,t*.025,St);for(let s=0;s<16;s++){const r=i*(s%4?.087:.181);Ze(n,0,i,r*.6,r,St),n.rotate(jn/16)}n.restore()}function CT(n,e,t,i,s){if(e.atDawn)return;e.rush&&RT(n,e,t);const r=e.witch==="ember";e.evolution&&(MT(n,e,t),e.star.nova?xT(n,e,t):e.evolution==="eclipse"&&gT(n,e,t)),e.witch==="fern"?dT(n,e,t):r&&(uT(n,e,t),fT(n,e,t)),yT(n,e,t),ET(n,e,t,i,s,r);for(const h of e.shots)!h.anchored&&h.samples&&(h.launchX=i-h.trailX[0],h.launchZ=s-h.trailZ[0]+1,h.anchored=!0),pT(n,h,t,e.time,e.witch);for(const h of e.impacts)mT(n,h,t,e.witch);if(r&&vT(n,e,t),e.evolution==="loom"&&_T(n,e,t),AT(n,e,t),e.boss)return;n.textAlign="center",n.lineJoin="round";const o=Math.max(14,t*.49),a=e.x*t,l=(e.z-1.52)*Math.SQRT1_2*t;n.font=`700 ${o}px "Nunito Sans",sans-serif`;let c=0;for(const h of e.impacts){if(c===ur.length)break;if(h.age>=.56||h.kind==="arc")continue;const u=h.age/.56,f=h.x*t+Math.sin(h.angle)*u*.32*t,d=((h.z-1)*Math.SQRT1_2-.52-1.33*Math.sqrt(u))*t,p=o*(h.count>1?2:1.15);if(Math.abs(f-a)<p+.7*t&&Math.abs(d-o*.4-l)<.85*t+o*.65)continue;let _=!1;for(let g=0;g<c;g+=3)if(Math.abs(f-ur[g])<p+ur[g+2]&&Math.abs(d-ur[g+1])<o*1.28){_=!0;break}if(_)continue;ur[c++]=f,ur[c++]=d,ur[c++]=p,n.globalAlpha=Math.min(1,(1-u)*2.4);const m=h.count>1?`${h.amount} × ${h.count}`:String(h.amount);n.lineWidth=3,n.strokeStyle="#251532",n.strokeText(m,f,d),n.fillStyle=h.kind==="bloom"?al:h.killed?"#ffdf85":St,n.fillText(m,f,d)}n.globalAlpha=1}const ur=new Float32Array(24),Aa=Math.PI*2,hf="#fff6e2";function nh(n){const e=document.createElement("canvas");e.width=e.height=96;const t=e.getContext("2d"),i=t.createRadialGradient(48,48,0,48,48,48);return i.addColorStop(0,n+"f0"),i.addColorStop(.18,n+"9c"),i.addColorStop(.43,n+"44"),i.addColorStop(.7,n+"13"),i.addColorStop(1,n+"00"),t.fillStyle=i,t.fillRect(0,0,96,96),e}const LT=nh("#ff2d4e"),ud=nh("#ff5316"),V0=nh("#1be593"),PT=nh("#b9a98f");function Pr(n,e,t,i,s,r){n.drawImage(e,t-s,i-r,s*2,r*2)}function Eo(n,e,t,i,s,r){n.fillStyle=r,n.beginPath(),n.moveTo(e,t-s),n.quadraticCurveTo(e+i*.08,t-s*.12,e+i,t),n.quadraticCurveTo(e+i*.08,t+s*.12,e,t+s),n.quadraticCurveTo(e-i*.08,t+s*.12,e-i,t),n.quadraticCurveTo(e-i*.08,t-s*.12,e,t-s),n.fill()}function IT(n,e,t,i,s,r){n.beginPath(),n.arc(e,t,i,0,Aa),n.lineWidth=s,n.strokeStyle=r,n.stroke()}function NT(n,e,t,i){const s=t*Math.SQRT1_2,r=e.aimX-e.originX,o=e.aimZ-e.originZ,a=Math.hypot(r,o)*t;if(a<1)return;const l=e.intent>0,c=l?1-e.intent/Dc:1,h=l?0:1-e.dash/Uc,u=Zg*t;n.save(),n.translate(e.originX*t,e.originZ*s),n.scale(1,Math.SQRT1_2),n.rotate(Math.atan2(o,r)),n.lineCap="round",l||(n.strokeStyle="#ffc69a42",n.lineWidth=u*.6,n.beginPath(),n.moveTo(0,0),n.lineTo(a*h,0),n.stroke()),n.save();const f=t*.73;n.beginPath(),n.rect(a*h+f,-u-3,a*(1-h)+u,2*u+6),n.clip(),n.beginPath(),n.moveTo(a*h,0),n.lineTo(a,0),n.globalAlpha=.73,n.lineWidth=u*2+2,n.strokeStyle="#f4514d",n.stroke(),n.lineWidth=u*2-1,n.globalAlpha=.47,n.strokeStyle="#461433",n.stroke(),n.strokeStyle="#eb3042",n.globalAlpha=.24+.4*c,n.lineWidth=u*(.25+1.58*c),n.stroke(),l&&e.intent<.16&&(n.strokeStyle="#ffdfae",n.globalAlpha=(.16-e.intent)*2.8,n.stroke()),n.globalAlpha=l?.65+.35*c:.9,n.strokeStyle=l?"#ffdb94":hf,n.lineWidth=t*.065;const d=l?0:a*h;for(let p=d+t*(i*(l?2.4:6.5)%1);p<a;p+=t*.78){const _=u*(.7+.3*c);n.beginPath(),n.moveTo(p-t*.26,-_*.58),n.lineTo(p,0),n.lineTo(p-t*.26,_*.58),n.stroke()}if(n.restore(),n.globalAlpha=1,!l){const p=a*h;n.globalCompositeOperation="lighter",Pr(n,LT,p-t*.47,0,t*.88,t*.88);for(let _=0;_<5;_++){const m=(_*.37+i*3%.37)*t,g=Math.sin(_*2.6+e.originX)*u*.9,v=t*(.22-_*.02);n.globalAlpha=.5-_*.08,Pr(n,PT,p-m,g,v,v*.8)}n.globalAlpha=.8,n.globalCompositeOperation="source-over",n.strokeStyle=hf,n.lineWidth=t*.05;for(let _=-1;_<=1;_+=2)n.beginPath(),n.moveTo(p-t*.1,_*u*.4),n.quadraticCurveTo(p-t*.55,_*u*.85,p-t*1.2,_*u*.65),n.stroke();n.globalAlpha=1}n.restore()}function DT(n,e,t,i){const s=t*Math.SQRT1_2,r=1-e.intent/kc,o=e.x*t,a=e.z*s,l=e.aimX*t,c=e.aimZ*s;n.save(),n.globalAlpha=.63+.35*r,n.strokeStyle="#9d122f",n.lineWidth=Math.max(3,t*.12),n.beginPath(),n.moveTo(o,a),n.lineTo(l,c),n.stroke(),n.strokeStyle=r>.8?"#fff3c2":"#ff9a69",n.lineWidth=Math.max(1.25,t*.045),n.stroke();const h=i*1.6%1;Eo(n,o+(l-o)*h,a+(c-a)*h,t*.1,t*.16,"#ffcf9e"),n.restore(),n.save(),n.translate(o,(e.z-.75)*s),n.globalCompositeOperation="lighter";const u=t*(.16+.42*r*r);n.globalAlpha=.3+.7*r,Pr(n,ud,0,0,u,u),Eo(n,0,0,u*.42,u*.64,"#fff3b0"),n.restore()}function kT(n,e,t){const i=t*Math.SQRT1_2,s=Math.atan2(e.vz*Math.SQRT1_2,e.vx),r=t*Yg;n.save(),n.translate(e.x*t,e.z*i),n.rotate(s),n.globalCompositeOperation="lighter",Pr(n,ud,-r*.6,0,r*1.7,r*1.7),n.globalCompositeOperation="source-over",n.beginPath(),n.moveTo(r*1.3,0),n.lineTo(r*.05,-r*.57),n.lineTo(-r*2.7,-r*.08),n.lineTo(-r*2.7,r*.08),n.lineTo(r*.05,r*.57),n.closePath(),n.strokeStyle="#70132b",n.lineWidth=2,n.stroke(),n.fillStyle="#ff412d",n.fill(),n.beginPath(),n.moveTo(r*1.3,0),n.lineTo(-r*.15,-r*.15),n.lineTo(-r*1.7,-r*.04),n.lineTo(-r*1.7,r*.04),n.lineTo(-r*.15,r*.15),n.closePath(),n.fillStyle="#ffd083",n.fill(),Eo(n,r*.95,0,r*.34,r*.2,"#fff6d8"),n.restore()}function UT(n,e,t,i){const s=t*Math.SQRT1_2,r=1-e.intent/ad;n.save(),n.translate(e.x*t,(e.z-3.23)*s);const o=Math.max(11,t*.4);n.fillStyle="#152436",n.beginPath(),n.arc(0,0,o,0,Aa),n.fill(),n.lineWidth=2,n.strokeStyle="#66ffbc",n.beginPath(),n.arc(0,0,o,-Math.PI/2,r*Aa-Math.PI/2),n.stroke(),n.scale(o/12,o/12),n.rotate(.2*Math.sin(i*15)),n.fillStyle="#ffdc84",n.beginPath(),n.moveTo(-7,4),n.bezierCurveTo(-3,1,-7,-6,0,-6),n.bezierCurveTo(7,-6,3,1,7,4),n.fill(),n.beginPath(),n.arc(0,5,1.8,0,Math.PI),n.fill(),n.restore(),n.save(),n.translate(e.x*t,e.z*s),n.scale(1,Math.SQRT1_2),n.globalCompositeOperation="lighter",n.globalAlpha=.25+.5*r,Pr(n,V0,0,0,t*1.1,t*1.1);for(let a=0;a<2;a++){const l=t*(.5+a*.42)*(.55+.45*r)+t*.08*Math.sin(i*5+a*2);n.globalAlpha=(.48-a*.14)*(.35+.65*r),IT(n,0,0,l,t*.055,"#1be593")}n.restore();for(let a=0;a<3;a++){const c=a*(Aa/3)+(1-r)*2.3*(a%2?1:-1),h=af*r,u=(e.x+Math.sin(c)*h)*t,f=(e.z+Math.cos(c)*h)*s;n.save(),n.translate(u,f),n.globalCompositeOperation="lighter",n.globalAlpha=r*r;const d=t*.3*r;Pr(n,V0,0,0,d,d),Eo(n,0,-d*.2,d*.46,d*.76,"#eafff0"),n.restore()}}function OT(n,e,t,i,s){const r=(e.x-i)*t,o=(e.z-s-.75)*t*Math.SQRT1_2,a=innerWidth/2-17,l=Math.max(32,innerHeight/2-(o<0?100:22));if(Math.abs(r)<a&&Math.abs(o)<l)return;const c=Math.min(a/Math.abs(r),l/Math.abs(o));n.save(),n.translate(i*t+r*c,s*t*Math.SQRT1_2+o*c),n.rotate(Math.atan2(o,r)),n.beginPath(),n.moveTo(12,0),n.lineTo(-7,9),n.lineTo(-3,0),n.lineTo(-7,-9),n.closePath(),n.fillStyle="#f33641",n.strokeStyle="#ffdf93",n.lineWidth=1.7,n.fill(),n.stroke(),n.restore()}function FT(n,e,t,i,s){for(const r of e.foes){if(r.kind<Ce)continue;const o=e.time-r.silenced;if(o<.29){n.save(),n.translate(r.x*t,(r.z-1.3)*t*Math.SQRT1_2),n.globalAlpha=1-o/.29;for(let a=0;a<7;a++)n.rotate(Aa/7),Eo(n,t*(.38+o*3.3),0,t*.21,t*.11,"#87ffdc");n.restore()}if(r.hp)if(r.kind!==Xe&&(r.intent>0||r.dash>0)&&OT(n,r,t,i,s),r.kind===Ce)(r.intent>0||r.dash>0)&&NT(n,r,t,e.time);else if(r.kind===Ue){r.intent>0&&DT(n,r,t,e.time);const a=e.time-r.released;if(a<.17){const l=t*(1-a/.17),c=r.originX*t,h=(r.originZ-.6)*t*Math.SQRT1_2;Pr(n,ud,c,h,l,l),Eo(n,c,h,l*.27,l*.53,hf)}}else r.kind===Xe&&r.intent>0&&UT(n,r,t,e.time)}for(const r of e.thorns)r.life>0&&kT(n,r,t)}const BT=""+new URL("luna-voice-CeIqU98j.mp3",import.meta.url).href,zT=""+new URL("ember-voice-DI6qo7Zc.mp3",import.meta.url).href,GT=""+new URL("fern-voice-CvmyCDte.mp3",import.meta.url).href,HT={luna:BT,ember:zT,fern:GT},VT={start:0,avoid:1,recover:2,evolve:3,king:4,win:5,lose:6},W0=2,WT=10,$T={bolt:.05,slice:.05,hit:.04,kill:.07,hurt:.08,xp:.03,choose:.05};class XT{ctx;master;limiter;noiseBuffer;spoken;banks={};witch="luna";request=0;lastRemark=-1/0;voices=0;muted=!1;last={};unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window,t=window.AudioContext??e.webkitAudioContext;if(!t)return;const i=new t;this.ctx=i;const s=i.createDynamicsCompressor();s.threshold.value=-12,s.knee.value=6,s.ratio.value=16,s.attack.value=.002,s.release.value=.12,s.connect(i.destination);const r=i.createGain();r.gain.value=.7,r.connect(s),this.master=r,this.limiter=s,this.noiseBuffer=this.makeNoise(i);const o=i.createBuffer(1,1,i.sampleRate),a=i.createBufferSource();a.buffer=o,a.connect(i.destination),a.start()}silence(){this.request++,this.spoken?.stop(),this.spoken=void 0}prepare(e=this.witch){return this.witch=e,this.banks[e]??=fetch(HT[e]).then(t=>{if(!t.ok)throw new Error(`Voice bank: ${t.status}`);return t.arrayBuffer()}).then(t=>new OfflineAudioContext(1,1,24e3).decodeAudioData(t)).catch(t=>{console.warn("Voice unavailable",t),delete this.banks[e]})}speak(e,t=0){const i=this.ctx,s=this.master;if(!i||!s||this.muted)return;const r=i.currentTime;if((e==="avoid"||e==="recover")&&r-this.lastRemark<36)return;this.lastRemark=r,this.silence();const o=this.request;this.prepare().then(a=>{if(!a||this.request!==o||i.currentTime-r>1.5)return;const l=i.createBufferSource();l.buffer=a,l.connect(s),l.start(Math.max(i.currentTime,r+t),VT[e]*W0,W0),this.spoken=l})}mute(e){this.muted=e,e&&this.silence(),this.master&&(this.master.gain.value=e?0:.7)}play(e){const t=this.ctx;if(!t||this.muted)return;t.state==="suspended"&&t.resume();const i=t.currentTime,s=$T[e];if(s!==void 0){const o=this.last[e];if(o!==void 0&&i-o<s)return;this.last[e]=i}if(this.voices>=WT)return;const r=e==="bolt"?pA[this.witch]:mA[e];this.voices++,r(this,t,i,this.release)}release=()=>{this.voices--};makeNoise(e){const t=e.createBuffer(1,e.sampleRate,e.sampleRate),i=t.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1;return t}bus(e){const t=e.createGain();return t.connect(this.master),t}noise(){return this.noiseBuffer}}function ei(n,e,t,i,s){n.frequency.setValueAtTime(t,e),n.frequency.exponentialRampToValueAtTime(Math.max(1,i),e+s)}function Bn(n,e,t,i,s){n.gain.setValueAtTime(0,e),n.gain.linearRampToValueAtTime(t,e+i),n.gain.exponentialRampToValueAtTime(8e-4,e+s)}function yn(n,e,t,i,s,r,o,a,l){const c=e.createBufferSource();c.buffer=n.noise();const h=e.createBiquadFilter();h.type=o,h.frequency.value=a,h.Q.value=l;const u=e.createGain();return Bn(u,i,r,.002,s),c.connect(h),h.connect(u),u.connect(t),c.start(i),c.stop(i+s+.02),c}function qT(n,e,t,i){const s=n.bus(e),r=.16,o=e.createOscillator();o.type="sine",ei(o,t,520,1180,r);const a=e.createGain();Bn(a,t,.5,.004,r),o.connect(a),a.connect(s),o.start(t),o.stop(t+r+.02);const l=e.createOscillator();l.type="triangle",ei(l,t,1560,2600,r*.7);const c=e.createGain();Bn(c,t,.14,.002,r*.7),l.connect(c),c.connect(s),l.start(t),l.stop(t+r),l.onended=()=>{s.disconnect(),i()}}function ZT(n,e,t,i){const s=n.bus(e),r=.14,o=e.createBufferSource();o.buffer=n.noise();const a=e.createBiquadFilter();a.type="bandpass",a.Q.value=1.4,a.frequency.setValueAtTime(3400,t),a.frequency.exponentialRampToValueAtTime(900,t+r);const l=e.createGain();Bn(l,t,.42,.001,r),o.connect(a),a.connect(l),l.connect(s),o.start(t),o.stop(t+r+.02),o.onended=()=>{s.disconnect(),i()}}function YT(n,e,t,i){const s=n.bus(e),r=.12,o=e.createOscillator();o.type="sine",ei(o,t,170,60,r);const a=e.createGain();Bn(a,t,.55,.001,r),o.connect(a),a.connect(s),o.start(t),o.stop(t+r+.02),yn(n,e,s,t,.03,.22,"highpass",2200,.8),o.onended=()=>{s.disconnect(),i()}}function KT(n,e,t,i){const s=n.bus(e),r=e.createOscillator();r.type="sine",ei(r,t,220,55,.14);const o=e.createGain();Bn(o,t,.5,.001,.14),r.connect(o),o.connect(s),r.start(t),r.stop(t+.16);const a=t+.05,l=yn(n,e,s,a,.22,.3,"lowpass",1600,.6);l.playbackRate.setValueAtTime(1,a),l.playbackRate.exponentialRampToValueAtTime(.4,a+.22),l.onended=()=>{s.disconnect(),i()}}function QT(n,e,t,i){const s=n.bus(e),r=.09,o=e.createOscillator();o.type="sine",ei(o,t,900,1500,r);const a=e.createGain();Bn(a,t,.26,.003,r),o.connect(a),a.connect(s),o.start(t),o.stop(t+r+.02),o.onended=()=>{s.disconnect(),i()}}function JT(n,e,t,i){const s=n.bus(e),r=[640,860,1180];r.forEach((o,a)=>{const l=t+a*.07,c=.22,h=e.createOscillator();h.type="triangle",h.frequency.setValueAtTime(o,l);const u=e.createGain();Bn(u,l,.3,.006,c),h.connect(u),u.connect(s),h.start(l),h.stop(l+c+.02),a===r.length-1&&(h.onended=()=>{s.disconnect(),i()})}),yn(n,e,s,t,.3,.1,"highpass",5e3,.5)}function jT(n,e,t,i){const s=n.bus(e),r=.18,o=e.createOscillator();o.type="sawtooth",ei(o,t,140,50,r);const a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=900;const l=e.createGain();Bn(l,t,.4,.002,r),o.connect(a),a.connect(l),l.connect(s),o.start(t),o.stop(t+r+.02),o.onended=()=>{s.disconnect(),i()}}function eA(n,e,t,i){const s=n.bus(e),r=1.1,o=e.createOscillator();o.type="triangle",ei(o,t,320,520,.5);const a=e.createGain();a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(.4,t+.1),a.gain.setValueAtTime(.4,t+.6),a.gain.exponentialRampToValueAtTime(8e-4,t+r),o.connect(a),a.connect(s),o.start(t),o.stop(t+r+.05);const l=e.createOscillator();l.type="sine",l.frequency.setValueAtTime(520*1.5,t);const c=e.createGain();c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(.16,t+.25),c.gain.exponentialRampToValueAtTime(6e-4,t+r*.9),l.connect(c),c.connect(s),l.start(t+.08),l.stop(t+r),yn(n,e,s,t+.05,r-.1,.1,"highpass",4500,.4),o.onended=()=>{s.disconnect(),i()}}function tA(n,e,t,i){const s=n.bus(e),r=1,o=e.createOscillator();o.type="sawtooth",ei(o,t,260,60,r);const a=e.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(1400,t),a.frequency.exponentialRampToValueAtTime(140,t+r);const l=e.createGain();l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(.42,t+.08),l.gain.exponentialRampToValueAtTime(7e-4,t+r),o.connect(a),a.connect(l),l.connect(s),o.start(t),o.stop(t+r+.05),yn(n,e,s,t,r*.6,.12,"lowpass",600,.6),o.onended=()=>{s.disconnect(),i()}}function nA(n,e,t,i){const s=n.bus(e),o=yn(n,e,s,t,.05,.22,"bandpass",2600,1.2);o.onended=()=>{s.disconnect(),i()}}function iA(n,e,t,i){const s=n.bus(e),r=yn(n,e,s,t,.56,.38,"bandpass",480,1.3),o=e.createOscillator();o.type="triangle",ei(o,t,155,380,.44);const a=e.createGain();Bn(a,t,.34,.16,.53),o.connect(a).connect(s),o.start(t),o.stop(t+.55),r.onended=()=>{s.disconnect(),i()}}function sA(n,e,t,i){const s=n.bus(e);yn(n,e,s,t,.16,.22,"highpass",2100,.8);const r=yn(n,e,s,t,.29,.75,"bandpass",1480,10);r.onended=()=>{s.disconnect(),i()}}function rA(n,e,t,i){const s=n.bus(e),r=e.createOscillator(),o=e.createGain();ei(r,t,140,1510,.29),Bn(o,t,.35,.19,.45),r.connect(o).connect(s),r.start(t),r.stop(t+.5);const a=yn(n,e,s,t+.22,.68,.44,"bandpass",3280,3);a.playbackRate.exponentialRampToValueAtTime(.35,t+.87),a.onended=()=>{s.disconnect(),i()}}function oA(n,e,t,i){const s=yn(n,e,n.bus(e),t,.48,.57,"bandpass",370,2.8);s.playbackRate.exponentialRampToValueAtTime(.43,t+.45),s.onended=i}function aA(n,e,t,i){const s=yn(n,e,n.bus(e),t,.55,.33,"bandpass",1360,16);s.playbackRate.exponentialRampToValueAtTime(2.8,t+.55),s.onended=i}function lA(n,e,t,i){const s=n.bus(e);Bn(s,t,.22,.005,1.19);for(const r of[396,1054,1911]){const o=e.createOscillator();o.frequency.value=r,o.connect(s),o.start(t),o.stop(t+1.2),r===396&&(o.onended=i)}}function cA(n,e,t,i){const s=n.bus(e);yn(n,e,s,t,.061,.31,"bandpass",2400,.84);const r=yn(n,e,s,t,.34,.65,"lowpass",880,1.3);r.playbackRate.setValueAtTime(1.35,t),r.playbackRate.exponentialRampToValueAtTime(.34,t+.26),r.onended=()=>{s.disconnect(),i()}}function hA(n,e,t,i){const s=n.bus(e);yn(n,e,s,t,.31,.22,"bandpass",2400,2).playbackRate.exponentialRampToValueAtTime(.42,t+.28);const o=e.createOscillator(),a=e.createGain();ei(o,t,1450,878,.083),Bn(a,t,.084,.008,.48),o.connect(a).connect(s),o.start(t),o.stop(t+.51),o.onended=()=>{s.disconnect(),i()}}function uA(n,e,t,i){const s=n.bus(e);yn(n,e,s,t,.11,.4,"highpass",1900,.9),yn(n,e,s,t+.036,.44,.76,"lowpass",620,2.1);const r=e.createOscillator();ei(r,t,192,48,.28);const o=e.createGain();Bn(o,t,.64,.006,.52),r.connect(o).connect(s),r.start(t),r.stop(t+.54),r.onended=i}function fA(n,e,t,i){const s=n.bus(e);yn(n,e,s,t,.065,.39,"highpass",3200,.7);const r=e.createOscillator(),o=e.createGain();r.type="triangle",ei(r,t,390,83,.125),Bn(o,t,.56,.003,.2),r.connect(o).connect(s),r.start(t),r.stop(t+.21),r.onended=i}function dA(n,e,t,i){const s=n.bus(e);yn(n,e,s,t,.13,.39,"bandpass",3150,2.4).playbackRate.exponentialRampToValueAtTime(.49,t+.11);const o=e.createOscillator(),a=e.createGain();ei(o,t,980,430,.055),Bn(a,t,.29,.002,.16),o.connect(a).connect(s),o.start(t),o.stop(t+.17),o.onended=i}const pA={luna:qT,ember:fA,fern:dA},mA={slice:ZT,hit:YT,kill:KT,xp:QT,level:JT,hurt:jT,win:eA,lose:tA,choose:nA,warning:iA,ward:sA,evolve:rA,snort:oA,draw:aA,knell:lA,flare:cA,slam:uA,bloom:hA},$0={calm:24,hit:46,joy:19,resolve:33,cheer:11,shock:45,wink:25,down:52},gA=new gn({color:5385010,side:Ci});function X0(n){const e=[],t=[];for(let r=0;r<=20;r++){const o=r/20,a=.121+.417*o,l=1-(2*o-1)**2,c=.56+(n?.088:-.039)*l,h=.582-.64*a*a,u=.008+.023*Math.pow(l,.6);e.push(a,c+u,h,a,c-u*.75,h);const f=r*2;r&&t.push(f-2,f-1,f,f,f-1,f+1)}const i=new nn;i.setAttribute("position",new at(e,3)),i.setIndex(t);const s=new Et(i,gA);return s.visible=!1,s}function _A(n,e){const t=n.geometry,i=t.getAttribute("position"),s=t.getAttribute("uv"),r=new jt(new Float32Array(i.count*3),3),o=new jt(new Float32Array(i.count*3),3),a=new jt(new Float32Array(i.count*3),3);for(let l=0;l<i.count;l++){const c=i.getX(l),h=i.getY(l),u=i.getZ(l),f=Math.abs(c);if(f<.065||f>.632||u<.235||h<3.5||h>4.22)continue;const d=!e&&s.getX(l)>.9,p=Math.min(1,Math.abs(f-.329)/.206),_=e||d?1:it.smoothstep(h,3.52,3.72)*(1-it.smoothstep(h,4,4.19))*it.smoothstep(f,.068,.14)*(1-it.smoothstep(f,.51,.61)),g=3.81+(h-3.83)*(e?.018:d?.17:.08)-h,v=e?-.015:d?.009:0,y=_*(g-.039*(1-p*p)),M=_*(g+.088*(1-p*p));r.setXYZ(l,0,y,v),o.setXYZ(l,0,M,v),c<0&&a.setXYZ(l,0,M,v)}t.morphTargetsRelative=!0,t.morphAttributes.position=[r,o,a],n.updateMorphTargets()}class vA{lids=[];left;right;mouth;cell=-1;relaxed=X0(!1);relaxedRight=this.relaxed.clone();smiling=X0(!0);smilingRight=this.smiling.clone();constructor(e){this.relaxedRight.scale.x=this.smilingRight.scale.x=-1,e.getObjectByName("Head").add(this.relaxed,this.relaxedRight,this.smiling,this.smilingRight),this.left=e.getObjectByName("BrowL"),this.right=e.getObjectByName("BrowR"),e.traverse(t=>{if(!(t instanceof Et))return;const i=t.material;i.name==="mouth"&&(this.mouth=i.map),(i.name==="face"||i.name==="material")&&(_A(t,i.name==="material"),this.lids.push(t.morphTargetInfluences))})}pose(e,t,i,s=1){const r=e==="joy"||e==="cheer"||e==="hit",o=e==="wink",a=r||o?t:0,l=o?a*s:0;for(const u of this.lids)u[0]=i*(1-a),u[1]=a-l,u[2]=l;this.relaxed.visible=this.relaxedRight.visible=i>.76&&a<.2,this.smiling.visible=a-l>.75,this.smilingRight.visible=a>.75;const c=(e==="resolve"?-.36:e==="down"||e==="hit"?.29:0)*t;this.left.rotation.z=c,this.right.rotation.z=-c;const h=t>.3?$0[e]:$0.calm;h!==this.cell&&(this.cell=h,this.mouth.offset.set(h%8/8,(Math.floor(h/8)-3)/8-(h===24?0:.006)))}}const Ea=2,rt=it.smoothstep,xA=new Mi,q0=new pn;class Hn{saved=new pn;active=!1;joint;constructor(e,t){this.joint=e.getObjectByName(t)}turn(e,t,i){this.active||this.saved.copy(this.joint.quaternion),this.active=!0,q0.setFromEuler(xA.set(e,t,i)),this.joint.quaternion.premultiply(q0)}restore(){this.active&&(this.joint.quaternion.copy(this.saved),this.active=!1)}}class MA{face;spine;head;right;left;elbow;wrist;wand;thigh;tail;lock;calf;brim;wings;scarf;entrance=0;pose="calm";start=-1/0;duration=0;expression="calm";witch;constructor(e,t){this.witch=t,this.face=new vA(e),this.spine=new Hn(e,"Spine"),this.head=new Hn(e,"Head"),this.right=new Hn(e,"UpperArmR"),this.left=new Hn(e,"UpperArmL"),this.elbow=new Hn(e,"ForearmR"),this.wrist=new Hn(e,"HandR"),this.wand=new Hn(e,"GripL"),this.thigh=new Hn(e,"ThighR"),this.tail=new Hn(e,"HairTipL"),this.lock=new Hn(e,"HairTipR"),this.calf=new Hn(e,"ShinR"),t==="luna"&&(this.brim=new Hn(e,"Hat")),t==="ember"&&(this.scarf=new Hn(e,"Scarf")),t==="fern"&&(this.wings=[new Hn(e,"FanL"),new Hn(e,"FanR")])}restore(){this.spine.restore(),this.head.restore(),this.right.restore(),this.left.restore(),this.elbow.restore(),this.wrist.restore(),this.wand.restore(),this.thigh.restore(),this.tail.restore(),this.lock.restore(),this.calf.restore(),this.brim?.restore(),this.scarf?.restore(),this.wings?.[0].restore(),this.wings?.[1].restore()}fan(e,t){this.wings&&(this.wings[0].turn(0,e,t),this.wings[1].turn(0,-e,-t))}react(e,t,i){this.pose=e,this.start=t,this.duration=i}salute(e,t){this.right.turn(-1.56*e+.42*t,-.34*e+.18*t,-.74*e-.06*t),this.elbow.turn(-.72*e-.08*t,.19*e+.29*t,-.45*e+.47*t),this.wrist.turn(-.36*e-.05*t,.36*e-.15*t,.13*e-.12*t)}poseForPlayer(e){const t=rt(e,0,.14)*(1-rt(e,.14,.36)),i=rt(e,.09,.45)*(1-rt(e,1.35,1.86)),s=i*rt(e,.54,.82),r=i-s,o=Math.sin((e-.49)*9)*s;if(this.spine.turn(.1*t-.032*s,-.042*i,-.055*r+.031*s),this.tail.turn(.16*i,0,.15*s+.05*o),this.lock.turn(.12*i,0,-.16*s-.06*o),this.witch==="luna")this.right.turn(-.47*r-.02*s,.62*r-.33*s,-.71*r-.91*s),this.elbow.turn(-.33*r-.42*s,-.2*r-.05*s,.93*r+.73*s),this.wrist.turn(.45*s,-.46*r-.13*s,-.44*s+.09*o),this.head.turn(.06*r-.04*s,-.17*r,.11*r+.16*s),this.brim?.turn(.07*t,-.13*s,-.094*s),this.thigh.turn(-.14*s,0,-.2*s),this.calf.turn(.82*s+.07*o,0,0);else if(this.witch==="ember")this.salute(i,s),this.right.turn(-.12*r-.29*s,-.029*i,.05*i),this.wrist.turn(0,.36*i,.06*i),this.head.turn(.16*i,.03*i,.25*i-.04*o),this.scarf?.turn(.22*i,-.23*s,.21*o),this.left.turn(-.17*s,-.09*i,-.26*i),this.wand.turn(-.19*s,0,.14*i),this.thigh.turn(-.12*r,0,-.071*i),this.calf.turn(.36*r,0,0);else{this.right.turn(-.42*r-.47*s,.34*r-.04*s,-.42*r-.27*s),this.elbow.turn(-.19*r+.25*s,.22*r-.15*s,.1*r+.12*s),this.wrist.turn(-.59*r+.62*s,.21*r-.42*s,-.21*r-.29*s),this.wrist.turn(.85*s,-.035*s,.02*s),this.right.turn(.075*s,0,-.024*s);const a=s*(1-rt(e,1.12,1.58));this.head.turn(.08*r+.18*a-.04*o,-.13*r-.32*a,.09*r-.23*a),this.fan(.35*r-.09*s+.15*o,-.12*r+.11*s)}}animate(e,t,i=1/0){const s=e%8.6,r=e-this.start,o=t&&i<Ea,a=s-2.12,l=t&&a>0&&s<2.92&&(i<a||i-a>=Ea);let c=l?"wink":r<this.duration?this.pose:"calm",h=l?rt(s,2.12,2.27)*(1-rt(s,2.74,2.92)):rt(r,0,.06)*(1-rt(r,this.duration-.15,this.duration));const u=o?rt(i,0,.18)*(1-rt(i,1.68,Ea)):0,f=l?h*(1-u):0;let d=1;o&&u>.01&&(h=u,this.witch==="luna"?(c=i<.56?"shock":"wink",c==="wink"&&(h*=rt(i,.56,.67))):this.witch==="ember"?(c=i<.62?"cheer":"wink",d=rt(i,.62,.76)):(c="joy",h*=1-rt(i,.55,.7)+rt(i,1.32,1.5)));const p=Math.min(Math.abs(s-1.08),Math.abs(s-4.91),Math.abs(s-5.17),Math.abs(s-7.77));if(this.expression=h>.3?c:"calm",this.face.pose(c,h,(1-u)*(1-rt(p,.012,.088)),d),this.scarf){const _=e*(t?3.3:8.4);this.scarf.turn(-.09+.09*Math.cos(_),.16*Math.sin(_*.63),.1*Math.sin(_))}if(this.wings){const _=e*(t?3.8:7.9);this.fan(.05+.18*Math.sin(_),.053*Math.cos(_))}if(t){const _=Math.sin(e*2.3);if(this.witch==="ember")this.left.turn(-.283,.088,.031+_*.045),this.wand.turn(-.173,-.191,-.139+.05*_),this.right.turn(-.687,-.038,.752-f*.29),this.elbow.turn(.065,.246,-.053+f*.87),this.wrist.turn(.196,1.209-f*.6,-.555+f*.43);else if(this.witch==="fern"){const m=f;this.left.turn(-.14,.22,.08+.06*_),this.wand.turn(-.42+.04*_,.06,-.425+.065*m),this.right.turn(-.39-.13*m,-.07,.22),this.elbow.turn(-.855,.041,.605),this.wrist.turn(.232,.036,.457),this.head.turn(-.04,-.13,.14-.18*m),this.spine.turn(.146*m,-.045,-.058)}else this.right.turn(-.69,.17,.29),this.left.turn(-.08,-.21,.02);this.spine.turn(.014*_,0,.021*_),this.tail.turn(.029*_,0,.081*Math.sin(e*2.3-.54)),this.lock.turn(-.023*_,0,.066*Math.sin(e*2.3-.88)),this.brim?.turn(.032*Math.sin(e*2.3-.41),0,0)}if(o&&this.poseForPlayer(i),l)this.head.turn(-.04*f,0,.16*f);else{if(o)return;c==="hit"?(this.spine.turn(-.21*h,0,-.08*h),this.head.turn(-.08*h,0,.12*h)):(c==="joy"||c==="wink")&&this.head.turn(-.055*h,0,.09*h)}}cast(e,t,i,s){if(this.witch==="luna")return;const r=rt(t,0,i*.55)*(1-rt(t,i*.55,i)),o=rt(t,i*.58,i)*(1-rt(t,i,1)),a=s*(o-r*.62);if(this.witch==="fern"){const l=e===1,c=s*r;if(this.fan(.19*c-.16*a,(e===2?.2:.069)*a),e===2){const h=s*rt(t,.05,i)*(1-rt(t,i,1));this.spine.turn(-.22*h,-.48*r*s,.16*h),this.head.turn(.15*h,.34*r*s,-.19*h),this.right.turn(-.36*h,0,.54*h),this.wrist.turn(0,.57*h,-.36*h)}this.left.turn((l?.49:-.22)*a,.16*a,(l?-.43:.37)*a),this.wand.turn((l?-.58:.39)*a,.21*a,(l?-.46:.54)*a),this.right.turn(-.29*c,.22*c,(l?-.71:.43)*a),this.elbow.turn(-.27*a,.17*a,.43*c);return}if(e===2){const l=s*rt(t,i,i+.1)*(1-rt(t,i+.1,1));this.scarf?.turn(.18*a-.28*l,.27*l,0),this.spine.turn(.16*a-.54*l,.26*a,-.12*l),this.head.turn(.23*l,-.14*a,.08*a),this.left.turn(-.52*a-.37*l,.24*a,.3*a),this.wand.turn(.71*a,0,-.17*a),this.right.turn(-.13*a,0,-.44*a)}else{const l=e?-a:a;this.scarf?.turn(.1*a,-.28*l,0),this.spine.turn(.04*a,.25*l,.11*l),this.head.turn(0,-.16*l,-.09*l),this.left.turn(-.16*a,.37*l,.25*l),this.wand.turn(.33*a,0,.49*l),this.right.turn(.21*a,-.29*l,-.23*l)}}celebrate(e){this.entrance=Math.atan2(Math.sin(e),Math.cos(e))}victory(e,t){const i=rt(t,.03,.42),s=rt(t,.19,.41)*(1-rt(t,.41,.56)),r=it.clamp((t-.48)/.67,0,1),o=4*r*(1-r),a=rt(t,.45,1.12),l=rt(t,1.09,1.2)*(1-rt(t,1.2,1.43)),c=rt(t,1.22,1.58),h=c*Math.sin((t-1.56)*15)*Math.exp(-Math.max(0,t-1.8)*2.7),u=Math.sin(Math.max(0,t-1.16)*17)*Math.exp(-Math.max(0,t-1.16)*4);if(e.rotation.y=this.entrance*(1-i)+Math.PI*2*a-.18*c,e.position.y=.62*o,e.scale.y=e.scale.x*(1-.072*s-.09*l+.028*u),this.spine.turn(.29*s-.14*o+.25*l,.12*o,-.08*c),this.head.turn(.16*s-.1*o+.15*l-.08*c,.13*c,.105*c+.09*u),this.brim?.turn(.14*u,0,.16*o),this.witch==="ember"){const _=rt(t,1.26,1.52)*(1-rt(t,1.7,2.14));this.scarf?.turn(.11*o-.28*l,.48*o,.18*u),this.left.turn(-.38*s,.26*c,.86*o+.68*c+.66*_),this.wand.turn(.2*o+.1*c+.3*_-.14*u,-.66*o-.7*c,.77*o+.48*c+.83*_),this.right.turn(-.31*s-.69*c,-.04*c,-1.41*o+.75*c),this.elbow.turn(.065*c,.25*c,-.05*c),this.wrist.turn(.2*c,1.2*c,-.56*c),this.salute(c,rt(t,1.67,1.95))}else if(this.witch==="fern"){const _=rt(t,1.32,1.73)*(1-rt(t,1.82,2.32));this.fan(.4*s-.23*o+.35*_,.24*o-.14*_),this.spine.turn(.39*_,-.17*c,.13*c),this.head.turn(-.06*c,.09*c,-.14*c),this.right.turn(-.39*c,-.07*c,-1.24*o+.22*c),this.elbow.turn(-.85*c,.04*c,.61*c),this.wrist.turn(.23*c,.04*c,.46*c),this.right.turn(-.39*c,-.04*c,-.29*c),this.elbow.turn(.25*c,-.15*c,.12*c),this.wrist.turn(1.47*c,-.45*c,-.27*c),this.left.turn(-.36*s,.18*c,.47*o+.31*c+.11*_),this.wand.turn(-.55*c,-.32*c,.07*c-.38*_),e.scale.y*=1-.064*_}else this.right.turn(-.36*s-.27*c,0,-.93*o-1.08*c+.06*h),this.elbow.turn(-.16*c,0,1.09*c-.26*h),this.wrist.turn(0,.93*c,.19*c-.25*h),this.left.turn(-.44*s,-.15*c,.48*o+.21*c),this.wand.turn(.5*c-.21*u,-.05*c,-.18*c);const f=(this.witch==="fern"?.34:1)*rt(t,1.28,1.64)*(1-rt(t,2.04,2.42));this.thigh.turn(-.22*f,0,-.16*f),this.calf.turn(1.02*o+.95*f,0,0),this.tail.turn(.36*o-.23*u,0,.48*o-.13*f),this.lock.turn(.24*o-.17*u,0,.33*o+.16*f);const d=t<.42?"shock":t<1.27?"joy":this.witch==="fern"?t<2.09?"joy":"calm":t<1.77?"cheer":"wink",p=this.witch==="ember"?1:1-rt(t,2.26,2.5);this.expression=d,this.face.pose(d,p,0,rt(t,1.77,1.9))}}const da=it.smoothstep,yA=new Path2D("M0 19C-5 14 -21 5 -21 -7C-21 -20 -7 -23 0 -13C7 -23 21 -20 21 -7C21 5 5 14 0 19Z"),bA=new Path2D("M-18 -6C-18 -17 -6 -20 0 -9Q9 -19 16 -10Q5 -8 -1 3Q-9 -2 -16 0Z"),SA=new Path2D("M15 0Q23 0 34 -14Q36 -5 30 -1L33 -1Q32 4 26 5L29 6Q28 11 18 10L12 6Z"),wA=new Path2D("M0 -27L6 -8L21 -17L12 -3L30 2L10 7L17 20L3 12L-3 29L-7 11L-22 17L-13 3L-29 -1L-10 -6L-16 -21L-4 -12Z"),ih=new Path2D("M1 -20Q3 -3 17 0Q3 3 -1 21Q-3 4 -18 0Q-3 -3 1 -20Z"),TA=new Path2D("M1 3Q8 -17 23 -21C29 -23 26 -5 17 0Q24 9 12 17Q8 20 1 3Z"),AA=new Path2D("M3 1Q10 -13 22 -17Q22 -5 15 -2ZM5 3Q19 0 15 9Q10 18 5 3Z"),EA=new Path2D("M8 -4Q13 -12 20 -14Q18 -9 8 -4M7 5Q17 1 13 8Q11 12 7 5"),RA=new Path2D("M0 3Q-1 -9 -7 -10M0 3Q1 -9 7 -10"),CA=new Path2D("M0 -11Q5 -14 7 -9Q9 0 0 12Q-9 0 -7 -9Q-5 -14 0 -11"),c1={luna:"#ff6495",ember:"#ff973d",fern:"#ffaca0"},h1={luna:.62,ember:.45,fern:.68},Zl=new L,jh=new L;function Ya(n,e,t,i){n.strokeStyle=i,n.stroke(e),n.fillStyle=t,n.fill(e)}function LA(n,e){n.rotate(-.16+.14*Math.sin(7*e));for(let t=-1;t<=1;t+=2)n.save(),n.scale(t,1),n.rotate(.18*Math.sin(15*e)),Ya(n,SA,"#fff5da","#d67e71"),n.restore();Ya(n,yA,"#db245d","#ffe396"),n.fillStyle="#ff81a1",n.fill(bA),n.fillStyle="#fff9dd",n.beginPath(),n.ellipse(-11,-11,4,2.4,-.48,0,Math.PI*2),n.fill(),n.translate(10,-5),n.scale(.35,.38),n.fill(ih)}function PA(n,e){n.rotate(.83*e-.32),Ya(n,wA,"#ff6533","#ffcc5b"),n.rotate(-1.2*e),Ya(n,ih,"#fffbd2","#ffad2a")}function IA(n,e){n.rotate(-.22+.34*Math.sin(7*e));for(let t=-1;t<=1;t+=2)n.save(),n.scale(t*(.74+.26*Math.cos(e*22)),1),Ya(n,TA,"#74234e","#ffe7a1"),n.fillStyle="#ff8b84",n.fill(AA),n.fillStyle="#c1fff1",n.fill(EA),n.restore();n.strokeStyle="#fff6b0",n.lineWidth=1.7,n.stroke(RA),n.beginPath(),n.ellipse(0,2,2.1,6.5,0,0,Math.PI*2),n.fillStyle="#ffe999",n.fill()}const NA={luna:LA,ember:PA,fern:IA};function DA(n,e,t,i){const s=1-(1-Math.min(1,t*2.5))**3;for(let r=0;r<11;r++){const o=r*2.39996+.39*t,a=(32+r%4*6)*s,l=Math.max(0,Math.sin(t*6.5-r*.71)),c=e==="fern"&&r%3===0,h=(c?.4:.085+.21*l)*(1-i)*s;n.save(),n.translate(Math.cos(o)*a,Math.sin(o)*a+(c?105*t*t:-t*8)),n.scale(h,h),n.fillStyle=r%2?"#fff5bb":c1[e],c&&n.rotate(o+6*t),n.fill(c?CA:ih),n.restore()}}function kA(n,e){for(let t=1;t<=5;t++){const i=(.33-.04*t)*da(e,.04*t,.04*t+.14);n.save(),n.translate(6*t+13*Math.sin(5*e-t*.6),t*16),n.scale(i,i),n.fillStyle=t%2?"#ffadc6":"#fff2bd",n.fill(ih),n.restore()}}function UA(n,e,t,i,s,r,o){const a=o-h1[e],l=e==="ember",c=e==="fern",h=l?.83:1.28;if(a<=0||a>=h)return;const u=da(a,h-.38,h);l?Zl.set(-.49,1.28,.77).applyMatrix4(i.matrixWorld).project(s):Zl.set(-.09,c?.32:.21,-.035).applyMatrix4(t.matrixWorld).project(s);let f=(1+Zl.x)*innerWidth*.5,d=(1-Zl.y)*innerHeight*.5;if(l){const m=da(a,.05,.45);f-=r*.35*m,d-=r*(.07+.19*m+.12*u)}else{jh.set(0,.28,.55).applyMatrix4(i.matrixWorld).project(s);const m=da(a,c?.26:.12,.66),g=c?.67+.08*Math.sin(9*a):.81+.08*Math.cos(6*a),v=c?.25+.13*Math.sin(7*a):.38;f=it.lerp(f,(1+jh.x)*innerWidth*.5-g*r,m),d=it.lerp(d-.11*r,(1-jh.y)*innerHeight*.5-v*r,m),d-=(u*.32+(c?.04:.12)*Math.sin(a*3.5))*r}const p=r/148*(l?.73:c?.95:.88);n.save(),n.translate(f,d),n.scale(p,p),n.lineJoin="round",n.lineWidth=3.4,n.globalAlpha=1-u,DA(n,e,a,u),e==="luna"&&kA(n,a);const _=da(a,0,.15)*(1+.2*Math.sin(a*20-1.5)*Math.exp(-a*3))*(1-u*.72);n.scale(_,_),n.shadowColor=c1[e],n.shadowBlur=8*p,NA[e](n,a),n.restore()}const OA=""+new URL("daybreak-DFiKg6dF.svg",import.meta.url).href,u1=new No().load(OA);u1.colorSpace=$t;const Oc=new le,f1=new le,Fc=new gn({map:u1,transparent:!0,depthTest:!1,depthWrite:!1}),Fo=new Et(new In(2,2),Fc);Fo.frustumCulled=!1;Fo.renderOrder=1e3;Fo.visible=!1;Fc.onBeforeCompile=n=>{n.uniforms.stageCenter={value:Oc},n.uniforms.stageScale={value:f1},n.vertexShader=`uniform vec2 stageCenter;
    uniform vec2 stageScale;
    varying vec2 vMapUv;
    void main() {
      vMapUv = (uv - stageCenter) * stageScale + .5;
      gl_Position = vec4(position.xy, 0., 1.);
    }`};function FA(n,e,t,i,s){const r=it.smootherstep(s,1.75,2.5),o=t>e,a=o?.5:.5-.25*r,l=o?.5-.211*r:.5;Oc.set(a,1-l),f1.set(e/(10*i),t/(5*i)),Fc.opacity=it.smoothstep(s,.58,1.14),Fo.visible=Fc.opacity>0,n.setViewOffset(e,t,e*(.5-a),t*(.5-l),e,t)}const pa=2*Math.PI,BA=["#fff4c4","#ffbd65","#ff8e90","#fbe4fd"],Z0=new Path2D("M0 -16L8 -3L22 -13L18 7L0 10L3 4L-1 0L2 -5Z"),Y0=new Path2D("M0 10L18 7L18 12L0 15Z");function zA(n,e,t,i,s){const r=(e-.22)/.7,o=it.smoothstep(r,.18,.91),a=Math.min(s/30,2.2)*(.63+.45*Math.sin(r*Math.PI));n.save(),n.translate(t,i-Math.sin(r*Math.PI)*s*1.49),n.globalAlpha=1-it.smoothstep(r,.52,1),n.lineJoin="round",n.lineWidth=1.45,n.strokeStyle="#85283d",n.shadowColor="#ffd564",n.shadowBlur=13;for(let l=-1;l<=1;l+=2)n.save(),n.scale(l*a,a),n.translate(53*o,23*o*o),n.rotate(o*1.8),n.fillStyle="#ffbd4d",n.fill(Z0),n.fillStyle="#ffe897",n.fill(Y0),n.stroke(Z0),n.stroke(Y0),n.fillStyle="#b71f4d",n.beginPath(),n.ellipse(11,2,2.3,3.2,.25,0,pa),n.fill(),n.restore();n.globalCompositeOperation="lighter",n.scale(a,a),n.strokeStyle="#ffe79a",n.lineWidth=2.2*(1-o),n.beginPath(),n.arc(0,0,21+51*o,0,pa),n.stroke(),n.fillStyle="#fff7c1";for(let l=0;l<12;l++){n.rotate(pa/12);const c=16+o*(l%2?84:51);n.beginPath(),n.ellipse(c,0,1+11*o,1.5,0,0,pa),n.fill()}n.restore()}function GA(n,e,t,i,s){const r=Math.min(t,i);n.save(),n.translate(t*Oc.x,i*(1-Oc.y));for(let o=0;o<76;o++){const a=o*.618034%1,l=e-.56-a*.77;if(l<=0)continue;const c=o*2.39996,u=(1-(1-Math.min(1,l*1.7))**3)*(.3+.45*(o*.376%1)),f=Math.cos(c)*u*t,d=Math.sin(c)*u*i-.18*i+(l-.3)**2*.14*i,p=it.smoothstep(Math.abs(f)/r,.13,.26),_=Math.max(1.9,r*.006)*(1+a);n.save(),n.translate(f,d),n.globalAlpha=s*p*Math.min(1,l*7,Math.max(0,(2.3-l)*2)),n.fillStyle=BA[o%4],o%3===0?(n.scale(_,_),n.beginPath(),n.moveTo(0,-2.8),n.quadraticCurveTo(.1,-.17,1.7,0),n.quadraticCurveTo(.1,.17,0,2.8),n.quadraticCurveTo(-.1,.17,-1.7,0),n.quadraticCurveTo(-.1,-.17,0,-2.8),n.fill()):(n.rotate(c+l*4),n.beginPath(),n.ellipse(0,0,_*.78*Math.abs(Math.cos(c+l*6)),_*1.65,0,0,pa),n.fill()),n.restore()}n.restore()}const HA=`<svg viewBox="0 0 400 165" role="img" aria-label="Midnight Coven" class="wordmark">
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
</svg>`,VA=`<svg class="clock-ribbon" viewBox="0 0 108 84" aria-hidden="true" preserveAspectRatio="none">
  <path d="M8 -6H100L98 52L85 51L82 61L54 70L26 61L23 51L10 52Z" fill="#20142f" stroke="#422035" stroke-width="3"/>
  <path d="M11 -6H97L95 49L84 48L80 58L54 67L28 58L24 48L13 49Z" fill="#481f43" stroke="#e9a357" stroke-width="1.6"/>
  <path d="M16 -6H92L91 44L81 44L77 54L54 62L31 54L27 44L17 44Z" fill="#241431" stroke="#a56a5c" stroke-width=".8"/>
  <path d="M27 54L54 62L81 54L54 66Z" fill="#ffd583"/>
  <path d="M54 53L58 63L67 65L58 68L54 81L50 68L41 65L50 63Z" fill="#fcca77" stroke="#5a3345"/>
  <path d="M54 57L56 65L54 74L52 65Z" fill="#fff0bb"/>
  <path d="M9 37L13 41L17 37L13 32ZM99 37L95 41L91 37L95 32Z" fill="#ffce78"/>
</svg>`,K0=`<svg class="compass" viewBox="0 0 68 68" aria-hidden="true">
  <path d="M5 34L0 38L7 41L3 47L12 46Q24 67 53 52L62 55L59 46L67 42L62 37L65 32L58 29Q55 8 36 5L28 1L22 7L14 6L13 12L4 15L8 20ZM32 6a26 26 0 1 0 .01 0Z" fill-rule="evenodd" fill="#2e1936" stroke="#ba7149"/>
  <circle cx="32" cy="32" r="26.5" stroke="#ffe596" fill="none" stroke-width="2.3"/>
  <path d="M9 34A24 24 0 0 0 52 45Q34 62 12 38Z" fill="#faac50"/>
  <path d="M17 49C18 55 26 61 32 54C38 61 46 55 47 49L34 52L32 50L30 52Z" fill="#a93959" stroke="#f7b961"/>
  <path d="M32 45L35 52L41 54L35 56L32 66L29 56L23 54L29 52Z" fill="#ffeea6" stroke="#a45b47"/>
  <path d="M32 50L34 54L32 60L30 54Z" fill="#ee5464"/>
</svg>`,ye="#2b1333",WA="#f9e9c6",na="#38213d",eu="#241023",un="#932743",fr="#5c1529",Yr="#c84f6e",Kr="#1d1028",dr="#3a2548",Ot="#c99a4a",ii="#8a641f",It="#f3d68c",Cn="#33c9d4",ia="#1b8891",et="#b4f4f0",$i="#fff6da",Ae=(n,e,t,i=$i)=>`<path d="M${n} ${e-4*t}Q${n+t} ${e-t} ${n+4*t} ${e}Q${n+t} ${e+t} ${n} ${e+4*t}Q${n-t} ${e+t} ${n-4*t} ${e}Q${n-t} ${e-t} ${n} ${e-4*t}Z" stroke="${ii}" stroke-width=".9" fill="${i}"/>`,Ft='<svg viewBox="-5 -5 74 74" aria-hidden="true">',uf={afterglow:`${Ft}
<path fill="${dr}" stroke="${ye}" stroke-width="2.8" d="M9 27Q14 6 40 5Q24 15 24 25Q30 40 58 34Q40 51 18 42Z"/>
<path d="M11 26Q18 9 34 8Q15 24 27 33Q36 40 50 38Q21 51 11 26" fill="${It}"/>
<path d="M29 30 9 48M33 31 25 56M38 34 47 51" fill="none" stroke="${ye}" stroke-width="6" stroke-linecap="round"/>
<path d="M29 30 9 48M33 31 25 56M38 34 47 51" fill="none" stroke="#ef729a" stroke-width="2.7"/>
<g stroke="${ye}" stroke-width="1.7" stroke-linejoin="round">${Ae(9,48,2.3,It)}${Ae(25,55,2.8,$i)}${Ae(47,51,2.2,It)}${Ae(41,18,3.2,"#f66797")}${Ae(56,10,1.25,$i)}</g>
${Ae(41,18,1.41)}
</svg>`,flashpoint:`${Ft}
<path d="M8 18 23 23 17 4Q30 9 34 19L45 3 43 23 59 15 51 33 63 39 44 44 52 58 33 51 19 61 20 47 3 49 12 36 1 30 13 29Z" fill="#de3f26" stroke="${ye}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M12 27 25 31 22 13 34 25 41 13 40 30 54 24 46 34 54 38 39 39 43 51 34 45 25 54 24 42 10 44 19 36Z" fill="#ffad3f"/>
<circle cx="32" cy="34" r="13" fill="${Kr}" stroke="${ye}" stroke-width="2.7"/>
<path d="M24 28 32 24 41 29 40 39 32 44 24 39Z" fill="${un}" stroke="${It}" stroke-width="2"/>
${Ae(32,34,2.2,$i)}${Ae(11,10,1.34,un)}${Ae(58,50,1.2,un)}
</svg>`,quickbloom:`${Ft}
<path d="M32 61Q3 54 4 26Q17 26 33 47Q44 24 61 22Q62 51 32 61Z" fill="#247867" stroke="${ye}" stroke-width="2.5"/>
<path fill="none" d="M10 33 32 57 55 30M47 40 56 38M24 50 12 46" stroke="#9adba1" stroke-width="2.2"/>
<circle cx="32" cy="27" r="22" fill="${It}" stroke="${ye}" stroke-width="2.2"/>
<circle cx="32" cy="27" r="18" fill="#267d77" stroke="${ye}" stroke-width="2.2"/>
<g stroke="${ye}" stroke-width="1.8" fill="#ffa69d">${[0,72,144,216,288].map(n=>`<path d="M32 26Q17 15 32 4Q47 15 32 26" transform="rotate(${n} 32 27)"/>`).join("")}</g>
<path fill="none" stroke="${ye}" stroke-linecap="round" stroke-width="4.5" d="M32 13V27L42 32"/>
<circle cx="32" cy="27" r="4" fill="${It}" stroke="${ye}" stroke-width="1.9"/>
</svg>`,slice:`${Ft}
<g transform="rotate(-24 32 32)">
<path d="M14 10 C8 8 6 16 10 18 C4 24 2 36 10 46 C20 56 38 54 46 44 C34 50 18 44 14 32 C11 23 18 14 26 12 C21 8 17 9 14 10Z" fill="${un}" stroke="${ye}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M12 16 C8 24 8 34 14 42 C11 32 12 23 18 16Z" fill="${fr}"/>
<path d="M18 13 C28 11 36 18 40 28 C35 20 27 15 19 16Z" fill="${Yr}"/>
<path d="M44 42 L50 48 L45 50 L41 46Z" fill="${Ot}" stroke="${ye}" stroke-width="2"/>
<path d="M46 44 L50 48" stroke="${It}" stroke-width="1.6"/>
</g>
<path d="M49 9Q38 29 18 33Q40 32 49 9" fill="${Ot}"/>
${Ae(50,10,2.4)}
${Ae(22,50,1.8,et)}
</svg>`,return:`${Ft}
<path d="M22 8C56 0 69 46 44 55M43 55C6 68-4 17 22 8Z" fill="none" stroke="${ii}" stroke-width="1.7" stroke-dasharray="1 4" stroke-linecap="round"/>
<g transform="translate(12 8) rotate(14)">
<path d="M18 4 A11 11 0 1 0 18 24 A8 8 0 1 1 18 4Z" fill="${un}" stroke="${ye}" stroke-width="2.4"/>
<path d="M17 6A8 8 0 0 0 17 21 A5.5 5.5 0 0 1 17 6Z" fill="${Yr}"/>
<path d="M4 14L-6 10M4 14L-7 16M4 14L-5 19" stroke="${Ot}" stroke-width="2" stroke-linecap="round"/>
</g>
<g transform="translate(52 56) rotate(-166)">
<path d="M18 4 A11 11 0 1 0 18 24 A8 8 0 1 1 18 4Z" fill="${Cn}" stroke="${ye}" stroke-width="2.4"/>
<path d="M17 6A8 8 0 0 0 17 21 A5.5 5.5 0 0 1 17 6Z" fill="${et}"/>
<path d="M4 14L-6 10M4 14L-7 16M4 14L-5 19" stroke="${Ot}" stroke-width="2" stroke-linecap="round"/>
</g>
${Ae(34,12,1.3)}
${Ae(52,44,1.6,et)}
</svg>`,volley:`${Ft}
<g transform="translate(32 54)">
<path d="M0 0 L-5 -38 L2 -30 L7 -40 L0 0Z" fill="${Cn}" stroke="${ye}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M0 0 L2 -30 L-2 -24Z" fill="${ia}"/>
<path d="M0 0 L-18 -30 L-9 -24 L-7 -34 L0 0Z" fill="${un}" stroke="${ye}" stroke-width="2.2" stroke-linejoin="round" transform="rotate(-8)"/>
<path d="M0 0 L22 -28 L12 -22 L12 -32 L0 0Z" fill="${un}" stroke="${ye}" stroke-width="2.2" stroke-linejoin="round" transform="rotate(8)"/>
<path d="M0 0 L-9 -24 L-5 -20Z" fill="${Yr}" transform="rotate(-8)"/>
<path d="M0 0 L12 -22 L7 -18Z" fill="${Yr}" transform="rotate(8)"/>
<path d="M-6 2 Q0 -6 6 2 Q0 8 -6 2Z" fill="${Ot}" stroke="${ye}" stroke-width="2"/>
</g>
${Ae(16,10,2,et)}
${Ae(48,14,2.3)}
${Ae(32,6,1.6,et)}
</svg>`,loom:`${Ft}
<path d="M32 6 L56 32 L32 58 L8 32Z" fill="${na}" stroke="${Ot}" stroke-width="3.6" stroke-linejoin="round"/>
<path d="M32 6 L56 32 L32 32Z" fill="${dr}" opacity="0.45"/>
<path d="M8 32 L32 32 L32 58Z" fill="${eu}" opacity="0.4"/>
<path d="M16 34 L28 46 M36 22 L50 30 M22 20 L42 44" stroke="${Cn}" stroke-width="2.2" stroke-linecap="round" opacity="0.9"/>
${Ae(32,6,1.7,It)}
${Ae(56,32,1.7,It)}
${Ae(32,58,1.7,It)}
${Ae(8,32,1.7,It)}
${Ae(16,34,1.8,$i)}
${Ae(28,46,1.8,$i)}
${Ae(36,22,1.8,$i)}
${Ae(50,30,1.8,$i)}
${Ae(22,20,1.8,$i)}
${Ae(42,44,1.8,$i)}
</svg>`,nova:`${Ft}
<g>
<path d="M32 4L37 24L32 32L27 24Z" fill="${un}" stroke="${ye}" stroke-width="2"/>
<path d="M60 32L40 37L32 32L40 27Z" fill="${Ot}" stroke="${ye}" stroke-width="2"/>
<path d="M32 60L27 40L32 32L37 40Z" fill="${un}" stroke="${ye}" stroke-width="2"/>
<path d="M4 32L24 27L32 32L24 37Z" fill="${Ot}" stroke="${ye}" stroke-width="2"/>
<path d="M14 14L26 25L32 32L24 27Z" fill="${fr}" stroke="${ye}" stroke-width="1.8"/>
<path d="M50 14L38 25L32 32L40 27Z" fill="${ii}" stroke="${ye}" stroke-width="1.8"/>
<path d="M50 50L38 39L32 32L40 37Z" fill="${fr}" stroke="${ye}" stroke-width="1.8"/>
<path d="M14 50L26 39L32 32L24 37Z" fill="${ii}" stroke="${ye}" stroke-width="1.8"/>
</g>
<circle cx="32" cy="32" r="10.5" fill="${Cn}" stroke="${ye}" stroke-width="2.4"/>
<path d="M32 22.5 L37 30 L32 36 L27 30Z" fill="${et}"/>
<path d="M27 37A9 9 0 0 1 24 29Z" fill="${ia}"/>
${Ae(50,50,2)}
${Ae(14,50,1.8,et)}
${Ae(14,14,1.8,et)}
</svg>`,meteor:`${Ft}
<g transform="rotate(32 32 32)">
<path d="M30 2C20 18 8 26 6 42C14 36 20 32 24 36C20 48 22 54 30 58C28 44 34 36 44 36C38 44 40 50 46 54C44 40 46 30 38 20C34 24 30 24 28 18C32 12 32 6 30 2Z" fill="${un}" stroke="${ye}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M30 6C24 16 16 24 12 36C18 32 22 30 24 34C28 24 28 16 30 6Z" fill="${Ot}"/>
<circle cx="24" cy="18" r="6.5" fill="${et}" stroke="${ye}" stroke-width="2"/>
<path d="M21 14A6.5 6.5 0 0 0 21 22Z" fill="${Cn}"/>
</g>
${Ae(48,14,2)}
${Ae(12,44,1.8,et)}
${Ae(50,40,1.6)}
</svg>`,pierce:`${Ft}
<g transform="rotate(-18 32 32)">
<path d="M4 34C14 30 16 36 24 32C28 42 20 46 10 44C18 50 30 50 36 40" fill="none" stroke="${na}" stroke-width="3.2" stroke-linecap="round" opacity="0.5"/>
<path d="M4 30C16 28 26 30 34 30L34 24L60 30L34 36L34 30" fill="${WA}" stroke="${ye}" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M34 24L52 30L34 36Z" fill="${Ot}" stroke="${ye}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M34 24L46 29L34 30Z" fill="${It}"/>
<path d="M4 30C16 29 24 30 30 30" stroke="${et}" stroke-width="1.6" opacity="0.8"/>
</g>
${Ae(16,16,2.2,et)}
${Ae(44,48,1.8)}
</svg>`,force:`${Ft}
<path d="M32 4C22 18 14 26 16 38C17 46 23 52 32 52C41 52 47 46 48 38C49 30 44 26 42 20C42 28 38 30 36 26C38 18 34 10 32 4Z" fill="${un}" stroke="${ye}" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M30 12C24 22 19 28 20 37C21 43 25 47 30 47C24 44 22 38 23 32C25 24 28 18 30 12Z" fill="${fr}"/>
<path d="M32 16C27 25 23 31 24 38C25 43 28 46 32 46C36 46 39 43 39 38C40 32 35 28 34 22C34 27 31 28 30 24C32 21 33 18 32 16Z" fill="${Ot}" stroke="${ye}" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M31 24C28 30 26 34 27 38C27 41 29 43 31 44C28 40 28 35 29 31Z" fill="${ii}"/>
<path d="M32 30C29 35 28 38 29 41C30 43 32 44 32 44C32 42 30 39 31 36Z" fill="${et}"/>
${Ae(46,16,2)}
${Ae(16,44,1.8,et)}
</svg>`,ward:`${Ft}
<path d="M32 4L54 12C54 32 48 50 32 60C16 50 10 32 10 12Z" fill="${Kr}" stroke="${ye}" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M32 4L54 12C54 32 48 50 32 60Z" fill="${dr}" opacity="0.6"/>
<path d="M32 8L50 15C49.5 32 45 46 32 55Z" fill="none" stroke="${Ot}" stroke-width="2.2"/>
<path d="M14 15L32 8L32 55C19 46 14.5 32 14 15Z" fill="none" stroke="${ii}" stroke-width="2.2"/>
<g transform="translate(32 30)">
<path d="M0-13Q10-23 13-9Q24-5 15 6Q14 18 1 13Q-7 21-13 10Q-24 6-15-5Q-14-18 0-13Z" stroke="${It}" stroke-width="1.9" fill="#dc496a"/>
<path d="M-14-4Q-5-12 6-7Q11-5 13-10M14 6Q11-5 1-6M-6 13Q4 11 7 4M-13 8Q-2 6-5-8" stroke="${fr}" stroke-width="2" fill="none"/>
<circle r="5.6" fill="${Ot}" stroke="${ye}" stroke-width="1.8"/>
<circle r="2.3" fill="${It}"/>
</g>
${Ae(46,14,1.8,et)}
${Ae(18,46,1.6,et)}
</svg>`,boots:`${Ft}
<g transform="translate(6 6) rotate(-6)">
<path d="M10 10L10 34Q10 42 18 44L44 44L44 36L30 34L28 20L18 16Z" fill="${Kr}" stroke="${ye}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M10 10L10 30Q13 26 18 26L18 16Z" fill="${dr}"/>
<path d="M18 44L44 44L44 50L14 50Z" fill="${eu}" stroke="${ye}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M10 20L18 18M10 26L18 24" stroke="${Ot}" stroke-width="2" stroke-linecap="round"/>
<rect x="9" y="12" width="10" height="5" rx="1.5" fill="${Ot}" stroke="${ye}" stroke-width="1.6" transform="rotate(-10 14 14)"/>
</g>
<g transform="translate(34 16)">
<path d="M0 10C6 2 16 -2 24 2C17 2 12 6 9 12C14 10 19 12 22 18C15 15 9 16 5 20C8 24 7 28 2 30C3 24 0 20 -4 18C-2 14 -2 11 0 10Z" fill="${un}" stroke="${ye}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M2 12C7 6 14 3 20 4C14 5 9 9 7 14Z" fill="${fr}"/>
</g>
<path d="M12 50Q4 54 -2 50M12 54Q2 58 -4 52" fill="none" stroke="${Cn}" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
${Ae(50,50,2,et)}
${Ae(54,20,1.6)}
</svg>`,magnet:`${Ft}
<path d="M46 8A26 26 0 1 0 46 56L46 44A14 14 0 1 1 46 20Z" fill="${na}" stroke="${ye}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M44 10A24 24 0 0 0 44 30Z" fill="${dr}" opacity="0.7"/>
<path d="M46 8L46 20L38 20L38 8Z" fill="${Ot}" stroke="${ye}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M46 44L46 56L38 56L38 44Z" fill="${Ot}" stroke="${ye}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M39 10L39 18" stroke="${It}" stroke-width="1.6"/>
<path d="M39 46L39 54" stroke="${It}" stroke-width="1.6"/>
<path d="M6 22Q16 30 18 32" stroke="${Cn}" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
<path d="M4 34Q15 34 18 34" stroke="${Cn}" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
<path d="M6 46Q16 38 18 36" stroke="${Cn}" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
${Ae(6,22,2,et)}
${Ae(4,34,2,et)}
${Ae(6,46,2,et)}
</svg>`,ricochet:`${Ft}
<path d="M6 46L22 28L34 43L58 12" fill="none" stroke="${na}" stroke-width="4.8" stroke-linejoin="round"/>
<path d="M6 46L22 28L34 43L58 12" fill="none" stroke="${et}" stroke-width="1.8"/>
<g transform="translate(22 28)">
<path d="M0 -10L4 -2L10 0L4 2L0 10L-4 2L-10 0L-4 -2Z" fill="${Cn}" stroke="${ye}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M0 -10L-4 -2L-10 0Z" fill="${ia}"/>
<path d="M0 -10L4 -2L0 0Z" fill="${et}"/>
</g>
<g transform="translate(58 12)">
<path d="M0 -9L3.6 -1.8L9 0L3.6 1.8L0 9L-3.6 1.8L-9 0L-3.6 -1.8Z" fill="${Ot}" stroke="${ye}" stroke-width="2" stroke-linejoin="round"/>
<path d="M0 -9L-3.6 -1.8L-9 0Z" fill="${ii}"/>
</g>
<g transform="translate(6 46)">
<path d="M0 -7L2.8 -1.4L7 0L2.8 1.4L0 7L-2.8 1.4L-7 0L-2.8 -1.4Z" fill="${Ot}" stroke="${ye}" stroke-width="1.8" stroke-linejoin="round"/>
</g>
${Ae(40,20,1.8,et)}
</svg>`,eclipse:`${Ft}
<path d="M32 10L32 3M32 54L32 61M10 32L3 32M54 32L61 32M17 17L12 12M47 17L52 12M17 47L12 52M47 47L52 52" stroke="${Ot}" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/>
<circle cx="27" cy="32" r="18" fill="${un}" stroke="${ye}" stroke-width="2.4"/>
<circle cx="37" cy="32" r="18" fill="${Cn}" stroke="${ye}" stroke-width="2.4"/>
<circle cx="32" cy="32" r="15.5" fill="${eu}" stroke="${ye}" stroke-width="2.4"/>
<path d="M16 24A15.5 15.5 0 0 0 16 40A20 20 0 0 1 16 24Z" fill="${Yr}" opacity="0.9"/>
<path d="M48 24A15.5 15.5 0 0 1 48 40A20 20 0 0 0 48 24Z" fill="${et}" opacity="0.9"/>
<path d="M23 32Q32 23 41 32Q32 41 23 32Z" fill="${It}"/>
<path d="M32 28L34 32L32 36L30 32Z" fill="${na}"/>
${Ae(32,3,1.8)}
${Ae(32,61,1.8,et)}
</svg>`,broadside:`${Ft}
<g transform="rotate(18 32 32)">
<path d="M8 40L30 30L34 34L14 46Z" fill="${Kr}" stroke="${ye}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M30 30L42 24L46 28L34 34Z" fill="${Ot}" stroke="${ye}" stroke-width="2" stroke-linejoin="round"/>
<path d="M44 26L54 22L52 30L46 28Z" fill="${un}" stroke="${ye}" stroke-width="2" stroke-linejoin="round"/>
</g>
<g transform="rotate(-18 32 32) translate(0 6)">
<path d="M8 40L30 30L34 34L14 46Z" fill="${dr}" stroke="${ye}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M30 30L42 24L46 28L34 34Z" fill="${It}" stroke="${ye}" stroke-width="2" stroke-linejoin="round"/>
<path d="M44 26L54 22L52 30L46 28Z" fill="${Yr}" stroke="${ye}" stroke-width="2" stroke-linejoin="round"/>
</g>
${Ae(52,16,2,It)}
${Ae(50,42,1.8)}
${Ae(16,54,1.6,et)}
</svg>`,cinder:`${Ft}
<circle cx="32" cy="32" r="12" fill="${un}" stroke="${ye}" stroke-width="2.4"/>
<circle cx="32" cy="32" r="7" fill="${It}"/>
<g fill="${un}" stroke="${ye}" stroke-width="1.8">
<circle cx="14" cy="16" r="5.4"/>
<circle cx="50" cy="14" r="4.6"/>
<circle cx="52" cy="46" r="5.2"/>
<circle cx="12" cy="48" r="4.4"/>
</g>
<g fill="${It}">
<circle cx="14" cy="16" r="2.3"/>
<circle cx="50" cy="14" r="2"/>
<circle cx="52" cy="46" r="2.2"/>
<circle cx="12" cy="48" r="1.9"/>
</g>
${Ae(32,6,1.8)}
${Ae(58,30,1.6,et)}
</svg>`,keg:`${Ft}
<path d="M18 16Q32 10 46 16L46 48Q32 54 18 48Z" fill="${Kr}" stroke="${ye}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M18 16Q32 10 46 16L46 22Q32 28 18 22Z" fill="${dr}"/>
<path d="M18 24L46 24M18 32L46 32M18 40L46 40" stroke="${Ot}" stroke-width="2.4"/>
<path d="M30 10L26 2L34 4L30 10Z" fill="${ii}"/>
<path d="M30 10C24 2 34-2 30-6" fill="none" stroke="${un}" stroke-width="2.4" stroke-linecap="round"/>
${Ae(30,-6,2)}
${Ae(52,20,1.8,et)}
${Ae(12,42,1.6)}
</svg>`,hook:`${Ft}
<g transform="rotate(-18 32 32)">
<path d="M10 50Q18 42 14 34Q22 38 20 28Q28 32 26 22" fill="none" stroke="${Ot}" stroke-width="2.6" stroke-linecap="round"/>
<circle cx="10" cy="50" r="2.6" fill="${It}" stroke="${ye}" stroke-width="1.4"/>
<circle cx="14" cy="34" r="2.6" fill="${It}" stroke="${ye}" stroke-width="1.4"/>
<circle cx="20" cy="28" r="2.6" fill="${It}" stroke="${ye}" stroke-width="1.4"/>
<path d="M26 22C22 14 32 6 42 10C36 8 30 14 32 20Z" fill="${un}" stroke="${ye}" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M42 10C48 12 50 20 46 26L40 20Z" fill="${fr}" stroke="${ye}" stroke-width="2" stroke-linejoin="round"/>
</g>
${Ae(50,46,2,et)}
${Ae(14,14,1.6)}
</svg>`,wildfire:`${Ft}
<path d="M32 4C22 18 14 26 16 38C17 46 23 52 32 52C41 52 47 46 48 38C49 30 44 26 42 20C42 28 38 30 36 26C38 18 34 10 32 4Z" fill="${un}" stroke="${ye}" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M32 16C27 25 23 31 24 38C25 43 28 46 32 46C36 46 39 43 39 38C40 32 35 28 34 22C34 27 31 28 30 24C32 21 33 18 32 16Z" fill="${Ot}" stroke="${ye}" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M18 44Q32 50 46 44L46 56Q32 62 18 56Z" fill="${Kr}" stroke="${ye}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M18 48L46 48" stroke="${ii}" stroke-width="2"/>
${Ae(50,20,1.8)}
${Ae(12,50,1.8,et)}
</svg>`,maelstrom:`${Ft}
<circle cx="32" cy="32" r="13" fill="${un}" stroke="${ye}" stroke-width="2.4"/>
<circle cx="32" cy="32" r="7" fill="${It}"/>
<path d="M32 19C20 19 16 30 22 37" fill="none" stroke="${Ot}" stroke-width="2.6" stroke-linecap="round"/>
<path d="M22 37L15 35L19 42Z" fill="${It}" stroke="${ye}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M32 45C44 45 48 34 42 27" fill="none" stroke="${Ot}" stroke-width="2.6" stroke-linecap="round"/>
<path d="M42 27L49 29L45 22Z" fill="${It}" stroke="${ye}" stroke-width="1.6" stroke-linejoin="round"/>
${Ae(52,48,2,et)}
${Ae(10,14,1.8)}
${Ae(32,6,1.6,et)}
</svg>`,seedling:`${Ft}
<g transform="translate(32 50)">
<path d="M0 0C-10 -16 -8 -30 0 -40C8 -30 10 -16 0 0Z" fill="${Cn}" stroke="${ye}" stroke-width="2.2" stroke-linejoin="round" transform="rotate(-26)"/>
<path d="M0 0C-7 -14 -6 -24 0 -32C6 -24 7 -14 0 0Z" fill="${ia}" stroke="${ye}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M0 0C-10 -16 -8 -30 0 -40C8 -30 10 -16 0 0Z" fill="${Cn}" stroke="${ye}" stroke-width="2.2" stroke-linejoin="round" transform="rotate(26)"/>
</g>
${Ae(14,14,1.8,et)}
${Ae(50,16,1.8,et)}
${Ae(32,6,1.6)}
</svg>`,thornlash:`${Ft}
<path d="M8 50C20 46 18 36 10 32C22 30 24 20 16 12" fill="none" stroke="${ii}" stroke-width="2.6" stroke-linecap="round"/>
<path d="M14 42L8 44M18 38L12 40M14 24L8 24M18 20L12 18" stroke="${Ot}" stroke-width="2.2" stroke-linecap="round"/>
<circle cx="28" cy="44" r="6.5" fill="${Cn}" stroke="${ye}" stroke-width="2.2"/>
<circle cx="44" cy="28" r="6.5" fill="${Cn}" stroke="${ye}" stroke-width="2.2"/>
<circle cx="54" cy="52" r="5.5" fill="${ia}" stroke="${ye}" stroke-width="2"/>
<path d="M28 44L44 28" stroke="${ii}" stroke-width="2"/>
${Ae(28,44,1.9,et)}
${Ae(44,28,1.9,et)}
</svg>`,overgrowth:`${Ft}
<g transform="translate(16 44) scale(0.85)">
<path d="M0 0C-6 -10 -5 -16 0 -20C5 -16 6 -10 0 0Z" fill="#14bb8a"/>
<circle r="5" fill="${It}"/>
</g>
<g transform="translate(48 20) scale(0.85)">
<path d="M0 0C-6 -10 -5 -16 0 -20C5 -16 6 -10 0 0Z" fill="#14bb8a"/>
<circle r="5" fill="${It}"/>
</g>
<path d="M18 36Q32 30 44 22" fill="none" stroke="${ii}" stroke-width="2.6" stroke-linecap="round"/>
<path d="M22 34L18 30M28 31L24 27M34 27L30 23" stroke="${Ot}" stroke-width="2" stroke-linecap="round"/>
${Ae(16,50,1.8,et)}
${Ae(50,12,1.8,et)}
</svg>`,tangle:`${Ft}
<g transform="translate(32 32)">
<path d="M0 0C-4 -12 -2 -22 2-30" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M0 0C10 -6 20 -6 28-2" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M0 0C8 8 16 14 26 18" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M0 0C-8 8 -14 16 -18 26" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M0 0C-10 -4 -20 -2 -28 4" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<circle r="9" fill="${Cn}" stroke="${ye}" stroke-width="2.2"/>
<circle r="4" fill="${et}"/>
</g>
${Ae(32,4,1.8,et)}
${Ae(58,34,1.6)}
${Ae(6,54,1.6,et)}
</svg>`,wildwood:`${Ft}
<g stroke="${ii}" stroke-width="2.4" fill="none">
<path d="M22 20Q32 32 42 20"/>
<path d="M42 20Q32 32 42 44"/>
<path d="M42 44Q32 32 22 44"/>
<path d="M22 44Q32 32 22 20"/>
</g>
<g fill="#14bb8a">
<circle cx="22" cy="20" r="7" stroke="${ye}" stroke-width="2"/>
<circle cx="42" cy="20" r="7" stroke="${ye}" stroke-width="2"/>
<circle cx="42" cy="44" r="7" stroke="${ye}" stroke-width="2"/>
<circle cx="22" cy="44" r="7" stroke="${ye}" stroke-width="2"/>
</g>
<circle cx="32" cy="32" r="4" fill="${It}"/>
${Ae(32,6,1.8,et)}
${Ae(32,58,1.8,et)}
</svg>`,thicket:`${Ft}
<g transform="translate(32 32)">
<path d="M0 0C-5 -14 -3 -24 2-32" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M0 0C11-6 21-6 29 0" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M0 0C9 9 17 15 27 19" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M0 0C-9 9 -15 17 -19 27" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M0 0C-11 -4 -21 -2 -29 4" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M0 0C9-10 19-10 27-2" fill="none" stroke="#14bb8a" stroke-width="2.6" stroke-linecap="round"/>
</g>
<circle cx="32" cy="32" r="10" fill="${Cn}" stroke="${ye}" stroke-width="2.4"/>
<path d="M32 23Q38 32 32 41Q26 32 32 23Z" fill="${It}"/>
${Ae(50,12,1.8)}
${Ae(14,52,1.8,et)}
</svg>`},bi={luna:{name:"Luna",gift:"Moonlight",detail:"Three bolts. Learn Crescent Slice.",model:Sg,portrait:f3,tip:[.085,1.231,.011],gleam:"#ffecce"},ember:{name:"Ember",gift:"Kindle",detail:"Twin volleys, then a firebomb.",model:d3,portrait:p3,tip:[0,.965,0],gleam:"#ffb542"},fern:{name:"Fern",gift:"Briar",detail:"Plant, slow and lash with vines.",model:m3,portrait:g3,tip:[.491,1.051,0],gleam:"#aaffbe"}},Bc=Object.keys(bi);document.body.innerHTML=`<canvas id="world"></canvas><div class="shade"></div><canvas id="effects"></canvas><div id="hurt"></div>
<header><div id="vitals">${K0}<img id="portrait" alt=""><span id="witch">Luna</span><b id="hp">100</b><div><i id="bar"></i></div></div>${VA}
<time>${Ws(Cr)}</time><div id="seals" role="img">${dn.map(()=>"<i></i>").join("")}</div>
<div id="right"><div id="score" aria-label="Defeated"><span id="kills">0</span></div><button id="pause" aria-label="Pause" disabled></button></div></header>
<div id="hint" class="summoning">${HA}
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
<div id="roster" role="group" aria-label="Choose a witch">${Bc.map(n=>`<button value="${n}" disabled aria-pressed="false">${A3[n]}<strong>${bi[n].name}</strong></button>`).join("")}</div>
<div id="gift" aria-live="polite"></div>
<button class="ribbon" id="enter" disabled>Enter the night</button><div>Four bosses · ${Cr/60} minutes · Endless grounds</div>
<span class="controls"></span></div></div>
<div id="encounter" hidden><b></b><span><progress aria-label="Boss health"></progress></span><strong></strong></div>
<div id="banner" hidden></div>
<section id="dialog" hidden><article>
<aside id="locket" aria-hidden="true"><img alt="">${K0}</aside>
<span>Moonveil Cemetery</span><strong></strong><div></div><div id="hunt"></div><ul id="build"></ul>
<div id="actions"><button class="ribbon"></button><button id="audio" aria-pressed="true">Sound on</button></div><small></small></article></section>`;document.body.insertAdjacentHTML("beforeend",`
<div id="progress"><b></b><progress aria-label="Experience"></progress><span></span></div>
<section id="level" role="dialog" aria-label="Choose an upgrade" hidden>
  <article><small></small><strong>Choose a blessing</strong><div></div><footer></footer></article>
</section>`);const ps=document.querySelector("#progress progress"),Q0=ps.parentElement,Ir=document.querySelector("#encounter"),tu=Ir.querySelector("progress"),$A=Ir.querySelector("b"),J0=Ir.querySelector("strong"),nu=document.querySelector("#seals"),d1=["I","II","III"],sa=document.querySelector("#banner"),iu=document.querySelector("#build"),Yl=document.querySelector("#audio"),vt=new XT,ff=document.querySelector("#vitals"),p1=document.querySelector("#portrait"),fd=document.querySelectorAll("#roster button");document.querySelector(".invitation").addEventListener("touchstart",n=>{const e=n.target.closest("#roster button");if(!e)return;const t=n.changedTouches[0],i=e.getBoundingClientRect();(t.clientX<i.left||t.clientX>i.right||t.clientY<i.top||t.clientY>i.bottom)&&n.preventDefault()},{passive:!1});const dd=document.querySelector("#gift");let rn="luna";const pd=document.querySelector("#enter");pd.onclick=rh;let md=-1/0,Ro=-1/0,An;Yl.onclick=()=>{const n=Yl.getAttribute("aria-pressed")==="true";Yl.setAttribute("aria-pressed",String(!n)),Yl.textContent=n?"Sound off":"Sound on",vt.mute(n),n||(vt.unlock(),vt.play("choose"))};const zs=document.querySelector("#level"),Ra=zs.querySelector("div"),R=new Dw,Ka=document.querySelector("#world"),df=document.querySelector("#effects"),z=df.getContext("2d"),Nr=document.querySelector("#hint"),On=document.querySelector("#dialog"),Dr=document.querySelector("#pause"),m1=On.querySelector("button"),XA=document.querySelector("time"),j0=document.querySelector("#hp"),qA=document.querySelector("#bar"),em=document.querySelector("#kills"),ZA=document.querySelector("#hurt"),sh=new Df,dt=new il(-1,1,1,-1,.1,130);let Ln;const gd=new lg(16767920,1.75);gd.position.set(-6,12,6);const g1=new mv(16773119,7890838,1.65);sh.add(gd,g1);const _d=new Df;_d.add(gd.clone(),g1.clone());const hc=new iT,oi=new vo(new tr(.16),new Ac({emissive:2314867,flatShading:!0}),nd);oi.frustumCulled=!1;oi.instanceMatrix.setUsage(Ua);oi.instanceColor=new _o(new Float32Array(3*nd),3).setUsage(Ua);const YA=[new W(6553595),new W(14457855),new W(16766823)];sh.add(oi);const Ys=new vo(new Yc(1,18).rotateX(-Math.PI/2),new gn({color:1051684,opacity:.43,transparent:!0,depthWrite:!1}),ri+1);Ys.frustumCulled=!1;Ys.instanceMatrix.setUsage(Ua);const no=new Ge;function tm(n,e,t){no.makeScale(t,1,t*.68).setPosition(n,.045,e),Ys.setMatrixAt(Ys.count++,no)}const As=new Et(new $f(.78,.86,48).rotateX(-Math.PI/2),new gn({color:16768911,transparent:!0,depthTest:!1,depthWrite:!1}));As.renderOrder=3;const _1=new Et(new Yc(1.55,48).rotateX(-Math.PI/2),new pi({transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 vUv;
      void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,fragmentShader:`varying vec2 vUv;
      void main(){
        float r=length(vUv-0.5)*2.0;
        gl_FragColor=vec4(1.,.60,.19,.38*(1.-smoothstep(.39,1.,r)));
      }`,blending:gr}));_1.renderOrder=4;As.add(_1);const pf=new mw(R.crown.seals.length);sh.add(hc,Ys,Fo,As,ji,bs,xr,pf);let qi=0,uc=0,co=1,zc=1,ho=0,ot=0,Ts=1,Wn=0,si=0;function vd(n){ot=n,dt.right=innerWidth/(2*ot),dt.left=-dt.right,dt.top=innerHeight/(2*ot),dt.bottom=-dt.top,dt.updateProjectionMatrix()}const xd=/Android/.test(navigator.userAgent);function Md(){const n=xd&&ut==="ready"?Math.min(devicePixelRatio*1.5,3,2520/Math.max(innerWidth,innerHeight)):Ts;(Ka.width!==Math.floor(innerWidth*n)||Ka.height!==Math.floor(innerHeight*n))&&Ln.setDrawingBufferSize(innerWidth,innerHeight,n)}function nm(){Ts=Math.min(devicePixelRatio,2,1500/Math.max(innerWidth,innerHeight)),Md(),df.width=Math.round(innerWidth*Ts),df.height=Math.round(innerHeight*Ts),co=Math.max(innerWidth/31,innerHeight/25,Math.min(innerWidth/13,innerHeight/15));const n=parseFloat(getComputedStyle(Ir).top)+17;ho=matchMedia("(max-height: 520px) and (orientation: landscape)").matches?n:Math.max(n+36,innerHeight*.13+32),zc=Math.min(co,innerWidth/14.5,(innerHeight-ho)/11.8),vd(it.lerp(co,zc,qi)),ut==="ready"&&wd()}const ai=new Set;let ut="loading",Tr=-1,Qa=0,Ja=0,ja=0,el=0,mf=0,gf=0;const Vs=49,su=.09;function Bo(){Tr=-1,ja=el=0}function v1(){fo=pr=ms=qi=uc=ui.rotation.y=0,vd(co),Vc=-1/0,vt.silence(),Bo(),Ro=-1/0,An.react("calm",0,0),ui.scale.y=ui.scale.x,dt.clearViewOffset(),Fo.visible=!1,As.scale.setScalar(1),document.body.classList.remove("dawn"),On.classList.remove("won","lost"),R.reset(Date.now(),rn),ah=-1/0,S1(),zs.dataset.witch=rn,cl=-1/0,ut="ready",As.visible=!1,Dr.disabled=!0,Nr.hidden=!1,On.hidden=!0,document.body.classList.add("intro");const n=navigator.maxTouchPoints||xd;Nr.querySelector(".controls").textContent=n?`Tap ${bi[rn].name} to pose · Drag to move`:`Click ${bi[rn].name} to pose · WASD or drag to move`,pd.disabled=!1,Ln&&(Md(),wd())}function rh(){ut==="ready"&&(vt.unlock(),vt.speak("start",.12),An.react("joy",0,.86),ut="playing",As.visible=!0,Nr.hidden=!0,document.body.classList.remove("intro"),dt.clearViewOffset(),bd(1),ui.rotation.y=0,Dr.disabled=!1,Ln&&(Md(),L1(0),Ad(0),tl=performance.now()))}function KA(n){if(R.evolution)return"";if(n in xi)return`<em>${xi[n].map(e=>fn[e][0]).join(" + ")}</em>`;for(const e of Ic[R.witch]){const t=xi[e];if(!t.includes(n))continue;const i=t[0]===n?t[1]:t[0];return R.ranks[i]===fn[i][2]&&R.ranks[n]+1===fn[n][2]?`<em>Completes ${fn[e][0]} pair</em>`:`<em>${fn[e][0]} · ${fn[i][0]} ${R.ranks[i]}/${fn[i][2]}</em>`}return""}function QA(n){return xi[n].map(e=>`${fn[e][0]} ${R.ranks[e]}/${fn[e][2]}`).join(" + ")}function JA(){ut="choosing",vt.play("level"),Dr.disabled=!0,Bo(),fo=0,zs.hidden=!1;const n=R.choices.some(e=>e in xi);if(zs.querySelector("small").textContent=`${bi[rn].name} · Level ${R.level}`,zs.querySelector("strong").textContent=n?"Evolution available":"Choose a blessing",Ra.replaceChildren(),zs.querySelector("footer").textContent=`${R.hp} HP  ·  ${R.shields} wards  ·  ${Ws(Math.ceil(Cr-R.time))} left`,!R.evolution){const e=document.createElement("div");e.textContent=n?"One evolution per run. You can wait.":`Max a spell pair to evolve at level ${td}+`,zs.querySelector("footer").append(e)}for(const e of R.choices){const[t,i,s]=fn[e],r=document.createElement("button");r.value=e;const o=R.ranks[e],a=e in xi;a&&(r.className="evolve");const l=a?"Evolve":s===1?"Unlock":`${o+1} / ${s}`;r.innerHTML=`<span class="miniature">${uf[e]}</span><span><b>${t}<small>${l}</small></b>${i}${KA(e)}</span><i aria-hidden="true">${Ra.childElementCount+1}</i>`,Ra.append(r)}}Ra.onclick=n=>{const e=n.target.closest("button");!e||ut!=="choosing"||(R.choose(e.value),vt.play(e.value in xi?"evolve":"choose"),e.value in xi&&vt.speak("evolve",.18),An.react(e.value in xi?"wink":"joy",R.time,.68),zs.hidden=!0,ut="playing",Dr.disabled=!1,P1())};function oh(){if(ut!=="playing")return;ut=R.ended?"over":"paused",Dr.disabled=!0,ai.clear(),Bo(),On.hidden=!1,On.querySelector("strong").textContent=R.ended?R.atDawn?"Dawn breaks":R.hp?"Time ran out":`${bi[rn].name} fell`:"Paused",On.querySelector("div").textContent=`${Ws(Math.floor(R.time))} survived · ${R.kills} defeated`;const n=On.querySelector("#hunt");if(n.hidden=R.ended,R.ended)R.atDawn||(On.classList.add("lost"),On.dataset.witch=rn,On.querySelector("#locket img").src=p1.src,vt.play("lose"),vt.speak("lose",.26));else if(vt.silence(),R.rush)n.textContent=`Dawn rush · ${Ws(Math.ceil(Cr-R.time))} of immunity`;else{const e=R.bossArrival+(R.boss?th:0),t=R.boss?R.chapter===4?"wins":"escapes":"arrives";n.textContent=`${R.currentBossName} ${t} in ${Ws(Math.ceil(e-R.time))}`}On.querySelector("span").textContent=R.ended&&!R.atDawn&&R.hp?"The Hollow King survived":R.hp?`Chapter ${R.chapter} of 4 · Lv. ${R.level}`:`Defeated by ${R.lastWound}`,iu.replaceChildren();for(const e of Object.keys(uf)){if(!R.ranks[e])continue;const t=document.createElement("li");e===R.evolution&&(t.className="evolve"),t.innerHTML=`${uf[e]}${fn[e][0]} ${e===R.evolution?"":`<b>${R.ranks[e]}</b>`}`,iu.append(t)}if(ut==="paused"&&!R.evolution&&!R.boss&&!R.rush){const e=document.createElement("li");e.className="recipes",e.innerHTML=`<b>Max a pair · Evolve at level ${td}+</b>`+Ic[R.witch].map(t=>`<div>${fn[t][0]}<span>${QA(t)}</span></div>`).join(""),iu.append(e)}R.ended&&R.atDawn&&(On.classList.add("won"),On.querySelector("span").textContent=`${bi[rn].name} · Level ${R.level} · ${fc}/4 bosses`,On.querySelector("div").textContent=`${Ws(Math.floor(R.time))} clear · ${R.kills} defeated`),m1.textContent=R.ended?"Play again":"Resume"}function x1(){if(ut==="over")v1();else if(ut==="paused")On.hidden=!0,ut="playing",Dr.disabled=!1;else return;P1()}Dr.onclick=oh;m1.onclick=x1;function M1(){vt.silence(),Bo(),ai.clear(),oh()}window.addEventListener("blur",M1);document.addEventListener("visibilitychange",()=>{document.hidden&&M1()});window.addEventListener("keydown",n=>{if(!n.repeat){if(ut==="choosing"&&["1","2","3"].includes(n.key)){Ra.querySelectorAll("button")[Number(n.key)-1]?.click();return}if(n.key==="Escape"){ut==="paused"?x1():oh();return}["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&(rh(),(ut==="playing"||ut==="choosing")&&ai.add(n.code))}});window.addEventListener("keyup",n=>ai.delete(n.code));function y1(){Fn-Ro<Ea||(vt.unlock(),vt.play("choose"),Ro=Fn)}window.addEventListener("pointerdown",n=>{if(Tr!==-1||n.button!==0||n.target.closest("button,#dialog,.invitation"))return;const e=ut==="ready"&&Math.abs(n.clientY-uo)<br*1.43&&Math.abs(n.clientX-Sd())<br*1.04;e||rh(),!(ut!=="playing"&&!e)&&(Tr=n.pointerId,Qa=n.clientX,Ja=n.clientY,document.body.setPointerCapture(Tr))});window.addEventListener("pointermove",n=>{if(n.pointerId!==Tr)return;const e=n.clientX-Qa,t=n.clientY-Ja,i=Math.hypot(e,t);if(ut==="ready"){if(i<9)return;rh()}const s=Math.max(Vs,i);ja=e/s,el=t/s,i>Vs&&n.pointerType!=="mouse"&&(Qa=n.clientX-ja*Vs,Ja=n.clientY-el*Vs)});for(const n of["pointerup","pointercancel","lostpointercapture"])document.body.addEventListener(n,e=>{e.pointerId===Tr&&(ut==="ready"&&n==="pointerup"&&y1(),Bo())});function jA(){const n=ja+Number(ai.has("KeyD")||ai.has("ArrowRight"))-Number(ai.has("KeyA")||ai.has("ArrowLeft")),e=el+Number(ai.has("KeyS")||ai.has("ArrowDown"))-Number(ai.has("KeyW")||ai.has("ArrowUp")),t=Math.min(1,Math.hypot(n,e));if(t<=su){mf=gf=0;return}const i=e*Math.SQRT2,s=(t-su)/((1-su)*Math.hypot(n,i));mf=n*s,gf=i*s}function Ws(n){return`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`}let fc=0,ah=-1/0,b1="",ma=0,_f=-1;function S1(){fc=0;for(let n=0;n<nu.childElementCount;n++){const e=nu.children[n],t=!!(R.slain&1<<n);t&&fc++,e.className=t?"broken":n+1<R.chapter?"escaped":n+1===R.chapter?"current":""}nu.setAttribute("aria-label",`${fc} of 4 bosses defeated`),ma=_f=-1}function eE(){if(!R.boss?.hp)return;ma!==R.crown.phase&&(ma=R.crown.phase,$A.textContent=`${R.currentBossName} · ${d1[ma-1]}`,ma===1&&(tu.max=R.bossMaxHp,Ir.style.setProperty("--phases",String(dn[R.crown.index].phases.length)))),tu.value!==R.boss.hp&&(tu.value=R.boss.hp);const n=Math.ceil(R.bossArrival+th-R.time);_f!==n&&(_f=n,J0.textContent=Ws(n),J0.classList.toggle("urgent",n<=10))}function tE(){if(R.atDawn)return"";if(R.rush)return R.time-R.rush.start<3?"Crown broken · Ram the horde":`Dawn rush · ${R.kills-R.rush.score} bonus kills`;if(R.flightWarning)return"Bats · Find the teal gap";if(R.time-ah<2.6)return b1;if(R.time>=R.bossArrival-6&&!R.boss)return`${R.currentBossName} approaches`;if(R.boss){const n=R.crown;if(n.transition){const e=dn[n.index],t=e.phases[n.phase-1][0];return`Phase ${d1[n.phase-1]} · ${e[`${t}Name`]}`}if(n.pattern==="slam"&&n.age<To)return"Slam · Leave the ring";if(n.pattern==="charge"&&n.age<Kn)return"Charge · Sidestep";if(n.pattern==="wheel"&&n.age<Ki)return"Move into the teal gap";if(n.pattern==="seals"&&n.casts===1)return"Dodge the red seals";if(R.time-R.bossArrival<1.6)return`Duel ${R.chapter} of 4`;if(R.time>R.bossArrival+th-10)return R.chapter===4?"Last chance":"Escaping soon"}if(R.evolution&&R.time-R.evolvedAt<2)return`${fn[R.evolution][0]} awakened`;if(R.time-R.introducedAt<2.4){if(R.introduction===Ce)return"Briar ram · Sidestep the charge";if(R.introduction===Ue)return"Thorn archer · Dodge the arrow";if(R.introduction===Xe)return"Close in to silence the bell"}return R.surge>0?"Horde incoming":""}let im=-1,sm=-1;const nE=new W(16738462),iE=new W(16767879);function ru(){(ps.max!==(R.required||1)||ps.value!==(R.required?Math.min(R.xp,R.required):1)||ps.dataset.level!==String(R.level))&&(ps.dataset.level=String(R.level),ps.max=R.required||1,ps.value=R.required?R.xp:1,ps.previousElementSibling.textContent=`Lv. ${R.level}`,ps.nextElementSibling.textContent=R.required?R.xp>=R.required?"Ready":`${R.xp} / ${R.required}`:"MAX"),As.material.color.copy(R.shields?nE:iE);const n=!!R.boss||!!R.rush;Q0.hidden!==n&&(Q0.hidden=n),Ir.hidden===!!R.boss?.hp&&(Ir.hidden=!R.boss?.hp),eE();const e=tE();sa.textContent!==e&&(sa.textContent=e,sa.classList.toggle("phase",!!R.boss?.hp&&R.crown.transition>0),sa.classList.toggle("rush",!!R.rush),sa.hidden=!e);const t=Math.ceil(Cr-R.time);im!==t&&(XA.textContent=Ws(t),im=t),j0.textContent!==String(R.hp)&&(j0.textContent=String(R.hp),qA.style.transform=`scaleX(${R.hp/100})`),em.textContent!==String(R.kills)&&(em.textContent=String(R.kills));const i=R.time-cl<.45?0:Math.max(0,R.hurt-.48)*2;sm!==i&&(ZA.style.opacity=String(i),sm=i)}const ui=new fi,Gc=new Df;Gc.add(ui);const w1=1;dt.layers.enable(w1);let T1,A1=1,E1,dc,pc,vf,mc,pr=0,ms=0,Fn=0;const rm=[0,15,29,54],sE=[5,21,40],rE=[5,6,10];let Ei,$s,Hc;const Kl=new L,ou=new L,oE=new pn().setFromAxisAngle(new L(1,0,0),-.03),aE=new pn().setFromAxisAngle(new L(1,0,0),-.64),Ca=new pn,La=new pn,lE=new pn().setFromEuler(new Mi(-.28,.12,.05));let R1;function C1(n){n<0||n>=Ea||UA(z,rn,R1,$s,dt,ot*dt.zoom,n)}function xf(n,e,t,i){const s=e?1:0,r=it.damp(n,s,t,i);return Math.abs(r-s)<5e-4?s:r}function yd(){return R.atDawn?Math.min(Hg,R.triumph+fo):0}function L1(n){An.restore();const e=ut==="playing"&&!R.atDawn;if(pr=xf(pr,e&&R.moving,20,n),ms=xf(ms,e&&R.casting,28,n),ut==="ready"){const d=Ro+h1[rn];Fn<d&&Fn+n>=d&&vt.play(rn==="luna"?"bolt":rn==="ember"?"xp":"bloom")}Fn+=n;const t=R.tick%ba/ba;dc.time=Fn%dc.getClip().duration,pc.time=t*pc.getClip().duration,mc.time=(R.attack+t)*mc.getClip().duration/3;const i=R.attack,s=rm[i],r=sE[i],o=rm[i+1],a=rE[i]/16;vf.time=(t<a?s+(r-s)*t/a:r+(o-r)*(t-a)/(1-a))/24,dc.weight=(1-pr)*(1-ms),pc.weight=pr*(1-ms),vf.weight=(1-pr)*ms,mc.weight=pr*ms,$s.quaternion.copy(Ca),Ei?.quaternion.copy(La),E1.update(0),Ca.copy($s.quaternion),Ei&&La.copy(Ei.quaternion),$s.quaternion.multiply(ut==="ready"?lE:aE),ut!=="ready"&&Ei?.quaternion.multiply(oE);const l=yd(),c=it.smoothstep(l,.33,1.17),h=ut==="ready"?0:1-c;ui.scale.setScalar(A1*(1+.12*h)),Hc.scale.set(1+.3*h,1+.04*h,1+.3*h),rn==="fern"&&Hc.scale.multiplyScalar(.82),rn!=="ember"&&T1.setScalar(1-.24*h),Ei?.scale.setScalar(ut==="ready"?1:.69+.29*c),Ei?.position.set(0,1.72-.1*c,-.12);const u=ut==="ready"?1-it.smoothstep(Fn-md,0,.54):0,f=(ut==="ready"?-.21+.11*Math.sin(Fn*1.1)+.48*u:R.angle)-ui.rotation.y;ui.rotation.y+=Math.atan2(Math.sin(f),Math.cos(f))*(1-Math.exp(-20*n)),ui.position.set(R.x,.042*Math.sin(u*Math.PI),R.z),As.position.set(R.x,.065,R.z),R.atDawn?(An.victory(ui,l),$s.quaternion.slerp(Ca,.54*it.smoothstep(l,.2,1)),Ei?.quaternion.slerp(La,.76*c),As.scale.setScalar(1-it.smoothstep(l,.66,1.08))):(An.animate(ut==="ready"?Fn:R.time,ut==="ready",Fn-Ro),ms>.001&&An.cast(i,t,a,ms)),ff.dataset.mood!==An.expression&&(ff.dataset.mood=An.expression)}let cl=-1/0;function cE(){const n=R.time-cl;z.save(),z.translate(innerWidth/2+(R.x-Wn)*ot,innerHeight/2+(R.z-si)*ot*Math.SQRT1_2),z.strokeStyle="#ff78aa",z.fillStyle="#fff2c5",z.lineWidth=1.6;for(let e=0;e<R.shields;e++){const t=(e-(R.shields-1)*.5)*.27*ot,i=.57*ot,s=.12*ot;z.beginPath(),z.moveTo(t,i-s),z.lineTo(t+s,i),z.lineTo(t,i+s),z.lineTo(t-s,i),z.closePath(),z.fill(),z.stroke()}n<.4&&(z.globalAlpha=1-n/.4,z.setLineDash([.35*ot,.16*ot]),z.lineWidth=3,z.beginPath(),z.ellipse(0,0,ot*(1+n*2),ot*(1+n*2)*Math.SQRT1_2,0,0,Math.PI*2),z.stroke()),z.restore()}let Vc=-1/0,Wc=0;function hE(){const n=R.boss,e=R.time-Vc;if(!n?.hp||e>=.54)return;const t=e/.54,i=n.x*ot,s=((n.z-3.9)*Math.SQRT1_2-.36-t*.67)*ot;z.save(),z.globalAlpha=Math.min(1,(1-t)*3),z.font=`700 ${Math.max(15,ot*.66)}px "Nunito Sans",sans-serif`,z.textAlign="center",z.lineJoin="round",z.lineWidth=3,z.strokeStyle="#251532",z.fillStyle=Wc>=100?"#ffe695":"#fff4dc";const r=String(Wc);z.strokeText(r,i,s),z.fillText(r,i,s),z.restore()}function uE(){const n=R.boss;if(!n?.hp)return;const e=(n.x-Wn)*ot,t=(n.z-si-1.4)*ot*Math.SQRT1_2,i=(innerHeight+ho)/2,s=t-ho/2,r=(innerHeight-ho)/2;if(Math.abs(e)<=innerWidth/2&&Math.abs(s)<=r)return;const o=Math.min((innerWidth/2-22)/Math.abs(e),(r-22)/Math.abs(s));if(z.save(),z.translate(innerWidth/2+e*o,i+s*o),R.crown.sealTime>0){const a=1+Math.cos(R.crown.sealTime*12);z.strokeStyle="#ff6246",z.lineWidth=2,z.beginPath(),z.arc(0,0,15+a*2,0,Math.PI*2),z.stroke()}z.fillStyle="#411631",z.strokeStyle="#ffbb68",z.lineWidth=1.6,z.beginPath(),z.arc(0,0,13,0,Math.PI*2),z.fill(),z.stroke(),z.fillStyle="#ffe6a0",z.beginPath(),z.moveTo(-7,-4),z.lineTo(-3,0),z.lineTo(0,-6),z.lineTo(3,0),z.lineTo(7,-4),z.lineTo(5,5),z.lineTo(-5,5),z.fill(),z.rotate(Math.atan2(s,e)),z.beginPath(),z.moveTo(15,-4),z.lineTo(20,0),z.lineTo(15,4),z.fill(),z.restore()}const om=new Path2D("M-11 -9Q0 -9 7 0Q0 9 -11 9Q-3 5 -7 2Q-3 0 -7 -2Q-3 -5 -11 -9Z"),fE=new Path2D("M-2 -5L6 0L-2 5L1 0Z"),am=new Path2D("M-12 -5Q-4 -5 0 -2Q4 -5 12 -5Q4 -1 0 7Q-4 -1 -12 -5Z"),lm=new Path2D("M0 -6Q1 -1 6 0Q1 1 0 6Q-1 1 -6 0Q-1 -1 0 -6Z");function dE(n){const e=R.flightDirection,t=e*(R.x-n);if(t<=-1.2)return;const i=ot*Math.SQRT1_2,s=Wn*ot-e*(innerWidth/2-17),r=e*Math.max(e*s,e*n*ot),o=R.flightGap*i,a=Aw*i,l=Math.min(11*ot,e*(Wn*ot-r)+innerWidth/2);if(l<1)return;z.save(),z.translate(r,o),z.scale(e,1),z.globalAlpha=Math.min(1,(t+1.2)/2);const c=z.createLinearGradient(0,0,l,0);c.addColorStop(0,"#43ffdf24"),c.addColorStop(.15,"#36f9d855"),c.addColorStop(.65,"#30e4c41f"),c.addColorStop(1,"#30e4c400"),z.fillStyle=c,z.fillRect(0,-a,l,2*a);const h=Math.min(l,ot*4),u=.5+.5*Math.cos(R.time*12);z.lineJoin="round";for(let f=-1;f<=1;f+=2)z.save(),z.scale(1,f),z.translate(0,-a),z.beginPath(),z.moveTo(0,10),z.quadraticCurveTo(1,1,12,0),z.lineTo(h,0),z.lineWidth=3.5,z.strokeStyle="#122639",z.stroke(),z.lineWidth=1.6,z.strokeStyle="#96ffe1",z.stroke(),z.fillStyle="#ffe4a0",z.fill(lm),z.translate(h,0),z.fillStyle="#bcfff5",z.fill(lm),z.translate(-h*.65,7+u*4),z.strokeStyle="#073d52",z.lineWidth=3,z.stroke(am),z.fillStyle="#adfff0",z.fill(am),z.restore();if(R.flightWarning){z.translate(u*7,0),z.strokeStyle="#380d28",z.lineWidth=3;for(const f of jg)z.save(),z.translate(0,f*i),z.scale(.9,Math.min(.9,i/20)),z.stroke(om),z.fillStyle="#fb455c",z.fill(om),z.fillStyle="#ffcc8c",z.fill(fE),z.restore()}z.restore()}function bd(n){dt.zoom!==n&&(dt.zoom=n,dt.updateProjectionMatrix())}let br=0,uo=0;function Sd(){return innerWidth*(innerHeight>=innerWidth?.5:.265)}function wd(){const n=innerHeight>=innerWidth,e=n?Nr.querySelector(".wordmark").getBoundingClientRect().bottom:0,t=n?dd.parentElement.getBoundingClientRect().top:innerHeight;uo=e+(t-e)*.529,br=Math.min((t-e)*(n?.94:.91)/2.85,innerWidth*(n?.388:.201)),Ka.style.backgroundSize=`${br*7.2}px`,Ka.style.backgroundPosition=`${Sd()-br*3.6}px calc(50% + ${uo-innerHeight/2}px)`,bd(br/ot),dt.setViewOffset(innerWidth,innerHeight,0,innerHeight/2-uo,innerWidth,innerHeight)}const Td=new ResizeObserver(()=>{Ln&&ut==="ready"&&wd()});Td.observe(Nr);Td.observe(dd.parentElement);Td.observe(Nr.querySelector(".wordmark"));function pE(){const n=innerHeight>=innerWidth,e=br,t=(n?0:innerWidth*.235/e)+(rn==="luna"?0:.1);dt.position.set(t,17.5,39),dt.lookAt(t,1.38,0),Ln.setClearAlpha(0),Ln.render(Gc,dt),Ln.setClearAlpha(1),z.setTransform(Ts,0,0,Ts,0,0),z.clearRect(0,0,innerWidth,innerHeight);const i=Sd(),s=(Fn-md)/.7;if(s<1){z.save(),z.translate(i,uo+1.17*e),z.globalCompositeOperation="lighter",z.fillStyle=bi[rn].gleam;for(let r=0;r<17;r++){const o=r*2.39996+s*.63,a=Math.max(0,s-.18*(r%3)),l=Math.cos(o)*(1.03+a*.37),c=Math.sin(o)*.31-a*(1.25+r%5*.52),h=e*(.019+.009*(r%4))*Math.sin(a*Math.PI);z.globalAlpha=1-s*s,z.beginPath(),z.ellipse(l*e,c*e,h*.43,h*1.5,o*.05,0,Math.PI*2),z.ellipse(l*e,c*e,h,h*.31,o*.05,0,Math.PI*2),z.fill()}z.restore()}z.fillStyle="#ffdfa6";for(let r=0;r<26;r++){const o=(r*.618+Fn*.09)%1,a=(r%2?1:-1)*(.74+r*.371%1)+.12*Math.sin(r+Fn),l=i+a*e,c=uo+(1.35-2.8*o)*e;z.globalAlpha=Math.sin(Math.PI*o)*.8;const h=.7+r%4*.32;z.beginPath(),z.ellipse(l,c,h,h*1.6,0,0,Math.PI*2),z.fill()}z.globalAlpha=1,C1(Fn-Ro)}function mE(){ji.visible=yd()<=.22,ji.visible&&hw(Ln,Gc,dt,ui,ot*Ts),Ln.render(_d,dt),Ln.autoClear=!1,Ln.clearDepth(),Ln.render(sh,dt),ji.visible||(Ln.clearDepth(),Ln.render(Gc,dt)),Ln.autoClear=!0}function Ad(n){if(ut==="ready"){pE(),ru();return}const e=R.boss;if(qi!==(e?1:0)&&(qi=xf(qi,!!e,4,n),co!==zc&&vd(it.lerp(co,zc,qi))),e){const d=ho*Math.SQRT2/ot,p=dt.right-2.05,_=dt.top*Math.SQRT2-d/2-3,m=R.x+it.clamp((e.x-R.x)*.49,-p,p),g=R.z+it.clamp((e.z-R.z)*.49,-_,_)-1.47-d/2,v=it.damp(Wn,it.lerp(R.x,m,qi),13,n),y=it.damp(si,it.lerp(R.z,g,qi),13,n),M=dt.top*Math.SQRT2;Wn=it.clamp(v,R.x-dt.right+1.7,R.x+dt.right-1.7),si=it.clamp(y,R.z-M+1.14,R.z+M-d-3.4)}else Wn=qi?it.damp(Wn,R.x,11,n):R.x,si=qi?it.damp(si,R.z,11,n):R.z;const i=yd(),s=it.smootherstep(i,.22,1.4);if(s){const d=it.smootherstep(i,1.75,2.5),p=rn==="luna"?2.64:2.92,_=Math.min(innerWidth/p,innerHeight/4.14),m=innerHeight>innerWidth?Math.min(innerWidth/(p+.08),innerHeight/5.64):Math.min(innerWidth/4.9,innerHeight/3.8),g=it.lerp(_,m,d);bd(it.lerp(1,g/ot,s)),FA(dt,innerWidth,innerHeight,g,i)}const r=(1-s)/dt.zoom,o=R.x+(Wn-R.x)*r+(rn==="luna"?0:.12*s),a=R.z+(si-R.z)*r;dt.position.set(o,39-23*s,a+39),dt.lookAt(o,1.38*s,a);const l=R.rush?dn.length:R.chapter-1,c=it.smootherstep(R.time-ah,0,R.rush?2.2:5);if(lw(o,a,l-1+c),Ys.count=0,tm(R.x,R.z,.64),bs.visible=!!e?.hp&&R.crown.pattern==="charge",bs.visible&&uw(R.crown),pf.frame(R),fw(R),e?.hp){const d=R.crown.lane,_=(bs.visible?Math.atan2(d.dx,d.dz):Math.atan2(R.x-e.x,R.z-e.z))-uc;uc+=Math.atan2(Math.sin(_),Math.cos(_))*(1-Math.exp(-14*n))}let h=R.flightWarning?R.flightOrigin:void 0;hc.begin();for(let d=0;d<R.foes.length;d++){const p=R.foes[d];if(!p.hp&&!p.dying||(p.flight&&p.hp&&(h=p.x),Math.abs(p.x-Wn)>dt.right+1.2||Math.abs(p.z-si)>dt.top*Math.SQRT2+2.4))continue;const _=Yi(p.kind),m=Math.max(p.dying?1-p.dying/oc:0,Math.min(1,i/.5)),g=_?uc:p.flight?p.flight*Math.PI/2:p.intent||p.dash?Math.atan2(p.aimX-p.originX,p.aimZ-p.originZ):Math.atan2(R.x-p.x,R.z-p.z);hc.addFoe(p,g,R.time+d*1.36,m,R),tm(p.x,p.z,(_?1.22:p.kind===2||p.kind>=Ce?.68:.42)*(1-m))}hc.finish(),oi.count=0;for(const d of R.crystals){if(Math.abs(d.x-Wn)>dt.right+.4||Math.abs(d.z-si)>dt.top*Math.SQRT2+.8)continue;const p=d.value>=6?2:d.value>1?1:0,_=.8+p*.22,m=R.time*2+d.x;no.makeRotationY(m),no.elements[5]=1.7*_,no.setPosition(d.x,.37+.05*Math.sin(R.time*4+d.z),d.z),oi.setMatrixAt(oi.count,no),oi.setColorAt(oi.count++,YA[p])}if(Ta(oi.instanceMatrix,oi.count),Ta(oi.instanceColor,oi.count),Ta(Ys.instanceMatrix,Ys.count),mE(),z.setTransform(Ts,0,0,Ts,0,0),z.clearRect(0,0,innerWidth,innerHeight),i>.22&&GA(z,i,innerWidth,innerHeight,s),R.rush){const d=R.time-R.rush.start+i;d>.22&&d<.92&&(ou.set(R.rush.x,1.68,R.rush.z).project(dt),zA(z,d,(1+ou.x)*innerWidth*.5,(1-ou.y)*innerHeight*.5,ot))}if(i>.22){C1((i-1.12)*1.46),ru();return}z.save(),z.translate(innerWidth/2-Wn*ot,innerHeight/2-si*ot*Math.SQRT1_2),Kl.fromArray(bi[rn].tip).applyMatrix4(Hc.matrixWorld),CT(z,R,ot,Kl.x,Kl.z-Kl.y),R.boss?.hp&&(R.crown.pattern!=="approach"||R.crown.transition>0)&&(z.save(),z.globalCompositeOperation="destination-out",z.fillStyle=bs.visible||pf.visible||xr.visible?"#0009":"#0006",z.fillRect((Wn-dt.right)*ot,(si*Math.SQRT1_2-dt.top)*ot,innerWidth,innerHeight),z.restore()),R.boss&&hE(),TT(z,R,ot),R.introduction&&!R.boss&&FT(z,R,ot,Wn,si),h!==void 0&&dE(h),z.restore(),(R.shields||R.time-cl<.4)&&cE();const u=innerWidth/2+(R.x-Wn)*ot,f=innerHeight/2+(R.z-si-1.52)*ot*Math.SQRT1_2;if(z.save(),z.globalCompositeOperation="destination-out",z.fillStyle="rgba(0,0,0,.8)",z.beginPath(),z.ellipse(u,f,.69*ot,.84*ot,0,0,Math.PI*2),z.fill(),z.restore(),uE(),Tr!==-1){const d=u-Qa,p=f-Ja,_=d*d+p*p<(Vs+ot*2)**2,m=e||h!==void 0;z.save(),z.translate(Qa,Ja),z.globalAlpha=m?_?.17:.29:_?.31:.54,z.strokeStyle="#f0edff",z.lineWidth=1.5,z.lineCap="round";for(let g=0;g<4;g++){const v=g*Math.PI/2;z.beginPath(),z.arc(0,0,Vs,v-.44,v+.44),z.stroke()}z.translate(ja*Vs,el*Vs),z.beginPath(),z.arc(0,0,19,0,Math.PI*2),z.fillStyle="#716889",z.fill(),z.stroke(),z.beginPath(),z.arc(0,0,6,0,Math.PI*2),z.fillStyle="#e6e3ff",z.fill(),z.restore()}ru()}let tl=0,fo=0,$c=0;function P1(){tl=performance.now(),$c||($c=requestAnimationFrame(Ed))}function gE(n){return n.ticks===0}function Ed(n){if($c=0,ut!=="playing"&&ut!=="ready")return;const e=Math.max(0,Math.min(.5,(n-tl)/1e3));if(tl=n,ut==="playing"){jA(),fo+=e;const{kills:t,hits:i,collected:s,hurt:r,shields:o,flightWarning:a,atDawn:l}=R,{casts:c,sealBurst:h,slamBurst:u}=R.crown,f=!!R.boss,d=R.currentBossName,p=R.slain,_=R.boss?.hp??R.bossMaxHp,m=R.signal;for(;fo>=nt&&!R.ended&&!R.choices.length;)R.update(mf,gf),R.lastCast&&vt.play(R.lastCast),R.flare.age===0&&vt.play("flare"),R.witch==="fern"&&R.blooms.some(gE)&&vt.play("bloom"),fo-=nt;if(R.boss&&R.boss.hp<_&&(R.time-Vc>.28&&(Wc=0),Wc+=_-R.boss.hp,Vc=R.time),f&&!R.boss){const g=R.slain!==p;b1=`${d} ${g?"slain":"escaped"}`,ah=R.time,S1(),g&&(vt.play("evolve"),An.react("cheer",R.time,.88))}R.atDawn&&!l?(Bo(),ai.clear(),vt.play("win"),An.celebrate(ui.rotation.y),vt.speak("win",1.05),document.body.classList.add("dawn")):!f&&R.boss&&(R.chapter===4?vt.speak("king",.4):vt.play("knell"),An.react("resolve",R.time,1.6)),(R.crown.casts>c||R.flightWarning>a)&&vt.play("warning"),R.crown.slamBurst>u&&vt.play("slam"),R.signal!==m&&vt.play(R.signalKind===Ce?"snort":R.signalKind===Ue?"draw":"knell"),R.shields<o?(cl=R.time,vt.play("ward"),An.react("shock",R.time,.54),vt.speak("avoid")):R.hurt>r&&(vt.play("hurt"),An.react("hit",R.time,.42),R.hp>0&&R.hp<=40&&vt.speak("recover",.15)),R.kills>t?vt.play("kill"):(R.hits>i||R.crown.sealBurst!==h)&&vt.play("hit"),R.collected>s&&vt.play("xp")}L1(e),Ad(e),R.ended?oh():R.choices.length?JA():$c=requestAnimationFrame(Ed)}function _E(n){try{Ln=new CS({canvas:Ka,alpha:!0,antialias:!xd,powerPreference:"high-performance"})}catch(e){ut="loading",pd.disabled=!0,I1("WebGL 2 is unavailable. Enable hardware acceleration to play.",e);return}Nr.classList.remove("summoning"),Ln.setClearColor(2432832),nm(),window.addEventListener("resize",()=>{nm(),ut!=="playing"&&Ad(0)}),tl=n,Ed(n)}function cm({id:n,rig:e,height:t,performance:i,animator:s,actions:r}){An&&(An.restore(),$s.quaternion.copy(Ca),Ei?.quaternion.copy(La)),rn=n;const o=bi[n];for(const a of fd)a.setAttribute("aria-pressed",String(a.value===n));dd.innerHTML=`<b>${o.gift}</b> ${o.detail}`,ff.querySelector("#witch").textContent=o.name,p1.src=o.portrait,vt.prepare(n),ui.clear().add(e),A1=2.85/t,ji.material.uniforms.moon.value.set(o.gleam),e.traverse(a=>{a instanceof Et&&(a.material.name==="outline"&&a.layers.set(w1),a.material.name==="hair"&&(T1=a.material.color))}),Hc=e.getObjectByName("GripL"),R1=e.getObjectByName("HandR"),Ei=n==="luna"?e.getObjectByName("Hat"):void 0,$s=e.getObjectByName("Head"),Ca.copy($s.quaternion),Ei&&La.copy(Ei.quaternion),An=i,E1=s,[dc,pc,vf,mc]=r,v1()}function hm(n,e,t){const i=new is().setFromObject(e,!0).getSize(new L).y,s=new kv(e),r=["Idle","Run","Cast","Run + Combo"].map(l=>{const c=$a.findByName(t,l);if(n==="luna"||l==="Idle"||l==="Run")return s.clipAction(c).play();const h=c.tracks.filter(u=>u.name!=="Root.quaternion");return s.clipAction(new $a(l,c.duration,h)).play()}),o={id:n,rig:e,height:i,performance:new MA(e,n),animator:s,actions:r},a=fd[Bc.indexOf(n)];a.disabled=!1,a.onclick=()=>{if(ut==="ready"){if(n===rn)return y1();cm(o),md=Fn,vt.unlock(),vt.play("choose"),An.react("wink",Fn,.68)}},n===rn&&cm(o)}async function vE(){const n=new PS;vt.prepare();const[e,t]=await Promise.all([n.loadAsync(Sg),cw()]);_d.add(t),On.querySelector("small").textContent=`Mari remix · ${e.asset.extras.author.split(" (")[0]} · CC BY 4.0`,hm("luna",e.scene,e.animations),requestAnimationFrame(_E);for(const i of Bc)i!=="luna"&&n.loadAsync(bi[i].model).then(s=>hm(i,s.scene,e.animations)).catch(s=>{console.warn(`${bi[i].name} unavailable`,s),fd[Bc.indexOf(i)].querySelector("strong").textContent="Offline"})}function I1(n,e){console.error(e);const t=document.querySelector("#threshold");t.querySelector("span").textContent=n,t.classList.add("failed");const i=t.querySelector("button");i.onclick=()=>location.reload(),i.hidden=!1}vE().catch(n=>I1("Could not load the cemetery.",n));

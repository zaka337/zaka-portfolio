(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Pl="185",Ou=0,jl=1,Bu=2,pr=1,ku=2,ur=3,$i=0,mn=1,Te=2,ci=0,as=1,wi=2,tc=3,ec=4,Ih=5,ns=100,Vu=101,Hu=102,Gu=103,Wu=104,qu=200,Lh=201,Xu=202,$u=203,Io=204,Lo=205,Yu=206,Zu=207,Dh=208,Ku=209,Ju=210,Qu=211,ju=212,tf=213,ef=214,Do=0,Uo=1,No=2,ks=3,Fo=4,zo=5,Oo=6,Bo=7,Uh=0,nf=1,sf=2,Zn=0,Nh=1,Fh=2,zh=3,Oh=4,Bh=5,kh=6,Vh=7,Hh=300,ls=301,Vs=302,Oa=303,Ba=304,Pa=306,Qn=1e3,oi=1001,ko=1002,pn=1003,rf=1004,Nr=1005,Ze=1006,ka=1007,Un=1008,Tn=1009,Gh=1010,Wh=1011,Mr=1012,Il=1013,kn=1014,Nn=1015,gn=1016,Ll=1017,Dl=1018,yr=1020,qh=35902,Xh=35899,$h=1021,Yh=1022,En=1023,Ai=1026,ss=1027,Rr=1028,Ia=1029,cs=1030,Ul=1031,Nl=1033,ua=33776,fa=33777,da=33778,pa=33779,Vo=35840,Ho=35841,Go=35842,Wo=35843,qo=36196,Xo=37492,$o=37496,Yo=37488,Zo=37489,Ma=37490,Ko=37491,Jo=37808,Qo=37809,jo=37810,tl=37811,el=37812,nl=37813,il=37814,sl=37815,rl=37816,al=37817,ol=37818,ll=37819,cl=37820,hl=37821,ul=36492,fl=36494,dl=36495,pl=36283,ml=36284,ya=36285,gl=36286,af=3200,xl=0,of=1,Gi="",Re="srgb",ba="srgb-linear",Sa="linear",Ce="srgb",_s=7680,nc=519,lf=512,cf=513,hf=514,Fl=515,uf=516,ff=517,zl=518,df=519,vl=35044,pf=35048,ic="300 es",Yn=2e3,br=2001;function mf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Sr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function gf(){const s=Sr("canvas");return s.style.display="block",s}const sc={};function wa(...s){const t="THREE."+s.shift();console.log(t,...s)}function Zh(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ce(...s){s=Zh(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function be(...s){s=Zh(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function zs(...s){const t=s.join(" ");t in sc||(sc[t]=!0,ce(...s))}function xf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const vf={[Do]:Uo,[No]:Oo,[Fo]:Bo,[ks]:zo,[Uo]:Do,[Oo]:No,[Bo]:Fo,[zo]:ks};class ps{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Va=Math.PI/180,Ta=180/Math.PI;function Ti(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[s&255]+vn[s>>8&255]+vn[s>>16&255]+vn[s>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function ve(s,t,e){return Math.max(t,Math.min(e,s))}function _f(s,t){return(s%t+t)%t}function Ha(s,t,e){return(1-e)*s+e*t}function ai(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Ie(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}class Bt{static{Bt.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class di{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==g){let p=l*f+c*d+h*g+u*x;p<0&&(f=-f,d=-d,g=-g,x=-x,p=-p);let m=1-o;if(p<.9995){const v=Math.acos(p),M=Math.sin(v);m=Math.sin(m*v)/M,o=Math.sin(o*v)/M,l=l*m+f*o,c=c*m+d*o,h=h*m+g*o,u=u*m+x*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+g*o,u=u*m+x*o;const v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{static{B.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ga.copy(this).projectOnVector(t),this.sub(Ga)}reflect(t){return this.sub(Ga.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ga=new B,rc=new di;class me{static{me.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=i[0],p=i[3],m=i[6],v=i[1],M=i[4],_=i[7],w=i[2],S=i[5],E=i[8];return r[0]=a*x+o*v+l*w,r[3]=a*p+o*M+l*S,r[6]=a*m+o*_+l*E,r[1]=c*x+h*v+u*w,r[4]=c*p+h*M+u*S,r[7]=c*m+h*_+u*E,r[2]=f*x+d*v+g*w,r[5]=f*p+d*M+g*S,r[8]=f*m+d*_+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return zs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wa.makeScale(t,e)),this}rotate(t){return zs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wa.makeRotation(-t)),this}translate(t,e){return zs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Wa=new me,ac=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oc=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mf(){const s={enabled:!0,workingColorSpace:ba,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(i.r=Ei(i.r),i.g=Ei(i.g),i.b=Ei(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(i.r=Os(i.r),i.g=Os(i.g),i.b=Os(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Gi?Sa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return zs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return zs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ba]:{primaries:t,whitePoint:n,transfer:Sa,toXYZ:ac,fromXYZ:oc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:ac,fromXYZ:oc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),s}const Me=Mf();function Ei(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Os(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ms;class yf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ms===void 0&&(Ms=Sr("canvas")),Ms.width=t.width,Ms.height=t.height;const i=Ms.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ms}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Sr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ei(e[n]/255)*255):e[n]=Ei(e[n]);return{data:e,width:t.width,height:t.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let bf=0;class Ol{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Ti(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(qa(i[a].image)):r.push(qa(i[a]))}else r=qa(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function qa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?yf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}let Sf=0;const Xa=new B;class un extends ps{constructor(t=un.DEFAULT_IMAGE,e=un.DEFAULT_MAPPING,n=oi,i=oi,r=Ze,a=Un,o=En,l=Tn,c=un.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Ti(),this.name="",this.source=new Ol(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Xa).x}get height(){return this.source.getSize(Xa).y}get depth(){return this.source.getSize(Xa).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){ce(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qn:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qn:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Hh;un.DEFAULT_ANISOTROPY=1;class Fe{static{Fe.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,_=(d+1)/2,w=(m+1)/2,S=(h+f)/4,E=(u+x)/4,y=(g+p)/4;return M>_&&M>w?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=S/n,r=E/n):_>w?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=S/i,r=y/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=E/r,i=y/r),this.set(n,i,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wf extends ps{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];const i={width:t,height:e,depth:n.depth},r=new un(i),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ol(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class an extends wf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Kh extends un{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=pn,this.minFilter=pn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Tf extends un{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=pn,this.minFilter=pn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class he{static{he.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,l,c,h,u,f,d,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,f,d,g,x,p)}set(t,e,n,i,r,a,o,l,c,h,u,f,d,g,x,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),a=1/ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){const f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ef,t,Af)}lookAt(t,e,n){const i=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Li.crossVectors(n,Ln),Li.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Li.crossVectors(n,Ln)),Li.normalize(),Fr.crossVectors(Ln,Li),i[0]=Li.x,i[4]=Fr.x,i[8]=Ln.x,i[1]=Li.y,i[5]=Fr.y,i[9]=Ln.y,i[2]=Li.z,i[6]=Fr.z,i[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],v=n[3],M=n[7],_=n[11],w=n[15],S=i[0],E=i[4],y=i[8],A=i[12],I=i[1],D=i[5],F=i[9],q=i[13],nt=i[2],X=i[6],J=i[10],k=i[14],dt=i[3],gt=i[7],St=i[11],Rt=i[15];return r[0]=a*S+o*I+l*nt+c*dt,r[4]=a*E+o*D+l*X+c*gt,r[8]=a*y+o*F+l*J+c*St,r[12]=a*A+o*q+l*k+c*Rt,r[1]=h*S+u*I+f*nt+d*dt,r[5]=h*E+u*D+f*X+d*gt,r[9]=h*y+u*F+f*J+d*St,r[13]=h*A+u*q+f*k+d*Rt,r[2]=g*S+x*I+p*nt+m*dt,r[6]=g*E+x*D+p*X+m*gt,r[10]=g*y+x*F+p*J+m*St,r[14]=g*A+x*q+p*k+m*Rt,r[3]=v*S+M*I+_*nt+w*dt,r[7]=v*E+M*D+_*X+w*gt,r[11]=v*y+M*F+_*J+w*St,r[15]=v*A+M*q+_*k+w*Rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15],v=l*d-c*f,M=o*d-c*u,_=o*f-l*u,w=a*d-c*h,S=a*f-l*h,E=a*u-o*h;return e*(x*v-p*M+m*_)-n*(g*v-p*w+m*S)+i*(g*M-x*w+m*E)-r*(g*_-x*S+p*E)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],v=e*o-n*a,M=e*l-i*a,_=e*c-r*a,w=n*l-i*o,S=n*c-r*o,E=i*c-r*l,y=h*x-u*g,A=h*p-f*g,I=h*m-d*g,D=u*p-f*x,F=u*m-d*x,q=f*m-d*p,nt=v*q-M*F+_*D+w*I-S*A+E*y;if(nt===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/nt;return t[0]=(o*q-l*F+c*D)*X,t[1]=(i*F-n*q-r*D)*X,t[2]=(x*E-p*S+m*w)*X,t[3]=(f*S-u*E-d*w)*X,t[4]=(l*I-a*q-c*A)*X,t[5]=(e*q-i*I+r*A)*X,t[6]=(p*_-g*E-m*M)*X,t[7]=(h*E-f*_+d*M)*X,t[8]=(a*F-o*I+c*y)*X,t[9]=(n*I-e*F-r*y)*X,t[10]=(g*S-x*_+m*v)*X,t[11]=(u*_-h*S-d*v)*X,t[12]=(o*A-a*D-l*y)*X,t[13]=(e*D-n*A+i*y)*X,t[14]=(x*M-g*w-p*v)*X,t[15]=(h*w-u*M+f*v)*X,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,x=a*h,p=a*u,m=o*u,v=l*c,M=l*h,_=l*u,w=n.x,S=n.y,E=n.z;return i[0]=(1-(x+m))*w,i[1]=(d+_)*w,i[2]=(g-M)*w,i[3]=0,i[4]=(d-_)*S,i[5]=(1-(f+m))*S,i[6]=(p+v)*S,i[7]=0,i[8]=(g+M)*E,i[9]=(p-v)*E,i[10]=(1-(f+x))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ys.set(i[0],i[1],i[2]).length();const o=ys.set(i[4],i[5],i[6]).length(),l=ys.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Hn.copy(this);const c=1/a,h=1/o,u=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,e.setFromRotationMatrix(Hn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Yn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Yn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===br)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Yn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i);let g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Yn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===br)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ys=new B,Hn=new he,Ef=new B(0,0,0),Af=new B(1,1,1),Li=new B,Fr=new B,Ln=new B,lc=new he,cc=new di;class Vn{constructor(t=0,e=0,n=0,i=Vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cc.setFromEuler(this),this.setFromQuaternion(cc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vn.DEFAULT_ORDER="XYZ";class Bl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Cf=0;const hc=new B,bs=new di,gi=new he,zr=new B,js=new B,Rf=new B,Pf=new di,uc=new B(1,0,0),fc=new B(0,1,0),dc=new B(0,0,1),pc={type:"added"},If={type:"removed"},Ss={type:"childadded",child:null},$a={type:"childremoved",child:null};class nn extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=nn.DEFAULT_UP.clone();const t=new B,e=new Vn,n=new di,i=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new he},normalMatrix:{value:new me}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=nn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(uc,t)}rotateY(t){return this.rotateOnAxis(fc,t)}rotateZ(t){return this.rotateOnAxis(dc,t)}translateOnAxis(t,e){return hc.copy(t).applyQuaternion(this.quaternion),this.position.add(hc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uc,t)}translateY(t){return this.translateOnAxis(fc,t)}translateZ(t){return this.translateOnAxis(dc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zr.copy(t):zr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(js,zr,this.up):gi.lookAt(zr,js,this.up),this.quaternion.setFromRotationMatrix(gi),i&&(gi.extractRotation(i.matrixWorld),bs.setFromRotationMatrix(gi),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(be("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pc),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):be("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(If),$a.child=t,this.dispatchEvent($a),$a.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pc),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,Rf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Pf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),this.static!==!1&&(i.static=this.static),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}nn.DEFAULT_UP=new B(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class qi extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Lf={type:"move"};class Ya{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new qi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Or={h:0,s:0,l:0};function Za(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Me.workingColorSpace){if(t=_f(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Za(a,r,t+1/3),this.g=Za(a,r,t),this.b=Za(a,r,t-1/3)}return Me.colorSpaceToWorking(this,i),this}setStyle(t,e=Re){function n(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ce("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){const n=Jh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return Me.workingToColorSpace(_n.copy(this),t),Math.round(ve(_n.r*255,0,255))*65536+Math.round(ve(_n.g*255,0,255))*256+Math.round(ve(_n.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(_n.copy(this),e);const n=_n.r,i=_n.g,r=_n.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=Re){Me.workingToColorSpace(_n.copy(this),t);const e=_n.r,n=_n.g,i=_n.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(Or);const n=Ha(Di.h,Or.h,e),i=Ha(Di.s,Or.s,e),r=Ha(Di.l,Or.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new Kt;Kt.NAMES=Jh;class kl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new kl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Hs extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Gn=new B,xi=new B,Ka=new B,vi=new B,ws=new B,Ts=new B,mc=new B,Ja=new B,Qa=new B,ja=new B,to=new Fe,eo=new Fe,no=new Fe;class $n{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Gn.subVectors(t,e),i.cross(Gn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Gn.subVectors(i,e),xi.subVectors(n,e),Ka.subVectors(t,e);const a=Gn.dot(Gn),o=Gn.dot(xi),l=Gn.dot(Ka),c=xi.dot(xi),h=xi.dot(Ka),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(a,vi.y),l.addScaledVector(o,vi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return to.setScalar(0),eo.setScalar(0),no.setScalar(0),to.fromBufferAttribute(t,e),eo.fromBufferAttribute(t,n),no.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(to,r.x),a.addScaledVector(eo,r.y),a.addScaledVector(no,r.z),a}static isFrontFacing(t,e,n,i){return Gn.subVectors(n,e),xi.subVectors(t,e),Gn.cross(xi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Gn.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return $n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return $n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return $n.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return $n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return $n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;ws.subVectors(i,n),Ts.subVectors(r,n),Ja.subVectors(t,n);const l=ws.dot(Ja),c=Ts.dot(Ja);if(l<=0&&c<=0)return e.copy(n);Qa.subVectors(t,i);const h=ws.dot(Qa),u=Ts.dot(Qa);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ws,a);ja.subVectors(t,r);const d=ws.dot(ja),g=Ts.dot(ja);if(g>=0&&d<=g)return e.copy(r);const x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ts,o);const p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return mc.subVectors(r,i),o=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(mc,o);const m=1/(p+x+f);return a=x*m,o=f*m,e.copy(n).addScaledVector(ws,a).addScaledVector(Ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Bn{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Br.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Br.copy(n.boundingBox)),Br.applyMatrix4(t.matrixWorld),this.union(Br)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(tr),kr.subVectors(this.max,tr),Es.subVectors(t.a,tr),As.subVectors(t.b,tr),Cs.subVectors(t.c,tr),Ui.subVectors(As,Es),Ni.subVectors(Cs,As),Zi.subVectors(Es,Cs);let e=[0,-Ui.z,Ui.y,0,-Ni.z,Ni.y,0,-Zi.z,Zi.y,Ui.z,0,-Ui.x,Ni.z,0,-Ni.x,Zi.z,0,-Zi.x,-Ui.y,Ui.x,0,-Ni.y,Ni.x,0,-Zi.y,Zi.x,0];return!io(e,Es,As,Cs,kr)||(e=[1,0,0,0,1,0,0,0,1],!io(e,Es,As,Cs,kr))?!1:(Vr.crossVectors(Ui,Ni),e=[Vr.x,Vr.y,Vr.z],io(e,Es,As,Cs,kr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const _i=[new B,new B,new B,new B,new B,new B,new B,new B],Wn=new B,Br=new Bn,Es=new B,As=new B,Cs=new B,Ui=new B,Ni=new B,Zi=new B,tr=new B,kr=new B,Vr=new B,Ki=new B;function io(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ki.fromArray(s,r);const o=i.x*Math.abs(Ki.x)+i.y*Math.abs(Ki.y)+i.z*Math.abs(Ki.z),l=t.dot(Ki),c=e.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const yi=Df();function Df(){const s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function Uf(s){Math.abs(s)>65504&&ce("DataUtils.toHalfFloat(): Value out of range."),s=ve(s,-65504,65504),yi.floatView[0]=s;const t=yi.uint32View[0],e=t>>23&511;return yi.baseTable[e]+((t&8388607)>>yi.shiftTable[e])}function Nf(s){const t=s>>10;return yi.uint32View[0]=yi.mantissaTable[yi.offsetTable[t]+(s&1023)]+yi.exponentTable[t],yi.floatView[0]}class Ff{static toHalfFloat(t){return Uf(t)}static fromHalfFloat(t){return Nf(t)}}const je=new B,Hr=new Bt;let zf=0;class Se extends ps{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vl,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hr.fromBufferAttribute(this,e),Hr.applyMatrix3(t),this.setXY(e,Hr.x,Hr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ai(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ai(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ai(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ai(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ai(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),i=Ie(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),i=Ie(i,this.array),r=Ie(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vl&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}}class Qh extends Se{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class jh extends Se{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ne extends Se{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Of=new Bn,er=new B,so=new B;class hi{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Of.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;er.subVectors(t,this.center);const e=er.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(er,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(so.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(er.copy(t.center).add(so)),this.expandByPoint(er.copy(t.center).sub(so))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Bf=0;const zn=new he,ro=new nn,Rs=new B,Dn=new Bn,nr=new Bn,cn=new B;class xe extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mf(t)?jh:Qh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,n){return zn.makeTranslation(t,e,n),this.applyMatrix4(zn),this}scale(t,e,n){return zn.makeScale(t,e,n),this.applyMatrix4(zn),this}lookAt(t){return ro.lookAt(t),ro.updateMatrix(),this.applyMatrix4(ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];nr.setFromBufferAttribute(o),this.morphTargetsRelative?(cn.addVectors(Dn.min,nr.min),Dn.expandByPoint(cn),cn.addVectors(Dn.max,nr.max),Dn.expandByPoint(cn)):(Dn.expandByPoint(nr.min),Dn.expandByPoint(nr.max))}Dn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)cn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(cn));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)cn.fromBufferAttribute(o,c),l&&(Rs.fromBufferAttribute(t,c),cn.add(Rs)),i=Math.max(i,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Se(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[];for(let y=0;y<n.count;y++)o[y]=new B,l[y]=new B;const c=new B,h=new B,u=new B,f=new Bt,d=new Bt,g=new Bt,x=new B,p=new B;function m(y,A,I){c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,I),f.fromBufferAttribute(r,y),d.fromBufferAttribute(r,A),g.fromBufferAttribute(r,I),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(D),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(D),o[y].add(x),o[A].add(x),o[I].add(x),l[y].add(p),l[A].add(p),l[I].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let y=0,A=v.length;y<A;++y){const I=v[y],D=I.start,F=I.count;for(let q=D,nt=D+F;q<nt;q+=3)m(t.getX(q+0),t.getX(q+1),t.getX(q+2))}const M=new B,_=new B,w=new B,S=new B;function E(y){w.fromBufferAttribute(i,y),S.copy(w);const A=o[y];M.copy(A),M.sub(w.multiplyScalar(w.dot(A))).normalize(),_.crossVectors(S,A);const D=_.dot(l[y])<0?-1:1;a.setXYZW(y,M.x,M.y,M.z,D)}for(let y=0,A=v.length;y<A;++y){const I=v[y],D=I.start,F=I.count;for(let q=D,nt=D+F;q<nt;q+=3)E(t.getX(q+0)),E(t.getX(q+1)),E(t.getX(q+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new Se(f,h,u)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new xe,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class tu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vl,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const bn=new B;class La{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ai(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ie(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ai(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ai(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ai(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ai(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),i=Ie(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),i=Ie(i,this.array),r=Ie(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){wa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new La(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){wa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let kf=0;class Xs extends ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=as,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Io,this.blendDst=Lo,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){ce(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==as&&(n.blending=this.blending),this.side!==$i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Io&&(n.blendSrc=this.blendSrc),this.blendDst!==Lo&&(n.blendDst=this.blendDst),this.blendEquation!==ns&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Mi=new B,ao=new B,Gr=new B,Fi=new B,oo=new B,Wr=new B,lo=new B;class Vl{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ao.copy(t).add(e).multiplyScalar(.5),Gr.copy(e).sub(t).normalize(),Fi.copy(this.origin).sub(ao);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Gr),o=Fi.dot(this.direction),l=-Fi.dot(Gr),c=Fi.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ao).addScaledVector(Gr,f),d}intersectSphere(t,e){Mi.subVectors(t.center,this.origin);const n=Mi.dot(this.direction),i=Mi.dot(Mi)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,n,i,r){oo.subVectors(e,t),Wr.subVectors(n,t),lo.crossVectors(oo,Wr);let a=this.direction.dot(lo),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fi.subVectors(this.origin,t);const l=o*this.direction.dot(Wr.crossVectors(Fi,Wr));if(l<0)return null;const c=o*this.direction.dot(oo.cross(Fi));if(c<0||l+c>a)return null;const h=-o*Fi.dot(lo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Le extends Xs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const gc=new he,Ji=new Vl,qr=new hi,xc=new B,Xr=new B,$r=new B,Yr=new B,co=new B,Zr=new B,vc=new B,Kr=new B;class oe extends nn{constructor(t=new xe,e=new Le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){Zr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(co.fromBufferAttribute(u,t),a?Zr.addScaledVector(co,h):Zr.addScaledVector(co.sub(e),h))}e.add(Zr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(qr.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(qr,xc)===null||Ji.origin.distanceToSquared(xc)>(t.far-t.near)**2))&&(gc.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(gc),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const p=f[g],m=a[p.materialIndex],v=Math.max(p.start,d.start),M=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let _=v,w=M;_<w;_+=3){const S=o.getX(_),E=o.getX(_+1),y=o.getX(_+2);i=Jr(this,m,t,n,c,h,u,S,E,y),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){const v=o.getX(p),M=o.getX(p+1),_=o.getX(p+2);i=Jr(this,a,t,n,c,h,u,v,M,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const p=f[g],m=a[p.materialIndex],v=Math.max(p.start,d.start),M=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let _=v,w=M;_<w;_+=3){const S=_,E=_+1,y=_+2;i=Jr(this,m,t,n,c,h,u,S,E,y),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){const v=p,M=p+1,_=p+2;i=Jr(this,a,t,n,c,h,u,v,M,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function Vf(s,t,e,n,i,r,a,o){let l;if(t.side===mn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===$i,o),l===null)return null;Kr.copy(o),Kr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Kr);return c<e.near||c>e.far?null:{distance:c,point:Kr.clone(),object:s}}function Jr(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Xr),s.getVertexPosition(l,$r),s.getVertexPosition(c,Yr);const h=Vf(s,t,e,n,Xr,$r,Yr,vc);if(h){const u=new B;$n.getBarycoord(vc,Xr,$r,Yr,u),i&&(h.uv=$n.getInterpolatedAttribute(i,o,l,c,u,new Bt)),r&&(h.uv1=$n.getInterpolatedAttribute(r,o,l,c,u,new Bt)),a&&(h.normal=$n.getInterpolatedAttribute(a,o,l,c,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new B,materialIndex:0};$n.getNormal(Xr,$r,Yr,f.normal),h.face=f,h.barycoord=u}return h}class Kn extends un{constructor(t=null,e=1,n=1,i,r,a,o,l,c=pn,h=pn,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ui extends Se{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ps=new he,_c=new he,Qr=[],Mc=new Bn,Hf=new he,ir=new oe,sr=new hi;class Ye extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Hf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ps),Mc.copy(t.boundingBox).applyMatrix4(Ps),this.boundingBox.union(Mc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ps),sr.copy(t.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ir.geometry=this.geometry,ir.material=this.material,ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sr.copy(this.boundingSphere),sr.applyMatrix4(n),t.ray.intersectsSphere(sr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ps),_c.multiplyMatrices(n,Ps),ir.matrixWorld=_c,ir.raycast(t,Qr);for(let a=0,o=Qr.length;a<o;a++){const l=Qr[a];l.instanceId=r,l.object=this,e.push(l)}Qr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kn(new Float32Array(i*this.count),i,this.count,Rr,Nn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ho=new B,Gf=new B,Wf=new me;class Vi{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ho.subVectors(n,e).cross(Gf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(ho),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Wf.getNormalMatrix(t),i=this.coplanarPoint(ho).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qi=new hi,qf=new Bt(.5,.5),jr=new B;class Yi{constructor(t=new Vi,e=new Vi,n=new Vi,i=new Vi,r=new Vi,a=new Vi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){const i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],p=r[10],m=r[11],v=r[12],M=r[13],_=r[14],w=r[15];if(i[0].setComponents(c-a,d-h,m-g,w-v).normalize(),i[1].setComponents(c+a,d+h,m+g,w+v).normalize(),i[2].setComponents(c+o,d+u,m+x,w+M).normalize(),i[3].setComponents(c-o,d-u,m-x,w-M).normalize(),n)i[4].setComponents(l,f,p,_).normalize(),i[5].setComponents(c-l,d-f,m-p,w-_).normalize();else if(i[4].setComponents(c-l,d-f,m-p,w-_).normalize(),e===Yn)i[5].setComponents(c+l,d+f,m+p,w+_).normalize();else if(e===br)i[5].setComponents(l,f,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){Qi.center.set(0,0,0);const e=qf.distanceTo(t.center);return Qi.radius=.7071067811865476+e,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(jr.x=i.normal.x>0?t.max.x:t.min.x,jr.y=i.normal.y>0?t.max.y:t.min.y,jr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(jr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const yc=new he;class Hl{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const r=e[i];yc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Yi),n[i].setFromProjectionMatrix(yc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Yi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new Hl().copy(this)}}function uo(s,t){return s-t}function Xf(s,t){return s.z-t.z}function $f(s,t){return t.z-s.z}class Yf{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){const r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});const o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}}const Cn=new he,Zf=new Kt(1,1,1),Kf=new Yi,Jf=new Hl,ta=new Bn,ji=new hi,rr=new B,bc=new B,Qf=new B,fo=new Yf,Mn=new oe,ea=[];function jf(s,t,e=0){const n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){const i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)t.setComponent(r+e,a,s.getComponent(r,a))}else t.array.set(s.array,e*n);t.needsUpdate=!0}function ts(s,t){if(s.constructor!==t.constructor){const e=Math.min(s.length,t.length);for(let n=0;n<e;n++)t[n]=s[n]}else{const e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}class td extends oe{constructor(t,e,n=e*2,i){super(new xe,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4),n=new Kn(e,t,t,En,Nn);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);const e=new Uint32Array(t*t),n=new Kn(e,t,t,Ia,kn);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);const e=new Float32Array(t*t*4).fill(1),n=new Kn(e,t,t,En,Nn);n.colorSpace=Me.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){const e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(const r in t.attributes){const a=t.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),u=new Se(h,l,c);e.setAttribute(r,u)}if(t.getIndex()!==null){const r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new Se(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){const e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(const n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);const i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(t){const e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){const e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);const t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;const r=e[n].geometryIndex;this.getMatrixAt(n,Cn),this.getBoundingBoxAt(r,ta).applyMatrix4(Cn),t.union(ta)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);const t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;const r=e[n].geometryIndex;this.getMatrixAt(n,Cn),this.getBoundingSphereAt(r,ji).applyMatrix4(Cn),t.union(ji)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");const n={visible:!0,active:!0,geometryIndex:t};let i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(uo),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));const r=this._matricesTexture;Cn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;const a=this._colorsTexture;return a&&(Zf.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);const i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;const a=t.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(uo),l=this._availableGeometryIds.shift(),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);const n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(i&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");const l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(const h in n.attributes){const u=e.getAttribute(h),f=n.getAttribute(h);jf(u,f,l);const d=u.itemSize;for(let g=u.count,x=c;g<x;g++){const p=l+g;for(let m=0;m<d;m++)f.setComponent(p,m,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,c*d)}if(i){const h=o.indexStart,u=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let f=0;f<a.count;f++)r.setX(h+f,l+a.getX(f));for(let f=a.count,d=u;f<d;f++)r.setX(h+f,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){const e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;const n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0;const n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){const l=i[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){const{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,d=r.index,g=d.array,x=t-u;for(let p=h;p<h+f;p++)g[p]=g[p]+x;d.array.copyWithin(e,h,h+f),d.addUpdateRange(e,f),d.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){const{vertexStart:h,reservedVertexCount:u}=c,f=r.attributes;for(const d in f){const g=f[d],{array:x,itemSize:p}=g;x.copyWithin(t*p,h*p,(h+u)*p),g.addUpdateRange(t*p,u*p),g.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;const n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){const r=new Bn,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(rr.fromBufferAttribute(o,h))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;const n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){const r=new hi;this.getBoundingBoxAt(t,ta),ta.getCenter(r.center);const a=n.index,o=n.attributes.position;let l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;a&&(u=a.getX(u)),rr.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(rr))}r.radius=Math.sqrt(l),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);const n=this._matricesTexture,i=this._matricesTexture.image.data;return e.toArray(i,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);const n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){const e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(uo);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);const i=new Int32Array(t),r=new Int32Array(t);ts(this._multiDrawCounts,i),ts(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=t;const a=this._indirectTexture,o=this._matricesTexture,l=this._colorsTexture;a.dispose(),this._initIndirectTexture(),ts(a.image.data,this._indirectTexture.image.data),o.dispose(),this._initMatricesTexture(),ts(o.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),ts(l.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){const n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);const r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new xe,this._initializeGeometry(r));const a=this.geometry;r.index&&ts(r.index.array,a.index.array);for(const o in r.attributes)ts(r.attributes[o].array,a.attributes[o].array)}raycast(t,e){const n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,a=this.geometry;Mn.material=this.material,Mn.geometry.index=a.index,Mn.geometry.attributes=a.attributes,Mn.geometry.boundingBox===null&&(Mn.geometry.boundingBox=new Bn),Mn.geometry.boundingSphere===null&&(Mn.geometry.boundingSphere=new hi);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;const c=n[o].geometryIndex,h=i[c];Mn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,Mn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Mn.geometry.boundingBox),this.getBoundingSphereAt(c,Mn.geometry.boundingSphere),Mn.raycast(t,ea);for(let u=0,f=ea.length;u<f;u++){const d=ea[u];d.object=this,d.batchId=o,e.push(d)}ea.length=0}Mn.material=null,Mn.geometry.index=null,Mn.geometry.attributes={},Mn.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(t,e,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const a=i.getIndex();let o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;r.wireframe&&(l=2,o=i.attributes.position.count>65535?4:2);const c=this._instanceInfo,h=this._multiDrawStarts,u=this._multiDrawCounts,f=this._geometryInfo,d=this.perObjectFrustumCulled,g=this._indirectTexture,x=g.image.data,p=n.isArrayCamera?Jf:Kf;d&&(n.isArrayCamera?p.setFromArrayCamera(n):(Cn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),p.setFromProjectionMatrix(Cn,n.coordinateSystem,n.reversedDepth)));let m=0;if(this.sortObjects){Cn.copy(this.matrixWorld).invert(),rr.setFromMatrixPosition(n.matrixWorld).applyMatrix4(Cn),bc.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(Cn);for(let _=0,w=c.length;_<w;_++)if(c[_].visible&&c[_].active){const S=c[_].geometryIndex;this.getMatrixAt(_,Cn),this.getBoundingSphereAt(S,ji).applyMatrix4(Cn);let E=!1;if(d&&(E=!p.intersectsSphere(ji)),!E){const y=f[S],A=Qf.subVectors(ji.center,rr).dot(bc);fo.push(y.start,y.count,A,_)}}const v=fo.list,M=this.customSort;M===null?v.sort(r.transparent?$f:Xf):M.call(this,v,n);for(let _=0,w=v.length;_<w;_++){const S=v[_];h[m]=S.start*o*l,u[m]=S.count*l,x[m]=S.index,m++}fo.reset()}else for(let v=0,M=c.length;v<M;v++)if(c[v].visible&&c[v].active){const _=c[v].geometryIndex;let w=!1;if(d&&(this.getMatrixAt(v,Cn),this.getBoundingSphereAt(_,ji).applyMatrix4(Cn),w=!p.intersectsSphere(ji)),!w){const S=f[_];h[m]=S.start*o*l,u[m]=S.count*l,x[m]=v,m++}}g.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(t,e,n,i,r,a){this.onBeforeRender(t,null,i,r,a)}}class eu extends Xs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ea=new B,Aa=new B,Sc=new he,ar=new Vl,na=new hi,po=new B,wc=new B;class ed extends nn{constructor(t=new xe,e=new eu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Ea.fromBufferAttribute(e,i-1),Aa.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ea.distanceTo(Aa);t.setAttribute("lineDistance",new ne(n,1))}else ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(i),na.radius+=r,t.ray.intersectsSphere(na)===!1)return;Sc.copy(i).invert(),ar.copy(t.ray).applyMatrix4(Sc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=d,p=g-1;x<p;x+=c){const m=h.getX(x),v=h.getX(x+1),M=ia(this,t,ar,l,m,v,x);M&&e.push(M)}if(this.isLineLoop){const x=h.getX(g-1),p=h.getX(d),m=ia(this,t,ar,l,x,p,g-1);m&&e.push(m)}}else{const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=d,p=g-1;x<p;x+=c){const m=ia(this,t,ar,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=ia(this,t,ar,l,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ia(s,t,e,n,i,r,a){const o=s.geometry.attributes.position;if(Ea.fromBufferAttribute(o,i),Aa.fromBufferAttribute(o,r),e.distanceSqToSegment(Ea,Aa,po,wc)>n)return;po.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(po);if(!(c<t.near||c>t.far))return{distance:c,point:wc.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Tc=new B,Ec=new B;class nd extends ed{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Tc.fromBufferAttribute(e,i),Ec.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Tc.distanceTo(Ec);t.setAttribute("lineDistance",new ne(n,1))}else ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class nu extends un{constructor(t=[],e=ls,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class fn extends un{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class hs extends un{constructor(t,e,n=kn,i,r,a,o=pn,l=pn,c,h=Ai,u=1){if(h!==Ai&&h!==ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ol(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class id extends hs{constructor(t,e=kn,n=ls,i,r,a=pn,o=pn,l,c=Ai){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class iu extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class xn extends xe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function g(x,p,m,v,M,_,w,S,E,y,A){const I=_/E,D=w/y,F=_/2,q=w/2,nt=S/2,X=E+1,J=y+1;let k=0,dt=0;const gt=new B;for(let St=0;St<J;St++){const Rt=St*D-q;for(let It=0;It<X;It++){const $t=It*I-F;gt[x]=$t*v,gt[p]=Rt*M,gt[m]=nt,c.push(gt.x,gt.y,gt.z),gt[x]=0,gt[p]=0,gt[m]=S>0?1:-1,h.push(gt.x,gt.y,gt.z),u.push(It/E),u.push(1-St/y),k+=1}}for(let St=0;St<y;St++)for(let Rt=0;Rt<E;Rt++){const It=f+Rt+X*St,$t=f+Rt+X*(St+1),At=f+(Rt+1)+X*(St+1),zt=f+(Rt+1)+X*St;l.push(It,$t,zt),l.push($t,At,zt),dt+=6}o.addGroup(d,dt,A),d+=dt,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class wr extends xe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new B,h=new Bt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ge extends xe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const x=[],p=n/2;let m=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(d,2));function v(){const _=new B,w=new B;let S=0;const E=(e-t)/n;for(let y=0;y<=r;y++){const A=[],I=y/r,D=I*(e-t)+t;for(let F=0;F<=i;F++){const q=F/i,nt=q*l+o,X=Math.sin(nt),J=Math.cos(nt);w.x=D*X,w.y=-I*n+p,w.z=D*J,u.push(w.x,w.y,w.z),_.set(X,E,J).normalize(),f.push(_.x,_.y,_.z),d.push(q,1-I),A.push(g++)}x.push(A)}for(let y=0;y<i;y++)for(let A=0;A<r;A++){const I=x[A][y],D=x[A+1][y],F=x[A+1][y+1],q=x[A][y+1];(t>0||A!==0)&&(h.push(I,D,q),S+=3),(e>0||A!==r-1)&&(h.push(D,F,q),S+=3)}c.addGroup(m,S,0),m+=S}function M(_){const w=g,S=new Bt,E=new B;let y=0;const A=_===!0?t:e,I=_===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,p*I,0),f.push(0,I,0),d.push(.5,.5),g++;const D=g;for(let F=0;F<=i;F++){const nt=F/i*l+o,X=Math.cos(nt),J=Math.sin(nt);E.x=A*J,E.y=p*I,E.z=A*X,u.push(E.x,E.y,E.z),f.push(0,I,0),S.x=X*.5+.5,S.y=J*.5*I+.5,d.push(S.x,S.y),g++}for(let F=0;F<i;F++){const q=w+F,nt=D+F;_===!0?h.push(nt,nt+1,q):h.push(nt+1,nt,q),y+=3}c.addGroup(m,y,_===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class us extends Ge{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new us(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Gl extends xe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const M=new B,_=new B,w=new B;for(let S=0;S<e.length;S+=3)d(e[S+0],M),d(e[S+1],_),d(e[S+2],w),l(M,_,w,v)}function l(v,M,_,w){const S=w+1,E=[];for(let y=0;y<=S;y++){E[y]=[];const A=v.clone().lerp(_,y/S),I=M.clone().lerp(_,y/S),D=S-y;for(let F=0;F<=D;F++)F===0&&y===S?E[y][F]=A:E[y][F]=A.clone().lerp(I,F/D)}for(let y=0;y<S;y++)for(let A=0;A<2*(S-y)-1;A++){const I=Math.floor(A/2);A%2===0?(f(E[y][I+1]),f(E[y+1][I]),f(E[y][I])):(f(E[y][I+1]),f(E[y+1][I+1]),f(E[y+1][I]))}}function c(v){const M=new B;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(v),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){const v=new B;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];const _=p(v)/2/Math.PI+.5,w=m(v)/Math.PI+.5;a.push(_,1-w)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){const M=a[v+0],_=a[v+2],w=a[v+4],S=Math.max(M,_,w),E=Math.min(M,_,w);S>.9&&E<.1&&(M<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,M){const _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){const v=new B,M=new B,_=new B,w=new B,S=new Bt,E=new Bt,y=new Bt;for(let A=0,I=0;A<r.length;A+=9,I+=6){v.set(r[A+0],r[A+1],r[A+2]),M.set(r[A+3],r[A+4],r[A+5]),_.set(r[A+6],r[A+7],r[A+8]),S.set(a[I+0],a[I+1]),E.set(a[I+2],a[I+3]),y.set(a[I+4],a[I+5]),w.copy(v).add(M).add(_).divideScalar(3);const D=p(w);x(S,I+0,v,D),x(E,I+2,M,D),x(y,I+4,_,D)}}function x(v,M,_,w){w<0&&v.x===1&&(a[M]=v.x-1),_.x===0&&_.z===0&&(a[M]=w/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gl(t.vertices,t.indices,t.radius,t.detail)}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new Bt:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new B,i=[],r=[],a=[],o=new B,l=new he;for(let d=0;d<=t;d++){const g=d/t;i[d]=this.getTangentAt(g,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ve(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(ve(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Wl extends pi{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Bt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class sd extends Wl{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ql(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const Ac=new B,Cc=new B,mo=new ql,go=new ql,xo=new ql;class rd extends pi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new B){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Cc.subVectors(i[0],i[1]).add(i[0]),c=Cc);const u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Ac.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ac),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),mo.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,p),go.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,p),xo.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(mo.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),go.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),xo.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(mo.calc(l),go.calc(l),xo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new B().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Rc(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function ad(s,t){const e=1-s;return e*e*t}function od(s,t){return 2*(1-s)*s*t}function ld(s,t){return s*s*t}function mr(s,t,e,n){return ad(s,t)+od(s,e)+ld(s,n)}function cd(s,t){const e=1-s;return e*e*e*t}function hd(s,t){const e=1-s;return 3*e*e*s*t}function ud(s,t){return 3*(1-s)*s*s*t}function fd(s,t){return s*s*s*t}function gr(s,t,e,n,i){return cd(s,t)+hd(s,e)+ud(s,n)+fd(s,i)}class su extends pi{constructor(t=new Bt,e=new Bt,n=new Bt,i=new Bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Bt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(gr(t,i.x,r.x,a.x,o.x),gr(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class dd extends pi{constructor(t=new B,e=new B,n=new B,i=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new B){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(gr(t,i.x,r.x,a.x,o.x),gr(t,i.y,r.y,a.y,o.y),gr(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ru extends pi{constructor(t=new Bt,e=new Bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Bt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pd extends pi{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class au extends pi{constructor(t=new Bt,e=new Bt,n=new Bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Bt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(mr(t,i.x,r.x,a.x),mr(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class md extends pi{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(mr(t,i.x,r.x,a.x),mr(t,i.y,r.y,a.y),mr(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ou extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Bt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Rc(o,l.x,c.x,h.x,u.x),Rc(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Bt().fromArray(i))}return this}}var _l=Object.freeze({__proto__:null,ArcCurve:sd,CatmullRomCurve3:rd,CubicBezierCurve:su,CubicBezierCurve3:dd,EllipseCurve:Wl,LineCurve:ru,LineCurve3:pd,QuadraticBezierCurve:au,QuadraticBezierCurve3:md,SplineCurve:ou});class gd extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _l[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new _l[i.type]().fromJSON(i))}return this}}class Pc extends gd{constructor(t){super(),this.type="Path",this.currentPoint=new Bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new ru(this.currentPoint.clone(),new Bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new au(this.currentPoint.clone(),new Bt(t,e),new Bt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new su(this.currentPoint.clone(),new Bt(t,e),new Bt(n,i),new Bt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new ou(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){const c=new Wl(t,e,n,i,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}let Bs=class extends Pc{constructor(t){super(t),this.uuid=Ti(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Pc().fromJSON(i))}return this}};function xd(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=lu(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=bd(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let f=e;f<i;f+=e){const d=s[f],g=s[f+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Tr(r,a,e,o,l,c,0),a}function lu(s,t,e,n,i){let r;if(i===Dd(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=Ic(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Ic(a/n|0,s[a],s[a+1],r);return r&&Gs(r,r.next)&&(Ar(r),r=r.next),r}function fs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Gs(e,e.next)||Xe(e.prev,e,e.next)===0)){if(Ar(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Tr(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Ad(s,n,i,r);let o=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?_d(s,n,i,r):vd(s)){t.push(l.i,s.i,c.i),Ar(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Md(fs(s),t),Tr(s,t,e,n,i,r,2)):a===2&&yd(s,t,e,n,i,r):Tr(fs(s),t,e,n,i,r,1);break}}}function vd(s){const t=s.prev,e=s,n=s.next;if(Xe(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),f=Math.max(i,r,a),d=Math.max(o,l,c);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&fr(i,o,r,l,a,c,g.x,g.y)&&Xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function _d(s,t,e,n){const i=s.prev,r=s,a=s.next;if(Xe(i,r,a)>=0)return!1;const o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,f=a.y,d=Math.min(o,l,c),g=Math.min(h,u,f),x=Math.max(o,l,c),p=Math.max(h,u,f),m=Ml(d,g,t,e,n),v=Ml(x,p,t,e,n);let M=s.prevZ,_=s.nextZ;for(;M&&M.z>=m&&_&&_.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=p&&M!==i&&M!==a&&fr(o,h,l,u,c,f,M.x,M.y)&&Xe(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=p&&_!==i&&_!==a&&fr(o,h,l,u,c,f,_.x,_.y)&&Xe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=p&&M!==i&&M!==a&&fr(o,h,l,u,c,f,M.x,M.y)&&Xe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=p&&_!==i&&_!==a&&fr(o,h,l,u,c,f,_.x,_.y)&&Xe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Md(s,t){let e=s;do{const n=e.prev,i=e.next.next;!Gs(n,i)&&hu(n,e,e.next,i)&&Er(n,i)&&Er(i,n)&&(t.push(n.i,e.i,i.i),Ar(e),Ar(e.next),e=s=i),e=e.next}while(e!==s);return fs(e)}function yd(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Pd(a,o)){let l=uu(a,o);a=fs(a,a.next),l=fs(l,l.next),Tr(a,t,e,n,i,r,0),Tr(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function bd(s,t,e,n){const i=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=lu(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Rd(c))}i.sort(Sd);for(let r=0;r<i.length;r++)e=wd(i[r],e);return e}function Sd(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function wd(s,t){const e=Td(s,t);if(!e)return t;const n=uu(e,s);return fs(n,n.next),fs(e,e.next)}function Td(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,a;if(Gs(s,e))return e;do{if(Gs(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&cu(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);Er(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Ed(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Ed(s,t){return Xe(s.prev,s,t.prev)<0&&Xe(t.next,s,s.next)<0}function Ad(s,t,e,n){let i=s;do i.z===0&&(i.z=Ml(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Cd(i)}function Cd(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function Ml(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Rd(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function cu(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function fr(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&cu(s,t,e,n,i,r,a,o)}function Pd(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Id(s,t)&&(Er(s,t)&&Er(t,s)&&Ld(s,t)&&(Xe(s.prev,s,t.prev)||Xe(s,t.prev,t))||Gs(s,t)&&Xe(s.prev,s,s.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Gs(s,t){return s.x===t.x&&s.y===t.y}function hu(s,t,e,n){const i=ra(Xe(s,t,e)),r=ra(Xe(s,t,n)),a=ra(Xe(e,n,s)),o=ra(Xe(e,n,t));return!!(i!==r&&a!==o||i===0&&sa(s,e,t)||r===0&&sa(s,n,t)||a===0&&sa(e,s,n)||o===0&&sa(e,t,n))}function sa(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ra(s){return s>0?1:s<0?-1:0}function Id(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&hu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Er(s,t){return Xe(s.prev,s,s.next)<0?Xe(s,t,s.next)>=0&&Xe(s,s.prev,t)>=0:Xe(s,t,s.prev)<0||Xe(s,s.next,t)<0}function Ld(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function uu(s,t){const e=yl(s.i,s.x,s.y),n=yl(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ic(s,t,e,n){const i=yl(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ar(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function yl(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dd(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class Ud{static triangulate(t,e,n=2){return xd(t,e,n)}}class rs{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return rs.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Lc(t),Dc(n,t);let a=t.length;e.forEach(Lc);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Dc(n,e[l]);const o=Ud.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Lc(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Dc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class os extends xe{constructor(t=new Bs([new Bt(.5,.5),new Bt(-.5,.5),new Bt(-.5,-.5),new Bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new ne(i,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Nd;let M,_=!1,w,S,E,y;if(m){M=m.getSpacedPoints(h),_=!0,f=!1;const wt=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,wt),S=new B,E=new B,y=new B}f||(p=0,d=0,g=0,x=0);const A=o.extractPoints(c);let I=A.shape;const D=A.holes;if(!rs.isClockWise(I)){I=I.reverse();for(let wt=0,Lt=D.length;wt<Lt;wt++){const Ut=D[wt];rs.isClockWise(Ut)&&(D[wt]=Ut.reverse())}}function q(wt){const Ut=10000000000000001e-36;let Ht=wt[0];for(let Wt=1;Wt<=wt.length;Wt++){const G=Wt%wt.length,Y=wt[G],W=Y.x-Ht.x,vt=Y.y-Ht.y,z=W*W+vt*vt,tt=Math.max(Math.abs(Y.x),Math.abs(Y.y),Math.abs(Ht.x),Math.abs(Ht.y)),bt=Ut*tt*tt;if(z<=bt){wt.splice(G,1),Wt--;continue}Ht=Y}}q(I),D.forEach(q);const nt=D.length,X=I;for(let wt=0;wt<nt;wt++){const Lt=D[wt];I=I.concat(Lt)}function J(wt,Lt,Ut){return Lt||be("ExtrudeGeometry: vec does not exist"),wt.clone().addScaledVector(Lt,Ut)}const k=I.length;function dt(wt,Lt,Ut){let Ht,Wt,G;const Y=wt.x-Lt.x,W=wt.y-Lt.y,vt=Ut.x-wt.x,z=Ut.y-wt.y,tt=Y*Y+W*W,bt=Y*z-W*vt;if(Math.abs(bt)>Number.EPSILON){const T=Math.sqrt(tt),b=Math.sqrt(vt*vt+z*z),C=Lt.x-W/T,N=Lt.y+Y/T,O=Ut.x-z/b,it=Ut.y+vt/b,lt=((O-C)*z-(it-N)*vt)/(Y*z-W*vt);Ht=C+Y*lt-wt.x,Wt=N+W*lt-wt.y;const V=Ht*Ht+Wt*Wt;if(V<=2)return new Bt(Ht,Wt);G=Math.sqrt(V/2)}else{let T=!1;Y>Number.EPSILON?vt>Number.EPSILON&&(T=!0):Y<-Number.EPSILON?vt<-Number.EPSILON&&(T=!0):Math.sign(W)===Math.sign(z)&&(T=!0),T?(Ht=-W,Wt=Y,G=Math.sqrt(tt)):(Ht=Y,Wt=W,G=Math.sqrt(tt/2))}return new Bt(Ht/G,Wt/G)}const gt=[];for(let wt=0,Lt=X.length,Ut=Lt-1,Ht=wt+1;wt<Lt;wt++,Ut++,Ht++)Ut===Lt&&(Ut=0),Ht===Lt&&(Ht=0),gt[wt]=dt(X[wt],X[Ut],X[Ht]);const St=[];let Rt,It=gt.concat();for(let wt=0,Lt=nt;wt<Lt;wt++){const Ut=D[wt];Rt=[];for(let Ht=0,Wt=Ut.length,G=Wt-1,Y=Ht+1;Ht<Wt;Ht++,G++,Y++)G===Wt&&(G=0),Y===Wt&&(Y=0),Rt[Ht]=dt(Ut[Ht],Ut[G],Ut[Y]);St.push(Rt),It=It.concat(Rt)}let $t;if(p===0)$t=rs.triangulateShape(X,D);else{const wt=[],Lt=[];for(let Ut=0;Ut<p;Ut++){const Ht=Ut/p,Wt=d*Math.cos(Ht*Math.PI/2),G=g*Math.sin(Ht*Math.PI/2)+x;for(let Y=0,W=X.length;Y<W;Y++){const vt=J(X[Y],gt[Y],G);Ot(vt.x,vt.y,-Wt),Ht===0&&wt.push(vt)}for(let Y=0,W=nt;Y<W;Y++){const vt=D[Y];Rt=St[Y];const z=[];for(let tt=0,bt=vt.length;tt<bt;tt++){const T=J(vt[tt],Rt[tt],G);Ot(T.x,T.y,-Wt),Ht===0&&z.push(T)}Ht===0&&Lt.push(z)}}$t=rs.triangulateShape(wt,Lt)}const At=$t.length,zt=g+x;for(let wt=0;wt<k;wt++){const Lt=f?J(I[wt],It[wt],zt):I[wt];_?(E.copy(w.normals[0]).multiplyScalar(Lt.x),S.copy(w.binormals[0]).multiplyScalar(Lt.y),y.copy(M[0]).add(E).add(S),Ot(y.x,y.y,y.z)):Ot(Lt.x,Lt.y,0)}for(let wt=1;wt<=h;wt++)for(let Lt=0;Lt<k;Lt++){const Ut=f?J(I[Lt],It[Lt],zt):I[Lt];_?(E.copy(w.normals[wt]).multiplyScalar(Ut.x),S.copy(w.binormals[wt]).multiplyScalar(Ut.y),y.copy(M[wt]).add(E).add(S),Ot(y.x,y.y,y.z)):Ot(Ut.x,Ut.y,u/h*wt)}for(let wt=p-1;wt>=0;wt--){const Lt=wt/p,Ut=d*Math.cos(Lt*Math.PI/2),Ht=g*Math.sin(Lt*Math.PI/2)+x;for(let Wt=0,G=X.length;Wt<G;Wt++){const Y=J(X[Wt],gt[Wt],Ht);Ot(Y.x,Y.y,u+Ut)}for(let Wt=0,G=D.length;Wt<G;Wt++){const Y=D[Wt];Rt=St[Wt];for(let W=0,vt=Y.length;W<vt;W++){const z=J(Y[W],Rt[W],Ht);_?Ot(z.x,z.y+M[h-1].y,M[h-1].x+Ut):Ot(z.x,z.y,u+Ut)}}}ht(),mt();function ht(){const wt=i.length/3;if(f){let Lt=0,Ut=k*Lt;for(let Ht=0;Ht<At;Ht++){const Wt=$t[Ht];Zt(Wt[2]+Ut,Wt[1]+Ut,Wt[0]+Ut)}Lt=h+p*2,Ut=k*Lt;for(let Ht=0;Ht<At;Ht++){const Wt=$t[Ht];Zt(Wt[0]+Ut,Wt[1]+Ut,Wt[2]+Ut)}}else{for(let Lt=0;Lt<At;Lt++){const Ut=$t[Lt];Zt(Ut[2],Ut[1],Ut[0])}for(let Lt=0;Lt<At;Lt++){const Ut=$t[Lt];Zt(Ut[0]+k*h,Ut[1]+k*h,Ut[2]+k*h)}}n.addGroup(wt,i.length/3-wt,0)}function mt(){const wt=i.length/3;let Lt=0;Pt(X,Lt),Lt+=X.length;for(let Ut=0,Ht=D.length;Ut<Ht;Ut++){const Wt=D[Ut];Pt(Wt,Lt),Lt+=Wt.length}n.addGroup(wt,i.length/3-wt,1)}function Pt(wt,Lt){let Ut=wt.length;for(;--Ut>=0;){const Ht=Ut;let Wt=Ut-1;Wt<0&&(Wt=wt.length-1);for(let G=0,Y=h+p*2;G<Y;G++){const W=k*G,vt=k*(G+1),z=Lt+Ht+W,tt=Lt+Wt+W,bt=Lt+Wt+vt,T=Lt+Ht+vt;ut(z,tt,bt,T)}}}function Ot(wt,Lt,Ut){l.push(wt),l.push(Lt),l.push(Ut)}function Zt(wt,Lt,Ut){re(wt),re(Lt),re(Ut);const Ht=i.length/3,Wt=v.generateTopUV(n,i,Ht-3,Ht-2,Ht-1);Yt(Wt[0]),Yt(Wt[1]),Yt(Wt[2])}function ut(wt,Lt,Ut,Ht){re(wt),re(Lt),re(Ht),re(Lt),re(Ut),re(Ht);const Wt=i.length/3,G=v.generateSideWallUV(n,i,Wt-6,Wt-3,Wt-2,Wt-1);Yt(G[0]),Yt(G[1]),Yt(G[3]),Yt(G[1]),Yt(G[2]),Yt(G[3])}function re(wt){i.push(l[wt*3+0]),i.push(l[wt*3+1]),i.push(l[wt*3+2])}function Yt(wt){r.push(wt.x),r.push(wt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Fd(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new _l[i.type]().fromJSON(i)),new os(n,t.options)}}const Nd={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new Bt(r,a),new Bt(o,l),new Bt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],g=t[i*3+2],x=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Bt(a,1-l),new Bt(c,1-u),new Bt(f,1-g),new Bt(x,1-m)]:[new Bt(o,1-l),new Bt(h,1-u),new Bt(d,1-g),new Bt(p,1-m)]}};function Fd(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Xl extends Gl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xl(t.radius,t.detail)}}class Da extends xe{constructor(t=[new Bt(0,-.5),new Bt(.5,0),new Bt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ve(i,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new B,f=new Bt,d=new B,g=new B,x=new B;let p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let v=0;v<=e;v++){const M=n+v*h*i,_=Math.sin(M),w=Math.cos(M);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*_,u.y=t[S].y,u.z=t[S].x*w,a.push(u.x,u.y,u.z),f.x=v/e,f.y=S/(t.length-1),o.push(f.x,f.y);const E=l[3*S+0]*_,y=l[3*S+1],A=l[3*S+0]*w;c.push(E,y,A)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){const _=M+v*t.length,w=_,S=_+t.length,E=_+t.length+1,y=_+1;r.push(w,S,y),r.push(E,y,S)}this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("uv",new ne(o,2)),this.setAttribute("normal",new ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Da(t.points,t.segments,t.phiStart,t.phiLength)}}class He extends xe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){const v=m*f-a;for(let M=0;M<c;M++){const _=M*u-r;g.push(_,-v,0),x.push(0,0,1),p.push(M/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const M=v+c*m,_=v+c*(m+1),w=v+1+c*(m+1),S=v+1+c*m;d.push(M,_,S),d.push(_,w,S)}this.setIndex(d),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.width,t.height,t.widthSegments,t.heightSegments)}}class ds extends xe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new B,f=new B,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){const v=[],M=m/n,_=a+M*o,w=t*Math.cos(_),S=Math.sqrt(t*t-w*w);let E=0;m===0&&a===0?E=.5/e:m===n&&l===Math.PI&&(E=-.5/e);for(let y=0;y<=e;y++){const A=y/e,I=i+A*r;u.x=-S*Math.cos(I),u.y=w,u.z=S*Math.sin(I),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(A+E,1-M),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){const M=h[m][v+1],_=h[m][v],w=h[m+1][v],S=h[m+1][v+1];(m!==0||a>0)&&d.push(M,_,S),(m!==n-1||l<Math.PI)&&d.push(_,w,S)}this.setIndex(d),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ds(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function Ws(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(Uc(i))i.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Uc(i[0])){const r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function wn(s){const t={};for(let e=0;e<s.length;e++){const n=Ws(s[e]);for(const i in n)t[i]=n[i]}return t}function Uc(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function zd(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function fu(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}const Ca={clone:Ws,merge:wn};var Od=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ae extends Xs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Od,this.fragmentShader=Bd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ws(t.uniforms),this.uniformsGroups=zd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Kt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Bt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new B().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Fe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new me().fromArray(i.value);break;case"m4":this.uniforms[n].value=new he().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class kd extends Ae{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Oe extends Xs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xl,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Vd extends Oe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Bt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ve(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Hd extends Xs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Gd extends Xs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const vo={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Nc(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Nc(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Nc(s){try{const t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class Wd{constructor(t,e,n){const i=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const qd=new Wd;class $l{constructor(t){this.manager=t!==void 0?t:qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}$l.DEFAULT_MATERIAL_NAME="__DEFAULT";const Is=new WeakMap;class Xd extends $l{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=vo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Is.get(a);u===void 0&&(u=[],Is.set(a,u)),u.push({onLoad:e,onError:i})}return a}const o=Sr("img");function l(){h(),e&&e(this);const u=Is.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}Is.delete(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),vo.remove(`image:${t}`);const f=Is.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(u)}Is.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),vo.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class du extends $l{constructor(t){super(t)}load(t,e,n,i){const r=new un,a=new Xd(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class Yl extends nn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class pu extends Yl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const _o=new he,Fc=new B,zc=new B;class mu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Fc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fc),zc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zc),e.updateMatrixWorld(),_o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_o,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===br||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_o)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const aa=new B,oa=new di,ei=new B;class gu extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(aa,oa,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(aa,oa,ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(aa,oa,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(aa,oa,ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const zi=new B,Oc=new Bt,Bc=new Bt;class Pn extends gu{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ta*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Va*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ta*2*Math.atan(Math.tan(Va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,Oc,Bc),e.subVectors(Bc,Oc)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Va*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class $d extends mu{constructor(){super(new Pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Ta*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Yd extends Yl{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new $d}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class $s extends gu{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Zd extends mu{constructor(){super(new $s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xu extends Yl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Zd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class ma extends xe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const Ls=-90,Ds=1;class Kd extends nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Pn(Ls,Ds,t,e);i.layers=this.layers,this.add(i);const r=new Pn(Ls,Ds,t,e);r.layers=this.layers,this.add(r);const a=new Pn(Ls,Ds,t,e);a.layers=this.layers,this.add(a);const o=new Pn(Ls,Ds,t,e);o.layers=this.layers,this.add(o);const l=new Pn(Ls,Ds,t,e);l.layers=this.layers,this.add(l);const c=new Pn(Ls,Ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Jd extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Qd{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=jd.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function jd(){this._document.hidden===!1&&this.reset()}const kc=new he;class t0{constructor(t,e,n=0,i=1/0){this.ray=new Vl(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Bl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):be("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return kc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kc),this}intersectObject(t,e=!0,n=[]){return bl(t,this,n,e),n.sort(Vc),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)bl(t[i],this,n,e);return n.sort(Vc),n}}function Vc(s,t){return s.distance-t.distance}function bl(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)bl(r[a],t,e,!0)}}class vu{static{vu.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){const r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}}function Hc(s,t,e,n){const i=e0(n);switch(e){case $h:return s*t;case Rr:return s*t/i.components*i.byteLength;case Ia:return s*t/i.components*i.byteLength;case cs:return s*t*2/i.components*i.byteLength;case Ul:return s*t*2/i.components*i.byteLength;case Yh:return s*t*3/i.components*i.byteLength;case En:return s*t*4/i.components*i.byteLength;case Nl:return s*t*4/i.components*i.byteLength;case ua:case fa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case da:case pa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ho:case Wo:return Math.max(s,16)*Math.max(t,8)/4;case Vo:case Go:return Math.max(s,8)*Math.max(t,8)/2;case qo:case Xo:case Yo:case Zo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $o:case Ma:case Ko:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case jo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case tl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case el:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case nl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case il:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case sl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case rl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case al:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ol:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ll:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case cl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case hl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ul:case fl:case dl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case pl:case ml:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ya:case gl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function e0(s){switch(s){case Tn:case Gh:return{byteLength:1,components:1};case Mr:case Wh:case gn:return{byteLength:2,components:1};case Ll:case Dl:return{byteLength:2,components:4};case kn:case Il:case Nn:return{byteLength:4,components:1};case qh:case Xh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pl}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pl);function _u(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function n0(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var i0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s0=`#ifdef USE_ALPHAHASH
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
#endif`,r0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c0=`#ifdef USE_AOMAP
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
#endif`,h0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u0=`#ifdef USE_BATCHING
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
#endif`,f0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g0=`#ifdef USE_IRIDESCENCE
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
#endif`,x0=`#ifdef USE_BUMPMAP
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
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,E0=`#define PI 3.141592653589793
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
} // validated`,A0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,C0=`vec3 transformedNormal = objectNormal;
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
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D0="gl_FragColor = linearToOutputTexel( gl_FragColor );",U0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,V0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W0=`#ifdef USE_GRADIENTMAP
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
}`,q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Z0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,K0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Q0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,ep=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,np=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ip=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,sp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rp=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dp=`#if defined( USE_POINTS_UV )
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
#endif`,pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`#ifdef USE_MORPHTARGETS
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
#endif`,Mp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ep=`#ifdef USE_NORMALMAP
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
#endif`,Ap=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ip=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Up=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Op=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Hp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,Gp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wp=`#ifdef USE_SKINNING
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
#endif`,qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,$p=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jp=`#ifdef USE_TRANSMISSION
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
#endif`,Qp=`#ifdef USE_TRANSMISSION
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sm=`uniform sampler2D t2D;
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,am=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`#include <common>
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
}`,hm=`#if DEPTH_PACKING == 3200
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
}`,um=`#define DISTANCE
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
}`,fm=`#define DISTANCE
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`uniform float scale;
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
}`,gm=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,vm=`uniform vec3 diffuse;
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
}`,_m=`#define LAMBERT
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
}`,Mm=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,ym=`#define MATCAP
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
}`,bm=`#define MATCAP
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
}`,Sm=`#define NORMAL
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
}`,wm=`#define NORMAL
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
}`,Tm=`#define PHONG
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
}`,Em=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,Am=`#define STANDARD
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
}`,Cm=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,Rm=`#define TOON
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
}`,Pm=`#define TOON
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
}`,Im=`uniform float size;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#include <common>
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
}`,Um=`uniform vec3 color;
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
}`,Nm=`uniform float rotation;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:i0,alphahash_pars_fragment:s0,alphamap_fragment:r0,alphamap_pars_fragment:a0,alphatest_fragment:o0,alphatest_pars_fragment:l0,aomap_fragment:c0,aomap_pars_fragment:h0,batching_pars_vertex:u0,batching_vertex:f0,begin_vertex:d0,beginnormal_vertex:p0,bsdfs:m0,iridescence_fragment:g0,bumpmap_pars_fragment:x0,clipping_planes_fragment:v0,clipping_planes_pars_fragment:_0,clipping_planes_pars_vertex:M0,clipping_planes_vertex:y0,color_fragment:b0,color_pars_fragment:S0,color_pars_vertex:w0,color_vertex:T0,common:E0,cube_uv_reflection_fragment:A0,defaultnormal_vertex:C0,displacementmap_pars_vertex:R0,displacementmap_vertex:P0,emissivemap_fragment:I0,emissivemap_pars_fragment:L0,colorspace_fragment:D0,colorspace_pars_fragment:U0,envmap_fragment:N0,envmap_common_pars_fragment:F0,envmap_pars_fragment:z0,envmap_pars_vertex:O0,envmap_physical_pars_fragment:Z0,envmap_vertex:B0,fog_vertex:k0,fog_pars_vertex:V0,fog_fragment:H0,fog_pars_fragment:G0,gradientmap_pars_fragment:W0,lightmap_pars_fragment:q0,lights_lambert_fragment:X0,lights_lambert_pars_fragment:$0,lights_pars_begin:Y0,lights_toon_fragment:K0,lights_toon_pars_fragment:J0,lights_phong_fragment:Q0,lights_phong_pars_fragment:j0,lights_physical_fragment:tp,lights_physical_pars_fragment:ep,lights_fragment_begin:np,lights_fragment_maps:ip,lights_fragment_end:sp,lightprobes_pars_fragment:rp,logdepthbuf_fragment:ap,logdepthbuf_pars_fragment:op,logdepthbuf_pars_vertex:lp,logdepthbuf_vertex:cp,map_fragment:hp,map_pars_fragment:up,map_particle_fragment:fp,map_particle_pars_fragment:dp,metalnessmap_fragment:pp,metalnessmap_pars_fragment:mp,morphinstance_vertex:gp,morphcolor_vertex:xp,morphnormal_vertex:vp,morphtarget_pars_vertex:_p,morphtarget_vertex:Mp,normal_fragment_begin:yp,normal_fragment_maps:bp,normal_pars_fragment:Sp,normal_pars_vertex:wp,normal_vertex:Tp,normalmap_pars_fragment:Ep,clearcoat_normal_fragment_begin:Ap,clearcoat_normal_fragment_maps:Cp,clearcoat_pars_fragment:Rp,iridescence_pars_fragment:Pp,opaque_fragment:Ip,packing:Lp,premultiplied_alpha_fragment:Dp,project_vertex:Up,dithering_fragment:Np,dithering_pars_fragment:Fp,roughnessmap_fragment:zp,roughnessmap_pars_fragment:Op,shadowmap_pars_fragment:Bp,shadowmap_pars_vertex:kp,shadowmap_vertex:Vp,shadowmask_pars_fragment:Hp,skinbase_vertex:Gp,skinning_pars_vertex:Wp,skinning_vertex:qp,skinnormal_vertex:Xp,specularmap_fragment:$p,specularmap_pars_fragment:Yp,tonemapping_fragment:Zp,tonemapping_pars_fragment:Kp,transmission_fragment:Jp,transmission_pars_fragment:Qp,uv_pars_fragment:jp,uv_pars_vertex:tm,uv_vertex:em,worldpos_vertex:nm,background_vert:im,background_frag:sm,backgroundCube_vert:rm,backgroundCube_frag:am,cube_vert:om,cube_frag:lm,depth_vert:cm,depth_frag:hm,distance_vert:um,distance_frag:fm,equirect_vert:dm,equirect_frag:pm,linedashed_vert:mm,linedashed_frag:gm,meshbasic_vert:xm,meshbasic_frag:vm,meshlambert_vert:_m,meshlambert_frag:Mm,meshmatcap_vert:ym,meshmatcap_frag:bm,meshnormal_vert:Sm,meshnormal_frag:wm,meshphong_vert:Tm,meshphong_frag:Em,meshphysical_vert:Am,meshphysical_frag:Cm,meshtoon_vert:Rm,meshtoon_frag:Pm,points_vert:Im,points_frag:Lm,shadow_vert:Dm,shadow_frag:Um,sprite_vert:Nm,sprite_frag:Fm},te={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new B},probesMax:{value:new B},probesResolution:{value:new B}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},ri={basic:{uniforms:wn([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:wn([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:wn([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:wn([te.common,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.roughnessmap,te.metalnessmap,te.fog,te.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:wn([te.common,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.gradientmap,te.fog,te.lights,{emissive:{value:new Kt(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:wn([te.common,te.bumpmap,te.normalmap,te.displacementmap,te.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:wn([te.points,te.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:wn([te.common,te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:wn([te.common,te.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:wn([te.common,te.bumpmap,te.normalmap,te.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:wn([te.sprite,te.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distance:{uniforms:wn([te.common,te.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distance_vert,fragmentShader:ge.distance_frag},shadow:{uniforms:wn([te.lights,te.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};ri.physical={uniforms:wn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const la={r:0,b:0,g:0},zm=new he,Mu=new me;Mu.set(-1,0,0,0,1,0,0,0,1);function Om(s,t,e,n,i,r){const a=new Kt(0);let o=i===!0?0:1,l,c,h=null,u=0,f=null;function d(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){const _=v.backgroundBlurriness>0;M=t.get(M,_)}return M}function g(v){let M=!1;const _=d(v);_===null?p(a,o):_&&_.isColor&&(p(_,1),M=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(v,M){const _=d(M);_&&(_.isCubeTexture||_.mapping===Pa)?(c===void 0&&(c=new oe(new xn(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:Ws(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zm.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mu),c.material.toneMapped=Me.getTransfer(_.colorSpace)!==Ce,(h!==_||u!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new oe(new He(2,2),new Ae({name:"BackgroundMaterial",uniforms:Ws(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Me.getTransfer(_.colorSpace)!==Ce,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,M){v.getRGB(la,fu(s)),e.buffers.color.setClear(la.r,la.g,la.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:g,addToRenderList:x,dispose:m}}function Bm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(D,F,q,nt,X){let J=!1;const k=u(D,nt,q,F);r!==k&&(r=k,c(r.object)),J=d(D,nt,q,X),J&&g(D,nt,q,X),X!==null&&t.update(X,s.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,_(D,F,q,nt),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function u(D,F,q,nt){const X=nt.wireframe===!0;let J=n[F.id];J===void 0&&(J={},n[F.id]=J);const k=D.isInstancedMesh===!0?D.id:0;let dt=J[k];dt===void 0&&(dt={},J[k]=dt);let gt=dt[q.id];gt===void 0&&(gt={},dt[q.id]=gt);let St=gt[X];return St===void 0&&(St=f(l()),gt[X]=St),St}function f(D){const F=[],q=[],nt=[];for(let X=0;X<e;X++)F[X]=0,q[X]=0,nt[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:q,attributeDivisors:nt,object:D,attributes:{},index:null}}function d(D,F,q,nt){const X=r.attributes,J=F.attributes;let k=0;const dt=q.getAttributes();for(const gt in dt)if(dt[gt].location>=0){const Rt=X[gt];let It=J[gt];if(It===void 0&&(gt==="instanceMatrix"&&D.instanceMatrix&&(It=D.instanceMatrix),gt==="instanceColor"&&D.instanceColor&&(It=D.instanceColor)),Rt===void 0||Rt.attribute!==It||It&&Rt.data!==It.data)return!0;k++}return r.attributesNum!==k||r.index!==nt}function g(D,F,q,nt){const X={},J=F.attributes;let k=0;const dt=q.getAttributes();for(const gt in dt)if(dt[gt].location>=0){let Rt=J[gt];Rt===void 0&&(gt==="instanceMatrix"&&D.instanceMatrix&&(Rt=D.instanceMatrix),gt==="instanceColor"&&D.instanceColor&&(Rt=D.instanceColor));const It={};It.attribute=Rt,Rt&&Rt.data&&(It.data=Rt.data),X[gt]=It,k++}r.attributes=X,r.attributesNum=k,r.index=nt}function x(){const D=r.newAttributes;for(let F=0,q=D.length;F<q;F++)D[F]=0}function p(D){m(D,0)}function m(D,F){const q=r.newAttributes,nt=r.enabledAttributes,X=r.attributeDivisors;q[D]=1,nt[D]===0&&(s.enableVertexAttribArray(D),nt[D]=1),X[D]!==F&&(s.vertexAttribDivisor(D,F),X[D]=F)}function v(){const D=r.newAttributes,F=r.enabledAttributes;for(let q=0,nt=F.length;q<nt;q++)F[q]!==D[q]&&(s.disableVertexAttribArray(q),F[q]=0)}function M(D,F,q,nt,X,J,k){k===!0?s.vertexAttribIPointer(D,F,q,X,J):s.vertexAttribPointer(D,F,q,nt,X,J)}function _(D,F,q,nt){x();const X=nt.attributes,J=q.getAttributes(),k=F.defaultAttributeValues;for(const dt in J){const gt=J[dt];if(gt.location>=0){let St=X[dt];if(St===void 0&&(dt==="instanceMatrix"&&D.instanceMatrix&&(St=D.instanceMatrix),dt==="instanceColor"&&D.instanceColor&&(St=D.instanceColor)),St!==void 0){const Rt=St.normalized,It=St.itemSize,$t=t.get(St);if($t===void 0)continue;const At=$t.buffer,zt=$t.type,ht=$t.bytesPerElement,mt=zt===s.INT||zt===s.UNSIGNED_INT||St.gpuType===Il;if(St.isInterleavedBufferAttribute){const Pt=St.data,Ot=Pt.stride,Zt=St.offset;if(Pt.isInstancedInterleavedBuffer){for(let ut=0;ut<gt.locationSize;ut++)m(gt.location+ut,Pt.meshPerAttribute);D.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=Pt.meshPerAttribute*Pt.count)}else for(let ut=0;ut<gt.locationSize;ut++)p(gt.location+ut);s.bindBuffer(s.ARRAY_BUFFER,At);for(let ut=0;ut<gt.locationSize;ut++)M(gt.location+ut,It/gt.locationSize,zt,Rt,Ot*ht,(Zt+It/gt.locationSize*ut)*ht,mt)}else{if(St.isInstancedBufferAttribute){for(let Pt=0;Pt<gt.locationSize;Pt++)m(gt.location+Pt,St.meshPerAttribute);D.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Pt=0;Pt<gt.locationSize;Pt++)p(gt.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,At);for(let Pt=0;Pt<gt.locationSize;Pt++)M(gt.location+Pt,It/gt.locationSize,zt,Rt,It*ht,It/gt.locationSize*Pt*ht,mt)}}else if(k!==void 0){const Rt=k[dt];if(Rt!==void 0)switch(Rt.length){case 2:s.vertexAttrib2fv(gt.location,Rt);break;case 3:s.vertexAttrib3fv(gt.location,Rt);break;case 4:s.vertexAttrib4fv(gt.location,Rt);break;default:s.vertexAttrib1fv(gt.location,Rt)}}}}v()}function w(){A();for(const D in n){const F=n[D];for(const q in F){const nt=F[q];for(const X in nt){const J=nt[X];for(const k in J)h(J[k].object),delete J[k];delete nt[X]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;const F=n[D.id];for(const q in F){const nt=F[q];for(const X in nt){const J=nt[X];for(const k in J)h(J[k].object),delete J[k];delete nt[X]}}delete n[D.id]}function E(D){for(const F in n){const q=n[F];for(const nt in q){const X=q[nt];if(X[D.id]===void 0)continue;const J=X[D.id];for(const k in J)h(J[k].object),delete J[k];delete X[D.id]}}}function y(D){for(const F in n){const q=n[F],nt=D.isInstancedMesh===!0?D.id:0,X=q[nt];if(X!==void 0){for(const J in X){const k=X[J];for(const dt in k)h(k[dt].object),delete k[dt];delete X[J]}delete q[nt],Object.keys(q).length===0&&delete n[F]}}}function A(){I(),a=!0,r!==i&&(r=i,c(r.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function km(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Vm(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(E){return!(E!==En&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const y=E===gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Tn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Nn&&!y)}function l(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(ce("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&f===!1&&ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,maxSamples:w,samples:S}}function Hm(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Vi,o=new me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||r&&!p)r?h(null):c();else{const v=r?0:n,M=v*4;let _=m.clippingState||null;l.value=_,_=h(g,f,M,d);for(let w=0;w!==M;++w)_[w]=e[w];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const x=u!==null?u.length:0;let p=null;if(x!==0){if(p=l.value,g!==!0||p===null){const m=d+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,_=d;M!==x;++M,_+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}const Xi=4,Gc=[.125,.215,.35,.446,.526,.582],is=20,Gm=256,or=new $s,Wc=new Kt;let Mo=null,yo=0,bo=0,So=!1;const Wm=new B;class Cr{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=Wm}=r;Mo=this._renderer.getRenderTarget(),yo=this._renderer.getActiveCubeFace(),bo=this._renderer.getActiveMipmapLevel(),So=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$c(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Mo,yo,bo),this._renderer.xr.enabled=So,t.scissorTest=!1,Us(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ls||t.mapping===Vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Mo=this._renderer.getRenderTarget(),yo=this._renderer.getActiveCubeFace(),bo=this._renderer.getActiveMipmapLevel(),So=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ze,minFilter:Ze,generateMipmaps:!1,type:gn,format:En,colorSpace:ba,depthBuffer:!1},i=qc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qc(t,e,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=qm(r)),this._blurMaterial=$m(r,t,e),this._ggxMaterial=Xm(r,t,e)}return i}_compileMaterial(t){const e=new oe(new xe,t);this._renderer.compile(e,or)}_sceneToCubeUV(t,e,n,i,r){const l=new Pn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Wc),u.toneMapping=Zn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new oe(new xn,new Le({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,p=x.material;let m=!1;const v=t.background;v?v.isColor&&(p.color.copy(v),t.background=null,m=!0):(p.color.copy(Wc),m=!0);for(let M=0;M<6;M++){const _=M%3;_===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):_===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));const w=this._cubeSize;Us(i,_*w,M>2?w:0,w,w),u.setRenderTarget(i),m&&u.render(x,l),u.render(t,l)}u.toneMapping=d,u.autoClear=f,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ls||t.mapping===Vs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=$c()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xc());const r=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Us(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,or)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){const i=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),f=0+c*1.25,d=u*f,{_lodMax:g}=this,x=this._sizeLods[n],p=3*x*(n>g-Xi?n-g+Xi:0),m=4*(this._cubeSize-x);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=g-e,Us(r,p,m,3*x,2*x),i.setRenderTarget(r),i.render(o,or),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,Us(t,p,m,3*x,2*x),i.setRenderTarget(t),i.render(o,or)}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&be("blur direction must be either latitudinal or longitudinal!");const h=3,u=this._lodMeshes[i];u.material=c;const f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*is-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):is;p>is&&ce(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${is}`);const m=[];let v=0;for(let E=0;E<is;++E){const y=E/x,A=Math.exp(-y*y/2);m.push(A),E===0?v+=A:E<p&&(v+=2*A)}for(let E=0;E<m.length;E++)m[E]=m[E]/v;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;const _=this._sizeLods[i],w=3*_*(i>M-Xi?i-M+Xi:0),S=4*(this._cubeSize-_);Us(e,w,S,3*_,2*_),l.setRenderTarget(e),l.render(u,or)}}function qm(s){const t=[],e=[],n=[];let i=s;const r=s-Xi+1+Gc.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let l=1/o;a>s-Xi?l=Gc[a-s+Xi-1]:a===0&&(l=0),e.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,p=2,m=1,v=new Float32Array(x*g*d),M=new Float32Array(p*g*d),_=new Float32Array(m*g*d);for(let S=0;S<d;S++){const E=S%3*2/3-1,y=S>2?0:-1,A=[E,y,0,E+2/3,y,0,E+2/3,y+1,0,E,y,0,E+2/3,y+1,0,E,y+1,0];v.set(A,x*g*S),M.set(f,p*g*S);const I=[S,S,S,S,S,S];_.set(I,m*g*S)}const w=new xe;w.setAttribute("position",new Se(v,x)),w.setAttribute("uv",new Se(M,p)),w.setAttribute("faceIndex",new Se(_,m)),n.push(new oe(w,null)),i>Xi&&i--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function qc(s,t,e){const n=new an(s,t,e);return n.texture.mapping=Pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Us(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Xm(s,t,e){return new Ae({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Gm,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ua(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function $m(s,t,e){const n=new Float32Array(is),i=new B(0,1,0);return new Ae({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ua(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Xc(){return new Ae({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ua(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function $c(){return new Ae({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ua(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Ua(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class yu extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new nu(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new xn(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:ci});r.uniforms.tEquirect.value=e;const a=new oe(i,r),o=e.minFilter;return e.minFilter===Un&&(e.minFilter=Ze),new Kd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}function Ym(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===Oa||d===Ba)if(t.has(f)){const g=t.get(f).texture;return o(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const x=new yu(g.height);return x.fromEquirectangularTexture(s,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture){const d=f.mapping,g=d===Oa||d===Ba,x=d===ls||d===Vs;if(g||x){let p=e.get(f);const m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Cr(s)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{const v=f.image;return g&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Cr(s)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===Oa?f.mapping=ls:d===Ba&&(f.mapping=Vs),f}function l(f){let d=0;const g=6;for(let x=0;x<g;x++)f[x]!==void 0&&d++;return d===g}function c(f){const d=f.target;d.removeEventListener("dispose",c);const g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Zm(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&zs("WebGLRenderer: "+n+" extension not supported."),i}}}function Km(s,t,e,n){const i={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete i[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],s.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let x=0;if(g===void 0)return;if(d!==null){const v=d.array;x=d.version;for(let M=0,_=v.length;M<_;M+=3){const w=v[M+0],S=v[M+1],E=v[M+2];f.push(w,S,S,E,E,w)}}else{const v=g.array;x=g.version;for(let M=0,_=v.length/3-1;M<_;M+=3){const w=M+0,S=M+1,E=M+2;f.push(w,S,S,E,E,w)}}const p=new(g.count>=65535?jh:Qh)(f,1);p.version=x;const m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Jm(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Qm(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:be("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function jm(s,t,e){const n=new WeakMap,i=new Fe;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let I=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",I)};var d=I;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),p===!0&&(_=3);let w=o.attributes.position.count*_,S=1;w>t.maxTextureSize&&(S=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const E=new Float32Array(w*S*4*u),y=new Kh(E,w,S,u);y.type=Nn,y.needsUpdate=!0;const A=_*4;for(let D=0;D<u;D++){const F=m[D],q=v[D],nt=M[D],X=w*S*4*D;for(let J=0;J<F.count;J++){const k=J*A;g===!0&&(i.fromBufferAttribute(F,J),E[X+k+0]=i.x,E[X+k+1]=i.y,E[X+k+2]=i.z,E[X+k+3]=0),x===!0&&(i.fromBufferAttribute(q,J),E[X+k+4]=i.x,E[X+k+5]=i.y,E[X+k+6]=i.z,E[X+k+7]=0),p===!0&&(i.fromBufferAttribute(nt,J),E[X+k+8]=i.x,E[X+k+9]=i.y,E[X+k+10]=i.z,E[X+k+11]=nt.itemSize===4?i.w:1)}}f={count:u,texture:y,size:new Bt(w,S)},n.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function t1(s,t,e,n,i){let r=new WeakMap;function a(c){const h=i.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const e1={[Nh]:"LINEAR_TONE_MAPPING",[Fh]:"REINHARD_TONE_MAPPING",[zh]:"CINEON_TONE_MAPPING",[Oh]:"ACES_FILMIC_TONE_MAPPING",[kh]:"AGX_TONE_MAPPING",[Vh]:"NEUTRAL_TONE_MAPPING",[Bh]:"CUSTOM_TONE_MAPPING"};function n1(s,t,e,n,i,r){const a=new an(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,depthTexture:i?new hs(t,e):void 0}),o=new an(t,e,{type:gn,depthBuffer:!1,stencilBuffer:!1}),l=new xe;l.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new ne([0,2,0,0,2,0],2));const c=new kd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new oe(l,c),u=new $s(-1,1,1,-1,0,1);let f=null,d=null,g=!1,x,p=null,m=[],v=!1;this.setSize=function(M,_){a.setSize(M,_),o.setSize(M,_);for(let w=0;w<m.length;w++){const S=m[w];S.setSize&&S.setSize(M,_)}},this.setEffects=function(M){m=M,v=m.length>0&&m[0].isRenderPass===!0;const _=a.width,w=a.height;for(let S=0;S<m.length;S++){const E=m[S];E.setSize&&E.setSize(_,w)}},this.begin=function(M,_){if(g||M.toneMapping===Zn&&m.length===0)return!1;if(p=_,_!==null){const w=_.width,S=_.height;(a.width!==w||a.height!==S)&&this.setSize(w,S)}return v===!1&&M.setRenderTarget(a),x=M.toneMapping,M.toneMapping=Zn,!0},this.hasRenderPass=function(){return v},this.end=function(M,_){M.toneMapping=x,g=!0;let w=a,S=o;for(let E=0;E<m.length;E++){const y=m[E];if(y.enabled!==!1&&(y.render(M,S,w,_),y.needsSwap!==!1)){const A=w;w=S,S=A}}if(f!==M.outputColorSpace||d!==M.toneMapping){f=M.outputColorSpace,d=M.toneMapping,c.defines={},Me.getTransfer(f)===Ce&&(c.defines.SRGB_TRANSFER="");const E=e1[d];E&&(c.defines[E]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=w.texture,M.setRenderTarget(p),M.render(h,u),p=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),l.dispose(),c.dispose()}}const bu=new un,Sl=new hs(1,1),Su=new Kh,wu=new Tf,Tu=new nu,Yc=[],Zc=[],Kc=new Float32Array(16),Jc=new Float32Array(9),Qc=new Float32Array(4);function Ys(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Yc[i];if(r===void 0&&(r=new Float32Array(i),Yc[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function on(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ln(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Na(s,t){let e=Zc[t];e===void 0&&(e=new Int32Array(t),Zc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function i1(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function s1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;s.uniform2fv(this.addr,t),ln(e,t)}}function r1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;s.uniform3fv(this.addr,t),ln(e,t)}}function a1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;s.uniform4fv(this.addr,t),ln(e,t)}}function o1(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;Qc.set(n),s.uniformMatrix2fv(this.addr,!1,Qc),ln(e,n)}}function l1(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;Jc.set(n),s.uniformMatrix3fv(this.addr,!1,Jc),ln(e,n)}}function c1(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;Kc.set(n),s.uniformMatrix4fv(this.addr,!1,Kc),ln(e,n)}}function h1(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function u1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;s.uniform2iv(this.addr,t),ln(e,t)}}function f1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;s.uniform3iv(this.addr,t),ln(e,t)}}function d1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;s.uniform4iv(this.addr,t),ln(e,t)}}function p1(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function m1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;s.uniform2uiv(this.addr,t),ln(e,t)}}function g1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;s.uniform3uiv(this.addr,t),ln(e,t)}}function x1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;s.uniform4uiv(this.addr,t),ln(e,t)}}function v1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Sl.compareFunction=e.isReversedDepthBuffer()?zl:Fl,r=Sl):r=bu,e.setTexture2D(t||r,i)}function _1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||wu,i)}function M1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Tu,i)}function y1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Su,i)}function b1(s){switch(s){case 5126:return i1;case 35664:return s1;case 35665:return r1;case 35666:return a1;case 35674:return o1;case 35675:return l1;case 35676:return c1;case 5124:case 35670:return h1;case 35667:case 35671:return u1;case 35668:case 35672:return f1;case 35669:case 35673:return d1;case 5125:return p1;case 36294:return m1;case 36295:return g1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return v1;case 35679:case 36299:case 36307:return _1;case 35680:case 36300:case 36308:case 36293:return M1;case 36289:case 36303:case 36311:case 36292:return y1}}function S1(s,t){s.uniform1fv(this.addr,t)}function w1(s,t){const e=Ys(t,this.size,2);s.uniform2fv(this.addr,e)}function T1(s,t){const e=Ys(t,this.size,3);s.uniform3fv(this.addr,e)}function E1(s,t){const e=Ys(t,this.size,4);s.uniform4fv(this.addr,e)}function A1(s,t){const e=Ys(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function C1(s,t){const e=Ys(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function R1(s,t){const e=Ys(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function P1(s,t){s.uniform1iv(this.addr,t)}function I1(s,t){s.uniform2iv(this.addr,t)}function L1(s,t){s.uniform3iv(this.addr,t)}function D1(s,t){s.uniform4iv(this.addr,t)}function U1(s,t){s.uniform1uiv(this.addr,t)}function N1(s,t){s.uniform2uiv(this.addr,t)}function F1(s,t){s.uniform3uiv(this.addr,t)}function z1(s,t){s.uniform4uiv(this.addr,t)}function O1(s,t,e){const n=this.cache,i=t.length,r=Na(e,i);on(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Sl:a=bu;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function B1(s,t,e){const n=this.cache,i=t.length,r=Na(e,i);on(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||wu,r[a])}function k1(s,t,e){const n=this.cache,i=t.length,r=Na(e,i);on(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Tu,r[a])}function V1(s,t,e){const n=this.cache,i=t.length,r=Na(e,i);on(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Su,r[a])}function H1(s){switch(s){case 5126:return S1;case 35664:return w1;case 35665:return T1;case 35666:return E1;case 35674:return A1;case 35675:return C1;case 35676:return R1;case 5124:case 35670:return P1;case 35667:case 35671:return I1;case 35668:case 35672:return L1;case 35669:case 35673:return D1;case 5125:return U1;case 36294:return N1;case 36295:return F1;case 36296:return z1;case 35678:case 36198:case 36298:case 36306:case 35682:return O1;case 35679:case 36299:case 36307:return B1;case 35680:case 36300:case 36308:case 36293:return k1;case 36289:case 36303:case 36311:case 36292:return V1}}class G1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=b1(e.type)}}class W1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H1(e.type)}}class q1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const wo=/(\w+)(\])?(\[|\.)?/g;function jc(s,t){s.seq.push(t),s.map[t.id]=t}function X1(s,t,e){const n=s.name,i=n.length;for(wo.lastIndex=0;;){const r=wo.exec(n),a=wo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){jc(e,c===void 0?new G1(o,s,t):new W1(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new q1(o),jc(e,u)),e=u}}}class ga{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);X1(o,l,this)}const i=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function th(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const $1=37297;let Y1=0;function Z1(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const eh=new me;function K1(s){Me._getMatrix(eh,Me.workingColorSpace,s);const t=`mat3( ${eh.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(s)){case Sa:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return ce("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function nh(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Z1(s.getShaderSource(t),o)}else return r}function J1(s,t){const e=K1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const Q1={[Nh]:"Linear",[Fh]:"Reinhard",[zh]:"Cineon",[Oh]:"ACESFilmic",[kh]:"AgX",[Vh]:"Neutral",[Bh]:"Custom"};function j1(s,t){const e=Q1[t];return e===void 0?(ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ca=new B;function tg(){Me.getLuminanceCoefficients(ca);const s=ca.x.toFixed(4),t=ca.y.toFixed(4),e=ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dr).join(`
`)}function ng(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ig(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function dr(s){return s!==""}function ih(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const sg=/^[ \t]*#include +<([\w\d./]+)>/gm;function wl(s){return s.replace(sg,ag)}const rg=new Map;function ag(s,t){let e=ge[t];if(e===void 0){const n=rg.get(t);if(n!==void 0)e=ge[n],ce('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return wl(e)}const og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rh(s){return s.replace(og,lg)}function lg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ah(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const cg={[pr]:"SHADOWMAP_TYPE_PCF",[ur]:"SHADOWMAP_TYPE_VSM"};function hg(s){return cg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ug={[ls]:"ENVMAP_TYPE_CUBE",[Vs]:"ENVMAP_TYPE_CUBE",[Pa]:"ENVMAP_TYPE_CUBE_UV"};function fg(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":ug[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const dg={[Vs]:"ENVMAP_MODE_REFRACTION"};function pg(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":dg[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const mg={[Uh]:"ENVMAP_BLENDING_MULTIPLY",[nf]:"ENVMAP_BLENDING_MIX",[sf]:"ENVMAP_BLENDING_ADD"};function gg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":mg[s.combine]||"ENVMAP_BLENDING_NONE"}function xg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function vg(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=hg(e),c=fg(e),h=pg(e),u=gg(e),f=xg(e),d=eg(e),g=ng(r),x=i.createProgram();let p,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(dr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(dr).join(`
`),m.length>0&&(m+=`
`)):(p=[ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dr).join(`
`),m=[ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?ge.tonemapping_pars_fragment:"",e.toneMapping!==Zn?j1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,J1("linearToOutputTexel",e.outputColorSpace),tg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(dr).join(`
`)),a=wl(a),a=ih(a,e),a=sh(a,e),o=wl(o),o=ih(o,e),o=sh(o,e),a=rh(a),o=rh(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=v+p+a,_=v+m+o,w=th(i,i.VERTEX_SHADER,M),S=th(i,i.FRAGMENT_SHADER,_);i.attachShader(x,w),i.attachShader(x,S),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function E(D){if(s.debug.checkShaderErrors){const F=i.getProgramInfoLog(x)||"",q=i.getShaderInfoLog(w)||"",nt=i.getShaderInfoLog(S)||"",X=F.trim(),J=q.trim(),k=nt.trim();let dt=!0,gt=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(dt=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,w,S);else{const St=nh(i,w,"vertex"),Rt=nh(i,S,"fragment");be("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+X+`
`+St+`
`+Rt)}else X!==""?ce("WebGLProgram: Program Info Log:",X):(J===""||k==="")&&(gt=!1);gt&&(D.diagnostics={runnable:dt,programLog:X,vertexShader:{log:J,prefix:p},fragmentShader:{log:k,prefix:m}})}i.deleteShader(w),i.deleteShader(S),y=new ga(i,x),A=ig(i,x)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(x,$1)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Y1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=S,this}let _g=0;class Mg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new yg(t),e.set(t,n)),n}}class yg{constructor(t){this.id=_g++,this.code=t,this.usedTimes=0}}function bg(s){return s===cs||s===Ma||s===ya}function Sg(s,t,e,n,i,r){const a=new Bl,o=new Mg,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer;let f=n.precision;const d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function x(y,A,I,D,F,q){const nt=D.fog,X=F.geometry,J=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?D.environment:null,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,dt=t.get(y.envMap||J,k),gt=dt&&dt.mapping===Pa?dt.image.height:null,St=d[y.type];y.precision!==null&&(f=n.getMaxPrecision(y.precision),f!==y.precision&&ce("WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const Rt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,It=Rt!==void 0?Rt.length:0;let $t=0;X.morphAttributes.position!==void 0&&($t=1),X.morphAttributes.normal!==void 0&&($t=2),X.morphAttributes.color!==void 0&&($t=3);let At,zt,ht,mt;if(St){const Mt=ri[St];At=Mt.vertexShader,zt=Mt.fragmentShader}else{At=y.vertexShader,zt=y.fragmentShader;const Mt=o.getVertexShaderStage(y),Jt=o.getFragmentShaderStage(y);o.update(y,Mt,Jt),ht=Mt.id,mt=Jt.id}const Pt=s.getRenderTarget(),Ot=s.state.buffers.depth.getReversed(),Zt=F.isInstancedMesh===!0,ut=F.isBatchedMesh===!0,re=!!y.map,Yt=!!y.matcap,wt=!!dt,Lt=!!y.aoMap,Ut=!!y.lightMap,Ht=!!y.bumpMap&&y.wireframe===!1,Wt=!!y.normalMap,G=!!y.displacementMap,Y=!!y.emissiveMap,W=!!y.metalnessMap,vt=!!y.roughnessMap,z=y.anisotropy>0,tt=y.clearcoat>0,bt=y.dispersion>0,T=y.iridescence>0,b=y.sheen>0,C=y.transmission>0,N=z&&!!y.anisotropyMap,O=tt&&!!y.clearcoatMap,it=tt&&!!y.clearcoatNormalMap,lt=tt&&!!y.clearcoatRoughnessMap,V=T&&!!y.iridescenceMap,K=T&&!!y.iridescenceThicknessMap,xt=b&&!!y.sheenColorMap,Ft=b&&!!y.sheenRoughnessMap,H=!!y.specularMap,$=!!y.specularColorMap,Q=!!y.specularIntensityMap,at=C&&!!y.transmissionMap,ct=C&&!!y.thicknessMap,P=!!y.gradientMap,Z=!!y.alphaMap,j=y.alphaTest>0,Et=!!y.alphaHash,Ct=!!y.extensions;let st=Zn;y.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(st=s.toneMapping);const kt={shaderID:St,shaderType:y.type,shaderName:y.name,vertexShader:At,fragmentShader:zt,defines:y.defines,customVertexShaderID:ht,customFragmentShaderID:mt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:ut,batchingColor:ut&&F._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&F.instanceColor!==null,instancingMorph:Zt&&F.morphTexture!==null,outputColorSpace:Pt===null?s.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:re,matcap:Yt,envMap:wt,envMapMode:wt&&dt.mapping,envMapCubeUVHeight:gt,aoMap:Lt,lightMap:Ut,bumpMap:Ht,normalMap:Wt,displacementMap:G,emissiveMap:Y,normalMapObjectSpace:Wt&&y.normalMapType===of,normalMapTangentSpace:Wt&&y.normalMapType===xl,packedNormalMap:Wt&&y.normalMapType===xl&&bg(y.normalMap.format),metalnessMap:W,roughnessMap:vt,anisotropy:z,anisotropyMap:N,clearcoat:tt,clearcoatMap:O,clearcoatNormalMap:it,clearcoatRoughnessMap:lt,dispersion:bt,iridescence:T,iridescenceMap:V,iridescenceThicknessMap:K,sheen:b,sheenColorMap:xt,sheenRoughnessMap:Ft,specularMap:H,specularColorMap:$,specularIntensityMap:Q,transmission:C,transmissionMap:at,thicknessMap:ct,gradientMap:P,opaque:y.transparent===!1&&y.blending===as&&y.alphaToCoverage===!1,alphaMap:Z,alphaTest:j,alphaHash:Et,combine:y.combine,mapUv:re&&g(y.map.channel),aoMapUv:Lt&&g(y.aoMap.channel),lightMapUv:Ut&&g(y.lightMap.channel),bumpMapUv:Ht&&g(y.bumpMap.channel),normalMapUv:Wt&&g(y.normalMap.channel),displacementMapUv:G&&g(y.displacementMap.channel),emissiveMapUv:Y&&g(y.emissiveMap.channel),metalnessMapUv:W&&g(y.metalnessMap.channel),roughnessMapUv:vt&&g(y.roughnessMap.channel),anisotropyMapUv:N&&g(y.anisotropyMap.channel),clearcoatMapUv:O&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:it&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:V&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:K&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&g(y.sheenRoughnessMap.channel),specularMapUv:H&&g(y.specularMap.channel),specularColorMapUv:$&&g(y.specularColorMap.channel),specularIntensityMapUv:Q&&g(y.specularIntensityMap.channel),transmissionMapUv:at&&g(y.transmissionMap.channel),thicknessMapUv:ct&&g(y.thicknessMap.channel),alphaMapUv:Z&&g(y.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Wt||z),vertexNormals:!!X.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!X.attributes.uv&&(re||Z),fog:!!nt,useFog:y.fog===!0,fogExp2:!!nt&&nt.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||X.attributes.normal===void 0&&Wt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ot,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:$t,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:q.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:st,decodeVideoTexture:re&&y.map.isVideoTexture===!0&&Me.getTransfer(y.map.colorSpace)===Ce,decodeVideoTextureEmissive:Y&&y.emissiveMap.isVideoTexture===!0&&Me.getTransfer(y.emissiveMap.colorSpace)===Ce,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Te,flipSided:y.side===mn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ct&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&y.extensions.multiDraw===!0||ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function p(y){const A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(const I in y.defines)A.push(I),A.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(m(A,y),v(A,y),A.push(s.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function m(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapCubeUVHeight),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.morphAttributeCount),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function v(y,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function M(y){const A=d[y.type];let I;if(A){const D=ri[A];I=Ca.clone(D.uniforms)}else I=y.uniforms;return I}function _(y,A){let I=h.get(A);return I!==void 0?++I.usedTimes:(I=new vg(s,A,y,i),c.push(I),h.set(A,I)),I}function w(y){if(--y.usedTimes===0){const A=c.indexOf(y);c[A]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function S(y){o.remove(y)}function E(){o.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:M,acquireProgram:_,releaseProgram:w,releaseShaderCache:S,programs:c,dispose:E}}function wg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Tg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function oh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function lh(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,x,p,m){let v=s[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:m},s[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=g,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=p,v.group=m),t++,v}function l(f,d,g,x,p,m){const v=o(f,d,g,x,p,m);g.transmission>0?n.push(v):g.transparent===!0?i.push(v):e.push(v)}function c(f,d,g,x,p,m){const v=o(f,d,g,x,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?i.unshift(v):e.unshift(v)}function h(f,d,g){e.length>1&&e.sort(f||Tg),n.length>1&&n.sort(d||oh),i.length>1&&i.sort(d||oh),g&&(e.reverse(),n.reverse(),i.reverse())}function u(){for(let f=t,d=s.length;f<d;f++){const g=s[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function Eg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new lh,s.set(n,[a])):i>=r.length?(a=new lh,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ag(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Kt};break;case"SpotLight":e={position:new B,direction:new B,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new B,halfWidth:new B,halfHeight:new B};break}return s[t.id]=e,e}}}function Cg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Rg=0;function Pg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Ig(s){const t=new Ag,e=Cg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);const i=new B,r=new he,a=new he;function o(c){let h=0,u=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,v=0,M=0,_=0,w=0,S=0,E=0;c.sort(Pg);for(let A=0,I=c.length;A<I;A++){const D=c[A],F=D.color,q=D.intensity,nt=D.distance;let X=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===cs?X=D.shadow.map.texture:X=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=F.r*q,u+=F.g*q,f+=F.b*q;else if(D.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(D.sh.coefficients[J],q);E++}else if(D.isDirectionalLight){const J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const k=D.shadow,dt=e.get(D);dt.shadowIntensity=k.intensity,dt.shadowBias=k.bias,dt.shadowNormalBias=k.normalBias,dt.shadowRadius=k.radius,dt.shadowMapSize=k.mapSize,n.directionalShadow[d]=dt,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=D.shadow.matrix,v++}n.directional[d]=J,d++}else if(D.isSpotLight){const J=t.get(D);J.position.setFromMatrixPosition(D.matrixWorld),J.color.copy(F).multiplyScalar(q),J.distance=nt,J.coneCos=Math.cos(D.angle),J.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),J.decay=D.decay,n.spot[x]=J;const k=D.shadow;if(D.map&&(n.spotLightMap[w]=D.map,w++,k.updateMatrices(D),D.castShadow&&S++),n.spotLightMatrix[x]=k.matrix,D.castShadow){const dt=e.get(D);dt.shadowIntensity=k.intensity,dt.shadowBias=k.bias,dt.shadowNormalBias=k.normalBias,dt.shadowRadius=k.radius,dt.shadowMapSize=k.mapSize,n.spotShadow[x]=dt,n.spotShadowMap[x]=X,_++}x++}else if(D.isRectAreaLight){const J=t.get(D);J.color.copy(F).multiplyScalar(q),J.halfWidth.set(D.width*.5,0,0),J.halfHeight.set(0,D.height*.5,0),n.rectArea[p]=J,p++}else if(D.isPointLight){const J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),J.distance=D.distance,J.decay=D.decay,D.castShadow){const k=D.shadow,dt=e.get(D);dt.shadowIntensity=k.intensity,dt.shadowBias=k.bias,dt.shadowNormalBias=k.normalBias,dt.shadowRadius=k.radius,dt.shadowMapSize=k.mapSize,dt.shadowCameraNear=k.camera.near,dt.shadowCameraFar=k.camera.far,n.pointShadow[g]=dt,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=D.shadow.matrix,M++}n.point[g]=J,g++}else if(D.isHemisphereLight){const J=t.get(D);J.skyColor.copy(D.color).multiplyScalar(q),J.groundColor.copy(D.groundColor).multiplyScalar(q),n.hemi[m]=J,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=te.LTC_FLOAT_1,n.rectAreaLTC2=te.LTC_FLOAT_2):(n.rectAreaLTC1=te.LTC_HALF_1,n.rectAreaLTC2=te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const y=n.hash;(y.directionalLength!==d||y.pointLength!==g||y.spotLength!==x||y.rectAreaLength!==p||y.hemiLength!==m||y.numDirectionalShadows!==v||y.numPointShadows!==M||y.numSpotShadows!==_||y.numSpotMaps!==w||y.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,y.directionalLength=d,y.pointLength=g,y.spotLength=x,y.rectAreaLength=p,y.hemiLength=m,y.numDirectionalShadows=v,y.numPointShadows=M,y.numSpotShadows=_,y.numSpotMaps=w,y.numLightProbes=E,n.version=Rg++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0;const p=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){const M=c[m];if(M.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),u++}else if(M.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),d++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:o,setupView:l,state:n}}function ch(s){const t=new Ig(s),e=[],n=[],i=[];function r(f){u.camera=f,e.length=0,n.length=0,i.length=0}function a(f){e.push(f)}function o(f){n.push(f)}function l(f){i.push(f)}function c(){t.setup(e)}function h(f){t.setupView(e,f)}const u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function Lg(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new ch(s),t.set(i,[o])):r>=a.length?(o=new ch(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Dg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ug=`uniform sampler2D shadow_pass;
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
}`,Ng=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Fg=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],hh=new he,lr=new B,To=new B;function zg(s,t,e){let n=new Yi;const i=new Bt,r=new Bt,a=new Fe,o=new Hd,l=new Gd,c={},h=e.maxTextureSize,u={[$i]:mn,[mn]:$i,[Te]:Te},f=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Dg,fragmentShader:Ug}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new xe;g.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new oe(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pr;let m=this.type;this.render=function(S,E,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===ku&&(ce("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=pr);const A=s.getRenderTarget(),I=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),F=s.state;F.setBlending(ci),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const q=m!==this.type;q&&E.traverse(function(nt){nt.material&&(Array.isArray(nt.material)?nt.material.forEach(X=>X.needsUpdate=!0):nt.material.needsUpdate=!0)});for(let nt=0,X=S.length;nt<X;nt++){const J=S[nt],k=J.shadow;if(k===void 0){ce("WebGLShadowMap:",J,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const dt=k.getFrameExtents();i.multiply(dt),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/dt.x),i.x=r.x*dt.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/dt.y),i.y=r.y*dt.y,k.mapSize.y=r.y));const gt=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=gt,k.map===null||q===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ur){if(J.isPointLight){ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new an(i.x,i.y,{format:cs,type:gn,minFilter:Ze,magFilter:Ze,generateMipmaps:!1}),k.map.texture.name=J.name+".shadowMap",k.map.depthTexture=new hs(i.x,i.y,Nn),k.map.depthTexture.name=J.name+".shadowMapDepth",k.map.depthTexture.format=Ai,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=pn,k.map.depthTexture.magFilter=pn}else J.isPointLight?(k.map=new yu(i.x),k.map.depthTexture=new id(i.x,kn)):(k.map=new an(i.x,i.y),k.map.depthTexture=new hs(i.x,i.y,kn)),k.map.depthTexture.name=J.name+".shadowMap",k.map.depthTexture.format=Ai,this.type===pr?(k.map.depthTexture.compareFunction=gt?zl:Fl,k.map.depthTexture.minFilter=Ze,k.map.depthTexture.magFilter=Ze):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=pn,k.map.depthTexture.magFilter=pn);k.camera.updateProjectionMatrix()}const St=k.map.isWebGLCubeRenderTarget?6:1;for(let Rt=0;Rt<St;Rt++){if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,Rt),s.clear();else{Rt===0&&(s.setRenderTarget(k.map),s.clear());const It=k.getViewport(Rt);a.set(r.x*It.x,r.y*It.y,r.x*It.z,r.y*It.w),F.viewport(a)}if(J.isPointLight){const It=k.camera,$t=k.matrix,At=J.distance||It.far;At!==It.far&&(It.far=At,It.updateProjectionMatrix()),lr.setFromMatrixPosition(J.matrixWorld),It.position.copy(lr),To.copy(It.position),To.add(Ng[Rt]),It.up.copy(Fg[Rt]),It.lookAt(To),It.updateMatrixWorld(),$t.makeTranslation(-lr.x,-lr.y,-lr.z),hh.multiplyMatrices(It.projectionMatrix,It.matrixWorldInverse),k._frustum.setFromProjectionMatrix(hh,It.coordinateSystem,It.reversedDepth)}else k.updateMatrices(J);n=k.getFrustum(),_(E,y,k.camera,J,this.type)}k.isPointLightShadow!==!0&&this.type===ur&&v(k,y),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(A,I,D)};function v(S,E){const y=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new an(i.x,i.y,{format:cs,type:gn})),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(E,null,y,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(E,null,y,d,x,null)}function M(S,E,y,A){let I=null;const D=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)I=D;else if(I=y.isPointLight===!0?l:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const F=I.uuid,q=E.uuid;let nt=c[F];nt===void 0&&(nt={},c[F]=nt);let X=nt[q];X===void 0&&(X=I.clone(),nt[q]=X,E.addEventListener("dispose",w)),I=X}if(I.visible=E.visible,I.wireframe=E.wireframe,A===ur?I.side=E.shadowSide!==null?E.shadowSide:E.side:I.side=E.shadowSide!==null?E.shadowSide:u[E.side],I.alphaMap=E.alphaMap,I.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,I.map=E.map,I.clipShadows=E.clipShadows,I.clippingPlanes=E.clippingPlanes,I.clipIntersection=E.clipIntersection,I.displacementMap=E.displacementMap,I.displacementScale=E.displacementScale,I.displacementBias=E.displacementBias,I.wireframeLinewidth=E.wireframeLinewidth,I.linewidth=E.linewidth,y.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const F=s.properties.get(I);F.light=y}return I}function _(S,E,y,A,I){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===ur)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);const q=t.update(S),nt=S.material;if(Array.isArray(nt)){const X=q.groups;for(let J=0,k=X.length;J<k;J++){const dt=X[J],gt=nt[dt.materialIndex];if(gt&&gt.visible){const St=M(S,gt,A,I);S.onBeforeShadow(s,S,E,y,q,St,dt),s.renderBufferDirect(y,null,q,St,S,dt),S.onAfterShadow(s,S,E,y,q,St,dt)}}}else if(nt.visible){const X=M(S,nt,A,I);S.onBeforeShadow(s,S,E,y,q,X,null),s.renderBufferDirect(y,null,q,X,S,null),S.onAfterShadow(s,S,E,y,q,X,null)}}const F=S.children;for(let q=0,nt=F.length;q<nt;q++)_(F[q],E,y,A,I)}function w(S){S.target.removeEventListener("dispose",w);for(const y in c){const A=c[y],I=S.target.uuid;I in A&&(A[I].dispose(),delete A[I])}}}function Og(s,t){function e(){let P=!1;const Z=new Fe;let j=null;const Et=new Fe(0,0,0,0);return{setMask:function(Ct){j!==Ct&&!P&&(s.colorMask(Ct,Ct,Ct,Ct),j=Ct)},setLocked:function(Ct){P=Ct},setClear:function(Ct,st,kt,Mt,Jt){Jt===!0&&(Ct*=Mt,st*=Mt,kt*=Mt),Z.set(Ct,st,kt,Mt),Et.equals(Z)===!1&&(s.clearColor(Ct,st,kt,Mt),Et.copy(Z))},reset:function(){P=!1,j=null,Et.set(-1,0,0,0)}}}function n(){let P=!1,Z=!1,j=null,Et=null,Ct=null;return{setReversed:function(st){if(Z!==st){const kt=t.get("EXT_clip_control");st?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),Z=st;const Mt=Ct;Ct=null,this.setClear(Mt)}},getReversed:function(){return Z},setTest:function(st){st?Pt(s.DEPTH_TEST):Ot(s.DEPTH_TEST)},setMask:function(st){j!==st&&!P&&(s.depthMask(st),j=st)},setFunc:function(st){if(Z&&(st=vf[st]),Et!==st){switch(st){case Do:s.depthFunc(s.NEVER);break;case Uo:s.depthFunc(s.ALWAYS);break;case No:s.depthFunc(s.LESS);break;case ks:s.depthFunc(s.LEQUAL);break;case Fo:s.depthFunc(s.EQUAL);break;case zo:s.depthFunc(s.GEQUAL);break;case Oo:s.depthFunc(s.GREATER);break;case Bo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Et=st}},setLocked:function(st){P=st},setClear:function(st){Ct!==st&&(Ct=st,Z&&(st=1-st),s.clearDepth(st))},reset:function(){P=!1,j=null,Et=null,Ct=null,Z=!1}}}function i(){let P=!1,Z=null,j=null,Et=null,Ct=null,st=null,kt=null,Mt=null,Jt=null;return{setTest:function(ie){P||(ie?Pt(s.STENCIL_TEST):Ot(s.STENCIL_TEST))},setMask:function(ie){Z!==ie&&!P&&(s.stencilMask(ie),Z=ie)},setFunc:function(ie,se,De){(j!==ie||Et!==se||Ct!==De)&&(s.stencilFunc(ie,se,De),j=ie,Et=se,Ct=De)},setOp:function(ie,se,De){(st!==ie||kt!==se||Mt!==De)&&(s.stencilOp(ie,se,De),st=ie,kt=se,Mt=De)},setLocked:function(ie){P=ie},setClear:function(ie){Jt!==ie&&(s.clearStencil(ie),Jt=ie)},reset:function(){P=!1,Z=null,j=null,Et=null,Ct=null,st=null,kt=null,Mt=null,Jt=null}}}const r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f={},d=new WeakMap,g=[],x=null,p=!1,m=null,v=null,M=null,_=null,w=null,S=null,E=null,y=new Kt(0,0,0),A=0,I=!1,D=null,F=null,q=null,nt=null,X=null;const J=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,dt=0;const gt=s.getParameter(s.VERSION);gt.indexOf("WebGL")!==-1?(dt=parseFloat(/^WebGL (\d)/.exec(gt)[1]),k=dt>=1):gt.indexOf("OpenGL ES")!==-1&&(dt=parseFloat(/^OpenGL ES (\d)/.exec(gt)[1]),k=dt>=2);let St=null,Rt={};const It=s.getParameter(s.SCISSOR_BOX),$t=s.getParameter(s.VIEWPORT),At=new Fe().fromArray(It),zt=new Fe().fromArray($t);function ht(P,Z,j,Et){const Ct=new Uint8Array(4),st=s.createTexture();s.bindTexture(P,st),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let kt=0;kt<j;kt++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(Z,0,s.RGBA,1,1,Et,0,s.RGBA,s.UNSIGNED_BYTE,Ct):s.texImage2D(Z+kt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ct);return st}const mt={};mt[s.TEXTURE_2D]=ht(s.TEXTURE_2D,s.TEXTURE_2D,1),mt[s.TEXTURE_CUBE_MAP]=ht(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[s.TEXTURE_2D_ARRAY]=ht(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),mt[s.TEXTURE_3D]=ht(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Pt(s.DEPTH_TEST),a.setFunc(ks),Ht(!1),Wt(jl),Pt(s.CULL_FACE),Lt(ci);function Pt(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function Ot(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function Zt(P,Z){return f[P]!==Z?(s.bindFramebuffer(P,Z),f[P]=Z,P===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Z),P===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Z),!0):!1}function ut(P,Z){let j=g,Et=!1;if(P){j=d.get(Z),j===void 0&&(j=[],d.set(Z,j));const Ct=P.textures;if(j.length!==Ct.length||j[0]!==s.COLOR_ATTACHMENT0){for(let st=0,kt=Ct.length;st<kt;st++)j[st]=s.COLOR_ATTACHMENT0+st;j.length=Ct.length,Et=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,Et=!0);Et&&s.drawBuffers(j)}function re(P){return x!==P?(s.useProgram(P),x=P,!0):!1}const Yt={[ns]:s.FUNC_ADD,[Vu]:s.FUNC_SUBTRACT,[Hu]:s.FUNC_REVERSE_SUBTRACT};Yt[Gu]=s.MIN,Yt[Wu]=s.MAX;const wt={[qu]:s.ZERO,[Lh]:s.ONE,[Xu]:s.SRC_COLOR,[Io]:s.SRC_ALPHA,[Ju]:s.SRC_ALPHA_SATURATE,[Dh]:s.DST_COLOR,[Yu]:s.DST_ALPHA,[$u]:s.ONE_MINUS_SRC_COLOR,[Lo]:s.ONE_MINUS_SRC_ALPHA,[Ku]:s.ONE_MINUS_DST_COLOR,[Zu]:s.ONE_MINUS_DST_ALPHA,[Qu]:s.CONSTANT_COLOR,[ju]:s.ONE_MINUS_CONSTANT_COLOR,[tf]:s.CONSTANT_ALPHA,[ef]:s.ONE_MINUS_CONSTANT_ALPHA};function Lt(P,Z,j,Et,Ct,st,kt,Mt,Jt,ie){if(P===ci){p===!0&&(Ot(s.BLEND),p=!1);return}if(p===!1&&(Pt(s.BLEND),p=!0),P!==Ih){if(P!==m||ie!==I){if((v!==ns||w!==ns)&&(s.blendEquation(s.FUNC_ADD),v=ns,w=ns),ie)switch(P){case as:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case wi:s.blendFunc(s.ONE,s.ONE);break;case tc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ec:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:be("WebGLState: Invalid blending: ",P);break}else switch(P){case as:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case wi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case tc:be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ec:be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:be("WebGLState: Invalid blending: ",P);break}M=null,_=null,S=null,E=null,y.set(0,0,0),A=0,m=P,I=ie}return}Ct=Ct||Z,st=st||j,kt=kt||Et,(Z!==v||Ct!==w)&&(s.blendEquationSeparate(Yt[Z],Yt[Ct]),v=Z,w=Ct),(j!==M||Et!==_||st!==S||kt!==E)&&(s.blendFuncSeparate(wt[j],wt[Et],wt[st],wt[kt]),M=j,_=Et,S=st,E=kt),(Mt.equals(y)===!1||Jt!==A)&&(s.blendColor(Mt.r,Mt.g,Mt.b,Jt),y.copy(Mt),A=Jt),m=P,I=!1}function Ut(P,Z){P.side===Te?Ot(s.CULL_FACE):Pt(s.CULL_FACE);let j=P.side===mn;Z&&(j=!j),Ht(j),P.blending===as&&P.transparent===!1?Lt(ci):Lt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const Et=P.stencilWrite;o.setTest(Et),Et&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Y(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Pt(s.SAMPLE_ALPHA_TO_COVERAGE):Ot(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(P){D!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),D=P)}function Wt(P){P!==Ou?(Pt(s.CULL_FACE),P!==F&&(P===jl?s.cullFace(s.BACK):P===Bu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ot(s.CULL_FACE),F=P}function G(P){P!==q&&(k&&s.lineWidth(P),q=P)}function Y(P,Z,j){P?(Pt(s.POLYGON_OFFSET_FILL),(nt!==Z||X!==j)&&(nt=Z,X=j,a.getReversed()&&(Z=-Z),s.polygonOffset(Z,j))):Ot(s.POLYGON_OFFSET_FILL)}function W(P){P?Pt(s.SCISSOR_TEST):Ot(s.SCISSOR_TEST)}function vt(P){P===void 0&&(P=s.TEXTURE0+J-1),St!==P&&(s.activeTexture(P),St=P)}function z(P,Z,j){j===void 0&&(St===null?j=s.TEXTURE0+J-1:j=St);let Et=Rt[j];Et===void 0&&(Et={type:void 0,texture:void 0},Rt[j]=Et),(Et.type!==P||Et.texture!==Z)&&(St!==j&&(s.activeTexture(j),St=j),s.bindTexture(P,Z||mt[P]),Et.type=P,Et.texture=Z)}function tt(){const P=Rt[St];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function bt(){try{s.compressedTexImage2D(...arguments)}catch(P){be("WebGLState:",P)}}function T(){try{s.compressedTexImage3D(...arguments)}catch(P){be("WebGLState:",P)}}function b(){try{s.texSubImage2D(...arguments)}catch(P){be("WebGLState:",P)}}function C(){try{s.texSubImage3D(...arguments)}catch(P){be("WebGLState:",P)}}function N(){try{s.compressedTexSubImage2D(...arguments)}catch(P){be("WebGLState:",P)}}function O(){try{s.compressedTexSubImage3D(...arguments)}catch(P){be("WebGLState:",P)}}function it(){try{s.texStorage2D(...arguments)}catch(P){be("WebGLState:",P)}}function lt(){try{s.texStorage3D(...arguments)}catch(P){be("WebGLState:",P)}}function V(){try{s.texImage2D(...arguments)}catch(P){be("WebGLState:",P)}}function K(){try{s.texImage3D(...arguments)}catch(P){be("WebGLState:",P)}}function xt(P){return u[P]!==void 0?u[P]:s.getParameter(P)}function Ft(P,Z){u[P]!==Z&&(s.pixelStorei(P,Z),u[P]=Z)}function H(P){At.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),At.copy(P))}function $(P){zt.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),zt.copy(P))}function Q(P,Z){let j=c.get(Z);j===void 0&&(j=new WeakMap,c.set(Z,j));let Et=j.get(P);Et===void 0&&(Et=s.getUniformBlockIndex(Z,P.name),j.set(P,Et))}function at(P,Z){const Et=c.get(Z).get(P);l.get(Z)!==Et&&(s.uniformBlockBinding(Z,Et,P.__bindingPointIndex),l.set(Z,Et))}function ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},St=null,Rt={},f={},d=new WeakMap,g=[],x=null,p=!1,m=null,v=null,M=null,_=null,w=null,S=null,E=null,y=new Kt(0,0,0),A=0,I=!1,D=null,F=null,q=null,nt=null,X=null,At.set(0,0,s.canvas.width,s.canvas.height),zt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Pt,disable:Ot,bindFramebuffer:Zt,drawBuffers:ut,useProgram:re,setBlending:Lt,setMaterial:Ut,setFlipSided:Ht,setCullFace:Wt,setLineWidth:G,setPolygonOffset:Y,setScissorTest:W,activeTexture:vt,bindTexture:z,unbindTexture:tt,compressedTexImage2D:bt,compressedTexImage3D:T,texImage2D:V,texImage3D:K,pixelStorei:Ft,getParameter:xt,updateUBOMapping:Q,uniformBlockBinding:at,texStorage2D:it,texStorage3D:lt,texSubImage2D:b,texSubImage3D:C,compressedTexSubImage2D:N,compressedTexSubImage3D:O,scissor:H,viewport:$,reset:ct}}function Bg(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap,u=new Set;let f;const d=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,b){return g?new OffscreenCanvas(T,b):Sr("canvas")}function p(T,b,C){let N=1;const O=bt(T);if((O.width>C||O.height>C)&&(N=C/Math.max(O.width,O.height)),N<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const it=Math.floor(N*O.width),lt=Math.floor(N*O.height);f===void 0&&(f=x(it,lt));const V=b?x(it,lt):f;return V.width=it,V.height=lt,V.getContext("2d").drawImage(T,0,0,it,lt),ce("WebGLRenderer: Texture has been resized from ("+O.width+"x"+O.height+") to ("+it+"x"+lt+")."),V}else return"data"in T&&ce("WebGLRenderer: Image in DataTexture is too big ("+O.width+"x"+O.height+")."),T;return T}function m(T){return T.generateMipmaps}function v(T){s.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(T,b,C,N,O,it=!1){if(T!==null){if(s[T]!==void 0)return s[T];ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let lt;N&&(lt=t.get("EXT_texture_norm16"),lt||ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=b;if(b===s.RED&&(C===s.FLOAT&&(V=s.R32F),C===s.HALF_FLOAT&&(V=s.R16F),C===s.UNSIGNED_BYTE&&(V=s.R8),C===s.UNSIGNED_SHORT&&lt&&(V=lt.R16_EXT),C===s.SHORT&&lt&&(V=lt.R16_SNORM_EXT)),b===s.RED_INTEGER&&(C===s.UNSIGNED_BYTE&&(V=s.R8UI),C===s.UNSIGNED_SHORT&&(V=s.R16UI),C===s.UNSIGNED_INT&&(V=s.R32UI),C===s.BYTE&&(V=s.R8I),C===s.SHORT&&(V=s.R16I),C===s.INT&&(V=s.R32I)),b===s.RG&&(C===s.FLOAT&&(V=s.RG32F),C===s.HALF_FLOAT&&(V=s.RG16F),C===s.UNSIGNED_BYTE&&(V=s.RG8),C===s.UNSIGNED_SHORT&&lt&&(V=lt.RG16_EXT),C===s.SHORT&&lt&&(V=lt.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(C===s.UNSIGNED_BYTE&&(V=s.RG8UI),C===s.UNSIGNED_SHORT&&(V=s.RG16UI),C===s.UNSIGNED_INT&&(V=s.RG32UI),C===s.BYTE&&(V=s.RG8I),C===s.SHORT&&(V=s.RG16I),C===s.INT&&(V=s.RG32I)),b===s.RGB_INTEGER&&(C===s.UNSIGNED_BYTE&&(V=s.RGB8UI),C===s.UNSIGNED_SHORT&&(V=s.RGB16UI),C===s.UNSIGNED_INT&&(V=s.RGB32UI),C===s.BYTE&&(V=s.RGB8I),C===s.SHORT&&(V=s.RGB16I),C===s.INT&&(V=s.RGB32I)),b===s.RGBA_INTEGER&&(C===s.UNSIGNED_BYTE&&(V=s.RGBA8UI),C===s.UNSIGNED_SHORT&&(V=s.RGBA16UI),C===s.UNSIGNED_INT&&(V=s.RGBA32UI),C===s.BYTE&&(V=s.RGBA8I),C===s.SHORT&&(V=s.RGBA16I),C===s.INT&&(V=s.RGBA32I)),b===s.RGB&&(C===s.UNSIGNED_SHORT&&lt&&(V=lt.RGB16_EXT),C===s.SHORT&&lt&&(V=lt.RGB16_SNORM_EXT),C===s.UNSIGNED_INT_5_9_9_9_REV&&(V=s.RGB9_E5),C===s.UNSIGNED_INT_10F_11F_11F_REV&&(V=s.R11F_G11F_B10F)),b===s.RGBA){const K=it?Sa:Me.getTransfer(O);C===s.FLOAT&&(V=s.RGBA32F),C===s.HALF_FLOAT&&(V=s.RGBA16F),C===s.UNSIGNED_BYTE&&(V=K===Ce?s.SRGB8_ALPHA8:s.RGBA8),C===s.UNSIGNED_SHORT&&lt&&(V=lt.RGBA16_EXT),C===s.SHORT&&lt&&(V=lt.RGBA16_SNORM_EXT),C===s.UNSIGNED_SHORT_4_4_4_4&&(V=s.RGBA4),C===s.UNSIGNED_SHORT_5_5_5_1&&(V=s.RGB5_A1)}return(V===s.R16F||V===s.R32F||V===s.RG16F||V===s.RG32F||V===s.RGBA16F||V===s.RGBA32F)&&t.get("EXT_color_buffer_float"),V}function w(T,b){let C;return T?b===null||b===kn||b===yr?C=s.DEPTH24_STENCIL8:b===Nn?C=s.DEPTH32F_STENCIL8:b===Mr&&(C=s.DEPTH24_STENCIL8,ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===kn||b===yr?C=s.DEPTH_COMPONENT24:b===Nn?C=s.DEPTH_COMPONENT32F:b===Mr&&(C=s.DEPTH_COMPONENT16),C}function S(T,b){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==pn&&T.minFilter!==Ze?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function E(T){const b=T.target;b.removeEventListener("dispose",E),A(b),b.isVideoTexture&&h.delete(b),b.isHTMLTexture&&u.delete(b)}function y(T){const b=T.target;b.removeEventListener("dispose",y),D(b)}function A(T){const b=n.get(T);if(b.__webglInit===void 0)return;const C=T.source,N=d.get(C);if(N){const O=N[b.__cacheKey];O.usedTimes--,O.usedTimes===0&&I(T),Object.keys(N).length===0&&d.delete(C)}n.remove(T)}function I(T){const b=n.get(T);s.deleteTexture(b.__webglTexture);const C=T.source,N=d.get(C);delete N[b.__cacheKey],a.memory.textures--}function D(T){const b=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(b.__webglFramebuffer[N]))for(let O=0;O<b.__webglFramebuffer[N].length;O++)s.deleteFramebuffer(b.__webglFramebuffer[N][O]);else s.deleteFramebuffer(b.__webglFramebuffer[N]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[N])}else{if(Array.isArray(b.__webglFramebuffer))for(let N=0;N<b.__webglFramebuffer.length;N++)s.deleteFramebuffer(b.__webglFramebuffer[N]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let N=0;N<b.__webglColorRenderbuffer.length;N++)b.__webglColorRenderbuffer[N]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[N]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const C=T.textures;for(let N=0,O=C.length;N<O;N++){const it=n.get(C[N]);it.__webglTexture&&(s.deleteTexture(it.__webglTexture),a.memory.textures--),n.remove(C[N])}n.remove(T)}let F=0;function q(){F=0}function nt(){return F}function X(T){F=T}function J(){const T=F;return T>=i.maxTextures&&ce("WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),F+=1,T}function k(T){const b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function dt(T,b){const C=n.get(T);if(T.isVideoTexture&&z(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&C.__version!==T.version){const N=T.image;if(N===null)ce("WebGLRenderer: Texture marked for update but no image data found.");else if(N.complete===!1)ce("WebGLRenderer: Texture marked for update but image is incomplete");else{Ot(C,T,b);return}}else T.isExternalTexture&&(C.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,C.__webglTexture,s.TEXTURE0+b)}function gt(T,b){const C=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&C.__version!==T.version){Ot(C,T,b);return}else T.isExternalTexture&&(C.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,C.__webglTexture,s.TEXTURE0+b)}function St(T,b){const C=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&C.__version!==T.version){Ot(C,T,b);return}e.bindTexture(s.TEXTURE_3D,C.__webglTexture,s.TEXTURE0+b)}function Rt(T,b){const C=n.get(T);if(T.isCubeDepthTexture!==!0&&T.version>0&&C.__version!==T.version){Zt(C,T,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+b)}const It={[Qn]:s.REPEAT,[oi]:s.CLAMP_TO_EDGE,[ko]:s.MIRRORED_REPEAT},$t={[pn]:s.NEAREST,[rf]:s.NEAREST_MIPMAP_NEAREST,[Nr]:s.NEAREST_MIPMAP_LINEAR,[Ze]:s.LINEAR,[ka]:s.LINEAR_MIPMAP_NEAREST,[Un]:s.LINEAR_MIPMAP_LINEAR},At={[lf]:s.NEVER,[df]:s.ALWAYS,[cf]:s.LESS,[Fl]:s.LEQUAL,[hf]:s.EQUAL,[zl]:s.GEQUAL,[uf]:s.GREATER,[ff]:s.NOTEQUAL};function zt(T,b){if(b.type===Nn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ze||b.magFilter===ka||b.magFilter===Nr||b.magFilter===Un||b.minFilter===Ze||b.minFilter===ka||b.minFilter===Nr||b.minFilter===Un)&&ce("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,It[b.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,It[b.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,It[b.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,$t[b.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,$t[b.minFilter]),b.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,At[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===pn||b.minFilter!==Nr&&b.minFilter!==Un||b.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const C=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,C.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ht(T,b){let C=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",E));const N=b.source;let O=d.get(N);O===void 0&&(O={},d.set(N,O));const it=k(b);if(it!==T.__cacheKey){O[it]===void 0&&(O[it]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,C=!0),O[it].usedTimes++;const lt=O[T.__cacheKey];lt!==void 0&&(O[T.__cacheKey].usedTimes--,lt.usedTimes===0&&I(b)),T.__cacheKey=it,T.__webglTexture=O[it].texture}return C}function mt(T,b,C){return Math.floor(Math.floor(T/C)/b)}function Pt(T,b,C,N){const it=T.updateRanges;if(it.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,C,N,b.data);else{it.sort((Ft,H)=>Ft.start-H.start);let lt=0;for(let Ft=1;Ft<it.length;Ft++){const H=it[lt],$=it[Ft],Q=H.start+H.count,at=mt($.start,b.width,4),ct=mt(H.start,b.width,4);$.start<=Q+1&&at===ct&&mt($.start+$.count-1,b.width,4)===at?H.count=Math.max(H.count,$.start+$.count-H.start):(++lt,it[lt]=$)}it.length=lt+1;const V=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),xt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let Ft=0,H=it.length;Ft<H;Ft++){const $=it[Ft],Q=Math.floor($.start/4),at=Math.ceil($.count/4),ct=Q%b.width,P=Math.floor(Q/b.width),Z=at,j=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(s.UNPACK_SKIP_ROWS,P),e.texSubImage2D(s.TEXTURE_2D,0,ct,P,Z,j,C,N,b.data)}T.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,V),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,xt)}}function Ot(T,b,C){let N=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(N=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(N=s.TEXTURE_3D);const O=ht(T,b),it=b.source;e.bindTexture(N,T.__webglTexture,s.TEXTURE0+C);const lt=n.get(it);if(it.version!==lt.__version||O===!0){if(e.activeTexture(s.TEXTURE0+C),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const j=Me.getPrimaries(Me.workingColorSpace),Et=b.colorSpace===Gi?null:Me.getPrimaries(b.colorSpace),Ct=b.colorSpace===Gi||j===Et?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let K=p(b.image,!1,i.maxTextureSize);K=tt(b,K);const xt=r.convert(b.format,b.colorSpace),Ft=r.convert(b.type);let H=_(b.internalFormat,xt,Ft,b.normalized,b.colorSpace,b.isVideoTexture);zt(N,b);let $;const Q=b.mipmaps,at=b.isVideoTexture!==!0,ct=lt.__version===void 0||O===!0,P=it.dataReady,Z=S(b,K);if(b.isDepthTexture)H=w(b.format===ss,b.type),ct&&(at?e.texStorage2D(s.TEXTURE_2D,1,H,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,H,K.width,K.height,0,xt,Ft,null));else if(b.isDataTexture)if(Q.length>0){at&&ct&&e.texStorage2D(s.TEXTURE_2D,Z,H,Q[0].width,Q[0].height);for(let j=0,Et=Q.length;j<Et;j++)$=Q[j],at?P&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,$.width,$.height,xt,Ft,$.data):e.texImage2D(s.TEXTURE_2D,j,H,$.width,$.height,0,xt,Ft,$.data);b.generateMipmaps=!1}else at?(ct&&e.texStorage2D(s.TEXTURE_2D,Z,H,K.width,K.height),P&&Pt(b,K,xt,Ft)):e.texImage2D(s.TEXTURE_2D,0,H,K.width,K.height,0,xt,Ft,K.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){at&&ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Z,H,Q[0].width,Q[0].height,K.depth);for(let j=0,Et=Q.length;j<Et;j++)if($=Q[j],b.format!==En)if(xt!==null)if(at){if(P)if(b.layerUpdates.size>0){const Ct=Hc($.width,$.height,b.format,b.type);for(const st of b.layerUpdates){const kt=$.data.subarray(st*Ct/$.data.BYTES_PER_ELEMENT,(st+1)*Ct/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,st,$.width,$.height,1,xt,kt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,$.width,$.height,K.depth,xt,$.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,H,$.width,$.height,K.depth,0,$.data,0,0);else ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?P&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,$.width,$.height,K.depth,xt,Ft,$.data):e.texImage3D(s.TEXTURE_2D_ARRAY,j,H,$.width,$.height,K.depth,0,xt,Ft,$.data)}else{at&&ct&&e.texStorage2D(s.TEXTURE_2D,Z,H,Q[0].width,Q[0].height);for(let j=0,Et=Q.length;j<Et;j++)$=Q[j],b.format!==En?xt!==null?at?P&&e.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,$.width,$.height,xt,$.data):e.compressedTexImage2D(s.TEXTURE_2D,j,H,$.width,$.height,0,$.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?P&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,$.width,$.height,xt,Ft,$.data):e.texImage2D(s.TEXTURE_2D,j,H,$.width,$.height,0,xt,Ft,$.data)}else if(b.isDataArrayTexture)if(at){if(ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Z,H,K.width,K.height,K.depth),P)if(b.layerUpdates.size>0){const j=Hc(K.width,K.height,b.format,b.type);for(const Et of b.layerUpdates){const Ct=K.data.subarray(Et*j/K.data.BYTES_PER_ELEMENT,(Et+1)*j/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Et,K.width,K.height,1,xt,Ft,Ct)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,xt,Ft,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,H,K.width,K.height,K.depth,0,xt,Ft,K.data);else if(b.isData3DTexture)at?(ct&&e.texStorage3D(s.TEXTURE_3D,Z,H,K.width,K.height,K.depth),P&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,xt,Ft,K.data)):e.texImage3D(s.TEXTURE_3D,0,H,K.width,K.height,K.depth,0,xt,Ft,K.data);else if(b.isFramebufferTexture){if(ct)if(at)e.texStorage2D(s.TEXTURE_2D,Z,H,K.width,K.height);else{let j=K.width,Et=K.height;for(let Ct=0;Ct<Z;Ct++)e.texImage2D(s.TEXTURE_2D,Ct,H,j,Et,0,xt,Ft,null),j>>=1,Et>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in s){const j=s.canvas;if(j.hasAttribute("layoutsubtree")||j.setAttribute("layoutsubtree","true"),K.parentNode!==j){j.appendChild(K),u.add(b),j.onpaint=Et=>{const Ct=Et.changedElements;for(const st of u)Ct.includes(st.image)&&(st.needsUpdate=!0)},j.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,K);else{const Ct=s.RGBA,st=s.RGBA,kt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Ct,st,kt,K)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Q.length>0){if(at&&ct){const j=bt(Q[0]);e.texStorage2D(s.TEXTURE_2D,Z,H,j.width,j.height)}for(let j=0,Et=Q.length;j<Et;j++)$=Q[j],at?P&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,xt,Ft,$):e.texImage2D(s.TEXTURE_2D,j,H,xt,Ft,$);b.generateMipmaps=!1}else if(at){if(ct){const j=bt(K);e.texStorage2D(s.TEXTURE_2D,Z,H,j.width,j.height)}P&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,xt,Ft,K)}else e.texImage2D(s.TEXTURE_2D,0,H,xt,Ft,K);m(b)&&v(N),lt.__version=it.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function Zt(T,b,C){if(b.image.length!==6)return;const N=ht(T,b),O=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+C);const it=n.get(O);if(O.version!==it.__version||N===!0){e.activeTexture(s.TEXTURE0+C);const lt=Me.getPrimaries(Me.workingColorSpace),V=b.colorSpace===Gi?null:Me.getPrimaries(b.colorSpace),K=b.colorSpace===Gi||lt===V?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const xt=b.isCompressedTexture||b.image[0].isCompressedTexture,Ft=b.image[0]&&b.image[0].isDataTexture,H=[];for(let st=0;st<6;st++)!xt&&!Ft?H[st]=p(b.image[st],!0,i.maxCubemapSize):H[st]=Ft?b.image[st].image:b.image[st],H[st]=tt(b,H[st]);const $=H[0],Q=r.convert(b.format,b.colorSpace),at=r.convert(b.type),ct=_(b.internalFormat,Q,at,b.normalized,b.colorSpace),P=b.isVideoTexture!==!0,Z=it.__version===void 0||N===!0,j=O.dataReady;let Et=S(b,$);zt(s.TEXTURE_CUBE_MAP,b);let Ct;if(xt){P&&Z&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Et,ct,$.width,$.height);for(let st=0;st<6;st++){Ct=H[st].mipmaps;for(let kt=0;kt<Ct.length;kt++){const Mt=Ct[kt];b.format!==En?Q!==null?P?j&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,kt,0,0,Mt.width,Mt.height,Q,Mt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,kt,ct,Mt.width,Mt.height,0,Mt.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?j&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,kt,0,0,Mt.width,Mt.height,Q,at,Mt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,kt,ct,Mt.width,Mt.height,0,Q,at,Mt.data)}}}else{if(Ct=b.mipmaps,P&&Z){Ct.length>0&&Et++;const st=bt(H[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Et,ct,st.width,st.height)}for(let st=0;st<6;st++)if(Ft){P?j&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,H[st].width,H[st].height,Q,at,H[st].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,ct,H[st].width,H[st].height,0,Q,at,H[st].data);for(let kt=0;kt<Ct.length;kt++){const Jt=Ct[kt].image[st].image;P?j&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,kt+1,0,0,Jt.width,Jt.height,Q,at,Jt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,kt+1,ct,Jt.width,Jt.height,0,Q,at,Jt.data)}}else{P?j&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Q,at,H[st]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,ct,Q,at,H[st]);for(let kt=0;kt<Ct.length;kt++){const Mt=Ct[kt];P?j&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,kt+1,0,0,Q,at,Mt.image[st]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,kt+1,ct,Q,at,Mt.image[st])}}}m(b)&&v(s.TEXTURE_CUBE_MAP),it.__version=O.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function ut(T,b,C,N,O,it){const lt=r.convert(C.format,C.colorSpace),V=r.convert(C.type),K=_(C.internalFormat,lt,V,C.normalized,C.colorSpace),xt=n.get(b),Ft=n.get(C);if(Ft.__renderTarget=b,!xt.__hasExternalTextures){const H=Math.max(1,b.width>>it),$=Math.max(1,b.height>>it);O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?e.texImage3D(O,it,K,H,$,b.depth,0,lt,V,null):e.texImage2D(O,it,K,H,$,0,lt,V,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),vt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,N,O,Ft.__webglTexture,0,W(b)):(O===s.TEXTURE_2D||O>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,N,O,Ft.__webglTexture,it),e.bindFramebuffer(s.FRAMEBUFFER,null)}function re(T,b,C){if(s.bindRenderbuffer(s.RENDERBUFFER,T),b.depthBuffer){const N=b.depthTexture,O=N&&N.isDepthTexture?N.type:null,it=w(b.stencilBuffer,O),lt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;vt(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,W(b),it,b.width,b.height):C?s.renderbufferStorageMultisample(s.RENDERBUFFER,W(b),it,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,it,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,T)}else{const N=b.textures;for(let O=0;O<N.length;O++){const it=N[O],lt=r.convert(it.format,it.colorSpace),V=r.convert(it.type),K=_(it.internalFormat,lt,V,it.normalized,it.colorSpace);vt(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,W(b),K,b.width,b.height):C?s.renderbufferStorageMultisample(s.RENDERBUFFER,W(b),K,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,K,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Yt(T,b,C){const N=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const O=n.get(b.depthTexture);if(O.__renderTarget=b,(!O.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),N){if(O.__webglInit===void 0&&(O.__webglInit=!0,b.depthTexture.addEventListener("dispose",E)),O.__webglTexture===void 0){O.__webglTexture=s.createTexture(),e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture),zt(s.TEXTURE_CUBE_MAP,b.depthTexture);const xt=r.convert(b.depthTexture.format),Ft=r.convert(b.depthTexture.type);let H;b.depthTexture.format===Ai?H=s.DEPTH_COMPONENT24:b.depthTexture.format===ss&&(H=s.DEPTH24_STENCIL8);for(let $=0;$<6;$++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,H,b.width,b.height,0,xt,Ft,null)}}else dt(b.depthTexture,0);const it=O.__webglTexture,lt=W(b),V=N?s.TEXTURE_CUBE_MAP_POSITIVE_X+C:s.TEXTURE_2D,K=b.depthTexture.format===ss?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ai)vt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,V,it,0,lt):s.framebufferTexture2D(s.FRAMEBUFFER,K,V,it,0);else if(b.depthTexture.format===ss)vt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,V,it,0,lt):s.framebufferTexture2D(s.FRAMEBUFFER,K,V,it,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wt(T){const b=n.get(T),C=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){const N=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),N){const O=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,N.removeEventListener("dispose",O)};N.addEventListener("dispose",O),b.__depthDisposeCallback=O}b.__boundDepthTexture=N}if(T.depthTexture&&!b.__autoAllocateDepthBuffer)if(C)for(let N=0;N<6;N++)Yt(b.__webglFramebuffer[N],T,N);else{const N=T.texture.mipmaps;N&&N.length>0?Yt(b.__webglFramebuffer[0],T,0):Yt(b.__webglFramebuffer,T,0)}else if(C){b.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[N]),b.__webglDepthbuffer[N]===void 0)b.__webglDepthbuffer[N]=s.createRenderbuffer(),re(b.__webglDepthbuffer[N],T,!1);else{const O=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=b.__webglDepthbuffer[N];s.bindRenderbuffer(s.RENDERBUFFER,it),s.framebufferRenderbuffer(s.FRAMEBUFFER,O,s.RENDERBUFFER,it)}}else{const N=T.texture.mipmaps;if(N&&N.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),re(b.__webglDepthbuffer,T,!1);else{const O=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,it),s.framebufferRenderbuffer(s.FRAMEBUFFER,O,s.RENDERBUFFER,it)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Lt(T,b,C){const N=n.get(T);b!==void 0&&ut(N.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),C!==void 0&&wt(T)}function Ut(T){const b=T.texture,C=n.get(T),N=n.get(b);T.addEventListener("dispose",y);const O=T.textures,it=T.isWebGLCubeRenderTarget===!0,lt=O.length>1;if(lt||(N.__webglTexture===void 0&&(N.__webglTexture=s.createTexture()),N.__version=b.version,a.memory.textures++),it){C.__webglFramebuffer=[];for(let V=0;V<6;V++)if(b.mipmaps&&b.mipmaps.length>0){C.__webglFramebuffer[V]=[];for(let K=0;K<b.mipmaps.length;K++)C.__webglFramebuffer[V][K]=s.createFramebuffer()}else C.__webglFramebuffer[V]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){C.__webglFramebuffer=[];for(let V=0;V<b.mipmaps.length;V++)C.__webglFramebuffer[V]=s.createFramebuffer()}else C.__webglFramebuffer=s.createFramebuffer();if(lt)for(let V=0,K=O.length;V<K;V++){const xt=n.get(O[V]);xt.__webglTexture===void 0&&(xt.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&vt(T)===!1){C.__webglMultisampledFramebuffer=s.createFramebuffer(),C.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let V=0;V<O.length;V++){const K=O[V];C.__webglColorRenderbuffer[V]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,C.__webglColorRenderbuffer[V]);const xt=r.convert(K.format,K.colorSpace),Ft=r.convert(K.type),H=_(K.internalFormat,xt,Ft,K.normalized,K.colorSpace,T.isXRRenderTarget===!0),$=W(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,H,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+V,s.RENDERBUFFER,C.__webglColorRenderbuffer[V])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(C.__webglDepthRenderbuffer=s.createRenderbuffer(),re(C.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(it){e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture),zt(s.TEXTURE_CUBE_MAP,b);for(let V=0;V<6;V++)if(b.mipmaps&&b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)ut(C.__webglFramebuffer[V][K],T,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+V,K);else ut(C.__webglFramebuffer[V],T,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);m(b)&&v(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(lt){for(let V=0,K=O.length;V<K;V++){const xt=O[V],Ft=n.get(xt);let H=s.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(H=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(H,Ft.__webglTexture),zt(H,xt),ut(C.__webglFramebuffer,T,xt,s.COLOR_ATTACHMENT0+V,H,0),m(xt)&&v(H)}e.unbindTexture()}else{let V=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(V=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(V,N.__webglTexture),zt(V,b),b.mipmaps&&b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)ut(C.__webglFramebuffer[K],T,b,s.COLOR_ATTACHMENT0,V,K);else ut(C.__webglFramebuffer,T,b,s.COLOR_ATTACHMENT0,V,0);m(b)&&v(V),e.unbindTexture()}T.depthBuffer&&wt(T)}function Ht(T){const b=T.textures;for(let C=0,N=b.length;C<N;C++){const O=b[C];if(m(O)){const it=M(T),lt=n.get(O).__webglTexture;e.bindTexture(it,lt),v(it),e.unbindTexture()}}}const Wt=[],G=[];function Y(T){if(T.samples>0){if(vt(T)===!1){const b=T.textures,C=T.width,N=T.height;let O=s.COLOR_BUFFER_BIT;const it=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=n.get(T),V=b.length>1;if(V)for(let xt=0;xt<b.length;xt++)e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer);const K=T.texture.mipmaps;K&&K.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let xt=0;xt<b.length;xt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(O|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(O|=s.STENCIL_BUFFER_BIT)),V){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,lt.__webglColorRenderbuffer[xt]);const Ft=n.get(b[xt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ft,0)}s.blitFramebuffer(0,0,C,N,0,0,C,N,O,s.NEAREST),l===!0&&(Wt.length=0,G.length=0,Wt.push(s.COLOR_ATTACHMENT0+xt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Wt.push(it),G.push(it),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,G)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),V)for(let xt=0;xt<b.length;xt++){e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,lt.__webglColorRenderbuffer[xt]);const Ft=n.get(b[xt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,Ft,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const b=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function W(T){return Math.min(i.maxSamples,T.samples)}function vt(T){const b=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function z(T){const b=a.render.frame;h.get(T)!==b&&(h.set(T,b),T.update())}function tt(T,b){const C=T.colorSpace,N=T.format,O=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||C!==ba&&C!==Gi&&(Me.getTransfer(C)===Ce?(N!==En||O!==Tn)&&ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):be("WebGLTextures: Unsupported texture color space:",C)),b}function bt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=q,this.getTextureUnits=nt,this.setTextureUnits=X,this.setTexture2D=dt,this.setTexture2DArray=gt,this.setTexture3D=St,this.setTextureCube=Rt,this.rebindTextures=Lt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=Ht,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=vt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function kg(s,t){function e(n,i=Gi){let r;const a=Me.getTransfer(i);if(n===Tn)return s.UNSIGNED_BYTE;if(n===Ll)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===qh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Xh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gh)return s.BYTE;if(n===Wh)return s.SHORT;if(n===Mr)return s.UNSIGNED_SHORT;if(n===Il)return s.INT;if(n===kn)return s.UNSIGNED_INT;if(n===Nn)return s.FLOAT;if(n===gn)return s.HALF_FLOAT;if(n===$h)return s.ALPHA;if(n===Yh)return s.RGB;if(n===En)return s.RGBA;if(n===Ai)return s.DEPTH_COMPONENT;if(n===ss)return s.DEPTH_STENCIL;if(n===Rr)return s.RED;if(n===Ia)return s.RED_INTEGER;if(n===cs)return s.RG;if(n===Ul)return s.RG_INTEGER;if(n===Nl)return s.RGBA_INTEGER;if(n===ua||n===fa||n===da||n===pa)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vo||n===Ho||n===Go||n===Wo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qo||n===Xo||n===$o||n===Yo||n===Zo||n===Ma||n===Ko)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qo||n===Xo)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$o)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yo)return r.COMPRESSED_R11_EAC;if(n===Zo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ma)return r.COMPRESSED_RG11_EAC;if(n===Ko)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Jo||n===Qo||n===jo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===il)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===al)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ol)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ll)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ul||n===fl||n===dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ul)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pl||n===ml||n===ya||n===gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Vg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hg=`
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

}`;class Gg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new iu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ae({vertexShader:Vg,fragmentShader:Hg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new He(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Wg extends ps{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const x=typeof XRWebGLBinding<"u",p=new Gg,m={},v=e.getContextAttributes();let M=null,_=null;const w=[],S=[],E=new Bt;let y=null;const A=new Pn;A.viewport=new Fe;const I=new Pn;I.viewport=new Fe;const D=[A,I],F=new Jd;let q=null,nt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ht){let mt=w[ht];return mt===void 0&&(mt=new Ya,w[ht]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(ht){let mt=w[ht];return mt===void 0&&(mt=new Ya,w[ht]=mt),mt.getGripSpace()},this.getHand=function(ht){let mt=w[ht];return mt===void 0&&(mt=new Ya,w[ht]=mt),mt.getHandSpace()};function X(ht){const mt=S.indexOf(ht.inputSource);if(mt===-1)return;const Pt=w[mt];Pt!==void 0&&(Pt.update(ht.inputSource,ht.frame,c||a),Pt.dispatchEvent({type:ht.type,data:ht.inputSource}))}function J(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",J),i.removeEventListener("inputsourceschange",k);for(let ht=0;ht<w.length;ht++){const mt=S[ht];mt!==null&&(S[ht]=null,w[ht].disconnect(mt))}q=null,nt=null,p.reset();for(const ht in m)delete m[ht];t.setRenderTarget(M),d=null,f=null,u=null,i=null,_=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ht){r=ht,n.isPresenting===!0&&ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ht){o=ht,n.isPresenting===!0&&ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ht){c=ht},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(ht){if(i=ht,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",J),i.addEventListener("inputsourceschange",k),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,Ot=null,Zt=null;v.depth&&(Zt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=v.stencil?ss:Ai,Ot=v.stencil?yr:kn);const ut={colorFormat:e.RGBA8,depthFormat:Zt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ut),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new an(f.textureWidth,f.textureHeight,{format:En,type:Tn,depthTexture:new hs(f.textureWidth,f.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Pt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,Pt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new an(d.framebufferWidth,d.framebufferHeight,{format:En,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),zt.setContext(i),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k(ht){for(let mt=0;mt<ht.removed.length;mt++){const Pt=ht.removed[mt],Ot=S.indexOf(Pt);Ot>=0&&(S[Ot]=null,w[Ot].disconnect(Pt))}for(let mt=0;mt<ht.added.length;mt++){const Pt=ht.added[mt];let Ot=S.indexOf(Pt);if(Ot===-1){for(let ut=0;ut<w.length;ut++)if(ut>=S.length){S.push(Pt),Ot=ut;break}else if(S[ut]===null){S[ut]=Pt,Ot=ut;break}if(Ot===-1)break}const Zt=w[Ot];Zt&&Zt.connect(Pt)}}const dt=new B,gt=new B;function St(ht,mt,Pt){dt.setFromMatrixPosition(mt.matrixWorld),gt.setFromMatrixPosition(Pt.matrixWorld);const Ot=dt.distanceTo(gt),Zt=mt.projectionMatrix.elements,ut=Pt.projectionMatrix.elements,re=Zt[14]/(Zt[10]-1),Yt=Zt[14]/(Zt[10]+1),wt=(Zt[9]+1)/Zt[5],Lt=(Zt[9]-1)/Zt[5],Ut=(Zt[8]-1)/Zt[0],Ht=(ut[8]+1)/ut[0],Wt=re*Ut,G=re*Ht,Y=Ot/(-Ut+Ht),W=Y*-Ut;if(mt.matrixWorld.decompose(ht.position,ht.quaternion,ht.scale),ht.translateX(W),ht.translateZ(Y),ht.matrixWorld.compose(ht.position,ht.quaternion,ht.scale),ht.matrixWorldInverse.copy(ht.matrixWorld).invert(),Zt[10]===-1)ht.projectionMatrix.copy(mt.projectionMatrix),ht.projectionMatrixInverse.copy(mt.projectionMatrixInverse);else{const vt=re+Y,z=Yt+Y,tt=Wt-W,bt=G+(Ot-W),T=wt*Yt/z*vt,b=Lt*Yt/z*vt;ht.projectionMatrix.makePerspective(tt,bt,T,b,vt,z),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert()}}function Rt(ht,mt){mt===null?ht.matrixWorld.copy(ht.matrix):ht.matrixWorld.multiplyMatrices(mt.matrixWorld,ht.matrix),ht.matrixWorldInverse.copy(ht.matrixWorld).invert()}this.updateCamera=function(ht){if(i===null)return;let mt=ht.near,Pt=ht.far;p.texture!==null&&(p.depthNear>0&&(mt=p.depthNear),p.depthFar>0&&(Pt=p.depthFar)),F.near=I.near=A.near=mt,F.far=I.far=A.far=Pt,(q!==F.near||nt!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),q=F.near,nt=F.far),F.layers.mask=ht.layers.mask|6,A.layers.mask=F.layers.mask&-5,I.layers.mask=F.layers.mask&-3;const Ot=ht.parent,Zt=F.cameras;Rt(F,Ot);for(let ut=0;ut<Zt.length;ut++)Rt(Zt[ut],Ot);Zt.length===2?St(F,A,I):F.projectionMatrix.copy(A.projectionMatrix),It(ht,F,Ot)};function It(ht,mt,Pt){Pt===null?ht.matrix.copy(mt.matrixWorld):(ht.matrix.copy(Pt.matrixWorld),ht.matrix.invert(),ht.matrix.multiply(mt.matrixWorld)),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.updateMatrixWorld(!0),ht.projectionMatrix.copy(mt.projectionMatrix),ht.projectionMatrixInverse.copy(mt.projectionMatrixInverse),ht.isPerspectiveCamera&&(ht.fov=Ta*2*Math.atan(1/ht.projectionMatrix.elements[5]),ht.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(ht){l=ht,f!==null&&(f.fixedFoveation=ht),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ht)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(ht){return m[ht]};let $t=null;function At(ht,mt){if(h=mt.getViewerPose(c||a),g=mt,h!==null){const Pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Ot=!1;Pt.length!==F.cameras.length&&(F.cameras.length=0,Ot=!0);for(let Yt=0;Yt<Pt.length;Yt++){const wt=Pt[Yt];let Lt=null;if(d!==null)Lt=d.getViewport(wt);else{const Ht=u.getViewSubImage(f,wt);Lt=Ht.viewport,Yt===0&&(t.setRenderTargetTextures(_,Ht.colorTexture,Ht.depthStencilTexture),t.setRenderTarget(_))}let Ut=D[Yt];Ut===void 0&&(Ut=new Pn,Ut.layers.enable(Yt),Ut.viewport=new Fe,D[Yt]=Ut),Ut.matrix.fromArray(wt.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(wt.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),Yt===0&&(F.matrix.copy(Ut.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ot===!0&&F.cameras.push(Ut)}const Zt=i.enabledFeatures;if(Zt&&Zt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const Yt=u.getDepthInformation(Pt[0]);Yt&&Yt.isValid&&Yt.texture&&p.init(Yt,i.renderState)}if(Zt&&Zt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Yt=0;Yt<Pt.length;Yt++){const wt=Pt[Yt].camera;if(wt){let Lt=m[wt];Lt||(Lt=new iu,m[wt]=Lt);const Ut=u.getCameraImage(wt);Lt.sourceTexture=Ut}}}}for(let Pt=0;Pt<w.length;Pt++){const Ot=S[Pt],Zt=w[Pt];Ot!==null&&Zt!==void 0&&Zt.update(Ot,mt,c||a)}$t&&$t(ht,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),g=null}const zt=new _u;zt.setAnimationLoop(At),this.setAnimationLoop=function(ht){$t=ht},this.dispose=function(){}}}const qg=new he,Eu=new me;Eu.set(-1,0,0,0,1,0,0,0,1);function Xg(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,fu(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,v,M,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===mn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===mn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const v=t.get(m),M=v.envMap,_=v.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(qg.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Eu),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function $g(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,w){const S=w.program;n.uniformBlockBinding(_,S)}function c(_,w){let S=i[_.id];S===void 0&&(p(_),S=h(_),i[_.id]=S,_.addEventListener("dispose",v));const E=w.program;n.updateUBOMapping(_,E);const y=t.render.frame;r[_.id]!==y&&(f(_),r[_.id]=y)}function h(_){const w=u();_.__bindingPointIndex=w;const S=s.createBuffer(),E=_.__size,y=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,E,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,S),S}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return be("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const w=i[_.id],S=_.uniforms,E=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let y=0,A=S.length;y<A;y++){const I=S[y];if(Array.isArray(I))for(let D=0,F=I.length;D<F;D++)d(I[D],y,D,E);else d(I,y,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(_,w,S,E){if(x(_,w,S,E)===!0){const y=_.__offset,A=_.value;if(Array.isArray(A)){let I=0;for(let D=0;D<A.length;D++){const F=A[D],q=m(F);g(F,_.__data,I),typeof F!="number"&&typeof F!="boolean"&&!F.isMatrix3&&!ArrayBuffer.isView(F)&&(I+=q.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(A,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,y,_.__data)}}function g(_,w,S){typeof _=="number"||typeof _=="boolean"?w[0]=_:_.isMatrix3?(w[0]=_.elements[0],w[1]=_.elements[1],w[2]=_.elements[2],w[3]=0,w[4]=_.elements[3],w[5]=_.elements[4],w[6]=_.elements[5],w[7]=0,w[8]=_.elements[6],w[9]=_.elements[7],w[10]=_.elements[8],w[11]=0):ArrayBuffer.isView(_)?w.set(new _.constructor(_.buffer,_.byteOffset,w.length)):_.toArray(w,S)}function x(_,w,S,E){const y=_.value,A=w+"_"+S;if(E[A]===void 0)return typeof y=="number"||typeof y=="boolean"?E[A]=y:ArrayBuffer.isView(y)?E[A]=y.slice():E[A]=y.clone(),!0;{const I=E[A];if(typeof y=="number"||typeof y=="boolean"){if(I!==y)return E[A]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(I.equals(y)===!1)return I.copy(y),!0}}return!1}function p(_){const w=_.uniforms;let S=0;const E=16;for(let A=0,I=w.length;A<I;A++){const D=Array.isArray(w[A])?w[A]:[w[A]];for(let F=0,q=D.length;F<q;F++){const nt=D[F],X=Array.isArray(nt.value)?nt.value:[nt.value];for(let J=0,k=X.length;J<k;J++){const dt=X[J],gt=m(dt),St=S%E,Rt=St%gt.boundary,It=St+Rt;S+=Rt,It!==0&&E-It<gt.storage&&(S+=E-It),nt.__data=new Float32Array(gt.storage/Float32Array.BYTES_PER_ELEMENT),nt.__offset=S,S+=gt.storage}}}const y=S%E;return y>0&&(S+=E-y),_.__size=S,_.__cache={},this}function m(_){const w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=48,w.storage=48):_.isMatrix4?(w.boundary=64,w.storage=64):_.isTexture?ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):ce("WebGLRenderer: Unsupported uniform value type.",_),w}function v(_){const w=_.target;w.removeEventListener("dispose",v);const S=a.indexOf(w.__bindingPointIndex);a.splice(S,1),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function M(){for(const _ in i)s.deleteBuffer(i[_]);a=[],i={},r={}}return{bind:l,update:c,dispose:M}}const Yg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ni=null;function Zg(){return ni===null&&(ni=new Kn(Yg,16,16,cs,gn),ni.name="DFG_LUT",ni.minFilter=Ze,ni.magFilter=Ze,ni.wrapS=oi,ni.wrapT=oi,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}class Kg{constructor(t={}){const{canvas:e=gf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Tn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const x=d,p=new Set([Nl,Ul,Ia]),m=new Set([Tn,kn,Mr,yr,Ll,Dl]),v=new Uint32Array(4),M=new Int32Array(4),_=new B;let w=null,S=null;const E=[],y=[];let A=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let D=!1,F=null,q=null,nt=null,X=null;this._outputColorSpace=Re;let J=0,k=0,dt=null,gt=-1,St=null;const Rt=new Fe,It=new Fe;let $t=null;const At=new Kt(0);let zt=0,ht=e.width,mt=e.height,Pt=1,Ot=null,Zt=null;const ut=new Fe(0,0,ht,mt),re=new Fe(0,0,ht,mt);let Yt=!1;const wt=new Yi;let Lt=!1,Ut=!1;const Ht=new he,Wt=new B,G=new Fe,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let W=!1;function vt(){return dt===null?Pt:1}let z=n;function tt(L,ot){return e.getContext(L,ot)}try{const L={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Pl}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",ie,!1),e.addEventListener("webglcontextcreationerror",se,!1),z===null){const ot="webgl2";if(z=tt(ot,L),z===null)throw tt(ot)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(L){throw be("WebGLRenderer: "+L.message),L}let bt,T,b,C,N,O,it,lt,V,K,xt,Ft,H,$,Q,at,ct,P,Z,j,Et,Ct,st;function kt(){bt=new Zm(z),bt.init(),Et=new kg(z,bt),T=new Vm(z,bt,t,Et),b=new Og(z,bt),T.reversedDepthBuffer&&f&&b.buffers.depth.setReversed(!0),q=z.createFramebuffer(),nt=z.createFramebuffer(),X=z.createFramebuffer(),C=new Qm(z),N=new wg,O=new Bg(z,bt,b,N,T,Et,C),it=new Ym(I),lt=new n0(z),Ct=new Bm(z,lt),V=new Km(z,lt,C,Ct),K=new t1(z,V,lt,Ct,C),P=new jm(z,T,O),Q=new Hm(N),xt=new Sg(I,it,bt,T,Ct,Q),Ft=new Xg(I,N),H=new Eg,$=new Lg(bt),ct=new Om(I,it,b,K,g,l),at=new zg(I,K,T),st=new $g(z,C,T,b),Z=new km(z,bt,C),j=new Jm(z,bt,C),C.programs=xt.programs,I.capabilities=T,I.extensions=bt,I.properties=N,I.renderLists=H,I.shadowMap=at,I.state=b,I.info=C}kt(),x!==Tn&&(A=new n1(x,e.width,e.height,o,i,r));const Mt=new Wg(I,z);this.xr=Mt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const L=bt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=bt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return Pt},this.setPixelRatio=function(L){L!==void 0&&(Pt=L,this.setSize(ht,mt,!1))},this.getSize=function(L){return L.set(ht,mt)},this.setSize=function(L,ot,_t=!0){if(Mt.isPresenting){ce("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=L,mt=ot,e.width=Math.floor(L*Pt),e.height=Math.floor(ot*Pt),_t===!0&&(e.style.width=L+"px",e.style.height=ot+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,L,ot)},this.getDrawingBufferSize=function(L){return L.set(ht*Pt,mt*Pt).floor()},this.setDrawingBufferSize=function(L,ot,_t){ht=L,mt=ot,Pt=_t,e.width=Math.floor(L*_t),e.height=Math.floor(ot*_t),this.setViewport(0,0,L,ot)},this.setEffects=function(L){if(x===Tn){be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let ot=0;ot<L.length;ot++)if(L[ot].isOutputPass===!0){ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(Rt)},this.getViewport=function(L){return L.copy(ut)},this.setViewport=function(L,ot,_t,R){L.isVector4?ut.set(L.x,L.y,L.z,L.w):ut.set(L,ot,_t,R),b.viewport(Rt.copy(ut).multiplyScalar(Pt).round())},this.getScissor=function(L){return L.copy(re)},this.setScissor=function(L,ot,_t,R){L.isVector4?re.set(L.x,L.y,L.z,L.w):re.set(L,ot,_t,R),b.scissor(It.copy(re).multiplyScalar(Pt).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(L){b.setScissorTest(Yt=L)},this.setOpaqueSort=function(L){Ot=L},this.setTransparentSort=function(L){Zt=L},this.getClearColor=function(L){return L.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor(...arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha(...arguments)},this.clear=function(L=!0,ot=!0,_t=!0){let R=0;if(L){let U=!1;if(dt!==null){const rt=dt.texture.format;U=p.has(rt)}if(U){const rt=dt.texture.type,et=m.has(rt),ft=ct.getClearColor(),yt=ct.getClearAlpha(),Tt=ft.r,Dt=ft.g,Qt=ft.b;et?(v[0]=Tt,v[1]=Dt,v[2]=Qt,v[3]=yt,z.clearBufferuiv(z.COLOR,0,v)):(M[0]=Tt,M[1]=Dt,M[2]=Qt,M[3]=yt,z.clearBufferiv(z.COLOR,0,M))}else R|=z.COLOR_BUFFER_BIT}ot&&(R|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),_t&&(R|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R!==0&&z.clear(R)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),F=L},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",se,!1),ct.dispose(),H.dispose(),$.dispose(),N.dispose(),it.dispose(),K.dispose(),Ct.dispose(),st.dispose(),xt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",jn),Mt.removeEventListener("sessionend",Ir),mi.stop()};function Jt(L){L.preventDefault(),wa("WebGLRenderer: Context Lost."),D=!0}function ie(){wa("WebGLRenderer: Context Restored."),D=!1;const L=C.autoReset,ot=at.enabled,_t=at.autoUpdate,R=at.needsUpdate,U=at.type;kt(),C.autoReset=L,at.enabled=ot,at.autoUpdate=_t,at.needsUpdate=R,at.type=U}function se(L){be("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function De(L){const ot=L.target;ot.removeEventListener("dispose",De),Ke(ot)}function Ke(L){An(L),N.remove(L)}function An(L){const ot=N.get(L).programs;ot!==void 0&&(ot.forEach(function(_t){xt.releaseProgram(_t)}),L.isShaderMaterial&&xt.releaseShaderCache(L))}this.renderBufferDirect=function(L,ot,_t,R,U,rt){ot===null&&(ot=Y);const et=U.isMesh&&U.matrixWorld.determinantAffine()<0,ft=za(L,ot,_t,R,U);b.setMaterial(R,et);let yt=_t.index,Tt=1;if(R.wireframe===!0){if(yt=V.getWireframeAttribute(_t),yt===void 0)return;Tt=2}const Dt=_t.drawRange,Qt=_t.attributes.position;let Gt=Dt.start*Tt,Nt=(Dt.start+Dt.count)*Tt;rt!==null&&(Gt=Math.max(Gt,rt.start*Tt),Nt=Math.min(Nt,(rt.start+rt.count)*Tt)),yt!==null?(Gt=Math.max(Gt,0),Nt=Math.min(Nt,yt.count)):Qt!=null&&(Gt=Math.max(Gt,0),Nt=Math.min(Nt,Qt.count));const le=Nt-Gt;if(le<0||le===1/0)return;Ct.setup(U,R,ft,_t,yt);let jt,ee=Z;if(yt!==null&&(jt=lt.get(yt),ee=j,ee.setIndex(jt)),U.isMesh)R.wireframe===!0?(b.setLineWidth(R.wireframeLinewidth*vt()),ee.setMode(z.LINES)):ee.setMode(z.TRIANGLES);else if(U.isLine){let we=R.linewidth;we===void 0&&(we=1),b.setLineWidth(we*vt()),U.isLineSegments?ee.setMode(z.LINES):U.isLineLoop?ee.setMode(z.LINE_LOOP):ee.setMode(z.LINE_STRIP)}else U.isPoints?ee.setMode(z.POINTS):U.isSprite&&ee.setMode(z.TRIANGLES);if(U.isBatchedMesh)if(bt.get("WEBGL_multi_draw"))ee.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const we=U._multiDrawStarts,qt=U._multiDrawCounts,Be=U._multiDrawCount,ye=yt?lt.get(yt).bytesPerElement:1,yn=N.get(R).currentProgram.getUniforms();for(let ti=0;ti<Be;ti++)yn.setValue(z,"_gl_DrawID",ti),ee.render(we[ti]/ye,qt[ti])}else if(U.isInstancedMesh)ee.renderInstances(Gt,le,U.count);else if(_t.isInstancedBufferGeometry){const we=_t._maxInstanceCount!==void 0?_t._maxInstanceCount:1/0,qt=Math.min(_t.instanceCount,we);ee.renderInstances(Gt,le,qt)}else ee.render(Gt,le)};function sn(L,ot,_t){L.transparent===!0&&L.side===Te&&L.forceSinglePass===!1?(L.side=mn,L.needsUpdate=!0,Ci(L,ot,_t),L.side=$i,L.needsUpdate=!0,Ci(L,ot,_t),L.side=Te):Ci(L,ot,_t)}this.compile=function(L,ot,_t=null){_t===null&&(_t=L),S=$.get(_t),S.init(ot),y.push(S),_t.traverseVisible(function(U){U.isLight&&U.layers.test(ot.layers)&&(S.pushLight(U),U.castShadow&&S.pushShadow(U))}),L!==_t&&L.traverseVisible(function(U){U.isLight&&U.layers.test(ot.layers)&&(S.pushLight(U),U.castShadow&&S.pushShadow(U))}),S.setupLights();const R=new Set;return L.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const rt=U.material;if(rt)if(Array.isArray(rt))for(let et=0;et<rt.length;et++){const ft=rt[et];sn(ft,_t,U),R.add(ft)}else sn(rt,_t,U),R.add(rt)}),S=y.pop(),R},this.compileAsync=function(L,ot,_t=null){const R=this.compile(L,ot,_t);return new Promise(U=>{function rt(){if(R.forEach(function(et){N.get(et).currentProgram.isReady()&&R.delete(et)}),R.size===0){U(L);return}setTimeout(rt,10)}bt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let Qe=null;function In(L){Qe&&Qe(L)}function jn(){mi.stop()}function Ir(){mi.start()}const mi=new _u;mi.setAnimationLoop(In),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(L){Qe=L,Mt.setAnimationLoop(L),L===null?mi.stop():mi.start()},Mt.addEventListener("sessionstart",jn),Mt.addEventListener("sessionend",Ir),this.render=function(L,ot){if(ot!==void 0&&ot.isCamera!==!0){be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(L,ot);const _t=Mt.enabled===!0&&Mt.isPresenting===!0,R=A!==null&&(dt===null||_t)&&A.begin(I,dt);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ot.parent===null&&ot.matrixWorldAutoUpdate===!0&&ot.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(ot),ot=Mt.getCamera()),L.isScene===!0&&L.onBeforeRender(I,L,ot,dt),S=$.get(L,y.length),S.init(ot),S.state.textureUnits=O.getTextureUnits(),y.push(S),Ht.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),wt.setFromProjectionMatrix(Ht,Yn,ot.reversedDepth),Ut=this.localClippingEnabled,Lt=Q.init(this.clippingPlanes,Ut),w=H.get(L,E.length),w.init(),E.push(w),Mt.enabled===!0&&Mt.isPresenting===!0){const et=I.xr.getDepthSensingMesh();et!==null&&Ks(et,ot,-1/0,I.sortObjects)}Ks(L,ot,0,I.sortObjects),w.finish(),I.sortObjects===!0&&w.sort(Ot,Zt,ot.reversedDepth),W=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,W&&ct.addToRenderList(w,L),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Lt===!0&&Q.beginShadows();const U=S.state.shadowsArray;if(at.render(U,L,ot),Lt===!0&&Q.endShadows(),(R&&A.hasRenderPass())===!1){const et=w.opaque,ft=w.transmissive;if(S.setupLights(),ot.isArrayCamera){const yt=ot.cameras;if(ft.length>0)for(let Tt=0,Dt=yt.length;Tt<Dt;Tt++){const Qt=yt[Tt];Lr(et,ft,L,Qt)}W&&ct.render(L);for(let Tt=0,Dt=yt.length;Tt<Dt;Tt++){const Qt=yt[Tt];Fn(w,L,Qt,Qt.viewport)}}else ft.length>0&&Lr(et,ft,L,ot),W&&ct.render(L),Fn(w,L,ot)}dt!==null&&k===0&&(O.updateMultisampleRenderTarget(dt),O.updateRenderTargetMipmap(dt)),R&&A.end(I),L.isScene===!0&&L.onAfterRender(I,L,ot),Ct.resetDefaultState(),gt=-1,St=null,y.pop(),y.length>0?(S=y[y.length-1],O.setTextureUnits(S.state.textureUnits),Lt===!0&&Q.setGlobalState(I.clippingPlanes,S.state.camera)):S=null,E.pop(),E.length>0?w=E[E.length-1]:w=null,F!==null&&F.renderEnd()};function Ks(L,ot,_t,R){if(L.visible===!1)return;if(L.layers.test(ot.layers)){if(L.isGroup)_t=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(ot);else if(L.isLightProbeGrid)S.pushLightProbeGrid(L);else if(L.isLight)S.pushLight(L),L.castShadow&&S.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||wt.intersectsSprite(L)){R&&G.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Ht);const et=K.update(L),ft=L.material;ft.visible&&w.push(L,et,ft,_t,G.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||wt.intersectsObject(L))){const et=K.update(L),ft=L.material;if(R&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),G.copy(L.boundingSphere.center)):(et.boundingSphere===null&&et.computeBoundingSphere(),G.copy(et.boundingSphere.center)),G.applyMatrix4(L.matrixWorld).applyMatrix4(Ht)),Array.isArray(ft)){const yt=et.groups;for(let Tt=0,Dt=yt.length;Tt<Dt;Tt++){const Qt=yt[Tt],Gt=ft[Qt.materialIndex];Gt&&Gt.visible&&w.push(L,et,Gt,_t,G.z,Qt)}}else ft.visible&&w.push(L,et,ft,_t,G.z,null)}}const rt=L.children;for(let et=0,ft=rt.length;et<ft;et++)Ks(rt[et],ot,_t,R)}function Fn(L,ot,_t,R){const{opaque:U,transmissive:rt,transparent:et}=L;S.setupLightsView(_t),Lt===!0&&Q.setGlobalState(I.clippingPlanes,_t),R&&b.viewport(Rt.copy(R)),U.length>0&&ms(U,ot,_t),rt.length>0&&ms(rt,ot,_t),et.length>0&&ms(et,ot,_t),b.buffers.depth.setTest(!0),b.buffers.depth.setMask(!0),b.buffers.color.setMask(!0),b.setPolygonOffset(!1)}function Lr(L,ot,_t,R){if((_t.isScene===!0?_t.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[R.id]===void 0){const Gt=bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[R.id]=new an(1,1,{generateMipmaps:!0,type:Gt?gn:Tn,minFilter:Un,samples:Math.max(4,T.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Me.workingColorSpace})}const rt=S.state.transmissionRenderTarget[R.id],et=R.viewport||Rt;rt.setSize(et.z*I.transmissionResolutionScale,et.w*I.transmissionResolutionScale);const ft=I.getRenderTarget(),yt=I.getActiveCubeFace(),Tt=I.getActiveMipmapLevel();I.setRenderTarget(rt),I.getClearColor(At),zt=I.getClearAlpha(),zt<1&&I.setClearColor(16777215,.5),I.clear(),W&&ct.render(_t);const Dt=I.toneMapping;I.toneMapping=Zn;const Qt=R.viewport;if(R.viewport!==void 0&&(R.viewport=void 0),S.setupLightsView(R),Lt===!0&&Q.setGlobalState(I.clippingPlanes,R),ms(L,_t,R),O.updateMultisampleRenderTarget(rt),O.updateRenderTargetMipmap(rt),bt.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Nt=0,le=ot.length;Nt<le;Nt++){const jt=ot[Nt],{object:ee,geometry:we,material:qt,group:Be}=jt;if(qt.side===Te&&ee.layers.test(R.layers)){const ye=qt.side;qt.side=mn,qt.needsUpdate=!0,Dr(ee,_t,R,we,qt,Be),qt.side=ye,qt.needsUpdate=!0,Gt=!0}}Gt===!0&&(O.updateMultisampleRenderTarget(rt),O.updateRenderTargetMipmap(rt))}I.setRenderTarget(ft,yt,Tt),I.setClearColor(At,zt),Qt!==void 0&&(R.viewport=Qt),I.toneMapping=Dt}function ms(L,ot,_t){const R=ot.isScene===!0?ot.overrideMaterial:null;for(let U=0,rt=L.length;U<rt;U++){const et=L[U],{object:ft,geometry:yt,group:Tt}=et;let Dt=et.material;Dt.allowOverride===!0&&R!==null&&(Dt=R),ft.layers.test(_t.layers)&&Dr(ft,ot,_t,yt,Dt,Tt)}}function Dr(L,ot,_t,R,U,rt){L.onBeforeRender(I,ot,_t,R,U,rt),L.modelViewMatrix.multiplyMatrices(_t.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),U.onBeforeRender(I,ot,_t,R,L,rt),U.transparent===!0&&U.side===Te&&U.forceSinglePass===!1?(U.side=mn,U.needsUpdate=!0,I.renderBufferDirect(_t,ot,R,U,L,rt),U.side=$i,U.needsUpdate=!0,I.renderBufferDirect(_t,ot,R,U,L,rt),U.side=Te):I.renderBufferDirect(_t,ot,R,U,L,rt),L.onAfterRender(I,ot,_t,R,U,rt)}function Ci(L,ot,_t){ot.isScene!==!0&&(ot=Y);const R=N.get(L),U=S.state.lights,rt=S.state.shadowsArray,et=U.state.version,ft=xt.getParameters(L,U.state,rt,ot,_t,S.state.lightProbeGridArray),yt=xt.getProgramCacheKey(ft);let Tt=R.programs;R.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?ot.environment:null,R.fog=ot.fog;const Dt=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;R.envMap=it.get(L.envMap||R.environment,Dt),R.envMapRotation=R.environment!==null&&L.envMap===null?ot.environmentRotation:L.envMapRotation,Tt===void 0&&(L.addEventListener("dispose",De),Tt=new Map,R.programs=Tt);let Qt=Tt.get(yt);if(Qt!==void 0){if(R.currentProgram===Qt&&R.lightsStateVersion===et)return gs(L,ft),Qt}else ft.uniforms=xt.getUniforms(L),F!==null&&L.isNodeMaterial&&F.build(L,_t,ft),L.onBeforeCompile(ft,I),Qt=xt.acquireProgram(ft,yt),Tt.set(yt,Qt),R.uniforms=ft.uniforms;const Gt=R.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Gt.clippingPlanes=Q.uniform),gs(L,ft),R.needsLights=Qs(L),R.lightsStateVersion=et,R.needsLights&&(Gt.ambientLightColor.value=U.state.ambient,Gt.lightProbe.value=U.state.probe,Gt.directionalLights.value=U.state.directional,Gt.directionalLightShadows.value=U.state.directionalShadow,Gt.spotLights.value=U.state.spot,Gt.spotLightShadows.value=U.state.spotShadow,Gt.rectAreaLights.value=U.state.rectArea,Gt.ltc_1.value=U.state.rectAreaLTC1,Gt.ltc_2.value=U.state.rectAreaLTC2,Gt.pointLights.value=U.state.point,Gt.pointLightShadows.value=U.state.pointShadow,Gt.hemisphereLights.value=U.state.hemi,Gt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Gt.spotLightMatrix.value=U.state.spotLightMatrix,Gt.spotLightMap.value=U.state.spotLightMap,Gt.pointShadowMatrix.value=U.state.pointShadowMatrix),R.lightProbeGrid=S.state.lightProbeGridArray.length>0,R.currentProgram=Qt,R.uniformsList=null,Qt}function Js(L){if(L.uniformsList===null){const ot=L.currentProgram.getUniforms();L.uniformsList=ga.seqWithValue(ot.seq,L.uniforms)}return L.uniformsList}function gs(L,ot){const _t=N.get(L);_t.outputColorSpace=ot.outputColorSpace,_t.batching=ot.batching,_t.batchingColor=ot.batchingColor,_t.instancing=ot.instancing,_t.instancingColor=ot.instancingColor,_t.instancingMorph=ot.instancingMorph,_t.skinning=ot.skinning,_t.morphTargets=ot.morphTargets,_t.morphNormals=ot.morphNormals,_t.morphColors=ot.morphColors,_t.morphTargetsCount=ot.morphTargetsCount,_t.numClippingPlanes=ot.numClippingPlanes,_t.numIntersection=ot.numClipIntersection,_t.vertexAlphas=ot.vertexAlphas,_t.vertexTangents=ot.vertexTangents,_t.toneMapping=ot.toneMapping}function Fa(L,ot){if(L.length===0)return null;if(L.length===1)return L[0].texture!==null?L[0]:null;_.setFromMatrixPosition(ot.matrixWorld);for(let _t=0,R=L.length;_t<R;_t++){const U=L[_t];if(U.texture!==null&&U.boundingBox.containsPoint(_))return U}return null}function za(L,ot,_t,R,U){ot.isScene!==!0&&(ot=Y),O.resetTextureUnits();const rt=ot.fog,et=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?ot.environment:null,ft=dt===null?I.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:Me.workingColorSpace,yt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap,Tt=it.get(R.envMap||et,yt),Dt=R.vertexColors===!0&&!!_t.attributes.color&&_t.attributes.color.itemSize===4,Qt=!!_t.attributes.tangent&&(!!R.normalMap||R.anisotropy>0),Gt=!!_t.morphAttributes.position,Nt=!!_t.morphAttributes.normal,le=!!_t.morphAttributes.color;let jt=Zn;R.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(jt=I.toneMapping);const ee=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,we=ee!==void 0?ee.length:0,qt=N.get(R),Be=S.state.lights;if(Lt===!0&&(Ut===!0||L!==St)){const ze=L===St&&R.id===gt;Q.setState(R,L,ze)}let ye=!1;R.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Be.state.version||qt.outputColorSpace!==ft||U.isBatchedMesh&&qt.batching===!1||!U.isBatchedMesh&&qt.batching===!0||U.isBatchedMesh&&qt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&qt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&qt.instancing===!1||!U.isInstancedMesh&&qt.instancing===!0||U.isSkinnedMesh&&qt.skinning===!1||!U.isSkinnedMesh&&qt.skinning===!0||U.isInstancedMesh&&qt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&qt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&qt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&qt.instancingMorph===!1&&U.morphTexture!==null||qt.envMap!==Tt||R.fog===!0&&qt.fog!==rt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==Q.numPlanes||qt.numIntersection!==Q.numIntersection)||qt.vertexAlphas!==Dt||qt.vertexTangents!==Qt||qt.morphTargets!==Gt||qt.morphNormals!==Nt||qt.morphColors!==le||qt.toneMapping!==jt||qt.morphTargetsCount!==we||!!qt.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(ye=!0):(ye=!0,qt.__version=R.version);let yn=qt.currentProgram;ye===!0&&(yn=Ci(R,ot,U),F&&R.isNodeMaterial&&F.onUpdateProgram(R,yn,qt));let ti=!1,Ri=!1,xs=!1;const Ue=yn.getUniforms(),Je=qt.uniforms;if(b.useProgram(yn.program)&&(ti=!0,Ri=!0,xs=!0),R.id!==gt&&(gt=R.id,Ri=!0),qt.needsLights){const ze=Fa(S.state.lightProbeGridArray,U);qt.lightProbeGrid!==ze&&(qt.lightProbeGrid=ze,Ri=!0)}if(ti||St!==L){b.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Ue.setValue(z,"projectionMatrix",L.projectionMatrix),Ue.setValue(z,"viewMatrix",L.matrixWorldInverse);const Ii=Ue.map.cameraPosition;Ii!==void 0&&Ii.setValue(z,Wt.setFromMatrixPosition(L.matrixWorld)),T.logarithmicDepthBuffer&&Ue.setValue(z,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(R.isMeshPhongMaterial||R.isMeshToonMaterial||R.isMeshLambertMaterial||R.isMeshBasicMaterial||R.isMeshStandardMaterial||R.isShaderMaterial)&&Ue.setValue(z,"isOrthographic",L.isOrthographicCamera===!0),St!==L&&(St=L,Ri=!0,xs=!0)}if(qt.needsLights&&(Be.state.directionalShadowMap.length>0&&Ue.setValue(z,"directionalShadowMap",Be.state.directionalShadowMap,O),Be.state.spotShadowMap.length>0&&Ue.setValue(z,"spotShadowMap",Be.state.spotShadowMap,O),Be.state.pointShadowMap.length>0&&Ue.setValue(z,"pointShadowMap",Be.state.pointShadowMap,O)),U.isSkinnedMesh){Ue.setOptional(z,U,"bindMatrix"),Ue.setOptional(z,U,"bindMatrixInverse");const ze=U.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),Ue.setValue(z,"boneTexture",ze.boneTexture,O))}U.isBatchedMesh&&(Ue.setOptional(z,U,"batchingTexture"),Ue.setValue(z,"batchingTexture",U._matricesTexture,O),Ue.setOptional(z,U,"batchingIdTexture"),Ue.setValue(z,"batchingIdTexture",U._indirectTexture,O),Ue.setOptional(z,U,"batchingColorTexture"),U._colorsTexture!==null&&Ue.setValue(z,"batchingColorTexture",U._colorsTexture,O));const Pi=_t.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&P.update(U,_t,yn),(Ri||qt.receiveShadow!==U.receiveShadow)&&(qt.receiveShadow=U.receiveShadow,Ue.setValue(z,"receiveShadow",U.receiveShadow)),(R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial)&&R.envMap===null&&ot.environment!==null&&(Je.envMapIntensity.value=ot.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=Zg()),Ri){if(Ue.setValue(z,"toneMappingExposure",I.toneMappingExposure),qt.needsLights&&Ur(Je,xs),rt&&R.fog===!0&&Ft.refreshFogUniforms(Je,rt),Ft.refreshMaterialUniforms(Je,R,Pt,mt,S.state.transmissionRenderTarget[L.id]),qt.needsLights&&qt.lightProbeGrid){const ze=qt.lightProbeGrid;Je.probesSH.value=ze.texture,Je.probesMin.value.copy(ze.boundingBox.min),Je.probesMax.value.copy(ze.boundingBox.max),Je.probesResolution.value.copy(ze.resolution)}ga.upload(z,Js(qt),Je,O)}if(R.isShaderMaterial&&R.uniformsNeedUpdate===!0&&(ga.upload(z,Js(qt),Je,O),R.uniformsNeedUpdate=!1),R.isSpriteMaterial&&Ue.setValue(z,"center",U.center),Ue.setValue(z,"modelViewMatrix",U.modelViewMatrix),Ue.setValue(z,"normalMatrix",U.normalMatrix),Ue.setValue(z,"modelMatrix",U.matrixWorld),R.uniformsGroups!==void 0){const ze=R.uniformsGroups;for(let Ii=0,vs=ze.length;Ii<vs;Ii++){const Ql=ze[Ii];st.update(Ql,yn),st.bind(Ql,yn)}}return yn}function Ur(L,ot){L.ambientLightColor.needsUpdate=ot,L.lightProbe.needsUpdate=ot,L.directionalLights.needsUpdate=ot,L.directionalLightShadows.needsUpdate=ot,L.pointLights.needsUpdate=ot,L.pointLightShadows.needsUpdate=ot,L.spotLights.needsUpdate=ot,L.spotLightShadows.needsUpdate=ot,L.rectAreaLights.needsUpdate=ot,L.hemisphereLights.needsUpdate=ot}function Qs(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return dt},this.setRenderTargetTextures=function(L,ot,_t){const R=N.get(L);R.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,R.__autoAllocateDepthBuffer===!1&&(R.__useRenderToTexture=!1),N.get(L.texture).__webglTexture=ot,N.get(L.depthTexture).__webglTexture=R.__autoAllocateDepthBuffer?void 0:_t,R.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,ot){const _t=N.get(L);_t.__webglFramebuffer=ot,_t.__useDefaultFramebuffer=ot===void 0},this.setRenderTarget=function(L,ot=0,_t=0){dt=L,J=ot,k=_t;let R=null,U=!1,rt=!1;if(L){const ft=N.get(L);if(ft.__useDefaultFramebuffer!==void 0){b.bindFramebuffer(z.FRAMEBUFFER,ft.__webglFramebuffer),Rt.copy(L.viewport),It.copy(L.scissor),$t=L.scissorTest,b.viewport(Rt),b.scissor(It),b.setScissorTest($t),gt=-1;return}else if(ft.__webglFramebuffer===void 0)O.setupRenderTarget(L);else if(ft.__hasExternalTextures)O.rebindTextures(L,N.get(L.texture).__webglTexture,N.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Dt=L.depthTexture;if(ft.__boundDepthTexture!==Dt){if(Dt!==null&&N.has(Dt)&&(L.width!==Dt.image.width||L.height!==Dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(L)}}const yt=L.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(rt=!0);const Tt=N.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Tt[ot])?R=Tt[ot][_t]:R=Tt[ot],U=!0):L.samples>0&&O.useMultisampledRTT(L)===!1?R=N.get(L).__webglMultisampledFramebuffer:Array.isArray(Tt)?R=Tt[_t]:R=Tt,Rt.copy(L.viewport),It.copy(L.scissor),$t=L.scissorTest}else Rt.copy(ut).multiplyScalar(Pt).floor(),It.copy(re).multiplyScalar(Pt).floor(),$t=Yt;if(_t!==0&&(R=q),b.bindFramebuffer(z.FRAMEBUFFER,R)&&b.drawBuffers(L,R),b.viewport(Rt),b.scissor(It),b.setScissorTest($t),U){const ft=N.get(L.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ft.__webglTexture,_t)}else if(rt){const ft=ot;for(let yt=0;yt<L.textures.length;yt++){const Tt=N.get(L.textures[yt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+yt,Tt.__webglTexture,_t,ft)}}else if(L!==null&&_t!==0){const ft=N.get(L.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ft.__webglTexture,_t)}gt=-1},this.readRenderTargetPixels=function(L,ot,_t,R,U,rt,et,ft=0){if(!(L&&L.isWebGLRenderTarget)){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=N.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&et!==void 0&&(yt=yt[et]),yt){b.bindFramebuffer(z.FRAMEBUFFER,yt);try{const Tt=L.textures[ft],Dt=Tt.format,Qt=Tt.type;if(L.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ft),!T.textureFormatReadable(Dt)){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!T.textureTypeReadable(Qt)){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ot>=0&&ot<=L.width-R&&_t>=0&&_t<=L.height-U&&z.readPixels(ot,_t,R,U,Et.convert(Dt),Et.convert(Qt),rt)}finally{const Tt=dt!==null?N.get(dt).__webglFramebuffer:null;b.bindFramebuffer(z.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(L,ot,_t,R,U,rt,et,ft=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=N.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&et!==void 0&&(yt=yt[et]),yt)if(ot>=0&&ot<=L.width-R&&_t>=0&&_t<=L.height-U){b.bindFramebuffer(z.FRAMEBUFFER,yt);const Tt=L.textures[ft],Dt=Tt.format,Qt=Tt.type;if(L.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ft),!T.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!T.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Gt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Gt),z.bufferData(z.PIXEL_PACK_BUFFER,rt.byteLength,z.STREAM_READ),z.readPixels(ot,_t,R,U,Et.convert(Dt),Et.convert(Qt),0);const Nt=dt!==null?N.get(dt).__webglFramebuffer:null;b.bindFramebuffer(z.FRAMEBUFFER,Nt);const le=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await xf(z,le,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Gt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,rt),z.deleteBuffer(Gt),z.deleteSync(le),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,ot=null,_t=0){const R=Math.pow(2,-_t),U=Math.floor(L.image.width*R),rt=Math.floor(L.image.height*R),et=ot!==null?ot.x:0,ft=ot!==null?ot.y:0;O.setTexture2D(L,0),z.copyTexSubImage2D(z.TEXTURE_2D,_t,0,0,et,ft,U,rt),b.unbindTexture()},this.copyTextureToTexture=function(L,ot,_t=null,R=null,U=0,rt=0){let et,ft,yt,Tt,Dt,Qt,Gt,Nt,le;const jt=L.isCompressedTexture?L.mipmaps[rt]:L.image;if(_t!==null)et=_t.max.x-_t.min.x,ft=_t.max.y-_t.min.y,yt=_t.isBox3?_t.max.z-_t.min.z:1,Tt=_t.min.x,Dt=_t.min.y,Qt=_t.isBox3?_t.min.z:0;else{const Je=Math.pow(2,-U);et=Math.floor(jt.width*Je),ft=Math.floor(jt.height*Je),L.isDataArrayTexture?yt=jt.depth:L.isData3DTexture?yt=Math.floor(jt.depth*Je):yt=1,Tt=0,Dt=0,Qt=0}R!==null?(Gt=R.x,Nt=R.y,le=R.z):(Gt=0,Nt=0,le=0);const ee=Et.convert(ot.format),we=Et.convert(ot.type);let qt;ot.isData3DTexture?(O.setTexture3D(ot,0),qt=z.TEXTURE_3D):ot.isDataArrayTexture||ot.isCompressedArrayTexture?(O.setTexture2DArray(ot,0),qt=z.TEXTURE_2D_ARRAY):(O.setTexture2D(ot,0),qt=z.TEXTURE_2D),b.activeTexture(z.TEXTURE0),b.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,ot.flipY),b.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ot.premultiplyAlpha),b.pixelStorei(z.UNPACK_ALIGNMENT,ot.unpackAlignment);const Be=b.getParameter(z.UNPACK_ROW_LENGTH),ye=b.getParameter(z.UNPACK_IMAGE_HEIGHT),yn=b.getParameter(z.UNPACK_SKIP_PIXELS),ti=b.getParameter(z.UNPACK_SKIP_ROWS),Ri=b.getParameter(z.UNPACK_SKIP_IMAGES);b.pixelStorei(z.UNPACK_ROW_LENGTH,jt.width),b.pixelStorei(z.UNPACK_IMAGE_HEIGHT,jt.height),b.pixelStorei(z.UNPACK_SKIP_PIXELS,Tt),b.pixelStorei(z.UNPACK_SKIP_ROWS,Dt),b.pixelStorei(z.UNPACK_SKIP_IMAGES,Qt);const xs=L.isDataArrayTexture||L.isData3DTexture,Ue=ot.isDataArrayTexture||ot.isData3DTexture;if(L.isDepthTexture){const Je=N.get(L),Pi=N.get(ot),ze=N.get(Je.__renderTarget),Ii=N.get(Pi.__renderTarget);b.bindFramebuffer(z.READ_FRAMEBUFFER,ze.__webglFramebuffer),b.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ii.__webglFramebuffer);for(let vs=0;vs<yt;vs++)xs&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,N.get(L).__webglTexture,U,Qt+vs),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,N.get(ot).__webglTexture,rt,le+vs)),z.blitFramebuffer(Tt,Dt,et,ft,Gt,Nt,et,ft,z.DEPTH_BUFFER_BIT,z.NEAREST);b.bindFramebuffer(z.READ_FRAMEBUFFER,null),b.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(U!==0||L.isRenderTargetTexture||N.has(L)){const Je=N.get(L),Pi=N.get(ot);b.bindFramebuffer(z.READ_FRAMEBUFFER,nt),b.bindFramebuffer(z.DRAW_FRAMEBUFFER,X);for(let ze=0;ze<yt;ze++)xs?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Je.__webglTexture,U,Qt+ze):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Je.__webglTexture,U),Ue?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pi.__webglTexture,rt,le+ze):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Pi.__webglTexture,rt),U!==0?z.blitFramebuffer(Tt,Dt,et,ft,Gt,Nt,et,ft,z.COLOR_BUFFER_BIT,z.NEAREST):Ue?z.copyTexSubImage3D(qt,rt,Gt,Nt,le+ze,Tt,Dt,et,ft):z.copyTexSubImage2D(qt,rt,Gt,Nt,Tt,Dt,et,ft);b.bindFramebuffer(z.READ_FRAMEBUFFER,null),b.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ue?L.isDataTexture||L.isData3DTexture?z.texSubImage3D(qt,rt,Gt,Nt,le,et,ft,yt,ee,we,jt.data):ot.isCompressedArrayTexture?z.compressedTexSubImage3D(qt,rt,Gt,Nt,le,et,ft,yt,ee,jt.data):z.texSubImage3D(qt,rt,Gt,Nt,le,et,ft,yt,ee,we,jt):L.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,rt,Gt,Nt,et,ft,ee,we,jt.data):L.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,rt,Gt,Nt,jt.width,jt.height,ee,jt.data):z.texSubImage2D(z.TEXTURE_2D,rt,Gt,Nt,et,ft,ee,we,jt);b.pixelStorei(z.UNPACK_ROW_LENGTH,Be),b.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ye),b.pixelStorei(z.UNPACK_SKIP_PIXELS,yn),b.pixelStorei(z.UNPACK_SKIP_ROWS,ti),b.pixelStorei(z.UNPACK_SKIP_IMAGES,Ri),rt===0&&ot.generateMipmaps&&z.generateMipmap(qt),b.unbindTexture()},this.initRenderTarget=function(L){N.get(L).__webglFramebuffer===void 0&&O.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?O.setTextureCube(L,0):L.isData3DTexture?O.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?O.setTexture2DArray(L,0):O.setTexture2D(L,0),b.unbindTexture()},this.resetState=function(){J=0,k=0,dt=null,b.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}}function fi(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new xe;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=uh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);const g=uh(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function uh(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Se(a,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const x=h.getComponent(f,g);o.setComponent(f+u,g,x)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}const de=(s,t=0,e=1)=>s<t?t:s>e?e:s,fe=(s,t,e)=>s+(t-s)*e,Xn=(s,t,e)=>(e=de((e-s)/(t-s)),e*e*(3-2*e)),Rn=(s,t,e,n)=>fe(s,t,1-Math.exp(-e*n)),Si=(s,t)=>Math.atan2(Math.sin(s-t),Math.cos(s-t));function $e(s){let t=s>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function Jn(s){const t=s.length,e=[],n=[];for(let i=0;i<t-1;i++)e.push((s[i+1][1]-s[i][1])/(s[i+1][0]-s[i][0]));for(let i=0;i<t;i++)n.push(i===0?e[0]:i===t-1?e[t-2]:e[i-1]*e[i]<=0?0:2*e[i-1]*e[i]/(e[i-1]+e[i]));return i=>{if(i<=s[0][0])return s[0][1];if(i>=s[t-1][0])return s[t-1][1];let r=0;for(;i>s[r+1][0];)r++;const a=s[r+1][0]-s[r][0],o=(i-s[r][0])/a,l=o*o,c=l*o;return(2*c-3*l+1)*s[r][1]+(c-2*l+o)*a*n[r]+(-2*c+3*l)*s[r+1][1]+(c-l)*a*n[r+1]}}const li=s=>7*Xn(64,235,s)*(1-Xn(560,745,s)),Ve={x0:64,x1:745,z0:103.2,z1:141.8},Pr=matchMedia("(pointer: coarse)").matches||new URLSearchParams(location.search).has("touch"),xr="/labs/racer/";async function Zl(s){const t=await fetch(xr+s+".gz");if(!t.ok||/html/.test(t.headers.get("content-type")||""))throw new Error(s+" missing");const e=await t.arrayBuffer(),n=new Uint8Array(e,0,2);return n[0]===31&&n[1]===139?new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():e}const Xt={shop:0,sign:1,glassA:2,glassB:3,concA:4,concB:5,houseA:6,houseB:7,gate:8,parapet:9,roof:10,concrete:11,hazard:12,metro:13,tower:14,metal:15},Jg=32,pe=128,Ne=2048,Qg=["SATTI KARAHI","CHAI STOP","MARGALLA BOOKS","UNITY BANK","NAAN HOUSE","PHONE BAZAAR","CITY PHARMACY","CAPITAL TOWER","POTHOHAR SWEETS","TYRE POINT","KASHMIR SHAWLS","PINDI PULAO","HILL DENTAL","STAR TAILORS","FRESH JUICE","PHOTO COPY"],jg=[["#b3121d","#fff6d8"],["#0f5b34","#ffffff"],["#f2c417","#1a1a1a"],["#123f8c","#ffffff"],["#f4f1e8","#b3121d"],["#1c1d22","#ffc83d"],["#e8641b","#ffffff"],["#f4f1e8","#0f5b34"]];function tx(s,t=1){const e=()=>{const x=document.createElement("canvas");return x.width=x.height=Ne*t,x.getContext("2d").scale(t,t),x},n=e(),i=e(),r=n.getContext("2d"),a=i.getContext("2d"),o=$e(11);a.fillStyle="#000",a.fillRect(0,0,Ne,Ne);const l=()=>["#ffd9a0","#ffc67a","#ffe9c8","#cfe4ff","#fff3dc"][Math.floor(o()*5)],c=(x,p)=>{r.fillStyle=p,r.fillRect(0,x*pe,Ne,pe)},h=(x,p)=>{for(let m=0;m<2600;m++)r.fillStyle=`rgba(${o()<.5?"0,0,0":"255,255,255"},${o()*p})`,r.fillRect(o()*Ne,x*pe+o()*pe,1+o()*9,1+o()*5)},u=(x,p,m,v,M,_)=>{x.fillStyle=p,x.fillRect(m,v,M,_)},f=(x,p,m,v,M,_,w,S,E)=>{for(let y=0;y<Ne;y+=p)if(u(r,S,y+m-3,x*pe+v-3,M+6,_+6),u(r,E,y+m,x*pe+v,M,_),o()<w){const A=l(),I=a.createLinearGradient(0,x*pe+v,0,x*pe+v+_);I.addColorStop(0,A),I.addColorStop(1,"#5a4326"),a.globalAlpha=.35+o()*.65,a.fillStyle=I,a.fillRect(y+m,x*pe+v,M,_),o()<.5&&(a.globalAlpha=.65,u(a,"#000",y+m+o()*M*.7,x*pe+v,M*.25,_)),o()<.4&&(a.globalAlpha=.8,u(a,"#000",y+m+o()*M*.8,x*pe+v+_*.45,M*.16,_)),a.globalAlpha=1}};c(Xt.shop,"#30343a");for(let x=0;x<Ne;x+=128){const p=Xt.shop*pe,m=l();if(u(r,"#11151a",x+5,p+14,118,108),o()<.78){const v=a.createLinearGradient(0,p+14,0,p+122);v.addColorStop(0,"#fff6e2"),v.addColorStop(.4,m),v.addColorStop(1,"#6b4f2b"),a.fillStyle=v,a.fillRect(x+7,p+16,114,104),a.globalAlpha=.55;for(let M=0;M<26;M++)u(a,["#000","#7a2f2f","#2f5a7a","#3f6a3a"][M%4],x+9+o()*100,p+45+Math.floor(o()*4)*18,4+o()*12,13);a.globalAlpha=1,u(a,"#000",x+62,p+16,3,104)}else for(let v=0;v<13;v++)u(r,v%2?"#4b5058":"#3b4047",x+7,p+16+v*8,114,7)}c(Xt.sign,"#54514b"),Qg.forEach((x,p)=>{const m=Xt.sign*pe,v=p*128,[M,_]=jg[(p*5+(p>>3))%8],w=x.split(" ");u(r,"#2a2a2c",v+2,m+18,124,92),a.globalAlpha=.62;for(const S of[r,a])u(S,M,v+4,m+20,120,88),S.fillStyle=_,S.textAlign="center",S.font="800 26px Arial, sans-serif",w.forEach((E,y)=>S.fillText(E,v+64,m+(w.length>1?54+y*28:68),112)),S.globalAlpha*=.75,S.font="600 10px Arial, sans-serif",S.fillText(["Blue Area, Islamabad","Since 1987","Open till late","First floor"][p%4],v+64,m+100,110),S.globalAlpha=1});const d=(x,p,m,v)=>{const M=x*pe,_=Math.floor(o()*(v?7:5)),w="#0e151c",S=v?["#efe9dc","#4a3423","#dcdcdc"][Math.floor(o()*3)]:"#5d5b56",E=(I,D,F,q,nt)=>{u(r,"rgba(0,0,0,.3)",p+I-6,M+D-5,F+12,9),u(r,"#d9d3c6",p+I-8,M+D-11,F+16,6),u(r,S,p+I-3,M+D-3,F+6,q+6),u(r,w,p+I,M+D,F,q),o()<.55&&(r.globalAlpha=.5,u(r,["#a8977a","#8b8f96","#7c4a42","#6b7a5e"][Math.floor(o()*4)],p+I,M+D,F*(.2+o()*.35),q),r.globalAlpha=1);const X=o()<m,J=l();if(X){a.globalAlpha=.35+o()*.6;const k=a.createLinearGradient(0,M+D,0,M+D+q);k.addColorStop(0,J),k.addColorStop(1,"#5a4326"),a.fillStyle=k,a.fillRect(p+I,M+D,F,q),a.globalAlpha=1}for(let k=1;k<nt;k++)u(r,S,p+I+F*k/nt-1.2,M+D,2.4,q),u(a,"#000",p+I+F*k/nt-1.2,M+D,2.4,q);u(r,"#cfc8ba",p+I-6,M+D+q+3,F+12,4),u(r,"rgba(40,34,26,.16)",p+I-4,M+D+q+7,F*.3,26)},y=(I,D)=>{u(r,"rgba(0,0,0,.3)",p+I+2,M+D+3,28,20),u(r,"#dfe0de",p+I,M+D,27,19),r.fillStyle="#4d5154",r.beginPath(),r.arc(p+I+10,M+D+9.5,7.2,0,7),r.fill(),u(r,"rgba(60,48,34,.2)",p+I+20,M+D+19,2,40)},A=I=>{u(r,"rgba(0,0,0,.25)",p+I+3,M,3,pe),u(r,"#a9a49a",p+I,M,3.4,pe)};if(_===0)E(26,36,76,56,3);else if(_===1)E(14,38,40,50,2),E(74,38,40,50,2);else if(_===2)E(18,36,58,56,2),y(90,66);else if(_===3)E(38,30,52,64,2),A(8);else if(_===4)E(22,36,34,34,1),y(74,42),A(116);else if(_===5){u(r,"#8d4b34",p+12,M,104,pe);for(let I=0;I<pe;I+=5)u(r,"rgba(225,205,180,.28)",p+12,M+I,104,.9);for(let I=0;I<pe/5;I++)for(let D=I%2?6:0;D<104;D+=12)u(r,"rgba(225,205,180,.22)",p+12+D,M+I*5,.9,5);E(36,36,56,56,2)}else{E(34,22,60,92,3);for(let I=0;I<=100;I+=7)u(r,"#33363a",p+14+I,M+76,1.8,46);u(r,"#33363a",p+12,M+74,104,3.4),u(r,"#cfc8ba",p+8,M+121,112,7)}};c(Xt.glassA,"#1d2a38"),f(Xt.glassA,64,3,12,58,104,.5,"#3c4652","#0d1721"),c(Xt.glassB,"#1b2734"),f(Xt.glassB,64,3,12,58,104,.16,"#3c4652","#0d1721"),[[Xt.concA,.42,0],[Xt.concB,.14,0],[Xt.houseA,.48,1],[Xt.houseB,.16,1]].forEach(([x,p,m])=>{c(x,m?"#c9c0b0":"#a9a398"),h(x,.05);for(let v=0;v<40;v++){const M=o()*Ne,_=6+o()*26,w=r.createLinearGradient(0,x*pe,0,x*pe+pe);w.addColorStop(0,`rgba(50,42,32,${.05+o()*.13})`),w.addColorStop(1,"rgba(50,42,32,0)"),r.fillStyle=w,r.fillRect(M,x*pe,_,pe)}for(let v=0;v<Ne;v+=128)d(x,v,p,!!m);m||u(r,"rgba(0,0,0,.2)",0,x*pe,Ne,4)}),c(Xt.gate,"#c9c0b0"),h(Xt.gate,.1);for(let x=0;x<Ne;x+=256){const p=Xt.gate*pe,m=["#23303a","#4a2f1c","#1f3d2c","#3a3d42"][x/256%4];u(r,"#d9d3c6",x+18,p+16,12,112),u(r,"#d9d3c6",x+122,p+16,12,112),u(r,m,x+30,p+26,92,102);for(let v=0;v<9;v++)u(r,"rgba(255,255,255,.16)",x+34+v*10,p+32,3,92);u(r,"rgba(255,255,255,.2)",x+30,p+74,92,3),u(r,"rgba(0,0,0,.5)",x+75.4,p+26,1.6,102),u(r,"#3a2c1e",x+170,p+40,40,88),u(a,"#ffd9a0",x+142,p+34,9,15)}c(Xt.parapet,"#c4bbab"),h(Xt.parapet,.07);{const x=Xt.parapet*pe;u(r,"#d8d1c3",0,x,Ne,14),u(r,"rgba(0,0,0,.28)",0,x+14,Ne,5);for(let m=0;m<Ne;m+=64)u(r,"rgba(0,0,0,.13)",m,x+19,2,109);const p=r.createLinearGradient(0,x+70,0,x+128);p.addColorStop(0,"rgba(70,56,38,0)"),p.addColorStop(1,"rgba(70,56,38,.4)"),r.fillStyle=p,r.fillRect(0,x+70,Ne,58)}c(Xt.roof,"#6a665f"),h(Xt.roof,.1);for(let x=0;x<Ne;x+=96)u(r,"rgba(0,0,0,.22)",x,Xt.roof*pe,2,pe);c(Xt.concrete,"#7d7a74");for(let x=0;x<3e4;x++){const p=o()<.5?0:255;r.fillStyle=`rgba(${p},${p},${p},${o()*.1})`,r.fillRect(o()*Ne,Xt.concrete*pe+o()*pe,1,1)}for(let x=0;x<90;x++){const p=o()*Ne,m=14+o()*60,v=Xt.concrete*pe,M=r.createLinearGradient(p,0,p+m,0);M.addColorStop(0,"rgba(20,18,15,0)"),M.addColorStop(.5,`rgba(20,18,15,${.05+o()*.12})`),M.addColorStop(1,"rgba(20,18,15,0)"),r.fillStyle=M,r.fillRect(p,v,m,pe)}for(let x=0;x<Ne;x+=256)u(r,"rgba(0,0,0,.28)",x,Xt.concrete*pe,3,pe);c(Xt.hazard,"#8b8983");for(let x=-128;x<Ne;x+=64){r.fillStyle="#e0b21d",r.beginPath();const p=Xt.hazard*pe;r.moveTo(x,p+128),r.lineTo(x+32,p+128),r.lineTo(x+64,p+40),r.lineTo(x+32,p+40),r.fill()}c(Xt.metro,"#d7dade");{const x=Xt.metro*pe;u(r,"#b3202b",0,x,Ne,26);for(let p=0;p<Ne;p+=64)u(r,"#152029",p+4,x+34,56,86),u(a,"#bfe3ff",p+4,x+34,56,78);u(a,"#ff2b3a",0,x+6,Ne,9)}c(Xt.tower,"#24364a");for(let x=0;x<Ne;x+=32){const p=Xt.tower*pe;u(r,"#6d8297",x,p,2,pe),u(r,"#8fa3b5",x,p,32,5),o()<.36&&(a.globalAlpha=.25+o()*.6,u(a,o()<.5?"#ffe2b0":"#d9ecff",x+3,p+8,27,70+o()*46),a.globalAlpha=1)}c(Xt.metal,"#9aa0a6");for(let x=0;x<Ne;x+=32)u(r,"rgba(0,0,0,.1)",x,Xt.metal*pe,16,pe);const g=x=>{const p=new fn(x);return p.colorSpace=Re,p.wrapS=p.wrapT=Qn,p.flipY=!1,p.anisotropy=s,p.repeat.set(1/Ne,1/Ne),p};return{map:g(n),emissiveMap:g(i)}}function Au(s=512){const t=$e(5),e=new Float32Array(s*s);for(const[r,a]of[[4,.5],[8,.35],[32,.25],[128,.45],[256,.35]]){const o=new Float32Array(r*r).map(()=>t());for(let l=0;l<s;l++)for(let c=0;c<s;c++){const h=c/s*r,u=l/s*r,f=Math.floor(h),d=Math.floor(u);let g=h-f,x=u-d;g=g*g*(3-2*g),x=x*x*(3-2*x);const p=(m,v)=>o[(d+v)%r*r+(f+m)%r];e[l*s+c]+=a*((p(0,0)*(1-g)+p(1,0)*g)*(1-x)+(p(0,1)*(1-g)+p(1,1)*g)*x)}}const n=new Uint8Array(s*s*4);for(let r=0;r<s;r++)for(let a=0;a<s;a++){const o=r*s+a,l=(c,h)=>e[(r+h+s)%s*s+(a+c+s)%s];n[o*4]=127+(l(-1,0)-l(1,0))*190,n[o*4+1]=127+(l(0,-1)-l(0,1))*190,n[o*4+2]=Math.min(255,e[o]*134),n[o*4+3]=255}const i=new Kn(n,s,s);return i.wrapS=i.wrapT=Qn,i.magFilter=Ze,i.minFilter=Un,i.generateMipmaps=!0,i.anisotropy=8,i.needsUpdate=!0,i}function Cu(s=1024,t=230){const e=$e(17),n=new Float32Array(t*t),i=n.slice(),r=n.slice(),a=n.slice(),o=new Float32Array(s*s),l=o.slice(),c=s/t;for(let d=0;d<t*t;d++)n[d]=e(),i[d]=e(),r[d]=e(),a[d]=.34+e()*.42;for(let d=0;d<s;d++)for(let g=0;g<s;g++){const x=g/c,p=d/c,m=Math.floor(x),v=Math.floor(p);let M=0,_=0;for(let w=-1;w<2;w++)for(let S=-1;S<2;S++){const E=(v+w+t)%t*t+(m+S+t)%t,y=x-m-S-n[E],A=p-v-w-i[E],I=1-(y*y+A*A)/(a[E]*a[E]);I>M&&(M=I,_=r[E])}o[d*s+g]=Math.sqrt(M)*(.6+.4*_),l[d*s+g]=M>0?.3+.62*_*_+.12*M:.16}const h=new Uint8Array(s*s*4),u=(d,g)=>o[(g+s)%s*s+(d+s)%s];for(let d=0;d<s;d++)for(let g=0;g<s;g++){const x=d*s+g;h[x*4]=127+(u(g-1,d)-u(g+1,d))*100,h[x*4+1]=127+(u(g,d-1)-u(g,d+1))*100,h[x*4+2]=Math.min(255,l[x]*255),h[x*4+3]=o[x]*255}const f=new Kn(h,s,s);return f.wrapS=f.wrapT=Qn,f.magFilter=Ze,f.minFilter=Un,f.generateMipmaps=!0,f.anisotropy=8,f.needsUpdate=!0,f}function Ru(s=1024){const t=document.createElement("canvas");t.width=t.height=s;const e=t.getContext("2d"),n=$e(29);e.fillStyle="#000",e.fillRect(0,0,s,s),e.globalCompositeOperation="lighter",e.lineCap="round";const i=o=>{for(const l of[-s,0,s])for(const c of[-s,0,s])e.save(),e.translate(l,c),o(),e.restore()};for(let o=0;o<4;o++){const l=n()*s,c=n()*s,h=70+n()*120,u=50+n()*190,f=(n()-.5)*.06,d=90+Math.floor(n()*150);i(()=>{e.translate(l,c),e.rotate(f),e.fillStyle=`rgb(0,${d},0)`,e.fillRect(0,0,h,u),e.strokeStyle="rgb(190,0,0)",e.lineWidth=3,e.strokeRect(0,0,h,u)})}const r=(o,l,c,h,u,f)=>{const d=[[o,l]];for(let g=0;g<h;g++)c+=(n()-.5)*.9,o+=Math.cos(c)*7,l+=Math.sin(c)*7,d.push([o,l]),f&&n()<.09&&r(o,l,c+(n()<.5?1:-1)*(.6+n()*.7),h*.4*n(),u*.7,f-1);i(()=>{e.strokeStyle=`rgb(${150+Math.floor(n()*90)},0,0)`,e.lineWidth=u,e.beginPath(),d.forEach(([g,x],p)=>p?e.lineTo(g,x):e.moveTo(g,x)),e.stroke()})};for(let o=0;o<8;o++)r(n()*s,n()*s,n()*6.28,24+n()*60,1.5+n()*1.3,2);for(let o=0;o<46;o++){const l=n()*s,c=n()*s,h=5+n()*n()*46,u=60+Math.floor(n()*150);i(()=>{const f=e.createRadialGradient(l,c,0,l,c,h);f.addColorStop(0,`rgba(0,0,255,${u/255})`),f.addColorStop(1,"rgba(0,0,255,0)"),e.fillStyle=f,e.fillRect(l-h,c-h,h*2,h*2)})}const a=new fn(t);return a.wrapS=a.wrapT=Qn,a.anisotropy=8,a}function ex(){const s=document.createElement("canvas");s.width=s.height=1024;const t=s.getContext("2d");t.textAlign="center",t.textBaseline="middle",["ST 4071","CK 2286","MG 9034","PO 1158","RB 6620","TX 3749","HZ 8412","KH 5507"].forEach((n,i)=>{const r=i%2*512,a=Math.floor(i/2)*256;t.fillStyle=i%4===3?"#e2bf3a":"#e4e4de",t.fillRect(r,a,512,256),t.strokeStyle="#17191c",t.lineWidth=9,t.strokeRect(r+14,a+14,484,228),t.fillStyle="#17191c",t.font='700 122px "Arial Narrow",Arial,sans-serif',t.fillText(n,r+256,a+106,440),t.font="700 42px Arial,sans-serif",t.fillStyle="#1b5e35",t.fillText("ISLAMABAD",r+256,a+202,400)});const e=new fn(s);return e.colorSpace=Re,e.flipY=!1,e.anisotropy=8,e}function nx(s){const t=document.createElement("canvas");t.width=1024,t.height=256;const e=t.getContext("2d"),n=$e(s);e.fillStyle="#020306",e.fillRect(0,0,1024,256);for(let r=0;r<1024;){const a=60+n()*110,o=90+n()*140;e.fillStyle="#0a0d13",e.fillRect(r,256-o,a-4,o);for(let l=256-o+8;l<212;l+=15)for(let c=r+6;c<r+a-14;c+=13)n()<.3&&(e.fillStyle=["#8a6a3c","#a07a44","#6d7f96","#5a4a30"][Math.floor(n()*4)],e.fillRect(c,l,8,8));e.fillStyle=["#ffdfae","#ffe9c8","#e8f0ff","#caa066"][Math.floor(n()*4)],e.fillRect(r+4,226,a-12,20),r+=a}const i=new fn(t);return i.colorSpace=Re,i}function ix(){const s=document.createElement("canvas");s.width=4096,s.height=512;const t=s.getContext("2d"),e=$e(3),n=(r,a,o,l)=>{t.fillStyle=o,t.beginPath(),t.moveTo(0,512);for(let c=0;c<=4096;c+=8){const h=c/4096*Math.PI*2,u=.35+.65*Math.max(0,Math.cos(h-Math.PI));t.lineTo(c,512-r-a*u*(.6+.22*Math.sin(h*5+l)+.12*Math.sin(h*13+l*2)+.06*Math.sin(h*31+l*3)))}t.lineTo(4096,512),t.fill()};n(44,250,"#101a2e",.4),n(30,170,"#0c1423",2.2);for(let r=0;r<70;r++)t.fillStyle=`rgba(255,214,150,${.3+e()*.5})`,t.fillRect(1500+e()*1100,452-e()*120,2,2);for(let r=0;r<520;r++){const a=14+e()*34,o=12+e()*e()*58,l=e()*4096;t.fillStyle="#070b14",t.fillRect(l,512-o,a,o);for(let c=0;c<a*o/60;c++)t.fillStyle=e()<.7?"rgba(255,205,140,.75)":"rgba(190,220,255,.7)",t.fillRect(l+2+Math.floor(e()*(a-4)/4)*4,512-o+3+Math.floor(e()*(o-5)/5)*5,2,2)}const i=new fn(s);return i.colorSpace=Re,i.wrapS=Qn,i}function sx(){const s=document.createElement("canvas");s.width=1024,s.height=512;const t=s.getContext("2d"),e=(i,...r)=>{t.fillStyle=i,t.beginPath(),t.moveTo(r[0],r[1]);for(let a=2;a<r.length;a+=2)t.lineTo(r[a],r[a+1]);t.fill()};for(const[i,r,a]of[[292,9,60],[732,9,60],[170,13,14],[854,13,14]]){const o=t.createLinearGradient(i-r,0,i+r,0);o.addColorStop(0,"#ffffff"),o.addColorStop(.5,"#e6e8ee"),o.addColorStop(1,"#a9b2c6"),e(o,i-r,480,i-r*.72,a+96,i+r*.72,a+96,i+r,480),e("#8f98ac",i-r*.95,a+96,i-r*.95,a+86,i+r*.95,a+86,i+r*.95,a+96),e(o,i-r*.7,a+86,i,a,i+r*.7,a+86)}e("#dfe3ec",236,470,508,188,512,470),e("#b9c2d6",512,470,516,188,788,470),e("#ffffff",236,470,508,188,404,380),e("#f3f4f8",404,380,508,188,512,470,430,470),e("#cdd4e3",620,380,516,188,512,470,594,470),e("#9aa6c0",788,470,516,188,620,380),e("#6d7f9f",430,470,512,300,594,470),t.strokeStyle="rgba(255,255,255,.55)",t.lineWidth=2;for(let i=1;i<6;i++)t.beginPath(),t.moveTo(430+i*27,470),t.lineTo(512,300),t.stroke();t.strokeStyle="#c9a24a",t.lineWidth=4,t.beginPath(),t.moveTo(512,190),t.lineTo(512,158),t.stroke(),t.beginPath(),t.arc(512,146,11,.9,5.4),t.stroke(),e("#d9d6cc",130,470,894,470,910,492,114,492),e("#ffdf9c",130,474,894,474,896,480,128,480);const n=new fn(s);return n.colorSpace=Re,n.anisotropy=4,n}function Pu(s,t,e=1024,n=160){const i=document.createElement("canvas");i.width=e,i.height=n;const r=i.getContext("2d");r.fillStyle=t,r.font=`800 ${n*.66}px system-ui, sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillText(s,e/2,n/2,e-20);const a=new fn(i);return a.colorSpace=Re,a.anisotropy=8,a}function rx(){const e=document.createElement("canvas");e.width=4096,e.height=512;const n=e.getContext("2d"),i=n.createImageData(4096,512),r=i.data,a=$e(5),o=512*.965,l=new Float32Array(65536).map(()=>a()),c=(p,m)=>l[(m&255)<<8|p&255],h=(p,m)=>{const v=Math.floor(p),M=Math.floor(m);let _=p-v,w=m-M;return _=_*_*(3-2*_),w=w*w*(3-2*w),(c(v,M)*(1-_)+c(v+1,M)*_)*(1-w)+(c(v,M+1)*(1-_)+c(v+1,M+1)*_)*w},u=(p,m,v)=>{let M=.5,_=0;for(let w=0;w<v;w++)_+=M*(1-Math.abs(h(p,m)*2-1)),p=p*2+11.3,m=m*2+5.7,M*=.5;return _},f=p=>Math.exp(-Math.pow(Math.abs(p/4096-.5)/.27,2.6)),d=[[262,.012,.62,3],[205,.016,.47,40],[140,.02,.33,90],[70,.03,.22,150]];for(const[p,m,v,M]of d)for(let _=0;_<4096;_++){const w=f(_),S=Math.min(1,Math.min(_,4096-_)/60),E=o-p*(.07+.93*w)*(.34+.9*u(_*m*.55+M,M,5)*S);for(let y=Math.max(0,Math.floor(E));y<512;y++){const A=(y-E)/60,I=_*m*1.5+M,D=y*m*.8+M*2,F=u(I+A*.5,D,4),q=u(I+.09+A*.5,D-.03,4),nt=Math.max(-1,Math.min(1,(F-q)*7)),X=h(_*.5,y*.6)-.5,J=Math.max(0,F-.62)*1.6,k=1+nt*.42+X*.3,dt=Math.min(.94,v+.5*Math.max(0,(y-o+90)/110)),gt=(y*4096+_)*4,St=Math.min(1,y-E+.2),Rt=(62+J*120)*k,It=(84+J*84)*k,$t=(48+J*74)*k,At=Rt*(1-dt)+150*dt*1.04,zt=It*(1-dt)+176*dt*1.03,ht=$t*(1-dt)+203*dt,mt=r[gt+3]?St:1;r[gt]=r[gt]*(1-mt)+At*mt,r[gt+1]=r[gt+1]*(1-mt)+zt*mt,r[gt+2]=r[gt+2]*(1-mt)+ht*mt,r[gt+3]=Math.max(r[gt+3],St*255)}}n.putImageData(i,0,0);for(let p=0;p<1100;p++){const m=a()*4096,v=3+a()*a()*17,M=4+a()*12,_=168+a()*50;n.fillStyle=`rgba(${_},${_-3},${_-10},.7)`,n.fillRect(m,o-v,M,v+14)}const g=n.createLinearGradient(0,422,0,512);g.addColorStop(0,"rgba(205,219,231,0)"),g.addColorStop(1,"rgba(205,219,231,.85)"),n.globalCompositeOperation="source-atop",n.fillStyle=g,n.fillRect(0,0,4096,512);const x=new fn(e);return x.colorSpace=Re,x.anisotropy=4,x}const Bi=[{id:"rosso",name:"ROSSO VELOCE",kind:"Mid-engine V8, sharp and balanced",color:13633036,accent:1052688,L:4.56,sill:.17,top:[[-2.28,.86],[-2,.93],[-1.3,1],[-.55,1.16],[.1,1.19],[.5,1.12],[1.22,.83],[1.7,.68],[2.1,.55],[2.28,.46]],sh:[[-2.28,.8],[-1.35,.88],[-.4,.8],[.6,.76],[1.38,.78],[1.9,.62],[2.28,.42]],w:[[-2.28,.86],[-1.9,.95],[-1.3,.985],[-.3,.915],[.6,.905],[1.35,.965],[1.85,.88],[2.15,.72],[2.28,.52]],cabW:.75,roofW:.54,glass:[-1.55,-.62,.3,1.26],side:[-.82,.98,-.5,.42],pillar:-.42,wf:1.36,wr:-1.3,R:.345,tw:.27,face:0,tail:0,wing:0,spokes:10,vmax:92,acc:15.5,grip:1.05,stats:[.86,.85,.9]},{id:"nord",name:"NORD APEX",kind:"Hypercar with a wing, fastest in the city",color:13817822,accent:16734738,L:4.5,sill:.13,top:[[-2.25,.84],[-1.9,.92],[-1.2,1.01],[-.5,1.1],[.05,1.12],[.45,1.07],[1.3,.78],[1.7,.66],[2.05,.52],[2.25,.4]],sh:[[-2.25,.8],[-1.35,.9],[-.35,.74],[.55,.7],[1.35,.79],[1.85,.6],[2.25,.36]],w:[[-2.25,.9],[-1.85,.99],[-1.35,1.02],[-.3,.9],[.5,.89],[1.35,1],[1.8,.94],[2.1,.78],[2.25,.56]],cabW:.74,roofW:.56,glass:[-1.1,-.98,.1,1.34],side:[-.62,1.14,-.34,.3],pillar:-9,wf:1.34,wr:-1.33,R:.35,tw:.3,face:1,tail:1,wing:1,spokes:7,vmax:100,acc:16.5,grip:1,stats:[1,.94,.82]},{id:"nine",name:"KESSEL 9",kind:"Rear-engine coupe, glued to corners",color:15906565,accent:1381653,L:4.5,sill:.18,top:[[-2.25,.72],[-2,.86],[-1.5,1],[-.8,1.2],[-.1,1.29],[.3,1.25],[.98,.94],[1.4,.86],[1.9,.74],[2.25,.5]],sh:[[-2.25,.68],[-1.4,.88],[-.4,.86],[.7,.84],[1.45,.86],[1.95,.76],[2.25,.46]],w:[[-2.25,.76],[-1.85,.93],[-1.3,.96],[-.3,.88],[.6,.875],[1.4,.925],[1.9,.86],[2.15,.7],[2.25,.55]],cabW:.75,roofW:.55,glass:[-1.5,-.6,.12,.98],side:[-1.12,.78,-.66,.26],pillar:-.3,wf:1.32,wr:-1.2,R:.345,tw:.28,face:2,tail:1,wing:0,spokes:5,vmax:88,acc:15.8,grip:1.18,stats:[.8,.88,1]},{id:"regent",name:"REGENT GT",kind:"W12 grand tourer, heavy and unstoppable",color:736556,accent:13225684,L:4.86,sill:.2,top:[[-2.43,.84],[-2.1,.98],[-1.4,1.14],[-.7,1.34],[-.15,1.39],[.2,1.35],[.82,1.06],[1.4,1],[2.1,.9],[2.43,.74]],sh:[[-2.43,.8],[-1.4,.99],[-.4,.93],[.6,.92],[1.5,.93],[2.15,.84],[2.43,.68]],w:[[-2.43,.8],[-2,.94],[-1.4,.985],[-.4,.93],[.6,.93],[1.5,.965],[2.1,.92],[2.35,.82],[2.43,.74]],cabW:.78,roofW:.57,glass:[-1.62,-.72,.02,.86],side:[-1.3,.66,-.78,.14],pillar:-.42,wf:1.5,wr:-1.36,R:.37,tw:.28,face:3,tail:2,wing:0,spokes:10,vmax:90,acc:14.4,grip:.98,stats:[.84,.78,.78]}],ha=s=>({...Bi[3],spokes:6,wing:0,tail:2,face:4,accent:2236962,...s}),xa=[ha({id:"sedan",L:4.5,top:[[-2.25,.9],[-1.6,1.02],[-.9,1.4],[.1,1.44],[.95,1.02],[1.8,.9],[2.25,.66]],sh:[[-2.25,.84],[-1,.92],[1,.9],[2.25,.6]],w:[[-2.25,.76],[-1.7,.86],[1.5,.86],[2.25,.7]],cabW:.75,roofW:.58,glass:[-1.6,-.9,.12,.95],side:[-1.4,.74,-.95,.14],pillar:-.35,wf:1.36,wr:-1.34,R:.31,tw:.2}),ha({id:"urban",L:4.7,sill:.32,top:[[-2.35,1.3],[-2.1,1.72],[-1.2,1.84],[.1,1.82],[.9,1.26],[1.9,1.16],[2.35,.9]],sh:[[-2.35,1.1],[-1,1.16],[1,1.14],[2.35,.86]],w:[[-2.35,.84],[-1.9,.94],[1.8,.94],[2.35,.8]],cabW:.84,roofW:.68,glass:[-2.3,-1.95,.12,.88],side:[-2,.66,-1.8,.14],pillar:-.35,wf:1.42,wr:-1.42,R:.39,tw:.25}),ha({id:"suv",L:4.7,sill:.32,top:[[-2.35,1.3],[-2.1,1.72],[-1.2,1.84],[.1,1.82],[.9,1.26],[1.9,1.16],[2.35,.9]],sh:[[-2.35,1.1],[-1,1.16],[1,1.14],[2.35,.86]],w:[[-2.35,.84],[-1.9,.94],[1.8,.94],[2.35,.8]],cabW:.84,roofW:.68,glass:[-2.3,-1.95,.12,.88],side:[-2,.66,-1.8,.14],pillar:-.35,wf:1.42,wr:-1.42,R:.39,tw:.25}),ha({id:"auto",L:3.5,top:[[-1.75,.95],[-1.5,1.32],[-.9,1.43],[.1,1.42],[.9,.98],[1.5,.86],[1.75,.66]],sh:[[-1.75,.8],[-1,.88],[1,.86],[1.75,.6]],w:[[-1.75,.68],[-1.4,.74],[1.2,.74],[1.75,.62]],cabW:.68,roofW:.55,glass:[-1.72,-1.3,.12,.88],side:[-1.45,.68,-1.15,.14],pillar:-.35,wf:1.1,wr:-1.08,R:.27,tw:.17})],Hi=.42,ki=.7,Ns=[0,.06,.2,.34,Hi,ki,.86,1],fh=[0,.85,0,.6,1,0,0,0];function ax(s,t,e){const n=Jn(s.top),i=Jn(s.sh),r=Jn(s.w),a=[],o=[],l=[],c=s.L/2,h=s.face<4,u=[0];e.forEach((p,m)=>{for(let v=1;v<=p;v++)u.push(fe(Ns[m],Ns[m+1],v/p))});const f=u.length-1,d=(p,m)=>{const v=r(p),M=Math.max(n(p),i(p)+.012),_=i(p),w=de((M-_)/.34),S=Math.max(0,Math.abs(p)-(c-.34))/.34,E=s.sill+.07*S*S,y=de((Math.min(Math.abs(p-s.wf),Math.abs(p-s.wr))-s.R-.02)/.3),A=y*y*(3-2*y)*(1-S)*(h?1:.5),I=Math.min(v*.93,fe(v*.9,s.cabW,w)),D=fe(v*.62,s.roofW,w),F=[[v*.93,E],[v*(.985-.012*A),E+.075],[v*(.992-.045*A),E+(_-E)*.46],[v,_-.085],[I,_+.012],[D,fe(_,M,.86)],[D*.52,fe(_,M,.985)],[0,M]];let q=0;for(;q<6&&m>Ns[q+1]+1e-6;)q++;const nt=de((m-Ns[q])/(Ns[q+1]-Ns[q])),X=F[Math.max(0,q-1)],J=F[q],k=F[q+1],dt=F[Math.min(7,q+2)],gt=$t=>{const At=fe((k[$t]-X[$t])/2,k[$t]-J[$t],fh[q]),zt=fe((dt[$t]-J[$t])/2,k[$t]-J[$t],fh[q+1]),ht=nt*nt,mt=ht*nt;return(2*mt-3*ht+1)*J[$t]+(mt-2*ht+nt)*At+(-2*mt+3*ht)*k[$t]+(mt-ht)*zt};let St=gt(0),Rt=gt(1);const It=Rt-s.R;if(m<.42)for(const $t of[s.wf,s.wr]){const At=Math.hypot(p-$t,It)-s.R;St+=.016*Math.exp(-(((At-.06)/.05)**2))+(h?.014:0)*Math.exp(-(((At-.1)/.16)**2))}if(h&&m>Hi&&p>s.glass[3]+.02){const $t=de((p-s.glass[3]-.02)/.25)*de((c-.12-p)/.3),At=.33+.1*de((c-p)/1.2);Rt+=$t*(.016*Math.exp(-(((St-At)/.05)**2))-.012*Math.exp(-((St/.2)**2)))}return[St,Rt]},g=2*f+1;for(let p=0;p<=t;p++){const m=p/t,v=-c+s.L*(m+Math.sin(m*Math.PI*2)*-.045);for(let M=0;M<g;M++){const _=M<=f?u[M]:u[2*f-M],w=M<=f?1:-1,[S,E]=d(v,_);a.push(S*w,E,v),o.push(_,0)}}for(let p=0;p<t;p++)for(let m=0;m<g-1;m++){const v=p*g+m,M=v+g;l.push(v,v+1,M,v+1,M+1,M)}for(const[p,m]of[[0,1],[t,-1]]){const v=a.length/3,M=a[p*g*3+2],_=8;for(let w=0;w<g;w++)for(let S=0;S<=_;S++){const E=(p*g+Math.min(w,g-1-w))*3,y=a[(p*g+w)*3],A=a[E+1],I=(S/_)**1.7,D=fe(s.sill+.1,a[(p*g+f)*3+1],.5);a.push(y*(1-I),fe(A,D,I),M-m*.06*Math.pow(1-(1-I)**3,.6)),o.push(o[(p*g+w)*2],1)}for(let w=0;w<g-1;w++)for(let S=0;S<_;S++){const E=v+w*(_+1)+S,y=E+_+1;m<0?l.push(E,y,E+1,E+1,y,y+1):l.push(E,E+1,y,E+1,y+1,y)}}const x=new xe;return x.setAttribute("position",new ne(a,3)),x.setAttribute("uv",new ne(o,2)),x.setIndex(l),x.computeVertexNormals(),x}const en=(s,t,e)=>{s.applyMatrix4(t);const n=s.attributes.position.count,i=new Float32Array(n*2);for(let r=0;r<n;r++)i[r*2]=e;return s.setAttribute("uv",new Se(i,2)),s.index||s.setIndex([...Array(n).keys()]),s},ke=(s=0,t=0,e=0,n=0,i=0,r=0)=>new he().makeRotationFromEuler(new Vn(n,i,r)).setPosition(s,t,e);function Iu(s,t){const e=s.R,n=s.tw/2,i=t===0?48:14,r=[],a=e*.775,o=(f,d)=>r.push(en(new Da(f.map(([g,x])=>new Bt(g,x)),i),ke(0,0,0,0,0,-Math.PI/2),d));if(o([[a,-n*.92],[e*.9,-n],[e*.965,-n*.9],[e*.995,-n*.72],[e,0],[e*.995,n*.72],[e*.965,n*.9],[e*.9,n],[e*.83,n*.985],[a,n*.9]],4),t>0)return r.push(en(new Ge(a,a,n*1.5,i),ke(0,0,0,0,0,Math.PI/2),9)),r.forEach(f=>f.computeVertexNormals()),fi(r);o([[a,n*.9],[a+.004,n*.97],[a-.012,n*.98],[a-.022,n*.86],[a-.035,n*.5],[a-.05,-n*.9]],9);const l=s.spokes,c=f=>n*(.9-.5*(1-f/a)**1.3),h=l>=7;for(let f=0;f<l;f++)for(const d of h?[-1,1]:[0]){const g=f/l*Math.PI*2,x=e*.13,p=a-.012,m=h?Math.PI/l*.42*d:0,v=h?.011:.028,M=h?.0085:.02,_=new Bs,w=Math.sin(m)*p;_.moveTo(-v,x),_.quadraticCurveTo(w*.35-M,fe(x,p,.55),w-M*1.5,p),_.lineTo(w+M*1.5,p),_.quadraticCurveTo(w*.35+M,fe(x,p,.55),v,x),_.closePath();const S=new os(_,{depth:.022,bevelEnabled:!0,bevelThickness:.006,bevelSize:.005,bevelSegments:2,curveSegments:7}),E=S.attributes.position;for(let y=0;y<E.count;y++){const A=E.getX(y),I=E.getY(y),D=E.getZ(y);E.setXYZ(y,c(I)-.028+D,I,-A)}r.push(en(S,new he().makeRotationX(g),9))}const u=c(e*.13);r.push(en(new Ge(e*.17,e*.19,.045,28),ke(u-.018,0,0,0,0,-Math.PI/2),9),en(new Ge(e*.085,e*.095,.02,24),ke(u+.012,0,0,0,0,-Math.PI/2),5));for(let f=0;f<5;f++){const d=f/5*Math.PI*2;r.push(en(new Ge(.0075,.0075,.012,6),ke(u+.006,Math.cos(d)*e*.135,Math.sin(d)*e*.135,0,0,-Math.PI/2),3))}return r.push(en(new Ge(e*.6,e*.6,.026,44),ke(-n*.25,0,0,0,0,Math.PI/2),3)),r.push(en(new Ge(a*.96,a*.96,.02,30),ke(-n*.8,0,0,0,0,Math.PI/2),2)),r.forEach(f=>{f.attributes.normal||f.computeVertexNormals()}),fi(r)}const Eo=(s,t,e)=>{const n=new Bs(s.map(([i,r])=>new Bt(i,r)));return en(new os(n,{depth:e,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:1}),ke(0,t+e,0,Math.PI/2),2)},Tl=s=>Math.min(Jn(s.w)(s.wf),Jn(s.w)(s.wr))-s.tw*.5+.004;function El(s,t){const e=[ax(s,[128,26,12][t],[[3,5,6,5,8,6,8],[1,2,2,1,2,1,2],[1,1,1,1,1,1,1]][t])],n=(l,c,h,u,f)=>e.push(en(new xn(l,c,h),u,f)),i=s.L/2,r=Math.max(...s.w.map(l=>l[1])),a=Tl(s),o=Jn(s.w);n(r*1.5,.05,s.L*.76,ke(0,s.sill+.02,0),2);for(const l of[s.wf,s.wr])for(const c of[-1,1]){const h=s.R+.075,u=s.tw+.1,f=new Ge(h,h,u,t?10:28,1,!0,0,Math.PI);e.push(en(f,ke(c*(a-.045),s.R,l,0,0,Math.PI/2),6),en(new wr(h,t?10:28),ke(c*(a-.045-u/2),s.R,l,0,c*Math.PI/2),6))}if(t>0)for(const l of[s.wf,s.wr])for(const c of[-1,1]){const h=Iu(s,1);h.applyMatrix4(ke(c*a,s.R,l,0,c<0?Math.PI:0,0)),e.push(h)}if(t===0){const l=Jn(s.sh),c=s.glass[3]-.36,h=l(c);for(const g of[s.wf,s.wr])for(const x of[-1,1]){const p=new Ge(s.R*.68,s.R*.68,.07,12,1,!1,0,.95);new Ge(s.R*.43,s.R*.43,.071,12,1,!1,0,.95);const m=ke(x*(a-s.tw*.06),s.R,g,g>0?1.1:-2,0,Math.PI/2);e.push(en(p,m,8))}for(const g of[-1,1]){const x=new ds(1,22,16),p=x.attributes.position;for(let _=0;_<p.count;_++){const w=p.getZ(_);p.setZ(_,w<-.25?-.25:w),p.setY(_,p.getY(_)*(p.getY(_)<0?.75:1))}x.scale(.105,.062,.105),x.computeVertexNormals(),e.push(en(x,ke(g*(s.cabW+.25),h+.14,c,0,g*-.12,g*.06),s.id==="nord"?2:10)),n(.17,.014,.045,ke(g*(s.cabW+.11),h+.085,c+.01,0,0,g*.42),2);const m=[],v=s.wr+s.R+.1,M=s.wf-s.R-.1;for(let _=0;_<=10;_++){const w=fe(v,M,_/10);m.push([g*(o(w)*.965+.028),w])}e.push(Eo([[g*.55,v],...m,[g*.55,M]],s.sill-.012,.022))}{const g=s.wf+s.R+.09,x=[];for(let p=0;p<=14;p++){const m=fe(g,i,p/14);x.push([o(m)*.95+.012,m+.035*(p/14)])}x.push([0,i+.085]),e.push(Eo([...x,...x.slice(0,-1).reverse().map(([p,m])=>[-p,m])],s.sill+(s.id==="regent"?.03:.005),.018))}{const g=i-.1,x=s.sill+.17,p=s.id==="regent"?.52:.3,m=s.id==="regent"?s.sill+.29:x;if(e.push(en(new He(o(g)*1.86,p),ke(0,m,g),7)),s.id!=="regent")for(const v of[-.03,.03])n(o(i-.05)*1.8,.008,.04,ke(0,x+v,i-.03),2);n(o(g-.1)*1.86,p+.06,.02,ke(0,m,g-.1),6)}e.push(Eo([[-.62,-i+.4],[.62,-i+.4],[.66,-i-.03],[-.66,-i-.03]],s.sill+.035,.016));for(let g=-2;g<=2;g++)n(.012,.12,.4,ke(g*.2,s.sill+.015,-i+.17,.22),2);const u=s.tail===0?[-.5,-.39,.39,.5]:s.tail===1?s.id==="nord"?[-.075,.075]:[-.5,.5]:[-.6,.6],f=s.sill+(s.id==="nord"?.3:.17);for(const g of u){const x=s.tail===2?.05:.046,p=[[x*.86,-.1],[x*.86,.05],[x*.93,.062],[x,.056],[x,-.1]].map(([_,w])=>new Bt(_,w)),m=new Da(p,26);m.scale(s.tail===2?1.7:1,1,1);const v=ke(g,f,-i-.055,-Math.PI/2);e.push(en(m,v,3));const M=new wr(x*.9,20);M.scale(s.tail===2?1.7:1,1,1),e.push(en(M,ke(g,f,-i-.03,0,Math.PI),6))}const d=(g,x,p,m,v)=>{const M=new Bs;M.moveTo(0,0),M.bezierCurveTo(.02,.09,.3,.13,1,.015),M.lineTo(1,0),M.bezierCurveTo(.6,-.01,.2,-.05,0,0);const _=new os(M,{depth:g,bevelEnabled:!1,curveSegments:14});_.translate(0,0,-g/2),_.scale(x,x,1),e.push(en(_,ke(0,p,m,0,Math.PI/2,0).multiply(new he().makeRotationZ(v)),2))};if(s.wing){d(1.66,.32,1.13,-i+.36,.12);for(const g of[-1,1]){const x=new Bs;x.moveTo(-.17,-.09),x.lineTo(.17,-.05),x.lineTo(.2,.09),x.lineTo(-.12,.075),x.closePath(),e.push(en(new os(x,{depth:.012,bevelEnabled:!1}),ke(g*.835,1.15,-i+.2,0,Math.PI/2,0),2));const p=new Bs;p.moveTo(-.12,-.3),p.lineTo(-.03,-.3),p.quadraticCurveTo(-.08,0,.1,.03),p.lineTo(.02,.035),p.quadraticCurveTo(-.16,.02,-.12,-.3),e.push(en(new os(p,{depth:.016,bevelEnabled:!1}),ke(g*.4,1.12,-i+.27,0,Math.PI/2,0),2))}}s.id==="nine"&&d(1.2,.17,.85,-i+.31,.16)}return e.forEach(l=>{for(const c of Object.keys(l.attributes))["position","normal","uv"].includes(c)||l.deleteAttribute(c)}),fi(e)}const dh={rosso:.52,nord:.58,nine:.4,regent:.5};async function ox(s){try{const t=await Zl(`cars/${s.id}.bin`),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e)));let i=4+e;const r=n.m.map(([c,h])=>{const u=new Int16Array(t,i,c*4);i+=c*8;const f=new Int8Array(t,i,c*4);i+=c*4;const d=c<65536?new Uint16Array(t,i,h):new Uint32Array(t,i,h);i+=Math.ceil(d.byteLength/4)*4;const g=new Float32Array(c*3),x=new Float32Array(c*2);for(let m=0;m<c;m++)g[m*3]=u[m*4]/32767*3,g[m*3+1]=u[m*4+1]/32767*3,g[m*3+2]=u[m*4+2]/32767*3,x[m*2]=u[m*4+3];const p=new xe;return p.setAttribute("position",new Se(g,3)),p.setAttribute("normal",new La(new tu(f,4),3,0,!0)),p.setAttribute("uv",new Se(x,2)),p.setIndex(new Se(d,1)),p}),a=dh[s.id],o=new t0(new B(0,a,-5),new B(0,0,1)).intersectObject(new oe(r[2],new Le({side:Te})))[0];Object.assign(s,{L:n.L,wf:n.wf,wr:n.wr,R:n.R,tw:n.tw,w:[[-n.L/2,n.w],[n.L/2,n.w]]});const l=Math.min(n.xf,n.xr);return{b:r[0],w:r[1],b1:r[2],w1:r[3],x:[l,n.xr],plate:[a,o?o.point.z-.02:-n.L/2,0]}}catch(t){console.warn("car model not loaded, using the built-in one:",s.id,t);const e=El(s,0),n=Iu(s,0);return{b:e,w:n,b1:e,w1:n,x:[Tl(s),Tl(s)],plate:[dh[s.id],-s.L/2-.068,0]}}}async function lx(s){try{const t=await Zl(`cars/t-${s.id}.bin`),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e)));let i=4+e;const r=n.m.map(([l,c])=>{const h=new Int16Array(t,i,l*4);i+=l*8;const u=new Int8Array(t,i,l*4);i+=l*4;const f=new Uint16Array(t,i,l*2);i+=l*4;const d=new Uint16Array(t,i,c);i+=Math.ceil(c/2)*4;const g=new Float32Array(l*3),x=new Float32Array(l*2);for(let m=0;m<l;m++){for(let v=0;v<3;v++)g[m*3+v]=h[m*4+v]/32767*3;x[m*2]=h[m*4+3],x[m*2+1]=u[m*4+3]}const p=new xe;return p.setAttribute("position",new Se(g,3)),p.setAttribute("normal",new La(new tu(u,4),3,0,!0)),p.setAttribute("uv",new Se(x,2)),p.setAttribute("aPic",new Se(f,2,!0)),p.setIndex(new Se(d,1)),p}),a=s.id==="suv"?null:await new du().loadAsync(`${xr}cars/${s.id==="auto"?"auto":"ucb"}.webp`);a&&(a.colorSpace=Re,a.flipY=!1,a.anisotropy=4);const o={f:[9,9,-9,-9],b:[9,9,-9,-9]};{const l=r[0].attributes.position,c=r[0].attributes.uv;for(let h=0;h<l.count;h++)if(c.getX(h)===18){const u=l.getZ(h)>0?o.f:o.b,f=l.getX(h),d=l.getY(h);u[0]=Math.min(u[0],f),u[1]=Math.min(u[1],d),u[2]=Math.max(u[2],f),u[3]=Math.max(u[3],d)}}return Object.assign(s,{L:n.L,wf:n.wf,wr:n.wr,R:n.R,w:[[-n.L/2,n.w],[n.L/2,n.w]],pl:o}),[r[0],r[1],a]}catch(t){return console.warn("traffic model not loaded, using the built-in one:",s.id,t),[El(s,1),El(s,2),null]}}let cx=null;const Vt=s=>s<0?`(${s.toFixed(3)})`:s.toFixed(3);function Kl(s,t,e,n=!1,i=null){const r=new Vd({color:s.color,metalness:.5,roughness:.36,clearcoat:1,clearcoatRoughness:.015,envMapIntensity:1.5,side:Te}),a={uPic:{value:i},uPlate:{value:n?cx||=ex():null},uBrake:{value:0},uAccent:{value:new Kt(s.accent)},uHead:{value:1}};r.userData=a;const o=s.L/2,[l,c,h,u]=s.glass,[f,d,g,x]=s.side,p=Jn(s.sh);Jn(s.top);const m=p(o-.05),v=p(-o+.05),M=Math.max(...s.w.map(F=>F[1])),_=o-(s.face===2?.34:.42),w=M*.7,S=s.sill,E=[`{ float k=(z-${Vt(o-.5)}); LP=vec2(k,ax-${Vt(w)}+k*.42); LB=vec2(.25,mix(.05,.028,smoothstep(.1,-.25,k))); LN=3.; LE=vEye.zx*vec2(1.,sign(x))/max(.35,vEye.y); hl=box(LP,LB)*step(.36,v)*step(0.,z); if(z>${Vt(o-.34)}){ vec2 q=vec2(ax-.43,y-${Vt(S+.175)}); q.y-=q.x*.12; cut=max(sbox(q,vec2(.24,.062)),sbox(vec2(ax,y-${Vt(S+.15)}),vec2(.14,.035))); } }`,`{ float k=(z-${Vt(o-.47)}); LP=vec2(k,ax-${Vt(w+.03)}+k*.3); LB=vec2(.2,.05); LN=4.; LE=vEye.zx*vec2(1.,sign(x))/max(.35,vEye.y); hl=box(LP,LB)*step(.36,v)*step(0.,z); if(z>${Vt(o-.34)}){ vec2 q=vec2(ax,y-${Vt(S+.15)}); cut=sbox(q,vec2(.6-abs(q.y)*1.5,.055))*step(.035,ax); } }`,`{ LP=vec2((z-${Vt(_)})*.74,ax-${Vt(M*.73)}); LK=1.; LB=vec2(.112); LE=vEye.zx*vec2(1.,sign(x))/max(.35,vEye.y); hl=(1.-smoothstep(.112,.115,length(LP)))*step(.3,v)*step(0.,z); if(z>${Vt(o-.34)}){ vec2 q=vec2(ax-.46,y-${Vt(S+.165)}); cut=max(sbox(q,vec2(.17,.05)),sbox(vec2(ax,y-${Vt(S+.135)}),vec2(.2,.034))); } }`,`{ if(z>${Vt(o-.3)}){ vec2 a=vec2(ax-.56,y-${Vt(m-.12)}), b=vec2(ax-.745,y-${Vt(m-.15)}); float o=step(length(b)/.062,length(a)/.095); LK=1.; LP=mix(a,b,o); LB=vec2(mix(.095,.062,o)); LE=vEye.xy*vec2(sign(x),1.)/max(.35,vEye.z); hl=1.-smoothstep(LB.x,LB.x+.003,length(LP)); float fr=1.-smoothstep(LB.x+.012,LB.x+.015,length(LP)); chrome=max(chrome,fr*(1.-hl)); vec2 g=vec2(ax,y-${Vt(m-.17)}); cut=max(sbox(g,vec2(.38,.13)),sbox(vec2(ax,y-${Vt(S+.13)}),vec2(.62,.035))); chrome=max(chrome,sbox(g,vec2(.395,.145))*(1.-cut)); chrome=max(chrome,step(ax,.008)*sbox(g,vec2(.38,.13))); cut*=1.-chrome; } }`,`if(vPart.y*step(0.,z)>.5||z>${Vt(o-.16)}){ LP=vec2(ax-${Vt(M*.66)},y-${Vt(m-.09)}); LB=vec2(.16,.055); LN=2.; LE=vec2(0.); hl=box(LP,LB); trim=max(trim,box(vec2(ax,y-${Vt(m-.1)}),vec2(${Vt(M*.4)},.045))); trim=max(trim,box(vec2(ax,y-${Vt(s.sill+.15)}),vec2(.5,.05))); }`][s.face],y=[`{ vec2 q=vec2(ax-.6,y-${Vt(v-.095)}); float r=length(q+tp*.5), e=length(q); rear=1.-smoothstep(.088,.091,e); trim=max(trim,(1.-smoothstep(.1,.103,e))*(1.-rear)); rl=(1.-smoothstep(.007,.011,abs(r-.072)))+(1.-smoothstep(.028,.032,r))*.35*step(.4,fract(r*90.)); rl*=rear; vec2 g=vec2(ax,y-${Vt(s.sill+.17)}); trim=max(trim,box(g,vec2(.7-max(0.,g.y)*1.6,.115))); }`,`{ vec2 q=vec2(ax,y-${Vt(v-.095)}); float b=box(q,vec2(${Vt(M*.86)},.036)); rear=b; vec2 q2=q+tp*.35; rl=(1.-smoothstep(.006,.01,abs(q2.y)))*b+box(vec2(ax-${Vt(M*.74)},q2.y),vec2(.09,.02))*step(.3,fract(ax*42.))*b; rl=min(rl,1.); vec2 g=vec2(ax,y-${Vt(s.sill+.17)}); trim=max(trim,box(g,vec2(.74-max(0.,g.y)*1.4,.125))); }`,`{ vec2 q=vec2(ax-${Vt(M*.64)},y-${Vt(v-.15)}); vec2 n=q/vec2(.17,.075), n2=(q+tp*.4)/vec2(.17,.075); float e=length(n), r=length(n2); rear=1.-smoothstep(.98,1.,e); chrome=max(chrome,(1.-smoothstep(1.07,1.09,e))*(1.-rear)); rl=((1.-smoothstep(.05,.08,abs(r-.8)))+.35*(1.-smoothstep(.4,.45,r))*step(.35,fract(q.y*60.)))*rear; trim=max(trim,box(vec2(ax,y-${Vt(s.sill+.12)}),vec2(.72,.06))); }`][s.tail],A={rosso:".2,.205,.215",nord:".05,.052,.058",nine:".075,.078,.085",regent:".3,.305,.315"}[s.id]||".4,.41,.43",I={rosso:".85,.5,.02",nord:".9,.16,.02",nine:".6,.01,.012",regent:".5,.008,.01"}[s.id]||".1,.1,.1",D=s.face===4;return r.onBeforeCompile=F=>{Object.assign(F.uniforms,t,a),F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCar; varying vec3 vEye; varying vec2 vPart; ${n?"attribute vec3 aBrake; varying vec2 vBrake; attribute vec2 aPic; varying vec2 vPic; vec3 roll(vec3 p,float a){ float c=cos(a),s=sin(a); return vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z); }":""}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
${n?"if(uv.y>.5&&uv.x>1.5) objectNormal=roll(objectNormal,aBrake.y);":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCar=position; vPart=uv; vEye=${n?"vec3(0.,1.,1.)":"normalize((inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz-position)"}; ${n?`vBrake=aBrake.xz; vPic=aPic; if(uv.y>.5&&uv.x>1.5){ vec3 c=vec3(0.,${Vt(s.R)},uv.y<1.5?${Vt(s.wf)}:${Vt(s.wr)}); transformed=roll(transformed-c,aBrake.y)+c; }`:""}`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vCar; varying vec3 vEye; varying vec2 vPart; uniform vec3 uAccent; uniform float uHead; ${n?`varying vec2 vBrake; varying vec2 vPic; uniform sampler2D uPic,uPlate;
#define BRK vBrake.x`:`uniform float uBrake;
#define BRK uBrake`}
      float box(vec2 p, vec2 b){ vec2 d=abs(p)-b; float s=length(max(d,0.))+min(max(d.x,d.y),0.)-.012, a=max(fwidth(s),.0008); return 1.-smoothstep(-a,a,s); }
      float sbox(vec2 p,vec2 b){ vec2 d=abs(p)-b; return step(length(max(d,0.))+min(max(d.x,d.y),0.),.014); }
      float h3(vec3 p){ return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5); } float vn(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); vec2 e=vec2(0.,1.); return mix(mix(mix(h3(i),h3(i+e.yxx),f.x),mix(h3(i+e.xyx),h3(i+e.yyx),f.x),f.y),mix(mix(h3(i+e.xxy),h3(i+e.yxy),f.x),mix(h3(i+e.xyy),h3(i+e.yyy),f.x),f.y),f.z); }
      float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); }
      float line(float d,float w){ float a=max(fwidth(d),.0006); return 1.-smoothstep(w,w+a,abs(d)); }`).replace("#include <color_fragment>",`#include <color_fragment>
      float x=vCar.x,y=vCar.y,z=vCar.z,ax=abs(x),v=vPart.x, code=floor(vPart.x+.001), glass=0.,trim=0.,chrome=0.,head=0.,rear=0.,tyre=0.,cut=0.,rimm=0.,matte=0.;
      vec3 glow=vec3(0.);
      if(code<2.){
        if(vPart.y<.5 && v<.45){ float d=min(length(vec2(z-${Vt(s.wf)},y-${Vt(s.R)})),length(vec2(z-${Vt(s.wr)},y-${Vt(s.R)}))); if(d<${Vt(s.R+.04)}) discard; }
        float back=step(z,0.)*max(vPart.y,step(z,${Vt(-o+.1)}));
        // side windows: a four-sided shape between belt line and roof rail
        float t=clamp((v-${Vt(Hi)})/${Vt(ki-Hi)},0.,1.); float a0=mix(${Vt(f)},${Vt(g)},t*t),a1=mix(${Vt(d)},${Vt(x)},t);
        float e=max(fwidth(z),.002), ev=max(fwidth(v),.002);
        float win=smoothstep(a0-e,a0+e,z)*(1.-smoothstep(a1-e,a1+e,z))*smoothstep(${Vt(Hi+.012)}-ev,${Vt(Hi+.012)}+ev,v)*(1.-smoothstep(${Vt(ki-.03)}-ev,${Vt(ki-.03)}+ev,v));
        float in2=smoothstep(a0+.02-e,a0+.02+e,z)*(1.-smoothstep(a1-.02-e,a1-.02+e,z))*smoothstep(${Vt(Hi+.026)}-ev,${Vt(Hi+.026)}+ev,v)*(1.-smoothstep(${Vt(ki-.05)}-ev,${Vt(ki-.05)}+ev,v));
        glass=in2*(1.-line(z-${Vt(s.pillar)},.03)); ${s.id==="regent"?"chrome=max(chrome,(win-in2)*step(v,.45)+(win-in2)*step(.62,v));":""} trim=max(trim,win*(1.-glass)*(1.-chrome));
        float mid=smoothstep(${Vt(ki+.012)}-ev,${Vt(ki+.012)}+ev,v+${s.id==="nord"?".03":"0."});
        float ws=mid*smoothstep(${Vt(h)}-e,${Vt(h)}+e,z)*(1.-smoothstep(${Vt(u)}-e,${Vt(u)}+e,z+ax*ax*.32)), rw=mid*smoothstep(${Vt(l)}-e,${Vt(l)}+e,z)*(1.-smoothstep(${Vt(c)}-e,${Vt(c)}+e,z));
        glass=max(glass,max(ws,rw)); ${s.id==="nord"?"glass=max(glass,mid*step(-.98,z)*step(z,.1));":""}
        ${s.id==="rosso"?"float sl=rw*step(.5,fract(z*11.))*step(ax,.42); glass*=1.-sl; trim=max(trim,sl);":""}
        trim=max(trim,1.-smoothstep(${Vt(s.sill+.045)},${Vt(s.sill+.05)},y));
        ${s.face<2?"{ vec2 q=vec2(z+.72+(y-.55)*.55,y-.55); float o=sbox(q,vec2(.1,.125))*step(v,.4)*(1.-vPart.y); float rimE=sbox(q,vec2(.112,.137))*step(v,.4)*(1.-vPart.y); cut=max(cut,0.); trim=max(trim,rimE); matte=max(matte,o); }":""}
        float hl=0.,LK=0.,LN=3.; vec2 LP=vec2(9.),LB=vec2(.1),LE=vec2(0.); float side=cut;
        ${E}
        ${D||n?"trim=max(trim,cut); cut=0.;":"if(cut>.5&&gl_FrontFacing) discard;"}
        float rl=0.; vec2 tp=vec2(vEye.x*sign(x),vEye.y)/min(-.35,vEye.z)*.03; if(back>.5){ ${y} }
        head=hl; float gap=0.;
        if(v<.42&&vPart.y<.5){ float dz=(y-.5)*.12; gap=max(line(z-${Vt(d-.1)}+dz,.0035),line(z-${Vt(s.pillar>-5?s.pillar-.16:-.58)}-dz,.0035))*step(${Vt(s.sill+.09)},y); gap=max(gap,line(y-${Vt(s.sill+.09)},.003)*step(${Vt(s.pillar>-5?s.pillar-.16:-.58)},z)*step(z,${Vt(d-.1)}));
          vec2 hd=vec2(z-${Vt((s.pillar>-5?s.pillar-.16:-.58)+.17)},y-${Vt(p(-.3)-.13)}); trim=max(trim,box(hd,vec2(.075,.003))); }
        if(v>.44&&z>${Vt(u+.03)}&&vPart.y<.5) gap=max(gap,line(ax-${Vt(M*.62)}-(${Vt(u)}-z)*.12,.0035)*step(z,${Vt(o-.24)}));
        if(v>.5&&vPart.y<.5) gap=max(gap,max(line(z-${Vt(u+.05)}+ax*ax*.3,.0035),line(z-${Vt(l-.05)},.0035)));
        gap=max(gap,line(z-${Vt(o-.24)}+ax*ax*.1,.003)*step(.43,v)*step(vPart.y,.5));
        ${D?"":`gap=max(gap,line(length(vec2(z-${Vt(s.wr+.02)},y-${Vt(p(s.wr)-.02)}))-.06,.003)*step(0.,x)*step(.3,v));`}
        gap*=1.-max(glass,max(trim,hl));
        ${s.id==="nord"?"float st=step(ax,.16)*step(.055,ax)*step(.5,v); diffuseColor.rgb=mix(diffuseColor.rgb,uAccent,st);":""}
        // clear-coated metallic: tiny flakes and a darker edge tone
        float vf=abs(normalize(vEye).y); ${D||n?"":"float fd=1.-smoothstep(1.5,5.,length(vW-cameraPosition)); diffuseColor.rgb*=1.+(hash(floor(vCar.xz*420.)+floor(vCar.y*420.))-.5)*.13*fd;"}
        diffuseColor.rgb*=1.-.9*gap; diffuseColor.rgb*=.4+.6*smoothstep(.12,.62,y);
        // lamp units: dark housing, projector lenses set back behind the cover, thin daylight strip
        float pr=0.,ring=0.,drl=0.; if(hl>.01){ vec2 q=LP+LE*.035; if(LK>.5){ float r=length(q)/LB.x, r0=length(LP)/LB.x; pr=1.-smoothstep(.34,.4,r); ring=smoothstep(.46,.5,r)*(1.-smoothstep(.56,.6,r)); drl=smoothstep(.8,.83,r0)*(1.-smoothstep(.9,.93,r0)); } else { float st=2.*LB.x/LN, cx=(floor(clamp((q.x+LB.x)/st,0.,LN-1.))+.5)*st-LB.x, r=length(vec2(q.x-cx,q.y))/min(LB.y,st*.5); pr=1.-smoothstep(.42,.5,r); ring=smoothstep(.6,.65,r)*(1.-smoothstep(.75,.8,r)); drl=1.-smoothstep(.0045,.007,abs(LP.y-LB.y*.86)); } }
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.019,.021),trim); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.004,.006,.008),glass); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.7),chrome); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03)+ring*.5,hl); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.002,.004),rear); diffuseColor.rgb*=1.-matte*.8;
        glow+=hl*uHead*(vec3(5.,5.6,6.6)*pr*${D?".8":"1.1"}+vec3(2.6,2.9,3.4)*drl)+rl*vec3(1.,.012,.02)*(2.+BRK*8.);
        ${D?"":"if(v<.4&&vPart.y<.5){ float mk=box(vec2(z-"+Vt(s.wf+s.R+.13)+",y-"+Vt(p(s.wf)-.16)+"),vec2(.035,.006)); glow+=mk*vec3(1.6,.45,.02); }"}
      } else if(code<3.){ diffuseColor.rgb=vec3(.016); trim=1.; } else if(code<4.){ diffuseColor.rgb=vec3(.34,.35,.38); chrome=1.; ${s.id==="regent"?"if(z>1.55&&y>.62&&ax>.2) glow+=uHead*vec3(2.6,2.9,3.4);":""} }
      else if(code<5.){ float rr=length(vec2(y,z)); diffuseColor.rgb=vec3(.017); tyre=1.; } else if(code<6.){ diffuseColor.rgb=uAccent; } else if(code<7.){ diffuseColor.rgb=vec3(.003); matte=1.; trim=1.; }
      else if(code<8.){ vec2 q=vec2(x,y)*46.; q.x+=mod(floor(q.y*1.1547),2.)*.5; vec2 c=vec2(fract(q.x)-.5,(fract(q.y*1.1547)-.5)*.866); c=abs(c); if(max(c.x,c.x*.5+c.y*.866)<.36) discard; diffuseColor.rgb=vec3(${s.id==="regent"?".45":".03"}); ${s.id==="regent"?"chrome=1.;":"trim=1.;"} }
      else if(code<9.){ diffuseColor.rgb=vec3(${I}); } else if(code<10.){ diffuseColor.rgb=vec3(${A}); rimm=1.; }
      else if(code<11.){ ${D||n?"":"float fd=1.-smoothstep(1.5,5.,length(vW-cameraPosition)); diffuseColor.rgb*=1.+(hash(floor(vCar.xz*420.)+floor(vCar.y*420.))-.5)*.13*fd;"} diffuseColor.rgb*=.4+.6*smoothstep(.12,.62,y); ${s.id==="rosso"?"if(z<-1.55){ float yy=y-.8+ax*ax*.03, hs=box(vec2(ax-.62,yy),vec2(.27,.012)); rear=hs; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.02,.002,.003),hs); glow+=hs*vec3(1.,.0,.012)*(1.1+BRK*6.); }":""} }
      else if(code<12.){ diffuseColor.rgb=vec3(.004,.006,.008); glass=1.; }
      else if(code<13.){ diffuseColor.rgb=vec3(.13,.002,.004); rear=1.; glow+=vec3(1.,.012,.02)*(1.3+BRK*6.); }
      else if(code<14.){ diffuseColor.rgb=vec3(.3); head=1.; glow+=uHead*vec3(3.6,4.,4.7); }
      else if(code<15.){ diffuseColor.rgb=vec3(.3,.08,.01); glow+=vec3(1.4,.4,.02); }
      ${n?`else { vec3 t=texture2D(uPic,vPic).rgb; diffuseColor.rgb=t; float red=clamp((t.r-max(t.g,t.b)*1.6)*2.2,0.,1.), lum=dot(t,vec3(.3,.6,.1));
        if(code<16.){ ${s.id==="auto"?"trim=.55; if(z>.88){ float hl=1.-smoothstep(.052,.062,length(vec2(ax-.32,y-.69))); head=hl; trim*=1.-hl; glow+=hl*uHead*vec3(3.,2.8,2.3); } if(z<-1.05&&ax>.3&&y>.45&&y<1.){ glow+=red*vec3(1.,.02,.02)*(1.+BRK*5.); }":"trim=.7;"} }
        else if(code<17.){ head=1.; glow+=uHead*vec3(3.,3.4,4.)*smoothstep(.06,.34,lum)*(1.-red); }
        else if(code<18.){ rear=1.; glow+=red*vec3(1.,.02,.02)*(1.1+BRK*6.); }
        else { vec4 pb=z>0.?vec4(${(s.pl?.f||[0,0,1,1]).map(Vt).join(",")}):vec4(${(s.pl?.b||[0,0,1,1]).map(Vt).join(",")}); vec2 pu=(vCar.xy-pb.xy)/max(pb.zw-pb.xy,vec2(.01)); if(z<0.) pu.x=1.-pu.x; float pn=mod(vBrake.y,8.); pu=clamp(pu,.01,.99); diffuseColor.rgb=texture2D(uPlate,vec2((mod(pn,2.)+pu.x)*.5,(floor(pn*.5)+1.-pu.y)*.25)).rgb; glow+=diffuseColor.rgb*.07; trim=1.; } }`:""}
      // road film: dust and dried spray, thick by the sills and wheels, almost none on a freshly washed race car
      float grime=0.; { float who=${n?".65+.5*fract(vBrake.y*.618)":".22"}; float n=vn(vCar*vec3(5.,7.,3.)${n?"+vBrake.y*7.":""})*.6+vn(vCar*vec3(21.,26.,15.))*.4; float dw=min(length(vec2(z-${Vt(s.wf)},y-${Vt(s.R)})),length(vec2(z-${Vt(s.wr)},y-${Vt(s.R)})));
        grime=smoothstep(.88,.25,y+(n-.5)*.5)*.8+smoothstep(${Vt(s.R+.42)},${Vt(s.R+.05)},dw+(n-.5)*.25)*.35+.1*n; grime*=who*(1.-max(head,rear)*.75)*(1.-glass*.7)*(1.-tyre*.5)*(1.-matte); grime=clamp(grime,0.,.8); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.105,.088,.068),grime*.8); }
      if(!gl_FrontFacing&&code>9.5&&code<11.5){ diffuseColor.rgb=vec3(.004); trim=1.; matte=1.; glass=0.; }
      if(!gl_FrontFacing&&code<3.){ diffuseColor.rgb=vec3(.004); trim=1.; matte=1.; glass=0.; chrome=0.; glow=vec3(0.); } // inside of the shell
      `).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(mix(mix(mix(mix(roughness,.5,trim),.03,max(glass,max(head,rear))),.16,chrome),.88,max(tyre,matte)),.3,rimm); roughnessFactor=mix(roughnessFactor,.82,grime*.9);").replace("#include <metalnessmap_fragment>","float metalnessFactor=mix(mix(mix(metalness,0.,max(max(trim,glass),max(tyre,max(head,rear)))),1.,chrome),.85,rimm)*(1.-grime);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=glow;").replace("#include <clearcoat_normal_fragment_begin>","#include <clearcoat_normal_fragment_begin>").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.clearcoat*=1.-grime; material.clearcoat*=1.-max(max(trim*.6,max(tyre,matte)),max(chrome,rimm*.6)); if(matte>.5){ material.specularColor*=0.; material.specularF90=0.; }`),e(F,!0)},r.customProgramCacheKey=()=>s.id+n+!!i,r}class va{constructor(t,e){this.spec=t,this.name=e}spec;name;x=0;y=0;z=0;h=0;vx=0;vz=0;steer=0;yawRate=0;slip=0;nitro=1;boosting=!1;onDeck=!1;roll=0;pitch=0;spin=0;hit=0;rough=!1;gas=0;braking=!1;airY=0;gx=0;gz=0;grade=0;prog=0;idx=0;done=0;lane=0;skill=1;stuck=0;get speed(){return Math.hypot(this.vx,this.vz)}get fwd(){return this.vx*Math.sin(this.h)+this.vz*Math.cos(this.h)}step(t,e,n,i=1){const r=this.spec,a=Math.sin(this.h),o=Math.cos(this.h);let l=this.vx*a+this.vz*o,c=this.vx*o-this.vz*a;this.rough=!this.onDeck&&!e.onRoad(this.x,this.z),this.gas=t.gas,this.braking=t.brake>.05&&l>1,this.boosting=t.nitro&&this.nitro>.02&&l>5,this.nitro=de(this.nitro+(this.boosting?-.24:.035+Math.min(.12,Math.abs(this.slip)*.25))*n);const h=r.vmax*i*(this.boosting?1.16:1)*(this.rough?.42:1),u=de(l/h,0,1.4);t.gas>0?l+=t.gas*r.acc*i*(this.boosting?1.7:1)*Math.max(-.6,(1-u*u*u)*(1-.35*u))*n:l-=Math.sign(l)*Math.min(Math.abs(l),(1.2+Math.abs(l)*.03)*n),l>h&&(l=Rn(l,h,this.rough?1.6:.6,n)),t.brake>0&&(l=l>.6?Math.max(0,l-t.brake*27*n):Math.max(-13,l-t.brake*9*n)),e.ground&&(l+=Math.sin(this.gx)*8*n),t.hand&&(l-=Math.sign(l)*Math.min(Math.abs(l),9*n));const f=Math.abs(l),d=r.grip*(this.rough?.6:1),g=Math.min(f/5.2,23*d/Math.max(f,9))*(t.hand?1.55:1.12);this.steer=Rn(this.steer,t.steer,t.steer?7:11,n),this.yawRate=Rn(this.yawRate,this.steer*g*Math.sign(l||1),9,n),this.h-=this.yawRate*n;const x=c,p=(t.hand?1.5:this.boosting?4.4:6.2-de(f/90)*2.2)*d,m=Math.sin(this.h),v=Math.cos(this.h),M=l*a+c*o,_=l*o-c*a;l=M*m+_*v,c=M*v-_*m,c*=Math.exp(-p*n),l=Math.sign(l)*Math.hypot(l,0)+Math.sign(l)*Math.abs(x-c)*0,this.slip=Rn(this.slip,de(c/9,-1,1),12,n),this.vx=l*m+c*v,this.vz=l*v-c*m;const w=this.x,S=this.z;this.x+=this.vx*n,this.z+=this.vz*n,e.ground||this.deck(w,S),this.collide(e),this.stand(e,n),this.hit=Math.max(0,this.hit-n*3),this.spin+=l/r.R*n,this.roll=Rn(this.roll,de(this.yawRate*f*.0022,-.07,.07),7,n),this.pitch=Rn(this.pitch,de((t.brake>0?.03:0)-t.gas*.018,-.03,.03),5,n)}stand(t,e){const n=t.ground;if(!n)return;const i=Math.sin(this.h),r=Math.cos(this.h),a=this.x,o=this.z,l=n(a+i*1.4,o+r*1.4),c=n(a-i*1.4,o-r*1.4),h=n(a+r*.9,o-i*.9),u=n(a-r*.9,o+i*.9);this.y=(l+c+h+u)/4,this.gx=Rn(this.gx,-Math.atan((l-c)/2.8),14,e),this.gz=Rn(this.gz,Math.atan((h-u)/1.8),14,e),this.grade=Math.tan(-this.gx)}deck(t,e){const n=this.x>Ve.x0&&this.x<Ve.x1,i=this.z>Ve.z0&&this.z<Ve.z1,r=li(this.x),a=t>Ve.x0&&t<Ve.x1,o=e>Ve.z0&&e<Ve.z1;if(n&&i&&(!a||r<.25&&!this.onDeck)&&(this.onDeck=!0),this.onDeck)if(!n)this.onDeck=!1;else{const l=Ve.z0+1.3,c=Ve.z1-1.3;(this.z<l||this.z>c)&&(r<.12?this.onDeck=i:(this.z=de(this.z,l,c),this.bump(Math.abs(this.vz)),this.vz*=-.25))}else n&&i&&r<4.8&&(this.z=Math.abs(e-Ve.z0)<Math.abs(e-Ve.z1)?Ve.z0-.1:Ve.z1+.1,o&&(this.x=t),this.bump(Math.abs(this.vz)),this.vz*=-.3);this.y=Rn(this.y,this.onDeck?r:0,40,1/60)}bump(t){t>2&&(this.hit=Math.max(this.hit,de(t/22)))}collide(t){if(!this.onDeck)for(const e of[1.35,-1.35]){const n=Math.sin(this.h)*e,i=Math.cos(this.h)*e;let r=this.x+n,a=this.z+i;const o=.98,l=new Set;for(const[c,h]of[[-o,-o],[o,-o],[-o,o],[o,o]]){const u=t.key(r+c,a+h);if(l.has(u))continue;l.add(u);const f=t.walls.get(u);if(f)for(let g=0;g<f.length;g+=4){const x=f[g+2]-f[g],p=f[g+3]-f[g+1],m=de(((r-f[g])*x+(a-f[g+1])*p)/(x*x+p*p||1)),v=r-f[g]-x*m,M=a-f[g+1]-p*m,_=Math.hypot(v,M);_<o&&_>1e-4&&(this.push(v/_,M/_,o-_,e,.25),r=this.x+n,a=this.z+i)}const d=t.posts.get(u);if(d)for(let g=0;g<d.length;g+=3){const x=r-d[g],p=a-d[g+1],m=Math.hypot(x,p),v=o*.85+d[g+2];m<v&&m>1e-4&&(this.push(x/m,p/m,v-m,e,.2),r=this.x+n,a=this.z+i)}}}}push(t,e,n,i,r){this.x+=t*n,this.z+=e*n;const a=this.vx*t+this.vz*e;if(a<0){this.vx-=t*a*(1+r),this.vz-=e*a*(1+r),this.vx*=.985,this.vz*=.985,this.bump(-a);const o=t*Math.cos(this.h)-e*Math.sin(this.h);this.h+=de(o*i*-a*.004,-.06,.06)}}}function ph(s,t){if(Math.abs(s.y-t.y)>2)return 0;const e=s.x-t.x,n=s.z-t.z;if(e*e+n*n>30)return 0;let i=0;for(const r of[1.25,-1.25])for(const a of[1.25,-1.25]){const o=s.x+Math.sin(s.h)*r-t.x-Math.sin(t.h)*a,l=s.z+Math.cos(s.h)*r-t.z-Math.cos(t.h)*a,c=Math.hypot(o,l);if(c<1.95&&c>.001){const h=o/c,u=l/c,f=(1.95-c)/2;s.x+=h*f,s.z+=u*f,t.x-=h*f,t.z-=u*f;const d=(s.vx-t.vx)*h+(s.vz-t.vz)*u;if(d<0){const g=d*.6;s.vx-=h*g,s.vz-=u*g,t.vx+=h*g,t.vz+=u*g,i=Math.max(i,-d)}}}return i>2&&(s.hit=Math.max(s.hit,de(i/20)),t.hit=Math.max(t.hit,de(i/20))),i}class mh{n;half=4.2;P;S;V;len;constructor(t,e,n=19,i=17){let r=t.length/2,a=0,o=1e9;for(let l=0;l<r;l++){const c=Math.hypot(t[l*2]/10-e[0],t[l*2+1]/10-e[1]);c<o&&(o=c,a=l)}this.n=r,this.P=new Float32Array(r*2);for(let l=0;l<r;l++)this.P[l*2]=t[(l+a)%r*2]/10,this.P[l*2+1]=t[(l+a)%r*2+1]/10;this.S=new Float32Array(r+1);for(let l=0;l<r;l++){const[c,h]=[this.at(l),this.at(l+1)];this.S[l+1]=this.S[l]+Math.hypot(c[0]-h[0],c[1]-h[1])}this.len=this.S[r],this.V=new Float32Array(r);for(let l=0;l<r;l++){const c=Math.abs(Si(this.dir(l+2),this.dir(l-2)))/24;this.V[l]=Math.min(105,Math.sqrt(n/Math.max(c,.0012)))}for(let l=0;l<2;l++)for(let c=r-1;c>=0;c--){const h=(c+1)%r;this.V[c]=Math.min(this.V[c],Math.sqrt(this.V[h]**2+2*i*(this.S[c+1]-this.S[c])))}}at(t){return t=(t%this.n+this.n)%this.n,[this.P[t*2],this.P[t*2+1]]}dir(t){const e=this.at(t),n=this.at(t+1);return Math.atan2(n[0]-e[0],n[1]-e[1])}track(t){let e=t.idx,n=1e9;for(let c=-6;c<14;c++){const[h,u]=this.at(t.idx+c),f=(h-t.x)**2+(u-t.z)**2;f<n&&(n=f,e=t.idx+c)}n<3600&&(t.idx=e);const i=Math.floor(t.idx/this.n),r=(t.idx%this.n+this.n)%this.n,a=this.dir(r),[o,l]=this.at(r);return t.prog=i*this.len+this.S[r]+(t.x-o)*Math.sin(a)+(t.z-l)*Math.cos(a),Math.sqrt(n)}}function gh(s,t,e,n,i){const r=s.speed,a=2+Math.round(de(r*.42,6,34)/6),[o,l]=t.at(s.idx+a),c=t.dir(s.idx+a);let h=s.lane;const u=Math.sin(s.h),f=Math.cos(s.h);for(const w of e){if(w===s)continue;const S=w.x-s.x,E=w.z-s.z,y=S*u+E*f,A=S*f-E*u;y>0&&y<8+r*.6&&Math.abs(A)<2.6&&w.speed<r+3&&(h+=A>0?-3:3)}h=de(h,-t.half,t.half);const d=o+Math.cos(c)*h,g=l-Math.sin(c)*h,x=Si(Math.atan2(d-s.x,g-s.z),s.h);let p=-x*2.6;if(t.half<4){const w=Si(t.dir(s.idx+4),t.dir(s.idx))/24,S=Math.hypot(d-s.x,g-s.z);p=-(x-w*S/2)*2.6-w*r/Math.max(.05,Math.min(r/5.2,23*s.spec.grip/Math.max(r,9))*1.12)}const m=s.prog-n.prog,v=de(1-m/900,.84,1.1),M=((s.idx+1+Math.round(r*.02))%t.n+t.n)%t.n,_=Math.min(t.V[M]*(.9+s.skill*.1),s.spec.vmax)*v;return{gas:r<_?1:0,brake:r>_+2?de((r-_)/8):0,steer:de(p,-1,1),hand:!1,nitro:s.nitro>.6&&t.V[M]>80&&Math.sin(i*.4+s.lane*5)>.2}}class hx{constructor(t,e,n){this.w=t,t.map.roads.forEach((a,o)=>{if(a[0]>5)return;const l=a[5][0],c=a[5][a[5].length-1],h=(u,f)=>{this.ends.has(u)||this.ends.set(u,[]),this.ends.get(u).push([o,f])};if(h(l,1),a[4]||h(c,-1),a[0]<5)for(let u=0;u<a[5].length-1;u++)this.segs.push([o,u])});const r=[0,1,2,0,1,3,0,2];for(let a=0;a<n;a++){const o=r[a%r.length],l=new va(e[o],"");l.road=-1,l.kind=o,l.seg=0,l.dirn=1,l.t=0,l.v=o===3?8:9+a%5*1.6,l.lane=a%2,l.y=-50,this.cars.push(l)}}w;cars=[];ends=new Map;segs=[];node(t){const e=this.w.map.nodes;return[e[t*2]/10,e[t*2+1]/10]}step(t,e){let n=3;for(const i of this.cars){if(i.road<0||Math.hypot(i.x-t.x,i.z-t.z)>430){n-- >0&&this.place(i,t);continue}const r=this.w.map.roads[i.road],a=r[5];if(i.hit>.15||i.stuck>0){i.stuck=i.hit>.15?2.5:i.stuck-e,i.x+=i.vx*e,i.z+=i.vz*e,i.vx*=Math.exp(-1.6*e),i.vz*=Math.exp(-1.6*e),i.hit=Math.max(0,i.hit-e),i.stuck<=0&&(i.road=-1);continue}const o=this.node(a[i.seg]),l=this.node(a[i.seg+i.dirn]),c=Math.hypot(l[0]-o[0],l[1]-o[1])||1,h=(l[0]-o[0])/c,u=(l[1]-o[1])/c;let f=i.v*(r[0]<2?1.5:1);for(const M of[t,...this.cars]){if(M===i)continue;const _=M.x-i.x,w=M.z-i.z,S=_*h+w*u;S>0&&S<15&&Math.abs(_*u-w*h)<1.9&&Math.abs(M.y-i.y)<2&&(f=Math.min(f,Math.max(0,(S-6)*1.6)))}const d=Rn(i.speed,f,2,e);i.t+=d*e;const g=r[4]?(i.lane?.5:-.5)*Math.min(3.6,r[2]/10-3):r[2]/40,x=o[0]+h*i.t+u*g,p=o[1]+u*i.t-h*g,m=Rn(i.x,x,5,e),v=Rn(i.z,p,5,e);if(i.h+=Si(Math.atan2(h,u),i.h)*(1-Math.exp(-6*e)),i.x=m,i.z=v,i.vx=h*d,i.vz=u*d,i.y=r[3]?li(i.x):0,i.stand(this.w,e),i.braking=f<d-1,i.spin+=d/i.spec.R*e,i.t>=c&&(i.t-=c,i.seg+=i.dirn,i.dirn>0?i.seg>=a.length-1:i.seg<=0)){const _=a[i.dirn>0?a.length-1:0],w=(this.ends.get(_)||[]).filter(([y])=>y!==i.road);if(!w.length){i.road=-1;continue}const[S,E]=w[Math.floor(Math.random()*w.length)];i.road=S,i.dirn=E,i.seg=E>0?0:this.w.map.roads[S][5].length-1}}}place(t,e){for(let n=0;n<40;n++){const[i,r]=this.segs[Math.floor(Math.random()*this.segs.length)],a=this.w.map.roads[i],o=this.node(a[5][r]),l=Math.hypot(o[0]-e.x,o[1]-e.z);if(l<190||l>400)continue;const c=this.node(a[5][r+1]);if((o[0]-e.x)*Math.sin(e.h)+(o[1]-e.z)*Math.cos(e.h)<0&&n<30||this.cars.some(d=>d!==t&&Math.hypot(d.x-o[0],d.z-o[1])<14))continue;t.road=i,t.seg=r,t.dirn=1,t.t=0;const u=Math.hypot(c[0]-o[0],c[1]-o[1])||1,f=a[4]?(t.lane?.5:-.5)*Math.min(3.6,a[2]/10-3):a[2]/40;t.x=o[0]+(c[1]-o[1])/u*f,t.z=o[1]-(c[0]-o[0])/u*f,t.h=Math.atan2(c[0]-o[0],c[1]-o[1]),t.vx=Math.sin(t.h)*t.v,t.vz=Math.cos(t.h)*t.v,t.hit=t.stuck=0,t.y=a[3]?li(t.x):0,t.stand(this.w,9);return}}}const _a={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Zs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ux=new $s(-1,1,1,-1,0,1);class fx extends xe{constructor(){super(),this.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ne([0,2,0,0,2,0],2))}}const dx=new fx;class Ra{constructor(t){this._mesh=new oe(dx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ux)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Lu extends Zs{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ae?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ca.clone(t.uniforms),this.material=new Ae({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ra(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class xh extends Zs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class px extends Zs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class mx{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Bt);this._width=n.width,this._height=n.height,e=new an(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Lu(_a),this.copyPass.material.blending=ci,this.timer=new Qd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}xh!==void 0&&(a instanceof xh?n=!0:a instanceof px&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Bt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class gx extends Zs{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Kt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}const xx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Kt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class qs extends Zs{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Bt(t.x,t.y):new Bt(256,256),this.clearColor=new Kt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new an(r,a,{type:gn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new an(r,a,{type:gn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new an(r,a,{type:gn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=xx;this.highPassUniforms=Ca.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ae({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Bt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ca.clone(_a.uniforms),this.blendMaterial=new Ae({uniforms:this.copyUniforms,vertexShader:_a.vertexShader,fragmentShader:_a.fragmentShader,premultipliedAlpha:!0,blending:wi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Kt,this._oldClearAlpha=1,this._basic=new Le,this._fsQuad=new Ra(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Bt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=qs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=qs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[],n=t/3;for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(n*n))/n);return new Ae({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Bt(.5,.5)},direction:{value:new Bt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {

					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;

					for ( int i = 1; i < KERNEL_RADIUS; i ++ ) {

						float x = float( i );
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Ae({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}qs.BlurDirectionX=new Bt(1,0);qs.BlurDirectionY=new Bt(0,1);class Al{constructor(t,e){this.n=t,this.smoke=e;const n=new Ae({uniforms:{uC:{value:new B(.32,.31,.33)}},transparent:!0,depthWrite:!1,blending:e?as:wi,vertexShader:`attribute float aLife; varying vec2 vU; varying float vL; void main(){ vU=position.xy*2.; vL=aLife; vec3 c=instanceMatrix[3].xyz, v=instanceMatrix[2].xyz; float s=instanceMatrix[0].x; vec4 mv=viewMatrix*vec4(c,1.); ${e?"mv.xy+=position.xy*s;":"vec3 vv=(viewMatrix*vec4(v,0.)).xyz; vec2 dir=normalize(vv.xy+1e-4); mv.xy+=dir*position.y*(.05+length(vv.xy)*.045)+vec2(-dir.y,dir.x)*position.x*.035;"} gl_Position=aLife<=0.?vec4(2.,2.,2.,1.):projectionMatrix*mv; }`,fragmentShader:e?"varying vec2 vU; varying float vL; uniform vec3 uC; void main(){ float r=length(vU); gl_FragColor=vec4(uC,smoothstep(1.,0.,r)*vL*.3); }":"varying vec2 vU; varying float vL; void main(){ gl_FragColor=vec4(mix(vec3(3.,.7,.1),vec3(7.,5.,2.6),vL)*smoothstep(1.,.2,length(vU)),1.); }"});this.mesh=new Ye(new He(1,1),n,t),this.a=new ui(new Float32Array(t),1),this.mesh.geometry.setAttribute("aLife",this.a),this.mesh.frustumCulled=!1,this.d=new Float32Array(t*9),this.mesh.renderOrder=5}n;smoke;mesh;floor=.02;d;next=0;live=0;m=new he;a;emit(t,e,n,i,r,a,o,l=1){const c=this.next*9;this.d.set([t,e,n,i,r,a,o,o,l],c),this.next=(this.next+1)%this.n}step(t){this.live=0;for(let e=0;e<this.n;e++){const n=e*9,i=this.d;if(i[n+6]<=0){this.a.array[e]=0;continue}this.live++,i[n+6]-=t,i[n+4]+=(this.smoke?.6:-14)*t;const r=this.smoke?Math.exp(-2*t):1;i[n+3]*=r,i[n+5]*=r,i[n]+=i[n+3]*t,i[n+1]+=i[n+4]*t,i[n+2]+=i[n+5]*t,!this.smoke&&i[n+1]<this.floor&&(i[n+1]=this.floor,i[n+4]*=-.4);const a=Math.max(0,i[n+6]/i[n+7]),o=this.smoke?i[n+8]*(1+(1-a)*2.6):1;this.m.set(o,0,i[n+3],i[n],0,o,i[n+4],i[n+1],0,0,i[n+5],i[n+2],0,0,0,1),this.mesh.setMatrixAt(e,this.m),this.a.array[e]=a}this.mesh.instanceMatrix.needsUpdate=!0,this.a.needsUpdate=!0}}class vx{constructor(t=900){this.n=t;const e=new xe;this.p=new Se(new Float32Array(t*12),3),this.c=new Se(new Float32Array(t*4),1),e.setAttribute("position",this.p),e.setAttribute("aA",this.c);const n=[];for(let i=0;i<t;i++)n.push(i*4,i*4+1,i*4+2,i*4+1,i*4+3,i*4+2);e.setIndex(n),this.mesh=new oe(e,new Ae({transparent:!0,depthWrite:!1,side:Te,vertexShader:"attribute float aA; varying float vA; void main(){ vA=aA; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:"varying float vA; void main(){ gl_FragColor=vec4(0.,0.,0.,vA*.6); }"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-4}n;mesh;p;c;i=0;last=new Map;add(t,e,n,i,r,a){const o=this.last.get(t);if(a<.15){o&&this.last.delete(t);return}const l=.13,c=Math.cos(r)*l,h=-Math.sin(r)*l,u=[e-c,n+.04,i-h,e+c,n+.04,i+h,e,i];if(!o){this.last.set(t,u);return}Math.hypot(o[6]-e,o[7]-i)<.5||(this.p.array.set([...o.slice(0,6),...u.slice(0,6)],this.i*12),this.c.array.set([a,a,a,a],this.i*4),this.i=(this.i+1)%this.n,this.p.needsUpdate=this.c.needsUpdate=!0,this.last.set(t,u))}}class _x{rt=new an(2,2,{type:gn,generateMipmaps:!1});cam=new Pn;every=1;n=0;size(t,e,n){this.rt.setSize(Math.max(2,Math.round(t*n)),Math.max(2,Math.round(e*n)))}render(t,e,n,i,r,a=!1){const o=this.cam,l=n.getWorldDirection(new B),c=n.getWorldPosition(new B),h=new B(0,1,0).applyQuaternion(n.quaternion);if(o.position.set(c.x,-c.y,c.z),o.up.set(h.x,-h.y,h.z),o.lookAt(c.x+l.x,-(c.y+l.y),c.z+l.z),o.projectionMatrix.copy(n.projectionMatrix),o.projectionMatrixInverse.copy(n.projectionMatrixInverse),o.updateMatrixWorld(),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(o.projectionMatrix).multiply(o.matrixWorldInverse),this.n++%this.every)return;if(a){const f=new Vi(new B(0,1,0),.02).applyMatrix4(o.matrixWorldInverse),d=o.projectionMatrix.elements,g=new Fe(f.normal.x,f.normal.y,f.normal.z,f.constant),x=new Fe((Math.sign(g.x)+d[8])/d[0],(Math.sign(g.y)+d[9])/d[5],-1,(1+d[10])/d[14]);g.multiplyScalar(2/g.dot(x)),d[2]=g.x,d[6]=g.y,d[10]=g.z+1,d[14]=g.w}const u=i.map(f=>f.visible);i.forEach(f=>f.visible=!1),t.setRenderTarget(this.rt),t.clear(),t.render(e,o),t.setRenderTarget(null),i.forEach((f,d)=>f.visible=u[d])}}const Mx={uniforms:{tDiffuse:{value:null},uSpeed:{value:0},uTime:{value:0},uGrade:{value:1},uDay:{value:0},uAspect:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 vUv; uniform sampler2D tDiffuse; uniform float uSpeed,uTime,uGrade,uAspect,uDay;
  vec3 aces(vec3 x){ const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777), b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=a*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081); return clamp(b*x,0.,1.); }
  void main(){ vec2 c=vUv-vec2(.5,.46); float r=length(c*vec2(uAspect,1.)*.8), b=uSpeed*smoothstep(.22,1.,r); vec3 col=vec3(0.); float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2))+uTime)*43758.5);
    if(b>.002){ for(int i=0;i<8;i++){ float k=(float(i)+n)/8.; vec2 u=vUv-c*k*b*.09; float ca=.0022*b*k; col+=vec3(texture2D(tDiffuse,u+c*ca).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u-c*ca).b); } col/=8.; } else col=texture2D(tDiffuse,vUv).rgb;
    col=aces(max(col,0.)*mix(1.75,1.3,uDay)); float l=dot(col,vec3(.2126,.7152,.0722)); vec3 g=col; g=mix(g*mix(vec3(.86,1.,1.16),vec3(.96,1.,1.06),uDay),g*mix(vec3(1.09,1.,.9),vec3(1.035,1.,.96),uDay),smoothstep(.12,.62,l)); g=mix(vec3(dot(g,vec3(.2126,.7152,.0722))),g,1.16); g=mix(g,g*g*(3.-2.*g),mix(.32,.2,uDay)); g+=vec3(.0,.006,.016)*(1.-l)*(1.-uDay); col=mix(col,g,uGrade); col*=1.-mix(.42,.16,uDay)*smoothstep(.35,1.15,r)*uGrade; col=max(col,0.);
    col=mix(col*12.92,1.055*pow(col,vec3(1./2.4))-.055,step(.0031308,col)); col+=(n-.5)*.018; gl_FragColor=vec4(col,1.); }`};class yx extends Zs{rt=new an(2,2,{type:gn,depthBuffer:!1});on={value:1};a;b;ua;ub;constructor(t,e){super();const n="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }";this.ua={...t.u,tDepth:{value:null},uInv:{value:e.projectionMatrixInverse},uWorld:{value:e.matrixWorld}},this.ub={tColor:{value:null},tFog:{value:this.rt.texture},tDepth:{value:null},uLow:{value:new Bt},uFogOn:this.on},this.a=new Ra(new Ae({uniforms:this.ua,vertexShader:n,fragmentShader:t.march,depthTest:!1,depthWrite:!1})),this.b=new Ra(new Ae({uniforms:this.ub,vertexShader:n,fragmentShader:t.join,depthTest:!1,depthWrite:!1}))}setSize(t,e){const n=Math.max(2,Math.round(t*.36)),i=Math.max(2,Math.round(e*.36));this.rt.setSize(n,i),this.ub.uLow.value.set(1/n,1/i)}render(t,e,n){this.ua.tDepth.value=this.ub.tDepth.value=n.depthTexture,this.ub.tColor.value=n.texture,this.on.value&&(t.setRenderTarget(this.rt),this.a.render(t)),t.setRenderTarget(this.renderToScreen?null:e),this.b.render(t)}}class bx{fog=null;comp;bloom;grade;constructor(t,e,n,i){const r=t.getDrawingBufferSize(new Bt);this.comp=new mx(t,new an(r.x,r.y,{type:gn,samples:2,...i?{depthTexture:new hs(r.x,r.y,kn)}:{}})),this.comp.addPass(new gx(e,n)),i&&this.comp.addPass(this.fog=new yx(i,n)),this.bloom=new qs(new Bt(r.x/2,r.y/2),.42,.62,1),this.comp.addPass(this.bloom),this.grade=new Lu(Mx),this.grade.renderToScreen=!0,this.comp.addPass(this.grade)}setTime(t){this.grade.uniforms.uDay.value=1-t,this.bloom.strength=.16+t*.26,this.bloom.threshold=1.7-t*.75}setDay(t){this.grade.uniforms.uDay.value=t?1:0,this.bloom.strength=t?.14:.42,this.bloom.threshold=t?1.5:1}size(t,e,n){this.comp.setPixelRatio(n),this.comp.setSize(t,e),this.bloom.setSize(t*n/2,e*n/2),this.grade.uniforms.uAspect.value=t/e}}class Sx{c=null;out;mus;e=null;sq;wind;windF;noise;beat=0;at=0;lastHit=0;muted=!1;music=!0;song=!1;rpm=.2;gear=1;start(){if(this.c){this.c.resume();return}const t=this.c=new AudioContext,e=(u,f)=>{const d=t.createGain();return d.gain.setValueAtTime(u,0),d.gain.value=u,d.connect(f),d},n=t.createDynamicsCompressor();n.connect(t.destination),this.out=e(this.level(),n),this.mus=e(this.music&&!this.song?.3:0,this.out),this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate);const i=this.noise.getChannelData(0);for(let u=0;u<i.length;u++)i[u]=Math.random()*2-1;const r=t.createBiquadFilter();r.type="lowpass",r.Q.value=1.4;const a=t.createWaveShaper(),o=new Float32Array(257);for(let u=0;u<257;u++)o[u]=Math.tanh((u/128-1)*2.6);a.curve=o;const l=e(0,this.out);r.connect(a),a.connect(l);const c=[1,.5,1.503,2.01].map((u,f)=>{const d=t.createOscillator();return d.type=f===1?"square":"sawtooth",d.connect(e([.5,.34,.2,.13][f],r)),d.start(),d});this.e={o:c,lp:r,g:l};const h=(u,f,d)=>{const g=t.createBufferSource(),x=t.createBiquadFilter();g.buffer=this.noise,g.loop=!0,x.type=u,x.frequency.value=f,x.Q.value=d;const p=e(0,this.out);return g.connect(x),x.connect(p),g.start(),[p,x]};[this.sq]=h("bandpass",1500,4),[this.wind,this.windF]=h("lowpass",500,.4),this.at=t.currentTime+.1}level(){return this.muted?0:this.song?.4:.7}set(t,e){this[t]=e,this.apply()}radio(t){this.song=t,this.apply()}apply(){this.c&&(this.out.gain.setTargetAtTime(this.level(),this.c.currentTime,.03),this.mus.gain.setTargetAtTime(this.music&&!this.song?.3:0,this.c.currentTime,.05))}frame(t,e,n,i,r,a){const o=this.c,l=this.e;if(!o||!l)return;const c=o.currentTime,h=de(t/e),u=[0,.13,.27,.42,.59,.78,1.3];let f=1;for(;f<6&&h>u[f];)f++;this.gear=f;const d=de((h-u[f-1])/(u[f]-u[f-1]));this.rpm+=((f===1?.18+d*.82:.5+d*.5)*(.86+n*.14)-this.rpm)*.18;const g=38+this.rpm*150;[1,.5,1.503,2.01].forEach((x,p)=>l.o[p].frequency.setTargetAtTime(g*x,c,.02)),l.lp.frequency.setTargetAtTime(260+this.rpm*1500*(.45+n*.55)+(r?900:0),c,.04),l.g.gain.setTargetAtTime(a?.05+n*.07+(r?.03:0):0,c,.06),this.sq.gain.setTargetAtTime(a?de(Math.abs(i)*1.6-.35,0,.6)*.3*de(t/12):0,c,.05),this.wind.gain.setTargetAtTime(a?h*h*.22+(r?.16:0):0,c,.1),this.windF.frequency.setTargetAtTime(300+h*900+(r?1400:0),c,.1),this.seq(o)}seq(t){const e=.14423076923076922;for(this.at<t.currentTime-.5&&(this.at=t.currentTime+.05);this.at<t.currentTime+.18;){const n=this.beat++,i=n%16,r=Math.floor(n/16),a=this.at,o=[40,40,41,38][Math.floor(r/2)%4],l=h=>440*2**((h-69)/12);([0,6,10].includes(i)||r%4===3&&i===14)&&this.kick(a),i===8&&this.hiss(a,.16,.5,1800),(i%2===0||r%2&&i>12)&&this.hiss(a,.03,.13,8e3),[0,3,6,10,13].includes(i)&&this.note(l(o-12),a,.24,"triangle",.55,700);const c=[0,1,4,5,7,8,10,12];r%8>1&&(n*5+r*3)%8<3&&this.note(l(o+24+c[(n*n+r*5)%8]),a,.13,"sawtooth",.1,2600),i===0&&[0,7,12,13].forEach(h=>this.note(l(o+12+h),a,e*15,"sawtooth",.035,900)),this.at+=e}}note(t,e,n,i,r,a){const o=this.c,l=o.createOscillator(),c=o.createGain(),h=o.createBiquadFilter();l.type=i,l.frequency.value=t,h.type="lowpass",h.frequency.setValueAtTime(a,e),h.frequency.exponentialRampToValueAtTime(a*.4,e+n),c.gain.setValueAtTime(0,0),c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(r,e+.01),c.gain.exponentialRampToValueAtTime(8e-4,e+n),l.connect(h),h.connect(c),c.connect(this.mus),l.start(e),l.stop(e+n+.02)}kick(t){const e=this.c,n=e.createOscillator(),i=e.createGain();n.frequency.setValueAtTime(150,t),n.frequency.exponentialRampToValueAtTime(42,t+.12),i.gain.setValueAtTime(0,0),i.gain.setValueAtTime(.95,t),i.gain.exponentialRampToValueAtTime(.001,t+.28),n.connect(i),i.connect(this.mus),n.start(t),n.stop(t+.3)}hiss(t,e,n,i,r=this.mus){const a=this.c,o=a.createBufferSource(),l=a.createBiquadFilter(),c=a.createGain();o.buffer=this.noise,l.type=i>1e3?"highpass":"lowpass",l.frequency.value=i,c.gain.setValueAtTime(0,0),c.gain.setValueAtTime(n,t),c.gain.exponentialRampToValueAtTime(.001,t+e),o.connect(l),l.connect(c),c.connect(r),o.start(t,Math.random()),o.stop(t+e+.02)}crash(t){const e=this.c;!e||e.currentTime-this.lastHit<.12||(this.lastHit=e.currentTime,this.hiss(e.currentTime,.2+t*.25,.3+t*.7,900,this.out),this.hiss(e.currentTime,.12,t*.3,3500,this.out))}beep(t){const e=this.c;if(!e)return;const n=e.createOscillator(),i=e.createGain(),r=e.currentTime;n.type="square",n.frequency.value=t?880:440,i.gain.setValueAtTime(0,0),i.gain.setValueAtTime(.16,r),i.gain.exponentialRampToValueAtTime(.001,r+(t?.6:.2)),n.connect(i),i.connect(this.out),n.start(r),n.stop(r+.65)}pause(t){this.c&&(t?this.c.suspend():this.c.resume())}}const pt={glassLit:0,glassDark:1,blue:2,stone:3,panel:4,red:5,white:6,floor:7,louvre:8,paving:9,tactile:10,steps:11,door:12,hedge:13,bark:14,tarmac:15},_e=2048,Cl=2048,ue=128;function wx(){const s=()=>{const c=document.createElement("canvas");return c.width=_e,c.height=Cl,c},t=s(),e=s(),n=t.getContext("2d"),i=e.getContext("2d"),r=$e(41);i.fillStyle="#000",i.fillRect(0,0,_e,Cl);const a=(c,h,u,f,d,g)=>{c.fillStyle=h,c.fillRect(u,f,d,g)},o=c=>c[Math.floor(r()*c.length)];for(const[c,h]of[[pt.glassLit,.42],[pt.glassDark,.13]]){const u=c*ue;a(n,"#0e2a33",0,u,_e,ue);for(let f=0;f<_e;f+=32)a(n,o(["#123540","#0f2c37","#17414c","#0c252f"]),f+2,u,29,ue),a(n,"#5d6b70",f,u,2,ue);for(let f=0;f<_e;f+=96)if(r()<h){const d=o(["#ffd9a2","#ffe6c0","#ffcf8d","#dfeaff","#ffe0ae"]),g=i.createLinearGradient(0,u,0,u+ue);g.addColorStop(0,d),g.addColorStop(1,"#b08a55"),i.globalAlpha=.3+r()*.6,i.fillStyle=g;const x=r()<.4?94:62;i.fillRect(f+2,u,x,ue),i.globalAlpha=1;for(let p=32;p<x;p+=32)a(i,"#000",f+p,u,2,ue);r()<.6&&a(i,"rgba(0,0,0,.6)",f+2+r()*x*.6,u,12+r()*14,ue)}}{const c=pt.blue*ue;a(n,"#14404f",0,c,_e,ue);for(let h=0;h<_e;h+=64){a(n,o(["#1a5162","#164656","#1f5b6c"]),h+3,c+3,58,59),a(n,o(["#1a5162","#164656","#1f5b6c"]),h+3,c+66,58,59);const u=i.createLinearGradient(0,c,0,c+ue);u.addColorStop(0,"#bfe4f2"),u.addColorStop(.5,"#6fa9bd"),u.addColorStop(1,"#c8b78c"),i.globalAlpha=.28+r()*.5,i.fillStyle=u,i.fillRect(h+3,c+3,58,59),i.fillRect(h+3,c+66,58,59),i.globalAlpha=1}}{const c=pt.stone*ue;a(n,"#77716a",0,c,_e,ue);for(let h=0;h<8;h++)for(let u=-r()*60;u<_e;){const f=26+r()*86;a(n,o(["#c7b993","#b5aa92","#8f8c85","#a8a49a","#d3c492","#9a9488","#bdb6a6","#7f7f7b","#c9b070"]),u+1,c+h*16+1,f-2,14),u+=f}}{const c=pt.panel*ue;a(n,"#9ea3a8",0,c,_e,ue);for(let h=0;h<_e;h+=64)a(n,o(["#a3a8ad","#9a9fa4","#a7abb0"]),h+1,c,62,ue),a(n,"#7b8085",h,c,1,ue);a(n,"#80858a",0,c+63,_e,1)}{const c=pt.red*ue;a(n,"#b5121d",0,c,_e,ue),a(i,"#3a0306",0,c,_e,ue);for(let h=0;h<_e;h+=32)a(n,"#3d0a0e",h,c,5,ue),a(i,"#000",h,c,5,ue)}a(n,"#dcdedd",0,pt.white*ue,_e,ue);{const c=pt.floor*ue;a(n,"#a9a294",0,c,_e,ue);for(let h=0;h<_e;h+=32)a(n,"#837d72",h,c,1,ue);for(let h=0;h<4;h++)a(n,"#837d72",0,c+h*32,_e,1);a(i,"#5a4526",0,c,_e,ue)}{const c=pt.louvre*ue;a(n,"#5c6166",0,c,_e,ue);for(let h=0;h<16;h++)a(n,"#8d9398",0,c+h*8,_e,4),a(n,"#2c3034",0,c+h*8+6,_e,2);for(let h=0;h<_e;h+=64)a(n,"#a5aaae",h,c,4,ue)}{const c=pt.paving*ue;for(let h=0;h<8;h++)for(let u=0;u<_e;u+=32)a(n,o(["#b3aa9b","#a89f90","#bdb4a6","#9f978a","#b0a28e"]),u,c+h*16,31,15);for(let h=0;h<500;h++)a(n,"rgba(60,50,40,.12)",r()*_e,c+r()*ue,3+r()*20,2+r()*6)}{const c=pt.tactile*ue;a(n,"#d9a514",0,c,_e,ue);for(let h=0;h<32;h++)for(let u=0;u<_e;u+=4)h%2===0&&u%8===0&&a(n,"#f3cb4e",u,c+h*4,3,3)}{const c=pt.steps*ue;for(let h=0;h<16;h++)a(n,"#9b958b",0,c+h*8,_e,8),a(n,"#c9c3b8",0,c+h*8,_e,2),a(n,"#5f5a52",0,c+h*8+6,_e,2)}{const c=pt.door*ue;a(n,"#c9cdd0",0,c,_e,ue);for(let h=0;h<_e;h+=48){a(n,"#17353d",h+3,c+10,42,114),a(n,"#c9cdd0",h+23,c+10,2,114),a(n,"#e8e2d0",h+19,c+62,3,22),a(n,"#e8e2d0",h+26,c+62,3,22);const u=i.createLinearGradient(0,c,0,c+ue);u.addColorStop(0,"#ffe7bd"),u.addColorStop(1,"#8a6a3c"),i.fillStyle=u,i.globalAlpha=.8,i.fillRect(h+3,c+10,20,114),i.fillRect(h+25,c+10,20,114),i.globalAlpha=1}}{const c=pt.hedge*ue;a(n,"#35502a",0,c,_e,ue);for(let h=0;h<9e3;h++)a(n,o(["#27401f","#466a35","#54793f","#1d3118","#3d5d2e"]),r()*_e,c+r()*ue,2+r()*4,2+r()*3)}{const c=pt.bark*ue;for(let h=0;h<32;h++)a(n,o(["#7b6b57","#6b5c4a","#88775f"]),0,c+h*4,_e,4)}{const c=pt.tarmac*ue;a(n,"#5b5a59",0,c,_e,ue);for(let h=0;h<9e3;h++){const u=60+r()*70;a(n,`rgba(${u},${u},${u},.5)`,r()*_e,c+r()*ue,1+r()*2,1+r()*2)}for(let h=0;h<90;h++)a(n,"rgba(20,20,20,.14)",r()*_e,c+r()*ue,6+r()*40,3+r()*12)}const l=c=>{const h=new fn(c);return h.colorSpace=Re,h.wrapS=Qn,h.flipY=!1,h.anisotropy=8,h};return{map:l(t),emissiveMap:l(e)}}class Oi{p=[];n=[];u=[];c=[];i=[];quad(t,e,n,i,r,a=0,o=0,l=1,c=0,h=1,u=16777215,f=h){const d=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],g=[i[0]-t[0]||n[0]-e[0],i[1]-t[1]||n[1]-e[1],i[2]-t[2]||n[2]-e[2]];let x=d[1]*g[2]-d[2]*g[1],p=d[2]*g[0]-d[0]*g[2],m=d[0]*g[1]-d[1]*g[0];const v=Math.hypot(x,p,m)||1,M=x*r[0]+p*r[1]+m*r[2]<0?-1:1;x*=M/v,p*=M/v,m*=M/v;const _=this.p.length/3,w=E=>(a*ue+ue-3-de(E)*(ue-6))/Cl,S=new Kt(u);this.p.push(...t,...e,...n,...i);for(let E=0;E<4;E++)this.n.push(x,p,m),this.c.push(S.r,S.g,S.b);this.u.push(o/64,w(c),l/64,w(c),l/64,w(f),o/64,w(h)),M>0?this.i.push(_,_+1,_+2,_,_+2,_+3):this.i.push(_,_+2,_+1,_,_+3,_+2)}wall(t,e,n,i,r,a,o,l=0){const c=Math.hypot(e[0]-t[0],e[1]-t[1]);for(let h=n;h<Math.max(i,r)-.01;h+=4){const u=Math.max(h,Math.min(h+4,i)),f=Math.max(h,Math.min(h+4,r));this.quad([t[0],h,t[1]],[e[0],h,e[1]],[e[0],f,e[1]],[t[0],u,t[1]],a,o,l,l+c,0,(u-h)/4,16777215,(f-h)/4)}}bar(t,e,n,i=n,r=pt.white,a=16777215){const o=new B(e[0]-t[0],e[1]-t[1],e[2]-t[2]),l=o.length();o.normalize();const c=new B().crossVectors(Math.abs(o.y)>.95?new B(1,0,0):new B(0,1,0),o).normalize().multiplyScalar(n/2),h=new B().crossVectors(o,c).normalize().multiplyScalar(i/2),u=(f,d,g)=>[f[0]+c.x*d+h.x*g,f[1]+c.y*d+h.y*g,f[2]+c.z*d+h.z*g];for(const[f,d,g,x]of[[-1,1,1,1],[1,1,1,-1],[1,-1,-1,-1],[-1,-1,-1,1]])this.quad(u(t,f,d),u(e,f,d),u(e,g,x),u(t,g,x),[c.x*(f+g)+h.x*(d+x),c.y*(f+g)+h.y*(d+x),c.z*(f+g)+h.z*(d+x)],r,0,l,.2,.8,a);for(const[f,d]of[[t,-1],[e,1]])this.quad(u(f,-1,-1),u(f,1,-1),u(f,1,1),u(f,-1,1),[o.x*d,o.y*d,o.z*d],r,0,n,.2,.8,a)}disc(t,e,n,i,r,a,o=14){const l=(c,h)=>[t+Math.cos(c/o*6.2832)*r,e+Math.sin(c/o*6.2832)*r,h];for(let c=0;c<o;c++){const h=(c+.5)/o*6.2832;this.quad(l(c,n),l(c+1,n),l(c+1,i),l(c,i),[Math.cos(h),Math.sin(h),0],pt.white,0,1,0,1,a),c%2===0&&this.quad([t,e,i],l(c,i),l(c+1,i),l(c+2,i),[0,0,Math.sign(i-n)],pt.white,0,1,0,1,a)}}block(t,e,n,i,r,a,o,l=16777215){this.bar([t,(n+i)/2,(r+a)/2],[e,(n+i)/2,(r+a)/2],a-r,i-n,o,l)}geometry(){const t=new xe;return t.setAttribute("position",new ne(this.p,3)),t.setAttribute("normal",new Se(new Int8Array(this.n.map(e=>Math.round(e*127))),3,!0)),t.setAttribute("uv",new ne(this.u,2)),t.setAttribute("color",new ne(this.c,3)),t.setIndex(this.i),t.computeBoundingSphere(),t}}const Du={banA:[0,0,256,1408],banB:[256,0,256,1408],screen:[512,0,768,432],shops:[0,1408,2048,160],shops2:[0,1568,2048,160],route:[512,432,1024,160],led:[512,592,768,96],ticket:[512,688,192,320],poster:[704,688,224,320],poster2:[928,688,224,320],flag:[1152,688,384,256],saddar:[1280,0,640,96],sect:[1280,96,640,96],info:[1280,192,256,192],clock:[1536,192,160,160],bus:[512,1008,1024,128],front:[512,1136,512,96],p0:[0,1728,1024,128],p1:[1024,1728,1024,128],p2:[0,1856,1024,128],park:[1696,192,256,256],doorA:[1536,448,256,320],doorB:[1792,448,256,320],tower:[1024,1136,1024,160],cam:[1536,768,512,240]};function Tx(){const s=document.createElement("canvas");s.width=s.height=2048;const t=s.getContext("2d"),e=$e(19),n='Arial,"Segoe UI",sans-serif',i=(h,u,f)=>{const[d,g,x,p]=Du[h];t.save(),t.beginPath(),t.rect(d,g,x,p),t.clip(),t.translate(d,g),t.fillStyle=u,t.fillRect(0,0,x,p),f(x,p),t.restore()},r=(h,u,f,d,g,x,p="center",m=800)=>{t.fillStyle=g,t.font=`${m} ${d}px ${n}`,t.textAlign=p,t.textBaseline="middle",t.fillText(h,u,f,x)},a=(h,u,f,d,g)=>{t.save(),t.translate(u/2,f/2),t.rotate(-Math.PI/2),r(h,0,8,d,g,f*.8),t.restore()};i("banA","#b0101c",(h,u)=>{t.fillStyle="#d92631",t.beginPath(),t.moveTo(0,u*.55),t.lineTo(h,u*.3),t.lineTo(h,u*.62),t.lineTo(0,u*.87),t.fill(),a("SATTI PAINTS",h,u,168,"#fff")}),i("banB","#0d5fae",(h,u)=>{const f=t.createLinearGradient(0,0,0,u);f.addColorStop(0,"#1d9ad8"),f.addColorStop(1,"#0a3f86"),t.fillStyle=f,t.fillRect(0,0,h,u),t.fillStyle="rgba(255,255,255,.14)";for(let d=0;d<6;d++)t.beginPath(),t.arc(h/2,u*.12+d*6,40+d*34,0,7),t.fill();a("MARGALLA MOBILE",h,u,142,"#fff")}),i("screen","#10204a",(h,u)=>{const f=t.createLinearGradient(0,0,h,u);f.addColorStop(0,"#0fa3b1"),f.addColorStop(.55,"#f2b134"),f.addColorStop(1,"#d3202c"),t.fillStyle=f,t.fillRect(0,0,h,u),r("MEGA SALE",h/2,u*.4,132,"#fff",h*.9),r("LEVEL 2  TO  LEVEL 4",h/2,u*.72,50,"#16203c",h*.9)});const o=(h,u)=>i(h,"#1b1d20",(f,d)=>u.forEach(([g,x],p)=>{const m=f/u.length,v=p*m;t.fillStyle=x,t.fillRect(v+4,4,m-8,40),r(g,v+m/2,26,27,"#fff",m-24);const M=t.createLinearGradient(0,48,0,d);M.addColorStop(0,"#fff3d6"),M.addColorStop(1,"#b98d55"),t.fillStyle=M,t.fillRect(v+6,48,m-12,d-52);for(let _=0;_<26;_++){t.fillStyle=["#7a2f38","#2f4f74","#3f6a48","#c9b48a","#2a2a30","#b0643a"][Math.floor(e()*6)];const w=8+e()*14;t.fillRect(v+12+e()*(m-44),62+Math.floor(e()*4)*22,w,17)}t.fillStyle="#3a3d42";for(const _ of[.33,.66])t.fillRect(v+m*_,46,3,d);t.fillStyle="#26282c",t.fillRect(v+m*.4,58,m*.2,d),t.fillStyle="#e8d2a4",t.fillRect(v+m*.4+5,63,m*.2-10,d)}));o("shops",[["POTHOHAR SWEETS","#9c2a1f"],["MARGALLA BOOKS","#1f5136"],["SATTI KARAHI","#c0571b"],["BLUE AREA WATCHES","#1c2e55"],["CHAI STOP","#7a4a1e"],["KHUSSA HOUSE","#6c1f4a"],["CITY PHARMACY","#167055"],["LAWN GALLERY","#8a3a68"]]),o("shops2",[["PHONE BAZAAR","#174d8a"],["TOY STREET","#b3331f"],["NAAN HOUSE","#8f5a17"],["ATTAR CORNER","#4d3a16"],["RAWAL SPORTS","#1d5a34"],["KIDS TOWN","#7e2c7c"],["ISLOO SHOES","#2b2d33"],["GULAB CAFE","#8d2742"]]),i("route","#f5f5f2",(h,u)=>{t.fillStyle="#b5121d",t.fillRect(0,0,h,34),r("RAWALPINDI - ISLAMABAD METRO BUS",h/2,18,24,"#fff"),t.fillStyle="#b5121d",t.fillRect(40,84,h-80,8),["Saddar","Faizabad","Khayaban-e-Johar","Faiz Ahmed Faiz","Kashmir Highway","Chaman","Ibn-e-Sina","Katchery","PIMS","Stock Exchange","7th Avenue","Shaheed-e-Millat","Parade Ground","Pak Secretariat"].forEach((f,d,g)=>{const x=46+d*(h-92)/(g.length-1);t.fillStyle="#fff",t.beginPath(),t.arc(x,88,9,0,7),t.fill(),t.lineWidth=4,t.strokeStyle="#b5121d",t.stroke(),r(f,x,d%2?60:120,13,"#222",96,"center",700)})}),i("led","#0a0b0c",(h,u)=>{r("SADDAR",24,u/2,46,"#ffa51e",300,"left"),r("2 min",h*.44,u/2,46,"#ffa51e",150,"right"),r("SECRETARIAT",h*.5,u/2,46,"#7dff6a",250,"left"),r("5 min",h-20,u/2,46,"#7dff6a",130,"right"),t.fillStyle="rgba(0,0,0,.35)";for(let f=0;f<u;f+=4)t.fillRect(0,f,h,1)}),i("ticket","#b5121d",(h,u)=>{r("TICKETS",h/2,30,34,"#fff"),t.fillStyle="#0d2430",t.fillRect(24,62,h-48,100),r("Rs",h/2,112,44,"#6fd0ff"),t.fillStyle="#d8dadc",t.fillRect(24,180,70,60),t.fillStyle="#111",t.fillRect(112,190,56,10),t.fillRect(40,268,h-80,26)}),i("poster","#f0c33c",(h,u)=>{r("CHAI",h/2,80,72,"#7a2a12"),r("STOP",h/2,142,72,"#7a2a12"),t.fillStyle="#7a2a12",t.fillRect(72,200,76,62),t.lineWidth=9,t.strokeStyle="#7a2a12",t.strokeRect(146,212,26,32)}),i("poster2","#12324d",(h,u)=>{t.fillStyle="#f4efe4",t.beginPath(),t.moveTo(0,230),t.lineTo(80,120),t.lineTo(130,180),t.lineTo(170,130),t.lineTo(h,220),t.lineTo(h,u),t.lineTo(0,u),t.fill(),r("MARGALLA",h/2,50,38,"#fff"),r("HIKING CLUB",h/2,278,28,"#12324d")}),i("flag","#01411c",(h,u)=>{t.fillStyle="#fff",t.fillRect(0,0,h/4,u),t.beginPath(),t.arc(h*.62,u/2,u*.3,0,7),t.fill(),t.fillStyle="#01411c",t.beginPath(),t.arc(h*.655,u*.44,u*.275,0,7),t.fill(),t.fillStyle="#fff",t.beginPath();for(let f=0;f<10;f++){const d=-.75+f*Math.PI/5,g=f%2?13:31;t.lineTo(h*.715+Math.cos(d)*g,u*.36+Math.sin(d)*g)}t.fill()});const l=(h,u,f,d)=>i(h,"#b5121d",(g,x)=>{r(u,g/2,36,40,"#fff",g-150),r(f,g/2,74,24,"#ffd9a8",g-150,"center",700),t.fillStyle="#fff";const p=d?40:g-40,m=d?-1:1;t.beginPath(),t.moveTo(p+24*m,x/2),t.lineTo(p-8*m,x/2-26),t.lineTo(p-8*m,x/2+26),t.fill()});l("saddar","TO SADDAR","Platform 1",!0),l("sect","TO PAK SECRETARIAT","Platform 2",!1),i("info","#0d3b66",(h,u)=>{r("i",52,u/2,130,"#fff"),r("Information",164,76,30,"#fff",160),r("Lift  Exit",164,122,26,"#bfe0ff",160)}),i("clock","#15181c",(h,u)=>{t.fillStyle="#f6f6f2",t.beginPath(),t.arc(80,80,70,0,7),t.fill(),t.strokeStyle="#111";for(let f=0;f<12;f++)t.save(),t.translate(80,80),t.rotate(f*Math.PI/6),t.fillStyle="#111",t.fillRect(-3,-64,6,14),t.restore();t.lineWidth=8,t.beginPath(),t.moveTo(80,80),t.lineTo(108,58),t.stroke(),t.lineWidth=5,t.beginPath(),t.moveTo(80,80),t.lineTo(80,26),t.stroke()}),i("bus","#b5121d",(h,u)=>{t.fillStyle="#f2f2ee",t.fillRect(0,u-26,h,9),r("METRO BUS",h*.3,52,66,"#fff"),r("Rawalpindi - Islamabad",h*.76,54,34,"#ffdcae",440)}),i("front","#0a0b0c",(h,u)=>r("PAK SECRETARIAT",h/2,u/2+2,54,"#ffa51e",h-24)),["PIMS","STOCK EXCHANGE","KATCHERY"].forEach((h,u)=>i("p"+u,"#141414",(f,d)=>{r(h+" STATION",f/2+40,d/2+2,64,"#ffb01e",f-220),t.strokeStyle="#ffb01e",t.lineWidth=6,t.strokeRect(24,22,84,84),t.fillStyle="#ffb01e",t.fillRect(40,42,52,34),t.fillStyle="#141414",t.fillRect(45,48,42,14),t.fillStyle="#ffb01e",t.fillRect(46,80,10,9),t.fillRect(76,80,10,9)})),i("park","#0b4ea2",(h,u)=>{t.strokeStyle="#fff",t.lineWidth=10,t.strokeRect(14,14,h-28,u-28),r("P",h/2,u/2+8,190,"#fff")});for(const[h,u]of[["doorA","1"],["doorB","2"]])i(h,"#c7cbce",(f,d)=>{t.fillStyle="#b5121d",t.fillRect(0,0,f,44),r("DOOR "+u,f/2,24,30,"#fff");for(const g of[10,f/2+4])t.fillStyle="#2b4b52",t.fillRect(g,52,f/2-14,d-60),t.fillStyle="rgba(255,255,255,.18)",t.beginPath(),t.moveTo(g,200),t.lineTo(g+70,52),t.lineTo(g+100,52),t.lineTo(g,262),t.fill(),t.fillStyle="#f0c12c",t.fillRect(g,190,f/2-14,10)});i("tower","#0c1420",(h,u)=>r("THE CENTAURUS",h/2,u/2+4,116,"#ffffff",h-40)),i("cam","#e9e6df",(h,u)=>{t.fillStyle="#b5121d",t.fillRect(0,0,h,40),r("PLEASE STAND BEHIND THE YELLOW LINE",h/2,21,22,"#fff",h-20),r("Let passengers get off first",h/2,92,30,"#222",h-40,"center",700),r("No smoking",h/2,142,30,"#222",h-40,"center",700),r("Helpline at the ticket office",h/2,192,26,"#555",h-40,"center",700)});const c=new fn(s);return c.colorSpace=Re,c.flipY=!1,c.anisotropy=8,c}function Ex(s,t=90){const e=s.index,n=s.attributes.position,i=new Map;for(let r=0;r<e.count;r+=3){const a=e.getX(r),o=Math.floor((n.getX(a)-14+t/2)/t);let l=i.get(o);l||i.set(o,l=[]),l.push(a,e.getX(r+1),e.getX(r+2))}return[...i.values()].map(r=>{const a=new Map,o=r.map(c=>{let h=a.get(c);return h===void 0&&a.set(c,h=a.size),h}),l=new xe;for(const c in s.attributes){const h=s.attributes[c],u=h.itemSize,f=new Float32Array(a.size*u);for(const[d,g]of a)for(let x=0;x<u;x++)f[g*u+x]=h.getComponent(d,x);l.setAttribute(c,new Se(f,u))}return l.setIndex(o),l.computeBoundingSphere(),l})}class vh{p=[];n=[];u=[];i=[];add(t,e,n,i,r,a,o=0,l=0,c=1){const[h,u,f,d]=Du[t],g=Math.cos(o),x=Math.sin(o),p=this.p.length/3;for(const[m,v]of[[-1,-1],[1,-1],[1,1],[-1,1]]){this.p.push(e+g*m*r/2,n+v*a/2,i-x*m*r/2),this.n.push(x,0,g);const M=m<0?l:c;this.u.push((h+1.5+(f-3)*M)/2048,(u+(v<0?d-1.5:1.5))/2048)}this.i.push(p,p+1,p+2,p,p+2,p+3)}two(t,e,n,i,r,a,o=0){this.add(t,e,n,i,r,a,o),this.add(t,e,n,i,r,a,o+Math.PI)}geometry(){const t=new xe;return t.setAttribute("position",new ne(this.p,3)),t.setAttribute("normal",new ne(this.n,3)),t.setAttribute("uv",new ne(this.u,2)),t.setIndex(this.i),t}}function Ax(s){const e=new Float32Array(361).fill(1e9),n=new Float32Array(361).fill(-1e9);for(const r of s.roads)if(r[0]===8)for(let a=1;a<r[5].length;a++){const o=r[5][a-1],l=r[5][a],c=s.nodes[o*2]/10,h=s.nodes[l*2]/10,u=s.nodes[o*2+1]/10,f=s.nodes[l*2+1]/10;for(let d=Math.ceil((Math.min(c,h)+1800)/10);d<=(Math.max(c,h)+1800)/10;d++){if(d<0||d>=361)continue;const g=u+(f-u)*(d*10-1800-c)/(h-c||1);g<95||g>150||(e[d]=Math.min(e[d],g),n[d]=Math.max(n[d],g))}}let i=[116.2,126];for(let r=0;r<361;r++){if(e[r]>1e8&&(e[r]=i[0],n[r]=i[1]),n[r]-e[r]<3.6){const a=(e[r]+n[r])/2;e[r]=a-2,n[r]=a+2}i=[e[r],n[r]]}return r=>{const a=de((r+1800)/10,0,359.999),o=Math.floor(a),l=a-o;return[e[o]+(e[o+1]-e[o])*l,n[o]+(n[o+1]-n[o])*l]}}function Cx(s){const{scene:t,map:e}=s,n=e.landmark,i=new Oi,r=new Oi,a=new Oi,o=new Oi,l=new vh,c=new Oi,h=[],u=(G,Y,W=1,vt=1)=>{i.bar([G[0],G[1]+W,G[2]],[Y[0],Y[1]+W,Y[2]],.06),i.bar([G[0],G[1]+W*.55,G[2]],[Y[0],Y[1]+W*.55,Y[2]],.035);for(let z=0;z<=vt;z++){const tt=z/vt,bt=G[0]+(Y[0]-G[0])*tt,T=G[1]+(Y[1]-G[1])*tt,b=G[2]+(Y[2]-G[2])*tt;i.bar([bt,T,b],[bt,T+W,b],.05)}},f=(G,Y,W,vt,z,tt,bt,T,b=1.2)=>{const C=new oe(new He(W,vt),new Le({map:Pu(G,Y),transparent:!0,color:new Kt(b,b,b),depthWrite:!1}));C.position.set(z,tt,bt),C.rotation.y=T,C.userData={k:b},h.push(C.material),C.material.userData={k:b},t.add(C)},d=-76,g=101.4,x=-29,p=46.8,m=Jn([[-86,5.5],[-74,11],[-58,19.5],[-38,24],[-16,19.5],[6,15.2],[28,18.5],[52,24],[76,19.5],[98,11],[111,5.5]]),v=(G,Y)=>m(G)+3.2*(1-((Y-9)/44)**2),M=-34,_=52,w=66,S=8;for(let G=0;G<w;G++){const Y=-86+197*G/w,W=-86+197*(G+1)/w;for(let vt=0;vt<S;vt++){const z=M+(_-M)*vt/S,tt=M+(_-M)*(vt+1)/S,bt=(M+vt*11)%64;i.quad([Y,v(Y,z),z],[Y,v(Y,tt),tt],[W,v(W,tt),tt],[W,v(W,z),z],[0,1,0],pt.panel,bt,bt+10.75,.02,.98)}for(const[vt,z]of[[M,-1],[_,1]]){const tt=v(Y,vt),bt=v(W,vt),T=z>0?p:x;i.quad([Y,tt-1.5,vt],[W,bt-1.5,vt],[W,bt,vt],[Y,tt,vt],[0,0,z],pt.panel,Y,W,.3,.7),i.quad([Y,tt-1.5,vt],[W,bt-1.5,vt],[W,bt-1,T],[Y,tt-1,T],[0,-1,0],pt.white,Y,W),o.bar([Y,tt-1.62,vt+z*.03],[W,bt-1.62,vt+z*.03],.13)}}for(const G of[-86,111])for(let Y=0;Y<S;Y++){const W=M+(_-M)*Y/S,vt=M+(_-M)*(Y+1)/S;i.quad([G,v(G,W)-1.5,W],[G,v(G,vt)-1.5,vt],[G,v(G,vt),vt],[G,v(G,W),W],[Math.sign(G),0,0],pt.panel,W+64,vt+64,.3,.7)}const E=G=>m(G)+.6;for(let G=0;G<44;G++){const Y=d+(g-d)*G/44,W=d+(g-d)*(G+1)/44;for(const[vt,z]of[[x,-1],[p,1]])i.wall([Y,vt],[W,vt],0,E(Y),E(W),[0,0,z],pt.stone,(Y+76)%64),m((Y+W)/2)>16.5&&i.quad([Y,m(Y)-8.6,vt+z*.25],[W,m(W)-8.6,vt+z*.25],[W,m(W)-4.4,vt+z*.25],[Y,m(Y)-4.4,vt+z*.25],[0,0,z],pt.blue,(Y+76)%64,(Y+76)%64+(W-Y))}for(const[G,Y]of[[d,-1],[g,1]]){i.wall([G,x],[G,p],0,E(G),E(G),[Y,0,0],pt.stone);for(let W=0;W<6;W++){const vt=-24+W*11.5;i.bar([G+Y*.5,0,vt],[G+Y*7.5,m(G+Y*7.5)+1.2,vt],.7,.9),i.quad([G+Y*.2,.4,vt+1],[G+Y*.2,.4,vt+10],[G+Y*.2,6.6,vt+10],[G+Y*.2,6.6,vt+1],[Y,0,0],pt.blue,vt+24,vt+33)}}for(const[G,Y]of[[8,9],[-42,5.5],[58,5.5]]){const W=Math.min(m(G-Y),m(G+Y),m(G))-1.8,vt=p+3.4;for(let z=0;z<W;z+=4){const tt=Math.min(4,W-z);i.quad([G-Y,z,vt],[G+Y,z,vt],[G+Y,z+tt,vt],[G-Y,z+tt,vt],[0,0,1],pt.blue,0,Y*2,0,tt/4);for(const bt of[-1,1])i.quad([G+bt*Y,z,p],[G+bt*Y,z,vt],[G+bt*Y,z+tt,vt],[G+bt*Y,z+tt,p],[bt,0,0],pt.blue,0,3.4,0,tt/4)}i.quad([G-Y,W,p],[G+Y,W,p],[G+Y,W,vt],[G-Y,W,vt],[0,1,0],pt.panel),i.block(G-Y-.8,G+Y+.8,4.1,4.5,vt,vt+2.6,pt.white)}f("THE CENTAURUS","#ffffff",17,2.7,8,9.6,p+3.65,0,1.5),f("THE CENTAURUS","#ffffff",28,4.4,-18.8,6.6,p+.35,0,.95);{for(let T=0;T<=33;T++){const b=-86+197*T/33;for(let C=0;C<S;C++){const N=M+(_-M)*C/S,O=M+(_-M)*(C+1)/S;i.bar([b,v(b,N)+.05,N],[b,v(b,O)+.05,O],.16,.14,pt.panel,13685976)}}for(let T=-72;T<100;T+=6)a.block(T-.25,T+.25,m(T)-.98,m(T)-.9,p+2.4,p+2.9,pt.white,16773336);const G=[[-49.5,-34.5],[-2.8,18.8],[50.7,65.3]],Y=(T,b)=>G.every(([C,N])=>b<C||T>N);let W=0;for(let T=-73;T<98;T+=8)if(Y(T,T+8)&&m(T)>8&&m(T+8)>8){const b=W++%16;l.add(b<8?"shops":"shops2",T+4,2.05,p+.34,7.7,3.9,0,b%8/8,b%8/8+.125),i.block(T,T+8,4.25,4.45,p,p+2.4,pt.white),Math.abs(T+4+18.8)>16&&i.bar([T+4,4.45,p+2.2],[T+4,6.6,p+.1],.06),a.block(T+.5,T+7.5,4.18,4.24,p+1.2,p+1.35,pt.white,16769716),i.block(T-.2,T+.2,0,4.25,p,p+.5,pt.panel)}for(const[T,b]of[[d,-1],[g,1]])for(let C=-23;C<40;C+=11.5)i.block(T+b*.1-.3,T+b*.1+.3,6.6,7,C,C+10.5,pt.white);for(const T of[34,76]){const b=p+.4,C=p+3.4,N=5.2,O=13;for(let it=0;it<2;it++){const lt=N+(O-N)*it/2,V=N+(O-N)*(it+1)/2,K=b+(C-b)*it/2,xt=b+(C-b)*(it+1)/2,Ft=3+it*.7,H=3+(it+1)*.7;i.quad([T-Ft,lt,K],[T+Ft,lt,K],[T+H,V,xt],[T-H,V,xt],[0,0,1],pt.blue,0,Ft*2);for(const $ of[-1,1])i.quad([T+$*Ft,lt,p],[T+$*Ft,lt,K],[T+$*H,V,xt],[T+$*H,V,p],[$,0,0],pt.blue,0,3)}i.quad([T-4.4,O,p],[T+4.4,O,p],[T+4.4,O,C],[T-4.4,O,C],[0,1,0],pt.panel),i.quad([T-3,N,p],[T+3,N,p],[T+3,N,b],[T-3,N,b],[0,-1,0],pt.panel);for(const it of[-1,1])i.bar([T+it*3,N,b],[T+it*4.4,O,C],.24);i.bar([T-4.4,O,C],[T+4.4,O,C],.24)}for(const[T,b]of[[8,9],[-42,5.5],[58,5.5]]){const C=p+3.4;i.quad([T-b+.4,.45,C+.06],[T+b-.4,.45,C+.06],[T+b-.4,3.9,C+.06],[T-b+.4,3.9,C+.06],[0,0,1],pt.door,0,b*2-.8);const N=Math.min(m(T-b),m(T+b),m(T))-1.8;for(let O=0;O<=4;O++)i.bar([T-b+b*O/2,.45,C+.12],[T-b+b*O/2,N,C+.12],.2,.26);for(let O=4.4;O<N;O+=3.2)i.bar([T-b,O,C+.1],[T+b,O,C+.1],.16);for(let O=0;O<3;O++)i.block(T-b-1-O*.35,T+b+1+O*.35,0,.45-O*.15,p,C+1.5+O*.4,pt.steps);for(const O of[-1,1])i.bar([T+O*(b+.4),0,C+2.3],[T+O*(b+.4),4.3,C+2.3],.22),i.bar([T+O*(b+.4),4.5,C+2.4],[T+O*(b+.2),7.4,C],.08);a.block(T-b,T+b,4.02,4.09,C+1.1,C+1.3,pt.white,16771528)}i.quad([-84,.015,p],[-84,.015,57.2],[108,.015,57.2],[108,.015,p],[0,1,0],pt.paving,0,10);for(let T=-84;T<108;T+=8)i.quad([T,.02,p],[T,.02,p+4],[T+8,.02,p+4],[T+8,.02,p],[0,1,0],pt.paving,0,4),i.quad([T,.02,p+4],[T,.02,57.2],[T+8,.02,57.2],[T+8,.02,p+4],[0,1,0],pt.paving,5,11.4);for(let T=-72;T<98;T+=12)Y(T-3.5,T+3.5)&&(i.block(T-3,T+3,0,.55,52.6,53.9,pt.paving),i.block(T-2.8,T+2.8,.55,1.15,52.75,53.75,pt.hedge),s.solid([[T-3,52.6],[T+3,52.6],[T+3,53.9],[T-3,53.9]],1,T,53.2));for(let T=-80;T<106;T+=2.4)i.bar([T,0,56.7],[T,.85,56.7],.16,.16,pt.panel,5264730),a.block(T-.08,T+.08,.76,.8,56.61,56.79,pt.white,16777215);const vt=(T,b,C,N)=>{let O=T,it=b;for(let lt=0;lt<5;lt++){const V=T+Math.sin(N)*.05*(lt+1)**1.6,K=b+Math.cos(N)*.05*(lt+1)**1.6;i.bar([O,C*lt/5,it],[V,C*(lt+1)/5,K],.42-lt*.035,.42-lt*.035,pt.bark),O=V,it=K}for(let lt=0;lt<13;lt++){const V=N+lt*2.4,K=Math.cos(V),xt=Math.sin(V),Ft=.35+lt*7%5*.22;let H=O,$=C-.1,Q=it,at=.16;for(let ct=1;ct<=4;ct++){const P=ct/4,Z=2.7*P,j=C-.1+Ft*Math.sin(P*2.2)*1.5-P*P*(1.9-Ft*.7),Et=O+K*Z,Ct=it+xt*Z,st=ct===4?.05:.46-.07*ct;for(const kt of[1,-1])i.quad([H-xt*at,$-.12,Q+K*at],[H+xt*at,$-.12,Q-K*at],[Et+xt*st,j-.12,Ct-K*st],[Et-xt*st,j-.12,Ct+K*st],[0,kt,0],pt.hedge,0,1,.2,.8,kt>0?16777215:10135696);H=Et,$=j,Q=Ct,at=st}}s.post(T,b,.3)};for(let T=-66,b=0;T<98;T+=12,b++)Y(T-2,T+2)&&vt(T,55.3,6.4+b*5%4*.5,b*1.9);for(let T=0;T<5;T++){const b=22+T*3.2;if(T>3)break;i.bar([b,0,55],[b,11.5,55],.11,.11,pt.white),l.two("flag",b+1.5,10.4,55,2.9,1.9),s.post(b,55,.12)}for(let T=-70;T<84;T+=11)i.quad([T,.018,57.2],[T,.018,77.4],[T+11,.018,77.4],[T+11,.018,57.2],[0,1,0],pt.tarmac,T+70,T+90.2);const z=[];for(let T=0;T<e.trees.length;T+=4)z.push([e.trees[T]/10,e.trees[T+1]/10]);const tt=(T,b)=>z.some(([C,N])=>Math.abs(C-T)<2.2&&Math.abs(N-b)<3.6);let bt=0;for(const[T,b,C]of[[57.7,62.9,0],[71.7,76.9,Math.PI]])for(let N=-66;N<80;N+=2.75){i.quad([N-.05,.03,T],[N-.05,.03,b],[N+.05,.03,b],[N+.05,.03,T],[0,1,0],pt.white);const O=N+1.375,it=(T+b)/2;O>78||tt(O,it)||bt++*7%11>6||s.bays.push([O,it,bt*5%7<2?C+Math.PI:C])}for(let T=-60;T<76;T+=22)for(const b of[1,-1]){i.quad([T-1.2,.03,67.3+b*1.7-.1],[T-1.2,.03,67.3+b*1.7+.1],[T+1.2,.03,67.3+b*1.7+.1],[T+1.2,.03,67.3+b*1.7-.1],[0,1,0],pt.white);const C=T+b*1.9;i.quad([C,.03,67.3+b*1.7],[T+b*1.1,.03,67.3+b*1.7-.5],[T+b*1.1,.03,67.3+b*1.7+.5],[C,.03,67.3+b*1.7],[0,1,0],pt.white)}i.block(82,84.4,0,2.7,64.4,66.6,pt.white,15263456),i.quad([82.2,1.1,66.63],[84.2,1.1,66.63],[84.2,2.2,66.63],[82.2,2.2,66.63],[0,0,1],pt.blue),i.quad([81.97,1.1,64.6],[81.97,1.1,66.4],[81.97,2.2,66.4],[81.97,2.2,64.6],[-1,0,0],pt.blue),i.block(81.7,84.7,2.7,2.85,64.1,66.9,pt.red),s.solid([[82,64.4],[84.4,64.4],[84.4,66.6],[82,66.6]],2.5,83.2,65.5);for(let T=0;T<6;T++)i.bar([83.4,1,67.2+T*.7],[83.4,1,67.9+T*.7],.09,.12,pt.white,T%2?16777215:12588322);l.two("park",86,3.6,69,1.4,1.4),i.bar([86,0,69],[86,2.9,69],.1);{const N=Math.cos(-.35),O=Math.sin(-.35);for(const lt of[-2.6,2.6])i.bar([-84+N*lt,0,63-O*lt],[-84+N*lt,11.6,63-O*lt],.42,.42,pt.panel,6975606);const it=.35;for(const lt of[0,1])l.add("screen",-84+O*it*(lt?-1:1),8.8,63+N*it*(lt?-1:1),9,5.06,-.35+lt*Math.PI),l.add("tower",-84+O*it*(lt?-1:1),5.2,63+N*it*(lt?-1:1),9,1.4,-.35+lt*Math.PI);for(const lt of[4.4,6,11.4])i.bar([-84-N*4.6,lt,63+O*4.6],[-84+N*4.6,lt,63-O*4.6],.66,.16,pt.panel,5264730);for(const lt of[-2.6,2.6])s.post(-84+N*lt,63-O*lt,.35)}}s.solid([[d,x],[g,x],[g,p],[d,p]],6,(d+g)/2,(x+p)/2);const y=$e(77);for(const[G,Y,W]of[[-59.6,3.2,0],[-2.6,4.8,0],[50.8,3.1,.055]]){const tt=[[11.3,-1.25],[9.600000000000001,-1.25],[9.600000000000001,1.25],[11.3,1.25],[11.3,8],[11.3,15],[11.3,20.4]];for(let P=1;P<=12;P++){const Z=P/12*Math.PI;tt.push([11.3*Math.cos(Z),20.4+(26.2-20.4)*Math.sin(Z)**.8])}const bt=[...tt,...tt.map(([P,Z])=>[-P,-Z])].filter((P,Z,j)=>{const Et=j[(Z+1)%j.length];return Math.hypot(P[0]-Et[0],P[1]-Et[1])>.05}),T=Math.cos(W),b=Math.sin(W),C=bt.length,N=(P,Z)=>[G+P*T-Z*b,Y+P*b+Z*T],O=bt.map((P,Z)=>{const j=bt[(Z+1)%C],Et=j[0]-P[0],Ct=j[1]-P[1],st=Math.hypot(Et,Ct);return[Ct/st,-Et/st]}),it=bt.map((P,Z)=>{const j=O[(Z+C-1)%C],Et=O[Z],Ct=1/Math.max(.5,1+j[0]*Et[0]+j[1]*Et[1]);return[(j[0]+Et[0])*Ct,(j[1]+Et[1])*Ct]}),lt=P=>bt.map((Z,j)=>N(Z[0]+it[j][0]*P,Z[1]+it[j][1]*P)),V=lt(0),K=lt(.42),xt=[0];bt.forEach((P,Z)=>{const j=bt[(Z+1)%C];xt.push(xt[Z]+Math.hypot(j[0]-P[0],j[1]-P[1]))});const Ft=P=>[O[P][0]*T-O[P][1]*b,0,O[P][0]*b+O[P][1]*T],H=P=>Math.abs(bt[P][1])<1.3&&Math.abs(bt[(P+1)%C][1])<1.3,$=P=>{const Z=(bt[P][1]+26.2)/52.4;return 101.5+9.5*Math.sin(Math.PI*(.2+.72*Z))},Q=27,at=3.42,ct=21;for(let P=0;P<C;P++){const Z=(P+1)%C,j=Ft(P),Et=H(P);for(let st=10;st<Q;st+=4.25)i.quad([V[P][0],st,V[P][1]],[V[Z][0],st,V[Z][1]],[V[Z][0],st+4.25,V[Z][1]],[V[P][0],st+4.25,V[P][1]],j,pt.blue,xt[P],xt[P+1]);if(!Et&&xt[P+1]-xt[P]>2)for(let st=0;st<=2;st++){const kt=st/2,Mt=K[P][0]+(K[Z][0]-K[P][0])*kt,Jt=K[P][1]+(K[Z][1]-K[P][1])*kt;i.bar([Mt,10,Jt],[Mt,Q,Jt],1,.7)}for(let st=0;st<ct;st++){const kt=Q+st*at,Mt=Math.floor(y()*20)*3;if(Et){i.quad([V[P][0],kt,V[P][1]],[V[Z][0],kt,V[Z][1]],[V[Z][0],kt+at,V[Z][1]],[V[P][0],kt+at,V[P][1]],j,pt.glassDark,xt[P],xt[P+1],.1,.9,5592405);continue}const Jt=kt+1.25,ie=kt+at;i.quad([V[P][0],Jt,V[P][1]],[V[Z][0],Jt,V[Z][1]],[V[Z][0],ie,V[Z][1]],[V[P][0],ie,V[P][1]],j,y()<.55?pt.glassLit:pt.glassDark,Mt+xt[P],Mt+xt[P+1],0,.62),i.quad([K[P][0],kt,K[P][1]],[K[Z][0],kt,K[Z][1]],[K[Z][0],Jt,K[Z][1]],[K[P][0],Jt,K[P][1]],j,pt.white,xt[P],xt[P+1],.2,.8),i.quad([V[P][0],Jt,V[P][1]],[V[Z][0],Jt,V[Z][1]],[K[Z][0],Jt,K[Z][1]],[K[P][0],Jt,K[P][1]],[0,1,0],pt.white),i.quad([V[P][0],kt,V[P][1]],[V[Z][0],kt,V[Z][1]],[K[Z][0],kt,K[Z][1]],[K[P][0],kt,K[P][1]],[0,-1,0],pt.white)}const Ct=Q+ct*at;i.quad([K[P][0],Ct,K[P][1]],[K[Z][0],Ct,K[Z][1]],[K[Z][0],$(Z),K[Z][1]],[K[P][0],$(P),K[P][1]],j,pt.panel,xt[P],xt[P+1],.02,.98),o.bar([K[P][0],$(P)+.05,K[P][1]],[K[Z][0],$(Z)+.05,K[Z][1]],.3),i.quad([K[P][0],$(P),K[P][1]],[K[Z][0],$(Z),K[Z][1]],[G,106,Y],[G,106,Y],[0,1,0],pt.panel,0,3,.1,.2)}{const P=Q+ct*at;for(let Mt=0;Mt<C;Mt++){const Jt=(Mt+1)%C,ie=xt[Mt+1]-xt[Mt],se=Ft(Mt);if(H(Mt)){if(Mt%2===0||ie>2)for(let sn=Q;sn<P;sn+=at){const Qe=(V[Mt][0]+V[Jt][0])/2,In=(V[Mt][1]+V[Jt][1])/2;i.bar([Qe-se[2]*.9,sn,In+se[0]*.9],[Qe+se[2]*.9,sn,In-se[0]*.9],.3,.22,pt.panel,7370106)}continue}const De=Math.max(1,Math.round(ie/3.2));for(let sn=0;sn<De;sn++){const Qe=(sn+.5)/De,In=V[Mt][0]+(V[Jt][0]-V[Mt][0])*Qe+se[0]*.12,jn=V[Mt][1]+(V[Jt][1]-V[Mt][1])*Qe+se[2]*.12;ie>2&&i.bar([In,Q,jn],[In,P,jn],.2,.3,pt.white,13949146)}for(const sn of[10]){const Qe=Q+sn*at+1.25;i.quad([V[Mt][0]+se[0]*.05,Qe,V[Mt][1]+se[2]*.05],[V[Jt][0]+se[0]*.05,Qe,V[Jt][1]+se[2]*.05],[V[Jt][0]+se[0]*.05,Qe+at-1.25,V[Jt][1]+se[2]*.05],[V[Mt][0]+se[0]*.05,Qe+at-1.25,V[Mt][1]+se[2]*.05],se,pt.louvre,xt[Mt],xt[Mt+1],0,.6)}const Ke=K[Mt],An=K[Jt];i.quad([Ke[0]+se[0]*.06,P+.5,Ke[1]+se[2]*.06],[An[0]+se[0]*.06,P+.5,An[1]+se[2]*.06],[An[0]+se[0]*.06,P+1.9,An[1]+se[2]*.06],[Ke[0]+se[0]*.06,P+1.9,Ke[1]+se[2]*.06],se,pt.louvre,xt[Mt],xt[Mt+1],0,.35)}const Z=(Mt,Jt)=>N(Mt,Jt),j=Mt=>101.5+9.5*Math.sin(Math.PI*(.2+.72*(Mt+26.2)/(2*26.2))),Et=(Mt,Jt,ie,se,De,Ke,An)=>{const[sn,Qe]=Z(Mt,Jt);i.bar([sn-se/2*-b,(De+Ke)/2,Qe-se/2*T],[sn+se/2*-b,(De+Ke)/2,Qe+se/2*T],ie,Ke-De,An)};Et(0,2,8,14,104,113.4,pt.louvre),Et(0,2,8.6,14.6,113.4,113.9,pt.white),Et(-3,-13,5,5,103,110.2,pt.panel),Et(4,-13,3,6,103,109.4,pt.louvre);for(const Mt of[-1,1]){const[Jt,ie]=Z(Mt*2.6,12.5);i.bar([Jt,104,ie],[Jt,112.3,ie],2.4,2.4,pt.white,14277852)}{const[Mt,Jt]=Z(7,15),[ie,se]=Z(12.6,19);i.bar([Mt,j(15)-4,Jt],[Mt,j(15)+2.6,Jt],.6,.6,pt.white,14858554),i.bar([Mt,j(15)+2.6,Jt],[ie,j(15)+3.4,se],.4,.4,pt.white,14858554)}for(const[Mt,Jt]of[[-18,122],[2,126]]){const[ie,se]=Z(0,Mt);i.bar([ie,105,se],[ie,Jt,se],.22,.22,pt.white,13225168),i.bar([ie,105,se],[ie,105+(Jt-105)*.5,se],.5,.5,pt.white,13225168),c.block(ie-.35,ie+.35,Jt,Jt+.7,se-.35,se+.35,pt.white)}const Ct=Z(0,26.2+.95);if(G>-10){l.add(G>20?"banB":"banA",Ct[0],63,Ct[1],8.2,45,-W);for(const Mt of[-4.2,4.2])i.bar([Ct[0]+Mt,40.4,Ct[1]-.12],[Ct[0]+Mt,85.6,Ct[1]-.12],.16)}const st=Z(0,26.2+.62);f("THE CENTAURUS",G<-10?"#ff5a3c":"#ffffff",15,2.4,st[0],101.4,st[1],-W,1.5);const kt=Z(-11.3-.6,10);f("THE CENTAURUS","#ffffff",16,2.5,kt[0],103.6,kt[1],-Math.PI/2-W,1.4)}s.occluders.push({x:G,z:Y,r:28.6,h:88,p:new Float32Array([[-11.3,-20],[11.3,-20],[11.3,20],[-11.3,20]].flatMap(([P,Z])=>N(P,Z)))})}const A=Ax(e),I=[2833234,6958895,3820085,13617336,1908516,8022602];for(const[G,Y]of Object.entries(n))if(/Metro/.test(G)){const W=Math.min(...Y.map(H=>H[0]))/10,vt=Math.max(...Y.map(H=>H[0]))/10,z=vt-W,tt=(A((W+vt)/2)[0]+A((W+vt)/2)[1])/2,bt=2.3,T=5.2,b=H=>W+z*H,C=Jn([[-.02,5.3],[.06,5.5],[.2,8.4],[.36,10.9],[.52,9.6],[.68,6.4],[.8,5.4],[1.02,5.3]]),N=40,O=/PIMS/.test(G)?"PIMS":/Stock/.test(G)?"STOCK EXCHANGE":"KATCHERY";for(let H=0;H<N;H++){const $=-.02+1.04*H/N,Q=-.02+1.04*(H+1)/N,at=b($),ct=b(Q),P=C($),Z=C(Q);i.quad([at,P,tt-T],[at,P,tt+T],[ct,Z,tt+T],[ct,Z,tt-T],[0,1,0],pt.panel,0,T*2),i.quad([at,P-.5,tt-T],[at,P-.5,tt+T],[ct,Z-.5,tt+T],[ct,Z-.5,tt-T],[0,-1,0],pt.white,0,T*2,.2,.8);for(const j of[-1,1])i.quad([at,P-.72,tt+j*T],[ct,Z-.72,tt+j*T],[ct,Z+.14,tt+j*T],[at,P+.14,tt+j*T],[0,0,j],pt.red,at-W+64,ct-W+64,.1,.9),i.quad([at,P-.72,tt+j*T],[ct,Z-.72,tt+j*T],[ct,Z-.72,tt+j*(T-.5)],[at,P-.72,tt+j*(T-.5)],[0,-1,0],pt.red,at-W+64,ct-W+64,.1,.9),r.quad([at,1,tt+j*bt],[ct,1,tt+j*bt],[ct,Z-.5,tt+j*bt],[at,P-.5,tt+j*bt],[0,0,j]),H%2&&a.bar([at+.4,P-.56,tt+j*1.2],[ct-.4,Z-.56,tt+j*1.2],.22,.08),a.bar([at,P-.78,tt+j*(T-.62)],[ct,Z-.78,tt+j*(T-.62)],.05)}i.block(W,vt,0,.92,tt-bt-.25,tt+bt+.25,pt.white,12104875),i.quad([W,.94,tt-bt],[W,.94,tt+bt],[vt,.94,tt+bt],[vt,.94,tt-bt],[0,1,0],pt.floor,0,bt*2);const it=Math.round(z/5.9),lt=z/it;for(let H=0;H<=it;H++){const $=W+H*lt,Q=C(H/it);for(const at of[-1,1])if(i.bar([$,.9,tt+at*bt],[$,Q-.4,tt+at*bt],.24),i.bar([$,Q-.9,tt+at*bt],[$,Q-.55,tt+at*(T-.2)],.16,.2),H<it){const ct=C((H+1)/it);i.bar([$,3.5,tt+at*bt],[$+lt,3.5,tt+at*bt],.16),i.bar([$+lt/2,.9,tt+at*bt],[$+lt/2,C((H+.5)/it)-.5,tt+at*bt],.08),Math.min(Q,ct)>6&&(i.bar([$,3.5,tt+at*bt],[$+lt,ct-.5,tt+at*bt],.13),i.bar([$+lt,3.5,tt+at*bt],[$,Q-.5,tt+at*bt],.13))}i.bar([$,Q-.6,tt-T+.2],[$,Q-.6,tt+T-.2],.14,.24)}for(let H=0;H<5;H++){const $=vt-15+H*4.4,Q=6.6+H*.75;for(const at of[-1,1])i.bar([$,.4,tt+at*bt],[$,Q,tt+at*bt],.3);if(i.bar([$,Q,tt-bt-.15],[$,Q,tt+bt+.15],.3),H)for(const at of[-1,1])i.bar([$-4.4,Q-.75,tt+at*bt],[$,Q-.75,tt+at*bt],.24)}for(let H=0;H<N;H++){const $=-.02+1.04*H/N,Q=-.02+1.04*(H+1)/N,at=b($),ct=b(Q),P=C($),Z=C(Q);for(const j of[0,.5])i.bar([at+(ct-at)*j,P+(Z-P)*j+.05,tt-T],[at+(ct-at)*j,P+(Z-P)*j+.05,tt+T],.1,.12,pt.panel,13159631);for(const j of[-3.9,-2.1,0,2.1,3.9])i.bar([at,P-.58,tt+j],[ct,Z-.58,tt+j],.09,.14)}const V=W+8,K=vt-17;for(const H of[-1,1]){i.block(W,vt,.74,.86,Math.min(tt+H*(bt+.25),tt+H*(bt+.29)),Math.max(tt+H*(bt+.25),tt+H*(bt+.29)),pt.red);for(let $=.24;$<.7;$+=.24)i.block(W,vt,$,$+.03,Math.min(tt+H*(bt+.25),tt+H*(bt+.27)),Math.max(tt+H*(bt+.25),tt+H*(bt+.27)),pt.white,9276035);for(let $=V;$<K;$+=8)i.quad([$,.955,tt+H*(bt-.95)],[$,.955,tt+H*(bt-.45)],[$+8,.955,tt+H*(bt-.45)],[$+8,.955,tt+H*(bt-.95)],[0,1,0],pt.tactile,0,.5);for(let $=0;$<6;$++){const Q=W+z*(.17+$*.115),at=tt+H*(bt+.07);l.add($%2?"doorB":"doorA",Q,2.2,at,2.1,2.5,H>0?0:Math.PI),l.add($%2?"doorB":"doorA",Q,2.2,tt+H*(bt-.07),2.1,2.5,H>0?Math.PI:0);for(const ct of[-1.12,1.12])i.bar([Q+ct,.94,at],[Q+ct,3.6,at],.16,.24,pt.white,11866653);i.bar([Q-1.2,3.62,at],[Q+1.2,3.62,at],.24,.26,pt.white,11866653),o.block(Q-.9,Q+.9,3.76,3.8,at-.03,at+.03,pt.white)}for(let $=0;$<Math.floor(z/14);$++)i.bar([W+5+$*14,4.6,tt+H*bt],[W+5.35+$*14,4.45,tt+H*(bt+.35)],.13,.13,pt.white,15330284)}i.quad([W-11,.02,tt-1.5],[W-11,.02,tt+1.5],[W,.94,tt+1.5],[W,.94,tt-1.5],[0,1,0],pt.paving,0,3);for(const H of[-1,1])i.quad([W-11,0,tt+H*1.5],[W,0,tt+H*1.5],[W,.94,tt+H*1.5],[W-11,.02,tt+H*1.5],[0,0,H],pt.white,0,1,0,1,12104875),u([W-11,.02,tt+H*1.42],[W,.94,tt+H*1.42],1,8);i.block(W+2,W+6,.94,3.4,tt-1.2,tt+1.2,pt.red),i.block(W+1.9,W+6.2,3.4,3.55,tt-1.35,tt+1.35,pt.white),i.block(W+6,W+6.35,1.9,2,tt-1.1,tt+1.1,pt.white),l.add("ticket",W+6.03,1.95,tt-.62,.95,1.55,Math.PI/2),l.add("ticket",W+6.03,1.95,tt+.62,.95,1.55,Math.PI/2),l.add("info",W+4,2.4,tt+1.23,1.1,.8,0),l.add("info",W+4,2.4,tt-1.23,1.1,.8,Math.PI);for(let H=0;H<5;H++){const $=tt-1.9+H*.95;i.block(W+9.2,W+10.3,.94,1.92,$-.11,$+.11,pt.panel),i.block(W+9.2,W+10.3,1.92,1.97,$-.14,$+.14,pt.white,2237994),o.block(W+9.3,W+9.5,1.98,2,$-.05,$+.05,pt.white),H<4&&i.bar([W+9.75,1.72,$+.12],[W+9.75,1.72,$+.62],.05,.05,pt.white,11866653)}const xt=(H,$,Q,at,ct,P=3.75)=>{l.two(H,$,P,tt+Q,at,ct,Math.PI/2),i.bar([$,P+ct/2+.03,tt+Q-at/2],[$,P+ct/2+.03,tt+Q+at/2],.07);for(const Z of[-.4,.4])i.bar([$,P+ct/2,tt+Q+Z*at],[$,4.8,tt+Q+Z*at],.035)};for(let H=0;H<7;H++){const $=W+15+H*((K-W-18)/6.6);for(const Q of[-1,1])for(let at=0;at<3;at++)i.block($,$+2.4,1.38,1.42,tt+Q*(.1+at*.13)-.05,tt+Q*(.1+at*.13)+.05,pt.panel,12765131);for(const Q of[1.56,1.7,1.84])i.block($,$+2.4,Q,Q+.09,tt-.03,tt+.03,pt.panel,12765131);for(const Q of[.15,1.2,2.25])i.bar([$+Q,.94,tt],[$+Q,1.93,tt],.07),i.bar([$+Q,1.36,tt-.42],[$+Q,1.36,tt+.42],.06);if(H%2===0){l.two(H%4?"cam":"route",$+4.6,2.1,tt,H%4?2.1:3.4,H%4?.98:.56);for(const Q of[-1,1])i.bar([$+4.6+Q*(H%4?1.1:1.75),.94,tt],[$+4.6+Q*(H%4?1.1:1.75),2.7,tt],.09,.09,pt.white,5264730)}else l.two(H%3?"poster":"poster2",$+4.3,2.05,tt,1.15,1.64),i.block($+3.68,$+4.92,.94,1.2,tt-.09,tt+.09,pt.white,5264730),i.bar([$+4.3,2.94,tt-.1],[$+4.3,2.94,tt+.1],1.3,.1,pt.white,5264730),i.block($+5.4,$+5.8,.94,1.75,tt-.2,tt+.2,pt.white,3111494),i.block($+5.36,$+5.84,1.75,1.82,tt-.24,tt+.24,pt.white,1842978)}for(const H of[.24,.55])xt("sect",b(H),-1.12,2.1,.32),xt("saddar",b(H),1.12,2.1,.32);xt("led",b(.33),0,3.1,.39),xt("led",b(.62),0,3.1,.39,3.9),xt("clock",b(.44),0,.7,.7);const Ft=[9068356,8015928,10120527];for(let H=0;H<26;H++){const $=W+z*(.17+H%6*.115)+(y()-.5)*3.4,Q=H%2?1:-1,at=tt+Q*(.75+y()*.75),ct=.955,P=I[Math.floor(y()*6)],Z=y()<.6,j=.94+y()*.12,Et=Ft[H%3],Ct=y()*6.28,st=Math.cos(Ct)*.1,kt=Math.sin(Ct)*.1,Mt=(ie,se,De=0)=>[$+st*se-kt*De,ct+ie*j,at+kt*se+st*De],Jt=Z?P:2303533;for(const ie of[-.85,.85])i.bar(Mt(.06,ie),Mt(.86,ie*.9),.14,.15,pt.white,Jt),i.bar(Mt(.03,ie,-.4),Mt(.03,ie,1.3),.09,.07,pt.white,1513498),i.bar(Mt(.82,ie*2.35),Mt(1.38,ie*2.1),.085,.095,pt.white,P),i.bar(Mt(.72,ie*2.35),Mt(.83,ie*2.35),.07,.07,pt.white,Et);i.bar(Mt(Z?.48:.82,0),Mt(1.12,0),Z?.4:.33,Z?.27:.23,pt.white,P),i.bar(Mt(1.1,0),Mt(1.43,0),.4,.23,pt.white,P),i.bar(Mt(1.42,0),Mt(1.52,0),.11,.11,pt.white,Et),i.bar(Mt(1.5,0),Mt(1.72,0),.165,.19,pt.white,Et),i.bar(Mt(1.66,0,-.1),Mt(1.76,0,-.1),.185,.2,pt.white,H%5===0?15131352:1183244),H%4===0&&i.bar(Mt(.95,0,-1.9),Mt(1.36,0,-1.9),.3,.15,pt.white,[2047866,9052208,2973500][H%3])}{const H=(Q,at)=>s.occluders.some(ct=>{if(Math.hypot(ct.x-Q,ct.z-at)>ct.r+1)return!1;let P=!1;const Z=ct.p,j=Z.length/2;for(let Et=0,Ct=j-1;Et<j;Ct=Et++)Z[Et*2+1]>at!=Z[Ct*2+1]>at&&Q<(Z[Ct*2]-Z[Et*2])*(at-Z[Et*2+1])/(Z[Ct*2+1]-Z[Et*2+1])+Z[Et*2]&&(P=!P);return P}),$=Q=>{for(let at=13;at<34;at+=.5)for(const ct of[0,10,-10,20,-20,32,-32]){const P=b(.45)+ct,Z=tt+Q*at;let j=!0;for(const Et of[-4,0,4])for(const Ct of[-2.8,0,2.8])j&&(s.onRoadExact(P+Et,Z+Ct,.5)||H(P+Et,Z+Ct))&&(j=!1);if(j)return[P,Z]}return null};for(const Q of[-1,1]){const at=$(Q);if(!at)continue;const[ct,P]=at,Z=P-Q*2,j=P+Q*2,Et=Q>0?Math.PI:0,Ct=(st,kt)=>[Math.min(st,kt),Math.max(st,kt)];i.block(ct-3.3,ct+3.3,0,.16,...Ct(Z-Q*.6,j),pt.paving);for(const st of[-3.1,-1,1,3.1])for(const kt of[Z,j])i.bar([ct+st,.16,kt],[ct+st,3,kt],.18);for(const st of[-3.1,3.1])i.bar([ct+st,1.6,Z],[ct+st,1.6,j],.07),r.quad([ct+st,.2,Z],[ct+st,.2,j],[ct+st,3,j],[ct+st,3,Z],[Math.sign(st),0,0]);r.quad([ct-3.1,.2,j],[ct+3.1,.2,j],[ct+3.1,3,j],[ct-3.1,3,j],[0,0,Q]);for(const st of[-2.05,2.05])r.quad([ct+st-1.05,.2,Z],[ct+st+1.05,.2,Z],[ct+st+1.05,3,Z],[ct+st-1.05,3,Z],[0,0,-Q]);i.block(ct-3.4,ct+3.4,3,3.12,...Ct(Z-Q*.45,j+Q*.2),pt.white);for(const[st,kt]of[[Z-Q*.46,-Q],[j+Q*.22,Q]])i.quad([ct-3.5,3,st],[ct+3.5,3,st],[ct+3.5,3.72,st],[ct-3.5,3.72,st],[0,0,kt],pt.red,0,7);for(const st of[-1,1])i.quad([ct+st*3.5,3,Z-Q*.46],[ct+st*3.5,3,j+Q*.22],[ct+st*3.5,3.72,j+Q*.22],[ct+st*3.5,3.72,Z-Q*.46],[st,0,0],pt.red,0,4.6);i.quad([ct-3.5,3.72,Z-Q*.46],[ct+3.5,3.72,Z-Q*.46],[ct+3.5,3.72,j+Q*.22],[ct-3.5,3.72,j+Q*.22],[0,1,0],pt.panel),l.add(/PIMS/.test(O)?"p0":/STOCK/.test(O)?"p1":"p2",ct,2.66,Z-Q*.16,4,.5,Et),i.block(ct-2.05,ct+2.05,2.38,2.95,...Ct(Z-Q*.12,Z),pt.white,1382428),a.block(ct-2.6,ct+2.6,2.9,2.96,...Ct(P-.1,P+.1),pt.white),i.quad([ct+.6,.17,Z+Q*.8],[ct+.6,.17,j-Q*.4],[ct+2.8,.17,j-Q*.4],[ct+2.8,.17,Z+Q*.8],[0,1,0],pt.white,0,1,0,1,1053204);for(const st of[Z+Q*.8,j-Q*.4])u([ct+.6,.16,st],[ct+2.8,.16,st],1,2);for(let st=0;st<4;st++)i.block(ct+.6+st*.3,ct+.9+st*.3,.16,.18,...Ct(Z+Q*.85,j-Q*.45),pt.white,[11578016,8157039,4999492,2828582][st]);l.add("info",ct-2.05,1.6,Z-Q*.05,1,.75,Et),s.solid([[ct-3.3,P-2],[ct+3.3,P-2],[ct+3.3,P+2],[ct-3.3,P+2]],1,ct,P)}}for(const H of[-1,1]){const $=b(.36),Q=9.1,at=tt+H*(T+.12);i.block($-13,$+13,Q-1.15,Q+1.05,Math.min(at,at-H*.2),Math.max(at,at-H*.2),pt.red,16777215),f(O+" METRO STATION","#ffffff",24,2.5,$,Q-.05,at+H*.06,H>0?0:Math.PI,1.3)}s.solid([[W,tt-bt-.2],[vt,tt-bt-.2],[vt,tt+bt+.2],[W,tt+bt+.2]],.9,(W+vt)/2,tt)}const D=e.roads.filter(G=>G[0]===0&&!G[3]),F=e.roads.filter(G=>G[0]!==0&&G[0]!==8&&!G[3]),q=G=>[e.nodes[G*2]/10,e.nodes[G*2+1]/10],nt=(G,Y,W)=>{let vt=1e9;for(const z of G)for(let tt=1;tt<z[5].length;tt++){const[bt,T]=q(z[5][tt-1]),[b,C]=q(z[5][tt]);if(Math.min(bt,b)-Y>24||Y-Math.max(bt,b)>24||Math.min(T,C)-W>24||W-Math.max(T,C)>24)continue;const N=b-bt,O=C-T,it=de(((Y-bt)*N+(W-T)*O)/(N*N+O*O||1));vt=Math.min(vt,Math.hypot(Y-bt-N*it,W-T-O*it)-z[2]/20)}return vt},X=new Oi,J=[],k=(G,Y)=>{if(nt(F,G,Y)<7||Math.abs(nt(D,G,Y))>2.2)return!1;for(let W=0;W<e.route.length;W+=2)if(Math.abs(e.route[W]/10-G)<5&&Math.abs(e.route[W+1]/10-Y)<4.4)return!1;return!0};for(const G of[0,1])for(let Y=-1690;Y<1690;Y+=4){if(Y>-36&&Y<780)continue;const W=tt=>A(tt)[G]+(G?1:-1)*4.05,vt=W(Y),z=W(Y+4);if(!(Math.abs(vt-z)>.7||!k(Y,vt)||!k(Y+4,z)||!k(Y+2,(vt+z)/2))){X.quad([Y,.14,vt],[Y+4,.14,z],[Y+4,1.36,z],[Y,1.36,vt],[0,0,G?1:-1]),s.wall([Y,vt],[Y+4,z]);for(const tt of[1,3])J.push(Y+tt,W(Y+tt),Math.atan2(4,z-vt))}}s.extraKerbs(J);const dt=document.createElement("canvas");dt.width=512,dt.height=160;{const G=dt.getContext("2d");G.fillStyle="#fff",G.fillRect(0,12,512,9),G.fillRect(0,132,512,9),G.fillRect(0,0,14,160);for(let Y=0;Y<32;Y++)G.fillRect(Y*16+6,4,4,150)}const gt=new fn(dt);gt.wrapS=Qn,gt.anisotropy=8;{const G=X.geometry(),Y=G.attributes.uv;for(let z=0;z<Y.count;z++)Y.setXY(z,z%4===1||z%4===2?1:0,z%4>1?1:0);const W=new Oe({color:723982,roughness:.5,metalness:.5,alphaMap:gt,transparent:!0,side:Te,depthWrite:!1});W.onBeforeCompile=z=>qe(z,!1);const vt=new oe(G,W);vt.renderOrder=1,t.add(vt)}{const G=e.route,Y=G.length/2,W=tt=>[G[(tt+Y)%Y*2]/10,G[(tt+Y)%Y*2+1]/10],vt=[["Blue Area","The Centaurus"],["Faisal Mosque","Margalla Road"],["Zero Point","Rawalpindi"],["F-8 Markaz","PIMS"],["Aabpara","Red Zone"]];let z=0;for(let tt=Math.floor(Y*.03);tt<Y&&z<9;tt+=Math.floor(Y/9))for(let bt=0;bt<60;bt++){const T=tt+bt*2,b=W(T-2),C=W(T+2),N=Math.atan2(C[0]-b[0],C[1]-b[1]),[O,it]=W(T);if([-14,-8,8,14,20,26].some(V=>Math.abs(Si(Math.atan2(W(T+V+2)[0]-W(T+V-2)[0],W(T+V+2)[1]-W(T+V-2)[1]),N))>.12))continue;let lt=!1;for(let V=6;V<13;V+=.5){const K=O+Math.cos(N)*V,xt=it-Math.sin(N)*V;if(s.onRoadExact(K,xt,1.4))continue;const Ft=document.createElement("canvas");Ft.width=512,Ft.height=384;const H=Ft.getContext("2d");H.fillStyle="#0b5a38",H.fillRect(0,0,512,384),H.strokeStyle="#fff",H.lineWidth=8,H.strokeRect(14,14,484,356),H.fillStyle="#fff",H.font="700 58px Arial,sans-serif",H.textBaseline="middle";const[$,Q]=vt[z%5];H.fillText($,120,116,360),H.fillText(Q,120,268,360),H.fillRect(40,190,432,5);for(const[j,Et]of[[116,1],[268,0]])H.save(),H.translate(68,j),H.rotate(Et?0:-Math.PI/2),H.beginPath(),H.moveTo(0,-36),H.lineTo(24,-6),H.lineTo(8,-6),H.lineTo(8,34),H.lineTo(-8,34),H.lineTo(-8,-6),H.lineTo(-24,-6),H.fill(),H.restore();const at=new fn(Ft);at.colorSpace=Re,at.anisotropy=8;const ct=new oe(new He(3,2.25),new Le({map:at,color:new Kt(.62,.62,.62)}));ct.position.set(K,3.5,xt),ct.rotation.y=N+Math.PI,t.add(ct);const P=Math.sin(N)*.08,Z=Math.cos(N)*.08;for(const j of[-1.1,1.1])i.bar([K+Math.cos(N)*j+P,0,xt-Math.sin(N)*j+Z],[K+Math.cos(N)*j+P,4.6,xt-Math.sin(N)*j+Z],.1,.1,pt.panel,9080724);s.post(K,xt,.3),z++,lt=!0;break}if(lt)break}}const St=wx(),Rt=new Oe({map:St.map,emissiveMap:St.emissiveMap,emissive:16777215,emissiveIntensity:1.1,roughness:.6,metalness:.05,vertexColors:!0,envMapIntensity:.55});Rt.onBeforeCompile=G=>{qe(G,!1),G.fragmentShader=G.fragmentShader.replace("#include <roughnessmap_fragment>","float gz=step(vMapUv.y,.1875), roughnessFactor=mix(roughness,.08,gz);").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{ float up=exp(-max(vW.y,0.)*.16), cen=step(abs(vW.x-13.),110.)*step(abs(vW.z-9.),60.); totalEmissiveRadiance+=diffuseColor.rgb*(1.-gz)*(1.-uDay)*cen*(vec3(.16,.125,.08)*up+vec3(.05,.06,.085)); float hall=step(.9,vW.y)*step(vW.y,14.)*(1.-cen); totalEmissiveRadiance+=diffuseColor.rgb*(1.-gz)*(1.-uDay)*hall*step(.375,vMapUv.y)*(1.-step(.4375,vMapUv.y)*step(vMapUv.y,.5)*.6)*vec3(.3,.23,.14); }`)};const It=(G,Y)=>{const W=new oe(G.geometry(),Y);return W.frustumCulled=!1,t.add(W),W};Rt.shadowSide=Te;for(const G of Ex(i.geometry())){const Y=new oe(G,Rt);Y.castShadow=Y.receiveShadow=!0,t.add(Y)}const $t=new Le,At=new Le({vertexColors:!0}),zt=new Le,ht=Tx(),mt=new Oe({map:ht,emissiveMap:ht,emissive:16777215,roughness:.55});mt.onBeforeCompile=G=>qe(G,!1),It(o,$t),It(a,At),It(c,zt);{const G=new oe(l.geometry(),mt);G.frustumCulled=!1,G.receiveShadow=!0,t.add(G)}const Pt=new Oe({color:10470596,roughness:.04,metalness:0,transparent:!0,opacity:.16,side:Te,depthWrite:!1,envMapIntensity:1.2});It(r,Pt).renderOrder=2;const Ot=new Oi,Zt=new Oi,ut=new vh,re=790291;for(const[G,Y]of[[.5,9.1],[-9.1,-.5]]){Ot.block(G,Y,.45,1.55,-1.25,1.25,pt.white,12586264),Ot.block(G,Y,1.55,2.62,-1.22,1.22,pt.white,re),Ot.block(G,Y,2.62,3.05,-1.25,1.25,pt.white,12586264),Ot.block(G+.4,Y-.4,3.05,3.2,-.9,.9,pt.white,13158596);for(let W=0;W<6;W++)for(const vt of[-1,1]){const z=G+.35+W*1.42;Zt.quad([z,1.68,vt*1.235],[z+1.25,1.68,vt*1.235],[z+1.25,2.5,vt*1.235],[z,2.5,vt*1.235],[0,0,vt],pt.white,0,1,0,1,9071429)}}Ot.block(-.5,.5,.6,2.95,-1.12,1.12,pt.white,5593180);for(const G of[7,2.1,-6.6])for(const Y of[-1,1])Ot.disc(G,.47,Y*1,Y*1.29,.47,723982);for(const G of[-1,1])Zt.block(9.1,9.14,.75,.98,G*.85-.2,G*.85+.2,pt.white,16777215),Zt.block(-9.14,-9.1,.8,1.1,G*.95-.12,G*.95+.12,pt.white,16714250);Zt.quad([9.12,2.66,-.8],[9.12,2.66,.8],[9.12,2.94,.8],[9.12,2.94,-.8],[1,0,0],pt.white,0,1,0,1,16747034);{for(const G of[7,2.1,-6.6])for(const Y of[-1,1])Ot.block(G-.68,G+.68,.42,1.1,Y*1.24-.015,Y*1.24+.015,pt.white,1053204),Ot.disc(G,.47,Y*1.27,Y*1.305,.27,10133669),Ot.disc(G,.47,Y*1.28,Y*1.33,.1,3817026);for(const[G,Y]of[[.5,9.1],[-9.1,-.5]]){for(const W of[-1,1]){Ot.block(G,Y,.42,.5,W*1.25-.02,W*1.25+.02,pt.white,1776928),Ot.block(G,Y,1.42,1.5,W*1.255-.01,W*1.255+.01,pt.white,15790057);for(const vt of[2.9,5.75]){const z=G+vt;Ot.block(z,z+1.24,.5,2.6,W*1.245-.02,W*1.245+.02,pt.white,1316892);for(const tt of[0,.6,1.2])Ot.block(z+tt,z+tt+.05,.5,2.6,W*1.27-.01,W*1.27+.01,pt.white,12172736);Zt.block(z+.1,z+.55,1.2,2.45,W*1.27-.005,W*1.27+.005,pt.white,9071429),Zt.block(z+.7,z+1.15,1.2,2.45,W*1.27-.005,W*1.27+.005,pt.white,9071429)}}for(const W of[1.6,5.4])Ot.block(G+W,G+W+1.9,3.2,3.46,-.75,.75,pt.white,14343387),Ot.block(G+W+.3,G+W+1.6,3.46,3.49,-.5,.5,pt.louvre)}for(let G=0;G<6;G++)Ot.block(-.46+G*.17,-.39+G*.17,.5,3.05,-1.2,1.2,pt.white,2895667);Ot.block(9.08,9.13,1.25,2.6,-1.12,1.12,pt.white,724497),Ot.block(9.08,9.2,.4,.68,-1.22,1.22,pt.white,2237737),Ot.block(-9.13,-9.08,1.7,2.55,-1,1,pt.white,724497);for(const G of[-1,1])Ot.bar([9,2.5,G*1.25],[9.35,2.45,G*1.5],.05,.05,pt.white,1382170),Ot.block(9.28,9.36,1.95,2.45,G*1.5-.11,G*1.5+.11,pt.white,1382170),Ot.bar([9.15,1.28,G*.5],[9.15,1.85,G*.14],.03,.03,pt.white,329223);for(const[G,Y]of[[6.6,0],[-5.4,0]])for(const W of[-1,1])ut.add("bus",G-.6,1,W*1.285,5,.62,W>0?Y:Math.PI);ut.add("front",9.16,2.8,0,2,.34,Math.PI/2),ut.add("front",-9.14,2.8,0,1.6,.27,-Math.PI/2)}const Yt=Ot.geometry(),wt=Zt.geometry(),Lt=new Oe({map:St.map,vertexColors:!0,roughness:.3,metalness:.15}),Ut=new Le({vertexColors:!0}),Ht=ut.geometry(),Wt=G=>{Rt.emissiveIntensity=G?.07:1.1,mt.emissiveIntensity=G?.1:.85,$t.color.set(6269183).multiplyScalar(G?.45:1.7),At.color.setRGB(1.7,1.3,.8).multiplyScalar(G?.5:1),zt.color.setRGB(7,.3,.15).multiplyScalar(G?.12:1),G?Ut.color.setRGB(.09,.13,.2):Ut.color.setScalar(1.6);for(const Y of h)Y.color.setScalar(Y.userData.k*(G?.72:1))};Wt(!1),s.dayHooks.push(Wt),Lt.onBeforeCompile=G=>qe(G,!0);for(let G=0;G<5;G++){const Y=new oe(Yt,Lt);Y.castShadow=Y.receiveShadow=!0,Y.add(new oe(wt,Ut),new oe(Ht,mt)),Y.userData={x:-1400+G*620,d:G%2?1:-1},t.add(Y),s.buses.push(Y)}s.moveBuses=G=>{for(const Y of s.buses){const W=Y.userData;W.x+=W.d*13*G,Math.abs(W.x)>1700&&(W.d*=-1);const vt=z=>A(z)[W.d>0?0:1];Y.position.set(W.x,li(W.x),vt(W.x)),Y.rotation.set(0,(W.d>0?0:Math.PI)-Math.atan2(vt(W.x+6)-vt(W.x-6),12),Math.atan((li(W.x+4)-li(W.x-4))/8)*W.d)}}}const Rx=4,Ao=9,_h=13.5,rn=(s=0,t=0,e=0)=>new B(s,t,e);function Px(){const e=document.createElement("canvas");e.width=e.height=1024;const n=e.getContext("2d"),i=$e(41);n.lineCap="round",["58,82,30","66,84,44","78,96,62","46,68,28"].forEach((u,f)=>{n.fillStyle=`rgba(${u},.006)`,n.fillRect(f%2*512,(f>>1)*512,512,512)});const a=(u,f,d,g,x,p,m)=>{n.save(),n.translate(u,f),n.rotate(d),n.fillStyle=p,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(g*.25,-x,g*.7,-x*.85,g,0),n.bezierCurveTo(g*.7,x*.85,g*.25,x,0,0),n.fill(),n.strokeStyle=m,n.lineWidth=1,n.beginPath(),n.moveTo(0,0),n.lineTo(g*.92,0),n.stroke(),n.restore()},o=(u,f,d,g)=>`rgb(${Math.min(255,u*g)|0},${Math.min(255,f*g)|0},${Math.min(255,d*g)|0})`,l=(u,f)=>{n.save(),n.beginPath(),n.rect(u%2*512+6,(u>>1)*512+6,500,500),n.clip(),n.translate(u%2*512+512/2,(u>>1)*512+512/2),f(),n.restore()},c=(u,f,d,g,x=3)=>{for(let p=0;p<u;p++){let m=p/u*6.283+(i()-.5)*.7,v=0,M=0;const _=f*(.72+i()*.28);for(let w=0;w<_;w+=g){const S=v+Math.cos(m)*g,E=M+Math.sin(m)*g;n.strokeStyle="#54452f",n.lineWidth=Math.max(1,x*(1-w/_)),n.beginPath(),n.moveTo(v,M),n.lineTo(S,E),n.stroke(),v=S,M=E,m+=(i()-.5)*.34,d(v,M,m,w/_)}}};l(0,()=>{for(const u of[.62,.86,1.12])c(12,232,(f,d,g,x)=>{if(!(x<.12)){for(const p of[-1,1])if(i()<.86){const m=u*(.8+i()*.42);a(f,d,g+p*(.55+i()*.75),21+i()*12,6+i()*3,o(78+i()*18,96,46,m),o(112,126,78,m))}}},10)}),l(1,()=>{for(const u of[.7,1])c(10,220,(f,d,g,x)=>{if(!(x<.15))for(const p of[-1,1]){const m=g+p*(.85+i()*.3),v=40+i()*16,M=u*(.85+i()*.35);for(let _=5;_<v;_+=5.5)for(const w of[-1,1])a(f+Math.cos(m)*_,d+Math.sin(m)*_,m+w*1.05,10.5,2.6,o(74,98,46,M),o(90,112,60,M))}},24);for(let u=0;u<330;u++){const f=i()*6.283,d=40+Math.sqrt(i())*180,g=.75+i()*.55,x=Math.cos(f)*d+(i()-.5)*30,p=Math.sin(f)*d+(i()-.5)*30;n.fillStyle=o(126,98,186,g),n.beginPath(),n.ellipse(x,p,7+i()*5,4.5+i()*2.5,i()*3,0,7),n.fill()}}),l(2,()=>{for(const u of[.72,.95,1.15])c(9,200,(f,d,g,x)=>{if(!(x<.12)){for(const p of[-1,1])if(i()<.75){const m=u*(.8+i()*.4);a(f,d,fe(g+p*.7,Math.PI/2,.62)+(i()-.5)*.5,48+i()*26,5+i()*2,o(84,104,66,m),o(128,140,98,m))}}},17,2.4)}),l(3,()=>{for(const u of[.7,1.15])c(7,178,(f,d,g,x)=>{if(!(x<.3))for(let p=0;p<7;p++){const m=g+(i()-.5)*1.9,v=44+i()*30,M=u*(.75+i()*.5);n.strokeStyle=o(78,98,50,M),n.lineWidth=2.1,n.beginPath(),n.moveTo(f,d),n.quadraticCurveTo(f+Math.cos(m)*v*.6,d+Math.sin(m)*v*.6,f+Math.cos(m)*v,d+Math.sin(m)*v+5),n.stroke()}},14)});const h=new fn(e);return h.colorSpace=Re,h.anisotropy=4,h.flipY=!1,h}class Jl{p=[];n=[];u=[];c=[];i=[];r;mid=rn();rad=1;constructor(t){this.r=$e(t)}tube(t,e,n,i,r){const a=this.p.length/3,o=rn(),l=rn(),c=rn();t.forEach((h,u)=>{o.subVectors(t[Math.min(u+1,t.length-1)],t[Math.max(u-1,0)]).normalize(),l.set(o.y,-o.x,.13).cross(o).normalize(),c.crossVectors(o,l);const f=fe(e,n,u/(t.length-1))*(u===0&&e>.12?1.45:1);for(let d=0;d<=i;d++){const g=d/i*6.2832,x=l.x*Math.cos(g)+c.x*Math.sin(g),p=l.y*Math.cos(g)+c.y*Math.sin(g),m=l.z*Math.cos(g)+c.z*Math.sin(g);this.p.push(h.x+x*f,h.y+p*f,h.z+m*f),this.n.push(x,p,m),this.u.push(-1,.5),this.c.push(...r)}});for(let h=0;h<t.length-1;h++)for(let u=0;u<i;u++){const f=a+h*(i+1)+u,d=f+i+1;this.i.push(f,f+1,d,f+1,d+1,d)}}limb(t,e,n,i,r,a,o,l,c){const h=[t.clone()],u=e.clone().normalize(),f=t.clone();for(let d=0;d<r;d++)u.x+=(this.r()-.5)*.36,u.z+=(this.r()-.5)*.36,u.y+=i,u.normalize(),f.addScaledVector(u,n/r),h.push(f.clone());return this.tube(h,a,o,l,c),h}tuft(t,e,n,i,r=0){const a=rn(),o=rn(),l=rn();for(let c=0;c<n;c++){l.set(this.r()-.5,(this.r()-.5)*.9+(c===0?.9:0),this.r()-.5).normalize(),a.set(this.r()-.5,r?0:(this.r()-.5)*.6,this.r()-.5).normalize(),o.crossVectors(l,a).normalize(),r&&Math.abs(o.y)<.6&&o.set(o.x*.3,-1,o.z*.3).normalize(),a.crossVectors(o,l).normalize(),r&&o.y>0&&o.negate();const h=e*(.85+this.r()*.35)*.5,u=t.clone().add(rn((this.r()-.5)*e*.5,(this.r()-.5)*e*.4,(this.r()-.5)*e*.5)),f=this.p.length/3,d=i%2*.5,g=(i>>1)*.5;for(const[x,p]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const m=u.clone().addScaledVector(a,x*h).addScaledVector(o,p*h);this.p.push(m.x,m.y,m.z);const v=m.clone().sub(this.mid),M=Math.min(1,v.length()/this.rad);v.y=v.y*1.1+.35*this.rad,v.normalize(),this.n.push(v.x,v.y,v.z),this.u.push(d+(x+1)*.25,g+(p+1)*.25);const _=fe(.3,1.08,M*M)*fe(.72,1.08,Math.min(1,Math.max(0,(m.y-this.mid.y)/this.rad/2+.5)));this.c.push(_,_,_)}this.i.push(f,f+1,f+2,f,f+2,f+3)}}geometry(){const t=new xe;return t.setAttribute("position",new ne(this.p,3)),t.setAttribute("normal",new ne(this.n,3)),t.setAttribute("uv",new ne(this.u,2)),t.setAttribute("color",new ne(this.c,3)),t.setIndex(this.i),t}}function Co(s,t,e){const n=new Jl(s),i=n.r;n.mid.set(0,fe(e.fork,e.h,.52),0),n.rad=(e.h-e.fork)*.55;const r=n.limb(rn(0,-.15,0),rn((i()-.5)*.12,1,(i()-.5)*.12),e.h*.72,.12,6,.24,.07,7,e.bark),a=[r[6],r[5]];for(let o=0;o<e.limbs;o++){const l=(o+.5)/e.limbs,c=fe(e.fork/(e.h*.72),.95,l)*6,h=r[Math.floor(c)],u=r[Math.min(6,Math.floor(c)+1)],f=h.clone().lerp(u,c%1),d=o*2.4+i()*.5,g=e.spread*Math.sin(Math.PI*fe(.36,.9,l))*(.85+i()*.3),x=n.limb(f,rn(Math.cos(d),e.rise+l*.7,Math.sin(d)),g,.05,4,.1*(1.15-l*.6),.025,5,e.bark);a.push(x[4],x[3]);for(let p=1;p<4;p++){const m=d+(p%2?1:-1)*(.7+i()*.5),v=n.limb(x[p],rn(Math.cos(m),.35+i()*.4,Math.sin(m)),g*(.5-p*.06),.03,2,.035,.012,3,e.bark);a.push(v[2]),p<3&&a.push(v[1])}}for(const o of a)n.tuft(o,e.tuft,e.cards,t,e.droop);return n.geometry()}function Ix(){const s=new Jl(77),t=s.r,e=[.2,.115,.075],n=12.2;s.mid.set(0,8,0),s.rad=4.6;const i=s.limb(rn(0,-.15,0),rn(.03,1,.02),n-.5,.3,8,.24,.05,7,e);for(let r=0;r<21;r++){const a=r/20,o=fe(.3,.985,a)*8,l=i[Math.floor(o)].clone().lerp(i[Math.min(8,Math.floor(o)+1)],o%1),c=r*2.4+t()*.6,h=fe(2.6,.55,a**.85)*(.75+t()*.4),u=s.limb(l,rn(Math.cos(c),fe(.05,.75,a),Math.sin(c)),h,.09,3,.055,.02,4,e);if(s.tuft(u[3],1.45,3,3),h>1.1&&s.tuft(u[2],1.3,2,3),h>1.8){const f=c+(r%2?.8:-.8);s.tuft(s.limb(u[1],rn(Math.cos(f),.3,Math.sin(f)),h*.45,.05,2,.03,.015,3,e)[2],1.25,2,3)}}return s.tuft(i[8],1.2,3,3),s.geometry()}const Lx="float lh(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); } float lv(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(lh(i),lh(i+vec3(1,0,0)),f.x),mix(lh(i+vec3(0,1,0)),lh(i+vec3(1,1,0)),f.x),f.y),mix(mix(lh(i+vec3(0,0,1)),lh(i+vec3(1,0,1)),f.x),mix(lh(i+vec3(0,1,1)),lh(i+vec3(1,1,1)),f.x),f.y),f.z); }";function Dx(s,t,e,n,i){const r=Px(),a=[Co(5,0,{h:8.2,spread:3.3,fork:2.3,limbs:9,tuft:1.75,cards:3,bark:[.13,.1,.075],rise:.35}),Co(9,1,{h:8,spread:3.5,fork:2.5,limbs:8,tuft:1.8,cards:3,bark:[.17,.14,.11],rise:.4}),Co(14,2,{h:12.4,spread:2.5,fork:4.6,limbs:9,tuft:1.8,cards:3,bark:[.42,.37,.31],droop:1,rise:.75}),Ix()],o=new Oe({map:r,alphaTest:.4,side:Te,vertexColors:!0,roughness:.9,envMapIntensity:0});o.onBeforeCompile=m=>{qe(m,!1),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
varying float vTn; varying vec3 vPet; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING_COLOR
        vPet=instanceColor.rgb; vColor.rgb=color.rgb;
      #else
        vPet=vec3(.56,.4,.86);
      #endif
      vTn=.78+.44*fract(instanceMatrix[3].x*.371+instanceMatrix[3].z*.713); { float ph=instanceMatrix[3].x*.13+instanceMatrix[3].z*.17, k=position.y*.0045; transformed.xz+=vec2(sin(uTime*1.1+ph+position.y*.3),cos(uTime*.9+ph))*k*position.y*.35; if(uv.x>=0.) transformed+=vec3(sin(uTime*2.9+position.z*4.+ph),sin(uTime*3.7+position.x*5.+ph),cos(uTime*2.5+position.y*4.))*.022; }`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying float vTn; varying vec3 vPet; `+Lx).replace("#include <map_fragment>","bool bark=vMapUv.x<0.; if(!bark){ vec4 s=texture2D(map,vMapUv); vec2 px=fwidth(vMapUv)*1024.; s.a*=1.+max(0.,log2(min(px.x,px.y)))*.4; float pt=smoothstep(.0,.05,s.b-s.g); diffuseColor.a*=s.a; vec3 sh=diffuseColor.rgb; diffuseColor.rgb*=s.rgb; diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.6,.1))),diffuseColor.rgb,.8)*mix(vec3(1.),vec3(1.2,1.,.75),(vTn-.78)*2.)*vTn*(1.+.6*uDay); diffuseColor.rgb=mix(diffuseColor.rgb,vPet*sh*(.3+s.b*1.6)*(1.+.3*uDay),pt); } else { vec3 q=vec3(vW.x*7.,vW.y*1.6,vW.z*7.); diffuseColor.rgb*=.45+1.1*(lv(q)*.6+lv(q*2.7)*.4); }").replace("float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;","float faceDirection=1.;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      if(!bark){ vec3 Lv=directionalLights[0].direction; float th=pow(clamp(dot(-geometryViewDir,Lv),0.,1.),3.)*.9+.3*clamp(.4-dot(normal,Lv),0.,1.); reflectedLight.directDiffuse+=directionalLights[0].color*diffuseColor.rgb*vec3(1.1,1.05,.62)*th*.22*uDay; }`)};const l=a.map(m=>{const v=new Ye(m,o,260);return v.count=0,v.frustumCulled=!1,v.castShadow=v.receiveShadow=!0,t.add(v),v}),c=new an(1024,384,{samples:4,generateMipmaps:!0,minFilter:Un}),h=new Hs,u=new $s(0,Ao*Rx,_h-.3,-.3,.1,60),f=new Le({map:r,alphaTest:.35,side:Te,vertexColors:!0});f.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <map_fragment>","if(vMapUv.x>=0.) diffuseColor*=texture2D(map,vMapUv); else diffuseColor.a=1.;")},u.position.z=30,a.forEach((m,v)=>{const M=new oe(m,f);M.position.x=Ao*(v+.5),h.add(M)});{const m=s.getClearColor(new Kt),v=s.getClearAlpha();s.setClearColor(2898454,0),s.setRenderTarget(c),s.clear(),s.render(h,u),s.setRenderTarget(null),s.setClearColor(m,v)}const d=new He(1,1).translate(0,.5,0),g=new ui(new Float32Array(e),1);d.setAttribute("aKind",g);const x=new Ae({uniforms:{...hn,tImp:{value:c.texture},uLod:{value:85},fogColor:n,fogD:i,uSn:{value:vr}},vertexShader:`attribute float aKind; varying vec2 vU; varying vec3 vP,vNn; varying float vD,vTn; uniform float uLod; void main(){ vec3 c=instanceMatrix[3].xyz; float s=length(instanceMatrix[0].xyz); vec3 d=cameraPosition-c; vD=length(d); vec3 f=normalize(vec3(d.x,0.,d.z)), r=vec3(f.z,0.,-f.x); float flip=step(.5,fract(c.x*.77+c.z*.31))*2.-1.; vP=c; vTn=.78+.44*fract(c.x*.371+c.z*.713); vU=vec2((aKind+.5+position.x*flip*.985)/4.,position.y); vNn=r*position.x*2.1+f*.6+vec3(0.,(position.y-.45)*1.4,0.); vec3 w=c+r*position.x*${Ao.toFixed(2)}*s+vec3(0.,(position.y*${_h.toFixed(2)}-.3)*s,0.); if(vD<uLod||vD>1100.) w=vec3(0.,-99.,0.); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:"uniform sampler2D uBake; uniform vec4 uBakeRect; uniform float uBakeOn,uDay; varying vec2 vU; varying vec3 vP,vNn; varying float vD,vTn; uniform sampler2D tImp; uniform vec3 fogColor,uSn; uniform float fogD; void main(){ vec4 t=texture2D(tImp,vU); float al=t.a*(1.+max(0.,vD-120.)*.0016); if(al<.4) discard; vec3 a=t.rgb/max(t.a,.45); a=mix(vec3(dot(a,vec3(.3,.6,.1))),a,.8)*mix(vec3(1.),vec3(1.2,1.,.75),(vTn-.78)*2.)*vTn*1.15; vec3 n=normalize(vNn); float nl=max(dot(n,uSn),0.); vec3 day=a*(vec3(1.,.93,.82)*3.5*(nl*.75+.12)/3.1416*1.35+mix(vec3(.6,.55,.47),vec3(.75,.85,1.),n.y*.5+.5)*.55); vec3 night=a*(vec3(.16,.2,.34)+vec3(1.,.66,.34)*texture2D(uBake,(vP.xz-uBakeRect.xy)*uBakeRect.zw).r*uBakeOn*(1.4-vU.y)*1.1); vec3 c=mix(night,day,uDay); float f=1.-exp(-vD*vD*fogD*fogD); gl_FragColor=vec4(mix(c,fogColor,f),1.); }"}),p=new Ye(d,x,e);return p.frustumCulled=!1,t.add(p),{near:l,far:p,kind:g,mat:o}}const Ux=(s,t,e)=>{const n=(a,o)=>{const l=Math.sin(a*127.1+o*311.7)*43758.5;return l-Math.floor(l)},i=n(e,3)<.22,r=i?n(e,9):n(Math.floor(s/150),Math.floor(t/90));return r<.5?0:r<.66?1:r<.8?2:3};function Nx(){return[0,1].map(s=>{const t=new Jl(31+s),e=t.r;t.mid.set(0,.35,0),t.rad=1;for(let n=0;n<3;n++){const i=n*2.1;t.limb(rn(0,-.05,0),rn(Math.cos(i)*.7,1,Math.sin(i)*.7),.6,0,2,.03,.012,3,[.13,.1,.07])}for(let n=0;n<9;n++){const i=n*2.4,r=n<6?.42:.12;t.tuft(rn(Math.cos(i)*r,.32+n/9*.55+e()*.1,Math.sin(i)*r),.78,2,s)}return t.geometry()})}class Mh{constructor(t,e,n,i,r=!0){this.w=t,this.mesh=e,this.far=n,this.cap=i,e.frustumCulled=!1,e.count=0,e.castShadow=r,e.receiveShadow=!0,t.scene.add(e)}w;mesh;far;cap;cells=new Map;n=0;shown=0;m=new he;q=new di;s=new B;p=new B;up=new B(0,1,0);c=new Kt;add(t,e,n,i,r=16777215,a=1){const o=this.w.key(t,e,64);let l=this.cells.get(o);l||this.cells.set(o,l=[]),l.push(t,e,n,i,r,a),this.n++}update(t,e){let n=0;const i=Math.ceil(this.far/64),r=this.mesh;for(let a=0;a<=i;a++)for(let o=-a;o<=a;o++)for(let l=-a;l<=a;l++){if(Math.max(Math.abs(o),Math.abs(l))!==a)continue;const c=this.cells.get(this.w.key(t+o*64,e+l*64,64));if(c)for(let h=0;h<c.length;h+=6){const u=Math.hypot(c[h]-t,c[h+1]-e);if(u>this.far||n>=this.cap)continue;const f=c[h+3]*de((this.far-u)/14);this.s.set(f*c[h+5],f,f),r.setMatrixAt(n,this.m.compose(this.p.set(c[h],0,c[h+1]),this.q.setFromAxisAngle(this.up,c[h+2]),this.s)),r.instanceColor&&r.setColorAt(n,this.c.setHex(c[h+4])),n++}}r.count=this.shown=n,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0)}}const si=(s,t,e=-1,n=-1)=>{const i=new Kt(t),r=s.attributes.position.count,a=new Float32Array(r*3);for(let o=0;o<r;o++)a.set([i.r,i.g,i.b],o*3);if(s.setAttribute("color",new Se(a,3)),e<0){const o=s.attributes.uv;for(let l=0;l<o.count;l++)o.setXY(l,e,n)}return s},We=(s,t,e,n,i,r,a,o=0)=>si(new xn(s,t,e).rotateY(o).translate(n,i,r),a),qn=(s,t,e,n,i,r,a,o=8)=>si(new Ge(t,s,e,o).translate(n,i+e/2,r),a);function Fx(){const s=document.createElement("canvas");s.width=1024,s.height=1024;const t=s.getContext("2d"),e=$e(4),n="Arial, sans-serif",i=(l,c)=>{t.save(),t.translate(l%2*512,(l>>1)*256),t.beginPath(),t.rect(0,0,512,256),t.clip(),c(),t.restore()},r=(l,c)=>{const h=t.createLinearGradient(0,0,512,256);h.addColorStop(0,l),h.addColorStop(1,c),t.fillStyle=h,t.fillRect(0,0,512,256)},a=(l,c,h,u,f,d=800,g="left")=>{t.fillStyle=f,t.font=`${d} ${u}px ${n}`,t.textAlign=g,t.fillText(l,c,h,490-(g==="left"?c:0))};i(0,()=>{r("#0d1b2f","#3a1020"),t.fillStyle="#d51d27",t.beginPath(),t.moveTo(210,200),t.bezierCurveTo(230,160,280,156,320,132),t.bezierCurveTo(370,108,420,122,450,152),t.bezierCurveTo(490,160,500,176,498,200),t.fill(),t.fillStyle="#0a0d12";for(const l of[270,440])t.beginPath(),t.arc(l,200,22,0,7),t.fill();a("SATTI MOTORS",28,66,44,"#fff"),a("Own the avenue",30,104,26,"#ffbe4a",600)}),i(1,()=>{r("#f6e7c4","#e0a350"),t.fillStyle="#6b2f14",t.beginPath(),t.ellipse(400,160,74,52,0,0,Math.PI),t.fill(),t.fillStyle="#b5652a",t.beginPath(),t.ellipse(400,160,74,16,0,0,7),t.fill(),t.strokeStyle="rgba(255,255,255,.7)",t.lineWidth=6;for(const l of[375,400,425])t.beginPath(),t.moveTo(l,130),t.bezierCurveTo(l-18,100,l+18,84,l,50),t.stroke();a("PAHAR CHAI",28,92,52,"#7a1f12"),a("Strong like the hills",30,132,26,"#5a3a1a",600)}),i(2,()=>{r("#0b6b4a","#0a3d5c");for(let l=0;l<5;l++)t.strokeStyle=`rgba(255,255,255,${.7-l*.12})`,t.lineWidth=9,t.beginPath(),t.arc(404,190,24+l*26,Math.PI*1.2,Math.PI*1.8),t.stroke();a("BADAL MOBILE",28,82,46,"#fff"),a("Signal on every hill",30,122,26,"#a8f0cf",600),a("Unlimited weekend",30,214,24,"#ffd84d",700)}),i(3,()=>{r("#ffffff","#dfe7ef"),["#d6322b","#e9a51d","#2b8a4b","#1f5fae","#7a3f9c"].forEach((l,c)=>{t.fillStyle=l,t.fillRect(322+c*38,40,34,176-c*14)}),a("DHANAK PAINTS",26,92,42,"#16202c"),a("A colour for every wall",28,130,24,"#46525f",600)}),i(4,()=>{r("#7a1f3d","#c2571f");for(let l=0;l<9;l++)t.fillStyle=l%2?"#e8b45a":"#d99a3c",t.beginPath(),t.arc(330+l%3*62,80+Math.floor(l/3)*56,25,0,7),t.fill();a("CHAND BISCUIT",26,96,42,"#fff"),a("One more, please",28,134,26,"#ffe0a3",600)}),i(5,()=>{r("#1c2a3a","#4b6b7f");for(let l=0;l<13;l++){const c=50+e()*130;t.fillStyle=`rgba(230,238,245,${.25+e()*.5})`,t.fillRect(230+l*21,230-c,18,c)}a("MARGALLA HEIGHTS",24,58,40,"#fff"),a("Flats with a hill view",26,94,24,"#bfe0f2",600)}),i(6,()=>{r("#0a3f24","#0f6b3c"),t.fillStyle="#fff",t.beginPath(),t.arc(410,128,66,0,7),t.fill(),t.fillStyle="#0d5932",t.beginPath(),t.arc(432,112,56,0,7),t.fill(),a("KEEP ISLAMABAD",26,96,42,"#fff"),a("CLEAN AND GREEN",26,142,38,"#ffd84d")}),i(7,()=>{r("#ffcf24","#ff9d1c"),t.fillStyle="#1a1a1a",t.fillRect(0,206,512,50),t.fillStyle="#ffcf24";for(let l=0;l<512;l+=64)t.fillRect(l,228,36,6);a("DRIVE SLOW",256,104,66,"#1a1a1a",800,"center"),a("Somebody is waiting at home",256,154,28,"#1a1a1a",600,"center")});const o=new fn(s);return o.colorSpace=Re,o.anisotropy=8,o}function zx(s,t,e){const{map:n,scene:i}=s,r=n.nodes,a=$e(88),o=s.occAt,l=C=>[r[C*2]/10,r[C*2+1]/10],c=Pr,h=t.image,u=document.createElement("canvas");u.width=1875,u.height=1075;const f=u.getContext("2d",{willReadFrequently:!0});f.drawImage(h,0,0,1875,1075);const d=f.getImageData(0,0,1875,1075).data,g=n.bounds,x=(C,N)=>{const O=Math.floor((C-g.x0)/(g.x1-g.x0)*1875),it=Math.floor((N-g.z0)/(g.z1-g.z0)*1075);return O>=0&&it>=0&&O<1875&&it<1075&&d[(it*1875+O)*4+2]>128},p=Object.entries(n.landmark).filter(([C])=>/Metro/.test(C)).map(([,C])=>[Math.min(...C.map(N=>N[0]))/10-14,Math.max(...C.map(N=>N[0]))/10+14,Math.min(...C.map(N=>N[1]))/10-3,Math.max(...C.map(N=>N[1]))/10+3]),m=(C,N)=>C>-114&&C<130&&N>-44&&N<90||C>Ve.x0-4&&C<Ve.x1+4&&N>Ve.z0-2&&N<Ve.z1+2||p.some(O=>C>O[0]&&C<O[1]&&N>O[2]&&N<O[3]),v=(C,N,O,it=!0)=>{if(m(C,N))return!1;for(const[lt,V]of[[0,0],[O,0],[-O,0],[0,O],[0,-O]]){const K=o(C+lt,N+V);if(K!==0&&!(it&&K===5))return!1}return!0},M=(C,N,O)=>n.roads.forEach((it,lt)=>{if(it[3]||!C(it[0]))return;let V=0,K=N/2,xt=0;for(let Ft=1;Ft<it[5].length;Ft++){const[H,$]=l(it[5][Ft-1]),[Q,at]=l(it[5][Ft]);xt+=Math.hypot(Q-H,at-$)}for(let Ft=1;Ft<it[5].length;Ft++){const[H,$]=l(it[5][Ft-1]),[Q,at]=l(it[5][Ft]),ct=Math.hypot(Q-H,at-$)||1;for(;K<V+ct;K+=N){const P=(K-V)/ct;O(H+(Q-H)*P,$+(at-$)*P,(Q-H)/ct,(at-$)/ct,it[2]/20,K,lt,xt)}V+=ct}});for(let C=0;C<n.lamps.length;C+=5)s.take(n.lamps[C]/10,n.lamps[C+1]/10,3);for(const C of s.occluders)if(C.h<=1.5){const N=C.p.filter((it,lt)=>lt%2===0),O=C.p.filter((it,lt)=>lt%2===1);for(let it=Math.min(...N)-2;it<=Math.max(...N)+2;it+=.5)for(let lt=Math.min(...O)-3;lt<=Math.max(...O)+3;lt+=.5){const V=Math.floor(it-g.x0),K=Math.floor(lt-g.z0);V>=0&&K>=0&&V<s.occW&&K<s.occH&&s.occ[K*s.occW+V]!==1&&(s.occ[K*s.occW+V]=3)}}const _=[],w=Nx(),S=c?220:620,E=w.map(C=>{const N=new Ye(C,e,S);N.setColorAt(0,new Kt(1,1,1));const O=new Mh(s,N,c?70:120,S);return _.push(O),O}),y=[11821008,14822002,15626296,15919342];M(C=>C<5,1.9,(C,N,O,it,lt,V,K)=>{for(const xt of[-1,1]){const Ft=Math.sin(K*5.3+xt*2+Math.floor(V/46)*12.9898)*43758.5;if(Ft-Math.floor(Ft)>.42)continue;const H=lt+1.75+a()*.25,$=C-it*H*xt,Q=N+O*H*xt;if(!v($,Q,.8))continue;const at=o($-it*2.6*xt,Q+O*2.6*xt);if(x($,Q)&&at!==1)continue;const ct=Math.floor(Ft*7)%3===0;E[ct?1:0].add($,Q,a()*6.28,.62+a()*.3,y[Math.abs(K)%4]),s.take($,Q,6)}});for(let C=0;C<5200;C++){const N=g.x0+60+a()*(g.x1-g.x0-120),O=g.z0+60+a()*(g.z1-g.z0-120);if(!v(N,O,1.2,!1)||x(N,O))continue;const it=a()<.3;E[it?1:0].add(N,O,a()*6.28,.7+a()*.8,y[C%4])}const A=Fx(),I=new Oe({vertexColors:!0,roughness:.65,metalness:.1,map:A,side:Te});I.onBeforeCompile=C=>{qe(C,!1),C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
varying float vPh;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPh=fract(instanceMatrix[3].x*.0731+instanceMatrix[3].z*.0517);`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying float vPh; uniform float uTime;`).replace("#include <map_fragment>","vec3 pc=vec3(1.); bool pl=vMapUv.x>=0.; if(pl){ float k=floor(vPh*8.); pc=texture2D(map,vec2((vMapUv.x+mod(k,2.))*.5,1.-(1.-vMapUv.y+floor(k*.5))*.25)).rgb; diffuseColor.rgb*=pc; }").replace("#include <emissivemap_fragment>","if(pl) totalEmissiveRadiance+=pc*vColor.rgb*mix(.75,.0,uDay); else if(vMapUv.x<-2.5) totalEmissiveRadiance+=vec3(1.,.85,.6)*mix(2.6,.1,uDay); else if(vMapUv.x<-1.5) totalEmissiveRadiance+=vec3(1.,.42,.03)*5.*step(.45,fract(uTime*.9+vPh));")};const D=(C,N,O,it=!0)=>{const lt=fi(C.map(K=>K.index?K.toNonIndexed():K));lt.computeVertexNormals();const V=new Mh(s,new Ye(lt,I,N),O,N,it);return _.push(V),V},F=(C,N,O,it,lt=.11)=>si(new Ge(lt,lt,.06,12).rotateX(Math.PI/2).translate(C,N,O),16756768,it,0),q=[qn(.17,.1,8.6,0,0,0,9407363,6),We(1.9,.1,.1,0,8.2,0,6117973),We(1.3,.09,.09,0,7.5,0,6117973),...[-.85,0,.85].map(C=>qn(.05,.04,.2,C,8.24,0,7027242,6))],nt=D(q,260,260),X=D([...q.map(C=>C.clone()),We(.8,1.05,.6,.55,6.1,0,8160392),We(.95,.08,.7,.55,6.66,0,5988965),...[.3,.55,.8].map(C=>qn(.04,.03,.25,C,6.7,0,7027242,6)),We(1.5,.08,.7,.4,5.54,0,6117973)],60,260),J=[];let k=null,dt=-1,gt=0;M(C=>C===6,34,(C,N,O,it,lt,V,K,xt)=>{if(K!==dt&&(k=null,dt=K),xt<60)return;const Ft=lt+1,H=C-it*Ft,$=N+O*Ft;let Q=o(H,$);if(Q===3&&(Q=0),Q!==0&&Q!==5||m(H,$)){k=null;return}const at=Math.atan2(O,it);(gt++%9===4?X:nt).add(H,$,at,1),s.post(H,$,.2),s.take(H,$,3);const ct=[H,$,Math.cos(at),-Math.sin(at)];if(k)for(const P of[-.85,0,.85]){const Z=[k[0]+k[2]*P,k[1]+k[3]*P],j=[H+ct[2]*P,$+ct[3]*P],Et=.7+gt%5*.12;for(let Ct=0;Ct<6;Ct++)for(const st of[Ct/6,(Ct+1)/6])J.push(Z[0]+(j[0]-Z[0])*st,8.44-4*Et*st*(1-st),Z[1]+(j[1]-Z[1])*st)}k=ct});{const C=new xe;C.setAttribute("position",new ne(J,3));const N=new nd(C,new eu({color:1316378,transparent:!0,opacity:.75}));N.frustumCulled=!1,i.add(N),s.noReflect.push(N)}const St=(C,N)=>[We(.34,1,.24,C,N,0,1382170),We(.62,1.26,.04,C,N,.1,789775),F(C,N,-.13,-2),si(new Ge(.11,.11,.05,12).rotateX(Math.PI/2).translate(C,N+.31,-.13),3804172),si(new Ge(.11,.11,.05,12).rotateX(Math.PI/2).translate(C,N-.31,-.13),798744)],Rt=D([qn(.13,.09,6.2,0,0,0,4936023),si(new Ge(.05,.07,5.2,8).rotateZ(Math.PI/2).translate(-2.5,6,0),4936023),...St(-4.8,5.8),...St(-2.3,5.8),...St(.32,3.2)],60,330),It=[],$t=new Map;n.roads.forEach((C,N)=>C[5].forEach(O=>{$t.has(O)||$t.set(O,new Set),$t.get(O).add(N)})),n.roads.forEach((C,N)=>{if(!(C[3]||C[0]>3||!C[4]||C[5].length<2))for(let O=1;O<C[5].length;O++){const it=C[5][O];if(![...$t.get(it)].some(Z=>Z!==N&&n.roads[Z][0]<5&&!n.roads[Z][3]&&n.names[Z]!==n.names[N]))continue;const[V,K]=l(C[5][O-1]),[xt,Ft]=l(it),H=Math.hypot(xt-V,Ft-K);if(H<16)continue;const $=(xt-V)/H,Q=(Ft-K)/H,at=C[2]/20+.75,ct=xt-$*13+Q*at,P=Ft-Q*13-$*at;It.some(Z=>Math.hypot(Z[0]-ct,Z[1]-P)<26)||o(ct,P)===1||o(ct,P)===2||m(ct,P)||(It.push([ct,P]),Rt.add(ct,P,Math.atan2($,Q),1),s.post(ct,P,.2),s.take(ct,P,3))}});const At=C=>{const N=new He(9.4,4.7).rotateY(C?0:Math.PI).translate(0,7.4,C?.14:-.14);return si(N,16777215,0)},zt=D([qn(.24,.2,5,-2.6,0,0,4869973),qn(.24,.2,5,2.6,0,0,4869973),We(9.8,5.1,.2,0,7.4,0,3422269),We(9.8,.08,.9,0,4.8,0,4869973),At(0),At(1)],40,520),ht=D([...[-1.9,1.9].flatMap(C=>[qn(.05,.05,2.5,C,0,.7,2973509),qn(.05,.05,2.5,C,0,-.5,2973509)]),We(4.6,.12,2,0,2.55,0,2059077),We(4.6,.34,.06,0,2.5,-1,15328988),We(3.8,1.3,.05,0,1.45,.7,10335160),We(3.2,.07,.45,0,.5,.35,9067060),We(.08,.5,.4,-1.3,.25,.35,4473924),We(.08,.5,.4,1.3,.25,.35,4473924),si(new xn(3,.05,.12).translate(0,2.45,.1),16777215,-3,0)],24,300),mt=D([We(2.8,1.05,2.1,0,.53,.2,2781068),We(2.8,1.3,.08,0,1.7,1.2,9080716),We(.08,1.3,2.1,-1.36,1.7,.2,2781068),We(.08,1.3,2.1,1.36,1.7,.2,2781068),We(3.1,.1,2.5,0,2.4,.2,10198940),si(new xn(3,.05,1.3).rotateX(-.32).translate(0,2.2,-1.4),12729122),...[-1,-.33,.33,1].map(C=>si(new xn(.34,.06,1.32).rotateX(-.32).translate(C,2.205,-1.4),15787728)),...Array.from({length:21},(C,N)=>We(.2,.24,.2,-1.1+N%7*.36,1.35+Math.floor(N/7)*.38,1.02,[13120299,15250986,3115597,2843304,15196886][N*3%5])),We(2.4,.03,.2,0,1.6,1.02,6967352),We(2.4,.03,.2,0,1.98,1.02,6967352),qn(.16,.2,.3,.8,1.06,-.5,12172480,10),qn(.2,.16,.42,-2,0,-.9,11546664,8),qn(.2,.16,.42,2,0,-1.2,2843304,8),F(0,2.2,-.2,-3,.18)],30,260),Pt=[],Ot=(C,N,O,it,lt,V,K,xt)=>{let Ft=0;M(O,it,(H,$,Q,at,ct,P,Z,j)=>{if(Ft>=N||j<60)return;const Et=ct+lt,Ct=H+at*Et,st=$-Q*Et;if(Pt.some(Mt=>Math.hypot(Mt[0]-Ct,Mt[1]-st)<K)||!v(Ct,st,V)||!v(Ct+Q*V,st+at*V,.5)||!v(Ct-Q*V,st-at*V,.5))return;Pt.push([Ct,st]);const kt=Math.atan2(Q,at);C.add(Ct,st,C===zt?kt+.12:kt-Math.PI/2,1);for(const[Mt,Jt,ie]of xt){const se=C===zt?kt+.12:kt-Math.PI/2;s.post(Ct+Math.cos(se)*Mt+Math.sin(se)*Jt,st-Math.sin(se)*Mt+Math.cos(se)*Jt,ie)}for(let Mt=-4;Mt<5;Mt++)for(let Jt=-2;Jt<3;Jt++)s.take(Ct+Q*Mt+at*Jt,st+at*Mt-Q*Jt,6);Ft++})};Ot(zt,60,C=>C<3,21,7.5,1.5,170,[[-2.6,0,.3],[2.6,0,.3]]),Ot(ht,26,C=>C<5,17,3.2,1,120,[[-1.9,.5,.2],[0,.5,.4],[1.9,.5,.2]]),Ot(mt,46,C=>C>0&&C<7,13,3,1,105,[[-.8,.2,1],[.8,.2,1]]);const Zt=[],ut=(C,N,O,it)=>{for(const lt of[-1.35,1.35]){const V=C+O*lt,K=N+it*lt,xt=it*2.4,Ft=-O*2.4,H=O*.05,$=it*.05,Q=[[V-xt-H,K-Ft-$],[V-xt+H,K-Ft+$],[V+xt+H,K+Ft+$],[V+xt-H,K+Ft-$]];for(const at of[0,1,2,0,2,3])Zt.push(Q[at][0],.012,Q[at][1])}};let re=0;const Yt=s.bays.length;for(const C of n.bld){if(C[1]>1||re>620)continue;const N=[];for(let O=2;O<C.length;O+=2)N.push([C[O]/10,C[O+1]/10]);for(let O=0;O<N.length;O++){const it=N[O],lt=N[(O+1)%N.length],V=Math.hypot(lt[0]-it[0],lt[1]-it[1]);if(V<14)continue;const K=(lt[0]-it[0])/V,xt=(lt[1]-it[1])/V;for(const[Ft,H]of[[9,0],[20.5,1]])for(let $=2;$<V-1;$+=2.7){const Q=it[0]+K*$+xt*Ft,at=it[1]+xt*$-K*Ft;if(!(!x(Q,at)||!v(Q,at,1.4,!1)||!v(Q+xt*2,at-K*2,.9,!1)||!v(Q-xt*2,at+K*2,.9,!1))){ut(Q,at,K,xt);for(let ct=-2;ct<3;ct++)for(const P of[-.8,0,.8])s.take(Q+xt*ct+K*P,at-K*ct+xt*P,6);re++,a()<.62&&s.bays.push([Q,at,Math.atan2(xt,-K)+(H?Math.PI:0)+(a()<.2?Math.PI:0)])}}}}if(Zt.length){const C=new xe;C.setAttribute("position",new ne(Zt,3)),C.setAttribute("normal",new ne(Zt.map((it,lt)=>lt%3===1?1:0),3));const N=new Oe({color:12170926,roughness:.9,side:Te});N.onBeforeCompile=it=>qe(it,!1);const O=new oe(C,N);O.receiveShadow=!0,O.renderOrder=-4,i.add(O),s.noReflect.push(O)}const wt=new Kn(s.occ.map(C=>C===1||C===2?255:0),s.occW,s.occH,Rr);wt.minFilter=wt.magFilter=Ze,wt.unpackAlignment=1,wt.needsUpdate=!0;const Lt=56,Ut=c?2500:1e4,Ht=[],Wt=[],G=[];{const C=$e(6);for(let N=0;N<8;N++){const O=C()*6.283,it=Math.sqrt(C())*.24,lt=Math.cos(O)*it,V=Math.sin(O)*it,K=.09+C()*.13,xt=C()*6.283,Ft=Math.cos(xt),H=Math.sin(xt),$=.03+C()*.08,Q=Ht.length/3;Ht.push(lt-H*.011,0,V+Ft*.011,lt+H*.011,0,V-Ft*.011,lt+Ft*$,K,V+H*$),Wt.push(.75,.75,.75,.75,.75,.75,1.75,1.65,1.35),G.push(Q,Q+1,Q+2)}}const Y=new ma,W=new Float32Array(Ut*4);for(let C=0;C<Ut;C++)W.set([a()*Lt,a()*Lt,a(),a()],C*4);Y.setAttribute("position",new ne(Ht,3)),Y.setAttribute("normal",new ne(Ht.map((C,N)=>N%3===1?1:0),3)),Y.setAttribute("color",new ne(Wt,3)),Y.setIndex(G),Y.setAttribute("aG",new ui(W,4)),Y.instanceCount=Ut;const vt=new Oe({vertexColors:!0,side:Te,roughness:1,envMapIntensity:0}),z={value:new Bt};vt.onBeforeCompile=C=>{qe(C,!1),Object.assign(C.uniforms,{uAt:z,uOcc:{value:wt},uAsph:s.roadU.uAsph,uOccR:{value:new Fe(g.x0,g.z0,1/s.occW,1/s.occH)}}),C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aG; uniform vec2 uAt; uniform float uTime; uniform sampler2D uOcc,uBake,uAsph; uniform vec4 uOccR,uBakeRect; varying vec3 vTint;`).replace("#include <begin_vertex>",`vec2 wp=aG.xy+${Lt}.*floor((uAt-aG.xy)/${Lt}.+.5); vec3 bk=texture2D(uBake,(wp-uBakeRect.xy)*uBakeRect.zw).rgb; float n=texture2D(uAsph,wp*.13).b, n2=texture2D(uAsph,wp*.011).b, n3=texture2D(uAsph,wp*.047).b; float sz=step(texture2D(uOcc,(wp-uOccR.xy)*uOccR.zw).r,.03)*(1.-smoothstep(.25,.5,bk.b))*(1.-smoothstep(${(Lt*.3).toFixed(1)},${(Lt*.49).toFixed(1)},distance(wp,uAt)))*(.6+.8*aG.z)*(.55+1.1*smoothstep(.35,.65,n3));
      vTint=mix(vec3(.036,.056,.02),vec3(.085,.09,.036),n2)*(.75+.6*n)*bk.g; float ca=cos(aG.w*6.283), sa=sin(aG.w*6.283); vec3 lp=position; lp.xz=mat2(ca,sa,-sa,ca)*lp.xz; lp.xz+=vec2(.5,.3)*sin(uTime*2.1+wp.x*.7+wp.y*.5)*lp.y*.35; vec3 transformed=sz<.02?vec3(0.,-99.,0.):vec3(wp.x,-.07,wp.y)+lp*sz;`).replace(/vW=\(modelMatrix\*wp4\)\.xyz;/,"vW=transformed;"),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTint;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=vTint*(1.+uDay*1.5);`).replace("float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;","float faceDirection=1.;")};const tt=new oe(Y,vt);tt.frustumCulled=!1,tt.receiveShadow=!0,i.add(tt),s.noReflect.push(tt);let bt=0;const T=new B;return{count:{bushes:E.reduce((C,N)=>C+N.n,0),poles:nt.n+X.n,signals:Rt.n,boards:zt.n,kiosks:mt.n,shelters:ht.n,bays:re,cars:s.bays.length-Yt,tufts:Ut},list:_,lawn:tt,update:C=>{C.getWorldDirection(T);const N=Math.hypot(T.x,T.z)||1,O=Lt*.3;if(z.value.set(C.position.x+T.x/N*O,C.position.z+T.z/N*O),tt.visible=C.position.y<25,bt++%6===0)for(const it of _)it.update(C.position.x,C.position.z)}}}const Fs=125,Ox=`uniform sampler2D uBake; uniform vec4 uBakeRect; uniform float uBakeOn,uDay; varying vec3 vW;
vec3 bake(vec3 w){ return texture2D(uBake,(w.xz-uBakeRect.xy)*uBakeRect.zw).rgb; }
float deckLit(vec3 w){ return smoothstep(1.2,2.5,w.y)*step(${Ve.x0.toFixed(1)},w.x)*step(w.x,${Ve.x1.toFixed(1)})*step(${Ve.z0.toFixed(1)}-1.,w.z)*step(w.z,${Ve.z1.toFixed(1)}+1.); }
const vec3 LAMP=vec3(1.,.66,.34);`,hn={uBake:{value:null},uBakeRect:{value:new Fe},uBakeOn:{value:1},uTime:{value:0},uDay:{value:0}},vr=new B(-.52,.74,.6).normalize(),Uu={light:null};function qe(s,t){Object.assign(s.uniforms,hn),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <project_vertex>",`#include <project_vertex>
    vec4 wp4=vec4(transformed,1.);
    #ifdef USE_BATCHING
      wp4=batchingMatrix*wp4;
    #endif
    #ifdef USE_INSTANCING
      wp4=instanceMatrix*wp4;
    #endif
    vW=(modelMatrix*wp4).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+Ox).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
    { vec3 b=bake(vW); float l=mix(b.r,.55,deckLit(vW))*uBakeOn; vec3 wn=inverseTransformDirection(normal,viewMatrix);
      float k=${t?"l*(.35+.9*max(wn.y,0.))*1.25":"l*exp(-max(vW.y-2.,0.)*.2)*(.55+.45*abs(wn.y))*1.7"};
      reflectedLight.indirectDiffuse+=diffuseColor.rgb*LAMP*k*1.15; ${t?`vec3 vv=normalize(vW-cameraPosition), rr=reflect(vv,wn); // the real street lamps, mirrored in the paint: follow the reflection up to lamp height and read the baked map there
      if(rr.y>.04){ vec3 hp=vW+rr*((8.-vW.y)/rr.y); float L=bake(hp).r*uBakeOn, fr=.05+.95*pow(1.-max(dot(-vv,wn),0.),5.); reflectedLight.indirectSpecular+=LAMP*smoothstep(.3,1.,L)*6.*fr*(1.-smoothstep(60.,220.,length(hp-vW)))*(1.-material.roughness)
      #ifdef USE_CLEARCOAT
        *(.25+.75*material.clearcoat)
      #endif
      ; }`:""} }`),Uu.light?.(s)}function Nu(s=hn.uDay,t=!1){return new Ae({side:mn,depthWrite:!1,uniforms:{uDay:s,uTime:hn.uTime,uS:{value:vr},uDisc:{value:t?0:1}},vertexShader:"varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 vP; uniform float uDay,uTime,uDisc; uniform vec3 uS; float h(vec3 p){ return fract(sin(dot(p,vec3(12.98,78.2,37.7)))*43758.5); }
    float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i.xyx),h((i+vec2(1.,0.)).xyx),f.x),mix(h((i+vec2(0.,1.)).xyx),h((i+1.).xyx),f.x),f.y); } float fbm(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*vn(p); p=p*2.03+17.; a*=.5; } return s; }
    vec3 night(vec3 d,float y){ vec3 c=mix(vec3(.085,.062,.075),vec3(.012,.02,.05),smoothstep(0.,.34,y)); c=mix(c,vec3(.004,.007,.02),smoothstep(.3,1.,y)); vec3 g=d*260., q=floor(g); float s=step(.996,h(q))*smoothstep(.1,.35,y)*smoothstep(.32,.05,length(g-q-.5)); c+=s*1.5*h(q+3.); vec3 md=normalize(vec3(-.5,.42,-.75)); float m=dot(d,md); return c+vec3(.95,.97,1.)*smoothstep(.99965,.99975,m)*1.6+vec3(.12,.15,.22)*pow(max(m,0.),320.); }
    vec3 dayc(vec3 d,float y){ vec3 c=mix(vec3(.56,.68,.80),vec3(.11,.27,.62),pow(smoothstep(0.,.75,y),.55)); float s=max(dot(d,uS),0.); c+=vec3(1.,.86,.62)*(pow(s,6.)*.1+pow(s,90.)*.35)+vec3(14.)*smoothstep(.9998,.9999,s)*uDisc; vec2 u=d.xz/(y+.13)*1.15+uTime*.0025; float n=fbm(u+vec2(fbm(u*1.7),0.)), k=smoothstep(.52,.78,n)*smoothstep(.03,.24,y); return mix(c,vec3(1.02,1.01,.99)*(.82+.3*smoothstep(.85,.5,n)),k*.82); }
    void main(){ vec3 d=normalize(vP); float y=max(d.y,0.); gl_FragColor=vec4(uDay>.5?dayc(d,y):night(d,y),1.); }`})}class Fu{constructor(t,e){this.map=t,this.renderer=e,this.treeP=new Float32Array(t.trees)}map;renderer;scene=new Hs;bldMesh;chunks=[];walls=new Map;posts=new Map;roadMask;maskW=0;maskH=0;mapCanvas;lampXYZ;reflect={value:null};reflectM={value:new he};roadU={uReflect:this.reflect,uReflM:this.reflectM,uReflOn:{value:1},uAsph:{value:null},uStone:{value:null},uDmg:{value:null},uWet:{value:1}};treesNearK=[];treesNear={count:0};treesFar;poles;cones;glows;bins;occluders=[];noReflect=[];buses=[];bays=[];moveBuses=()=>{};stats={chunks:0,frustum:0,occluded:0};opt={occlusion:!0,lod:!0};hz=new Float32Array(1024);treeP;treeCells=new Map;lampCells=new Map;binsP=[];ground=null;key=(t,e,n=32)=>Math.floor((t+4e3)/n)<<12|Math.floor((e+4e3)/n);async build(t){const{map:e,scene:n}=this,i=e.bounds;t.wrapS=t.wrapT=oi,t.flipY=!1,t.anisotropy=4,hn.uBake.value=t,hn.uBakeRect.value.set(i.x0,i.z0,1/(i.x1-i.x0),1/(i.z1-i.z0)),n.fog=new kl(659488,.0016),n.background=new Kt(461848),this.hemi=new pu(5929144,1775378,.5);const r=this.sun=new xu(10336511,.42);r.position.set(-.4,1,-.55),n.add(this.hemi,r,r.target);{const c=r.shadow,h=c.camera;c.mapSize.set(2048,2048),h.left=h.bottom=-125,h.right=h.top=125,h.near=20,h.far=620,c.bias=-4e-4,c.normalBias=.09}const a=this.renderer.capabilities.maxTextureSize>=8192&&!Pr?2:1,o=tx(8,a),l=new Oe({map:o.map,vertexColors:!0,emissiveMap:o.emissiveMap,emissive:16777215,emissiveIntensity:1.25,roughness:.75,metalness:.05});l.onBeforeCompile=c=>{qe(c,!1),c.fragmentShader=c.fragmentShader.replace("#include <color_fragment>",`vec3 gTn=vColor.rgb*2.; float gRow=floor(vMapUv.y*16.), gGl=1.-smoothstep(.02,.055,max(diffuseColor.g,diffuseColor.b)); vec3 gN0=normalize(cross(dFdx(vW),dFdy(vW))); if(dot(gN0,cameraPosition-vW)<0.) gN0=-gN0;
      diffuseColor.rgb*=mix(gTn,vec3(1.),gGl); if(gRow>12.5&&gRow<13.5) gGl=0.;`).replace("#include <opaque_fragment>",`if(gGl>.01&&uDay>.5){ vec3 V=normalize(vW-cameraPosition); float tw=step(1.5,gRow)*step(gRow,3.5)+step(13.5,gRow)*step(gRow,14.5); vec2 pc=vec2(floor(vMapUv.x*32.),floor(vMapUv.y*16.)+floor(vW.y/3.4)*7.); float h=fract(sin(dot(pc,vec2(12.98,78.23)))*43758.5); vec3 R=reflect(V,normalize(gN0+(vec3(h,fract(h*7.),fract(h*13.))-.5)*.05)); float y=max(R.y,0.); vec3 sk=mix(vec3(.6,.7,.8),vec3(.15,.31,.62),pow(smoothstep(0.,.75,y),.55)); sk=mix(sk,vec3(.17,.18,.15),smoothstep(.02,-.05,R.y)); sk*=mix(vec3(1.),clamp(gTn,.5,1.3),.8); float fr=mix(.14,.42,tw)+.6*pow(1.-max(dot(-V,gN0),0.),4.); outgoingLight=mix(outgoingLight,sk*(.8+.3*h),min(fr,.9)*gGl); }
#include <opaque_fragment>`),c.fragmentShader=c.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,.12,gGl);").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance*=mix(1.,step(vMapUv.y,.125)*.5+.015,uDay);`)},this.streets(t),this.kerbs(),this.buildings(l),this.landmarks(l),this.lampsAndTrees(),this.sky(),this.street=zx(this,t,this.treeMat),this.mask(),await Promise.resolve()}hemi;sun;day=!1;dayHooks=[];setDay(t){this.day=t,hn.uDay.value=t?1:0;const e=this.scene.fog;e.color.setHex(t?12175574:659488),e.density=t?85e-5:.0016,this.fogU.value.copy(e.color),this.fogD.value=e.density,this.scene.background.setHex(t?12175574:461848),this.hemi.color.setHex(t?12572927:5929144),this.hemi.groundColor.setHex(t?10128760:1775378),this.hemi.intensity=t?1.25:.5,this.sun.color.setHex(t?16773334:10336511),this.sun.intensity=t?3.5:.42,this.sun.castShadow=t,t||(this.sun.position.set(-.4,1,-.55),this.sun.target.position.set(0,0,0)),this.glows.visible=!t,this.roadU.uWet.value=t?0:1,this.ring.material.map=t?this.ringDay||=rx():this.ringNight,this.dayHooks.forEach(n=>n(t))}ring;ringNight;ringDay=null;fogU={value:new Kt(659488)};fogD={value:.0016};sunFollow(t){if(!this.day)return;const e=t.getWorldDirection(this.tv),n=75/(Math.hypot(e.x,e.z)||1),i=250/2048,r=Math.round((t.position.x+e.x*n)/i)*i,a=Math.round((t.position.z+e.z*n)/i)*i;this.sun.target.position.set(r,0,a),this.sun.position.set(r+vr.x*330,vr.y*330,a+vr.z*330)}tv=new B;streets(t){const{map:e,scene:n}=this,i=e.bounds,r=e.nodes,a=new Uint8Array(r.length/2);e.roads.forEach(m=>m[5].forEach((v,M)=>a[v]+=M===0||M===m[5].length-1?1:2));const o=new Oe({roughness:1});o.onBeforeCompile=m=>{qe(m,!1),m.uniforms.uAsph=this.roadU.uAsph,m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uAsph;`).replace("#include <color_fragment>",`vec3 bk=bake(vW); float n=texture2D(uAsph,vW.xz*.13).b, n2=texture2D(uAsph,vW.xz*.011).b;
        vec3 grass=mix(vec3(.028,.052,.02),vec3(.075,.085,.035),n2)*(.55+.9*n); vec2 t=abs(fract(vW.xz*.5)-.5); float j=smoothstep(.485,.5,max(t.x,t.y))*(1.-smoothstep(20.,60.,length(vW-cameraPosition)));
        vec2 t4=abs(fract(vW.xz*2.+vec2(floor(vW.z*2.)*.5,0.))-.5); float j2=smoothstep(.44,.5,max(t4.x,t4.y))*(1.-smoothstep(6.,24.,length(vW-cameraPosition))); vec2 id=floor(vW.xz*2.+vec2(floor(vW.z*2.)*.5,0.)); float hs=fract(sin(dot(id,vec2(12.98,78.23)))*43758.5); vec3 pave=vec3(.17,.155,.14)*(.6+.45*n+.25*n2)*(1.-.3*j)*(1.-.5*j2)*mix(1.,.82+.36*hs,1.-smoothstep(12.,40.,length(vW-cameraPosition))); diffuseColor.rgb=mix(grass,pave,smoothstep(.4,.6,bk.b))*bk.g*(1.+uDay*mix(1.5,.75,smoothstep(.4,.6,bk.b)));`)};const l=new oe(new He(6e3,5e3).rotateX(-Math.PI/2),o);l.position.set((i.x0+i.x1)/2,-.07,(i.z0+i.z1)/2),l.renderOrder=-10,l.receiveShadow=!0,n.add(l),this.noReflect.push(l);const c=[],h=[],u=[];let f=-1;const d=e.roads.map((m,v)=>v).sort((m,v)=>e.roads[m][3]-e.roads[v][3]||e.roads[v][0]-e.roads[m][0]);for(const m of d){e.roads[m][3]&&f<0&&(f=u.length);const[v,M,_,w,S,E]=e.roads[m],y=_/20;let A=E.map(J=>[r[J*2]/10,r[J*2+1]/10]);const I=[];for(let J=0;J<A.length-1;J++){const[k,dt]=[A[J],A[J+1]],gt=Math.hypot(dt[0]-k[0],dt[1]-k[1]),St=Math.max(1,Math.ceil(gt/(w?8:60)));for(let Rt=0;Rt<St;Rt++)I.push([k[0]+(dt[0]-k[0])*Rt/St,k[1]+(dt[1]-k[1])*Rt/St])}I.push(A[A.length-1]),A=I;let D=0;const F=A.map((J,k)=>D+=k?Math.hypot(J[0]-A[k-1][0],J[1]-A[k-1][1]):0),q=c.length/3,nt=a[E[0]]>2?0:60,X=a[E[E.length-1]]>2?0:60;if(A.forEach((J,k)=>{const dt=A[Math.max(0,k-1)],gt=A[Math.min(A.length-1,k+1)];let St=-(gt[1]-dt[1]),Rt=gt[0]-dt[0];const It=Math.hypot(St,Rt)||1;St/=It,Rt/=It;const $t=J[0]-dt[0],At=J[1]-dt[1],zt=Math.hypot($t,At),ht=zt>.01&&k<A.length-1?1/Math.max(.6,Math.abs((-At*St+$t*Rt)/zt)):1;for(const mt of[-1,1])c.push(J[0]+St*mt*y*ht,w?li(J[0])+.05:0,J[1]+Rt*mt*y*ht),h.push(mt*y,F[k],Math.min(nt+F[k],X+D-F[k]),v*16+M+(S?8:0));if(k){const mt=q+k*2;u.push(mt-2,mt-1,mt,mt-1,mt+1,mt)}}),!w)for(const J of[0,A.length-1]){const k=A[J],dt=c.length/3;c.push(k[0],0,k[1]),h.push(0,0,-20,v*16+M);for(let gt=0;gt<=10;gt++){const St=gt/10*Math.PI*2;c.push(k[0]+Math.cos(St)*y*.98,0,k[1]+Math.sin(St)*y*.98),h.push(0,0,-20,v*16+M),gt&&u.push(dt,dt+gt+1,dt+gt)}}}const g=new xe;g.setAttribute("position",new ne(c,3)),g.setAttribute("normal",new Se(new Int8Array(c.length).map((m,v)=>v%3===1?127:0),3,!0)),g.setAttribute("aR",new ne(h,4)),g.setIndex(u),g.computeBoundingSphere(),this.roadU.uAsph.value=Au(),this.roadU.uStone.value=Cu(),this.roadU.uDmg.value=Ru();const x=new Oe({roughness:.8,side:Te,envMapIntensity:.25});if(x.depthWrite=!1,x.onBeforeCompile=m=>{qe(m,!1),Object.assign(m.uniforms,this.roadU),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aR; varying vec4 vR; varying vec4 vRef; uniform mat4 uReflM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aR; vRef=uReflM*vec4(position,1.);`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
        varying vec4 vR; varying vec4 vRef; uniform sampler2D uAsph,uStone,uDmg,uReflect; uniform float uReflOn,uWet; float gW; vec3 gN;
        float aastep(float e,float x){ float w=max(fwidth(x),.001); return smoothstep(e-w,e+w,x); } float ln(float d,float w){ float f=max(fwidth(d),.001); return clamp((w-abs(d))/f+.5,0.,1.)*min(1.,w*2./f); }`).replace("#include <color_fragment>",`
        vec4 t1=texture2D(uStone,vW.xz*.31), t2=texture2D(uAsph,vW.xz*.017), tm=texture2D(uAsph,vW.zx*.11), dg=texture2D(uDmg,vW.xz*.052); float old=smoothstep(.4,.62,texture2D(uAsph,vW.zx*.0061+.37).b); float cls=floor(vR.w/16.), rest=vR.w-cls*16., one=step(8.,rest), lanes=rest-one*8., x=vR.x, s=vR.y;
        float fade=1.-smoothstep(120.,420.,length(vW-cameraPosition)); gN=normalize(vec3((t1.r-.5)*.9*fade+(tm.r-.5)*.25,1.,(t1.g-.5)*.9*fade+(tm.g-.5)*.25));
        vec3 c=vec3(.066,.0655,.066)*(.3+1.55*t1.b)*(.62+.38*t2.b+.38*tm.b); if(cls>7.5) c=mix(c,vec3(.16,.035,.035),.65);
        float hw=0.; hw=(cls<.5?lanes*3.7+1.2:cls>7.5?7.4:cls>6.5?5.:0.)*.5; if(hw<.1) hw=(cls<1.5?lanes*3.7+.8:cls<2.5?lanes*3.6+.8:cls<3.5?lanes*5.5+.8:cls<4.5?lanes*3.6+.8:cls<5.5?lanes*3.3+.8:lanes*3.4+.8)*.5;
        float ok=smoothstep(9.,12.,vR.z), m=0.; vec3 pc=vec3(.62); float lw=(hw*2.-.9)/max(lanes,1.);
        if(cls<5.5){ m=max(m,ln(abs(x)-hw+.32,.075)); if(one>.5&&lanes>1.5){ float q=(x+hw-.45)/lw, k=abs(fract(q+.5)-.5)*lw; float inside=step(.5,q)*step(q,lanes-.5); m=max(m,ln(k,.065)*inside*aastep(6.5,mod(s,11.))); } else if(one<.5) m=max(m,ln(x,.07)*aastep(4.,mod(s,9.))); }
        if(cls>7.5) { m=ln(abs(x)-hw+.25,.1); pc=vec3(.6,.5,.12); }
        float zeb=step(12.5,vR.z)*step(vR.z,16.)*step(abs(x),hw-.5)*aastep(.5,fract(x*.9)); if(cls<4.5&&cls!=2.) m=max(m*step(17.5,vR.z+step(vR.z,12.)*99.),zeb*step(vR.z,16.));
        m*=ok*(.5+.55*t1.b)*(1.-.8*dg.r*old)*(1.-.55*dg.g)*mix(1.,smoothstep(.28,.5,tm.b),.55); c=mix(c,pc,m*.85);
        float edge=smoothstep(hw-1.,hw,abs(x))*step(0.,vR.z);
        // years of use: repairs, cracks filled with tar, oil down the middle of the lane, polished wheel tracks, dust by the kerb
        float inr=step(0.,vR.z)*step(cls,5.5), lc=(fract((x+hw-.45)/lw)-.5)*lw, trk=exp(-pow((abs(lc)-.82)/.3,2.))*inr, oil=exp(-lc*lc*7.)*inr*(.4+.8*tm.b);
        c*=mix(1.,.62,dg.g*(.5+.5*old)); c=mix(c,vec3(.011),dg.r*(.35+.65*old)); c*=1.-.42*dg.b*old; c*=1.-.3*oil; c*=1.-.16*trk;
        float dust=smoothstep(hw-1.1,hw-.05,abs(x))*inr*smoothstep(.3,.7,tm.b+.25*t2.b); c=mix(c,vec3(.1,.083,.06)*(.5+t1.b),dust*.5);
        float mc=floor(s/61.), mx=hw*.5*(mod(mc,2.)*2.-1.); if(inr>.5&&hw>3.){ vec2 q=vec2(x-mx,mod(s,61.)-30.); float r=length(q), a=max(fwidth(r),.002); float lid=1.-smoothstep(.33-a,.33+a,r), rg=(1.-smoothstep(.41-a,.41+a,r))*(1.-lid); c=mix(c,vec3(.05,.047,.043)*(.5+step(.45,fract(q.x*11.))*step(.45,fract(q.y*11.))),lid*ok); c=mix(c,vec3(.02),rg*ok); }
        float pud=t2.b+.12*t2.r-.06+.16*edge+.05*trk+.1*(tm.b-.5)-.05*t1.a; gW=uWet*clamp(smoothstep(.47,.64,pud)*.76+.24-.12*dg.g,0.,1.); c*=mix(1.,.55,gW); diffuseColor.rgb=c*mix(1.,bake(vW).g,step(vW.y,.02))*(1.+.75*uDay);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.9-.25*t1.b,.16,gW);").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(mix(gN,vec3(0.,1.,0.),gW*.8),0.)).xyz);").replace("#include <opaque_fragment>",`vec3 vd=normalize(cameraPosition-vW); float fr=.04+.96*pow(clamp(1.-vd.y,0.,1.),5.); vec2 ruv=vRef.xy/vRef.w; float dst=length(cameraPosition-vW); vec2 jt=gN.xz*mix(.1,.025,gW)/(1.+dst*.02);
        float dn=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))); vec3 rf=vec3(0.); if(uReflOn>.5) for(int i=0;i<6;i++){ float k=(float(i)+dn)*.8-1.2; rf+=min(texture2D(uReflect,ruv+jt+vec2(0.,k*mix(.028,.007,gW))).rgb,vec3(6.)); } rf*=.1667;
        outgoingLight+=rf*uReflOn*mix(.35,1.,gW)*clamp(fr*2.6+.05,0.,.85)*step(vW.y,.02); float ll=mix(bake(vW).r,.55,deckLit(vW))*uBakeOn; outgoingLight+=LAMP*ll*gW*.05;
        { float ey=0.; if(cls<5.5&&vR.z>18.){ if(one>.5&&lanes>1.5){ float q=(x+hw-.45)/lw; ey=ln(abs(fract(q+.5)-.5)*lw,.055)*step(.5,q)*step(q,lanes-.5)*ln(mod(s,11.)-3.2,.055); } else if(one<.5) ey=ln(x,.055)*ln(mod(s,9.)-2.,.055); } outgoingLight+=vec3(1.,.9,.66)*ey*mix(1.7,.12,uDay)*(1.-smoothstep(45.,110.,dst)); } // cat's eyes
        outgoingLight=clamp(outgoingLight,0.,40.);
        #include <opaque_fragment>`)},f>0){const m=new xe;m.attributes=g.attributes,m.setIndex(g.index),m.setDrawRange(f,u.length-f),g.setDrawRange(0,f);const v=x.clone();v.onBeforeCompile=x.onBeforeCompile,v.depthWrite=!1,v.polygonOffset=!0,v.polygonOffsetFactor=-2,v.polygonOffsetUnits=-8;const M=new oe(m,v);M.frustumCulled=!1,M.renderOrder=1,M.receiveShadow=!0,n.add(M),this.noReflect.push(M)}const p=new oe(g,x);p.renderOrder=-5,p.frustumCulled=!1,p.receiveShadow=!0,n.add(p),this.noReflect.push(p)}kerbCells=new Map;kerb;kerbAt=-1;kerbCount=0;kerbs(){const{map:t}=this,e=t.nodes,n=64,i=new Map,r=new Map,a=x=>[e[x*2]/10,e[x*2+1]/10];t.roads.forEach((x,p)=>{if(!x[3])for(let m=1;m<x[5].length;m++){const[v,M]=a(x[5][m-1]),[_,w]=a(x[5][m]),S=Math.ceil(Math.hypot(_-v,w-M)/20)+1,E=new Set;for(let y=0;y<=S;y++)for(const A of[-14,0,14])for(const I of[-14,0,14]){const D=this.key(v+(_-v)*y/S+A,M+(w-M)*y/S+I,n);if(E.has(D))continue;E.add(D);let F=i.get(D);F||i.set(D,F=[]),F.push(v,M,_,w,x[2]/20,p)}}});const o=(x,p,m,v)=>{const M=i.get(this.key(x,p,n));if(!M)return!0;for(let _=0;_<M.length;_+=6){const w=M[_+2]-M[_],S=M[_+3]-M[_+1],E=de(((x-M[_])*w+(p-M[_+1])*S)/(w*w+S*S||1));if(Math.hypot(x-M[_]-w*E,p-M[_+1]-S*E)<M[_+4]+(M[_+5]===m?v:.35))return!1}return!0},l=new he;t.roads.forEach((x,p)=>{if(x[3]||x[0]>5)return;const m=x[2]/20+.16;for(let v=1;v<x[5].length;v++){const[M,_]=a(x[5][v-1]),[w,S]=a(x[5][v]),E=Math.hypot(w-M,S-_),y=Math.max(1,Math.round(E/2)),A=(w-M)/(E||1),I=(S-_)/(E||1),D=Math.atan2(A,I);if(!(E<.5))for(let F=0;F<y;F++)for(const q of[-1,1]){const nt=(F+.5)*E/y,X=M+A*nt+I*q*m,J=_+I*nt-A*q*m;if(!o(X,J,p,.02)||!o(X+A*1.1,J+I*1.1,p,0)||!o(X-A*1.1,J-I*1.1,p,0))continue;const k=this.key(X,J,n);let dt=r.get(k);dt||r.set(k,dt=[]),l.makeRotationY(q>0?D:D+Math.PI).scale(new B(1,1,E/y/2)).setPosition(X,0,J),dt.push(...l.elements),this.kerbCount++}}});for(const[x,p]of r)this.kerbCells.set(x,new Float32Array(p));const c=[[-.1,-.08],[-.085,.1],[-.045,.14],[.14,.14],[.14,-.08]],h=[],u=[],f=[];for(let x=0;x<2;x++){const p=x?[.5,.33,.025]:[.02,.02,.022],m=x?0:-1,v=x?1:0;for(let M=0;M<4;M++){const _=h.length/3;for(const[w,S]of[[c[M],m],[c[M+1],m],[c[M],v],[c[M+1],v]])h.push(w[0],w[1],S),u.push(...p);f.push(_,_+2,_+1,_+1,_+2,_+3)}}const d=new xe;d.setAttribute("position",new ne(h,3)),d.setAttribute("color",new ne(u,3)),d.setIndex(f),d.computeVertexNormals();const g=new Oe({vertexColors:!0,roughness:.7,side:Te});g.onBeforeCompile=x=>{qe(x,!1),x.uniforms.uAsph=this.roadU.uAsph,x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uAsph;`).replace("#include <color_fragment>",`#include <color_fragment>
float wr=texture2D(uAsph,vW.xz*.19+vW.y).b, w2=texture2D(uAsph,vW.zx*.023).b; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.12,.105),clamp(smoothstep(.5,.72,wr)+.25+.5*(w2-.5)+smoothstep(.05,-.03,vW.y)*.5,0.,1.));`)},this.kerb=new Ye(d,g,6e3),this.kerb.frustumCulled=!1,this.kerb.count=0,this.kerb.receiveShadow=!0,this.scene.add(this.kerb),this.noReflect.push(this.kerb)}extraKerbs(t){const e=new he,n=new Map;for(let i=0;i<t.length;i+=3){const r=this.key(t[i],t[i+1],64);n.has(r)||n.set(r,[]),n.get(r).push(...e.makeRotationY(t[i+2]).setPosition(t[i],0,t[i+1]).elements),this.kerbCount++}for(const[i,r]of n){const a=this.kerbCells.get(i);this.kerbCells.set(i,new Float32Array(a?[...a,...r]:r))}this.kerbAt=-1}onRoadExact(t,e,n=0){const i=this.map.nodes;for(const r of this.map.roads)for(let a=1;a<r[5].length;a++){const o=i[r[5][a-1]*2]/10,l=i[r[5][a-1]*2+1]/10,c=i[r[5][a]*2]/10,h=i[r[5][a]*2+1]/10,u=r[2]/20+n;if(t<Math.min(o,c)-u||t>Math.max(o,c)+u||e<Math.min(l,h)-u||e>Math.max(l,h)+u)continue;const f=c-o,d=h-l,g=de(((t-o)*f+(e-l)*d)/(f*f+d*d||1));if(Math.hypot(t-o-f*g,e-l-d*g)<u)return!0}return!1}kerbUpdate(t){const e=this.key(t.x,t.z,64);if(e===this.kerbAt)return;this.kerbAt=e;const n=this.kerb.instanceMatrix.array;let i=0;const r=[];for(let a=-3;a<=3;a++)for(let o=-3;o<=3;o++){const l=this.kerbCells.get(this.key(t.x+a*64,t.z+o*64,64));l&&r.push([a*a+o*o,l])}r.sort((a,o)=>a[0]-o[0]);for(const[,a]of r){if(i+a.length>n.length)break;n.set(a,i),i+=a.length}this.kerb.count=i/16,this.kerb.instanceMatrix.needsUpdate=!0}buildings(t){const{map:e,scene:n}=this,i=new Map,r=$e(21),a=this.occupancy(),o=[[1.06,1.04,.98],[1.2,1.19,1.16],[1.08,.95,.74],[.86,.5,.36],[.86,.88,.9],[1.1,.94,.82],[.95,1.02,.9],[1.02,.88,.66],[1.24,1.22,1.14],[1.14,1.1,.96],[.72,.62,.52]],l=[[.85,1,1.12],[.75,1.05,.95],[1.15,1,.8],[1,1.02,1.05],[.7,.85,1.15]],c={0:[[Xt.shop],[Xt.sign],[Xt.glassA,Xt.glassB,Xt.glassB]],1:[[Xt.shop,Xt.gate],[Xt.concA,Xt.sign],[Xt.concA,Xt.concB,Xt.concB]],2:[[Xt.gate,Xt.houseB],[Xt.houseA,Xt.houseB],[Xt.houseA,Xt.houseB]]};for(const x of e.bld){const[p,m]=x,v=[];for(let At=2;At<x.length;At+=2)v.push([x[At],x[At+1]]);const M=v.reduce((At,zt)=>At+zt[0],0)/v.length/10,_=v.reduce((At,zt)=>At+zt[1],0)/v.length/10,w=this.key(M,_,Fs);if(M>-112&&M<128&&_>-42&&_<100)continue;let S=i.get(w);S||i.set(w,S={q:new yh,h:0});const E=34,y=c[m],A=p*E+9,I=S.q;S.h=Math.max(S.h,A/10+3);const D=At=>At[Math.floor(r()*At.length)],F=m===2,q=F?o[Math.floor(r()*o.length)]:p>4?l[Math.floor(r()*l.length)]:[.85+r()*.3,.84+r()*.26,.78+r()*.26],nt=v.length,X=v.map((At,zt)=>{const ht=v[(zt+1)%nt],mt=Math.hypot(ht[0]-At[0],ht[1]-At[1])||1;return{a:At,b:ht,L:mt,dx:(ht[0]-At[0])/mt,dz:(ht[1]-At[1])/mt}});I.tint(q);let J=-1;for(let At=0;At<p;At++){const zt=p>4&&At>2&&J>=0&&r()<.8?J:D(y[Math.min(At,2)]),ht=Math.floor(r()*16)*128;J=At>1?zt:-1;for(let mt=0;mt<nt;mt++)I.wall(v[mt],v[(mt+1)%nt],At*E,(At+1)*E,zt,ht+mt*256,zt===Xt.gate?256:128)}for(let At=0;At<nt;At++)I.wall(v[At],v[(At+1)%nt],p*E,A,Xt.parapet,0,64);const k=.8+r()*.5;I.tint([k,k*.98,k*.94]),I.cap(v,A,Xt.roof);const dt=(At,zt,ht)=>{for(const{a:mt,b:Pt,L:Ot,dx:Zt,dz:ut}of X){if(Ot<12)continue;const re=[mt[0]+(ut-Zt)*zt,mt[1]-(Zt+ut)*zt],Yt=[Pt[0]+(ut+Zt)*zt,Pt[1]-(Zt-ut)*zt];I.wall(re,Yt,At,At+ht,Xt.concrete,0,128),I.flip([...re,At+ht],[...mt,At+ht],[...Pt,At+ht],[...Yt,At+ht],Xt.concrete,0,128),I.flip([...Yt,At],[...Pt,At],[...mt,At],[...re,At],Xt.concrete,0,128)}},gt=[1.25,1.22,1.15];I.tint(gt),p<5&&(dt(p*E-1,4+r()*3,2),p>1&&r()<.6&&dt(E-1,3+r()*4,1.6));const St=X.reduce((At,zt)=>zt.L>At.L?zt:At),Rt=(At,zt,ht,mt,Pt,Ot,Zt,ut=Xt.roof)=>{const re=[[-ht,-mt],[ht,-mt],[ht,mt],[-ht,mt]].map(([Yt,wt])=>[At+St.dx*Yt-St.dz*wt,zt+St.dz*Yt+St.dx*wt]);return re.forEach((Yt,wt)=>I.wall(Yt,re[(wt+1)%4],Pt,Ot,Zt,0,64)),I.cap(re,Ot,ut),re},It=(At,zt)=>{let ht=!1;for(let mt=0,Pt=nt-1;mt<nt;Pt=mt++)v[mt][1]>zt!=v[Pt][1]>zt&&At<(v[Pt][0]-v[mt][0])*(zt-v[mt][1])/(v[Pt][1]-v[mt][1])+v[mt][0]&&(ht=!ht);return ht},$t=At=>{for(let zt=0;zt<8;zt++){const ht=M*10+(r()-.5)*St.L*.8,mt=_*10+(r()-.5)*St.L*.8;if([[0,0],[At,At],[-At,At],[At,-At],[-At,-At]].every(([Pt,Ot])=>It(ht+Pt,mt+Ot)))return[ht,mt]}return null};if(p>4){Rt(M*10,_*10,22,22,A,A+28,Xt.concrete);for(let At=0;At<4;At++){const zt=$t(14);zt&&Rt(zt[0],zt[1],8+r()*6,7,A,A+11,Xt.metal)}}else{const At=r()<.8?$t(26):null;if(At){I.tint(q);const zt=17+r()*7;Rt(At[0],At[1],zt,15,A,A+25,Xt.parapet),I.tint(gt),Rt(At[0],At[1],zt+2,17,A+25,A+27,Xt.concrete)}for(let zt=0;zt<(F?1+(r()<.4?1:0):3);zt++){const ht=At&&r()<.65&&zt===0,mt=ht?At:$t(12);if(!mt)continue;const Pt=ht?A+26:A,Ot=5.5+r()*2.5;I.tint([[.16,.32,.72],[1.45,1.45,1.45],[.22,.22,.24],[.2,.5,.3]][Math.floor(r()*4)]);const Zt=Array.from({length:8},(ut,re)=>[mt[0]+Math.cos(re/8*6.2832)*Ot,mt[1]+Math.sin(re/8*6.2832)*Ot]);Zt.forEach((ut,re)=>I.wall(ut,Zt[(re+1)%8],Pt+3,Pt+15,Xt.metal,0,64)),I.cap(Zt,Pt+15,Xt.metal)}if(r()<.38){const zt=$t(24);if(zt){I.tint([.5,.62,.95]);for(let ht=-1;ht<2;ht++){const mt=zt[1]+ht*15;I.both([zt[0]-21,mt+6,A+3],[zt[0]+21,mt+6,A+3],[zt[0]+21,mt-5,A+10],[zt[0]-21,mt-5,A+10],Xt.tower,0,32)}}}if(F&&p>1)for(const{a:zt,L:ht,dx:mt,dz:Pt}of X){if(ht<70||r()<.45)continue;const Ot=17+r()*14,Zt=12,ut=Ot+8+r()*(ht-2*Ot-16),re=zt[0]+mt*ut,Yt=zt[1]+Pt*ut,wt=E*(p>2&&r()<.5?2:1),Lt=[[-Ot,Zt],[Ot,Zt],[Ot,0],[-Ot,0]].map(([Ut,Ht])=>[re+mt*Ut+Pt*Ht,Yt+Pt*Ut-mt*Ht]);I.tint(r()<.5?gt:q);for(let Ut=0;Ut<4;Ut++)if(Ut!==2){const Ht=Lt[Ut],Wt=Lt[(Ut+1)%4];I.wall(Ht,Wt,wt-2,wt+9,Xt.parapet,0,64),I.wall(Wt,Ht,wt,wt+9,Xt.parapet,0,64)}I.cap(Lt,wt,Xt.concrete),I.flip([...Lt[1],wt-2],[...Lt[2],wt-2],[...Lt[3],wt-2],[...Lt[0],wt-2],Xt.concrete,0,64)}F&&this.yard(I,v,St,a,r,q)}this.solid(v.map(At=>[At[0]/10,At[1]/10]),A/10,M,_)}const h=[...i.values()].map(x=>({g:x.q.geometry(),h:x.h})),u=h.reduce((x,p)=>x+p.g.attributes.position.count,0),f=h.reduce((x,p)=>x+p.g.index.count,0),d=this.bldMesh=new td(h.length,u,f,t);d.sortObjects=!1;const g=new he().makeScale(.1,.1,.1);h.forEach(({g:x})=>{const p=d.addInstance(d.addGeometry(x));d.setMatrixAt(p,g),x.computeBoundingBox();const m=x.boundingBox.clone();m.min.multiplyScalar(.1),m.max.multiplyScalar(.1),this.chunks.push({i:p,box:m,near:0,vis:!0}),x.dispose()}),d.castShadow=d.receiveShadow=!0,n.add(d),this.stats.chunks=h.length}street;treeMat;occ;occW=0;occH=0;occAt=(t,e)=>{const n=this.map.bounds,i=Math.floor(t-n.x0),r=Math.floor(e-n.z0);return i<0||r<0||i>=this.occW||r>=this.occH?1:this.occ[r*this.occW+i]};take(t,e,n=4){const i=this.map.bounds,r=Math.floor(t-i.x0),a=Math.floor(e-i.z0);r>=0&&a>=0&&r<this.occW&&a<this.occH&&!this.occ[a*this.occW+r]&&(this.occ[a*this.occW+r]=n)}occupancy(){const{map:t}=this,e=t.bounds,n=this.occW=Math.ceil(e.x1-e.x0),i=this.occH=Math.ceil(e.z1-e.z0),r=document.createElement("canvas");r.width=n,r.height=i;const a=r.getContext("2d",{willReadFrequently:!0}),o=t.nodes;a.translate(-e.x0,-e.z0),a.lineCap=a.lineJoin="round",a.strokeStyle="#f00",a.fillStyle="#0f0";for(const c of t.bld){a.beginPath();for(let h=2;h<c.length;h+=2)a.lineTo(c[h]/10,c[h+1]/10);a.fill()}for(const c of t.roads)a.beginPath(),c[5].forEach(h=>a.lineTo(o[h*2]/10,o[h*2+1]/10)),a.lineWidth=c[2]/10+(c[0]<5?7:3),a.strokeStyle="#00f",a.globalCompositeOperation="lighter",a.stroke(),a.strokeStyle="#f00",a.lineWidth=c[2]/10+.4,a.stroke();const l=a.getImageData(0,0,n,i).data;this.occ=new Uint8Array(n*i);for(let c=0;c<n*i;c++)this.occ[c]=l[c*4]>60?1:l[c*4+1]>60?2:l[c*4+2]>60?5:0;for(let c=0;c<this.treeP.length;c+=4)this.take(this.treeP[c]/10,this.treeP[c+1]/10,3);return this.occAt}yards=0;yard(t,e,n,i,r,a){let o=1e9,l=-1e9,c=1e9,h=-1e9;for(const[p,m]of e){const v=p*n.dx+m*n.dz,M=-p*n.dz+m*n.dx;o=Math.min(o,v),l=Math.max(l,v),c=Math.min(c,M),h=Math.max(h,M)}const u=[32,22][Math.floor(r()*2)];o-=u,l+=u,c-=u,h+=u;const f=[[o,c],[l,c],[l,h],[o,h]].map(([p,m])=>[p*n.dx-m*n.dz,p*n.dz+m*n.dx]);let d=!1;const g=17+r()*7,x=[];for(let p=0;p<4;p++){const m=f[p],v=f[(p+1)%4],M=Math.hypot(v[0]-m[0],v[1]-m[1]),_=Math.max(2,Math.round(M/10)),w=(v[0]-m[0])/M,S=(v[1]-m[1])/M;let E=-1,y=0,A=0;for(let J=0;J<=_+1;J++){const k=Math.min(1,J/_),dt=J<=_&&i((m[0]+(v[0]-m[0])*k)/10,(m[1]+(v[1]-m[1])*k)/10)===0;dt&&E<0&&(E=J),!dt&&E>=0&&(J-1-E>A&&(A=J-1-E,y=E),E=-1)}if(A<4)continue;const I=[m[0]+(v[0]-m[0])*y/_,m[1]+(v[1]-m[1])*y/_],D=A/_*M,F=(J,k=0)=>[I[0]+w*J-S*k,I[1]+S*J+w*k],q=F(D/2),nt=[3,6,9].some(J=>i((q[0]+S*J*10)/10,(q[1]-w*J*10)/10)%4===1);d=!0,x.push(I,F(D)),t.tint(a);const X=(J,k,dt,gt)=>{if(k-J<4)return;const St=F(J),Rt=F(k),It=F(J,2.2),$t=F(k,2.2);t.wall(St,Rt,0,gt,dt,Math.floor(r()*4)*256,dt===Xt.gate?256:64),t.wall($t,It,0,gt,Xt.parapet,0,64),t.flip([...St,gt],[...It,gt],[...$t,gt],[...Rt,gt],Xt.concrete,0,64)};nt&&D>95?(X(0,D/2-40,Xt.parapet,g),X(D/2-40,D/2+40,Xt.gate,g+6),X(D/2+40,D,Xt.parapet,g)):X(0,D,Xt.parapet,g)}for(let p=0;p<x.length;p+=2)this.wall(x[p].map(m=>m/10),x[p+1].map(m=>m/10));if(d){this.yards++;for(let p=o-5;p<=l+5;p+=6)for(let m=c-5;m<=h+5;m+=6)this.take((p*n.dx-m*n.dz)/10,(p*n.dz+m*n.dx)/10)}}solid(t,e,n,i){const r=new Float32Array(t.flat());this.occluders.push({x:n,z:i,r:Math.max(...t.map(a=>Math.hypot(a[0]-n,a[1]-i))),h:e,p:r});for(let a=0;a<t.length;a++)this.wall(t[a],t[(a+1)%t.length])}wallTmp=new Map;wall(t,e){const n=Math.ceil(Math.hypot(e[0]-t[0],e[1]-t[1])/16)+1,i=new Set;for(let r=0;r<=n;r++){const a=this.key(t[0]+(e[0]-t[0])*r/n,t[1]+(e[1]-t[1])*r/n);i.has(a)||(i.add(a),this.wallTmp.has(a)||this.wallTmp.set(a,[]),this.wallTmp.get(a).push(t[0],t[1],e[0],e[1]))}}landmarks(t){const{scene:e}=this,n=new yh;Cx(this);const i=85,r=640,a=7450;for(let c=r;c<a;c+=i){const h=Math.min(a,c+i),u=li(c/10)*10,f=li(h/10)*10,d=Ve.z0*10,g=Ve.z1*10,x=Math.max(u,f)<48;n.flip([c,d,u],[c,g,u],[h,g,f],[h,d,f],Xt.concrete,0,64);for(const[p,m]of[[d,1],[g,-1]]){const v=[c,p+m*3,u-9],M=[h,p+m*3,f-9];m>0?(n.both([h,p,x?0:f-12],[c,p,x?0:u-12],[c,p,u+9],[h,p,f+9],x?Xt.concrete:Xt.hazard,c,128),n.both([v[0],v[1],u],[M[0],M[1],f],[h,p+3,f+9],[c,p+3,u+9],Xt.concrete,0,128)):(n.both([c,p,x?0:u-12],[h,p,x?0:f-12],[h,p,f+9],[c,p,u+9],x?Xt.concrete:Xt.hazard,c,128),n.both([M[0],M[1],f],[v[0],v[1],u],[c,p-3,u+9],[h,p-3,f+9],Xt.concrete,0,128))}x||n.flip([h,d,f-12],[h,g,f-12],[c,g,u-12],[c,d,u-12],Xt.concrete,0,128)}for(const c of[262,292,322,452,482,512,540])for(const h of[109,122.5,136]){const f=li(c)*10-12,d=[[-9,-9],[9,-9],[9,9],[-9,9]].map(([g,x])=>[c*10+g,h*10+x]);d.forEach((g,x)=>n.wall(g,d[(x+1)%4],0,f,Xt.hazard,0,64)),this.post(c,h,1.2)}const o=n.geometry(),l=new oe(o,t);l.scale.setScalar(.1),l.frustumCulled=!1,l.castShadow=l.receiveShadow=!0,e.add(l)}post(t,e,n){const i=this.key(t,e);this.posts.has(i)||this.posts.set(i,[]),this.posts.get(i).push(t,e,n)}lampsAndTrees(){const{map:t,scene:e}=this,n=new Oe({color:7041658,roughness:.6,metalness:.3});n.onBeforeCompile=d=>qe(d,!1);const i=fi([new Ge(.09,.16,8,7).translate(0,4,0),new Ge(.05,.05,2.3,6).rotateX(Math.PI/2).translate(0,8,1.1),new xn(.34,.12,.8).translate(0,7.98,2.2)]),r=t.lamps.length/5;this.lampXYZ=new Float32Array(r*5),this.poles=new Ye(i,n,700),this.poles.frustumCulled=!1,this.poles.castShadow=!0,e.add(this.poles);const a=new Ae({transparent:!0,depthWrite:!1,blending:wi,vertexShader:"varying vec2 vU; varying float vD; void main(){ vU=position.xy*2.; vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.); float d=length(c.xyz); vD=d; c.xy+=position.xy*(1.+d*.0065); gl_Position=projectionMatrix*c; }",fragmentShader:"varying vec2 vU; varying float vD; void main(){ float r=length(vU); float a=smoothstep(1.,0.,r); gl_FragColor=vec4(vec3(1.,.72,.4)*(a*a*a*2.4+smoothstep(.28,.1,r)*5.)*exp(-vD*.0016),1.); }"});this.glows=new Ye(new He(1,1),a,r),this.glows.frustumCulled=!1;const o=new he;for(let d=0;d<r;d++){const g=t.lamps[d*5]/10,x=t.lamps[d*5+1]/10,p=t.lamps[d*5+2]/1e3,m=t.lamps[d*5+3]/10,v=Math.atan2(Math.sin(-p)*-1,Math.cos(p));this.lampXYZ.set([g,m,x,v,t.lamps[d*5+4]],d*5),o.makeTranslation(g+Math.sin(v)*2.2,m+7.85,x+Math.cos(v)*2.2),this.glows.setMatrixAt(d,o),m<.5&&this.post(g,x,.25);const M=this.key(g,x,Fs);this.lampCells.has(M)||this.lampCells.set(M,[]),this.lampCells.get(M).push(d)}e.add(this.glows);const l=new us(4.6,7.8,44,1,!0).translate(0,-3.9,0),c=new Ae({transparent:!0,depthWrite:!1,side:Te,blending:wi,vertexShader:"varying vec3 vN,vV; varying float vY; void main(){ vec4 w=instanceMatrix*vec4(position,1.); vec4 mv=viewMatrix*w; vN=normalize(mat3(viewMatrix)*mat3(instanceMatrix)*normal); vV=normalize(-mv.xyz); vY=-position.y/7.8; gl_Position=projectionMatrix*mv; }",fragmentShader:"varying vec3 vN,vV; varying float vY; void main(){ float e=pow(clamp(abs(dot(normalize(vN+1e-5),normalize(vV))),0.,1.),2.2); gl_FragColor=vec4(vec3(1.,.66,.34)*e*pow(clamp(1.-vY,0.,1.),1.7)*.17,1.); }"});this.cones=new Ye(l,c,90),this.cones.frustumCulled=!1,e.add(this.cones),this.noReflect.push(this.cones);const h=this.treeP.length/4,u=Dx(this.renderer,e,h,this.fogU,this.fogD);this.treesNearK=u.near,this.treeMat=u.mat,this.treesFar=u.far;for(let d=0;d<h;d++){const g=this.treeP[d*4]/10,x=this.treeP[d*4+1]/10,p=this.treeP[d*4+3]/100;u.kind.array[d]=Ux(g,x,d),this.treesFar.setMatrixAt(d,this.treeM(d,o)),this.post(g,x,.22*p);const m=this.key(g,x,Fs);this.treeCells.has(m)||this.treeCells.set(m,[]),this.treeCells.get(m).push(d),d%23===0&&this.binsP.push(g+1.6,x+1.2)}const f=fi([new Ge(.3,.25,.85,10).translate(0,.45,0),new Ge(.33,.33,.1,10).translate(0,.92,0)]);this.bins=new Ye(Bx(f),new Oe({color:1927994,roughness:.6}),this.binsP.length/2);for(let d=0;d<this.binsP.length/2;d++)this.bins.setMatrixAt(d,o.makeTranslation(this.binsP[d*2],0,this.binsP[d*2+1]));this.bins.frustumCulled=!1,e.add(this.bins),this.noReflect.push(this.bins)}treeM(t,e){const n=this.treeP[t*4+3]/100;return e.makeRotationY(this.treeP[t*4+2]*1.7+t).scale(new B(n,n,n)).setPosition(this.treeP[t*4]/10,0,this.treeP[t*4+1]/10)}skyRing;mosque;sky(){const t=new oe(new ds(3800,32,16),Nu());t.renderOrder=-30,t.frustumCulled=!1,this.scene.add(t),this.skyRing=t;const e=new oe(new Ge(3e3,3e3,520,64,1,!0),new Le({map:ix(),side:mn,transparent:!0,fog:!1,depthWrite:!1}));e.scale.y=1.55,e.position.y=375,e.renderOrder=-29,t.add(e),this.ring=e,this.ringNight=e.material.map,this.mosque=new oe(new He(280,140),new Le({map:sx(),transparent:!0,fog:!1,color:new Kt(1.1,1.1,1.15),depthWrite:!1})),this.mosque.position.set(385,62,-2300),this.mosque.renderOrder=-28,this.scene.add(this.mosque)}mask(){const{map:t}=this,e=t.bounds,n=1.5,i=this.maskW=Math.ceil((e.x1-e.x0)/n),r=this.maskH=Math.ceil((e.z1-e.z0)/n),a=document.createElement("canvas");a.width=i,a.height=r;const o=a.getContext("2d",{willReadFrequently:!0});o.lineCap=o.lineJoin="round",o.strokeStyle="#fff";for(const c of t.roads)o.lineWidth=c[2]/10/n+.6,o.beginPath(),c[5].forEach((h,u)=>{const f=(t.nodes[h*2]/10-e.x0)/n,d=(t.nodes[h*2+1]/10-e.z0)/n;u?o.lineTo(f,d):o.moveTo(f,d)}),o.stroke();const l=o.getImageData(0,0,i,r).data;this.roadMask=new Uint8Array(i*r);for(let c=0;c<i*r;c++)this.roadMask[c]=l[c*4+3]>90?1:0;this.mapCanvas=a;for(const[c,h]of this.wallTmp)this.walls.set(c,new Float32Array(h));this.wallTmp.clear()}onRoad(t,e){const n=this.map.bounds,i=Math.floor((t-n.x0)/1.5),r=Math.floor((e-n.z0)/1.5);return i>=0&&r>=0&&i<this.maskW&&r<this.maskH&&this.roadMask[r*this.maskW+i]===1}tick=0;fr=new Yi;pm=new he;update(t,e,n){hn.uTime.value=e,this.skyRing.position.set(t.position.x,0,t.position.z);const i=t.position;if(this.moveBuses(n),this.sunFollow(t),this.kerbUpdate(i),this.street.update(t),this.tick++%4)return;t.updateMatrixWorld(),this.fr.setFromProjectionMatrix(this.pm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));const r=this.hz.fill(-9),a=1024,o=w=>Math.hypot(Math.max(w.min.x-i.x,0,i.x-w.max.x),Math.max(w.min.z-i.z,0,i.z-w.max.z));for(const w of this.chunks)w.near=o(w.box);this.chunks.sort((w,S)=>w.near-S.near);const l=this.opt.occlusion?this.occluders.filter(w=>w.h>i.y+.5&&Math.abs(w.x-i.x)<420&&Math.abs(w.z-i.z)<420).map(w=>({o:w,f:Math.hypot(w.x-i.x,w.z-i.z)+w.r})).sort((w,S)=>w.f-S.f):[];let c=0,h=0,u=0;const f=(w,S)=>{const E=Math.atan2(w[1]-i.z,w[0]-i.x);let y=0,A=0;for(let I=1;I<S;I++){let D=Math.atan2(w[I*2+1]-i.z,w[I*2]-i.x)-E;D>Math.PI&&(D-=6.28318),D<-Math.PI&&(D+=6.28318),D<y&&(y=D),D>A&&(A=D)}return[(E+y)/6.28318*a,(E+A)/6.28318*a]};for(const w of this.chunks){for(;c<l.length&&l[c].f<w.near;c++){const{o:E,f:y}=l[c];if(y-E.r*2<1)continue;const[A,I]=f(E.p,E.p.length/2),D=(E.h-i.y)/y;for(let F=Math.ceil(A)+1;F<=Math.floor(I)-1;F++){const q=F&a-1;D>r[q]&&(r[q]=D)}}let S=!0;if(this.opt.occlusion&&w.near>1){const E=w.box,[y,A]=f([E.min.x,E.min.z,E.max.x,E.min.z,E.max.x,E.max.z,E.min.x,E.max.z],4),I=(E.max.y-i.y)/w.near;S=!1;for(let D=Math.floor(y);D<=Math.ceil(A);D++)if(r[D&a-1]<I){S=!0;break}}w.near>1500&&(S=!1),S!==w.vis&&(w.vis=S,this.bldMesh.setVisibleAt(w.i,S)),S?this.fr.intersectsBox(w.box)||u++:h++}this.stats.occluded=h,this.stats.frustum=u;const d=new he,g=this.opt.lod?85:0;let x=0,p=0,m=0;const v=this.treesNearK.map(()=>0),M=this.treesFar.geometry.attributes.aKind.array;this.treesFar.material.uniforms.uLod.value=g;const _=new B;for(let w=-3;w<=3;w++)for(let S=-3;S<=3;S++){const E=this.key(i.x+w*Fs,i.z+S*Fs,Fs);if(g&&Math.abs(w)<2&&Math.abs(S)<2)for(const y of this.treeCells.get(E)||[]){_.set(this.treeP[y*4]/10,3,this.treeP[y*4+1]/10);const A=M[y];v[A]<260&&_.distanceTo(i)<g&&(this.treesNearK[A].setMatrixAt(v[A]++,this.treeM(y,d)),x++)}for(const y of this.lampCells.get(E)||[]){const A=this.lampXYZ,I=A[y*5],D=A[y*5+1],F=A[y*5+2],q=A[y*5+3],nt=Math.hypot(I-i.x,F-i.z);nt<380&&p<700&&this.poles.setMatrixAt(p++,d.makeRotationY(q).setPosition(I,D,F)),nt<150&&m<90&&this.cones.setMatrixAt(m++,d.makeTranslation(I+Math.sin(q)*2.2,D+7.9,F+Math.cos(q)*2.2))}}this.treesNear.count=x,this.treesNearK.forEach((w,S)=>{w.count=v[S],w.instanceMatrix.needsUpdate=!0});for(const[w,S]of[[this.poles,p],[this.cones,m]])w.count=S,w.instanceMatrix.needsUpdate=!0}}function Bx(s){const t=s.attributes.normal,e=new Int8Array(t.count*3);for(let n=0;n<t.count;n++)e.set([t.getX(n)*127,t.getY(n)*127,t.getZ(n)*127],n*3);return s.setAttribute("normal",new Se(e,3,!0)),s}class yh{p=[];n=[];u=[];i=[];c=[];t=[127,127,127];tint(t){this.t=t.map(e=>Math.round(Math.min(2,e)*127))}quad(t,e,n,i,r,a,o,l=!1){const c=this.p.length/3,h=Math.hypot(e[0]-t[0],e[1]-t[1])/10,u=Math.max(1,Math.round(h*Jg/o))*o,f=[e[0]-t[0],e[2]-t[2],e[1]-t[1]],d=[i[0]-t[0],i[2]-t[2],i[1]-t[1]];let g=d[1]*f[2]-d[2]*f[1],x=d[2]*f[0]-d[0]*f[2],p=d[0]*f[1]-d[1]*f[0];const m=Math.hypot(g,x,p)||1;g/=m,x/=m,p/=m;for(const[v,M,_]of[[t,0,1],[e,1,1],[n,1,0],[i,0,0]])this.p.push(v[0],v[2],v[1]),this.n.push(g*127,x*127,p*127),this.u.push(a+(l?1-M:M)*u,r*pe+(_?pe-3:3)),this.c.push(...this.t);this.i.push(c,c+2,c+1,c,c+3,c+2)}both(...t){this.quad(...t),this.flip(...t)}flip(t,e,n,i,r,a,o){this.quad(e,t,i,n,r,a,o)}wall(t,e,n,i,r,a,o){this.quad([t[0],t[1],n],[e[0],e[1],n],[e[0],e[1],i],[t[0],t[1],i],r,a,o,!0)}cap(t,e,n){this.capV(t.map(i=>[i[0],i[1],e]),n)}capV(t,e){const n=this.p.length/3;t.forEach(i=>{this.p.push(i[0],i[2],i[1]),this.n.push(0,127,0),this.u.push(Math.abs(Math.round(i[0]*3.2))%6e4,e*pe+8+Math.abs(Math.round(i[1]*3.2))%112),this.c.push(...this.t)});for(const i of rs.triangulateShape(t.map(r=>new Bt(r[0],r[1])),[])){const[r,a,o]=i;(t[a][0]-t[r][0])*(t[o][1]-t[r][1])-(t[a][1]-t[r][1])*(t[o][0]-t[r][0])>0?this.i.push(n+r,n+o,n+a):this.i.push(n+r,n+a,n+o)}}geometry(){const t=new xe;return t.setAttribute("position",new Se(new Int16Array(this.p.map(Math.round)),3)),t.setAttribute("normal",new Se(new Int8Array(this.n),3,!0)),t.setAttribute("uv",new Se(new Uint16Array(this.u),2)),t.setAttribute("color",new Se(new Uint8Array(this.c),3,!0)),t.setIndex(new Se(new Uint32Array(this.i),1)),t.computeBoundingSphere(),t}}const bi=60,Rl=[{n:"Chalo Koi Gal Nahi",id:"XnciauHmPkY",at:304},{n:"Sohnriyan Akhiyan Yaar Diyan",id:"hz5pRXjoW-8",at:93},{n:"Rull Tay Gaye Han",id:"HDirF17tgy0",at:245},{n:"Aj Shadi Mery Veer Di Ay",id:"NJlT9rCSuas",at:15},{n:"Dil Tay Badshahiyan",id:"RaXqrArxMj8",at:143},{n:"Na Maheay Aan Khayal Aaya",id:"AA0tXY-p8yY",at:191},{n:"Phari Maheay",id:"hrEfWLnbRlM",at:408},{n:"Main Sadqy Dholay Tu",id:"J1g2pZT82F0",at:63},{n:"Challa Meda Jee Dhola",id:"THKpugYgnpE",at:82},{n:"Chita Chola",id:"kDtuiJ1jxzg",at:86}],bh=s=>s.toLowerCase().normalize("NFD").replace(/[^a-z0-9 ]+/g," ").split(/\s+/).filter(t=>t.length>2),Sh=s=>{const t=bh(s);return Rl.find(e=>{const n=bh(e.n);return n.length>1&&n.every(i=>t.some(r=>r.startsWith(i.slice(0,5))))})},tn=s=>document.getElementById(s),Ro=()=>new Promise((s,t)=>{const e=indexedDB.open("satti-radio",1);e.onupgradeneeded=()=>e.result.createObjectStore("songs",{autoIncrement:!0}),e.onsuccess=()=>s(e.result),e.onerror=()=>t(e.error)});class kx{constructor(t){this.onChange=t,tn("bradio").onclick=()=>{this.toggle(),tn("bradio").blur()},tn("mradio").onclick=()=>this.toggle(),tn("rclose").onclick=()=>this.toggle(!1),tn("rnext").onclick=()=>{this.next(),tn("rnext").blur()},tn("roff").onclick=()=>{this.off(),tn("roff").blur()};const e=tn("rfile");tn("radd").onclick=()=>e.click(),e.onchange=()=>{this.add([...e.files||[]]),e.value=""},tn("rclear").onclick=()=>{this.clear()},addEventListener("blur",()=>setTimeout(()=>{const n=document.activeElement;n?.tagName==="IFRAME"&&(n.blur(),window.focus())},500)),addEventListener("dragover",n=>n.preventDefault()),addEventListener("drop",n=>{n.preventDefault();const i=[...n.dataTransfer?.files||[]].filter(r=>/^audio\//.test(r.type)||/\.(mp3|m4a|aac|ogg|opus|wav|flac)$/i.test(r.name));i.length&&(this.toggle(!0),this.add(i))}),setInterval(()=>this.tick(),250),this.list(),this.load()}onChange;mine=[];cur=null;yt=null;ytReady=null;el=new Audio;url="";fails=0;muted=!1;held=!1;ticket=0;shown=0;get playing(){return this.cur?.n||""}toggle(t=tn("radio").hidden){tn("radio").hidden=!t}own(t){return this.mine.find(e=>Sh(e.n)===t)||t}list(){const t=(e,n)=>{const i=tn(e);i.innerHTML="";for(const r of n){const a=document.createElement("li"),o=document.createElement("button"),l=this.own(r);if(o.textContent=r.n,e==="rnaeem"){const c=document.createElement("small");c.textContent=l.id?"video":"audio",o.append(c)}o.setAttribute("aria-pressed",String(l===this.cur)),o.onclick=()=>{this.fails=0,this.play(l),o.blur()},a.append(o),i.append(a)}};t("rnaeem",Rl),t("rmine",this.mine),tn("rclear").hidden=!this.mine.length,tn("rnow").hidden=!this.cur,tn("rname").textContent=this.cur?this.cur.n:"",tn("rby").textContent=this.cur&&(this.cur.id||Sh(this.cur.n))?"Naeem Hazarvi":"My songs",tn("rvideo").hidden=!this.cur?.id}api(){return this.ytReady||=new Promise((t,e)=>{const n=window,i=document.createElement("script");n.onYouTubeIframeAPIReady=()=>{const r=new n.YT.Player("rframe",{width:240,height:200,host:"https://www.youtube-nocookie.com",playerVars:{playsinline:1,rel:0,origin:location.origin},events:{onReady:()=>t(r),onError:()=>this.failed(),onStateChange:a=>{a.data===1&&(this.fails=0,(this.held||!this.cur?.id)&&r.pauseVideo()),a.data===0&&this.next()}}})},i.src="https://www.youtube.com/iframe_api",i.onerror=()=>{this.ytReady=null,i.remove(),e(new Error("offline"))},document.head.append(i)})}async play(t){const e=++this.ticket;if(this.cur=t,this.note(""),this.el.pause(),this.list(),this.onChange(!0),t.id){try{const n=this.yt=await this.api();if(e!==this.ticket)return;this.muted?n.mute():n.unMute(),n.setVolume(100),n.loadVideoById({videoId:t.id,startSeconds:t.at})}catch{this.off(),this.note("These songs need the internet. Your own songs work without it.")}return}this.yt?.pauseVideo(),this.url&&URL.revokeObjectURL(this.url),this.url=URL.createObjectURL(t.file),this.el.src=this.url,this.el.muted=this.muted,this.el.volume=0,this.el.onloadedmetadata=()=>{this.el.currentTime=Math.min(t.at,Math.max(0,this.el.duration-bi)),this.held||this.el.play().catch(()=>this.failed())},this.el.onended=()=>this.next(),this.el.onerror=()=>this.failed()}failed(){this.cur&&(++this.fails>=3?(this.off(),this.note("The songs would not play just now. Try again in a moment.")):this.next())}next(){const t=this.mine.length&&!this.cur?.id?this.mine:Rl;this.play(t[(t.indexOf(this.cur)+1)%t.length])}off(){this.ticket++,this.cur=null,this.yt?.stopVideo(),this.el.pause(),this.list(),this.onChange(!1)}mute(t){this.muted=t,this.el.muted=t,this.yt&&(t?this.yt.mute():this.yt.unMute())}hold(t){this.held=t,this.cur&&(this.cur.id?t?this.yt?.pauseVideo():this.yt?.playVideo():t?this.el.pause():this.el.play().catch(()=>0))}tick(){const t=this.cur;if(!t||this.held)return;const e=t.id?this.yt?.getCurrentTime?.()??0:this.el.currentTime,n=t.id?t.at:Math.min(t.at,Math.max(0,(this.el.duration||1e9)-bi)),i=e-n;if(i<-2||i>bi+30)return;const r=Math.max(0,Math.min(1,(i+.4)/1.2,(bi-i)/2.5));if(t.id){const a=Math.round(r*100);a!==this.shown&&this.yt?.setVolume?.(this.shown=a)}else this.el.volume=r*.9;i>=bi&&this.next()}note(t){tn("rnote").textContent=t}async load(){try{const t=await Ro(),e=t.transaction("songs").objectStore("songs"),n=e.getAll(),i=e.getAllKeys();i.onsuccess=()=>{this.mine=n.result.map((r,a)=>({...r,key:i.result[a]})),this.list()}}catch{}}async add(t){let e=0;for(const n of t){this.note(`Finding the hook of ${n.name}`);try{const i={n:n.name.replace(/\.[^.]+$/,""),at:await Vx(n),file:n};this.mine.push(i);try{(await Ro()).transaction("songs","readwrite").objectStore("songs").add({n:i.n,at:i.at,file:n})}catch{}}catch{e++}}this.note(e?`${e} file${e>1?"s":""} could not be read as music.`:""),this.list()}async clear(){this.cur&&!this.cur.id&&this.off(),this.mine=[],this.list();try{(await Ro()).transaction("songs","readwrite").objectStore("songs").clear()}catch{}}}async function Vx(s){const t=new OfflineAudioContext(1,1,8e3),e=await t.decodeAudioData(await s.arrayBuffer()),n=e.getChannelData(0),i=Math.floor(e.duration),r=new Float64Array(i+1);for(let l=0;l<i;l++){let c=0;for(let h=l*e.sampleRate,u=h+e.sampleRate;h<u;h+=4)c+=n[h|0]**2;r[l+1]=r[l]+c}let a=0,o=0;for(let l=Math.min(15,Math.max(0,i-bi));l+bi<=i;l++)r[l+bi]-r[l]>a&&(a=r[l+bi]-r[l],o=l);return o}const ii=5120,wh=Math.PI/180,Pe={uVM:{value:null},uVH:{value:null},uVN:{value:null},uNz:{value:null},uSunT:{value:.24},uSunOn:{value:1},uNight:{value:0},uSunD:{value:new B},uSunC:{value:new Kt},uAmb:{value:new Kt},uZen:{value:new Kt},uHor:{value:new Kt},uAnti:{value:new Kt},uGlow:{value:new Kt},uMoonD:{value:new B(.38,.62,-.69).normalize()},uCam:{value:new B},uTime:hn.uTime},Wi=`uniform sampler2D uVM,uVH,uVN,uNz; uniform float uSunT,uSunOn,uNight; uniform vec3 uCam;
vec2 vuv(vec2 p){ return p/${ii}.+.5; }
float vShade(vec3 w){ float t=texture2D(uVM,vuv(w.xz)).r; return mix(1.,smoothstep(t-.012,t+.035,uSunT),uSunOn); }`,Th=s=>{Object.assign(s.uniforms,Pe),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+Wi).replace("#include <lights_fragment_begin>",ge.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color*=vShade(vW);"))},Eh=s=>`#include <lights_fragment_end>
  { vec3 Lv=directionalLights[0].direction; float th=pow(clamp(dot(-geometryViewDir,Lv),0.,1.),3.)*1.4+.32*clamp(.35-dot(normal,Lv),0.,1.); reflectedLight.directDiffuse+=directionalLights[0].color*vShade(vW)*diffuseColor.rgb*th*${s.toFixed(2)}*.32; }`,Ah=`
vec3 surf(vec3 w, vec3 n, float road, vec4 m, float dist, out vec3 nn, out float rgh){
  vec4 c1=texture2D(uNz,w.xz*.0047), c2=texture2D(uNz,w.zx*.041), d1=texture2D(uNz,w.xz*.33), d3=texture2D(uNz,w.zx*1.7+.4); d1=mix(d1,d3,.5*(1.-smoothstep(12.,60.,dist))); float near=1.-smoothstep(60.,420.,dist), mid=1.-smoothstep(250.,1500.,dist);
  vec2 wt=pow(abs(n.xz)+.001,vec2(3.)); wt/=wt.x+wt.y; vec4 rx=texture2D(uNz,w.zy*vec2(.021,.034)), rz=texture2D(uNz,w.xy*vec2(.021,.034)), r1=rx*wt.x+rz*wt.y, r2=texture2D(uNz,(wt.x>.5?w.zy:w.xy)*.19);
  float layers=.5+.5*sin(w.y*.55+r1.r*9.+c1.r*14.); vec3 rock=mix(vec3(.105,.098,.094),vec3(.31,.275,.235),clamp(r1.r*1.25+(r2.r-.5)*.9*mid-.12,0.,1.))*(.82+.3*layers)*(1.-.5*smoothstep(.62,.85,r1.a)*mid)*(1.-.35*smoothstep(.6,.9,r2.a)*near);
  float up=n.y+(c2.r-.5)*.22+(d1.r-.5)*.12*near, alt=w.y+(c1.r-.5)*150.+(c2.r-.5)*40.;
  vec3 grass=mix(vec3(.052,.082,.018),vec3(.165,.158,.046),clamp(c1.g*.9+(c2.r-.3)*.7,0.,1.))*(.62+.76*d1.r*near+.38*(1.-near)); vec3 floorC=mix(vec3(.058,.045,.026),vec3(.05,.066,.022),c2.g)*(.6+.8*d1.r);
  grass*=mix(1.,1.4,smoothstep(16.,44.,dist)); grass=mix(grass,floorC,m.a*smoothstep(.35,.6,c2.r+.18)); vec3 scree=mix(vec3(.15,.138,.122),vec3(.27,.25,.22),d1.g)*(.7+.6*c2.r);
  float g=smoothstep(.70,.80,up)*smoothstep(330.,230.,alt); vec3 c=mix(rock,scree,smoothstep(.6,.72,up)*(1.-g)*.75);
  float moss=smoothstep(.5,.7,up+(r2.r-.5)*.5)*smoothstep(.38,.62,c1.b*.5+c2.g*.6)*smoothstep(260.,170.,alt); c=mix(c,vec3(.055,.082,.016)*(.6+.9*r2.r),moss*.8); c=mix(c,grass,g);
  float shore=smoothstep(2.6,.7,w.y+(c2.r-.5)*1.6); c=mix(c,mix(vec3(.12,.112,.1),vec3(.26,.245,.215),smoothstep(.35,.7,d1.r))*mix(1.,.5,smoothstep(.5,.05,w.y)),shore*.9);
  float grv=smoothstep(10.5,7.,road+(d1.r-.5)*3.+(c2.r-.5)*3.); c=mix(c,mix(vec3(.13,.12,.105),vec3(.24,.22,.19),d1.g)*(.75+.5*d1.r),grv);
  float snow=smoothstep(225.,300.,alt+n.y*50.)*smoothstep(.46,.66,up+(r1.r-.5)*.25); c=mix(c,vec3(.80,.84,.90)*(.93+.1*c2.r),snow);
  vec3 a=vec3(0.,r1.g-.5,r1.b-.5)*wt.x+vec3(r1.g-.5,r1.b-.5,0.)*wt.y, b=(wt.x>.5?vec3(0.,r2.b-.5,r2.g-.5):vec3(r2.g-.5,r2.b-.5,0.)); float rk=(1.-g)*(1.-snow*.85)*(1.-grv);
  nn=normalize(n+(a*1.9*mid+b*1.5*near)*rk+vec3(d1.g-.5,0.,d1.b-.5)*(.9*near+.05)*(1.-rk*.5)+vec3(c2.g-.5,0.,c2.b-.5)*.35*mid*(1.-snow*.5)); rgh=mix(.96,.62,snow); return c; }`,Hx=()=>{const t=$e(3),e=Array.from({length:256},()=>Math.floor(t()*256)),n=(h,u,f)=>{const d=Math.floor(h),g=Math.floor(u),x=h-d,p=u-g,m=M=>M*M*M*(M*(M*6-15)+10),v=(M,_)=>{const w=e[e[((d+M)%f+f)%f]+((g+_)%f+f)%f&255]*.0245437;return Math.cos(w)*(x-M)+Math.sin(w)*(p-_)};return fe(fe(v(0,0),v(1,0),m(x)),fe(v(0,1),v(1,1),m(x)),m(p))*1.5},i=new Float32Array(256*256),r=new Float32Array(256*256),a=new Float32Array(256*256);for(let h=0;h<256;h++)for(let u=0;u<256;u++){let f=0,d=0,g=0,x=.5;for(let m=0;m<5;m++){const v=4<<m;f+=x*n(u/256*v,h/256*v,v),m&&(d+=x*2*n(u/256*v*2+5,h/256*v*2,v*2)),m<4&&(g+=x*(1-Math.abs(n(u/256*v+9,h/256*v,v))*1.8)),x*=.5}const p=h*256+u;i[p]=f,r[p]=d,a[p]=g}const o=new Uint8Array(256*256*4),l=(h,u)=>r[(u+256)%256*256+(h+256)%256];for(let h=0;h<256;h++)for(let u=0;u<256;u++){const f=h*256+u;o[f*4]=de(.5+i[f]*.95)*255,o[f*4+1]=de(.5+(l(u-1,h)-l(u+1,h))*1.5)*255,o[f*4+2]=de(.5+(l(u,h-1)-l(u,h+1))*1.5)*255,o[f*4+3]=de((a[f]-.35)*1.6)*255}const c=new Kn(o,256,256);return c.wrapS=c.wrapT=Qn,c.magFilter=Ze,c.minFilter=Un,c.generateMipmaps=!0,c.anisotropy=8,c.needsUpdate=!0,c},Gx=()=>{const e=document.createElement("canvas");e.width=512,e.height=256;const n=e.getContext("2d"),i=$e(12);n.fillStyle="rgb(38,52,24)",n.globalAlpha=.004,n.fillRect(0,0,512,256),n.globalAlpha=1,n.lineCap="round";const r=(o,l,c,h,u,f)=>{const d=Math.floor(h/4.4);let g=o,x=l;for(let p=0;p<d;p++){const m=p/d,v=g+Math.cos(c)*4.4,M=x+Math.sin(c)*4.4;if(n.strokeStyle="#4a3a26",n.lineWidth=Math.max(.8,u*(1-m)),n.beginPath(),n.moveTo(g,x),n.lineTo(v,M),n.stroke(),g=v,x=M,c+=(i()-.5)*.05,m>.04)for(const _ of[-1,1])for(let w=0;w<2;w++){const S=c+_*(.5+i()*.6),E=(13+i()*8)*(1-m*.45)*(f?.85:1),y=.62+i()*.6;n.strokeStyle=`rgb(${Math.floor(46*y+m*26)},${Math.floor(74*y+m*26)},${Math.floor(30*y)})`,n.lineWidth=1.35,n.beginPath(),n.moveTo(g,x),n.lineTo(g+Math.cos(S)*E,x+Math.sin(S)*E),n.stroke()}if(!f&&p%7===2&&m<.92)for(const _ of[-1,1])r(g,x,c+_*(.7+i()*.25),(1-m)*(90+i()*45)+20,1.6,1)}};r(4,256/2,0,486,5,0);const a=new fn(e);return a.colorSpace=Re,a.anisotropy=4,a},Wx=`#include <map_fragment>
  { vec2 px=fwidth(vMapUv)*vec2(512.,256.); diffuseColor.a*=1.+max(0.,log2(max(px.x,px.y)))*.42; }`,Ch=s=>{const t=[],e=[],n=[],i=[],r=[],a=$e(s?31:17),o=s?9.6:12.4,l=s?11:15,c=s?3.5:2.6,h=new B,u=new B,f=new B,d=new B,g=(v,M,_,w)=>{const S=t.length/3;v.forEach((E,y)=>{t.push(E.x,E.y,E.z),e.push(w.x,w.y,w.z),n.push(M[y][0],M[y][1]),i.push(_[y],_[y],_[y])}),r.push(S,S+1,S+2,S,S+2,S+3)};for(let v=0;v<l;v++){const M=v/(l-1),_=fe(s?1.3:2,o-.7,M**.92),w=c*(1-M)**.78+.5,S=M>.8?5:6;for(let E=0;E<S;E++){const y=v*1.1+E*6.2832/S+(a()-.5)*.5,A=w*(.82+a()*.32),I=fe(-.42,.35,M)+(a()-.5)*.16;u.set(Math.cos(y),I,Math.sin(y)).normalize(),f.set(-Math.sin(y),0,Math.cos(y)),d.crossVectors(u,f).normalize();const D=new B(Math.cos(y)*.75,.62,Math.sin(y)*.75).normalize();for(const F of M>.75?[.6,-.6]:[.42,-.5]){const q=A*.31;h.copy(f).multiplyScalar(Math.cos(F)*q).addScaledVector(d,Math.sin(F)*q);const nt=new B(0,_,0),X=nt.clone().addScaledVector(u,A);g([nt.clone().sub(h),X.clone().sub(h),X.clone().add(h),nt.clone().add(h)],[[0,0],[1,0],[1,1],[0,1]],[.3,1,1,.3],D)}}}for(let v=0;v<3;v++){const M=v*1.05;f.set(Math.cos(M),0,Math.sin(M)),g([f.clone().multiplyScalar(-.42).setY(o-1.7),f.clone().multiplyScalar(-.42).setY(o+.5),f.clone().multiplyScalar(.42).setY(o+.5),f.clone().multiplyScalar(.42).setY(o-1.7)],[[.25,0],[1,0],[1,1],[.25,1]],[.7,1.1,1.1,.7],new B(0,1,0))}const x=new xe;x.setAttribute("position",new ne(t,3)),x.setAttribute("normal",new ne(e,3)),x.setAttribute("uv",new ne(n,2)),x.setAttribute("color",new ne(i,3)),x.setIndex(r);const p=new Ge(.05,s?.27:.23,o-1,6,1,!0).translate(0,(o-1)/2-.2,0),m=p.attributes.uv;for(let v=0;v<m.count;v++)m.setXY(v,.012,.5);return p.setAttribute("color",new ne(new Float32Array(m.count*3).map((v,M)=>[.62,.7,.95][M%3]),3)),fi([x,p])},qx={zen:[[.1,.215,.45],[.045,.08,.2],[.0035,.0075,.021]],hor:[[.8,.53,.33],[.66,.25,.13],[.017,.028,.058]],anti:[[.4,.42,.52],[.2,.165,.27],[.012,.02,.043]],glow:[[1.7,.8,.3],[1.5,.42,.11],[0,0,0]],amb:[[.5,.56,.74],[.26,.24,.36],[.075,.112,.205]],gnd:[[.3,.22,.13],[.13,.08,.06],[.012,.016,.02]]},Xx=`varying vec3 vP; ${Wi.replace("uniform sampler2D uVM,uVH,uVN,uNz; uniform float uSunT,uSunOn,uNight; uniform vec3 uCam;","uniform sampler2D uVM,uNz; uniform float uSunT,uSunOn,uNight,uTime,uDisc;")} uniform vec3 uSunD,uMoonD,uZen,uHor,uAnti,uGlow;
  float hs(vec3 p){ return fract(sin(dot(p,vec3(12.98,78.2,37.7)))*43758.5); }
  void main(){ vec3 d=normalize(vP); float y=max(d.y,0.), s=dot(d,uSunD), az=dot(normalize(d.xz+1e-5),normalize(uSunD.xz))*.5+.5; vec3 hz=mix(uAnti,uHor,smoothstep(.25,1.,az)); vec3 c=mix(hz,uZen,pow(smoothstep(0.,.62,y),.55)); float sp=max(s,0.);
    c+=uGlow*(pow(sp,5.)*.10+pow(sp,40.)*.34+pow(sp,400.)*1.5)*(1.-uNight*.5); vec2 u=d.xz/(y+.16); float n=texture2D(uNz,u*.055+uTime*.0004).r*.6+texture2D(uNz,u*vec2(.13,.21)-uTime*.0006).r*.4, k=smoothstep(.47,.72,n)*smoothstep(.02,.2,y)*(1.-smoothstep(.75,1.,y)*.6); vec3 cl=mix(uAnti*1.15,uGlow*.55+uHor*.75,smoothstep(.35,1.,az)*(1.-.35*smoothstep(.6,.8,n))); c=mix(c,cl+uNight*vec3(.006,.009,.018),k*.72);
    c+=vec3(16.,7.5,2.6)*smoothstep(.99975,.99988,s)*uDisc*(1.-smoothstep(.45,.56,uNight));
    if(uNight>.35){ vec3 g=d*260., q=floor(g); float st=step(.9955,hs(q))*smoothstep(.02,.2,y)*smoothstep(.32,.05,length(g-q-.5))*(1.-k*.8); c+=st*1.5*hs(q+3.)*smoothstep(.55,1.,uNight); float m=dot(d,uMoonD); float mn=smoothstep(.55,.9,uNight); c+=(vec3(.95,.97,1.)*smoothstep(.99965,.99975,m)*2.2+vec3(.10,.14,.22)*(pow(max(m,0.),300.)+.25*pow(max(m,0.),24.)))*mn; }
    float a=atan(d.z,d.x); float r1=.035+.05*texture2D(uNz,vec2(a*.35,.31)).r+.012*texture2D(uNz,vec2(a*1.9,.7)).r, r2=.02+.045*texture2D(uNz,vec2(a*.6,.83)).r; c=mix(c,mix(hz,uZen,.45)*.8,smoothstep(r1+.0015,r1-.0015,d.y)); c=mix(c,mix(hz,uZen,.3)*.62,smoothstep(r2+.0015,r2-.0015,d.y));
    gl_FragColor=vec4(c,1.); }`,Rh=(s,t)=>new Ae({side:mn,depthWrite:!1,uniforms:{...s,uDisc:{value:t}},vertexShader:"varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Xx});class _r extends Fu{constructor(t,e,n,i,r){super(t,e),this.head=n,this.buf=i,this.off=r}head;buf;off;static async load(t){const e=await Zl("valley.bin"),n=new DataView(e).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,n))),r=i.route,a=r.length/3,o=[0,.17,.33,.53,.72,.87,1].map(h=>Math.round(h*a)),l=[];for(let h=0;h<a;h++)l.push(r[h*3]*10,r[h*3+1]*10);const c={bounds:{x0:-1300,x1:1200,z0:-1e3,z1:900},len:a*6,nodes:l,names:["Lake Road","East Shore","Deodar Climb","Cliff Road","West Bend","Crag Road"],roads:o.slice(1).map((h,u)=>[3,2,110,0,0,Array.from({length:h-o[u]+1},(f,d)=>(o[u]+d)%a)]),bld:[],lamps:[],trees:[],route:l,landmark:{}};return new _r(c,t,i,e,4+n)}H;lo;hi;segs=new Map;TR;RK;water;grass;flowers;terrain;far;near=[];dome;glass;smoke=new Al(110,!0);tod=0;goal=0;first=!0;onTime=()=>{};patches=0;tufts=0;async build(t){const{N:e,M:n,hmin:i,hs:r,trees:a,rocks:o}=this.head,l=new Uint16Array(this.buf,this.off,e*e),c=new Uint8Array(this.buf,this.off+e*e*2,n*n*4),h=new Uint8Array(this.buf,this.off+e*e*2+n*n*4,e*e),u=this.off+e*e*3+n*n*4;this.TR=new Int16Array(this.buf.slice(u,u+a*8)),this.RK=new Int16Array(this.buf.slice(u+a*8,u+a*8+o*10));const f=this.H=new Float32Array(e*e),d=new Uint16Array(e*e),g=new Uint8Array(e*e*4),x=64,p=e/x;this.lo=new Float32Array(x*x).fill(1e9),this.hi=new Float32Array(x*x).fill(-1e9);for(let M=0;M<e*e;M++){f[M]=i+l[M]*r,d[M]=Ff.toHalfFloat(f[M]);const _=Math.floor(M/e/p)*x+Math.floor(M%e/p);f[M]<this.lo[_]&&(this.lo[_]=f[M]),f[M]>this.hi[_]&&(this.hi[_]=f[M])}for(let M=0;M<e;M++)for(let _=0;_<e;_++){const w=M*e+_,S=f[M*e+Math.max(0,_-1)]-f[M*e+Math.min(e-1,_+1)],E=f[Math.max(0,M-1)*e+_]-f[Math.min(e-1,M+1)*e+_],y=Math.hypot(S,10,E);g[w*4]=S/y*127.5+127.5,g[w*4+1]=E/y*127.5+127.5,g[w*4+2]=h[w],g[w*4+3]=255}const m=(M,_,w,S,E)=>{const y=new Kn(M,_,_,w,S);return y.magFilter=Ze,y.minFilter=E?Un:Ze,y.generateMipmaps=E,E&&(y.anisotropy=4),y.needsUpdate=!0,y};Pe.uVH.value=m(d,e,Rr,gn,!1),Pe.uVM.value=m(c.slice(),n,En,Tn,!1),Pe.uVN.value=m(g,e,En,Tn,!0),Pe.uNz.value=Hx(),Uu.light=Th,hn.uBakeOn.value=0;{const M=new Kn(new Uint8Array([0,255,0,255]),1,1);M.needsUpdate=!0,hn.uBake.value=M}this.scene.fog=null,this.scene.background=null;const v=this.head.route.length/3;for(let M=0;M<v;M++){const _=this.key(this.rx(M),this.rz(M),40);for(let w=-1;w<=1;w++)for(let S=-1;S<=1;S++){const E=_+(w<<12)+S;let y=this.segs.get(E);y||this.segs.set(E,y=[]),y.push(M)}}this.ground=(M,_)=>this.floor(M,_),this.hemi=new pu(16777215,16777215,Math.PI),this.sun=new xu(16777215,1),this.scene.add(this.hemi,this.sun,this.sun.target);{const M=this.sun.shadow,_=M.camera;M.mapSize.set(2048,2048),_.left=_.bottom=-105,_.right=_.top=105,_.near=5,_.far=640,M.bias=-5e-4,M.normalBias=.12,M.radius=2.4,this.sun.castShadow=!0}this.cones=new Ye(new xe,new Le,1),this.makeSky(),this.makeTerrain(),await new Promise(M=>setTimeout(M,0)),this.makeRoad(),this.makeWater(),this.makeTrees(),await new Promise(M=>setTimeout(M,0)),this.makeRocks(),this.makeHuts(),this.makeMeadow(),this.chart(),this.scene.add(this.smoke.mesh),this.noReflect.push(this.smoke.mesh);for(const[M,_]of this.wallTmp)this.walls.set(M,new Float32Array(_));this.wallTmp.clear(),this.apply(0)}rx(t){const e=this.head.route.length/3;return this.head.route[(t%e+e)%e*3]}rz(t){const e=this.head.route.length/3;return this.head.route[(t%e+e)%e*3+1]}ry(t){const e=this.head.route.length/3;return this.head.route[(t%e+e)%e*3+2]}land(t,e){const i=de((t+ii/2)/ii*1024-.5,0,1022.999),r=de((e+ii/2)/ii*1024-.5,0,1024-1.001),a=Math.floor(i),o=Math.floor(r),l=i-a,c=r-o,h=this.H,u=o*1024+a;return(h[u]*(1-l)+h[u+1]*l)*(1-c)+(h[u+1024]*(1-l)+h[u+1024+1]*l)*c}hit={d:99,y:0};roadAt(t,e){const n=this.hit;n.d=99;const i=this.segs.get(this.key(t,e,40));if(i)for(const r of i){const a=this.rx(r),o=this.rz(r),l=this.rx(r+1)-a,c=this.rz(r+1)-o,h=de(((t-a)*l+(e-o)*c)/(l*l+c*c)),u=Math.hypot(t-a-l*h,e-o-c*h);u<n.d&&(n.d=u,n.y=this.ry(r)+(this.ry(r+1)-this.ry(r))*h)}return n}floor(t,e){const n=this.roadAt(t,e);if(n.d<5.8)return n.y;const i=this.land(t,e);return n.d<9?fe(n.y,i,Xn(5.8,9,n.d)):i}onRoad(t,e){return this.roadAt(t,e).d<5.9}makeSky(){this.dome=new oe(new ds(4200,32,20),Rh(Pe,1)),this.dome.renderOrder=-30,this.dome.frustumCulled=!1,this.scene.add(this.dome)}environment(t){const e=this.tod;this.apply(t);const n={};for(const u in Pe){const f=Pe[u].value;n[u]={value:f?.clone&&!f.isTexture?f.clone():f}}const i=new Hs;i.add(new oe(new ds(90,32,20),Rh(n,0)));const r=new Kt(...t?[.006,.009,.01]:[.17,.15,.07]),a=new Kt(...t?[.004,.007,.013]:[.16,.15,.13]),o=new oe(new wr(80,24).rotateX(-Math.PI/2),new Le({color:r}));o.position.y=-1.3,i.add(o);const l=$e(4);for(let u=0;u<26;u++){const f=u*.2417,d=new oe(new us(9+l()*6,5+l()*12,5),new Le({color:a.clone().multiplyScalar(.7+l()*.7)}));d.position.set(Math.cos(f)*55,1,Math.sin(f)*55),i.add(d)}const c=new Cr(this.renderer),h=c.fromScene(i,0,.1,200,{size:256}).texture;return this.apply(e),h}nodeA;static RANGE=[300,600,1200,2400,4800,9600,1e9];makeTerrain(){const e=[],n=[];for(let a=0;a<=32;a++)for(let o=0;o<=32;o++)e.push(o,0,a);for(let a=0;a<32;a++)for(let o=0;o<32;o++){const l=a*33+o,c=l+32+1;n.push(l,c,l+1,l+1,c,c+1)}const i=new ma;i.setAttribute("position",new ne(e,3)),i.setAttribute("normal",new ne(e.map((a,o)=>o%3===1?1:0),3)),i.setIndex(n),this.nodeA=new ui(new Float32Array(400*4),4),this.nodeA.setUsage(pf),i.setAttribute("aN",this.nodeA),i.instanceCount=0;const r=new Oe({roughness:1,envMapIntensity:0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2});r.onBeforeCompile=a=>{Th(a),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aN; varying vec3 vW; ${Wi}
        float hh(vec2 w){ return texture2D(uVH,vuv(w)).r; }`).replace("#include <begin_vertex>",`vec2 gg=position.xz, ww=aN.xy+gg/32.*aN.z; float dd=distance(vec3(ww.x,hh(ww),ww.y),uCam), mk=clamp((dd/aN.w-.88)/.12,0.,1.); gg-=mod(gg,2.)*mk; ww=aN.xy+gg/32.*aN.z; float h0=hh(ww);
        vec4 nt=texture2D(uVN,vuv(ww)); float st=1.-sqrt(max(0.,1.-dot(nt.xy*2.-1.,nt.xy*2.-1.))); float rk=smoothstep(.16,.4,st)*smoothstep(.22,.4,nt.z)*(1.-smoothstep(120.,280.,dd)); vec4 dn=texture2D(uNz,ww*.031), d2=texture2D(uNz,ww*.107); h0+=rk*((dn.r-.5)*7.+(d2.r-.5)*3.2);
        vec3 transformed=vec3(ww.x,h0,ww.y); vW=transformed;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("float vShade(vec3 w){",Ah+`
float vShade(vec3 w){`).replace("#include <color_fragment>","vec4 nt=texture2D(uVN,vuv(vW.xz)), mm=texture2D(uVM,vuv(vW.xz)); vec3 n0=vec3(nt.x*2.-1.,0.,nt.y*2.-1.); n0.y=sqrt(max(.02,1.-dot(n0,n0))); vec3 nn; float rgh; diffuseColor.rgb=surf(vW,normalize(n0),nt.z*51.,mm,distance(vW,uCam),nn,rgh);").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgh;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(nn,0.)).xyz);").replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=.35+.65*mm.g;")},this.terrain=new oe(i,r),this.terrain.frustumCulled=!1,this.terrain.receiveShadow=!0,this.scene.add(this.terrain)}wedge=[0,0,0,0];pick(t,e,n,i,r){const a=this.wedge,o=i*.7072;if(i<3e3){const m=e+i/2-t.x,v=n+i/2-t.z;if(m*a[0]+v*a[1]<-o||m*a[2]+v*a[3]<-o)return}const l=Math.max(1,Math.round(i/80)),c=Math.round((e+ii/2)/80),h=Math.round((n+ii/2)/80);let u=1e9,f=-1e9;const d=Math.max(1,l>>3);for(let m=0;m<l;m+=d)for(let v=0;v<l;v+=d){const M=(h+m)*64+c+v;this.lo[M]<u&&(u=this.lo[M]),this.hi[M]>f&&(f=this.hi[M])}const g=Math.max(e-t.x,0,t.x-e-i),x=Math.max(n-t.z,0,t.z-n-i),p=Math.max(u-t.y,0,t.y-f);if(r&&Math.hypot(g,p,x)<_r.RANGE[r-1]){const m=i/2;this.pick(t,e,n,m,r-1),this.pick(t,e+m,n,m,r-1),this.pick(t,e,n+m,m,r-1),this.pick(t,e+m,n+m,m,r-1);return}this.patches<400&&this.nodeA.setXYZW(this.patches++,e,n,i,_r.RANGE[r])}makeRoad(){const t=this.head.route.length/3,e=[],n=[],i=[],r=[-7.9,-5.75,5.75,7.9],a=[-.75,0,0,-.75];let o=0;for(let S=0;S<=t;S++){const E=this.rx(S+1)-this.rx(S-1),y=this.rz(S+1)-this.rz(S-1),A=Math.hypot(E,y),I=-y/A,D=E/A;if(r.forEach((F,q)=>{e.push(this.rx(S)+I*F,this.ry(S)+a[q],this.rz(S)+D*F),n.push(F,o)}),S)for(let F=0;F<3;F++){const q=(S-1)*4+F;i.push(q,q+1,q+4,q+1,q+5,q+4)}o+=Math.hypot(this.rx(S+1)-this.rx(S),this.rz(S+1)-this.rz(S))}const l=new xe;l.setAttribute("position",new ne(e,3)),l.setAttribute("aR",new ne(n,2)),l.setIndex(i),l.computeVertexNormals();const c={uAsph:{value:Au()},uStone:{value:Cu()},uDmg:{value:Ru()}},h=new Oe({roughness:.9,envMapIntensity:.2,side:Te});h.onBeforeCompile=S=>{qe(S,!1),Object.assign(S.uniforms,c),S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aR; varying vec2 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aR;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vR; uniform sampler2D uAsph,uStone,uDmg; float ln(float d,float w){ float f=max(fwidth(d),.001); return clamp((w-abs(d))/f+.5,0.,1.)*min(1.,w*2./f); }`).replace("#include <color_fragment>",`vec4 t1=texture2D(uStone,vW.xz*.31), t2=texture2D(uAsph,vW.xz*.017), tm=texture2D(uAsph,vW.zx*.11), dg=texture2D(uDmg,vW.xz*.052); float x=vR.x, s=vR.y, ax=abs(x), fd=1.-smoothstep(120.,420.,length(vW-cameraPosition)); vec3 gN=normalize(vec3((t1.r-.5)*.9*fd+(tm.r-.5)*.25,1.,(t1.g-.5)*.9*fd+(tm.g-.5)*.25));
        vec3 c=vec3(.082,.08,.078)*(.3+1.55*t1.b)*(.62+.38*t2.b+.38*tm.b); float trk=exp(-pow((abs(ax-2.75)-.82)/.3,2.)); c*=1.-.15*trk; c*=mix(1.,.62,dg.g*.8); c=mix(c,vec3(.014),dg.r*.75);
        float md=max(ln(ax-5.2,.075),ln(x,.075)*step(mod(s,12.),5.)); vec3 pc=mix(vec3(.62),vec3(.62,.44,.08),step(ax,1.)); c=mix(c,pc,md*(.5+.55*t1.b)*(1.-.7*dg.r)*mix(1.,smoothstep(.28,.5,tm.b),.5)*.88);
        float ed=smoothstep(4.7,5.75,ax+(tm.b-.5)*1.7+(t2.b-.5)*.8); vec3 gr=mix(vec3(.13,.12,.105),vec3(.24,.22,.19),t1.r)*(.5+t1.b); c=mix(c,gr,ed*.85); c=mix(c,gr*vec3(.8,.85,.6),smoothstep(6.4,7.8,ax)*.5); diffuseColor.rgb=c;`).replace("#include <normal_fragment_maps>","if(ax<5.8) normal=normalize((viewMatrix*vec4(gN,0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(1.,.85,.5)*uNight*1.6*(ln(x,.055)*ln(mod(s,12.)-8.,.055)+ln(ax-5.2,.05)*ln(mod(s,12.)-2.,.055))*(1.-smoothstep(45.,120.,length(vW-cameraPosition)));")};const u=new oe(l,h);u.frustumCulled=!1,u.receiveShadow=!0,this.scene.add(u),this.noReflect.push(u);const f=[],d=[];for(const S of[-1,1]){let E=null;for(let y=0;y<=t;y++){const A=this.rx(y+1)-this.rx(y),I=this.rz(y+1)-this.rz(y),D=Math.hypot(A,I),F=-I/D*S,q=A/D*S,nt=this.rx(y)+F*6.75,X=this.rz(y)+q*6.75,J=this.ry(y);if(Math.min(this.land(nt+F*15,X+q*15),this.land(nt+F*36,X+q*36))<J-1.5){for(const dt of[.25,.75])f.push(new he().makeRotationY(Math.atan2(A,I)).setPosition(nt+A*dt,J+(this.ry(y+1)-J)*dt-.28,X+I*dt));E&&this.wall(E,[nt,X]),E=[nt,X]}else E&&this.wall(E,[nt,X]),E=null,y%5===0&&y<t&&(d.push(new he().makeRotationY(Math.atan2(A,I)).setPosition(nt,J-.35,X)),this.post(nt,X,.08))}}const g=(S,E)=>{const y=S.attributes.position,A=[];for(let I=0;I<y.count;I++)A.push(...E(y.getY(I),y.getZ(I)));return S.setAttribute("color",new ne(A,3)),S},x=(S,E,y)=>g(new xn(.42,.95,E-S).translate(0,.4,(S+E)/2),()=>y),p=[.6,.59,.55],m=[.03,.03,.032],v=fi([x(-1,-.34,p),x(-.34,.34,m),x(.34,1,p)]),M=new Oe({vertexColors:!0,roughness:.85});M.onBeforeCompile=S=>{qe(S,!1),S.fragmentShader=S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=.55+.8*texture2D(uNz,vW.xz*.4+vW.y).r;`)};const _=(S,E,y)=>{const A=new Ye(S,E,Math.max(1,y.length));return y.forEach((I,D)=>A.setMatrixAt(D,I)),A.count=y.length,A.frustumCulled=!1,A.castShadow=A.receiveShadow=!0,this.scene.add(A),this.noReflect.push(A),A};this.kerbCount=f.length,_(v,M,f),_(fi([g(new xn(.1,1.25,.1).translate(0,.62,0),S=>S>1?[.5,.03,.03]:[.62,.62,.6])]),M,d);const w=new Ye(new xn(.07,.1,.13).translate(0,.95,0),this.refl=new Le({color:16777215}),d.length);d.forEach((S,E)=>w.setMatrixAt(E,S)),w.frustumCulled=!1,this.scene.add(w),this.noReflect.push(w)}refl;makeWater(){const t=new Ae({transparent:!0,uniforms:{...Pe,uReflect:this.reflect,uReflM:this.reflectM,uReflOn:this.roadU.uReflOn},vertexShader:"varying vec3 vW; varying vec4 vRef; uniform mat4 uReflM; void main(){ vW=position; vRef=uReflM*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 vW; varying vec4 vRef; uniform sampler2D uReflect; uniform float uTime,uReflOn; uniform vec3 uSunD,uSunC,uMoonD,uAmb,uHor,uZen; ${Wi}
      void main(){ vec3 V=cameraPosition-vW; float D=length(V); V/=D; vec2 p=vW.xz; float t=uTime; float calm=.35+.65*smoothstep(.35,.7,texture2D(uNz,p*.0031+t*.0011).r);
        vec2 n1=texture2D(uNz,p*.052+vec2(.013,.007)*t).gb-.5, n2=texture2D(uNz,p*.121-vec2(.011,.019)*t).gb-.5, n3=texture2D(uNz,p*.017+vec2(-.004,.006)*t).gb-.5; float fd=1./(1.+D*.006); vec2 r=(n1*.55*fd+n2*.5*fd*fd+n3*.5)*calm*.3; vec3 N=normalize(vec3(r.x,1.,r.y));
        float dep=max(0.,-texture2D(uVH,vuv(p)).r), sh=vShade(vW), fr=.02+.98*pow(1.-max(dot(N,V),0.),5.); fr=min(fr,.92); vec2 ruv=vRef.xy/vRef.w+r*vec2(.22,.34)/(1.+D*.004); vec3 sky=mix(uHor,uZen,.35), R=mix(sky,texture2D(uReflect,clamp(ruv,.002,.998)).rgb,uReflOn);
        vec3 lit=uAmb*.9+uSunC*sh*.10; vec3 body=mix(vec3(.10,.30,.27),vec3(.006,.045,.058),1.-exp(-dep*.28))*lit; body=mix(vec3(.13,.12,.10)*lit,body,1.-exp(-dep*1.6));
        vec3 L=mix(uSunD,uMoonD,step(uSunOn,.5)), Hv=normalize(L+V); float nh=max(dot(N,Hv),0.); vec3 c=mix(body,R,fr)+uSunC*sh*(pow(nh,900.)*9.+pow(nh,140.)*.7)*fr*3.;
        float fo=smoothstep(.42,.05,dep+.16*sin(t*.7+texture2D(uNz,p*.03).r*14.))*smoothstep(.42,.6,texture2D(uNz,p*.35+t*.01).r); c+=fo*.35*lit; gl_FragColor=vec4(min(c,vec3(9.)),smoothstep(0.,.22,dep)); }`});this.water=new oe(new He(1500,1050,1,1).rotateX(-Math.PI/2),t),this.water.renderOrder=-6,this.scene.add(this.water),this.noReflect.push(this.water)}lake=new Bn(new B(-660,-1,-430),new B(660,1,430));fru=new Yi;mat=new he;lakeSeen(t){return t.updateMatrixWorld(),this.fru.setFromProjectionMatrix(this.mat.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),this.fru.intersectsBox(this.lake)}cells2=new Map;cast;makeTrees(){const t=Gx(),e=[Ch(!1),Ch(!0)],n=this.TR.length/4,i=128,r=new Oe({map:t,alphaTest:.42,side:Te,vertexColors:!0,roughness:.9,envMapIntensity:0});r.onBeforeCompile=d=>{qe(d,!1),d.uniforms.uTime=hn.uTime,d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ float ph=instanceMatrix[3].x*.13+instanceMatrix[3].z*.17; transformed.xz+=vec2(sin(uTime*1.1+ph+position.y*.4),cos(uTime*.9+ph))*.012*position.y+sin(uTime*3.1+position.x*3.+ph)*.02*length(position.xz); }`),d.fragmentShader=d.fragmentShader.replace("#include <map_fragment>",Wx+`
  if(vMapUv.x<.0125&&vMapUv.x>.0115) diffuseColor.rgb*=.25+1.1*texture2D(uNz,vec2((vW.x+vW.z)*1.3,vW.y*.16)).r;`).replace("float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;","float faceDirection=1.;").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace("#include <lights_fragment_end>",Eh(.5))};for(const d of e){const g=new Ye(d,r,420);g.count=0,g.frustumCulled=!1,g.receiveShadow=!0,this.scene.add(g),this.near.push(g),this.noReflect.push(g)}this.treesNear=this.near[0];{const d=[[2.5,2.1,5.2],[2,4.6,4.6],[1.35,7.2,4.6]].map(([g,x,p])=>new us(g,p,7,1,!0).translate(0,x+p/2-.6,0));this.cast=new Ye(fi([...d,new Ge(.15,.2,3,5,1,!0).translate(0,1.3,0)]),new Le({colorWrite:!1,depthWrite:!1}),900),this.cast.castShadow=!0,this.cast.frustumCulled=!1,this.cast.count=0,this.scene.add(this.cast),this.noReflect.push(this.cast)}const a=new an(512,512,{samples:4,generateMipmaps:!0,minFilter:Un}),o=new Hs,l=new $s(-7,7,13.6,-.4,.1,40),c=new Le({map:t,alphaTest:.35,side:Te,vertexColors:!0});l.position.z=20,e.forEach((d,g)=>{const x=new oe(d,c);x.position.x=g?3.5:-3.5,o.add(x)});{const d=this.renderer,g=d.getClearColor(new Kt),x=d.getClearAlpha();d.setClearColor(1779218,0),d.setRenderTarget(a),d.clear(),d.render(o,l),d.setRenderTarget(null),d.setClearColor(g,x)}const h=new Float32Array(n*4),u=new ma;u.setAttribute("position",new ne([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),u.setIndex([0,1,2,0,2,3]);for(let d=0;d<n;d++){const g=this.TR[d*4]/5,x=this.TR[d*4+1]/5,p=this.TR[d*4+2]/100,m=this.TR[d*4+3];h.set([g,this.land(g,x)-.25,x,(m&1?-1:1)*p],d*4),this.dRoad(g,x)<160&&this.post(g,x,.24*p);const v=this.key(g,x,i);this.cells2.has(v)||this.cells2.set(v,[]),this.cells2.get(v).push(d)}this.TP=h,u.setAttribute("aT",new ui(h,4)),u.instanceCount=n;const f=new Ae({side:Te,uniforms:{...Pe,tImp:{value:a.texture},uHemS:{value:this.hemi.color},uHemG:{value:this.hemi.groundColor}},vertexShader:`attribute vec4 aT; varying vec2 vU; varying vec3 vW,vNn; varying float vS; ${Wi} uniform vec3 uSunD; void main(){ float s=abs(aT.w); vec3 c=aT.xyz, d=cameraPosition-c; float D=distance(c,uCam); vec3 f=normalize(vec3(d.x,0.,d.z)), r=vec3(f.z,0.,-f.x); vW=c+r*position.x*7.*s+vec3(0.,position.y*14.*s-.4*s,0.); vU=vec2((position.x+.5)*.5+(aT.w<0.?.5:0.),position.y); vNn=r*position.x*1.7+f*.62+vec3(0.,.35,0.); vS=.82+.36*fract(aT.x*.37+aT.z*.71); gl_Position=D<96.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(vW,1.); }`,fragmentShader:`varying vec2 vU; varying vec3 vW,vNn; varying float vS; uniform sampler2D tImp; uniform vec3 uSunD,uSunC,uMoonD,uHemS,uHemG; ${Wi} void main(){ vec4 t=texture2D(tImp,vU); if(t.a<.36) discard; vec3 n=normalize(vNn), L=mix(uSunD,uMoonD,step(uSunOn,.5)), V=normalize(cameraPosition-vW); float sh=vShade(vW), th=pow(max(dot(-V,L),0.),3.)*.4; vec3 a=t.rgb/max(t.a,.5)*vS; gl_FragColor=vec4(a*(uSunC*sh*(max(dot(n,L),0.)+th)/3.1416+mix(uHemG,uHemS,n.y*.5+.5)*(.55+.45*vU.y)),1.); }`});this.far=new oe(u,f),this.far.frustumCulled=!1,this.scene.add(this.far)}TP;dRoad(t,e){const n=this.head.route.length/3;let i=1e9;for(let r=0;r<n;r+=5){const a=(this.rx(r)-t)**2+(this.rz(r)-e)**2;a<i&&(i=a)}return Math.sqrt(i)}makeRocks(){const t=new Oe({roughness:1,envMapIntensity:0});t.onBeforeCompile=r=>{qe(r,!1),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vNw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vNw=mat3(instanceMatrix)*normal;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vNw;`).replace("float vShade(vec3 w){",Ah+`
float vShade(vec3 w){`).replace("#include <color_fragment>","vec3 nn; float rgh; vec4 mm=vec4(0.,1.,0.,0.); { vec3 q=normalize(vNw); q.y=min(q.y,.72); diffuseColor.rgb=surf(vW*vec3(1.9,1.9,1.9)+vec3(0.,20.,0.),normalize(q),40.,mm,distance(vW,uCam)*.6,nn,rgh); }").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(normalize(vNw+(nn-normalize(vNw))*.6),0.)).xyz);")};const e=(r,a)=>{const o=new Xl(1,r),l=o.attributes.position,c=$e(a),h=Array.from({length:9},()=>new B(c()-.5,c()-.5,c()-.5).normalize()),u=new B;for(let g=0;g<l.count;g++){u.fromBufferAttribute(l,g);let x=1;for(const p of h)x=Math.min(x,.74/Math.max(.35,u.dot(p)));x*=1+.07*Math.sin(u.x*9+a)*Math.cos(u.z*8+u.y*5),l.setXYZ(g,u.x*x*1.25,u.y*x*.85,u.z*x)}o.deleteAttribute("uv");const f=new Map;o.computeVertexNormals();const d=o.attributes.normal;for(let g=0;g<l.count;g++){const x=`${l.getX(g).toFixed(3)},${l.getY(g).toFixed(3)},${l.getZ(g).toFixed(3)}`;f.set(x,(f.get(x)||new B).add(u.fromBufferAttribute(d,g)))}for(let g=0;g<l.count;g++){const x=f.get(`${l.getX(g).toFixed(3)},${l.getY(g).toFixed(3)},${l.getZ(g).toFixed(3)}`).clone().normalize().multiplyScalar(.5).add(u.fromBufferAttribute(d,g).multiplyScalar(.5)).normalize();d.setXYZ(g,x.x,x.y,x.z)}return o},n=this.RK,i=[[],[],[]];for(let r=0;r<n.length/5;r++)i[n[r*5+3]>180?2:r%2].push(r);[e(1,3),e(1,8),e(3,5)].forEach((r,a)=>{const o=new Ye(r,t,Math.max(1,i[a].length)),l=new Vn,c=new di,h=new he;i[a].forEach((u,f)=>{const d=n[u*5+3]/100,g=n[u*5+4]/100,x=n[u*5]/10,p=n[u*5+1]/10;o.setMatrixAt(f,h.compose(new B(x,n[u*5+2]/10+d*.35,p),c.setFromEuler(l.set(Math.sin(g*3)*.35,g,Math.cos(g*5)*.35)),new B(d,d,d))),this.post(x,p,d*.85)}),o.count=i[a].length,o.frustumCulled=!1,o.castShadow=o.receiveShadow=!0,this.scene.add(o)})}makeHuts(){const t=[],e=[],n=[],i=(f,d,g)=>{for(const x of[0,1,2,0,2,3])f.push(...d[x]),f===t&&e.push(...g)},r=[[.24,.045,.03],[.05,.13,.085],[.06,.09,.15]],a=[.165,.098,.052],o=[.06,.036,.02],l=[.2,.19,.175];for(const[f,d,g,x,p]of this.head.huts){const m=this.land(f,d),v=Math.cos(g),M=Math.sin(g),_=(F,q,nt)=>[f+(F*v+nt*M)*x,m+q*x,d+(nt*v-F*M)*x],w=(F,q,nt,X,J,k,dt,gt=t)=>{const St=[_(F,nt,J),_(q,nt,J),_(q,nt,k),_(F,nt,k),_(F,X,J),_(q,X,J),_(q,X,k),_(F,X,k)];for(const Rt of[[3,2,6,7],[1,0,4,5],[2,1,5,6],[0,3,7,4],[7,6,5,4],[0,1,2,3]])i(gt,Rt.map(It=>St[It]),dt)},S=4.2,E=3.1,y=3.5,A=6.1;w(-S-.15,S+.15,-1.5,.75,-E-.15,E+.15,l);for(let F=0;F<9;F++){const q=.75+F*(y-.75)/9,nt=a.map(J=>J*(.8+F*7%5*.1)),X=F%2?.22:0;w(-S-X,S+X,q,q+.27,-E,E,nt),w(-S+.04,S-.04,q+.27,q+.31,-E+.04,E-.04,o),w(-S,S,q,q+.27,-E-(.22-X),E+(.22-X),nt)}for(const F of[-1,1]){const q=[_(F*S,y,-E),_(F*S,y,E),_(F*S,A-.15,0)],nt=F>0?[q[1],q[0],q[2],q[2]]:[q[0],q[1],q[2],q[2]];i(t,nt,a)}for(const F of[-1,1])for(let q=0;q<12;q++){const nt=-S-.7+q*(2*S+1.4)/12,X=nt+(2*S+1.4)/12,J=r[p].map(Rt=>Rt*(q%2?1:.78)),k=F*(E+.85),dt=y-.62,gt=[_(nt,dt,k),_(X,dt,k),_(X,A,0),_(nt,A,0)],St=gt.map(Rt=>[Rt[0],Rt[1]-.14*x,Rt[2]]);i(t,F>0?gt:[...gt].reverse(),J),i(t,F>0?[...St].reverse():St,o),i(t,F>0?[St[0],St[1],gt[1],gt[0]]:[St[1],St[0],gt[0],gt[1]],o)}w(1.7,2.5,3.8,7.1,-1.5,-.7,l),w(-1.2,-.1,.75,2.85,E+.02,E+.3,o),w(-S,S,.55,.75,E,E+1.9,a);for(const F of[-S+.1,-1.4,1.4,S-.1])w(F-.09,F+.09,.75,y-.45,E+1.65,E+1.83,a);w(-S,S,y-.55,y-.4,E+1.6,E+1.86,a),w(.2,S,1.55,1.65,E+1.7,E+1.78,a),w(-S,-1.5,1.55,1.65,E+1.7,E+1.78,a);const I=(F,q,nt,X)=>{w(F-nt-.1*+(nt>.1),F+nt+.1*+(nt>.1),1.45,2.8,q-X-.1*+(X>.1),q+X+.1*+(X>.1),[.3,.27,.22]);const J=.03,k=nt>.1;for(const dt of[-1,1])for(const gt of[0,1])k?w(F+dt*(nt/2)-nt/2+.05,F+dt*(nt/2)+nt/2-.05,1.55+gt*.6,2.1+gt*.6,q-X-J,q+X+J,[],n):w(F-nt-J,F+nt+J,1.55+gt*.6,2.1+gt*.6,q+dt*(X/2)-X/2+.05,q+dt*(X/2)+X/2-.05,[],n)};I(1.7,E+.24,.75,.05),I(-2.75,E+.24,.7,.05),I(1.6,-E-.24,.75,.05),I(-1.6,-E-.24,.75,.05),I(S+.24,0,.05,.75),I(-S-.24,0,.05,.75),w(S+.02,S+.06,3.9,4.6,-.35,.35,[],n),w(-S-.06,-S-.02,3.9,4.6,-.35,.35,[],n);const D=[[-S,-E],[S,-E],[S,E+1.8],[-S,E+1.8]].map(([F,q])=>{const nt=_(F,0,q);return[nt[0],nt[2]]});D.forEach((F,q)=>this.wall(F,D[(q+1)%4]))}const c=(f,d,g)=>{const x=new xe;x.setAttribute("position",new ne(f,3)),d&&x.setAttribute("color",new ne(d,3)),x.computeVertexNormals();const p=new oe(x,g);return this.scene.add(p),p},h=new Oe({vertexColors:!0,roughness:.8,side:Te,envMapIntensity:.3});h.onBeforeCompile=f=>{qe(f,!1),f.fragmentShader=f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=.6+.8*texture2D(uNz,vec2(vW.x+vW.z,vW.y*5.)*.11).r;`)};const u=c(t,e,h);u.castShadow=u.receiveShadow=!0,c(n,null,this.glass=new Le({color:16777215}))}makeMeadow(){const t=Pr,e=(l,c,h,u,f,d)=>{const g=$e(u),x=new Float32Array(c*4);for(let M=0;M<c;M++)x.set([g()*h,g()*h,g(),g()],M*4);const p=new ma;p.index=l.index;for(const M in l.attributes)p.setAttribute(M,l.attributes[M]);p.setAttribute("aG",new ui(x,4)),p.instanceCount=c;const m=new Oe({vertexColors:!0,side:Te,roughness:.85,envMapIntensity:0});m.onBeforeCompile=M=>{qe(M,!1),M.uniforms.uTime=hn.uTime,M.uniforms.uAt=this.at,M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aG; uniform float uTime; uniform vec2 uAt; varying vec3 vTint; ${Wi}`).replace("#include <beginnormal_vertex>",`vec2 wp=aG.xy+${h}.*floor((uAt-aG.xy)/${h}.+.5); vec4 mm=texture2D(uVM,vuv(wp)), nt=texture2D(uVN,vuv(wp)), q1=texture2D(uNz,wp*.0047), q2=texture2D(uNz,wp.yx*.041); float hg=texture2D(uVH,vuv(wp)).r, dc=distance(wp,uCam.xz), rd=nt.z*51.; float sz=step(.3,mm.b)*smoothstep(7.4,9.5,rd+aG.z)*smoothstep(1.2,2.,hg)*(1.-smoothstep(${(h*.36).toFixed(1)},${(h*.5).toFixed(1)},distance(wp,uAt))); ${f}
          float ca=cos(aG.w*6.283), sa=sin(aG.w*6.283); vec3 lp=position; lp.xz=mat2(ca,sa,-sa,ca)*lp.xz; vec3 objectNormal=normalize(vec3(0.,1.,0.)+.35*vec3(ca,0.,sa));`).replace("#include <begin_vertex>",`float wv=sin(uTime*1.7+wp.x*.35+wp.y*.22)*.5+sin(uTime*3.3+wp.x*1.1-wp.y*.7)*.22; lp.xz+=vec2(.8,-.45)*wv*.22*lp.y*lp.y*${d.toFixed(1)}; vec3 transformed=sz<.02?vec3(0.,-99.,0.):vec3(wp.x,hg,wp.y)+lp*sz;`).replace(/vW=\(modelMatrix\*wp4\)\.xyz;/,"vW=transformed;"),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTint;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=vTint;`).replace("float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;","float faceDirection=1.;").replace("#include <lights_fragment_end>",Eh(d>1.5?2.6:1.5))};const v=new oe(p,m);return v.frustumCulled=!1,v.receiveShadow=!0,this.scene.add(v),this.noReflect.push(v),v},n=$e(5),i=[],r=[],a=[];for(let l=0;l<11;l++){const c=n()*6.283,h=Math.sqrt(n())*.46,u=Math.cos(c)*h,f=Math.sin(c)*h,d=.3+n()*.42,g=.024+n()*.015,x=n()*6.283,p=Math.cos(x),m=Math.sin(x),v=.1+n()*.2,M=i.length/3;for(const[_,w,S]of[[0,1,0],[.55,.8,.32]])for(const E of[-1,1]){i.push(u-m*g*w*E+p*v*S,d*_,f+p*g*w*E+m*v*S);const y=.4+_*1.05;r.push(y,y,y)}i.push(u+p*v,d,f+m*v),r.push(1.75,1.6,1.2),a.push(M,M+1,M+2,M+1,M+3,M+2,M+2,M+3,M+4)}const o=(l,c,h)=>{const u=new xe;return u.setAttribute("position",new ne(l,3)),u.setAttribute("normal",new ne(l.map((f,d)=>d%3===1?1:0),3)),u.setAttribute("color",new ne(c,3)),u.setIndex(h),u};this.tufts=t?4500:16e3,this.grass=e(o(i,r,a),this.tufts,84,8,"sz*=(.55+.75*aG.z)*mix(1.,1.6,smoothstep(8.,40.,dc))*(1.-.55*mm.a)*smoothstep(.2,.42,q2.r+.1); vTint=mix(vec3(.075,.118,.024),vec3(.215,.2,.062),clamp(q1.g*.9+(q2.r-.3)*.7,0.,1.))*(.85+.3*aG.w);",1);{const l=[],c=[],h=[],u=[.12,.2,.05];l.push(-.008,0,0,.008,0,0,.008,.5,0,-.008,.5,0);for(let g=0;g<4;g++)c.push(...u.map(x=>-x));h.push(0,1,2,0,2,3);for(let g=0;g<6;g++){const x=g*1.0472,p=Math.cos(x),m=Math.sin(x),v=l.length/3;l.push(0,.5,0,p*.055-m*.038,.535,m*.055+p*.038,p*.115,.55,m*.115,p*.055+m*.038,.535,m*.055-p*.038),c.push(.55,.5,.3,1,1,1,1.15,1.15,1.15,1,1,1),h.push(v,v+1,v+2,v,v+2,v+3)}this.flowers=e(o(l,c,h),t?900:3200,80,21,"float pt=texture2D(uNz,wp*.021+.3).r; sz*=(.75+.6*aG.z)*step(.5,pt+aG.w*.08)*(1.-mm.a)*mix(1.,1.7,smoothstep(8.,40.,dc)); float hu=fract(aG.z*7.13+floor(pt*9.)*.31); vTint=hu<.34?vec3(.72,.05,.022):hu<.58?vec3(.86,.56,.05):hu<.8?vec3(.40,.17,.66):vec3(.86,.82,.74);",2);const f=this.flowers.material,d=f.onBeforeCompile;f.onBeforeCompile=(g,x)=>{d.call(f,g,x),g.fragmentShader=g.fragmentShader.replace("diffuseColor.rgb*=vTint;","if(vColor.g<0.) diffuseColor.rgb=vec3(.10,.17,.04); else diffuseColor.rgb*=vTint;")}}}at={value:new Bt};chart(){const t=this.map.bounds,e=1.5,n=document.createElement("canvas");n.width=Math.ceil((t.x1-t.x0)/e),n.height=Math.ceil((t.z1-t.z0)/e);const i=n.getContext("2d"),r=Math.ceil(n.width/6),a=Math.ceil(n.height/6),o=document.createElement("canvas");o.width=r,o.height=a;const l=o.getContext("2d"),c=l.createImageData(r,a);for(let h=0;h<a;h++)for(let u=0;u<r;u++){const f=this.land(t.x0+u*6*e,t.z0+h*6*e),d=(h*r+u)*4,g=de(f/260);c.data.set(f<0?[70,150,210,255]:[60+g*170,95+g*130,70+g*160,255],d)}l.putImageData(c,0,0),i.drawImage(o,0,0,n.width,n.height),i.strokeStyle="#fff",i.lineWidth=9,i.lineJoin="round",i.beginPath();for(let h=0;h<this.head.route.length/3;h++)i.lineTo((this.rx(h)-t.x0)/e,(this.rz(h)-t.z0)/e);i.closePath(),i.stroke(),this.mapCanvas=n}setDay(t){this.day=t,this.goal=t?0:1,this.first&&(this.first=!1,this.tod=this.goal,this.apply(this.tod),this.onTime(this.tod,!1))}apply(t){const e=(c,h)=>{const[u,f,d]=qx[c],g=Xn(0,.5,t),x=Xn(.5,1,t);return h.setRGB(fe(fe(u[0],f[0],g),d[0],x),fe(fe(u[1],f[1],g),d[1],x),fe(fe(u[2],f[2],g),d[2],x))},n=fe(13.2,-8,Math.min(1,t/.86))*wh,[i,r]=this.head.sun,a=t>.6;e("zen",Pe.uZen.value),e("hor",Pe.uHor.value),e("anti",Pe.uAnti.value),e("glow",Pe.uGlow.value),e("amb",Pe.uAmb.value),Pe.uSunD.value.set(i*Math.cos(n),Math.sin(n),r*Math.cos(n)).normalize(),Pe.uSunT.value=Math.tan(n),Pe.uSunOn.value=a?0:1,Pe.uNight.value=t;const o=Pe.uSunC.value;a?o.setRGB(.5,.66,1).multiplyScalar(1.15*Xn(.6,.95,t)):o.setRGB(1,fe(.69,.34,Xn(0,.5,t)),fe(.4,.11,Xn(0,.5,t))).multiplyScalar(fe(8.2,3.6,Xn(0,.45,t))*(1-Xn(.46,.56,t))),this.sun.color.copy(o),this.sun.intensity=1,this.hemi.color.copy(Pe.uAmb.value).multiplyScalar(Math.PI*.72),e("gnd",this.hemi.groundColor).multiplyScalar(Math.PI*.72),this.hemi.intensity=1;const l=Xn(.25,.75,t);this.glass?.color.setRGB(fe(.09,4.6,l),fe(.1,2.5,l),fe(.12,.85,l)),this.refl?.color.setRGB(fe(.7,2.6,l),fe(.62,1.9,l),fe(.5,.9,l)),this.smoke.mesh.material.uniforms.uC.value.setScalar(fe(.5,.05,l))}xa=new B;ya=new B;za=new B;tp=new B;beat=0;puff=0;tm=new he;te=new Vn;tq=new di;update(t,e,n){hn.uTime.value=e;const i=t.position;if(this.tod!==this.goal&&n>0){const g=Math.sign(this.goal-this.tod);this.tod=de(this.tod+g*n/9),(g>0&&this.tod>.999||g<0&&this.tod<.001)&&(this.tod=this.goal),this.apply(this.tod),this.onTime(this.tod,this.tod!==this.goal)}this.dome.position.copy(i),Pe.uCam.value.copy(i);const r=t.getWorldDirection(this.tp),a=Math.hypot(r.x,r.z)||1,o=r.x/a,l=r.z/a;this.at.value.set(i.x+o*34,i.z+l*34);{const g=Math.atan(Math.tan(t.fov*wh/2)*t.aspect)+.12,x=Math.cos(g),p=Math.sin(g);this.wedge=[o*p-l*x,l*p+o*x,o*p+l*x,l*p-o*x],this.patches=0,this.pick(i,-ii/2,-ii/2,ii,6),this.nodeA.needsUpdate=!0,this.terrain.geometry.instanceCount=this.patches}{const g=Pe.uSunOn.value?Pe.uSunD.value:Pe.uMoonD.value,x=this.za.copy(g);x.y<.03&&x.setY(.03).normalize();const p=this.xa.set(x.z,0,-x.x).normalize(),m=this.ya.crossVectors(x,p),v=i.x+o*62,M=i.z+l*62,_=this.land(v,M),w=210/2048,S=Math.round((v*p.x+M*p.z)/w)*w,E=Math.round((v*m.x+_*m.y+M*m.z)/w)*w,y=v*x.x+_*x.y+M*x.z;this.sun.target.position.set(0,0,0).addScaledVector(p,S).addScaledVector(m,E).addScaledVector(x,y),this.sun.position.copy(this.sun.target.position).addScaledVector(x,330),this.sun.target.updateMatrixWorld()}if((this.puff-=n)<0&&n>0){this.puff=.16;const g=this.head.huts,x=Math.floor(Math.random()*g.length),[p,m,v,M]=g[x];if(Math.hypot(p-i.x,m-i.z)<420){const _=Math.cos(v),w=Math.sin(v);this.smoke.emit(p+(2.1*_-1.1*w)*M,this.land(p,m)+7.3*M,m+(-1.1*_-2.1*w)*M,.7,1.1,-.3,5.5,1.1)}}if(n>0&&this.smoke.step(n),this.beat++%4)return;const c=[0,0];let h=0,u=this.TP;const f=i.x+o*62+Pe.uSunD.value.x*30,d=i.z+l*62+Pe.uSunD.value.z*30;for(let g=-2;g<=2;g++)for(let x=-2;x<=2;x++)for(const p of this.cells2.get(this.key(i.x+g*128,i.z+x*128,128))||[]){const m=u[p*4],v=u[p*4+1],M=u[p*4+2],_=u[p*4+3]<0?1:0,w=Math.abs(u[p*4+3]),S=Math.hypot(m-i.x,v-i.y,M-i.z),E=S<97&&(m-i.x)*o+(M-i.z)*l>-14,y=h<900&&Math.hypot(m-f,M-d)<150;!E&&!y||(this.tm.compose(this.tp.set(m,v,M),this.tq.setFromEuler(this.te.set(0,this.TR[p*4+3]/200,0)),this.xa.set(w,w,w)),E&&c[_]<420&&this.near[_].setMatrixAt(c[_]++,this.tm),y&&(_&&this.tm.scale(this.xa.set(1.25,.78,1.25)),this.cast.setMatrixAt(h++,this.tm)))}this.near.forEach((g,x)=>{g.count=c[x],g.instanceMatrix.needsUpdate=!0}),this.cast.count=h,this.cast.instanceMatrix.needsUpdate=!0}}const $x={march:`varying vec2 vUv; uniform sampler2D tDepth; uniform mat4 uInv,uWorld; uniform vec3 uSunD,uSunC,uMoonD,uAmb,uHor,uAnti,uZen; uniform float uTime; ${Wi}
  float dens(vec3 p){ float e=length(p.xz/vec2(${(505*1.12).toFixed(1)},${(318*1.16).toFixed(1)})), lk=smoothstep(1.45,.72,e), y=max(p.y,0.); float n=texture2D(uNz,p.xz*.0042+vec2(uTime*.0016,p.y*.004)).r*.62+texture2D(uNz,p.xz*.0135-vec2(uTime*.0024,p.y*.011)).r*.38; n=smoothstep(.36,.66,n); return .000075*exp(-y/260.)+lk*exp(-y/7.)*(.0008+.0095*n)+.00055*exp(-y/24.)*n; }
  void main(){ float z=texture2D(tDepth,vUv).r; vec4 q=uInv*vec4(vUv*2.-1.,z*2.-1.,1.); vec3 v=q.xyz/q.w; float D=min(length(v),z>.99999?3200.:3800.); vec3 d=normalize((uWorld*vec4(normalize(v),0.)).xyz); float j=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))); vec3 L=mix(uSunD,uMoonD,step(uSunOn,.5)); float c=dot(d,L), ph=.06+.036/pow(1.30-1.1*c,1.5); float az=dot(normalize(d.xz+1e-5),normalize(uSunD.xz))*.5+.5; vec3 am=mix(uAnti,uHor,smoothstep(.2,1.,az))*.62+uAmb*.3; vec3 S=vec3(0.); float T=1., a=0.;
    for(int i=0;i<16;i++){ float k=(float(i)+j)/16., b=D*k*k, s=b-a; a=b; if(s<.01) continue; vec3 p=uCam+d*(b-s*.5); float e=1.-exp(-dens(p)*s), hz=texture2D(uVM,vuv(p.xz)).r-max(p.y-6.,0.)/420.; float sh=mix(.5,smoothstep(hz-.02,hz+.05,uSunT),uSunOn); S+=T*e*(am+uSunC*sh*ph); T*=1.-e; } float r=1.-exp(-.000085*max(D-a,0.)); S+=T*r*am; T*=1.-r; gl_FragColor=vec4(S,T); }`,join:`varying vec2 vUv; uniform sampler2D tColor,tFog,tDepth; uniform vec2 uLow; uniform float uFogOn; float lin(float z){ return 1./(1.0000652-z); }
  void main(){ vec3 c=texture2D(tColor,vUv).rgb; if(uFogOn<.5){ gl_FragColor=vec4(c,1.); return; } float z=lin(texture2D(tDepth,vUv).r); vec4 s=vec4(0.); float w=0.; vec2 g=vUv/uLow-.5, f=fract(g), o=(floor(g)+.5)*uLow; for(int i=0;i<3;i++) for(int j=0;j<3;j++){ vec2 u=o+vec2(float(i)-.5,float(j)-.5)*uLow; float zz=lin(texture2D(tDepth,u).r), k=1./(1e-3+abs(zz-z)/z)*exp(-1.1*dot(vec2(float(i)-.5,float(j)-.5)-f+.0,vec2(float(i)-.5,float(j)-.5)-f)); s+=texture2D(tFog,u)*k; w+=k; } s/=w; gl_FragColor=vec4(c*s.a+s.rgb,1.); }`};document.body.classList.toggle("touch",Pr);const ae=s=>document.getElementById(s),Sn=(s,t)=>{ae(s).hidden=!t},cr=async(s,t)=>{ae("bar").style.width=s+"%",ae("loadmsg").textContent=t,await new Promise(e=>setTimeout(e,16))},hr=Pr,es=new URLSearchParams(location.search),Yx=es.get("stage")||(()=>{try{return localStorage.getItem("satti-stage")}catch{return null}})(),Po=Yx==="valley",dn=new Kg({canvas:ae("gl"),powerPreference:"high-performance",antialias:!1});dn.info.autoReset=!1;dn.toneMapping=Zn;dn.shadowMap.enabled=!0;dn.shadowMap.type=pr;let On=Math.min(devicePixelRatio,1.25);const Ee=new Pn(60,1,.3,4600);class Zx{constructor(t,e,n,i="SATTI 01"){this.spec=t,this.geos=n,this.mat=Kl(t,hn,qe),this.mat.color.setHex(e),this.body=new oe(n.b,this.mat),this.body.castShadow=this.body.receiveShadow=!0,this.tilt.add(this.body),this.root.add(this.tilt);const r=Math.max(...t.w.map(a=>a[1]));for(const a of[t.wf,t.wr])for(const o of[-1,1]){const l=new qi,c=new oe(n.w,this.mat);c.castShadow=!0,o<0&&(l.scale.x=-1),l.position.set(o*n.x[a===t.wf?0:1],t.R,a),l.add(c),this.rims.push(c),this.wheels.push(l),this.root.add(l)}{const a=new oe(Kx,Jx(i));a.rotation.y=Math.PI,a.position.set(0,n.plate[0],n.plate[1]),this.tilt.add(a)}this.shadow=new oe(new He(r*2+1.1,t.L+1.1).rotateX(-Math.PI/2),zu),this.shadow.position.y=.03,this.shadow.renderOrder=-3,this.root.add(this.shadow)}spec;geos;root=new qi;tilt=new qi;wheels=[];mat;shadow;body;rims=[];lod(t){const e=this.geos;this.body.geometry=t?e.b1:e.b;for(const n of this.rims)n.geometry=t?e.w1:e.w}sync(t){this.root.position.set(t.x,t.y,t.z),this.root.rotation.set(t.gx,t.h,t.gz,"YXZ"),this.tilt.rotation.set(t.pitch,0,t.roll),this.wheels.forEach((e,n)=>{e.rotation.y=n<2?-t.steer*.42:0,e.children[0].rotation.x=t.spin}),this.mat.userData.uBrake.value=t.braking?1:0}}const Kx=new He(.46,.115),Ph=new Map,Jx=s=>{const t=Ph.get(s);if(t)return t;const e=document.createElement("canvas");e.width=512,e.height=128;const n=e.getContext("2d");n.fillStyle="#e9e9e4",n.fillRect(0,0,512,128),n.strokeStyle="#15171a",n.lineWidth=6,n.strokeRect(8,8,496,112),n.fillStyle="#15171a",n.font='700 84px "Arial Narrow",Arial,sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(s,256,68,460);const i=new fn(e);i.colorSpace=Re,i.anisotropy=8;const r=new Oe({map:i,emissiveMap:i,emissive:16777215,emissiveIntensity:.16,roughness:.45});return Ph.set(s,r),r},zu=new Ae({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vU; void main(){ vU=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 vU; void main(){ vec2 d=smoothstep(1.,.55,abs(vU)); gl_FragColor=vec4(0.,0.,0.,d.x*d.y*.95); }"});function Qx(s,t,e){const n=[0,1,0,3,1,0,0,3,1,0],i=90,r=260,a=s.bays.map(([h,u,f],d)=>({k:n[d%10],n:d,x:h,z:u,m:new he().makeRotationY(f+Math.sin(d*7.3)*.03).setPosition(h+Math.sin(d*3.1)*.12,.03,u+Math.sin(d*5.7)*.25),h:f})),o=new Kt;for(const h of a){const u=Math.sin(h.h),f=Math.cos(h.h);s.post(h.x-u,h.z-f,.95),s.post(h.x+u,h.z+f,.95)}const l=[0,1,3].map(h=>{const u=t[h][1],f=new xe;for(const p in u.attributes)p!=="aBrake"&&f.setAttribute(p,u.attributes[p]);f.setIndex(u.index);const d=new ui(new Float32Array(i*3),3);f.setAttribute("aBrake",d);const g=Kl(xa[h],hn,qe,!0,t[h][2]);g.color.setHex(16777215),g.userData.uHead.value=0;const x=new Ye(f,g,i);return x.setColorAt(0,o),x.count=0,x.frustumCulled=!1,x.castShadow=x.receiveShadow=!0,s.scene.add(x),{k:h,m:x,br:d}});let c=0;return h=>{if(c++%10)return;const u=a.filter(f=>Math.hypot(f.x-h.position.x,f.z-h.position.z)<r).sort((f,d)=>Math.hypot(f.x-h.position.x,f.z-h.position.z)-Math.hypot(d.x-h.position.x,d.z-h.position.z));for(const{k:f,m:d,br:g}of l){let x=0;for(const p of u)p.k!==f||x>=i||(d.setMatrixAt(x,p.m),d.setColorAt(x,o.setHex(e[p.n*3%8])),g.setXYZ(x++,-.19,0,p.n));d.count=x,d.instanceMatrix.needsUpdate=g.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0)}}}async function jx(){await cr(12,Po?"Shaping the mountains":"Reading the street map");const s=Po?await _r.load(dn):null,[t,e]=s?[s.map,new un]:await Promise.all([fetch(xr+"map.json").then(R=>R.json()),new du().loadAsync(xr+"ground.webp")]),n=t,i=s??new Fu(n,dn),r=i.scene,a=(R,U)=>i.ground?.(R,U)??0;if(await cr(30,s?"Planting the forest":"Raising the Centaurus"),await i.build(e),s&&(dn.shadowMap.autoUpdate=!1),await cr(60,"Polishing the cars"),!s){const R=new Hs,U=(yt,Tt,Dt,Qt,Gt,Nt,le)=>{const jt=new oe(new He(Dt,Qt),new Le({color:new Kt(yt).multiplyScalar(Tt),side:Te}));jt.position.set(Gt,Nt,le),jt.lookAt(0,0,0),R.add(jt)};R.background=new Kt(725798),U(657932,1,60,60,0,-4,0);for(let yt=0;yt<9;yt++)U(16756832,20,1,.35,-7,7,-24+yt*6),U(16756832,20,1,.35,7,7,-24+yt*6);const rt=(yt,Tt,Dt,Qt,Gt)=>{const Nt=new oe(new He(Gt,13),new Le({map:nx(yt),color:new Kt(2.4,2.4,2.4)}));Nt.position.set(Tt,4.6,Dt),Nt.rotation.y=Qt,R.add(Nt)};rt(3,-17,0,Math.PI/2,76),rt(4,17,0,-Math.PI/2,76),rt(5,0,-38,0,36),rt(6,0,38,Math.PI,36);const et=(yt,Tt,Dt,Qt,Gt,Nt,le,jt)=>{const ee=new oe(new xn(Dt,Qt,Gt),new Le({color:new Kt(yt).multiplyScalar(Tt)}));ee.position.set(Nt,le,jt),R.add(ee)};U(6256301,.3,50,24,0,24,6);for(const yt of[-1,1])et(11845852,1.1,.8,.2,60,yt*5.5,11,0),et(16758904,.55,.4,.9,80,yt*20,.2,0);et(16758904,.5,40,.8,.4,0,.2,34),et(8823008,.5,40,.8,.4,0,.2,-34);const ft=new Cr(dn);r.environment=ft.fromScene(R,0,.1,100,{size:512}).texture,r.environmentIntensity=.75}const o=s?s.environment(1):r.environment;let l=null;const c=()=>{if(l)return l;if(s)return l=s.environment(0);const R=new Hs,U=(ft,yt,Tt,Dt,Qt,Gt,Nt,le)=>{const jt=new oe(new xn(Tt,Dt,Qt),new Le({color:new Kt(ft).multiplyScalar(yt)}));jt.position.set(Gt,Nt,le),R.add(jt)};R.add(new oe(new ds(90,32,16),Nu({value:1},!0))),U(9407106,.62,170,.2,170,0,-1.4,0);const rt=[9,6,12,7,10,5,8,11];for(const ft of[-1,1])for(let yt=0;yt<8;yt++){const Tt=rt[(yt+(ft>0?3:0))%8];U([13287336,12104356,14209216,10985878][yt%4],ft<0?.55:1,8,Tt,8.6,ft*25,Tt/2-1,-34+yt*9.7);for(let Dt=0;Dt<Tt-2;Dt+=3)U(2898502,1,.3,1.3,7.4,ft*20.9,Dt+1,-34+yt*9.7);U(5008186,.7,2.4,2.6,2.4,ft*14,2.6,-30+yt*9.7)}return l=new Cr(dn).fromScene(R,0,.1,200,{size:512}).texture},[h,u]=await Promise.all([Promise.all(Bi.map(ox)),Promise.all(xa.map(lx))]),f=s?new mh(n.route,[-215,424],12.5,11):new mh(n.route,[-250,105]),d=new hx(i,xa,es.has("notraffic")?0:s?14:44);s&&(f.half=3.3);const g=[14672094,10725291,1842721,7214361,1781581,15329249,5001817,9274996],x=xa.map((R,U)=>[0,1].map(rt=>{const et=u[U][rt],ft=24,yt=Kl(R,hn,qe,!0,u[U][2]);yt.color.setHex(16777215),et.setAttribute("aBrake",new ui(new Float32Array(ft*3),3));const Tt=new Ye(et,yt,ft);return Tt.setColorAt(0,new Kt(1,1,1)),Tt.frustumCulled=!1,Tt.castShadow=Tt.receiveShadow=!0,r.add(Tt),Tt})),p=Qx(i,u,g),m=new Ye(new He(2.6,5.2).rotateX(-Math.PI/2),new Ae({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vU; void main(){ vU=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:zu.fragmentShader}),48);m.frustumCulled=!1,m.renderOrder=-3,r.add(m);const v=new Al(260,!1),M=new Al(220,!0),_=new vx,w=new Sx,S=new kx(R=>w.radio(R)),E=new _x;r.add(v.mesh,M.mesh,_.mesh),i.noReflect.push(M.mesh,_.mesh,m);const y=new Yd(15134719,260,90,.42,.75,1.6);r.add(y,y.target);const A=new us(2.6,15,40,1,!0).translate(0,-7.5,0).rotateX(-Math.PI/2),I=new Ye(A,new Ae({transparent:!0,depthWrite:!1,blending:wi,side:Te,vertexShader:"varying float vZ; varying vec3 vN,vV; void main(){ vZ=position.z/15.; mat4 m=viewMatrix*instanceMatrix; vec4 mv=m*vec4(position,1.); vN=mat3(m)*normal; vV=-mv.xyz; gl_Position=projectionMatrix*mv; }",fragmentShader:"varying float vZ; varying vec3 vN,vV; void main(){ float e=pow(clamp(abs(dot(normalize(vN+1e-5),normalize(vV))),0.,1.),2.); gl_FragColor=vec4(vec3(.8,.9,1.1)*e*pow(clamp(1.-vZ,0.,1.),2.2)*.08,1.); }"}),40);I.frustumCulled=!1,r.add(I),i.noReflect.push(I);const D=new oe(new He(4.6,7).rotateX(-Math.PI/2),new Ae({transparent:!0,depthWrite:!1,blending:wi,uniforms:{c:{value:new Kt(1681663)}},vertexShader:"varying vec2 vU; void main(){ vU=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 vU; uniform vec3 c; void main(){ float r=length(vU*vec2(1.,.92)); gl_FragColor=vec4(c*pow(smoothstep(1.,.2,r),2.)*.6,1.); }"}));D.renderOrder=-2,r.add(D),i.noReflect.push(D);const F=new Ye(new He(9,26).rotateX(-Math.PI/2).translate(0,0,13),new Ae({transparent:!0,depthWrite:!1,blending:Ih,blendSrc:Dh,blendDst:Lh,vertexShader:"varying vec2 vP; void main(){ vP=position.xz; gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 vP; void main(){ float z=vP.y, w=.45+.11*z, a=(vP.x-.6-.02*z)/w, b=(vP.x+.6+.02*z)/w; float k=(exp(-a*a)+exp(-b*b))*smoothstep(.2,3.5,z)*exp(-z*.085)*smoothstep(26.,18.,z)*smoothstep(4.5,3.4,abs(vP.x)); gl_FragColor=vec4(vec3(.92,1.,1.12)*min(k*2.6,2.),1.); }"}),40);F.frustumCulled=!1,F.renderOrder=-2,r.add(F),i.noReflect.push(F);const q=new oe(new us(.11,1.5,12,1,!0).translate(0,.75,0).rotateX(-Math.PI/2),new Le({color:new Kt(.35,.9,2.6),transparent:!0,blending:wi,depthWrite:!1,side:Te})),nt=q.clone();r.add(q,nt);const X=11;{const[R,U]=f.at(X),rt=f.dir(X),et=new qi,ft=new Oe({color:2303790,roughness:.5,metalness:.6}),yt=8.6;ft.onBeforeCompile=jt=>qe(jt,!1);const Tt=(jt,ee,we,qt,Be,ye=ft)=>{const yn=new oe(new xn(jt,ee,we),ye);yn.position.set(qt,Be,0),et.add(yn)};Tt(.35,7,.35,-yt,3.5),Tt(.35,7,.35,yt,3.5),Tt(yt*2+.6,1.9,.3,0,7);const Dt=new Le({color:new Kt(4,.5,.35)});Tt(yt*2+.6,.1,.36,0,5.95,Dt),Tt(yt*2+.6,.1,.36,0,8.05,Dt);for(const jt of[0,Math.PI]){const ee=new oe(new He(15.6,1.9),new Le({map:Pu("SATTI  RACER","#ffd58a"),transparent:!0,color:new Kt(1.3,1.3,1.3)}));ee.rotation.y=jt,ee.position.set(0,7,jt?-.2:.2),et.add(ee)}const Qt=document.createElement("canvas");Qt.width=256,Qt.height=32;const Gt=Qt.getContext("2d");for(let jt=0;jt<32;jt++)for(let ee=0;ee<4;ee++)Gt.fillStyle=(jt+ee)%2?"#d8d8d2":"#0c0d10",Gt.fillRect(jt*8,ee*8,8,8);const Nt=new fn(Qt);Nt.colorSpace=Re,Nt.anisotropy=8;const le=new oe(new He(yt*2-1.4,2.1).rotateX(-Math.PI/2),new Oe({map:Nt,roughness:.4,transparent:!0,depthWrite:!1}));le.position.y=.03,le.renderOrder=-6,et.add(le),et.position.set(R,a(R,U),U),et.rotation.y=rt,r.add(et);for(const jt of[-1,1]){const ee=R+Math.cos(rt)*yt*jt,we=U-Math.sin(rt)*yt*jt,qt=i.key(ee,we);i.posts.set(qt,[...i.posts.get(qt)||[],ee,we,.35])}}{const R=document.createElement("canvas");R.width=R.height=128;const U=R.getContext("2d");U.fillStyle="#0d0f14",U.fillRect(0,0,128,128),U.fillStyle="#ffb42e";for(const Dt of[6,62])U.beginPath(),U.moveTo(Dt,14),U.lineTo(Dt+26,14),U.lineTo(Dt+58,64),U.lineTo(Dt+26,114),U.lineTo(Dt,114),U.lineTo(Dt+32,64),U.fill();const rt=new fn(R);rt.colorSpace=Re;const et=[],ft=new B;let yt=-99;for(let Dt=0;Dt<f.n;Dt++){const Qt=Si(f.dir(Dt+4),f.dir(Dt-4));if(Math.abs(Qt)<.55||f.S[Dt]-yt<9)continue;const Gt=f.dir(Dt),Nt=Qt>0?-1:1,[le,jt]=f.at(Dt);for(let ee=9;ee<20;ee+=1){const we=le+Math.cos(Gt)*ee*Nt,qt=jt-Math.sin(Gt)*ee*Nt;if(i.onRoad(we,qt))continue;yt=f.S[Dt];const Be=f.dir(Dt-3)+Math.PI;et.push(new he().compose(ft.set(we,a(we,qt)+1.35,qt),new di().setFromAxisAngle(new B(0,1,0),Be),new B(Qt>0?-1.9:1.9,1.9,1.9)));break}}const Tt=new Ye(new He(1,1),new Le({map:rt,side:Te,color:new Kt(1.7,1.7,1.7)}),Math.max(1,et.length));et.forEach((Dt,Qt)=>Tt.setMatrixAt(Qt,Dt)),Tt.count=et.length,Tt.frustumCulled=!1,r.add(Tt)}await cr(80,"Tuning the lights");const J=new bx(dn,r,Ee,s?{...$x,u:Pe}:void 0),k={x:0,y:0,r:0},dt=()=>{const R=innerWidth,U=innerHeight;if(R>760&&U>520&&R>U){k.r=0;return}const rt=et=>document.querySelector(et).getBoundingClientRect();if(R>U){const et=rt(".pick").right,ft=rt(".side").left;k.x=R/2-(et+ft)/2,k.y=-U*.06,k.r=14}else{const et=rt("#menu header").bottom,ft=rt(".pick").top;k.x=0,k.y=U/2-(et+ft)/2,k.r=de(15.5*(.46/(R/U)),8,17)}},gt=()=>{const R=innerWidth,U=innerHeight;dn.setPixelRatio(On),dn.setSize(R,U,!1),Ee.aspect=R/U,Ee.updateProjectionMatrix(),J.size(R,U,On),E.size(R*On,U*On,hr?.3:.42),ae("menu").hidden||dt()};addEventListener("resize",()=>{gt(),St=!0});let St=!1,Rt=!1;gt(),i.reflect.value=E.rt.texture;let It="menu",$t=!1,At=0,zt=0,ht=0,mt=0,Pt=1;const Ot=[13633036,13817822,15906565,736556,1327304,1316121],Zt=Bi.map(R=>R.color);let ut=new va(Bi[0],"You"),re=[],Yt=[ut];const wt=["Bilal","Hamza","Ayesha","Usman","Zoya"],Lt=(R,U,rt)=>{const[et,ft]=f.at(R),yt=f.dir(R);rt.x=et+Math.cos(yt)*U,rt.z=ft-Math.sin(yt)*U,rt.h=yt,rt.vx=rt.vz=rt.steer=rt.yawRate=rt.slip=rt.y=0,rt.idx=R,rt.onDeck=!1,rt.gx=rt.gz=0,rt.stand(i,9)},Ut=R=>{re.forEach(U=>{r.remove(U.root),U.mat.dispose()}),ut=new va(Bi[At],"You"),Yt=[ut];for(let U=0;U<R;U++){const rt=new va(Bi[(At+1+U)%4],wt[U]);rt.skill=.96-U*.075,rt.lane=U%2?2.2:-2.2,Yt.push(rt)}re=Yt.map((U,rt)=>new Zx(U.spec,rt?[1327304,15906565,8003504,15330802,16734738][rt-1]:Zt[At],h[Bi.indexOf(U.spec)],rt?`${U.name.toUpperCase()} 0${rt+1}`:"SATTI 01")),re.forEach(U=>r.add(U.root)),vt(),Yt.forEach((U,rt)=>Lt(R?rt*2-2:0,R?rt%2?2.4:-2.4:0,U)),Yt.forEach(U=>{f.track(U),U.done=0}),D.material.uniforms.c.value.setHex([16719926,16738842,1681663,1237130][At])},Ht={i:3,h:.18,a:.95},Wt=()=>{clearTimeout(Y),It="menu",Ut(0),s?(Lt(Ht.i,0,ut),ut.h=Ht.h,ut.stand(i,9)):(Lt(6,0,ut),ut.h=-2.15),d.cars.forEach(R=>R.road=-1),["hud","end","paused","touch","tools"].forEach(R=>Sn(R,!1)),Sn("menu",!0),G(),dt(),w.frame(0,1,0,0,!1,!1)},G=()=>{const R=Bi[At];ae("cname").textContent=R.name,ae("ckind").textContent=R.kind,ae("cstats").innerHTML=["Top speed","Power","Grip"].map((U,rt)=>`<dt>${U}</dt><dd><i style="width:${R.stats[rt]*100}%"></i></dd>`).join(""),ae("paints").innerHTML="",["Red","White","Yellow","Green","Blue","Black"].forEach((U,rt)=>{const et=document.createElement("button");et.style.background="#"+Ot[rt].toString(16).padStart(6,"0"),et.setAttribute("aria-label",U),et.setAttribute("aria-pressed",String(Zt[At]===Ot[rt])),et.onclick=()=>{Zt[At]=Ot[rt],re[0].mat.color.setHex(Ot[rt]),G()},ae("paints").append(et)})};let Y=0,W=!1;const vt=(R=s?s.tod<.42:W)=>{re.forEach(U=>U.mat.userData.uHead.value=R?.22:1),x.forEach(U=>U.forEach(rt=>rt.material.userData.uHead.value=R?.08:1))},z=R=>{r.environment=R?c():o,r.environmentIntensity=s?R?.8:1.1:R?.62:.75,y.intensity=R?0:s?1500:260,s&&(y.angle=.5,y.distance=130),F.visible=!R,at(),vt(R),M.mesh.material.uniforms.uC.value.setScalar(R?s?.42:.72:s?.08:.32)};let tt=null;s&&(s.onTime=(R,U)=>{J.setTime(R);const rt=R>.42;rt!==tt&&(tt=rt,z(!rt),document.body.classList.toggle("day",!rt)),ae("when").textContent=U?W?"The sun comes up over the valley":"The sun goes down over the valley":W?"A mountain valley, golden hour":"A mountain valley, after dark"});const bt=(R,U=!0)=>{W=R,i.setDay(R),s||(J.setDay(R),z(R),document.body.classList.toggle("day",R),ae("when").textContent=R?"Islamabad, on a clear afternoon":"Islamabad, after midnight");for(const rt of["mday","bday"])ae(rt).textContent=R?rt==="mday"?"Switch to night":"Night":rt==="mday"?"Switch to day":"Day";if(U)try{localStorage.setItem("satti-time",R?"day":"night")}catch{}};for(const[R,U]of[["scity","city"],["svalley","valley"]]){const rt=ae(R),et=U==="valley"===Po;rt.setAttribute("aria-pressed",String(et)),rt.onclick=()=>{if(et)return;try{localStorage.setItem("satti-stage",U)}catch{}const ft=new URL(location.href);ft.searchParams.has("stage")&&ft.searchParams.set("stage",U),location.assign(ft.href),!ft.search&&!ft.hash&&location.reload()}}ae("mday").onclick=()=>bt(!W),ae("bday").onclick=()=>{bt(!W),ae("bday").blur()};const T=R=>{At=(At+R+4)%4,Wt()};ae("prev").onclick=()=>T(-1),ae("next").onclick=()=>T(1);const b=R=>{clearTimeout(Y),w.start(),Sn("menu",!1),Sn("end",!1),Sn("paused",!1),Sn("hud",!0),Sn("tools",!0),Sn("touch",hr),Ut(R?5:0),mt=0,It=R?"count":"roam",ht=3.6,$t=!1,Sn("pos",R),Sn("prog",R),Jt=!0,lt(""),document.activeElement?.blur()};ae("race").onclick=()=>b(!0),ae("roam").onclick=()=>b(!1),ae("again").onclick=()=>b(!0),ae("tomenu").onclick=Wt,ae("quit").onclick=()=>{$t=!1,w.pause(!1),S.hold(!1),Wt()};const C=R=>{It==="menu"||It==="end"||($t=R,K.clear(),Sn("paused",R),w.pause(R),S.hold(R),R&&ae("resume").focus())};ae("resume").onclick=()=>C(!1),ae("bpause").onclick=()=>C(!0),document.addEventListener("visibilitychange",()=>document.hidden&&C(!0));const N=(R,U)=>ae(R).onclick=()=>{w.set(U,!w[U]),ae(R).setAttribute("aria-pressed",String(U==="muted"?!w.muted:w.music)),U==="muted"&&S.mute(w.muted),ae(R).blur()};N("bmute","muted"),N("bmus","music"),ae("pcam").onclick=()=>{zt=(zt+1)%3,C(!1)},ae("pfix").onclick=()=>{It!=="count"&&Ft(),C(!1)},ae("pmus").onclick=()=>{ae("bmus").click(),ae("pmus").setAttribute("aria-pressed",String(w.music))},xr.startsWith("/labs")&&(ae("home").hidden=!1);const O=ae("mfull");hr&&document.fullscreenEnabled&&(O.hidden=!1,O.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():(await document.documentElement.requestFullscreen({navigationUI:"hide"}),await screen.orientation.lock?.("landscape"))}catch{}},document.addEventListener("fullscreenchange",()=>{O.textContent=document.fullscreenElement?"Leave full screen":"Full screen"})),dn.domElement.addEventListener("webglcontextlost",R=>{R.preventDefault(),$t=!0,w.pause(!0),S.hold(!0),Sn("lost",!0)}),ae("reload").onclick=()=>location.reload();let it=0;const lt=(R,U=!1,rt=1.4)=>{ae("msg").textContent=R,ae("msg").className=U?"small":"",it=rt},V=new Set,K=new Set;addEventListener("keydown",R=>{if(R.repeat){It!=="menu"&&/Arrow|Space/.test(R.code)&&R.preventDefault();return}if(R.code==="KeyT"&&bt(!W),It==="menu"){R.code==="ArrowLeft"&&T(-1),R.code==="ArrowRight"&&T(1);return}V.add(R.code),/Arrow|Space/.test(R.code)&&!$t&&R.preventDefault(),R.code==="KeyC"&&(zt=(zt+1)%3),R.code==="KeyR"&&Ft(),R.code==="KeyN"&&S.next(),R.code==="KeyM"&&S.toggle(),R.code==="Escape"&&C(!$t),R.code==="KeyP"&&ct()}),addEventListener("keyup",R=>V.delete(R.code)),addEventListener("blur",()=>V.clear());{const R=ae("steer"),U=ft=>{const yt=R.getBoundingClientRect(),Tt=ft.clientX<yt.left+yt.width/2;K.delete(Tt?"right":"left"),K.add(Tt?"left":"right");for(const Dt of R.children)Dt.classList.toggle("on",Dt.dataset.k===(Tt?"left":"right"))},rt=()=>{K.delete("left"),K.delete("right");for(const ft of R.children)ft.classList.remove("on")};let et=-1;R.onpointerdown=ft=>{et=ft.pointerId,R.setPointerCapture(et),U(ft)},R.onpointermove=ft=>{ft.pointerId===et&&U(ft)},R.onpointerup=R.onpointercancel=ft=>{ft.pointerId===et&&(et=-1,rt())},R.oncontextmenu=ft=>ft.preventDefault()}document.querySelectorAll("#pedals button").forEach(R=>{const U=R.dataset.k;R.onpointerdown=rt=>{R.setPointerCapture(rt.pointerId),K.add(U),R.classList.add("on")},R.onpointerup=R.onpointercancel=()=>{K.delete(U),R.classList.remove("on")},R.oncontextmenu=rt=>rt.preventDefault()});const xt=()=>{const R=(...yt)=>yt.some(Tt=>V.has(Tt)||K.has(Tt)),U=navigator.getGamepads?.()[0];let rt=(R("KeyD","ArrowRight","right")?1:0)-(R("KeyA","ArrowLeft","left")?1:0),et=R("KeyW","ArrowUp","gas")?1:0,ft=R("KeyS","ArrowDown","brake")?1:0;return U&&(Math.abs(U.axes[0])>.12&&(rt=U.axes[0]),et=Math.max(et,U.buttons[7]?.value||0),ft=Math.max(ft,U.buttons[6]?.value||0)),{steer:rt,gas:et,brake:ft,hand:R("Space","hand")||!!U?.buttons[0]?.pressed,nitro:R("ShiftLeft","ShiftRight","nitro")||!!U?.buttons[1]?.pressed}},Ft=()=>{if(It==="roam"){let R=[0,0],U=1e9,rt=0;for(const et of n.roads)if(et[0]<7&&!et[3])for(let ft=0;ft<et[5].length-1;ft++){const yt=n.nodes[et[5][ft]*2]/10,Tt=n.nodes[et[5][ft]*2+1]/10,Dt=Math.hypot(yt-ut.x,Tt-ut.z);Dt<U&&(U=Dt,R=[yt,Tt],rt=Math.atan2(n.nodes[et[5][ft+1]*2]/10-yt,n.nodes[et[5][ft+1]*2+1]/10-Tt))}ut.x=R[0],ut.z=R[1],ut.h=rt,ut.vx=ut.vz=0,ut.onDeck=!1}else H(ut)},H=R=>{const U=R.idx,rt=f.at(U)[0];Lt(U,0,R),R.onDeck=!s&&rt>64&&rt<745&&Math.abs(R.z-111)<4};let $=!1;const Q={mirror:!0,bloom:!0,grade:!0,beams:!0,bake:!0},at=()=>{hn.uBakeOn.value=Q.bake&&!W&&!s?1:0,i.roadU.uReflOn.value=Q.mirror&&(s||!W)?1:0,i.cones.visible=I.visible=Q.beams&&!(s?s.tod<.42:W)},ct=()=>{$=!$,Sn("tech",$)};ae("btech").onclick=()=>{ct(),ae("btech").blur()};const P=["Emissive bloom",()=>"half size",()=>J.bloom.enabled=Q.bloom=!Q.bloom,()=>Q.bloom],Z=["Colour grading",()=>"teal and amber",()=>{Q.grade=!Q.grade,J.grade.uniforms.uGrade.value=Q.grade?1:0},()=>Q.grade],j=["Planar reflection",()=>`${E.rt.width} x ${E.rt.height}`,()=>{Q.mirror=!Q.mirror,at()},()=>Q.mirror],Et=["Adaptive resolution",()=>`${On.toFixed(2)}x`],Ct=s?[["Displacement",()=>`${s.patches} ground patches`],["Procedural textures",()=>"rock, moss, snow"],["Alpha-cut foliage",()=>`${s.near[0].count+s.near[1].count} real trees`],["Billboard imposters",()=>`${s.head.trees.toLocaleString("en")} trees`],["Instancing",()=>`${s.tufts.toLocaleString("en")} grass tufts`,()=>s.grass.visible=s.flowers.visible=!s.grass.visible,()=>s.grass.visible],["Soft shadows",()=>"2048 px + mountain shade"],["Subsurface scattering",()=>"leaves, grass, petals"],j,["Animated normals",()=>"three moving layers"],["Volumetric fog",()=>`${J.fog.rt.width} x ${J.fog.rt.height}, 16 steps`,()=>J.fog.on.value=1-J.fog.on.value,()=>J.fog.on.value>0],P,Z,["Day to night",()=>`${Math.round(s.tod*100)}% night`,()=>bt(!W),()=>W],Et]:[["Procedural city fill",()=>"2,188 plots"],["Trees with cut-out leaves",()=>`${i.treesNear.count} of 9,129 near`],["House walls and gates",()=>`${i.yards.toLocaleString("en")} yards`],["Street furniture",()=>`${i.street.list.reduce((R,U)=>R+U.shown,0)} of ${i.street.list.reduce((R,U)=>R+U.n,0).toLocaleString("en")} drawn`],["Lawn grass",()=>`${i.street.count.tufts.toLocaleString("en")} tufts`],["Frustum culling",()=>`${i.stats.frustum} blocks`],["Occlusion culling",()=>`${i.stats.occluded} blocks`,()=>i.opt.occlusion=!i.opt.occlusion,()=>i.opt.occlusion],["Streets in one draw call",()=>`${n.roads.length} roads`],["Buildings in one batch",()=>`${n.bld.length} buildings`],["Level of detail",()=>`${i.treesNear.count} real trees`,()=>i.opt.lod=!i.opt.lod,()=>i.opt.lod],["Billboard imposters",()=>`${n.trees.length/4-i.treesNear.count} trees + skyline`],["Baked light and lamp map",()=>`${n.lamps.length/5} lamps`,()=>{Q.bake=!Q.bake,at()},()=>Q.bake],["Object pool",()=>`${v.live+M.live} of ${v.n+M.n} live`],["Mesh quantisation",()=>"16-bit walls"],["Trim sheet",()=>"1 picture, 16 strips"],["Tree shaking",()=>"build step"],["Audio synthesis",()=>"no sound files"],["Instanced street furniture",()=>`${i.poles.count} poles, ${i.bins.count} bins`],["PBR paint and asphalt",()=>"stones, cracks, dirt"],["Painted kerbs",()=>`${i.kerbCount.toLocaleString("en")} blocks`],j,P,["Volumetric light",()=>`${i.cones.count} cones`,()=>{Q.beams=!Q.beams,at()},()=>Q.beams],Z,["Sun and moving shadows",()=>W?"2048 px, follows the car":"by day only"],Et],st=ae("tlist"),kt=Ct.map(([R,,U,rt])=>{const et=document.createElement("li"),ft=document.createElement("b"),yt=document.createElement("span");if(ft.textContent=R,U){const Tt=document.createElement("button");Tt.textContent="On",Tt.setAttribute("aria-pressed","true"),Tt.setAttribute("aria-label",R),Tt.onclick=()=>{U(),Tt.textContent=rt()?"On":"Off",Tt.setAttribute("aria-pressed",String(rt())),Tt.blur()};const Dt=document.createElement("div");Dt.append(yt," ",Tt),et.append(ft,Dt)}else et.append(ft,yt);return st.append(et),yt});let Mt=performance.now(),Jt=!0,ie=60,se=0,De=0,Ke=0,An=0,sn=0,Qe=0;const In=new B,jn=new B,Ir=new he,mi=new Vn,Ks=new Kt,Fn=new B,Lr=ae("mini").getContext("2d"),ms=n.roads.map((R,U)=>[R,n.names[U]]).filter(([R,U])=>U&&R[0]<5),Dr=(R,U,rt)=>{const et=Math.sin(R.h),ft=Math.cos(R.h),yt=R.speed,Tt=Math.abs(R.slip);for(const Dt of[-1,1]){const Qt=R.x+et*R.spec.wr+ft*Dt*.8,Gt=R.z+ft*R.spec.wr-et*Dt*.8;_.add(U*2+(Dt>0?1:0),Qt,R.y,Gt,R.h,yt>6&&!R.rough?de(Tt*1.7-.25+(R.braking&&yt>20?.2:0)):0),Tt>.3&&yt>8&&Math.random()<rt*42&&M.emit(Qt,R.y+.25,Gt,R.vx*.25,.7,R.vz*.25,.9,1),R.rough&&yt>8&&Math.random()<rt*18&&M.emit(Qt,R.y+.2,Gt,R.vx*.2,.5,R.vz*.2,.7,.8)}if(R.hit>.12){U===0&&(w.crash(R.hit),An=Math.max(An,R.hit));for(let Dt=0;Dt<R.hit*16;Dt++)v.emit(R.x+(Math.random()-.5)*2+et,R.y+.5,R.z+(Math.random()-.5)*2+ft,R.vx*.5+(Math.random()-.5)*9,2+Math.random()*4,R.vz*.5+(Math.random()-.5)*9,.35+Math.random()*.4);R.hit=U===0?.11:.1}},Ci=()=>[...Yt].sort((R,U)=>R.done&&U.done?R.done-U.done:R.done?-1:U.done?1:U.prog-R.prog),Js=R=>`${Math.floor(R/60)}:${(R%60).toFixed(2).padStart(5,"0")}`,gs=(es.has("short")?700:f.len)+f.S[X];function Fa(R){mt+=R;const U=It==="race"||It==="roam"||It==="end";let rt=xt();if(It==="count"){const et=Math.ceil(ht-.6);ht-=R;const ft=Math.ceil(ht-.6);et!==ft&&ft>0&&ft<4&&(lt(String(ft),!1,1),w.beep(!1)),ht<=.6&&(It="race",mt=0,lt("GO"),w.beep(!0))}if((ut.done||es.has("auto"))&&(rt=gh(ut,f,[...Yt,...d.cars],ut,mt)),U){const et=Math.max(1,Math.ceil(R*119)),ft=R/et;for(let yt=0;yt<et;yt++){Yt.forEach((Tt,Dt)=>Tt.step(Dt?gh(Tt,f,[...Yt,...d.cars],ut,mt):rt,i,ft,Dt?.97:1));for(let Tt=0;Tt<Yt.length;Tt++){for(let Dt=Tt+1;Dt<Yt.length;Dt++)ph(Yt[Tt],Yt[Dt]);for(const Dt of d.cars)Dt.road>=0&&ph(Yt[Tt],Dt)}}}else Yt.forEach(et=>et.gas=rt.gas);v.floor=ut.y+.02,d.step(ut,R),Yt.forEach((et,ft)=>{s&&(et.y<-1||Math.max(Math.abs(et.x),Math.abs(et.z))>2350)&&(ft||lt(et.y<-1?"Too deep":"End of the valley",!0,1.2),It==="roam"?Ft():H(et));const yt=f.track(et);It==="race"&&!et.done&&et.prog>=gs&&(et.done=mt,ft||za()),!ft&&(It==="race"||It==="roam")&&!et.done&&(et.stuck=et.speed<1.5&&(et.gas>.3||et.braking)?et.stuck+R:0,et.stuck>3.2&&(et.stuck=0,lt("Back on the road",!0,1.2),Ft())),ft&&U&&!et.done&&(et.stuck=et.speed<3?et.stuck+R:0,(et.stuck>2.5||yt>22)&&(H(et),et.stuck=0)),Dr(et,ft,R)}),v.step(R),M.step(R),It==="race"&&ut.speed>8&&Math.cos(Si(ut.h,f.dir(ut.idx)))<-.4&&it<=0&&lt("Wrong way. Press R to reset",!0,.4)}const za=()=>{const R=Ci().indexOf(ut)+1;lt("FINISH",!1,2),clearTimeout(Y),Y=window.setTimeout(()=>{It==="race"&&(It="end",Sn("end",!0),Sn("touch",!1),ae("etitle").textContent=R===1?W?"You own the road":"You own the night":`You came ${["","","second","third","fourth","fifth","sixth"][R]}`,ae("elist").innerHTML=Ci().map((U,rt)=>`<li class="${U===ut?"me":""}"><span>${rt+1}. ${U.name}, ${U.spec.name}</span><span>${U.done?Js(U.done):"on the road"}</span></li>`).join(""),ae("again").focus())},2200)};function Ur(R,U){if(It==="menu"){const Gt=(s?Ht.a:-1.38)+Math.sin(U*.17)*.42,Nt=!k.r,le=k.r||6.6;{const jt=ut.x+Math.sin(Gt)*le,ee=ut.z+Math.cos(Gt)*le;Ee.position.set(jt,Math.max(ut.y,a(jt,ee))+(s?1.25:.95)+Math.sin(U*.2)*.2,ee)}jn.set(ut.x,ut.y+(Nt?1.75:.6),ut.z),Ee.up.set(0,1,0),Ee.lookAt(jn),Nt?Ee.setViewOffset(innerWidth,innerHeight,-innerWidth*.16,0,innerWidth,innerHeight):Ee.setViewOffset(innerWidth,innerHeight,k.x,k.y,innerWidth,innerHeight),Ee.fov!==42&&(Ee.fov=42,Ee.updateProjectionMatrix());return}hr&&innerHeight>innerWidth?Ee.setViewOffset(innerWidth,innerHeight,0,innerHeight*.085,innerWidth,innerHeight):Ee.view?.enabled&&Ee.clearViewOffset();const rt=ut.speed,et=rt>4&&ut.fwd>0?Math.atan2(ut.vx,ut.vz):ut.h;Jt&&(Ke=ut.h),Ke+=Si(ut.h+Si(et,ut.h)*.45,Ke)*(1-Math.exp(-(zt===1?30:6.5)*R));const ft=[5.7,-.35,8.6][zt]+(zt===1?0:rt*.014+(ut.boosting?.7:0)),yt=[1.75,1.12,3][zt];Fn.set(ut.x-Math.sin(Ke)*ft,ut.y+yt-ut.grade*ft,ut.z-Math.cos(Ke)*ft),s&&(Fn.y=Math.max(Fn.y,a(Fn.x,Fn.z)+.7)),In.copy(Fn),An=Math.max(0,An-R*2.2);const Tt=An*.16+(ut.boosting?.016:0)+(ut.rough&&rt>8?.02:0);In.x+=(Math.random()-.5)*Tt,In.y+=(Math.random()-.5)*Tt;const Dt=Ee.position.y;Ee.position.copy(In),Jt||(Ee.position.y=Rn(Dt,In.y,14,R)),jn.set(ut.x+Math.sin(Ke)*9,ut.y+ut.grade*9+[.75,1,.5][zt],ut.z+Math.cos(Ke)*9),Ee.up.set(Math.cos(Ke)*-ut.yawRate*.028,1,Math.sin(Ke)*ut.yawRate*.028),Ee.lookAt(jn);const Qt=fe(58,80,de(rt/95))+(ut.boosting?9:0)+(Ee.aspect<.8?14:0);Ee.fov=Jt?Qt:Rn(Ee.fov,Qt,5,R),Ee.updateProjectionMatrix(),Jt=!1}function Qs(R,U){re.forEach((Nt,le)=>{Nt.sync(Yt[le]),Nt.root.visible=!(le===0&&zt===1&&It!=="menu")});const rt=x.map(()=>[0,0]);let et=0,ft=0,yt=0;const Tt=Nt=>Ir.makeRotationFromEuler(mi.set(Nt.gx,Nt.h,Nt.gz,"YXZ")),Dt=(Nt,le)=>{const jt=le/2-.35;if(yt<40&&Nt!==ut&&F.setMatrixAt(yt++,Tt(Nt).setPosition(Nt.x+Math.sin(Nt.h)*jt,Nt.y+Nt.grade*jt+(s?.12:.05),Nt.z+Math.cos(Nt.h)*jt)),ft<39)for(const ee of Nt.spec.id==="auto"?[0]:[-.6,.6])Fn.set(Nt.x+Math.sin(Nt.h)*jt+Math.cos(Nt.h)*ee,Nt.y+Nt.grade*jt+.62,Nt.z+Math.cos(Nt.h)*jt-Math.sin(Nt.h)*ee),I.setMatrixAt(ft++,Tt(Nt).setPosition(Fn))};Yt.forEach((Nt,le)=>{(le||zt!==1)&&Math.hypot(Nt.x-Ee.position.x,Nt.z-Ee.position.z)<160&&Dt(Nt,Nt.spec.L)}),d.cars.forEach((Nt,le)=>{if(Nt.road<0)return;const jt=Math.hypot(Nt.x-Ee.position.x,Nt.z-Ee.position.z),ee=jt<32||!i.opt.lod?0:1,we=x[Nt.kind][ee],qt=rt[Nt.kind][ee]++;we.setMatrixAt(qt,Tt(Nt).setPosition(Nt.x,Nt.y,Nt.z)),we.setColorAt(qt,Ks.setHex(g[le*5%8]));{const Be=we.geometry.attributes.aBrake.array;Be[qt*3]=Nt.braking?1:0,Be[qt*3+1]=Nt.spin%6.2832,Be[qt*3+2]=le}et<48&&m.setMatrixAt(et++,Tt(Nt).scale(Fn.set((Nt.spec.w[0][1]*2+.75)/2.6,1,(Nt.spec.L+.75)/5.2)).setPosition(Nt.x,Nt.y+.03,Nt.z)),jt<90&&Dt(Nt,Nt.spec.L)}),x.forEach((Nt,le)=>Nt.forEach((jt,ee)=>{jt.count=rt[le][ee],jt.visible=jt.count>0,jt.instanceMatrix.needsUpdate=!0,jt.instanceColor&&(jt.instanceColor.needsUpdate=!0),jt.geometry.attributes.aBrake.needsUpdate=!0})),m.count=et,m.instanceMatrix.needsUpdate=!0,I.count=ft,I.instanceMatrix.needsUpdate=!0,F.count=yt,F.instanceMatrix.needsUpdate=!0;const Qt=Math.sin(ut.h),Gt=Math.cos(ut.h);y.position.set(ut.x+Qt*(s?2.4:1.9),ut.y+(s?2.3:.8),ut.z+Gt*(s?2.4:1.9)),y.target.position.set(ut.x+Qt*26,ut.y+ut.grade*26-.4,ut.z+Gt*26),D.position.set(ut.x,ut.y+.045,ut.z),D.rotation.set(ut.gx,ut.h,ut.gz,"YXZ"),D.visible=(s?s.tod>.42:!W)&&(zt!==1||It==="menu"),[q,nt].forEach((Nt,le)=>{Nt.visible=ut.boosting&&zt!==1;const jt=le?.46:-.46,ee=ut.spec.L/2;Nt.position.set(ut.x-Qt*ee+Gt*jt,ut.y-ut.grade*ee+ut.spec.sill+.17,ut.z-Gt*ee-Qt*jt),Nt.rotation.y=ut.h,Nt.scale.set(1,1,.7+Math.random()*.6)}),i.update(Ee,U,R),dn.info.reset(),p(Ee),s&&(dn.shadowMap.needsUpdate=!0),Q.mirror&&(s?s.lakeSeen(Ee):!W)&&(re.forEach(Nt=>Nt.lod(!0)),E.render(dn,r,Ee,i.noReflect,i.reflectM.value,!!s)),re.forEach(Nt=>Nt.lod(i.opt.lod&&Nt.root.position.distanceTo(Ee.position)>20)),J.grade.uniforms.uSpeed.value=It==="menu"?0:de((ut.speed-32)/62)*.75+(ut.boosting?.5:0),J.grade.uniforms.uTime.value=U%10,J.comp.render(R)}function L(R){if(it>0&&(it-=R)<=0&&(ae("msg").textContent=""),(Qe+=R)<.066)return;if(Qe=0,It==="menu"){$&&ot();return}if(ae("kmh").textContent=String(Math.round(ut.speed*3.6)),ae("gear").textContent=ut.fwd<-.5?"R":String(w.gear),ae("nos").style.transform=`scaleX(${ut.nitro})`,It!=="roam"){const Dt=Ci();ae("place").textContent=String(Dt.indexOf(ut)+1),ae("of").textContent="/ "+Yt.length,ae("pbar").style.width=de(ut.prog/gs)*100+"%",ae("dist").textContent=`${Math.max(0,(gs-ut.prog)/1e3).toFixed(1)} km left`,ae("time").textContent=It==="count"?"0:00.00":Js(ut.done||mt)}let U="",rt=196;for(const[Dt,Qt]of ms){if(ut.onDeck!==!!Dt[3])continue;const Gt=Dt[5];for(let Nt=0;Nt<Gt.length-1;Nt++){const le=n.nodes[Gt[Nt]*2]/10,jt=n.nodes[Gt[Nt]*2+1]/10,ee=n.nodes[Gt[Nt+1]*2]/10-le,we=n.nodes[Gt[Nt+1]*2+1]/10-jt,qt=de(((ut.x-le)*ee+(ut.z-jt)*we)/(ee*ee+we*we||1)),Be=(ut.x-le-ee*qt)**2+(ut.z-jt-we*qt)**2;Be<rt&&(rt=Be,U=Qt)}}U&&(ae("street").textContent=U);const et=Lr,ft=220,yt=n.bounds,Tt=.62*1.5;if(et.save(),et.clearRect(0,0,ft,ft),et.beginPath(),et.arc(ft/2,ft/2,ft/2,0,7),et.clip(),et.fillStyle="#0b1020",et.fillRect(0,0,ft,ft),et.translate(ft/2,ft*.62),et.rotate(Ke+Math.PI),et.scale(Tt,Tt),et.translate(-(ut.x-yt.x0)/1.5,-(ut.z-yt.z0)/1.5),et.globalAlpha=.4,et.drawImage(i.mapCanvas,0,0),et.globalAlpha=1,It!=="roam"){et.strokeStyle="#ffb84a",et.lineWidth=5,et.beginPath();for(let Dt=-30;Dt<70;Dt++){const[Qt,Gt]=f.at(ut.idx+Dt);et[Dt===-30?"moveTo":"lineTo"]((Qt-yt.x0)/1.5,(Gt-yt.z0)/1.5)}et.stroke()}s||(et.fillStyle="#4aa8ff",et.fillRect((-40-yt.x0)/1.5,(-10-yt.z0)/1.5,40,20)),Yt.forEach((Dt,Qt)=>{Qt&&(et.fillStyle="#ff4a57",et.beginPath(),et.arc((Dt.x-yt.x0)/1.5,(Dt.z-yt.z0)/1.5,6,0,7),et.fill())}),et.restore(),et.fillStyle="#fff",et.beginPath(),et.moveTo(ft/2,ft*.62-11),et.lineTo(ft/2+8,ft*.62+8),et.lineTo(ft/2-8,ft*.62+8),et.fill(),$&&ot()}const ot=()=>{const R=dn.info.render;ae("tfps").textContent=`${ie.toFixed(0)} frames a second
${R.calls} draw calls, ${(R.triangles/1e3).toFixed(0)}k triangles`,Ct.forEach(([,U],rt)=>kt[rt].textContent=U())};function _t(R){requestAnimationFrame(_t);const U=(R-Mt)/1e3;Mt=R;const rt=Math.min(U,1/20)*Pt;if(U>0&&U<.5&&(ie=fe(ie,1/U,.06)),$t){St&&(St=!1,Qs(0,R/1e3));return}if(Rt&&(Rt=!1,gt()),It!=="menu"&&Fa(rt),Ur(rt,R/1e3),Qs(rt,R/1e3),L(rt),It!=="menu"&&w.frame(ut.speed,ut.spec.vmax,ut.gas,ut.slip,ut.boosting,!0),sn++,!es.has("fixed")&&sn>90){ie<54?(se+=U,De=0):ie>58?(De+=U,se=0):se=De=0;const et=Math.min(devicePixelRatio,hr?1.25:1.5);se>1.2&&On>.6?(On=Math.max(.6,On-.15),E.every=On<.9?2:1,se=0,De=-8,Rt=!0):De>6&&On<et&&(On=Math.min(et,On+.1),De=0,Rt=!0)}}Wt();{let R=es.has("day");if(!R&&!es.has("night"))try{R=(localStorage.getItem("satti-time")??(s?"day":"night"))==="day"}catch{R=!!s}(R||s)&&bt(R,!1)}await cr(100,"Ready"),Ur(.016,0),Qs(.016,0),requestAnimationFrame(_t),ae("load").style.opacity="0",setTimeout(()=>ae("load").remove(),500)}jx().catch(s=>{console.error(s),ae("loadmsg").textContent="This browser could not start the 3D engine. Try Chrome or Edge with hardware acceleration on."});

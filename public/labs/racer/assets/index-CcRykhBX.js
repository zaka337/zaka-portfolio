(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const tc="185",ff=0,yc=1,df=2,kr=1,pf=2,Fr=3,gs=0,zn=1,ke=2,Li=0,Is=1,Ji=2,bc=3,Sc=4,jh=5,Cs=100,mf=101,gf=102,xf=103,vf=104,_f=200,tu=201,Mf=202,yf=203,tl=204,el=205,bf=206,Sf=207,eu=208,wf=209,Tf=210,Ef=211,Af=212,Cf=213,Rf=214,nl=0,il=1,sl=2,fr=3,rl=4,al=5,ol=6,ll=7,nu=0,Pf=1,Df=2,yi=0,iu=1,su=2,ru=3,au=4,ou=5,lu=6,cu=7,hu=300,Us=301,dr=302,lo=303,co=304,no=306,zi=1e3,Ii=1001,cl=1002,Fn=1003,If=1004,ra=1005,xn=1006,ho=1007,oi=1008,Yn=1009,uu=1010,fu=1011,Yr=1012,ec=1013,ci=1014,ni=1015,Ln=1016,nc=1017,ic=1018,Zr=1020,du=35902,pu=35899,mu=1021,gu=1022,Zn=1023,ts=1026,Ps=1027,ia=1028,io=1029,Ns=1030,sc=1031,rc=1033,za=33776,Oa=33777,Ba=33778,ka=33779,hl=35840,ul=35841,fl=35842,dl=35843,pl=36196,ml=37492,gl=37496,xl=37488,vl=37489,Xa=37490,_l=37491,Ml=37808,yl=37809,bl=37810,Sl=37811,wl=37812,Tl=37813,El=37814,Al=37815,Cl=37816,Rl=37817,Pl=37818,Dl=37819,Il=37820,Ll=37821,Ul=36492,Nl=36494,Fl=36495,zl=36283,Ol=36284,$a=36285,Bl=36286,Lf=3200,kl=0,Uf=1,ds="",$e="srgb",Ya="srgb-linear",Za="linear",Xe="srgb",Ws=7680,wc=519,Nf=512,Ff=513,zf=514,ac=515,Of=516,Bf=517,oc=518,kf=519,Vl=35044,Vf=35048,Tc="300 es",_i=2e3,Kr=2001;function Hf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Jr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Gf(){const s=Jr("canvas");return s.style.display="block",s}const Ec={};function Ka(...s){const t="THREE."+s.shift();console.log(t,...s)}function xu(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ve(...s){s=xu(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Oe(...s){s=xu(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function cr(...s){const t=s.join(" ");t in Ec||(Ec[t]=!0,ve(...s))}function Wf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const qf={[nl]:il,[sl]:ol,[rl]:ll,[fr]:al,[il]:nl,[ol]:sl,[ll]:rl,[al]:fr};class Vs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uo=Math.PI/180,Ja=180/Math.PI;function Qi(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[s&255]+Hn[s>>8&255]+Hn[s>>16&255]+Hn[s>>24&255]+"-"+Hn[t&255]+Hn[t>>8&255]+"-"+Hn[t>>16&15|64]+Hn[t>>24&255]+"-"+Hn[e&63|128]+Hn[e>>8&255]+"-"+Hn[e>>16&255]+Hn[e>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function Pe(s,t,e){return Math.max(t,Math.min(e,s))}function Xf(s,t){return(s%t+t)%t}function fo(s,t,e){return(1-e)*s+e*t}function Di(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Je(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}class Lt{static{Lt.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class hi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],h=n[i+1],c=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==f||h!==d||c!==p){let m=l*f+h*d+c*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){const M=Math.acos(m),_=Math.sin(M);g=Math.sin(g*M)/_,o=Math.sin(o*M)/_,l=l*g+f*o,h=h*g+d*o,c=c*g+p*o,u=u*g+x*o}else{l=l*g+f*o,h=h*g+d*o,c=c*g+p*o,u=u*g+x*o;const M=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=M,h*=M,c*=M,u*=M}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],h=n[i+2],c=n[i+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+c*u+l*d-h*f,t[e+1]=l*p+c*f+h*u-o*d,t[e+2]=h*p+c*d+o*f-l*u,t[e+3]=c*p-o*u-l*f-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=f*c*u+h*d*p,this._y=h*d*u-f*c*p,this._z=h*c*p+f*d*u,this._w=h*c*u-f*d*p;break;case"YXZ":this._x=f*c*u+h*d*p,this._y=h*d*u-f*c*p,this._z=h*c*p-f*d*u,this._w=h*c*u+f*d*p;break;case"ZXY":this._x=f*c*u-h*d*p,this._y=h*d*u+f*c*p,this._z=h*c*p+f*d*u,this._w=h*c*u-f*d*p;break;case"ZYX":this._x=f*c*u-h*d*p,this._y=h*d*u+f*c*p,this._z=h*c*p-f*d*u,this._w=h*c*u+f*d*p;break;case"YZX":this._x=f*c*u+h*d*p,this._y=h*d*u+f*c*p,this._z=h*c*p-f*d*u,this._w=h*c*u-f*d*p;break;case"XZY":this._x=f*c*u-h*d*p,this._y=h*d*u-f*c*p,this._z=h*c*p+f*d*u,this._w=h*c*u+f*d*p;break;default:ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-h)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(c-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+h)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-h)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+c)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+i*h-r*l,this._y=i*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-i*o,this._w=a*c-n*o-i*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{static{B.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ac.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ac.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*i-o*n),c=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*h+a*u-o*c,this.y=n+l*c+o*h-r*u,this.z=i+l*u+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return po.copy(this).projectOnVector(t),this.sub(po)}reflect(t){return this.sub(po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const po=new B,Ac=new hi;class we{static{we.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,h)}set(t,e,n,i,r,a,o,l,h){const c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=i[0],m=i[3],g=i[6],M=i[1],_=i[4],v=i[7],w=i[2],S=i[5],E=i[8];return r[0]=a*x+o*M+l*w,r[3]=a*m+o*_+l*S,r[6]=a*g+o*v+l*E,r[1]=h*x+c*M+u*w,r[4]=h*m+c*_+u*S,r[7]=h*g+c*v+u*E,r[2]=f*x+d*M+p*w,r[5]=f*m+d*_+p*S,r[8]=f*g+d*v+p*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+i*r*h-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*a-o*h,f=o*l-c*r,d=h*r-a*l,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=u*x,t[1]=(i*h-c*n)*x,t[2]=(o*n-i*a)*x,t[3]=f*x,t[4]=(c*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=d*x,t[7]=(n*l-h*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-i*h,i*l,-i*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return cr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mo.makeScale(t,e)),this}rotate(t){return cr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mo.makeRotation(-t)),this}translate(t,e){return cr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const mo=new we,Cc=new we().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rc=new we().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $f(){const s={enabled:!0,workingColorSpace:Ya,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Xe&&(i.r=ji(i.r),i.g=ji(i.g),i.b=ji(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Xe&&(i.r=hr(i.r),i.g=hr(i.g),i.b=hr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ds?Za:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return cr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return cr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ya]:{primaries:t,whitePoint:n,transfer:Za,toXYZ:Cc,fromXYZ:Rc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:Xe,toXYZ:Cc,fromXYZ:Rc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),s}const Ne=$f();function ji(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function hr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let qs;class Yf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{qs===void 0&&(qs=Jr("canvas")),qs.width=t.width,qs.height=t.height;const i=qs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=qs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Jr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ji(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ji(e[n]/255)*255):e[n]=ji(e[n]);return{data:e,width:t.width,height:t.height}}else return ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Zf=0;class lc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Qi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(go(i[a].image)):r.push(go(i[a]))}else r=go(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function go(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Yf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ve("Texture: Unable to serialize Texture."),{})}let Kf=0;const xo=new B;class An extends Vs{constructor(t=An.DEFAULT_IMAGE,e=An.DEFAULT_MAPPING,n=Ii,i=Ii,r=xn,a=oi,o=Zn,l=Yn,h=An.DEFAULT_ANISOTROPY,c=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Qi(),this.name="",this.source=new lc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(xo).x}get height(){return this.source.getSize(xo).y}get depth(){return this.source.getSize(xo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){ve(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){ve(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zi:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zi:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=hu;An.DEFAULT_ANISOTROPY=1;class je{static{je.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,h=l[0],c=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(c-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(c+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(h+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(h+1)/2,v=(d+1)/2,w=(g+1)/2,S=(c+f)/4,E=(u+x)/4,y=(p+m)/4;return _>v&&_>w?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=S/n,r=E/n):v>w?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=S/i,r=y/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=E/r,i=y/r),this.set(n,i,r,e),this}let M=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-c)*(f-c));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(u-x)/M,this.z=(f-c)/M,this.w=Math.acos((h+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this.w=Pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this.w=Pe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Jf extends Vs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new je(0,0,t,e),this.scissorTest=!1,this.viewport=new je(0,0,t,e),this.textures=[];const i={width:t,height:e,depth:n.depth},r=new An(i),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new lc(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends Jf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class vu extends An{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qf extends An{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ge{static{ge.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,l,h,c,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,h,c,u,f,d,p,x,m)}set(t,e,n,i,r,a,o,l,h,c,u,f,d,p,x,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=h,g[6]=c,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/Xs.setFromMatrixColumn(t,0).length(),r=1/Xs.setFromMatrixColumn(t,1).length(),a=1/Xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),h=Math.sin(i),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*c,d=a*u,p=o*c,x=o*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=d+p*h,e[5]=f-x*h,e[9]=-o*l,e[2]=x-f*h,e[6]=p+d*h,e[10]=a*l}else if(t.order==="YXZ"){const f=l*c,d=l*u,p=h*c,x=h*u;e[0]=f+x*o,e[4]=p*o-d,e[8]=a*h,e[1]=a*u,e[5]=a*c,e[9]=-o,e[2]=d*o-p,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*c,d=l*u,p=h*c,x=h*u;e[0]=f-x*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*c,e[9]=x-f*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*c,d=a*u,p=o*c,x=o*u;e[0]=l*c,e[4]=p*h-d,e[8]=f*h+x,e[1]=l*u,e[5]=x*h+f,e[9]=d*h-p,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*h,p=o*l,x=o*h;e[0]=l*c,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){const f=a*l,d=a*h,p=o*l,x=o*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=f*u+x,e[5]=a*c,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*c,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jf,t,td)}lookAt(t,e,n){const i=this.elements;return ti.subVectors(t,e),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),is.crossVectors(n,ti),is.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),is.crossVectors(n,ti)),is.normalize(),aa.crossVectors(ti,is),i[0]=is.x,i[4]=aa.x,i[8]=ti.x,i[1]=is.y,i[5]=aa.y,i[9]=ti.y,i[2]=is.z,i[6]=aa.z,i[10]=ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],M=n[3],_=n[7],v=n[11],w=n[15],S=i[0],E=i[4],y=i[8],A=i[12],L=i[1],N=i[5],F=i[9],H=i[13],W=i[2],k=i[6],Y=i[10],O=i[14],K=i[3],et=i[7],lt=i[11],gt=i[15];return r[0]=a*S+o*L+l*W+h*K,r[4]=a*E+o*N+l*k+h*et,r[8]=a*y+o*F+l*Y+h*lt,r[12]=a*A+o*H+l*O+h*gt,r[1]=c*S+u*L+f*W+d*K,r[5]=c*E+u*N+f*k+d*et,r[9]=c*y+u*F+f*Y+d*lt,r[13]=c*A+u*H+f*O+d*gt,r[2]=p*S+x*L+m*W+g*K,r[6]=p*E+x*N+m*k+g*et,r[10]=p*y+x*F+m*Y+g*lt,r[14]=p*A+x*H+m*O+g*gt,r[3]=M*S+_*L+v*W+w*K,r[7]=M*E+_*N+v*k+w*et,r[11]=M*y+_*F+v*Y+w*lt,r[15]=M*A+_*H+v*O+w*gt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],M=l*d-h*f,_=o*d-h*u,v=o*f-l*u,w=a*d-h*c,S=a*f-l*c,E=a*u-o*c;return e*(x*M-m*_+g*v)-n*(p*M-m*w+g*S)+i*(p*_-x*w+g*E)-r*(p*v-x*S+m*E)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return e*(a*c-o*h)-n*(r*c-o*l)+i*(r*h-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],M=e*o-n*a,_=e*l-i*a,v=e*h-r*a,w=n*l-i*o,S=n*h-r*o,E=i*h-r*l,y=c*x-u*p,A=c*m-f*p,L=c*g-d*p,N=u*m-f*x,F=u*g-d*x,H=f*g-d*m,W=M*H-_*F+v*N+w*L-S*A+E*y;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/W;return t[0]=(o*H-l*F+h*N)*k,t[1]=(i*F-n*H-r*N)*k,t[2]=(x*E-m*S+g*w)*k,t[3]=(f*S-u*E-d*w)*k,t[4]=(l*L-a*H-h*A)*k,t[5]=(e*H-i*L+r*A)*k,t[6]=(m*v-p*E-g*_)*k,t[7]=(c*E-f*v+d*_)*k,t[8]=(a*F-o*L+h*y)*k,t[9]=(n*L-e*F-r*y)*k,t[10]=(p*S-x*v+g*M)*k,t[11]=(u*v-c*S-d*M)*k,t[12]=(o*A-a*N-l*y)*k,t[13]=(e*N-n*A+i*y)*k,t[14]=(x*_-p*w-m*M)*k,t[15]=(c*w-u*_+f*M)*k,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-i*l,h*l+i*o,0,h*o+i*l,c*o+n,c*l-i*a,0,h*l-i*o,c*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,u=o+o,f=r*h,d=r*c,p=r*u,x=a*c,m=a*u,g=o*u,M=l*h,_=l*c,v=l*u,w=n.x,S=n.y,E=n.z;return i[0]=(1-(x+g))*w,i[1]=(d+v)*w,i[2]=(p-_)*w,i[3]=0,i[4]=(d-v)*S,i[5]=(1-(f+g))*S,i[6]=(m+M)*S,i[7]=0,i[8]=(p+_)*E,i[9]=(m-M)*E,i[10]=(1-(f+x))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Xs.set(i[0],i[1],i[2]).length();const o=Xs.set(i[4],i[5],i[6]).length(),l=Xs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),di.copy(this);const h=1/a,c=1/o,u=1/l;return di.elements[0]*=h,di.elements[1]*=h,di.elements[2]*=h,di.elements[4]*=c,di.elements[5]*=c,di.elements[6]*=c,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,e.setFromRotationMatrix(di),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=_i,l=!1){const h=this.elements,c=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===_i)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Kr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=u,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=_i,l=!1){const h=this.elements,c=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i);let p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===_i)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Kr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=u,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Xs=new B,di=new ge,jf=new B(0,0,0),td=new B(1,1,1),is=new B,aa=new B,ti=new B,Pc=new ge,Dc=new hi;class ui{constructor(t=0,e=0,n=0,i=ui.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],h=i[5],c=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dc.setFromEuler(this),this.setFromQuaternion(Dc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ui.DEFAULT_ORDER="XYZ";class cc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ed=0;const Ic=new B,$s=new hi,Vi=new ge,oa=new B,Tr=new B,nd=new B,id=new hi,Lc=new B(1,0,0),Uc=new B(0,1,0),Nc=new B(0,0,1),Fc={type:"added"},sd={type:"removed"},Ys={type:"childadded",child:null},vo={type:"childremoved",child:null};class Sn extends Vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Sn.DEFAULT_UP.clone();const t=new B,e=new ui,n=new hi,i=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ge},normalMatrix:{value:new we}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(Lc,t)}rotateY(t){return this.rotateOnAxis(Uc,t)}rotateZ(t){return this.rotateOnAxis(Nc,t)}translateOnAxis(t,e){return Ic.copy(t).applyQuaternion(this.quaternion),this.position.add(Ic.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lc,t)}translateY(t){return this.translateOnAxis(Uc,t)}translateZ(t){return this.translateOnAxis(Nc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oa.copy(t):oa.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Tr,oa,this.up):Vi.lookAt(oa,Tr,this.up),this.quaternion.setFromRotationMatrix(Vi),i&&(Vi.extractRotation(i.matrixWorld),$s.setFromRotationMatrix(Vi),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fc),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sd),vo.child=t,this.dispatchEvent(vo),vo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fc),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,nd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,id,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),this.static!==!1&&(i.static=this.static),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Sn.DEFAULT_UP=new B(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Zi extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const rd={type:"move"};class _o{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),g=this._getHandJoint(h,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=c.position.distanceTo(u.position),d=.02,p=.005;h.inputState.pinching&&f>d+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=d-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rd)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Zi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const _u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},la={h:0,s:0,l:0};function Mo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Xt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ne.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ne.workingColorSpace){if(t=Xf(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Mo(a,r,t+1/3),this.g=Mo(a,r,t),this.b=Mo(a,r,t-1/3)}return Ne.colorSpaceToWorking(this,i),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&ve("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ve("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ve("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){const n=_u[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ve("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}copyLinearToSRGB(t){return this.r=hr(t.r),this.g=hr(t.g),this.b=hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return Ne.workingToColorSpace(Gn.copy(this),t),Math.round(Pe(Gn.r*255,0,255))*65536+Math.round(Pe(Gn.g*255,0,255))*256+Math.round(Pe(Gn.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(Gn.copy(this),e);const n=Gn.r,i=Gn.g,r=Gn.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,h;const c=(o+a)/2;if(o===a)l=0,h=0;else{const u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(Gn.copy(this),e),t.r=Gn.r,t.g=Gn.g,t.b=Gn.b,t}getStyle(t=$e){Ne.workingToColorSpace(Gn.copy(this),t);const e=Gn.r,n=Gn.g,i=Gn.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ss),this.setHSL(ss.h+t,ss.s+e,ss.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ss),t.getHSL(la);const n=fo(ss.h,la.h,e),i=fo(ss.s,la.s,e),r=fo(ss.l,la.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gn=new Xt;Xt.NAMES=_u;class hc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xt(t),this.density=e}clone(){return new hc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class pr extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const pi=new B,Hi=new B,yo=new B,Gi=new B,Zs=new B,Ks=new B,zc=new B,bo=new B,So=new B,wo=new B,To=new je,Eo=new je,Ao=new je;class vi{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),pi.subVectors(t,e),i.cross(pi);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){pi.subVectors(i,e),Hi.subVectors(n,e),yo.subVectors(t,e);const a=pi.dot(pi),o=pi.dot(Hi),l=pi.dot(yo),h=Hi.dot(Hi),c=Hi.dot(yo),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(h*l-o*c)*f,p=(a*c-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gi.x),l.addScaledVector(a,Gi.y),l.addScaledVector(o,Gi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return To.setScalar(0),Eo.setScalar(0),Ao.setScalar(0),To.fromBufferAttribute(t,e),Eo.fromBufferAttribute(t,n),Ao.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(To,r.x),a.addScaledVector(Eo,r.y),a.addScaledVector(Ao,r.z),a}static isFrontFacing(t,e,n,i){return pi.subVectors(n,e),Hi.subVectors(t,e),pi.cross(Hi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),pi.cross(Hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return vi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return vi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return vi.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return vi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return vi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;Zs.subVectors(i,n),Ks.subVectors(r,n),bo.subVectors(t,n);const l=Zs.dot(bo),h=Ks.dot(bo);if(l<=0&&h<=0)return e.copy(n);So.subVectors(t,i);const c=Zs.dot(So),u=Ks.dot(So);if(c>=0&&u<=c)return e.copy(i);const f=l*u-c*h;if(f<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(n).addScaledVector(Zs,a);wo.subVectors(t,r);const d=Zs.dot(wo),p=Ks.dot(wo);if(p>=0&&d<=p)return e.copy(r);const x=d*h-l*p;if(x<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(n).addScaledVector(Ks,o);const m=c*p-d*u;if(m<=0&&u-c>=0&&d-p>=0)return zc.subVectors(r,i),o=(u-c)/(u-c+(d-p)),e.copy(i).addScaledVector(zc,o);const g=1/(m+x+f);return a=x*g,o=f*g,e.copy(n).addScaledVector(Zs,a).addScaledVector(Ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class li{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,mi):mi.fromBufferAttribute(r,a),mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ca.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(t.matrixWorld),this.union(ca)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Er),ha.subVectors(this.max,Er),Js.subVectors(t.a,Er),Qs.subVectors(t.b,Er),js.subVectors(t.c,Er),rs.subVectors(Qs,Js),as.subVectors(js,Qs),ys.subVectors(Js,js);let e=[0,-rs.z,rs.y,0,-as.z,as.y,0,-ys.z,ys.y,rs.z,0,-rs.x,as.z,0,-as.x,ys.z,0,-ys.x,-rs.y,rs.x,0,-as.y,as.x,0,-ys.y,ys.x,0];return!Co(e,Js,Qs,js,ha)||(e=[1,0,0,0,1,0,0,0,1],!Co(e,Js,Qs,js,ha))?!1:(ua.crossVectors(rs,as),e=[ua.x,ua.y,ua.z],Co(e,Js,Qs,js,ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Wi=[new B,new B,new B,new B,new B,new B,new B,new B],mi=new B,ca=new li,Js=new B,Qs=new B,js=new B,rs=new B,as=new B,ys=new B,Er=new B,ha=new B,ua=new B,bs=new B;function Co(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){bs.fromArray(s,r);const o=i.x*Math.abs(bs.x)+i.y*Math.abs(bs.y)+i.z*Math.abs(bs.z),l=t.dot(bs),h=e.dot(bs),c=n.dot(bs);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const $i=ad();function ad(){const s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const h=l-127;h<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):h<-14?(n[l]=1024>>-h-14,n[l|256]=1024>>-h-14|32768,i[l]=-h-1,i[l|256]=-h-1):h<=15?(n[l]=h+15<<10,n[l|256]=h+15<<10|32768,i[l]=13,i[l|256]=13):h<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;(h&8388608)===0;)h<<=1,c-=8388608;h&=-8388609,c+=947912704,r[l]=h|c}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function od(s){Math.abs(s)>65504&&ve("DataUtils.toHalfFloat(): Value out of range."),s=Pe(s,-65504,65504),$i.floatView[0]=s;const t=$i.uint32View[0],e=t>>23&511;return $i.baseTable[e]+((t&8388607)>>$i.shiftTable[e])}function ld(s){const t=s>>10;return $i.uint32View[0]=$i.mantissaTable[$i.offsetTable[t]+(s&1023)]+$i.exponentTable[t],$i.floatView[0]}class cd{static toHalfFloat(t){return od(t)}static fromHalfFloat(t){return ld(t)}}const vn=new B,fa=new Lt;let hd=0;class Be extends Vs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vl,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fa.fromBufferAttribute(this,e),fa.applyMatrix3(t),this.setXY(e,fa.x,fa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix3(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Di(e,this.array)),e}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Di(e,this.array)),e}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Di(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Di(e,this.array)),e}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),i=Je(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),i=Je(i,this.array),r=Je(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vl&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}}class Mu extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class yu extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class se extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}}const ud=new li,Ar=new B,Ro=new B;class Ui{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ud.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ar.subVectors(t,this.center);const e=Ar.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ar,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ro.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ar.copy(t.center).add(Ro)),this.expandByPoint(Ar.copy(t.center).sub(Ro))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let fd=0;const ri=new ge,Po=new Sn,tr=new B,ei=new li,Cr=new li,In=new B;class Ce extends Vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hf(t)?yu:Mu)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new we().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,n){return ri.makeTranslation(t,e,n),this.applyMatrix4(ri),this}scale(t,e,n){return ri.makeScale(t,e,n),this.applyMatrix4(ri),this}lookAt(t){return Po.lookAt(t),Po.updateMatrix(),this.applyMatrix4(Po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new se(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(In.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(In),In.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(In)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Cr.setFromBufferAttribute(o),this.morphTargetsRelative?(In.addVectors(ei.min,Cr.min),ei.expandByPoint(In),In.addVectors(ei.max,Cr.max),ei.expandByPoint(In)):(ei.expandByPoint(Cr.min),ei.expandByPoint(Cr.max))}ei.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)In.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(In));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)In.fromBufferAttribute(o,h),l&&(tr.fromBufferAttribute(t,h),In.add(tr)),i=Math.max(i,n.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Be(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[];for(let y=0;y<n.count;y++)o[y]=new B,l[y]=new B;const h=new B,c=new B,u=new B,f=new Lt,d=new Lt,p=new Lt,x=new B,m=new B;function g(y,A,L){h.fromBufferAttribute(n,y),c.fromBufferAttribute(n,A),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,y),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,L),c.sub(h),u.sub(h),d.sub(f),p.sub(f);const N=1/(d.x*p.y-p.x*d.y);isFinite(N)&&(x.copy(c).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(N),m.copy(u).multiplyScalar(d.x).addScaledVector(c,-p.x).multiplyScalar(N),o[y].add(x),o[A].add(x),o[L].add(x),l[y].add(m),l[A].add(m),l[L].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let y=0,A=M.length;y<A;++y){const L=M[y],N=L.start,F=L.count;for(let H=N,W=N+F;H<W;H+=3)g(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const _=new B,v=new B,w=new B,S=new B;function E(y){w.fromBufferAttribute(i,y),S.copy(w);const A=o[y];_.copy(A),_.sub(w.multiplyScalar(w.dot(A))).normalize(),v.crossVectors(S,A);const N=v.dot(l[y])<0?-1:1;a.setXYZW(y,_.x,_.y,_.z,N)}for(let y=0,A=M.length;y<A;++y){const L=M[y],N=L.start,F=L.count;for(let H=N,W=N+F;H<W;H+=3)E(t.getX(H+0)),E(t.getX(H+1)),E(t.getX(H+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new B,r=new B,a=new B,o=new B,l=new B,h=new B,c=new B,u=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),c.subVectors(a,r),u.subVectors(i,r),c.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,m),o.add(c),l.add(c),h.add(c),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),c.subVectors(a,r),u.subVectors(i,r),c.cross(u),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)In.fromBufferAttribute(t,e),In.normalize(),t.setXYZ(e,In.x,In.y,In.z)}toNonIndexed(){function t(o,l){const h=o.array,c=o.itemSize,u=o.normalized,f=new h.constructor(l.length*c);let d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*c;for(let g=0;g<c;g++)f[p++]=h[d++]}return new Be(f,c,u)}if(this.index===null)return ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ce,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],h=t(l,n);e.setAttribute(o,h)}const r=this.morphAttributes;for(const o in r){const l=[],h=r[o];for(let c=0,u=h.length;c<u;c++){const f=h[c],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const h=n[l];t.data.attributes[l]=h.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let u=0,f=h.length;u<f;u++){const d=h[u];c.push(d.toJSON(t.data))}c.length>0&&(i[l]=c,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const h in i){const c=i[h];this.setAttribute(h,c.clone(e))}const r=t.morphAttributes;for(const h in r){const c=[],u=r[h];for(let f=0,d=u.length;f<d;f++)c.push(u[f].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,c=a.length;h<c;h++){const u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Vl,this.updateRanges=[],this.version=0,this.uuid=Qi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const qn=new B;class so{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)qn.fromBufferAttribute(this,e),qn.applyMatrix4(t),this.setXYZ(e,qn.x,qn.y,qn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qn.fromBufferAttribute(this,e),qn.applyNormalMatrix(t),this.setXYZ(e,qn.x,qn.y,qn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qn.fromBufferAttribute(this,e),qn.transformDirection(t),this.setXYZ(e,qn.x,qn.y,qn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Je(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Di(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Di(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Di(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Di(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),i=Je(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),i=Je(i,this.array),r=Je(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ka("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new so(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ka("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let dd=0;class vr extends Vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=Is,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tl,this.blendDst=el,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ws,this.stencilZFail=Ws,this.stencilZPass=Ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){ve(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){ve(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(n.blending=this.blending),this.side!==gs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==tl&&(n.blendSrc=this.blendSrc),this.blendDst!==el&&(n.blendDst=this.blendDst),this.blendEquation!==Cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Lt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Lt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const qi=new B,Do=new B,da=new B,os=new B,Io=new B,pa=new B,Lo=new B;class uc{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qi.copy(this.origin).addScaledVector(this.direction,e),qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Do.copy(t).add(e).multiplyScalar(.5),da.copy(e).sub(t).normalize(),os.copy(this.origin).sub(Do);const r=t.distanceTo(e)*.5,a=-this.direction.dot(da),o=os.dot(this.direction),l=-os.dot(da),h=os.lengthSq(),c=Math.abs(1-a*a);let u,f,d,p;if(c>0)if(u=a*l-o,f=a*o-l,p=r*c,u>=0)if(f>=-p)if(f<=p){const x=1/c;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+h}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+h;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+h;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+h):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+h):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+h);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Do).addScaledVector(da,f),d}intersectSphere(t,e){qi.subVectors(t.center,this.origin);const n=qi.dot(this.direction),i=qi.dot(qi)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,i=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,i=(t.min.x-f.x)*h),c>=0?(r=(t.min.y-f.y)*c,a=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,a=(t.min.y-f.y)*c),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,qi)!==null}intersectTriangle(t,e,n,i,r){Io.subVectors(e,t),pa.subVectors(n,t),Lo.crossVectors(Io,pa);let a=this.direction.dot(Lo),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;os.subVectors(this.origin,t);const l=o*this.direction.dot(pa.crossVectors(os,pa));if(l<0)return null;const h=o*this.direction.dot(Io.cross(os));if(h<0||l+h>a)return null;const c=-o*os.dot(Lo);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qe extends vr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=nu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Oc=new ge,Ss=new uc,ma=new Ui,Bc=new B,ga=new B,xa=new B,va=new B,Uo=new B,_a=new B,kc=new B,Ma=new B;class he extends Sn{constructor(t=new Ce,e=new Qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){_a.set(0,0,0);for(let l=0,h=r.length;l<h;l++){const c=o[l],u=r[l];c!==0&&(Uo.fromBufferAttribute(u,t),a?_a.addScaledVector(Uo,c):_a.addScaledVector(Uo.sub(e),c))}e.add(_a)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(r),Ss.copy(t.ray).recast(t.near),!(ma.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(ma,Bc)===null||Ss.origin.distanceToSquared(Bc)>(t.far-t.near)**2))&&(Oc.copy(r).invert(),Ss.copy(t.ray).applyMatrix4(Oc),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ss)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){const m=f[p],g=a[m.materialIndex],M=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,w=_;v<w;v+=3){const S=o.getX(v),E=o.getX(v+1),y=o.getX(v+2);i=ya(this,g,t,n,h,c,u,S,E,y),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const M=o.getX(m),_=o.getX(m+1),v=o.getX(m+2);i=ya(this,a,t,n,h,c,u,M,_,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){const m=f[p],g=a[m.materialIndex],M=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,w=_;v<w;v+=3){const S=v,E=v+1,y=v+2;i=ya(this,g,t,n,h,c,u,S,E,y),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const M=m,_=m+1,v=m+2;i=ya(this,a,t,n,h,c,u,M,_,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function pd(s,t,e,n,i,r,a,o){let l;if(t.side===zn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===gs,o),l===null)return null;Ma.copy(o),Ma.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(Ma);return h<e.near||h>e.far?null:{distance:h,point:Ma.clone(),object:s}}function ya(s,t,e,n,i,r,a,o,l,h){s.getVertexPosition(o,ga),s.getVertexPosition(l,xa),s.getVertexPosition(h,va);const c=pd(s,t,e,n,ga,xa,va,kc);if(c){const u=new B;vi.getBarycoord(kc,ga,xa,va,u),i&&(c.uv=vi.getInterpolatedAttribute(i,o,l,h,u,new Lt)),r&&(c.uv1=vi.getInterpolatedAttribute(r,o,l,h,u,new Lt)),a&&(c.normal=vi.getInterpolatedAttribute(a,o,l,h,u,new B),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const f={a:o,b:l,c:h,normal:new B,materialIndex:0};vi.getNormal(ga,xa,va,f.normal),c.face=f,c.barycoord=u}return c}class Ni extends An{constructor(t=null,e=1,n=1,i,r,a,o,l,h=Fn,c=Fn,u,f){super(null,a,o,l,h,c,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bi extends Be{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const er=new ge,Vc=new ge,ba=[],Hc=new li,md=new ge,Rr=new he,Pr=new Ui;class cn extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,md)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,er),Hc.copy(t.boundingBox).applyMatrix4(er),this.boundingBox.union(Hc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,er),Pr.copy(t.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(n),t.ray.intersectsSphere(Pr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,er),Vc.multiplyMatrices(n,er),Rr.matrixWorld=Vc,Rr.raycast(t,ba);for(let a=0,o=ba.length;a<o;a++){const l=ba[a];l.instanceId=r,l.object=this,e.push(l)}ba.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ni(new Float32Array(i*this.count),i,this.count,ia,ni));const r=this.morphTexture.source.data.data;let a=0;for(let h=0;h<n.length;h++)a+=n[h];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const No=new B,gd=new B,xd=new we;class us{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=No.subVectors(n,e).cross(gd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(No),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||xd.getNormalMatrix(t),i=this.coplanarPoint(No).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ws=new Ui,vd=new Lt(.5,.5),Sa=new B;class xs{constructor(t=new us,e=new us,n=new us,i=new us,r=new us,a=new us){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_i,n=!1){const i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],M=r[12],_=r[13],v=r[14],w=r[15];if(i[0].setComponents(h-a,d-c,g-p,w-M).normalize(),i[1].setComponents(h+a,d+c,g+p,w+M).normalize(),i[2].setComponents(h+o,d+u,g+x,w+_).normalize(),i[3].setComponents(h-o,d-u,g-x,w-_).normalize(),n)i[4].setComponents(l,f,m,v).normalize(),i[5].setComponents(h-l,d-f,g-m,w-v).normalize();else if(i[4].setComponents(h-l,d-f,g-m,w-v).normalize(),e===_i)i[5].setComponents(h+l,d+f,g+m,w+v).normalize();else if(e===Kr)i[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){ws.center.set(0,0,0);const e=vd.distanceTo(t.center);return ws.radius=.7071067811865476+e,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Sa.x=i.normal.x>0?t.max.x:t.min.x,Sa.y=i.normal.y>0?t.max.y:t.min.y,Sa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Gc=new ge;class fc{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const r=e[i];Gc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new xs),n[i].setFromProjectionMatrix(Gc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new xs),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new fc().copy(this)}}function Fo(s,t){return s-t}function _d(s,t){return s.z-t.z}function Md(s,t){return t.z-s.z}class yd{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){const r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});const o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}}const Jn=new ge,bd=new Xt(1,1,1),Sd=new xs,wd=new fc,wa=new li,Ts=new Ui,Dr=new B,Wc=new B,Td=new B,zo=new yd,Wn=new he,Ta=[];function Ed(s,t,e=0){const n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){const i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)t.setComponent(r+e,a,s.getComponent(r,a))}else t.array.set(s.array,e*n);t.needsUpdate=!0}function Es(s,t){if(s.constructor!==t.constructor){const e=Math.min(s.length,t.length);for(let n=0;n<e;n++)t[n]=s[n]}else{const e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}class Ad extends he{constructor(t,e,n=e*2,i){super(new Ce,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4),n=new Ni(e,t,t,Zn,ni);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);const e=new Uint32Array(t*t),n=new Ni(e,t,t,io,ci);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);const e=new Float32Array(t*t*4).fill(1),n=new Ni(e,t,t,Zn,ni);n.colorSpace=Ne.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){const e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(const r in t.attributes){const a=t.getAttribute(r),{array:o,itemSize:l,normalized:h}=a,c=new o.constructor(n*l),u=new Be(c,l,h);e.setAttribute(r,u)}if(t.getIndex()!==null){const r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new Be(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){const e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(const n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);const i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(t){const e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){const e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);const t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;const r=e[n].geometryIndex;this.getMatrixAt(n,Jn),this.getBoundingBoxAt(r,wa).applyMatrix4(Jn),t.union(wa)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);const t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;const r=e[n].geometryIndex;this.getMatrixAt(n,Jn),this.getBoundingSphereAt(r,Ts).applyMatrix4(Jn),t.union(Ts)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");const n={visible:!0,active:!0,geometryIndex:t};let i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Fo),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));const r=this._matricesTexture;Jn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;const a=this._colorsTexture;return a&&(bd.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);const i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;const a=t.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Fo),l=this._availableGeometryIds.shift(),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);const n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(i&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");const l=o.vertexStart,h=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(const c in n.attributes){const u=e.getAttribute(c),f=n.getAttribute(c);Ed(u,f,l);const d=u.itemSize;for(let p=u.count,x=h;p<x;p++){const m=l+p;for(let g=0;g<d;g++)f.setComponent(m,g,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,h*d)}if(i){const c=o.indexStart,u=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let f=0;f<a.count;f++)r.setX(c+f,l+a.getX(f));for(let f=a.count,d=u;f<d;f++)r.setX(c+f,l);r.needsUpdate=!0,r.addUpdateRange(c,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){const e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;const n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0;const n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){const l=i[a],h=n[l];if(h.active!==!1){if(r.index!==null){if(h.indexStart!==e){const{indexStart:c,vertexStart:u,reservedIndexCount:f}=h,d=r.index,p=d.array,x=t-u;for(let m=c;m<c+f;m++)p[m]=p[m]+x;d.array.copyWithin(e,c,c+f),d.addUpdateRange(e,f),d.needsUpdate=!0,h.indexStart=e}e+=h.reservedIndexCount}if(h.vertexStart!==t){const{vertexStart:c,reservedVertexCount:u}=h,f=r.attributes;for(const d in f){const p=f[d],{array:x,itemSize:m}=p;x.copyWithin(t*m,c*m,(c+u)*m),p.addUpdateRange(t*m,u*m),p.needsUpdate=!0}h.vertexStart=t}t+=h.reservedVertexCount,h.start=r.index?h.indexStart:h.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;const n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){const r=new li,a=n.index,o=n.attributes.position;for(let l=i.start,h=i.start+i.count;l<h;l++){let c=l;a&&(c=a.getX(c)),r.expandByPoint(Dr.fromBufferAttribute(o,c))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;const n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){const r=new Ui;this.getBoundingBoxAt(t,wa),wa.getCenter(r.center);const a=n.index,o=n.attributes.position;let l=0;for(let h=i.start,c=i.start+i.count;h<c;h++){let u=h;a&&(u=a.getX(u)),Dr.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(Dr))}r.radius=Math.sqrt(l),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);const n=this._matricesTexture,i=this._matricesTexture.image.data;return e.toArray(i,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);const n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){const e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(Fo);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);const i=new Int32Array(t),r=new Int32Array(t);Es(this._multiDrawCounts,i),Es(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=t;const a=this._indirectTexture,o=this._matricesTexture,l=this._colorsTexture;a.dispose(),this._initIndirectTexture(),Es(a.image.data,this._indirectTexture.image.data),o.dispose(),this._initMatricesTexture(),Es(o.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),Es(l.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){const n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);const r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ce,this._initializeGeometry(r));const a=this.geometry;r.index&&Es(r.index.array,a.index.array);for(const o in r.attributes)Es(r.attributes[o].array,a.attributes[o].array)}raycast(t,e){const n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,a=this.geometry;Wn.material=this.material,Wn.geometry.index=a.index,Wn.geometry.attributes=a.attributes,Wn.geometry.boundingBox===null&&(Wn.geometry.boundingBox=new li),Wn.geometry.boundingSphere===null&&(Wn.geometry.boundingSphere=new Ui);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;const h=n[o].geometryIndex,c=i[h];Wn.geometry.setDrawRange(c.start,c.count),this.getMatrixAt(o,Wn.matrixWorld).premultiply(r),this.getBoundingBoxAt(h,Wn.geometry.boundingBox),this.getBoundingSphereAt(h,Wn.geometry.boundingSphere),Wn.raycast(t,Ta);for(let u=0,f=Ta.length;u<f;u++){const d=Ta[u];d.object=this,d.batchId=o,e.push(d)}Ta.length=0}Wn.material=null,Wn.geometry.index=null,Wn.geometry.attributes={},Wn.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(t,e,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const a=i.getIndex();let o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;r.wireframe&&(l=2,o=i.attributes.position.count>65535?4:2);const h=this._instanceInfo,c=this._multiDrawStarts,u=this._multiDrawCounts,f=this._geometryInfo,d=this.perObjectFrustumCulled,p=this._indirectTexture,x=p.image.data,m=n.isArrayCamera?wd:Sd;d&&(n.isArrayCamera?m.setFromArrayCamera(n):(Jn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),m.setFromProjectionMatrix(Jn,n.coordinateSystem,n.reversedDepth)));let g=0;if(this.sortObjects){Jn.copy(this.matrixWorld).invert(),Dr.setFromMatrixPosition(n.matrixWorld).applyMatrix4(Jn),Wc.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(Jn);for(let v=0,w=h.length;v<w;v++)if(h[v].visible&&h[v].active){const S=h[v].geometryIndex;this.getMatrixAt(v,Jn),this.getBoundingSphereAt(S,Ts).applyMatrix4(Jn);let E=!1;if(d&&(E=!m.intersectsSphere(Ts)),!E){const y=f[S],A=Td.subVectors(Ts.center,Dr).dot(Wc);zo.push(y.start,y.count,A,v)}}const M=zo.list,_=this.customSort;_===null?M.sort(r.transparent?Md:_d):_.call(this,M,n);for(let v=0,w=M.length;v<w;v++){const S=M[v];c[g]=S.start*o*l,u[g]=S.count*l,x[g]=S.index,g++}zo.reset()}else for(let M=0,_=h.length;M<_;M++)if(h[M].visible&&h[M].active){const v=h[M].geometryIndex;let w=!1;if(d&&(this.getMatrixAt(M,Jn),this.getBoundingSphereAt(v,Ts).applyMatrix4(Jn),w=!m.intersectsSphere(Ts)),!w){const S=f[v];c[g]=S.start*o*l,u[g]=S.count*l,x[g]=M,g++}}p.needsUpdate=!0,this._multiDrawCount=g,this._visibilityChanged=!1}onBeforeShadow(t,e,n,i,r,a){this.onBeforeRender(t,null,i,r,a)}}class Su extends vr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Qa=new B,ja=new B,qc=new ge,Ir=new uc,Ea=new Ui,Oo=new B,Xc=new B;class Cd extends Sn{constructor(t=new Ce,e=new Su){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Qa.fromBufferAttribute(e,i-1),ja.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Qa.distanceTo(ja);t.setAttribute("lineDistance",new se(n,1))}else ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(i),Ea.radius+=r,t.ray.intersectsSphere(Ea)===!1)return;qc.copy(i).invert(),Ir.copy(t.ray).applyMatrix4(qc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,c=n.index,f=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=h){const g=c.getX(x),M=c.getX(x+1),_=Aa(this,t,Ir,l,g,M,x);_&&e.push(_)}if(this.isLineLoop){const x=c.getX(p-1),m=c.getX(d),g=Aa(this,t,Ir,l,x,m,p-1);g&&e.push(g)}}else{const d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=h){const g=Aa(this,t,Ir,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){const x=Aa(this,t,Ir,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Aa(s,t,e,n,i,r,a){const o=s.geometry.attributes.position;if(Qa.fromBufferAttribute(o,i),ja.fromBufferAttribute(o,r),e.distanceSqToSegment(Qa,ja,Oo,Xc)>n)return;Oo.applyMatrix4(s.matrixWorld);const h=t.ray.origin.distanceTo(Oo);if(!(h<t.near||h>t.far))return{distance:h,point:Xc.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const $c=new B,Yc=new B;class Rd extends Cd{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)$c.fromBufferAttribute(e,i),Yc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+$c.distanceTo(Yc);t.setAttribute("lineDistance",new se(n,1))}else ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class wu extends An{constructor(t=[],e=Us,n,i,r,a,o,l,h,c){super(t,e,n,i,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class On extends An{constructor(t,e,n,i,r,a,o,l,h){super(t,e,n,i,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fs extends An{constructor(t,e,n=ci,i,r,a,o=Fn,l=Fn,h,c=ts,u=1){if(c!==ts&&c!==Ps)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,i,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new lc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Pd extends Fs{constructor(t,e=ci,n=Us,i,r,a=Fn,o=Fn,l,h=ts){const c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,n,i,r,a,o,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Tu extends An{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Un extends Ce{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],h=[],c=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new se(h,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(u,2));function p(x,m,g,M,_,v,w,S,E,y,A){const L=v/E,N=w/y,F=v/2,H=w/2,W=S/2,k=E+1,Y=y+1;let O=0,K=0;const et=new B;for(let lt=0;lt<Y;lt++){const gt=lt*N-H;for(let Et=0;Et<k;Et++){const Ft=Et*L-F;et[x]=Ft*M,et[m]=gt*_,et[g]=W,h.push(et.x,et.y,et.z),et[x]=0,et[m]=0,et[g]=S>0?1:-1,c.push(et.x,et.y,et.z),u.push(Et/E),u.push(1-lt/y),O+=1}}for(let lt=0;lt<y;lt++)for(let gt=0;gt<E;gt++){const Et=f+gt+k*lt,Ft=f+gt+k*(lt+1),Gt=f+(gt+1)+k*(lt+1),$t=f+(gt+1)+k*lt;l.push(Et,Ft,$t),l.push(Ft,Gt,$t),K+=6}o.addGroup(d,K,A),d+=K,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Un(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Qr extends Ce{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],l=[],h=new B,c=new Lt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;h.x=t*Math.cos(d),h.y=t*Math.sin(d),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[f]/t+1)/2,c.y=(a[f+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(o,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class hn extends Ce{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const h=this;i=Math.floor(i),r=Math.floor(r);const c=[],u=[],f=[],d=[];let p=0;const x=[],m=n/2;let g=0;M(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(d,2));function M(){const v=new B,w=new B;let S=0;const E=(e-t)/n;for(let y=0;y<=r;y++){const A=[],L=y/r,N=L*(e-t)+t;for(let F=0;F<=i;F++){const H=F/i,W=H*l+o,k=Math.sin(W),Y=Math.cos(W);w.x=N*k,w.y=-L*n+m,w.z=N*Y,u.push(w.x,w.y,w.z),v.set(k,E,Y).normalize(),f.push(v.x,v.y,v.z),d.push(H,1-L),A.push(p++)}x.push(A)}for(let y=0;y<i;y++)for(let A=0;A<r;A++){const L=x[A][y],N=x[A+1][y],F=x[A+1][y+1],H=x[A][y+1];(t>0||A!==0)&&(c.push(L,N,H),S+=3),(e>0||A!==r-1)&&(c.push(N,F,H),S+=3)}h.addGroup(g,S,0),g+=S}function _(v){const w=p,S=new Lt,E=new B;let y=0;const A=v===!0?t:e,L=v===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,m*L,0),f.push(0,L,0),d.push(.5,.5),p++;const N=p;for(let F=0;F<=i;F++){const W=F/i*l+o,k=Math.cos(W),Y=Math.sin(W);E.x=A*Y,E.y=m*L,E.z=A*k,u.push(E.x,E.y,E.z),f.push(0,L,0),S.x=k*.5+.5,S.y=Y*.5*L+.5,d.push(S.x,S.y),p++}for(let F=0;F<i;F++){const H=w+F,W=N+F;v===!0?c.push(W,W+1,H):c.push(W+1,W,H),y+=3}h.addGroup(g,y,v===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class zs extends hn{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new zs(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class dc extends Ce{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),h(n),c(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const _=new B,v=new B,w=new B;for(let S=0;S<e.length;S+=3)d(e[S+0],_),d(e[S+1],v),d(e[S+2],w),l(_,v,w,M)}function l(M,_,v,w){const S=w+1,E=[];for(let y=0;y<=S;y++){E[y]=[];const A=M.clone().lerp(v,y/S),L=_.clone().lerp(v,y/S),N=S-y;for(let F=0;F<=N;F++)F===0&&y===S?E[y][F]=A:E[y][F]=A.clone().lerp(L,F/N)}for(let y=0;y<S;y++)for(let A=0;A<2*(S-y)-1;A++){const L=Math.floor(A/2);A%2===0?(f(E[y][L+1]),f(E[y+1][L]),f(E[y][L])):(f(E[y][L+1]),f(E[y+1][L+1]),f(E[y+1][L]))}}function h(M){const _=new B;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(M),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function c(){const M=new B;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];const v=m(M)/2/Math.PI+.5,w=g(M)/Math.PI+.5;a.push(v,1-w)}p(),u()}function u(){for(let M=0;M<a.length;M+=6){const _=a[M+0],v=a[M+2],w=a[M+4],S=Math.max(_,v,w),E=Math.min(_,v,w);S>.9&&E<.1&&(_<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),w<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,_){const v=M*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function p(){const M=new B,_=new B,v=new B,w=new B,S=new Lt,E=new Lt,y=new Lt;for(let A=0,L=0;A<r.length;A+=9,L+=6){M.set(r[A+0],r[A+1],r[A+2]),_.set(r[A+3],r[A+4],r[A+5]),v.set(r[A+6],r[A+7],r[A+8]),S.set(a[L+0],a[L+1]),E.set(a[L+2],a[L+3]),y.set(a[L+4],a[L+5]),w.copy(M).add(_).add(v).divideScalar(3);const N=m(w);x(S,L+0,M,N),x(E,L+2,_,N),x(y,L+4,v,N)}}function x(M,_,v,w){w<0&&M.x===1&&(a[_]=M.x-1),v.x===0&&v.z===0&&(a[_]=w/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dc(t.vertices,t.indices,t.radius,t.detail)}}class Oi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ve("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),h=n[i]-a,h<0)o=i+1;else if(h>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const c=n[i],f=n[i+1]-c,d=(a-c)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new Lt:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new B,i=[],r=[],a=[],o=new B,l=new ge;for(let d=0;d<=t;d++){const p=d/t;i[d]=this.getTangentAt(p,new B)}r[0]=new B,a[0]=new B;let h=Number.MAX_VALUE;const c=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),f<=h&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(Pe(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Pe(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class pc extends Oi{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Lt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=h-this.aY;l=f*c-d*u+this.aX,h=f*u+d*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Dd extends pc{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function mc(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){i(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,u){let f=(a-r)/h-(o-r)/(h+c)+(o-a)/c,d=(o-a)/c-(l-a)/(c+u)+(l-o)/u;f*=c,d*=c,i(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const Zc=new B,Kc=new B,Bo=new mc,ko=new mc,Vo=new mc;class Id extends Oi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new B){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=i[(o-1)%r]:(Kc.subVectors(i[0],i[1]).add(i[0]),h=Kc);const u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?c=i[(o+2)%r]:(Zc.subVectors(i[r-1],i[r-2]).add(i[r-1]),c=Zc),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(h.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(c),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Bo.initNonuniformCatmullRom(h.x,u.x,f.x,c.x,p,x,m),ko.initNonuniformCatmullRom(h.y,u.y,f.y,c.y,p,x,m),Vo.initNonuniformCatmullRom(h.z,u.z,f.z,c.z,p,x,m)}else this.curveType==="catmullrom"&&(Bo.initCatmullRom(h.x,u.x,f.x,c.x,this.tension),ko.initCatmullRom(h.y,u.y,f.y,c.y,this.tension),Vo.initCatmullRom(h.z,u.z,f.z,c.z,this.tension));return n.set(Bo.calc(l),ko.calc(l),Vo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new B().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Jc(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Ld(s,t){const e=1-s;return e*e*t}function Ud(s,t){return 2*(1-s)*s*t}function Nd(s,t){return s*s*t}function Vr(s,t,e,n){return Ld(s,t)+Ud(s,e)+Nd(s,n)}function Fd(s,t){const e=1-s;return e*e*e*t}function zd(s,t){const e=1-s;return 3*e*e*s*t}function Od(s,t){return 3*(1-s)*s*s*t}function Bd(s,t){return s*s*s*t}function Hr(s,t,e,n,i){return Fd(s,t)+zd(s,e)+Od(s,n)+Bd(s,i)}class Eu extends Oi{constructor(t=new Lt,e=new Lt,n=new Lt,i=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Lt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Hr(t,i.x,r.x,a.x,o.x),Hr(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kd extends Oi{constructor(t=new B,e=new B,n=new B,i=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new B){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Hr(t,i.x,r.x,a.x,o.x),Hr(t,i.y,r.y,a.y,o.y),Hr(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Au extends Oi{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vd extends Oi{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cu extends Oi{constructor(t=new Lt,e=new Lt,n=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Lt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Vr(t,i.x,r.x,a.x),Vr(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hd extends Oi{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Vr(t,i.x,r.x,a.x),Vr(t,i.y,r.y,a.y),Vr(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ru extends Oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],h=i[a],c=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Jc(o,l.x,h.x,c.x,u.x),Jc(o,l.y,h.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Lt().fromArray(i))}return this}}var Hl=Object.freeze({__proto__:null,ArcCurve:Dd,CatmullRomCurve3:Id,CubicBezierCurve:Eu,CubicBezierCurve3:kd,EllipseCurve:pc,LineCurve:Au,LineCurve3:Vd,QuadraticBezierCurve:Cu,QuadraticBezierCurve3:Hd,SplineCurve:Ru});class Gd extends Oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){const c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Hl[i.type]().fromJSON(i))}return this}}class Qc extends Gd{constructor(t){super(),this.type="Path",this.currentPoint=new Lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Au(this.currentPoint.clone(),new Lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Cu(this.currentPoint.clone(),new Lt(t,e),new Lt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new Eu(this.currentPoint.clone(),new Lt(t,e),new Lt(n,i),new Lt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Ru(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){const h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){const h=new pc(t,e,n,i,r,a,o,l);if(this.curves.length>0){const u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);const c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}let ur=class extends Qc{constructor(t){super(t),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Qc().fromJSON(i))}return this}};function Wd(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Pu(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,h;if(n&&(r=Zd(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let c=o,u=l;for(let f=e;f<i;f+=e){const d=s[f],p=s[f+1];d<o&&(o=d),p<l&&(l=p),d>c&&(c=d),p>u&&(u=p)}h=Math.max(c-o,u-l),h=h!==0?32767/h:0}return jr(r,a,e,o,l,h,0),a}function Pu(s,t,e,n,i){let r;if(i===a0(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=jc(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=jc(a/n|0,s[a],s[a+1],r);return r&&mr(r,r.next)&&(ea(r),r=r.next),r}function Os(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(mr(e,e.next)||dn(e.prev,e,e.next)===0)){if(ea(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function jr(s,t,e,n,i,r,a){if(!s)return;!a&&r&&t0(s,n,i,r);let o=s;for(;s.prev!==s.next;){const l=s.prev,h=s.next;if(r?Xd(s,n,i,r):qd(s)){t.push(l.i,s.i,h.i),ea(s),s=h.next,o=h.next;continue}if(s=h,s===o){a?a===1?(s=$d(Os(s),t),jr(s,t,e,n,i,r,2)):a===2&&Yd(s,t,e,n,i,r):jr(Os(s),t,e,n,i,r,1);break}}}function qd(s){const t=s.prev,e=s,n=s.next;if(dn(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,h=n.y,c=Math.min(i,r,a),u=Math.min(o,l,h),f=Math.max(i,r,a),d=Math.max(o,l,h);let p=n.next;for(;p!==t;){if(p.x>=c&&p.x<=f&&p.y>=u&&p.y<=d&&zr(i,o,r,l,a,h,p.x,p.y)&&dn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Xd(s,t,e,n){const i=s.prev,r=s,a=s.next;if(dn(i,r,a)>=0)return!1;const o=i.x,l=r.x,h=a.x,c=i.y,u=r.y,f=a.y,d=Math.min(o,l,h),p=Math.min(c,u,f),x=Math.max(o,l,h),m=Math.max(c,u,f),g=Gl(d,p,t,e,n),M=Gl(x,m,t,e,n);let _=s.prevZ,v=s.nextZ;for(;_&&_.z>=g&&v&&v.z<=M;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==a&&zr(o,c,l,u,h,f,_.x,_.y)&&dn(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==a&&zr(o,c,l,u,h,f,v.x,v.y)&&dn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=g;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==a&&zr(o,c,l,u,h,f,_.x,_.y)&&dn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=M;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==a&&zr(o,c,l,u,h,f,v.x,v.y)&&dn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function $d(s,t){let e=s;do{const n=e.prev,i=e.next.next;!mr(n,i)&&Iu(n,e,e.next,i)&&ta(n,i)&&ta(i,n)&&(t.push(n.i,e.i,i.i),ea(e),ea(e.next),e=s=i),e=e.next}while(e!==s);return Os(e)}function Yd(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&i0(a,o)){let l=Lu(a,o);a=Os(a,a.next),l=Os(l,l.next),jr(a,t,e,n,i,r,0),jr(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Zd(s,t,e,n){const i=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,h=Pu(s,o,l,n,!1);h===h.next&&(h.steiner=!0),i.push(n0(h))}i.sort(Kd);for(let r=0;r<i.length;r++)e=Jd(i[r],e);return e}function Kd(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Jd(s,t){const e=Qd(s,t);if(!e)return t;const n=Lu(e,s);return Os(n,n.next),Os(e,e.next)}function Qd(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,a;if(mr(s,e))return e;do{if(mr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,h=a.y;let c=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Du(i<h?n:r,i,l,h,i<h?r:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);ta(e,s)&&(u<c||u===c&&(e.x>a.x||e.x===a.x&&jd(a,e)))&&(a=e,c=u)}e=e.next}while(e!==o);return a}function jd(s,t){return dn(s.prev,s,t.prev)<0&&dn(t.next,s,s.next)<0}function t0(s,t,e,n){let i=s;do i.z===0&&(i.z=Gl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,e0(i)}function e0(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let h=0;h<e&&(o++,a=a.nextZ,!!a);h++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function Gl(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function n0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Du(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function zr(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&Du(s,t,e,n,i,r,a,o)}function i0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!s0(s,t)&&(ta(s,t)&&ta(t,s)&&r0(s,t)&&(dn(s.prev,s,t.prev)||dn(s,t.prev,t))||mr(s,t)&&dn(s.prev,s,s.next)>0&&dn(t.prev,t,t.next)>0)}function dn(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function mr(s,t){return s.x===t.x&&s.y===t.y}function Iu(s,t,e,n){const i=Ra(dn(s,t,e)),r=Ra(dn(s,t,n)),a=Ra(dn(e,n,s)),o=Ra(dn(e,n,t));return!!(i!==r&&a!==o||i===0&&Ca(s,e,t)||r===0&&Ca(s,n,t)||a===0&&Ca(e,s,n)||o===0&&Ca(e,t,n))}function Ca(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ra(s){return s>0?1:s<0?-1:0}function s0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Iu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ta(s,t){return dn(s.prev,s,s.next)<0?dn(s,t,s.next)>=0&&dn(s,s.prev,t)>=0:dn(s,t,s.prev)<0||dn(s,s.next,t)<0}function r0(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Lu(s,t){const e=Wl(s.i,s.x,s.y),n=Wl(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function jc(s,t,e,n){const i=Wl(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ea(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Wl(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function a0(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class o0{static triangulate(t,e,n=2){return Wd(t,e,n)}}class Ds{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Ds.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];th(t),eh(n,t);let a=t.length;e.forEach(th);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,eh(n,e[l]);const o=o0.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function th(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function eh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Ls extends Ce{constructor(t=new ur([new Lt(.5,.5),new Lt(-.5,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){const h=t[o];a(h)}this.setAttribute("position",new se(i,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function a(o){const l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:l0;let _,v=!1,w,S,E,y;if(g){_=g.getSpacedPoints(c),v=!0,f=!1;const bt=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(c,bt),S=new B,E=new B,y=new B}f||(m=0,d=0,p=0,x=0);const A=o.extractPoints(h);let L=A.shape;const N=A.holes;if(!Ds.isClockWise(L)){L=L.reverse();for(let bt=0,Pt=N.length;bt<Pt;bt++){const Rt=N[bt];Ds.isClockWise(Rt)&&(N[bt]=Rt.reverse())}}function H(bt){const Rt=10000000000000001e-36;let kt=bt[0];for(let Bt=1;Bt<=bt.length;Bt++){const Ot=Bt%bt.length,jt=bt[Ot],ie=jt.x-kt.x,V=jt.y-kt.y,C=ie*ie+V*V,j=Math.max(Math.abs(jt.x),Math.abs(jt.y),Math.abs(kt.x),Math.abs(kt.y)),vt=Rt*j*j;if(C<=vt){bt.splice(Ot,1),Bt--;continue}kt=jt}}H(L),N.forEach(H);const W=N.length,k=L;for(let bt=0;bt<W;bt++){const Pt=N[bt];L=L.concat(Pt)}function Y(bt,Pt,Rt){return Pt||Oe("ExtrudeGeometry: vec does not exist"),bt.clone().addScaledVector(Pt,Rt)}const O=L.length;function K(bt,Pt,Rt){let kt,Bt,Ot;const jt=bt.x-Pt.x,ie=bt.y-Pt.y,V=Rt.x-bt.x,C=Rt.y-bt.y,j=jt*jt+ie*ie,vt=jt*C-ie*V;if(Math.abs(vt)>Number.EPSILON){const R=Math.sqrt(j),b=Math.sqrt(V*V+C*C),P=Pt.x-ie/R,T=Pt.y+jt/R,I=Rt.x-C/b,G=Rt.y+V/b,tt=((I-P)*C-(G-T)*V)/(jt*C-ie*V);kt=P+jt*tt-bt.x,Bt=T+ie*tt-bt.y;const q=kt*kt+Bt*Bt;if(q<=2)return new Lt(kt,Bt);Ot=Math.sqrt(q/2)}else{let R=!1;jt>Number.EPSILON?V>Number.EPSILON&&(R=!0):jt<-Number.EPSILON?V<-Number.EPSILON&&(R=!0):Math.sign(ie)===Math.sign(C)&&(R=!0),R?(kt=-ie,Bt=jt,Ot=Math.sqrt(j)):(kt=jt,Bt=ie,Ot=Math.sqrt(j/2))}return new Lt(kt/Ot,Bt/Ot)}const et=[];for(let bt=0,Pt=k.length,Rt=Pt-1,kt=bt+1;bt<Pt;bt++,Rt++,kt++)Rt===Pt&&(Rt=0),kt===Pt&&(kt=0),et[bt]=K(k[bt],k[Rt],k[kt]);const lt=[];let gt,Et=et.concat();for(let bt=0,Pt=W;bt<Pt;bt++){const Rt=N[bt];gt=[];for(let kt=0,Bt=Rt.length,Ot=Bt-1,jt=kt+1;kt<Bt;kt++,Ot++,jt++)Ot===Bt&&(Ot=0),jt===Bt&&(jt=0),gt[kt]=K(Rt[kt],Rt[Ot],Rt[jt]);lt.push(gt),Et=Et.concat(gt)}let Ft;if(m===0)Ft=Ds.triangulateShape(k,N);else{const bt=[],Pt=[];for(let Rt=0;Rt<m;Rt++){const kt=Rt/m,Bt=d*Math.cos(kt*Math.PI/2),Ot=p*Math.sin(kt*Math.PI/2)+x;for(let jt=0,ie=k.length;jt<ie;jt++){const V=Y(k[jt],et[jt],Ot);Wt(V.x,V.y,-Bt),kt===0&&bt.push(V)}for(let jt=0,ie=W;jt<ie;jt++){const V=N[jt];gt=lt[jt];const C=[];for(let j=0,vt=V.length;j<vt;j++){const R=Y(V[j],gt[j],Ot);Wt(R.x,R.y,-Bt),kt===0&&C.push(R)}kt===0&&Pt.push(C)}}Ft=Ds.triangulateShape(bt,Pt)}const Gt=Ft.length,$t=p+x;for(let bt=0;bt<O;bt++){const Pt=f?Y(L[bt],Et[bt],$t):L[bt];v?(E.copy(w.normals[0]).multiplyScalar(Pt.x),S.copy(w.binormals[0]).multiplyScalar(Pt.y),y.copy(_[0]).add(E).add(S),Wt(y.x,y.y,y.z)):Wt(Pt.x,Pt.y,0)}for(let bt=1;bt<=c;bt++)for(let Pt=0;Pt<O;Pt++){const Rt=f?Y(L[Pt],Et[Pt],$t):L[Pt];v?(E.copy(w.normals[bt]).multiplyScalar(Rt.x),S.copy(w.binormals[bt]).multiplyScalar(Rt.y),y.copy(_[bt]).add(E).add(S),Wt(y.x,y.y,y.z)):Wt(Rt.x,Rt.y,u/c*bt)}for(let bt=m-1;bt>=0;bt--){const Pt=bt/m,Rt=d*Math.cos(Pt*Math.PI/2),kt=p*Math.sin(Pt*Math.PI/2)+x;for(let Bt=0,Ot=k.length;Bt<Ot;Bt++){const jt=Y(k[Bt],et[Bt],kt);Wt(jt.x,jt.y,u+Rt)}for(let Bt=0,Ot=N.length;Bt<Ot;Bt++){const jt=N[Bt];gt=lt[Bt];for(let ie=0,V=jt.length;ie<V;ie++){const C=Y(jt[ie],gt[ie],kt);v?Wt(C.x,C.y+_[c-1].y,_[c-1].x+Rt):Wt(C.x,C.y,u+Rt)}}}mt(),yt();function mt(){const bt=i.length/3;if(f){let Pt=0,Rt=O*Pt;for(let kt=0;kt<Gt;kt++){const Bt=Ft[kt];Qt(Bt[2]+Rt,Bt[1]+Rt,Bt[0]+Rt)}Pt=c+m*2,Rt=O*Pt;for(let kt=0;kt<Gt;kt++){const Bt=Ft[kt];Qt(Bt[0]+Rt,Bt[1]+Rt,Bt[2]+Rt)}}else{for(let Pt=0;Pt<Gt;Pt++){const Rt=Ft[Pt];Qt(Rt[2],Rt[1],Rt[0])}for(let Pt=0;Pt<Gt;Pt++){const Rt=Ft[Pt];Qt(Rt[0]+O*c,Rt[1]+O*c,Rt[2]+O*c)}}n.addGroup(bt,i.length/3-bt,0)}function yt(){const bt=i.length/3;let Pt=0;At(k,Pt),Pt+=k.length;for(let Rt=0,kt=N.length;Rt<kt;Rt++){const Bt=N[Rt];At(Bt,Pt),Pt+=Bt.length}n.addGroup(bt,i.length/3-bt,1)}function At(bt,Pt){let Rt=bt.length;for(;--Rt>=0;){const kt=Rt;let Bt=Rt-1;Bt<0&&(Bt=bt.length-1);for(let Ot=0,jt=c+m*2;Ot<jt;Ot++){const ie=O*Ot,V=O*(Ot+1),C=Pt+kt+ie,j=Pt+Bt+ie,vt=Pt+Bt+V,R=Pt+kt+V;oe(C,j,vt,R)}}}function Wt(bt,Pt,Rt){l.push(bt),l.push(Pt),l.push(Rt)}function Qt(bt,Pt,Rt){le(bt),le(Pt),le(Rt);const kt=i.length/3,Bt=M.generateTopUV(n,i,kt-3,kt-2,kt-1);ue(Bt[0]),ue(Bt[1]),ue(Bt[2])}function oe(bt,Pt,Rt,kt){le(bt),le(Pt),le(kt),le(Pt),le(Rt),le(kt);const Bt=i.length/3,Ot=M.generateSideWallUV(n,i,Bt-6,Bt-3,Bt-2,Bt-1);ue(Ot[0]),ue(Ot[1]),ue(Ot[3]),ue(Ot[1]),ue(Ot[2]),ue(Ot[3])}function le(bt){i.push(l[bt*3+0]),i.push(l[bt*3+1]),i.push(l[bt*3+2])}function ue(bt){r.push(bt.x),r.push(bt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return c0(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Hl[i.type]().fromJSON(i)),new Ls(n,t.options)}}const l0={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],h=t[i*3],c=t[i*3+1];return[new Lt(r,a),new Lt(o,l),new Lt(h,c)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],h=t[n*3],c=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-c)<Math.abs(a-h)?[new Lt(a,1-l),new Lt(h,1-u),new Lt(f,1-p),new Lt(x,1-g)]:[new Lt(o,1-l),new Lt(c,1-u),new Lt(d,1-p),new Lt(m,1-g)]}};function c0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class gc extends dc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new gc(t.radius,t.detail)}}class ro extends Ce{constructor(t=[new Lt(0,-.5),new Lt(.5,0),new Lt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Pe(i,0,Math.PI*2);const r=[],a=[],o=[],l=[],h=[],c=1/e,u=new B,f=new Lt,d=new B,p=new B,x=new B;let m=0,g=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let M=0;M<=e;M++){const _=n+M*c*i,v=Math.sin(_),w=Math.cos(_);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*v,u.y=t[S].y,u.z=t[S].x*w,a.push(u.x,u.y,u.z),f.x=M/e,f.y=S/(t.length-1),o.push(f.x,f.y);const E=l[3*S+0]*v,y=l[3*S+1],A=l[3*S+0]*w;h.push(E,y,A)}}for(let M=0;M<e;M++)for(let _=0;_<t.length-1;_++){const v=_+M*t.length,w=v,S=v+t.length,E=v+t.length+1,y=v+1;r.push(w,S,y),r.push(E,y,S)}this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("uv",new se(o,2)),this.setAttribute("normal",new se(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ro(t.points,t.segments,t.phiStart,t.phiLength)}}class on extends Ce{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),h=o+1,c=l+1,u=t/o,f=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<c;g++){const M=g*f-a;for(let _=0;_<h;_++){const v=_*u-r;p.push(v,-M,0),x.push(0,0,1),m.push(_/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){const _=M+h*g,v=M+h*(g+1),w=M+1+h*(g+1),S=M+1+h*g;d.push(_,v,S),d.push(v,w,S)}this.setIndex(d),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.width,t.height,t.widthSegments,t.heightSegments)}}class Bs extends Ce{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let h=0;const c=[],u=new B,f=new B,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){const M=[],_=g/n,v=a+_*o,w=t*Math.cos(v),S=Math.sqrt(t*t-w*w);let E=0;g===0&&a===0?E=.5/e:g===n&&l===Math.PI&&(E=-.5/e);for(let y=0;y<=e;y++){const A=y/e,L=i+A*r;u.x=-S*Math.cos(L),u.y=w,u.z=S*Math.sin(L),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(A+E,1-_),M.push(h++)}c.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){const _=c[g][M+1],v=c[g][M],w=c[g+1][M],S=c[g+1][M+1];(g!==0||a>0)&&d.push(_,v,S),(g!==n-1||l<Math.PI)&&d.push(v,w,S)}this.setIndex(d),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function gr(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(nh(i))i.isRenderTargetTexture?(ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(nh(i[0])){const r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function $n(s){const t={};for(let e=0;e<s.length;e++){const n=gr(s[e]);for(const i in n)t[i]=n[i]}return t}function nh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function h0(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Uu(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}const to={clone:gr,merge:$n};var u0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ve extends vr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=u0,this.fragmentShader=f0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gr(t.uniforms),this.uniformsGroups=h0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Lt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new B().fromArray(i.value);break;case"v4":this.uniforms[n].value=new je().fromArray(i.value);break;case"m3":this.uniforms[n].value=new we().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class d0 extends Ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class en extends vr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class p0 extends en{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Lt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class m0 extends vr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class g0 extends vr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ho={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(ih(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!ih(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function ih(s){try{const t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class x0{constructor(t,e,n){const i=this;let r=!1,a=0,o=0,l;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,r===!1&&i.onStart!==void 0&&i.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,i.onProgress!==void 0&&i.onProgress(c,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){const u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,f=h.length;u<f;u+=2){const d=h[u],p=h[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const v0=new x0;class xc{constructor(t){this.manager=t!==void 0?t:v0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}xc.DEFAULT_MATERIAL_NAME="__DEFAULT";const nr=new WeakMap;class _0 extends xc{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Ho.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=nr.get(a);u===void 0&&(u=[],nr.set(a,u)),u.push({onLoad:e,onError:i})}return a}const o=Jr("img");function l(){c(),e&&e(this);const u=nr.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}nr.delete(this),r.manager.itemEnd(t)}function h(u){c(),i&&i(u),Ho.remove(`image:${t}`);const f=nr.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(u)}nr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ho.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class Nu extends xc{constructor(t){super(t)}load(t,e,n,i){const r=new An,a=new _0(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class vc extends Sn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Fu extends vc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Go=new ge,sh=new B,rh=new B;class zu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xs,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;sh.setFromMatrixPosition(t.matrixWorld),e.position.copy(sh),rh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rh),e.updateMatrixWorld(),Go.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Go,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===Kr||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Go)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Pa=new B,Da=new hi,Ti=new B;class Ou extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Pa,Da,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,Da,Ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Pa,Da,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,Da,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ls=new B,ah=new Lt,oh=new Lt;class jn extends Ou{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ja*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ls.x,ls.y).multiplyScalar(-t/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-t/ls.z)}getViewSize(t,e){return this.getViewBounds(t,ah,oh),e.subVectors(oh,ah)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(uo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/h,i*=a.width/l,n*=a.height/h}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class M0 extends zu{constructor(){super(new jn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Ja*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class y0 extends vc{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new M0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class _r extends Ou{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class b0 extends zu{constructor(){super(new _r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bu extends vc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new b0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Va extends Ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const ir=-90,sr=1;class S0 extends Sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new jn(ir,sr,t,e);i.layers=this.layers,this.add(i);const r=new jn(ir,sr,t,e);r.layers=this.layers,this.add(r);const a=new jn(ir,sr,t,e);a.layers=this.layers,this.add(a);const o=new jn(ir,sr,t,e);o.layers=this.layers,this.add(o);const l=new jn(ir,sr,t,e);l.layers=this.layers,this.add(l);const h=new jn(ir,sr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const h of e)this.remove(h);if(t===_i)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,h,c]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class w0 extends jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class T0{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=E0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function E0(){this._document.hidden===!1&&this.reset()}const lh=new ge;class A0{constructor(t,e,n=0,i=1/0){this.ray=new uc(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new cc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Oe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return lh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lh),this}intersectObject(t,e=!0,n=[]){return ql(t,this,n,e),n.sort(ch),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)ql(t[i],this,n,e);return n.sort(ch),n}}function ch(s,t){return s.distance-t.distance}function ql(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)ql(r[a],t,e,!0)}}class ku{static{ku.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){const r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}}function hh(s,t,e,n){const i=C0(n);switch(e){case mu:return s*t;case ia:return s*t/i.components*i.byteLength;case io:return s*t/i.components*i.byteLength;case Ns:return s*t*2/i.components*i.byteLength;case sc:return s*t*2/i.components*i.byteLength;case gu:return s*t*3/i.components*i.byteLength;case Zn:return s*t*4/i.components*i.byteLength;case rc:return s*t*4/i.components*i.byteLength;case za:case Oa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ba:case ka:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ul:case dl:return Math.max(s,16)*Math.max(t,8)/4;case hl:case fl:return Math.max(s,8)*Math.max(t,8)/2;case pl:case ml:case xl:case vl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case gl:case Xa:case _l:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case bl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case wl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case El:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Al:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Il:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ul:case Nl:case Fl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case zl:case Ol:return Math.ceil(s/4)*Math.ceil(t/4)*8;case $a:case Bl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function C0(s){switch(s){case Yn:case uu:return{byteLength:1,components:1};case Yr:case fu:case Ln:return{byteLength:2,components:1};case nc:case ic:return{byteLength:2,components:4};case ci:case ec:case ni:return{byteLength:4,components:1};case du:case pu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tc}}));typeof window<"u"&&(window.__THREE__?ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tc);function Vu(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function R0(s){const t=new WeakMap;function e(o,l){const h=o.array,c=o.usage,u=h.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,h,c),o.onUploadCallback();let d;if(h instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=s.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=s.SHORT;else if(h instanceof Uint32Array)d=s.UNSIGNED_INT;else if(h instanceof Int32Array)d=s.INT;else if(h instanceof Int8Array)d=s.BYTE;else if(h instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,h){const c=l.array,u=l.updateRanges;if(s.bindBuffer(h,o),u.length===0)s.bufferSubData(h,0,c);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const x=u[d];s.bufferSubData(h,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:i,remove:r,update:a}}var P0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D0=`#ifdef USE_ALPHAHASH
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
#endif`,I0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F0=`#ifdef USE_AOMAP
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
#endif`,z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O0=`#ifdef USE_BATCHING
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
#endif`,B0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G0=`#ifdef USE_IRIDESCENCE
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
#endif`,W0=`#ifdef USE_BUMPMAP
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,K0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,J0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,j0=`#define PI 3.141592653589793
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
} // validated`,tp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ep=`vec3 transformedNormal = objectNormal;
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
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",op=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lp=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xp=`#ifdef USE_GRADIENTMAP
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
}`,vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ap=`PhysicalMaterial material;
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
#endif`,Cp=`uniform sampler2D dfgLUT;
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
}`,Rp=`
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
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ip=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kp=`#if defined( USE_POINTS_UV )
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
#endif`,Vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xp=`#ifdef USE_MORPHTARGETS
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
#endif`,$p=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jp=`#ifdef USE_NORMALMAP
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
#endif`,tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mm=`float getShadowMask() {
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
}`,gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xm=`#ifdef USE_SKINNING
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
#endif`,vm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,Mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wm=`#ifdef USE_TRANSMISSION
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
#endif`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dm=`uniform sampler2D t2D;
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`#include <common>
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
}`,zm=`#if DEPTH_PACKING == 3200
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
}`,Om=`#define DISTANCE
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
}`,Bm=`#define DISTANCE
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`uniform float scale;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,qm=`uniform vec3 diffuse;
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
}`,Xm=`#define LAMBERT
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
}`,$m=`#define LAMBERT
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
}`,Ym=`#define MATCAP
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
}`,Zm=`#define MATCAP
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
}`,Km=`#define NORMAL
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
}`,Jm=`#define NORMAL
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
}`,Qm=`#define PHONG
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
}`,jm=`#define PHONG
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
}`,t1=`#define STANDARD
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
}`,e1=`#define STANDARD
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
}`,n1=`#define TOON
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
}`,i1=`#define TOON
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
}`,s1=`uniform float size;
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
}`,r1=`uniform vec3 diffuse;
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
}`,a1=`#include <common>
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
}`,o1=`uniform vec3 color;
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
}`,l1=`uniform float rotation;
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
}`,c1=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:P0,alphahash_pars_fragment:D0,alphamap_fragment:I0,alphamap_pars_fragment:L0,alphatest_fragment:U0,alphatest_pars_fragment:N0,aomap_fragment:F0,aomap_pars_fragment:z0,batching_pars_vertex:O0,batching_vertex:B0,begin_vertex:k0,beginnormal_vertex:V0,bsdfs:H0,iridescence_fragment:G0,bumpmap_pars_fragment:W0,clipping_planes_fragment:q0,clipping_planes_pars_fragment:X0,clipping_planes_pars_vertex:$0,clipping_planes_vertex:Y0,color_fragment:Z0,color_pars_fragment:K0,color_pars_vertex:J0,color_vertex:Q0,common:j0,cube_uv_reflection_fragment:tp,defaultnormal_vertex:ep,displacementmap_pars_vertex:np,displacementmap_vertex:ip,emissivemap_fragment:sp,emissivemap_pars_fragment:rp,colorspace_fragment:ap,colorspace_pars_fragment:op,envmap_fragment:lp,envmap_common_pars_fragment:cp,envmap_pars_fragment:hp,envmap_pars_vertex:up,envmap_physical_pars_fragment:bp,envmap_vertex:fp,fog_vertex:dp,fog_pars_vertex:pp,fog_fragment:mp,fog_pars_fragment:gp,gradientmap_pars_fragment:xp,lightmap_pars_fragment:vp,lights_lambert_fragment:_p,lights_lambert_pars_fragment:Mp,lights_pars_begin:yp,lights_toon_fragment:Sp,lights_toon_pars_fragment:wp,lights_phong_fragment:Tp,lights_phong_pars_fragment:Ep,lights_physical_fragment:Ap,lights_physical_pars_fragment:Cp,lights_fragment_begin:Rp,lights_fragment_maps:Pp,lights_fragment_end:Dp,lightprobes_pars_fragment:Ip,logdepthbuf_fragment:Lp,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:Np,logdepthbuf_vertex:Fp,map_fragment:zp,map_pars_fragment:Op,map_particle_fragment:Bp,map_particle_pars_fragment:kp,metalnessmap_fragment:Vp,metalnessmap_pars_fragment:Hp,morphinstance_vertex:Gp,morphcolor_vertex:Wp,morphnormal_vertex:qp,morphtarget_pars_vertex:Xp,morphtarget_vertex:$p,normal_fragment_begin:Yp,normal_fragment_maps:Zp,normal_pars_fragment:Kp,normal_pars_vertex:Jp,normal_vertex:Qp,normalmap_pars_fragment:jp,clearcoat_normal_fragment_begin:tm,clearcoat_normal_fragment_maps:em,clearcoat_pars_fragment:nm,iridescence_pars_fragment:im,opaque_fragment:sm,packing:rm,premultiplied_alpha_fragment:am,project_vertex:om,dithering_fragment:lm,dithering_pars_fragment:cm,roughnessmap_fragment:hm,roughnessmap_pars_fragment:um,shadowmap_pars_fragment:fm,shadowmap_pars_vertex:dm,shadowmap_vertex:pm,shadowmask_pars_fragment:mm,skinbase_vertex:gm,skinning_pars_vertex:xm,skinning_vertex:vm,skinnormal_vertex:_m,specularmap_fragment:Mm,specularmap_pars_fragment:ym,tonemapping_fragment:bm,tonemapping_pars_fragment:Sm,transmission_fragment:wm,transmission_pars_fragment:Tm,uv_pars_fragment:Em,uv_pars_vertex:Am,uv_vertex:Cm,worldpos_vertex:Rm,background_vert:Pm,background_frag:Dm,backgroundCube_vert:Im,backgroundCube_frag:Lm,cube_vert:Um,cube_frag:Nm,depth_vert:Fm,depth_frag:zm,distance_vert:Om,distance_frag:Bm,equirect_vert:km,equirect_frag:Vm,linedashed_vert:Hm,linedashed_frag:Gm,meshbasic_vert:Wm,meshbasic_frag:qm,meshlambert_vert:Xm,meshlambert_frag:$m,meshmatcap_vert:Ym,meshmatcap_frag:Zm,meshnormal_vert:Km,meshnormal_frag:Jm,meshphong_vert:Qm,meshphong_frag:jm,meshphysical_vert:t1,meshphysical_frag:e1,meshtoon_vert:n1,meshtoon_frag:i1,points_vert:s1,points_frag:r1,shadow_vert:a1,shadow_frag:o1,sprite_vert:l1,sprite_frag:c1},Jt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new B},probesMax:{value:new B},probesResolution:{value:new B}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},Pi={basic:{uniforms:$n([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:$n([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:$n([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:$n([Jt.common,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.roughnessmap,Jt.metalnessmap,Jt.fog,Jt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:$n([Jt.common,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.gradientmap,Jt.fog,Jt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:$n([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:$n([Jt.points,Jt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:$n([Jt.common,Jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:$n([Jt.common,Jt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:$n([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:$n([Jt.sprite,Jt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distance:{uniforms:$n([Jt.common,Jt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distance_vert,fragmentShader:Ae.distance_frag},shadow:{uniforms:$n([Jt.lights,Jt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};Pi.physical={uniforms:$n([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};const Ia={r:0,b:0,g:0},h1=new ge,Hu=new we;Hu.set(-1,0,0,0,1,0,0,0,1);function u1(s,t,e,n,i,r){const a=new Xt(0);let o=i===!0?0:1,l,h,c=null,u=0,f=null;function d(M){let _=M.isScene===!0?M.background:null;if(_&&_.isTexture){const v=M.backgroundBlurriness>0;_=t.get(_,v)}return _}function p(M){let _=!1;const v=d(M);v===null?m(a,o):v&&v.isColor&&(m(v,1),_=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(M,_){const v=d(_);v&&(v.isCubeTexture||v.mapping===no)?(h===void 0&&(h=new he(new Un(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:gr(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(h1.makeRotationFromEuler(_.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Hu),h.material.toneMapped=Ne.getTransfer(v.colorSpace)!==Xe,(c!==v||u!==v.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,c=v,u=v.version,f=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new he(new on(2,2),new Ve({name:"BackgroundMaterial",uniforms:gr(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Ne.getTransfer(v.colorSpace)!==Xe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(c!==v||u!==v.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,c=v,u=v.version,f=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,_){M.getRGB(Ia,Uu(s)),e.buffers.color.setClear(Ia.r,Ia.g,Ia.b,_,r)}function g(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),o=_,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:p,addToRenderList:x,dispose:g}}function f1(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(N,F,H,W,k){let Y=!1;const O=u(N,W,H,F);r!==O&&(r=O,h(r.object)),Y=d(N,W,H,k),Y&&p(N,W,H,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,v(N,F,H,W),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function h(N){return s.bindVertexArray(N)}function c(N){return s.deleteVertexArray(N)}function u(N,F,H,W){const k=W.wireframe===!0;let Y=n[F.id];Y===void 0&&(Y={},n[F.id]=Y);const O=N.isInstancedMesh===!0?N.id:0;let K=Y[O];K===void 0&&(K={},Y[O]=K);let et=K[H.id];et===void 0&&(et={},K[H.id]=et);let lt=et[k];return lt===void 0&&(lt=f(l()),et[k]=lt),lt}function f(N){const F=[],H=[],W=[];for(let k=0;k<e;k++)F[k]=0,H[k]=0,W[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:H,attributeDivisors:W,object:N,attributes:{},index:null}}function d(N,F,H,W){const k=r.attributes,Y=F.attributes;let O=0;const K=H.getAttributes();for(const et in K)if(K[et].location>=0){const gt=k[et];let Et=Y[et];if(Et===void 0&&(et==="instanceMatrix"&&N.instanceMatrix&&(Et=N.instanceMatrix),et==="instanceColor"&&N.instanceColor&&(Et=N.instanceColor)),gt===void 0||gt.attribute!==Et||Et&&gt.data!==Et.data)return!0;O++}return r.attributesNum!==O||r.index!==W}function p(N,F,H,W){const k={},Y=F.attributes;let O=0;const K=H.getAttributes();for(const et in K)if(K[et].location>=0){let gt=Y[et];gt===void 0&&(et==="instanceMatrix"&&N.instanceMatrix&&(gt=N.instanceMatrix),et==="instanceColor"&&N.instanceColor&&(gt=N.instanceColor));const Et={};Et.attribute=gt,gt&&gt.data&&(Et.data=gt.data),k[et]=Et,O++}r.attributes=k,r.attributesNum=O,r.index=W}function x(){const N=r.newAttributes;for(let F=0,H=N.length;F<H;F++)N[F]=0}function m(N){g(N,0)}function g(N,F){const H=r.newAttributes,W=r.enabledAttributes,k=r.attributeDivisors;H[N]=1,W[N]===0&&(s.enableVertexAttribArray(N),W[N]=1),k[N]!==F&&(s.vertexAttribDivisor(N,F),k[N]=F)}function M(){const N=r.newAttributes,F=r.enabledAttributes;for(let H=0,W=F.length;H<W;H++)F[H]!==N[H]&&(s.disableVertexAttribArray(H),F[H]=0)}function _(N,F,H,W,k,Y,O){O===!0?s.vertexAttribIPointer(N,F,H,k,Y):s.vertexAttribPointer(N,F,H,W,k,Y)}function v(N,F,H,W){x();const k=W.attributes,Y=H.getAttributes(),O=F.defaultAttributeValues;for(const K in Y){const et=Y[K];if(et.location>=0){let lt=k[K];if(lt===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(lt=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(lt=N.instanceColor)),lt!==void 0){const gt=lt.normalized,Et=lt.itemSize,Ft=t.get(lt);if(Ft===void 0)continue;const Gt=Ft.buffer,$t=Ft.type,mt=Ft.bytesPerElement,yt=$t===s.INT||$t===s.UNSIGNED_INT||lt.gpuType===ec;if(lt.isInterleavedBufferAttribute){const At=lt.data,Wt=At.stride,Qt=lt.offset;if(At.isInstancedInterleavedBuffer){for(let oe=0;oe<et.locationSize;oe++)g(et.location+oe,At.meshPerAttribute);N.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let oe=0;oe<et.locationSize;oe++)m(et.location+oe);s.bindBuffer(s.ARRAY_BUFFER,Gt);for(let oe=0;oe<et.locationSize;oe++)_(et.location+oe,Et/et.locationSize,$t,gt,Wt*mt,(Qt+Et/et.locationSize*oe)*mt,yt)}else{if(lt.isInstancedBufferAttribute){for(let At=0;At<et.locationSize;At++)g(et.location+At,lt.meshPerAttribute);N.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let At=0;At<et.locationSize;At++)m(et.location+At);s.bindBuffer(s.ARRAY_BUFFER,Gt);for(let At=0;At<et.locationSize;At++)_(et.location+At,Et/et.locationSize,$t,gt,Et*mt,Et/et.locationSize*At*mt,yt)}}else if(O!==void 0){const gt=O[K];if(gt!==void 0)switch(gt.length){case 2:s.vertexAttrib2fv(et.location,gt);break;case 3:s.vertexAttrib3fv(et.location,gt);break;case 4:s.vertexAttrib4fv(et.location,gt);break;default:s.vertexAttrib1fv(et.location,gt)}}}}M()}function w(){A();for(const N in n){const F=n[N];for(const H in F){const W=F[H];for(const k in W){const Y=W[k];for(const O in Y)c(Y[O].object),delete Y[O];delete W[k]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;const F=n[N.id];for(const H in F){const W=F[H];for(const k in W){const Y=W[k];for(const O in Y)c(Y[O].object),delete Y[O];delete W[k]}}delete n[N.id]}function E(N){for(const F in n){const H=n[F];for(const W in H){const k=H[W];if(k[N.id]===void 0)continue;const Y=k[N.id];for(const O in Y)c(Y[O].object),delete Y[O];delete k[N.id]}}}function y(N){for(const F in n){const H=n[F],W=N.isInstancedMesh===!0?N.id:0,k=H[W];if(k!==void 0){for(const Y in k){const O=k[Y];for(const K in O)c(O[K].object),delete O[K];delete k[Y]}delete H[W],Object.keys(H).length===0&&delete n[F]}}}function A(){L(),a=!0,r!==i&&(r=i,h(r.object))}function L(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:L,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function d1(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,c){c!==0&&(s.drawArraysInstanced(n,l,h,c),e.update(h,n,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,c);let f=0;for(let d=0;d<c;d++)f+=h[d];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function p1(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(E){return!(E!==Zn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const y=E===Ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Yn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ni&&!y)}function l(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const c=l(h);c!==h&&(ve("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&f===!1&&ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:v,maxSamples:w,samples:S}}function m1(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new us,o=new we,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=c(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?c(null):h();else{const M=r?0:n,_=M*4;let v=g.clippingState||null;l.value=v,v=c(p,f,_,d);for(let w=0;w!==_;++w)v[w]=e[w];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,f,d,p){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,p!==!0||m===null){const g=d+x*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,v=d;_!==x;++_,v+=4)a.copy(u[_]).applyMatrix4(M,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}const ms=4,uh=[.125,.215,.35,.446,.526,.582],Rs=20,g1=256,Lr=new _r,fh=new Xt;let Wo=null,qo=0,Xo=0,$o=!1;const x1=new B;class na{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=x1}=r;Wo=this._renderer.getRenderTarget(),qo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),$o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Wo,qo,Xo),this._renderer.xr.enabled=$o,t.scissorTest=!1,rr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Us||t.mapping===dr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wo=this._renderer.getRenderTarget(),qo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),$o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Ln,format:Zn,colorSpace:Ya,depthBuffer:!1},i=dh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dh(t,e,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=v1(r)),this._blurMaterial=M1(r,t,e),this._ggxMaterial=_1(r,t,e)}return i}_compileMaterial(t){const e=new he(new Ce,t);this._renderer.compile(e,Lr)}_sceneToCubeUV(t,e,n,i,r){const l=new jn(90,1,e,n),h=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(fh),u.toneMapping=yi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new he(new Un,new Qe({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,m=x.material;let g=!1;const M=t.background;M?M.isColor&&(m.color.copy(M),t.background=null,g=!0):(m.color.copy(fh),g=!0);for(let _=0;_<6;_++){const v=_%3;v===0?(l.up.set(0,h[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+c[_],r.y,r.z)):v===1?(l.up.set(0,0,h[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+c[_],r.z)):(l.up.set(0,h[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+c[_]));const w=this._cubeSize;rr(i,v*w,_>2?w:0,w,w),u.setRenderTarget(i),g&&u.render(x,l),u.render(t,l)}u.toneMapping=d,u.autoClear=f,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Us||t.mapping===dr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=mh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ph());const r=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;rr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Lr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){const i=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,h=n/(this._lodMeshes.length-1),c=e/(this._lodMeshes.length-1),u=Math.sqrt(h*h-c*c),f=0+h*1.25,d=u*f,{_lodMax:p}=this,x=this._sizeLods[n],m=3*x*(n>p-ms?n-p+ms:0),g=4*(this._cubeSize-x);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=p-e,rr(r,m,g,3*x,2*x),i.setRenderTarget(r),i.render(o,Lr),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-n,rr(t,m,g,3*x,2*x),i.setRenderTarget(t),i.render(o,Lr)}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Oe("blur direction must be either latitudinal or longitudinal!");const c=3,u=this._lodMeshes[i];u.material=h;const f=h.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Rs-1),x=r/p,m=isFinite(r)?1+Math.floor(c*x):Rs;m>Rs&&ve(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Rs}`);const g=[];let M=0;for(let E=0;E<Rs;++E){const y=E/x,A=Math.exp(-y*y/2);g.push(A),E===0?M+=A:E<m&&(M+=2*A)}for(let E=0;E<g.length;E++)g[E]=g[E]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:_}=this;f.dTheta.value=p,f.mipInt.value=_-n;const v=this._sizeLods[i],w=3*v*(i>_-ms?i-_+ms:0),S=4*(this._cubeSize-v);rr(e,w,S,3*v,2*v),l.setRenderTarget(e),l.render(u,Lr)}}function v1(s){const t=[],e=[],n=[];let i=s;const r=s-ms+1+uh.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let l=1/o;a>s-ms?l=uh[a-s+ms-1]:a===0&&(l=0),e.push(l);const h=1/(o-2),c=-h,u=1+h,f=[c,c,u,c,u,u,c,c,u,u,c,u],d=6,p=6,x=3,m=2,g=1,M=new Float32Array(x*p*d),_=new Float32Array(m*p*d),v=new Float32Array(g*p*d);for(let S=0;S<d;S++){const E=S%3*2/3-1,y=S>2?0:-1,A=[E,y,0,E+2/3,y,0,E+2/3,y+1,0,E,y,0,E+2/3,y+1,0,E,y+1,0];M.set(A,x*p*S),_.set(f,m*p*S);const L=[S,S,S,S,S,S];v.set(L,g*p*S)}const w=new Ce;w.setAttribute("position",new Be(M,x)),w.setAttribute("uv",new Be(_,m)),w.setAttribute("faceIndex",new Be(v,g)),n.push(new he(w,null)),i>ms&&i--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function dh(s,t,e){const n=new bn(s,t,e);return n.texture.mapping=no,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function _1(s,t,e){return new Ve({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:g1,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ao(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function M1(s,t,e){const n=new Float32Array(Rs),i=new B(0,1,0);return new Ve({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ao(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function ph(){return new Ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ao(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function mh(){return new Ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ao(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function ao(){return`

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
	`}class Gu extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new wu(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Un(5,5,5),r=new Ve({name:"CubemapFromEquirect",uniforms:gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:Li});r.uniforms.tEquirect.value=e;const a=new he(i,r),o=e.minFilter;return e.minFilter===oi&&(e.minFilter=xn),new S0(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}function y1(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===lo||d===co)if(t.has(f)){const p=t.get(f).texture;return o(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const x=new Gu(p.height);return x.fromEquirectangularTexture(s,f),t.set(f,x),f.addEventListener("dispose",h),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture){const d=f.mapping,p=d===lo||d===co,x=d===Us||d===dr;if(p||x){let m=e.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new na(s)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{const M=f.image;return p&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new na(s)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",c),m.texture):null}}}return f}function o(f,d){return d===lo?f.mapping=Us:d===co&&(f.mapping=dr),f}function l(f){let d=0;const p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function h(f){const d=f.target;d.removeEventListener("dispose",h);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function c(f){const d=f.target;d.removeEventListener("dispose",c);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function b1(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&cr("WebGLRenderer: "+n+" extension not supported."),i}}}function S1(s,t,e,n){const i={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",a),delete i[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],s.ARRAY_BUFFER)}function h(u){const f=[],d=u.index,p=u.attributes.position;let x=0;if(p===void 0)return;if(d!==null){const M=d.array;x=d.version;for(let _=0,v=M.length;_<v;_+=3){const w=M[_+0],S=M[_+1],E=M[_+2];f.push(w,S,S,E,E,w)}}else{const M=p.array;x=p.version;for(let _=0,v=M.length/3-1;_<v;_+=3){const w=_+0,S=_+1,E=_+2;f.push(w,S,S,E,E,w)}}const m=new(p.count>=65535?yu:Mu)(f,1);m.version=x;const g=r.get(u);g&&t.remove(g),r.set(u,m)}function c(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&h(u)}else h(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function w1(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*a),e.update(f,n,1)}function h(u,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function c(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function T1(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Oe("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function E1(s,t,e){const n=new WeakMap,i=new je;function r(a,o,l){const h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let A=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let _=0;d===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let v=o.attributes.position.count*_,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const S=new Float32Array(v*w*4*u),E=new vu(S,v,w,u);E.type=ni,E.needsUpdate=!0;const y=_*4;for(let L=0;L<u;L++){const N=m[L],F=g[L],H=M[L],W=v*w*4*L;for(let k=0;k<N.count;k++){const Y=k*y;d===!0&&(i.fromBufferAttribute(N,k),S[W+Y+0]=i.x,S[W+Y+1]=i.y,S[W+Y+2]=i.z,S[W+Y+3]=0),p===!0&&(i.fromBufferAttribute(F,k),S[W+Y+4]=i.x,S[W+Y+5]=i.y,S[W+Y+6]=i.z,S[W+Y+7]=0),x===!0&&(i.fromBufferAttribute(H,k),S[W+Y+8]=i.x,S[W+Y+9]=i.y,S[W+Y+10]=i.z,S[W+Y+11]=H.itemSize===4?i.w:1)}}f={count:u,texture:E,size:new Lt(v,w)},n.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<h.length;x++)d+=h[x];const p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function A1(s,t,e,n,i){let r=new WeakMap;function a(h){const c=i.render.frame,u=h.geometry,f=t.get(h,u);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,s.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){const d=h.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function l(h){const c=h.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}const C1={[iu]:"LINEAR_TONE_MAPPING",[su]:"REINHARD_TONE_MAPPING",[ru]:"CINEON_TONE_MAPPING",[au]:"ACES_FILMIC_TONE_MAPPING",[lu]:"AGX_TONE_MAPPING",[cu]:"NEUTRAL_TONE_MAPPING",[ou]:"CUSTOM_TONE_MAPPING"};function R1(s,t,e,n,i,r){const a=new bn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,depthTexture:i?new Fs(t,e):void 0}),o=new bn(t,e,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new Ce;l.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new se([0,2,0,0,2,0],2));const h=new d0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new he(l,h),u=new _r(-1,1,1,-1,0,1);let f=null,d=null,p=!1,x,m=null,g=[],M=!1;this.setSize=function(_,v){a.setSize(_,v),o.setSize(_,v);for(let w=0;w<g.length;w++){const S=g[w];S.setSize&&S.setSize(_,v)}},this.setEffects=function(_){g=_,M=g.length>0&&g[0].isRenderPass===!0;const v=a.width,w=a.height;for(let S=0;S<g.length;S++){const E=g[S];E.setSize&&E.setSize(v,w)}},this.begin=function(_,v){if(p||_.toneMapping===yi&&g.length===0)return!1;if(m=v,v!==null){const w=v.width,S=v.height;(a.width!==w||a.height!==S)&&this.setSize(w,S)}return M===!1&&_.setRenderTarget(a),x=_.toneMapping,_.toneMapping=yi,!0},this.hasRenderPass=function(){return M},this.end=function(_,v){_.toneMapping=x,p=!0;let w=a,S=o;for(let E=0;E<g.length;E++){const y=g[E];if(y.enabled!==!1&&(y.render(_,S,w,v),y.needsSwap!==!1)){const A=w;w=S,S=A}}if(f!==_.outputColorSpace||d!==_.toneMapping){f=_.outputColorSpace,d=_.toneMapping,h.defines={},Ne.getTransfer(f)===Xe&&(h.defines.SRGB_TRANSFER="");const E=C1[d];E&&(h.defines[E]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,_.setRenderTarget(m),_.render(c,u),m=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),l.dispose(),h.dispose()}}const Wu=new An,Xl=new Fs(1,1),qu=new vu,Xu=new Qf,$u=new wu,gh=[],xh=[],vh=new Float32Array(16),_h=new Float32Array(9),Mh=new Float32Array(4);function Mr(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=gh[i];if(r===void 0&&(r=new Float32Array(i),gh[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Cn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Rn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function oo(s,t){let e=xh[t];e===void 0&&(e=new Int32Array(t),xh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function P1(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function D1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;s.uniform2fv(this.addr,t),Rn(e,t)}}function I1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Cn(e,t))return;s.uniform3fv(this.addr,t),Rn(e,t)}}function L1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;s.uniform4fv(this.addr,t),Rn(e,t)}}function U1(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Rn(e,t)}else{if(Cn(e,n))return;Mh.set(n),s.uniformMatrix2fv(this.addr,!1,Mh),Rn(e,n)}}function N1(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Rn(e,t)}else{if(Cn(e,n))return;_h.set(n),s.uniformMatrix3fv(this.addr,!1,_h),Rn(e,n)}}function F1(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Rn(e,t)}else{if(Cn(e,n))return;vh.set(n),s.uniformMatrix4fv(this.addr,!1,vh),Rn(e,n)}}function z1(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function O1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;s.uniform2iv(this.addr,t),Rn(e,t)}}function B1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;s.uniform3iv(this.addr,t),Rn(e,t)}}function k1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;s.uniform4iv(this.addr,t),Rn(e,t)}}function V1(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function H1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;s.uniform2uiv(this.addr,t),Rn(e,t)}}function G1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;s.uniform3uiv(this.addr,t),Rn(e,t)}}function W1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;s.uniform4uiv(this.addr,t),Rn(e,t)}}function q1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Xl.compareFunction=e.isReversedDepthBuffer()?oc:ac,r=Xl):r=Wu,e.setTexture2D(t||r,i)}function X1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Xu,i)}function $1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||$u,i)}function Y1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||qu,i)}function Z1(s){switch(s){case 5126:return P1;case 35664:return D1;case 35665:return I1;case 35666:return L1;case 35674:return U1;case 35675:return N1;case 35676:return F1;case 5124:case 35670:return z1;case 35667:case 35671:return O1;case 35668:case 35672:return B1;case 35669:case 35673:return k1;case 5125:return V1;case 36294:return H1;case 36295:return G1;case 36296:return W1;case 35678:case 36198:case 36298:case 36306:case 35682:return q1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return $1;case 36289:case 36303:case 36311:case 36292:return Y1}}function K1(s,t){s.uniform1fv(this.addr,t)}function J1(s,t){const e=Mr(t,this.size,2);s.uniform2fv(this.addr,e)}function Q1(s,t){const e=Mr(t,this.size,3);s.uniform3fv(this.addr,e)}function j1(s,t){const e=Mr(t,this.size,4);s.uniform4fv(this.addr,e)}function tg(s,t){const e=Mr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function eg(s,t){const e=Mr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ng(s,t){const e=Mr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function ig(s,t){s.uniform1iv(this.addr,t)}function sg(s,t){s.uniform2iv(this.addr,t)}function rg(s,t){s.uniform3iv(this.addr,t)}function ag(s,t){s.uniform4iv(this.addr,t)}function og(s,t){s.uniform1uiv(this.addr,t)}function lg(s,t){s.uniform2uiv(this.addr,t)}function cg(s,t){s.uniform3uiv(this.addr,t)}function hg(s,t){s.uniform4uiv(this.addr,t)}function ug(s,t,e){const n=this.cache,i=t.length,r=oo(e,i);Cn(n,r)||(s.uniform1iv(this.addr,r),Rn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Xl:a=Wu;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function fg(s,t,e){const n=this.cache,i=t.length,r=oo(e,i);Cn(n,r)||(s.uniform1iv(this.addr,r),Rn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Xu,r[a])}function dg(s,t,e){const n=this.cache,i=t.length,r=oo(e,i);Cn(n,r)||(s.uniform1iv(this.addr,r),Rn(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||$u,r[a])}function pg(s,t,e){const n=this.cache,i=t.length,r=oo(e,i);Cn(n,r)||(s.uniform1iv(this.addr,r),Rn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||qu,r[a])}function mg(s){switch(s){case 5126:return K1;case 35664:return J1;case 35665:return Q1;case 35666:return j1;case 35674:return tg;case 35675:return eg;case 35676:return ng;case 5124:case 35670:return ig;case 35667:case 35671:return sg;case 35668:case 35672:return rg;case 35669:case 35673:return ag;case 5125:return og;case 36294:return lg;case 36295:return cg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return pg}}class gg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Z1(e.type)}}class xg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mg(e.type)}}class vg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const Yo=/(\w+)(\])?(\[|\.)?/g;function yh(s,t){s.seq.push(t),s.map[t.id]=t}function _g(s,t,e){const n=s.name,i=n.length;for(Yo.lastIndex=0;;){const r=Yo.exec(n),a=Yo.lastIndex;let o=r[1];const l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===i){yh(e,h===void 0?new gg(o,s,t):new xg(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new vg(o),yh(e,u)),e=u}}}class Ha{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);_g(o,l,this)}const i=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function bh(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Mg=37297;let yg=0;function bg(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Sh=new we;function Sg(s){Ne._getMatrix(Sh,Ne.workingColorSpace,s);const t=`mat3( ${Sh.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(s)){case Za:return[t,"LinearTransferOETF"];case Xe:return[t,"sRGBTransferOETF"];default:return ve("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function wh(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+bg(s.getShaderSource(t),o)}else return r}function wg(s,t){const e=Sg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const Tg={[iu]:"Linear",[su]:"Reinhard",[ru]:"Cineon",[au]:"ACESFilmic",[lu]:"AgX",[cu]:"Neutral",[ou]:"Custom"};function Eg(s,t){const e=Tg[t];return e===void 0?(ve("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const La=new B;function Ag(){Ne.getLuminanceCoefficients(La);const s=La.x.toFixed(4),t=La.y.toFixed(4),e=La.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function Rg(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Pg(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Or(s){return s!==""}function Th(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Eh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function $l(s){return s.replace(Dg,Lg)}const Ig=new Map;function Lg(s,t){let e=Ae[t];if(e===void 0){const n=Ig.get(t);if(n!==void 0)e=Ae[n],ve('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return $l(e)}const Ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ah(s){return s.replace(Ug,Ng)}function Ng(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ch(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}const Fg={[kr]:"SHADOWMAP_TYPE_PCF",[Fr]:"SHADOWMAP_TYPE_VSM"};function zg(s){return Fg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Og={[Us]:"ENVMAP_TYPE_CUBE",[dr]:"ENVMAP_TYPE_CUBE",[no]:"ENVMAP_TYPE_CUBE_UV"};function Bg(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":Og[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const kg={[dr]:"ENVMAP_MODE_REFRACTION"};function Vg(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":kg[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Hg={[nu]:"ENVMAP_BLENDING_MULTIPLY",[Pf]:"ENVMAP_BLENDING_MIX",[Df]:"ENVMAP_BLENDING_ADD"};function Gg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Hg[s.combine]||"ENVMAP_BLENDING_NONE"}function Wg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function qg(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=zg(e),h=Bg(e),c=Vg(e),u=Gg(e),f=Wg(e),d=Cg(e),p=Rg(r),x=i.createProgram();let m,g,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Or).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Or).join(`
`),g.length>0&&(g+=`
`)):(m=[Ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),g=[Ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?Ae.tonemapping_pars_fragment:"",e.toneMapping!==yi?Eg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,wg("linearToOutputTexel",e.outputColorSpace),Ag(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Or).join(`
`)),a=$l(a),a=Th(a,e),a=Eh(a,e),o=$l(o),o=Th(o,e),o=Eh(o,e),a=Ah(a),o=Ah(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=M+m+a,v=M+g+o,w=bh(i,i.VERTEX_SHADER,_),S=bh(i,i.FRAGMENT_SHADER,v);i.attachShader(x,w),i.attachShader(x,S),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function E(N){if(s.debug.checkShaderErrors){const F=i.getProgramInfoLog(x)||"",H=i.getShaderInfoLog(w)||"",W=i.getShaderInfoLog(S)||"",k=F.trim(),Y=H.trim(),O=W.trim();let K=!0,et=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(K=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,w,S);else{const lt=wh(i,w,"vertex"),gt=wh(i,S,"fragment");Oe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+k+`
`+lt+`
`+gt)}else k!==""?ve("WebGLProgram: Program Info Log:",k):(Y===""||O==="")&&(et=!1);et&&(N.diagnostics={runnable:K,programLog:k,vertexShader:{log:Y,prefix:m},fragmentShader:{log:O,prefix:g}})}i.deleteShader(w),i.deleteShader(S),y=new Ha(i,x),A=Pg(i,x)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=i.getProgramParameter(x,Mg)),L},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=S,this}let Xg=0;class $g{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Yg(t),e.set(t,n)),n}}class Yg{constructor(t){this.id=Xg++,this.code=t,this.usedTimes=0}}function Zg(s){return s===Ns||s===Xa||s===$a}function Kg(s,t,e,n,i,r){const a=new cc,o=new $g,l=new Set,h=[],c=new Map,u=n.logarithmicDepthBuffer;let f=n.precision;const d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function x(y,A,L,N,F,H){const W=N.fog,k=F.geometry,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,O=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,K=t.get(y.envMap||Y,O),et=K&&K.mapping===no?K.image.height:null,lt=d[y.type];y.precision!==null&&(f=n.getMaxPrecision(y.precision),f!==y.precision&&ve("WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const gt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Et=gt!==void 0?gt.length:0;let Ft=0;k.morphAttributes.position!==void 0&&(Ft=1),k.morphAttributes.normal!==void 0&&(Ft=2),k.morphAttributes.color!==void 0&&(Ft=3);let Gt,$t,mt,yt;if(lt){const Dt=Pi[lt];Gt=Dt.vertexShader,$t=Dt.fragmentShader}else{Gt=y.vertexShader,$t=y.fragmentShader;const Dt=o.getVertexShaderStage(y),It=o.getFragmentShaderStage(y);o.update(y,Dt,It),mt=Dt.id,yt=It.id}const At=s.getRenderTarget(),Wt=s.state.buffers.depth.getReversed(),Qt=F.isInstancedMesh===!0,oe=F.isBatchedMesh===!0,le=!!y.map,ue=!!y.matcap,bt=!!K,Pt=!!y.aoMap,Rt=!!y.lightMap,kt=!!y.bumpMap&&y.wireframe===!1,Bt=!!y.normalMap,Ot=!!y.displacementMap,jt=!!y.emissiveMap,ie=!!y.metalnessMap,V=!!y.roughnessMap,C=y.anisotropy>0,j=y.clearcoat>0,vt=y.dispersion>0,R=y.iridescence>0,b=y.sheen>0,P=y.transmission>0,T=C&&!!y.anisotropyMap,I=j&&!!y.clearcoatMap,G=j&&!!y.clearcoatNormalMap,tt=j&&!!y.clearcoatRoughnessMap,q=R&&!!y.iridescenceMap,it=R&&!!y.iridescenceThicknessMap,ct=b&&!!y.sheenColorMap,ut=b&&!!y.sheenRoughnessMap,at=!!y.specularMap,ht=!!y.specularColorMap,Tt=!!y.specularIntensityMap,Z=P&&!!y.transmissionMap,st=P&&!!y.thicknessMap,U=!!y.gradientMap,nt=!!y.alphaMap,X=y.alphaTest>0,$=!!y.alphaHash,J=!!y.extensions;let Q=yi;y.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(Q=s.toneMapping);const St={shaderID:lt,shaderType:y.type,shaderName:y.name,vertexShader:Gt,fragmentShader:$t,defines:y.defines,customVertexShaderID:mt,customFragmentShaderID:yt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:oe,batchingColor:oe&&F._colorsTexture!==null,instancing:Qt,instancingColor:Qt&&F.instanceColor!==null,instancingMorph:Qt&&F.morphTexture!==null,outputColorSpace:At===null?s.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Ne.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:le,matcap:ue,envMap:bt,envMapMode:bt&&K.mapping,envMapCubeUVHeight:et,aoMap:Pt,lightMap:Rt,bumpMap:kt,normalMap:Bt,displacementMap:Ot,emissiveMap:jt,normalMapObjectSpace:Bt&&y.normalMapType===Uf,normalMapTangentSpace:Bt&&y.normalMapType===kl,packedNormalMap:Bt&&y.normalMapType===kl&&Zg(y.normalMap.format),metalnessMap:ie,roughnessMap:V,anisotropy:C,anisotropyMap:T,clearcoat:j,clearcoatMap:I,clearcoatNormalMap:G,clearcoatRoughnessMap:tt,dispersion:vt,iridescence:R,iridescenceMap:q,iridescenceThicknessMap:it,sheen:b,sheenColorMap:ct,sheenRoughnessMap:ut,specularMap:at,specularColorMap:ht,specularIntensityMap:Tt,transmission:P,transmissionMap:Z,thicknessMap:st,gradientMap:U,opaque:y.transparent===!1&&y.blending===Is&&y.alphaToCoverage===!1,alphaMap:nt,alphaTest:X,alphaHash:$,combine:y.combine,mapUv:le&&p(y.map.channel),aoMapUv:Pt&&p(y.aoMap.channel),lightMapUv:Rt&&p(y.lightMap.channel),bumpMapUv:kt&&p(y.bumpMap.channel),normalMapUv:Bt&&p(y.normalMap.channel),displacementMapUv:Ot&&p(y.displacementMap.channel),emissiveMapUv:jt&&p(y.emissiveMap.channel),metalnessMapUv:ie&&p(y.metalnessMap.channel),roughnessMapUv:V&&p(y.roughnessMap.channel),anisotropyMapUv:T&&p(y.anisotropyMap.channel),clearcoatMapUv:I&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:G&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:q&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:it&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:ut&&p(y.sheenRoughnessMap.channel),specularMapUv:at&&p(y.specularMap.channel),specularColorMapUv:ht&&p(y.specularColorMap.channel),specularIntensityMapUv:Tt&&p(y.specularIntensityMap.channel),transmissionMapUv:Z&&p(y.transmissionMap.channel),thicknessMapUv:st&&p(y.thicknessMap.channel),alphaMapUv:nt&&p(y.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Bt||C),vertexNormals:!!k.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!k.attributes.uv&&(le||nt),fog:!!W,useFog:y.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||k.attributes.normal===void 0&&Bt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Wt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Ft,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:H.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:Q,decodeVideoTexture:le&&y.map.isVideoTexture===!0&&Ne.getTransfer(y.map.colorSpace)===Xe,decodeVideoTextureEmissive:jt&&y.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(y.emissiveMap.colorSpace)===Xe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ke,flipSided:y.side===zn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:J&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(J&&y.extensions.multiDraw===!0||oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St}function m(y){const A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(const L in y.defines)A.push(L),A.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(g(A,y),M(A,y),A.push(s.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function g(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapCubeUVHeight),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.morphAttributeCount),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function M(y,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function _(y){const A=d[y.type];let L;if(A){const N=Pi[A];L=to.clone(N.uniforms)}else L=y.uniforms;return L}function v(y,A){let L=c.get(A);return L!==void 0?++L.usedTimes:(L=new qg(s,A,y,i),h.push(L),c.set(A,L)),L}function w(y){if(--y.usedTimes===0){const A=h.indexOf(y);h[A]=h[h.length-1],h.pop(),c.delete(y.cacheKey),y.destroy()}}function S(y){o.remove(y)}function E(){o.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:_,acquireProgram:v,releaseProgram:w,releaseShaderCache:S,programs:h,dispose:E}}function Jg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Qg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Rh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ph(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,m,g){let M=s[t];return M===void 0?(M={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},s[t]=M):(M.id=f.id,M.object=f,M.geometry=d,M.material=p,M.materialVariant=a(f),M.groupOrder=x,M.renderOrder=f.renderOrder,M.z=m,M.group=g),t++,M}function l(f,d,p,x,m,g){const M=o(f,d,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):e.push(M)}function h(f,d,p,x,m,g){const M=o(f,d,p,x,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?i.unshift(M):e.unshift(M)}function c(f,d,p){e.length>1&&e.sort(f||Qg),n.length>1&&n.sort(d||Rh),i.length>1&&i.sort(d||Rh),p&&(e.reverse(),n.reverse(),i.reverse())}function u(){for(let f=t,d=s.length;f<d;f++){const p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:h,finish:u,sort:c}}function jg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new Ph,s.set(n,[a])):i>=r.length?(a=new Ph,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function tx(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Xt};break;case"SpotLight":e={position:new B,direction:new B,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new B,halfWidth:new B,halfHeight:new B};break}return s[t.id]=e,e}}}function ex(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let nx=0;function ix(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function sx(s){const t=new tx,e=ex(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new B);const i=new B,r=new ge,a=new ge;function o(h){let c=0,u=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,M=0,_=0,v=0,w=0,S=0,E=0;h.sort(ix);for(let A=0,L=h.length;A<L;A++){const N=h[A],F=N.color,H=N.intensity,W=N.distance;let k=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ns?k=N.shadow.map.texture:k=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)c+=F.r*H,u+=F.g*H,f+=F.b*H;else if(N.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(N.sh.coefficients[Y],H);E++}else if(N.isDirectionalLight){const Y=t.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const O=N.shadow,K=e.get(N);K.shadowIntensity=O.intensity,K.shadowBias=O.bias,K.shadowNormalBias=O.normalBias,K.shadowRadius=O.radius,K.shadowMapSize=O.mapSize,n.directionalShadow[d]=K,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=N.shadow.matrix,M++}n.directional[d]=Y,d++}else if(N.isSpotLight){const Y=t.get(N);Y.position.setFromMatrixPosition(N.matrixWorld),Y.color.copy(F).multiplyScalar(H),Y.distance=W,Y.coneCos=Math.cos(N.angle),Y.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Y.decay=N.decay,n.spot[x]=Y;const O=N.shadow;if(N.map&&(n.spotLightMap[w]=N.map,w++,O.updateMatrices(N),N.castShadow&&S++),n.spotLightMatrix[x]=O.matrix,N.castShadow){const K=e.get(N);K.shadowIntensity=O.intensity,K.shadowBias=O.bias,K.shadowNormalBias=O.normalBias,K.shadowRadius=O.radius,K.shadowMapSize=O.mapSize,n.spotShadow[x]=K,n.spotShadowMap[x]=k,v++}x++}else if(N.isRectAreaLight){const Y=t.get(N);Y.color.copy(F).multiplyScalar(H),Y.halfWidth.set(N.width*.5,0,0),Y.halfHeight.set(0,N.height*.5,0),n.rectArea[m]=Y,m++}else if(N.isPointLight){const Y=t.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),Y.distance=N.distance,Y.decay=N.decay,N.castShadow){const O=N.shadow,K=e.get(N);K.shadowIntensity=O.intensity,K.shadowBias=O.bias,K.shadowNormalBias=O.normalBias,K.shadowRadius=O.radius,K.shadowMapSize=O.mapSize,K.shadowCameraNear=O.camera.near,K.shadowCameraFar=O.camera.far,n.pointShadow[p]=K,n.pointShadowMap[p]=k,n.pointShadowMatrix[p]=N.shadow.matrix,_++}n.point[p]=Y,p++}else if(N.isHemisphereLight){const Y=t.get(N);Y.skyColor.copy(N.color).multiplyScalar(H),Y.groundColor.copy(N.groundColor).multiplyScalar(H),n.hemi[g]=Y,g++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Jt.LTC_FLOAT_1,n.rectAreaLTC2=Jt.LTC_FLOAT_2):(n.rectAreaLTC1=Jt.LTC_HALF_1,n.rectAreaLTC2=Jt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=f;const y=n.hash;(y.directionalLength!==d||y.pointLength!==p||y.spotLength!==x||y.rectAreaLength!==m||y.hemiLength!==g||y.numDirectionalShadows!==M||y.numPointShadows!==_||y.numSpotShadows!==v||y.numSpotMaps!==w||y.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,y.directionalLength=d,y.pointLength=p,y.spotLength=x,y.rectAreaLength=m,y.hemiLength=g,y.numDirectionalShadows=M,y.numPointShadows=_,y.numSpotShadows=v,y.numSpotMaps=w,y.numLightProbes=E,n.version=nx++)}function l(h,c){let u=0,f=0,d=0,p=0,x=0;const m=c.matrixWorldInverse;for(let g=0,M=h.length;g<M;g++){const _=h[g];if(_.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(_.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(_.isRectAreaLight){const v=n.rectArea[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),p++}else if(_.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Dh(s){const t=new sx(s),e=[],n=[],i=[];function r(f){u.camera=f,e.length=0,n.length=0,i.length=0}function a(f){e.push(f)}function o(f){n.push(f)}function l(f){i.push(f)}function h(){t.setup(e)}function c(f){t.setupView(e,f)}const u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:h,setupLightsView:c,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function rx(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new Dh(s),t.set(i,[o])):r>=a.length?(o=new Dh(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const ax=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ox=`uniform sampler2D shadow_pass;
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
}`,lx=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],cx=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Ih=new ge,Ur=new B,Zo=new B;function hx(s,t,e){let n=new xs;const i=new Lt,r=new Lt,a=new je,o=new m0,l=new g0,h={},c=e.maxTextureSize,u={[gs]:zn,[zn]:gs,[ke]:ke},f=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:ax,fragmentShader:ox}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Ce;p.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new he(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kr;let g=this.type;this.render=function(S,E,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===pf&&(ve("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=kr);const A=s.getRenderTarget(),L=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Li),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const H=g!==this.type;H&&E.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(k=>k.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,k=S.length;W<k;W++){const Y=S[W],O=Y.shadow;if(O===void 0){ve("WebGLShadowMap:",Y,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);const K=O.getFrameExtents();i.multiply(K),r.copy(O.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(r.x=Math.floor(c/K.x),i.x=r.x*K.x,O.mapSize.x=r.x),i.y>c&&(r.y=Math.floor(c/K.y),i.y=r.y*K.y,O.mapSize.y=r.y));const et=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=et,O.map===null||H===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Fr){if(Y.isPointLight){ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new bn(i.x,i.y,{format:Ns,type:Ln,minFilter:xn,magFilter:xn,generateMipmaps:!1}),O.map.texture.name=Y.name+".shadowMap",O.map.depthTexture=new Fs(i.x,i.y,ni),O.map.depthTexture.name=Y.name+".shadowMapDepth",O.map.depthTexture.format=ts,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Fn,O.map.depthTexture.magFilter=Fn}else Y.isPointLight?(O.map=new Gu(i.x),O.map.depthTexture=new Pd(i.x,ci)):(O.map=new bn(i.x,i.y),O.map.depthTexture=new Fs(i.x,i.y,ci)),O.map.depthTexture.name=Y.name+".shadowMap",O.map.depthTexture.format=ts,this.type===kr?(O.map.depthTexture.compareFunction=et?oc:ac,O.map.depthTexture.minFilter=xn,O.map.depthTexture.magFilter=xn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Fn,O.map.depthTexture.magFilter=Fn);O.camera.updateProjectionMatrix()}const lt=O.map.isWebGLCubeRenderTarget?6:1;for(let gt=0;gt<lt;gt++){if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,gt),s.clear();else{gt===0&&(s.setRenderTarget(O.map),s.clear());const Et=O.getViewport(gt);a.set(r.x*Et.x,r.y*Et.y,r.x*Et.z,r.y*Et.w),F.viewport(a)}if(Y.isPointLight){const Et=O.camera,Ft=O.matrix,Gt=Y.distance||Et.far;Gt!==Et.far&&(Et.far=Gt,Et.updateProjectionMatrix()),Ur.setFromMatrixPosition(Y.matrixWorld),Et.position.copy(Ur),Zo.copy(Et.position),Zo.add(lx[gt]),Et.up.copy(cx[gt]),Et.lookAt(Zo),Et.updateMatrixWorld(),Ft.makeTranslation(-Ur.x,-Ur.y,-Ur.z),Ih.multiplyMatrices(Et.projectionMatrix,Et.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Ih,Et.coordinateSystem,Et.reversedDepth)}else O.updateMatrices(Y);n=O.getFrustum(),v(E,y,O.camera,Y,this.type)}O.isPointLightShadow!==!0&&this.type===Fr&&M(O,y),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(A,L,N)};function M(S,E){const y=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new bn(i.x,i.y,{format:Ns,type:Ln})),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(E,null,y,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(E,null,y,d,x,null)}function _(S,E,y,A){let L=null;const N=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)L=N;else if(L=y.isPointLight===!0?l:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const F=L.uuid,H=E.uuid;let W=h[F];W===void 0&&(W={},h[F]=W);let k=W[H];k===void 0&&(k=L.clone(),W[H]=k,E.addEventListener("dispose",w)),L=k}if(L.visible=E.visible,L.wireframe=E.wireframe,A===Fr?L.side=E.shadowSide!==null?E.shadowSide:E.side:L.side=E.shadowSide!==null?E.shadowSide:u[E.side],L.alphaMap=E.alphaMap,L.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,L.map=E.map,L.clipShadows=E.clipShadows,L.clippingPlanes=E.clippingPlanes,L.clipIntersection=E.clipIntersection,L.displacementMap=E.displacementMap,L.displacementScale=E.displacementScale,L.displacementBias=E.displacementBias,L.wireframeLinewidth=E.wireframeLinewidth,L.linewidth=E.linewidth,y.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const F=s.properties.get(L);F.light=y}return L}function v(S,E,y,A,L){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===Fr)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);const H=t.update(S),W=S.material;if(Array.isArray(W)){const k=H.groups;for(let Y=0,O=k.length;Y<O;Y++){const K=k[Y],et=W[K.materialIndex];if(et&&et.visible){const lt=_(S,et,A,L);S.onBeforeShadow(s,S,E,y,H,lt,K),s.renderBufferDirect(y,null,H,lt,S,K),S.onAfterShadow(s,S,E,y,H,lt,K)}}}else if(W.visible){const k=_(S,W,A,L);S.onBeforeShadow(s,S,E,y,H,k,null),s.renderBufferDirect(y,null,H,k,S,null),S.onAfterShadow(s,S,E,y,H,k,null)}}const F=S.children;for(let H=0,W=F.length;H<W;H++)v(F[H],E,y,A,L)}function w(S){S.target.removeEventListener("dispose",w);for(const y in h){const A=h[y],L=S.target.uuid;L in A&&(A[L].dispose(),delete A[L])}}}function ux(s,t){function e(){let U=!1;const nt=new je;let X=null;const $=new je(0,0,0,0);return{setMask:function(J){X!==J&&!U&&(s.colorMask(J,J,J,J),X=J)},setLocked:function(J){U=J},setClear:function(J,Q,St,Dt,It){It===!0&&(J*=Dt,Q*=Dt,St*=Dt),nt.set(J,Q,St,Dt),$.equals(nt)===!1&&(s.clearColor(J,Q,St,Dt),$.copy(nt))},reset:function(){U=!1,X=null,$.set(-1,0,0,0)}}}function n(){let U=!1,nt=!1,X=null,$=null,J=null;return{setReversed:function(Q){if(nt!==Q){const St=t.get("EXT_clip_control");Q?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT),nt=Q;const Dt=J;J=null,this.setClear(Dt)}},getReversed:function(){return nt},setTest:function(Q){Q?At(s.DEPTH_TEST):Wt(s.DEPTH_TEST)},setMask:function(Q){X!==Q&&!U&&(s.depthMask(Q),X=Q)},setFunc:function(Q){if(nt&&(Q=qf[Q]),$!==Q){switch(Q){case nl:s.depthFunc(s.NEVER);break;case il:s.depthFunc(s.ALWAYS);break;case sl:s.depthFunc(s.LESS);break;case fr:s.depthFunc(s.LEQUAL);break;case rl:s.depthFunc(s.EQUAL);break;case al:s.depthFunc(s.GEQUAL);break;case ol:s.depthFunc(s.GREATER);break;case ll:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}$=Q}},setLocked:function(Q){U=Q},setClear:function(Q){J!==Q&&(J=Q,nt&&(Q=1-Q),s.clearDepth(Q))},reset:function(){U=!1,X=null,$=null,J=null,nt=!1}}}function i(){let U=!1,nt=null,X=null,$=null,J=null,Q=null,St=null,Dt=null,It=null;return{setTest:function(Kt){U||(Kt?At(s.STENCIL_TEST):Wt(s.STENCIL_TEST))},setMask:function(Kt){nt!==Kt&&!U&&(s.stencilMask(Kt),nt=Kt)},setFunc:function(Kt,Vt,ae){(X!==Kt||$!==Vt||J!==ae)&&(s.stencilFunc(Kt,Vt,ae),X=Kt,$=Vt,J=ae)},setOp:function(Kt,Vt,ae){(Q!==Kt||St!==Vt||Dt!==ae)&&(s.stencilOp(Kt,Vt,ae),Q=Kt,St=Vt,Dt=ae)},setLocked:function(Kt){U=Kt},setClear:function(Kt){It!==Kt&&(s.clearStencil(Kt),It=Kt)},reset:function(){U=!1,nt=null,X=null,$=null,J=null,Q=null,St=null,Dt=null,It=null}}}const r=new e,a=new n,o=new i,l=new WeakMap,h=new WeakMap;let c={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,M=null,_=null,v=null,w=null,S=null,E=null,y=new Xt(0,0,0),A=0,L=!1,N=null,F=null,H=null,W=null,k=null;const Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,K=0;const et=s.getParameter(s.VERSION);et.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(et)[1]),O=K>=1):et.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),O=K>=2);let lt=null,gt={};const Et=s.getParameter(s.SCISSOR_BOX),Ft=s.getParameter(s.VIEWPORT),Gt=new je().fromArray(Et),$t=new je().fromArray(Ft);function mt(U,nt,X,$){const J=new Uint8Array(4),Q=s.createTexture();s.bindTexture(U,Q),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let St=0;St<X;St++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(nt,0,s.RGBA,1,1,$,0,s.RGBA,s.UNSIGNED_BYTE,J):s.texImage2D(nt+St,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,J);return Q}const yt={};yt[s.TEXTURE_2D]=mt(s.TEXTURE_2D,s.TEXTURE_2D,1),yt[s.TEXTURE_CUBE_MAP]=mt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[s.TEXTURE_2D_ARRAY]=mt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),yt[s.TEXTURE_3D]=mt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),At(s.DEPTH_TEST),a.setFunc(fr),kt(!1),Bt(yc),At(s.CULL_FACE),Pt(Li);function At(U){c[U]!==!0&&(s.enable(U),c[U]=!0)}function Wt(U){c[U]!==!1&&(s.disable(U),c[U]=!1)}function Qt(U,nt){return f[U]!==nt?(s.bindFramebuffer(U,nt),f[U]=nt,U===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=nt),U===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=nt),!0):!1}function oe(U,nt){let X=p,$=!1;if(U){X=d.get(nt),X===void 0&&(X=[],d.set(nt,X));const J=U.textures;if(X.length!==J.length||X[0]!==s.COLOR_ATTACHMENT0){for(let Q=0,St=J.length;Q<St;Q++)X[Q]=s.COLOR_ATTACHMENT0+Q;X.length=J.length,$=!0}}else X[0]!==s.BACK&&(X[0]=s.BACK,$=!0);$&&s.drawBuffers(X)}function le(U){return x!==U?(s.useProgram(U),x=U,!0):!1}const ue={[Cs]:s.FUNC_ADD,[mf]:s.FUNC_SUBTRACT,[gf]:s.FUNC_REVERSE_SUBTRACT};ue[xf]=s.MIN,ue[vf]=s.MAX;const bt={[_f]:s.ZERO,[tu]:s.ONE,[Mf]:s.SRC_COLOR,[tl]:s.SRC_ALPHA,[Tf]:s.SRC_ALPHA_SATURATE,[eu]:s.DST_COLOR,[bf]:s.DST_ALPHA,[yf]:s.ONE_MINUS_SRC_COLOR,[el]:s.ONE_MINUS_SRC_ALPHA,[wf]:s.ONE_MINUS_DST_COLOR,[Sf]:s.ONE_MINUS_DST_ALPHA,[Ef]:s.CONSTANT_COLOR,[Af]:s.ONE_MINUS_CONSTANT_COLOR,[Cf]:s.CONSTANT_ALPHA,[Rf]:s.ONE_MINUS_CONSTANT_ALPHA};function Pt(U,nt,X,$,J,Q,St,Dt,It,Kt){if(U===Li){m===!0&&(Wt(s.BLEND),m=!1);return}if(m===!1&&(At(s.BLEND),m=!0),U!==jh){if(U!==g||Kt!==L){if((M!==Cs||w!==Cs)&&(s.blendEquation(s.FUNC_ADD),M=Cs,w=Cs),Kt)switch(U){case Is:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ji:s.blendFunc(s.ONE,s.ONE);break;case bc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Sc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Oe("WebGLState: Invalid blending: ",U);break}else switch(U){case Is:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ji:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case bc:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sc:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",U);break}_=null,v=null,S=null,E=null,y.set(0,0,0),A=0,g=U,L=Kt}return}J=J||nt,Q=Q||X,St=St||$,(nt!==M||J!==w)&&(s.blendEquationSeparate(ue[nt],ue[J]),M=nt,w=J),(X!==_||$!==v||Q!==S||St!==E)&&(s.blendFuncSeparate(bt[X],bt[$],bt[Q],bt[St]),_=X,v=$,S=Q,E=St),(Dt.equals(y)===!1||It!==A)&&(s.blendColor(Dt.r,Dt.g,Dt.b,It),y.copy(Dt),A=It),g=U,L=!1}function Rt(U,nt){U.side===ke?Wt(s.CULL_FACE):At(s.CULL_FACE);let X=U.side===zn;nt&&(X=!X),kt(X),U.blending===Is&&U.transparent===!1?Pt(Li):Pt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const $=U.stencilWrite;o.setTest($),$&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),jt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?At(s.SAMPLE_ALPHA_TO_COVERAGE):Wt(s.SAMPLE_ALPHA_TO_COVERAGE)}function kt(U){N!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),N=U)}function Bt(U){U!==ff?(At(s.CULL_FACE),U!==F&&(U===yc?s.cullFace(s.BACK):U===df?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Wt(s.CULL_FACE),F=U}function Ot(U){U!==H&&(O&&s.lineWidth(U),H=U)}function jt(U,nt,X){U?(At(s.POLYGON_OFFSET_FILL),(W!==nt||k!==X)&&(W=nt,k=X,a.getReversed()&&(nt=-nt),s.polygonOffset(nt,X))):Wt(s.POLYGON_OFFSET_FILL)}function ie(U){U?At(s.SCISSOR_TEST):Wt(s.SCISSOR_TEST)}function V(U){U===void 0&&(U=s.TEXTURE0+Y-1),lt!==U&&(s.activeTexture(U),lt=U)}function C(U,nt,X){X===void 0&&(lt===null?X=s.TEXTURE0+Y-1:X=lt);let $=gt[X];$===void 0&&($={type:void 0,texture:void 0},gt[X]=$),($.type!==U||$.texture!==nt)&&(lt!==X&&(s.activeTexture(X),lt=X),s.bindTexture(U,nt||yt[U]),$.type=U,$.texture=nt)}function j(){const U=gt[lt];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function vt(){try{s.compressedTexImage2D(...arguments)}catch(U){Oe("WebGLState:",U)}}function R(){try{s.compressedTexImage3D(...arguments)}catch(U){Oe("WebGLState:",U)}}function b(){try{s.texSubImage2D(...arguments)}catch(U){Oe("WebGLState:",U)}}function P(){try{s.texSubImage3D(...arguments)}catch(U){Oe("WebGLState:",U)}}function T(){try{s.compressedTexSubImage2D(...arguments)}catch(U){Oe("WebGLState:",U)}}function I(){try{s.compressedTexSubImage3D(...arguments)}catch(U){Oe("WebGLState:",U)}}function G(){try{s.texStorage2D(...arguments)}catch(U){Oe("WebGLState:",U)}}function tt(){try{s.texStorage3D(...arguments)}catch(U){Oe("WebGLState:",U)}}function q(){try{s.texImage2D(...arguments)}catch(U){Oe("WebGLState:",U)}}function it(){try{s.texImage3D(...arguments)}catch(U){Oe("WebGLState:",U)}}function ct(U){return u[U]!==void 0?u[U]:s.getParameter(U)}function ut(U,nt){u[U]!==nt&&(s.pixelStorei(U,nt),u[U]=nt)}function at(U){Gt.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Gt.copy(U))}function ht(U){$t.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),$t.copy(U))}function Tt(U,nt){let X=h.get(nt);X===void 0&&(X=new WeakMap,h.set(nt,X));let $=X.get(U);$===void 0&&($=s.getUniformBlockIndex(nt,U.name),X.set(U,$))}function Z(U,nt){const $=h.get(nt).get(U);l.get(nt)!==$&&(s.uniformBlockBinding(nt,$,U.__bindingPointIndex),l.set(nt,$))}function st(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),c={},u={},lt=null,gt={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,M=null,_=null,v=null,w=null,S=null,E=null,y=new Xt(0,0,0),A=0,L=!1,N=null,F=null,H=null,W=null,k=null,Gt.set(0,0,s.canvas.width,s.canvas.height),$t.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:At,disable:Wt,bindFramebuffer:Qt,drawBuffers:oe,useProgram:le,setBlending:Pt,setMaterial:Rt,setFlipSided:kt,setCullFace:Bt,setLineWidth:Ot,setPolygonOffset:jt,setScissorTest:ie,activeTexture:V,bindTexture:C,unbindTexture:j,compressedTexImage2D:vt,compressedTexImage3D:R,texImage2D:q,texImage3D:it,pixelStorei:ut,getParameter:ct,updateUBOMapping:Tt,uniformBlockBinding:Z,texStorage2D:G,texStorage3D:tt,texSubImage2D:b,texSubImage3D:P,compressedTexSubImage2D:T,compressedTexSubImage3D:I,scissor:at,viewport:ht,reset:st}}function fx(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Lt,c=new WeakMap,u=new Set;let f;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,b){return p?new OffscreenCanvas(R,b):Jr("canvas")}function m(R,b,P){let T=1;const I=vt(R);if((I.width>P||I.height>P)&&(T=P/Math.max(I.width,I.height)),T<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const G=Math.floor(T*I.width),tt=Math.floor(T*I.height);f===void 0&&(f=x(G,tt));const q=b?x(G,tt):f;return q.width=G,q.height=tt,q.getContext("2d").drawImage(R,0,0,G,tt),ve("WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+G+"x"+tt+")."),q}else return"data"in R&&ve("WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),R;return R}function g(R){return R.generateMipmaps}function M(R){s.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(R,b,P,T,I,G=!1){if(R!==null){if(s[R]!==void 0)return s[R];ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let tt;T&&(tt=t.get("EXT_texture_norm16"),tt||ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=b;if(b===s.RED&&(P===s.FLOAT&&(q=s.R32F),P===s.HALF_FLOAT&&(q=s.R16F),P===s.UNSIGNED_BYTE&&(q=s.R8),P===s.UNSIGNED_SHORT&&tt&&(q=tt.R16_EXT),P===s.SHORT&&tt&&(q=tt.R16_SNORM_EXT)),b===s.RED_INTEGER&&(P===s.UNSIGNED_BYTE&&(q=s.R8UI),P===s.UNSIGNED_SHORT&&(q=s.R16UI),P===s.UNSIGNED_INT&&(q=s.R32UI),P===s.BYTE&&(q=s.R8I),P===s.SHORT&&(q=s.R16I),P===s.INT&&(q=s.R32I)),b===s.RG&&(P===s.FLOAT&&(q=s.RG32F),P===s.HALF_FLOAT&&(q=s.RG16F),P===s.UNSIGNED_BYTE&&(q=s.RG8),P===s.UNSIGNED_SHORT&&tt&&(q=tt.RG16_EXT),P===s.SHORT&&tt&&(q=tt.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(P===s.UNSIGNED_BYTE&&(q=s.RG8UI),P===s.UNSIGNED_SHORT&&(q=s.RG16UI),P===s.UNSIGNED_INT&&(q=s.RG32UI),P===s.BYTE&&(q=s.RG8I),P===s.SHORT&&(q=s.RG16I),P===s.INT&&(q=s.RG32I)),b===s.RGB_INTEGER&&(P===s.UNSIGNED_BYTE&&(q=s.RGB8UI),P===s.UNSIGNED_SHORT&&(q=s.RGB16UI),P===s.UNSIGNED_INT&&(q=s.RGB32UI),P===s.BYTE&&(q=s.RGB8I),P===s.SHORT&&(q=s.RGB16I),P===s.INT&&(q=s.RGB32I)),b===s.RGBA_INTEGER&&(P===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),P===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),P===s.UNSIGNED_INT&&(q=s.RGBA32UI),P===s.BYTE&&(q=s.RGBA8I),P===s.SHORT&&(q=s.RGBA16I),P===s.INT&&(q=s.RGBA32I)),b===s.RGB&&(P===s.UNSIGNED_SHORT&&tt&&(q=tt.RGB16_EXT),P===s.SHORT&&tt&&(q=tt.RGB16_SNORM_EXT),P===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),P===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),b===s.RGBA){const it=G?Za:Ne.getTransfer(I);P===s.FLOAT&&(q=s.RGBA32F),P===s.HALF_FLOAT&&(q=s.RGBA16F),P===s.UNSIGNED_BYTE&&(q=it===Xe?s.SRGB8_ALPHA8:s.RGBA8),P===s.UNSIGNED_SHORT&&tt&&(q=tt.RGBA16_EXT),P===s.SHORT&&tt&&(q=tt.RGBA16_SNORM_EXT),P===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),P===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function w(R,b){let P;return R?b===null||b===ci||b===Zr?P=s.DEPTH24_STENCIL8:b===ni?P=s.DEPTH32F_STENCIL8:b===Yr&&(P=s.DEPTH24_STENCIL8,ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ci||b===Zr?P=s.DEPTH_COMPONENT24:b===ni?P=s.DEPTH_COMPONENT32F:b===Yr&&(P=s.DEPTH_COMPONENT16),P}function S(R,b){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Fn&&R.minFilter!==xn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function E(R){const b=R.target;b.removeEventListener("dispose",E),A(b),b.isVideoTexture&&c.delete(b),b.isHTMLTexture&&u.delete(b)}function y(R){const b=R.target;b.removeEventListener("dispose",y),N(b)}function A(R){const b=n.get(R);if(b.__webglInit===void 0)return;const P=R.source,T=d.get(P);if(T){const I=T[b.__cacheKey];I.usedTimes--,I.usedTimes===0&&L(R),Object.keys(T).length===0&&d.delete(P)}n.remove(R)}function L(R){const b=n.get(R);s.deleteTexture(b.__webglTexture);const P=R.source,T=d.get(P);delete T[b.__cacheKey],a.memory.textures--}function N(R){const b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let T=0;T<6;T++){if(Array.isArray(b.__webglFramebuffer[T]))for(let I=0;I<b.__webglFramebuffer[T].length;I++)s.deleteFramebuffer(b.__webglFramebuffer[T][I]);else s.deleteFramebuffer(b.__webglFramebuffer[T]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[T])}else{if(Array.isArray(b.__webglFramebuffer))for(let T=0;T<b.__webglFramebuffer.length;T++)s.deleteFramebuffer(b.__webglFramebuffer[T]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let T=0;T<b.__webglColorRenderbuffer.length;T++)b.__webglColorRenderbuffer[T]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[T]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const P=R.textures;for(let T=0,I=P.length;T<I;T++){const G=n.get(P[T]);G.__webglTexture&&(s.deleteTexture(G.__webglTexture),a.memory.textures--),n.remove(P[T])}n.remove(R)}let F=0;function H(){F=0}function W(){return F}function k(R){F=R}function Y(){const R=F;return R>=i.maxTextures&&ve("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),F+=1,R}function O(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function K(R,b){const P=n.get(R);if(R.isVideoTexture&&C(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&P.__version!==R.version){const T=R.image;if(T===null)ve("WebGLRenderer: Texture marked for update but no image data found.");else if(T.complete===!1)ve("WebGLRenderer: Texture marked for update but image is incomplete");else{Wt(P,R,b);return}}else R.isExternalTexture&&(P.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,P.__webglTexture,s.TEXTURE0+b)}function et(R,b){const P=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&P.__version!==R.version){Wt(P,R,b);return}else R.isExternalTexture&&(P.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,P.__webglTexture,s.TEXTURE0+b)}function lt(R,b){const P=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&P.__version!==R.version){Wt(P,R,b);return}e.bindTexture(s.TEXTURE_3D,P.__webglTexture,s.TEXTURE0+b)}function gt(R,b){const P=n.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&P.__version!==R.version){Qt(P,R,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+b)}const Et={[zi]:s.REPEAT,[Ii]:s.CLAMP_TO_EDGE,[cl]:s.MIRRORED_REPEAT},Ft={[Fn]:s.NEAREST,[If]:s.NEAREST_MIPMAP_NEAREST,[ra]:s.NEAREST_MIPMAP_LINEAR,[xn]:s.LINEAR,[ho]:s.LINEAR_MIPMAP_NEAREST,[oi]:s.LINEAR_MIPMAP_LINEAR},Gt={[Nf]:s.NEVER,[kf]:s.ALWAYS,[Ff]:s.LESS,[ac]:s.LEQUAL,[zf]:s.EQUAL,[oc]:s.GEQUAL,[Of]:s.GREATER,[Bf]:s.NOTEQUAL};function $t(R,b){if(b.type===ni&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===xn||b.magFilter===ho||b.magFilter===ra||b.magFilter===oi||b.minFilter===xn||b.minFilter===ho||b.minFilter===ra||b.minFilter===oi)&&ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,Et[b.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Et[b.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Et[b.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,Ft[b.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,Ft[b.minFilter]),b.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Gt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Fn||b.minFilter!==ra&&b.minFilter!==oi||b.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const P=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function mt(R,b){let P=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",E));const T=b.source;let I=d.get(T);I===void 0&&(I={},d.set(T,I));const G=O(b);if(G!==R.__cacheKey){I[G]===void 0&&(I[G]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,P=!0),I[G].usedTimes++;const tt=I[R.__cacheKey];tt!==void 0&&(I[R.__cacheKey].usedTimes--,tt.usedTimes===0&&L(b)),R.__cacheKey=G,R.__webglTexture=I[G].texture}return P}function yt(R,b,P){return Math.floor(Math.floor(R/P)/b)}function At(R,b,P,T){const G=R.updateRanges;if(G.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,P,T,b.data);else{G.sort((ut,at)=>ut.start-at.start);let tt=0;for(let ut=1;ut<G.length;ut++){const at=G[tt],ht=G[ut],Tt=at.start+at.count,Z=yt(ht.start,b.width,4),st=yt(at.start,b.width,4);ht.start<=Tt+1&&Z===st&&yt(ht.start+ht.count-1,b.width,4)===Z?at.count=Math.max(at.count,ht.start+ht.count-at.start):(++tt,G[tt]=ht)}G.length=tt+1;const q=e.getParameter(s.UNPACK_ROW_LENGTH),it=e.getParameter(s.UNPACK_SKIP_PIXELS),ct=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let ut=0,at=G.length;ut<at;ut++){const ht=G[ut],Tt=Math.floor(ht.start/4),Z=Math.ceil(ht.count/4),st=Tt%b.width,U=Math.floor(Tt/b.width),nt=Z,X=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,st),e.pixelStorei(s.UNPACK_SKIP_ROWS,U),e.texSubImage2D(s.TEXTURE_2D,0,st,U,nt,X,P,T,b.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,q),e.pixelStorei(s.UNPACK_SKIP_PIXELS,it),e.pixelStorei(s.UNPACK_SKIP_ROWS,ct)}}function Wt(R,b,P){let T=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(T=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(T=s.TEXTURE_3D);const I=mt(R,b),G=b.source;e.bindTexture(T,R.__webglTexture,s.TEXTURE0+P);const tt=n.get(G);if(G.version!==tt.__version||I===!0){if(e.activeTexture(s.TEXTURE0+P),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const X=Ne.getPrimaries(Ne.workingColorSpace),$=b.colorSpace===ds?null:Ne.getPrimaries(b.colorSpace),J=b.colorSpace===ds||X===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J)}e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let it=m(b.image,!1,i.maxTextureSize);it=j(b,it);const ct=r.convert(b.format,b.colorSpace),ut=r.convert(b.type);let at=v(b.internalFormat,ct,ut,b.normalized,b.colorSpace,b.isVideoTexture);$t(T,b);let ht;const Tt=b.mipmaps,Z=b.isVideoTexture!==!0,st=tt.__version===void 0||I===!0,U=G.dataReady,nt=S(b,it);if(b.isDepthTexture)at=w(b.format===Ps,b.type),st&&(Z?e.texStorage2D(s.TEXTURE_2D,1,at,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,at,it.width,it.height,0,ct,ut,null));else if(b.isDataTexture)if(Tt.length>0){Z&&st&&e.texStorage2D(s.TEXTURE_2D,nt,at,Tt[0].width,Tt[0].height);for(let X=0,$=Tt.length;X<$;X++)ht=Tt[X],Z?U&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,ht.width,ht.height,ct,ut,ht.data):e.texImage2D(s.TEXTURE_2D,X,at,ht.width,ht.height,0,ct,ut,ht.data);b.generateMipmaps=!1}else Z?(st&&e.texStorage2D(s.TEXTURE_2D,nt,at,it.width,it.height),U&&At(b,it,ct,ut)):e.texImage2D(s.TEXTURE_2D,0,at,it.width,it.height,0,ct,ut,it.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Z&&st&&e.texStorage3D(s.TEXTURE_2D_ARRAY,nt,at,Tt[0].width,Tt[0].height,it.depth);for(let X=0,$=Tt.length;X<$;X++)if(ht=Tt[X],b.format!==Zn)if(ct!==null)if(Z){if(U)if(b.layerUpdates.size>0){const J=hh(ht.width,ht.height,b.format,b.type);for(const Q of b.layerUpdates){const St=ht.data.subarray(Q*J/ht.data.BYTES_PER_ELEMENT,(Q+1)*J/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,Q,ht.width,ht.height,1,ct,St)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,ht.width,ht.height,it.depth,ct,ht.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,X,at,ht.width,ht.height,it.depth,0,ht.data,0,0);else ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?U&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,ht.width,ht.height,it.depth,ct,ut,ht.data):e.texImage3D(s.TEXTURE_2D_ARRAY,X,at,ht.width,ht.height,it.depth,0,ct,ut,ht.data)}else{Z&&st&&e.texStorage2D(s.TEXTURE_2D,nt,at,Tt[0].width,Tt[0].height);for(let X=0,$=Tt.length;X<$;X++)ht=Tt[X],b.format!==Zn?ct!==null?Z?U&&e.compressedTexSubImage2D(s.TEXTURE_2D,X,0,0,ht.width,ht.height,ct,ht.data):e.compressedTexImage2D(s.TEXTURE_2D,X,at,ht.width,ht.height,0,ht.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?U&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,ht.width,ht.height,ct,ut,ht.data):e.texImage2D(s.TEXTURE_2D,X,at,ht.width,ht.height,0,ct,ut,ht.data)}else if(b.isDataArrayTexture)if(Z){if(st&&e.texStorage3D(s.TEXTURE_2D_ARRAY,nt,at,it.width,it.height,it.depth),U)if(b.layerUpdates.size>0){const X=hh(it.width,it.height,b.format,b.type);for(const $ of b.layerUpdates){const J=it.data.subarray($*X/it.data.BYTES_PER_ELEMENT,($+1)*X/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,$,it.width,it.height,1,ct,ut,J)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ct,ut,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,at,it.width,it.height,it.depth,0,ct,ut,it.data);else if(b.isData3DTexture)Z?(st&&e.texStorage3D(s.TEXTURE_3D,nt,at,it.width,it.height,it.depth),U&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ct,ut,it.data)):e.texImage3D(s.TEXTURE_3D,0,at,it.width,it.height,it.depth,0,ct,ut,it.data);else if(b.isFramebufferTexture){if(st)if(Z)e.texStorage2D(s.TEXTURE_2D,nt,at,it.width,it.height);else{let X=it.width,$=it.height;for(let J=0;J<nt;J++)e.texImage2D(s.TEXTURE_2D,J,at,X,$,0,ct,ut,null),X>>=1,$>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in s){const X=s.canvas;if(X.hasAttribute("layoutsubtree")||X.setAttribute("layoutsubtree","true"),it.parentNode!==X){X.appendChild(it),u.add(b),X.onpaint=$=>{const J=$.changedElements;for(const Q of u)J.includes(Q.image)&&(Q.needsUpdate=!0)},X.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,it);else{const J=s.RGBA,Q=s.RGBA,St=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,J,Q,St,it)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Tt.length>0){if(Z&&st){const X=vt(Tt[0]);e.texStorage2D(s.TEXTURE_2D,nt,at,X.width,X.height)}for(let X=0,$=Tt.length;X<$;X++)ht=Tt[X],Z?U&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,ct,ut,ht):e.texImage2D(s.TEXTURE_2D,X,at,ct,ut,ht);b.generateMipmaps=!1}else if(Z){if(st){const X=vt(it);e.texStorage2D(s.TEXTURE_2D,nt,at,X.width,X.height)}U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ct,ut,it)}else e.texImage2D(s.TEXTURE_2D,0,at,ct,ut,it);g(b)&&M(T),tt.__version=G.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Qt(R,b,P){if(b.image.length!==6)return;const T=mt(R,b),I=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+P);const G=n.get(I);if(I.version!==G.__version||T===!0){e.activeTexture(s.TEXTURE0+P);const tt=Ne.getPrimaries(Ne.workingColorSpace),q=b.colorSpace===ds?null:Ne.getPrimaries(b.colorSpace),it=b.colorSpace===ds||tt===q?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);const ct=b.isCompressedTexture||b.image[0].isCompressedTexture,ut=b.image[0]&&b.image[0].isDataTexture,at=[];for(let Q=0;Q<6;Q++)!ct&&!ut?at[Q]=m(b.image[Q],!0,i.maxCubemapSize):at[Q]=ut?b.image[Q].image:b.image[Q],at[Q]=j(b,at[Q]);const ht=at[0],Tt=r.convert(b.format,b.colorSpace),Z=r.convert(b.type),st=v(b.internalFormat,Tt,Z,b.normalized,b.colorSpace),U=b.isVideoTexture!==!0,nt=G.__version===void 0||T===!0,X=I.dataReady;let $=S(b,ht);$t(s.TEXTURE_CUBE_MAP,b);let J;if(ct){U&&nt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,$,st,ht.width,ht.height);for(let Q=0;Q<6;Q++){J=at[Q].mipmaps;for(let St=0;St<J.length;St++){const Dt=J[St];b.format!==Zn?Tt!==null?U?X&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St,0,0,Dt.width,Dt.height,Tt,Dt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St,st,Dt.width,Dt.height,0,Dt.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?X&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St,0,0,Dt.width,Dt.height,Tt,Z,Dt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St,st,Dt.width,Dt.height,0,Tt,Z,Dt.data)}}}else{if(J=b.mipmaps,U&&nt){J.length>0&&$++;const Q=vt(at[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,$,st,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ut){U?X&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,at[Q].width,at[Q].height,Tt,Z,at[Q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,st,at[Q].width,at[Q].height,0,Tt,Z,at[Q].data);for(let St=0;St<J.length;St++){const It=J[St].image[Q].image;U?X&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St+1,0,0,It.width,It.height,Tt,Z,It.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St+1,st,It.width,It.height,0,Tt,Z,It.data)}}else{U?X&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Tt,Z,at[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,st,Tt,Z,at[Q]);for(let St=0;St<J.length;St++){const Dt=J[St];U?X&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St+1,0,0,Tt,Z,Dt.image[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,St+1,st,Tt,Z,Dt.image[Q])}}}g(b)&&M(s.TEXTURE_CUBE_MAP),G.__version=I.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function oe(R,b,P,T,I,G){const tt=r.convert(P.format,P.colorSpace),q=r.convert(P.type),it=v(P.internalFormat,tt,q,P.normalized,P.colorSpace),ct=n.get(b),ut=n.get(P);if(ut.__renderTarget=b,!ct.__hasExternalTextures){const at=Math.max(1,b.width>>G),ht=Math.max(1,b.height>>G);I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?e.texImage3D(I,G,it,at,ht,b.depth,0,tt,q,null):e.texImage2D(I,G,it,at,ht,0,tt,q,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),V(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,T,I,ut.__webglTexture,0,ie(b)):(I===s.TEXTURE_2D||I>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&I<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,T,I,ut.__webglTexture,G),e.bindFramebuffer(s.FRAMEBUFFER,null)}function le(R,b,P){if(s.bindRenderbuffer(s.RENDERBUFFER,R),b.depthBuffer){const T=b.depthTexture,I=T&&T.isDepthTexture?T.type:null,G=w(b.stencilBuffer,I),tt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;V(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie(b),G,b.width,b.height):P?s.renderbufferStorageMultisample(s.RENDERBUFFER,ie(b),G,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,G,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,R)}else{const T=b.textures;for(let I=0;I<T.length;I++){const G=T[I],tt=r.convert(G.format,G.colorSpace),q=r.convert(G.type),it=v(G.internalFormat,tt,q,G.normalized,G.colorSpace);V(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie(b),it,b.width,b.height):P?s.renderbufferStorageMultisample(s.RENDERBUFFER,ie(b),it,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,it,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ue(R,b,P){const T=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const I=n.get(b.depthTexture);if(I.__renderTarget=b,(!I.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),T){if(I.__webglInit===void 0&&(I.__webglInit=!0,b.depthTexture.addEventListener("dispose",E)),I.__webglTexture===void 0){I.__webglTexture=s.createTexture(),e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture),$t(s.TEXTURE_CUBE_MAP,b.depthTexture);const ct=r.convert(b.depthTexture.format),ut=r.convert(b.depthTexture.type);let at;b.depthTexture.format===ts?at=s.DEPTH_COMPONENT24:b.depthTexture.format===Ps&&(at=s.DEPTH24_STENCIL8);for(let ht=0;ht<6;ht++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,at,b.width,b.height,0,ct,ut,null)}}else K(b.depthTexture,0);const G=I.__webglTexture,tt=ie(b),q=T?s.TEXTURE_CUBE_MAP_POSITIVE_X+P:s.TEXTURE_2D,it=b.depthTexture.format===Ps?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===ts)V(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,q,G,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,it,q,G,0);else if(b.depthTexture.format===Ps)V(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,q,G,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,it,q,G,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bt(R){const b=n.get(R),P=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const T=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),T){const I=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,T.removeEventListener("dispose",I)};T.addEventListener("dispose",I),b.__depthDisposeCallback=I}b.__boundDepthTexture=T}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(P)for(let T=0;T<6;T++)ue(b.__webglFramebuffer[T],R,T);else{const T=R.texture.mipmaps;T&&T.length>0?ue(b.__webglFramebuffer[0],R,0):ue(b.__webglFramebuffer,R,0)}else if(P){b.__webglDepthbuffer=[];for(let T=0;T<6;T++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[T]),b.__webglDepthbuffer[T]===void 0)b.__webglDepthbuffer[T]=s.createRenderbuffer(),le(b.__webglDepthbuffer[T],R,!1);else{const I=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,G=b.__webglDepthbuffer[T];s.bindRenderbuffer(s.RENDERBUFFER,G),s.framebufferRenderbuffer(s.FRAMEBUFFER,I,s.RENDERBUFFER,G)}}else{const T=R.texture.mipmaps;if(T&&T.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),le(b.__webglDepthbuffer,R,!1);else{const I=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,G=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,G),s.framebufferRenderbuffer(s.FRAMEBUFFER,I,s.RENDERBUFFER,G)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Pt(R,b,P){const T=n.get(R);b!==void 0&&oe(T.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),P!==void 0&&bt(R)}function Rt(R){const b=R.texture,P=n.get(R),T=n.get(b);R.addEventListener("dispose",y);const I=R.textures,G=R.isWebGLCubeRenderTarget===!0,tt=I.length>1;if(tt||(T.__webglTexture===void 0&&(T.__webglTexture=s.createTexture()),T.__version=b.version,a.memory.textures++),G){P.__webglFramebuffer=[];for(let q=0;q<6;q++)if(b.mipmaps&&b.mipmaps.length>0){P.__webglFramebuffer[q]=[];for(let it=0;it<b.mipmaps.length;it++)P.__webglFramebuffer[q][it]=s.createFramebuffer()}else P.__webglFramebuffer[q]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){P.__webglFramebuffer=[];for(let q=0;q<b.mipmaps.length;q++)P.__webglFramebuffer[q]=s.createFramebuffer()}else P.__webglFramebuffer=s.createFramebuffer();if(tt)for(let q=0,it=I.length;q<it;q++){const ct=n.get(I[q]);ct.__webglTexture===void 0&&(ct.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&V(R)===!1){P.__webglMultisampledFramebuffer=s.createFramebuffer(),P.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let q=0;q<I.length;q++){const it=I[q];P.__webglColorRenderbuffer[q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,P.__webglColorRenderbuffer[q]);const ct=r.convert(it.format,it.colorSpace),ut=r.convert(it.type),at=v(it.internalFormat,ct,ut,it.normalized,it.colorSpace,R.isXRRenderTarget===!0),ht=ie(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,at,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+q,s.RENDERBUFFER,P.__webglColorRenderbuffer[q])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(P.__webglDepthRenderbuffer=s.createRenderbuffer(),le(P.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(G){e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture),$t(s.TEXTURE_CUBE_MAP,b);for(let q=0;q<6;q++)if(b.mipmaps&&b.mipmaps.length>0)for(let it=0;it<b.mipmaps.length;it++)oe(P.__webglFramebuffer[q][it],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,it);else oe(P.__webglFramebuffer[q],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);g(b)&&M(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(tt){for(let q=0,it=I.length;q<it;q++){const ct=I[q],ut=n.get(ct);let at=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(at=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(at,ut.__webglTexture),$t(at,ct),oe(P.__webglFramebuffer,R,ct,s.COLOR_ATTACHMENT0+q,at,0),g(ct)&&M(at)}e.unbindTexture()}else{let q=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(q=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(q,T.__webglTexture),$t(q,b),b.mipmaps&&b.mipmaps.length>0)for(let it=0;it<b.mipmaps.length;it++)oe(P.__webglFramebuffer[it],R,b,s.COLOR_ATTACHMENT0,q,it);else oe(P.__webglFramebuffer,R,b,s.COLOR_ATTACHMENT0,q,0);g(b)&&M(q),e.unbindTexture()}R.depthBuffer&&bt(R)}function kt(R){const b=R.textures;for(let P=0,T=b.length;P<T;P++){const I=b[P];if(g(I)){const G=_(R),tt=n.get(I).__webglTexture;e.bindTexture(G,tt),M(G),e.unbindTexture()}}}const Bt=[],Ot=[];function jt(R){if(R.samples>0){if(V(R)===!1){const b=R.textures,P=R.width,T=R.height;let I=s.COLOR_BUFFER_BIT;const G=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=n.get(R),q=b.length>1;if(q)for(let ct=0;ct<b.length;ct++)e.bindFramebuffer(s.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,tt.__webglMultisampledFramebuffer);const it=R.texture.mipmaps;it&&it.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,tt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let ct=0;ct<b.length;ct++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(I|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(I|=s.STENCIL_BUFFER_BIT)),q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,tt.__webglColorRenderbuffer[ct]);const ut=n.get(b[ct]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ut,0)}s.blitFramebuffer(0,0,P,T,0,0,P,T,I,s.NEAREST),l===!0&&(Bt.length=0,Ot.length=0,Bt.push(s.COLOR_ATTACHMENT0+ct),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Bt.push(G),Ot.push(G),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ot)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),q)for(let ct=0;ct<b.length;ct++){e.bindFramebuffer(s.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,tt.__webglColorRenderbuffer[ct]);const ut=n.get(b[ct]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,ut,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,tt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const b=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function ie(R){return Math.min(i.maxSamples,R.samples)}function V(R){const b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function C(R){const b=a.render.frame;c.get(R)!==b&&(c.set(R,b),R.update())}function j(R,b){const P=R.colorSpace,T=R.format,I=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||P!==Ya&&P!==ds&&(Ne.getTransfer(P)===Xe?(T!==Zn||I!==Yn)&&ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",P)),b}function vt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=Y,this.resetTextureUnits=H,this.getTextureUnits=W,this.setTextureUnits=k,this.setTexture2D=K,this.setTexture2DArray=et,this.setTexture3D=lt,this.setTextureCube=gt,this.rebindTextures=Pt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=V,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function dx(s,t){function e(n,i=ds){let r;const a=Ne.getTransfer(i);if(n===Yn)return s.UNSIGNED_BYTE;if(n===nc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ic)return s.UNSIGNED_SHORT_5_5_5_1;if(n===du)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===pu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===uu)return s.BYTE;if(n===fu)return s.SHORT;if(n===Yr)return s.UNSIGNED_SHORT;if(n===ec)return s.INT;if(n===ci)return s.UNSIGNED_INT;if(n===ni)return s.FLOAT;if(n===Ln)return s.HALF_FLOAT;if(n===mu)return s.ALPHA;if(n===gu)return s.RGB;if(n===Zn)return s.RGBA;if(n===ts)return s.DEPTH_COMPONENT;if(n===Ps)return s.DEPTH_STENCIL;if(n===ia)return s.RED;if(n===io)return s.RED_INTEGER;if(n===Ns)return s.RG;if(n===sc)return s.RG_INTEGER;if(n===rc)return s.RGBA_INTEGER;if(n===za||n===Oa||n===Ba||n===ka)if(a===Xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hl||n===ul||n===fl||n===dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pl||n===ml||n===gl||n===xl||n===vl||n===Xa||n===_l)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pl||n===ml)return a===Xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gl)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xl)return r.COMPRESSED_R11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xa)return r.COMPRESSED_RG11_EAC;if(n===_l)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ml||n===yl||n===bl||n===Sl||n===wl||n===Tl||n===El||n===Al||n===Cl||n===Rl||n===Pl||n===Dl||n===Il||n===Ll)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ml)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yl)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bl)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sl)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wl)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tl)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===El)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Al)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cl)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rl)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pl)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Il)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ll)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ul||n===Nl||n===Fl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ul)return a===Xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===Ol||n===$a||n===Bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const px=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mx=`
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

}`;class gx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Tu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ve({vertexShader:px,fragmentShader:mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xx extends Vs{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,f=null,d=null,p=null;const x=typeof XRWebGLBinding<"u",m=new gx,g={},M=e.getContextAttributes();let _=null,v=null;const w=[],S=[],E=new Lt;let y=null;const A=new jn;A.viewport=new je;const L=new jn;L.viewport=new je;const N=[A,L],F=new w0;let H=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(mt){let yt=w[mt];return yt===void 0&&(yt=new _o,w[mt]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(mt){let yt=w[mt];return yt===void 0&&(yt=new _o,w[mt]=yt),yt.getGripSpace()},this.getHand=function(mt){let yt=w[mt];return yt===void 0&&(yt=new _o,w[mt]=yt),yt.getHandSpace()};function k(mt){const yt=S.indexOf(mt.inputSource);if(yt===-1)return;const At=w[yt];At!==void 0&&(At.update(mt.inputSource,mt.frame,h||a),At.dispatchEvent({type:mt.type,data:mt.inputSource}))}function Y(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",O);for(let mt=0;mt<w.length;mt++){const yt=S[mt];yt!==null&&(S[mt]=null,w[mt].disconnect(yt))}H=null,W=null,m.reset();for(const mt in g)delete g[mt];t.setRenderTarget(_),d=null,f=null,u=null,i=null,v=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(mt){r=mt,n.isPresenting===!0&&ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(mt){o=mt,n.isPresenting===!0&&ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(mt){h=mt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(mt){if(i=mt,i!==null){if(_=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",O),M.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Wt=null,Qt=null;M.depth&&(Qt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=M.stencil?Ps:ts,Wt=M.stencil?Zr:ci);const oe={colorFormat:e.RGBA8,depthFormat:Qt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(oe),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new bn(f.textureWidth,f.textureHeight,{format:Zn,type:Yn,depthTexture:new Fs(f.textureWidth,f.textureHeight,Wt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const At={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,At),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new bn(d.framebufferWidth,d.framebufferHeight,{format:Zn,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await i.requestReferenceSpace(o),$t.setContext(i),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(mt){for(let yt=0;yt<mt.removed.length;yt++){const At=mt.removed[yt],Wt=S.indexOf(At);Wt>=0&&(S[Wt]=null,w[Wt].disconnect(At))}for(let yt=0;yt<mt.added.length;yt++){const At=mt.added[yt];let Wt=S.indexOf(At);if(Wt===-1){for(let oe=0;oe<w.length;oe++)if(oe>=S.length){S.push(At),Wt=oe;break}else if(S[oe]===null){S[oe]=At,Wt=oe;break}if(Wt===-1)break}const Qt=w[Wt];Qt&&Qt.connect(At)}}const K=new B,et=new B;function lt(mt,yt,At){K.setFromMatrixPosition(yt.matrixWorld),et.setFromMatrixPosition(At.matrixWorld);const Wt=K.distanceTo(et),Qt=yt.projectionMatrix.elements,oe=At.projectionMatrix.elements,le=Qt[14]/(Qt[10]-1),ue=Qt[14]/(Qt[10]+1),bt=(Qt[9]+1)/Qt[5],Pt=(Qt[9]-1)/Qt[5],Rt=(Qt[8]-1)/Qt[0],kt=(oe[8]+1)/oe[0],Bt=le*Rt,Ot=le*kt,jt=Wt/(-Rt+kt),ie=jt*-Rt;if(yt.matrixWorld.decompose(mt.position,mt.quaternion,mt.scale),mt.translateX(ie),mt.translateZ(jt),mt.matrixWorld.compose(mt.position,mt.quaternion,mt.scale),mt.matrixWorldInverse.copy(mt.matrixWorld).invert(),Qt[10]===-1)mt.projectionMatrix.copy(yt.projectionMatrix),mt.projectionMatrixInverse.copy(yt.projectionMatrixInverse);else{const V=le+jt,C=ue+jt,j=Bt-ie,vt=Ot+(Wt-ie),R=bt*ue/C*V,b=Pt*ue/C*V;mt.projectionMatrix.makePerspective(j,vt,R,b,V,C),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert()}}function gt(mt,yt){yt===null?mt.matrixWorld.copy(mt.matrix):mt.matrixWorld.multiplyMatrices(yt.matrixWorld,mt.matrix),mt.matrixWorldInverse.copy(mt.matrixWorld).invert()}this.updateCamera=function(mt){if(i===null)return;let yt=mt.near,At=mt.far;m.texture!==null&&(m.depthNear>0&&(yt=m.depthNear),m.depthFar>0&&(At=m.depthFar)),F.near=L.near=A.near=yt,F.far=L.far=A.far=At,(H!==F.near||W!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),H=F.near,W=F.far),F.layers.mask=mt.layers.mask|6,A.layers.mask=F.layers.mask&-5,L.layers.mask=F.layers.mask&-3;const Wt=mt.parent,Qt=F.cameras;gt(F,Wt);for(let oe=0;oe<Qt.length;oe++)gt(Qt[oe],Wt);Qt.length===2?lt(F,A,L):F.projectionMatrix.copy(A.projectionMatrix),Et(mt,F,Wt)};function Et(mt,yt,At){At===null?mt.matrix.copy(yt.matrixWorld):(mt.matrix.copy(At.matrixWorld),mt.matrix.invert(),mt.matrix.multiply(yt.matrixWorld)),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.updateMatrixWorld(!0),mt.projectionMatrix.copy(yt.projectionMatrix),mt.projectionMatrixInverse.copy(yt.projectionMatrixInverse),mt.isPerspectiveCamera&&(mt.fov=Ja*2*Math.atan(1/mt.projectionMatrix.elements[5]),mt.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(mt){l=mt,f!==null&&(f.fixedFoveation=mt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=mt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(mt){return g[mt]};let Ft=null;function Gt(mt,yt){if(c=yt.getViewerPose(h||a),p=yt,c!==null){const At=c.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Wt=!1;At.length!==F.cameras.length&&(F.cameras.length=0,Wt=!0);for(let ue=0;ue<At.length;ue++){const bt=At[ue];let Pt=null;if(d!==null)Pt=d.getViewport(bt);else{const kt=u.getViewSubImage(f,bt);Pt=kt.viewport,ue===0&&(t.setRenderTargetTextures(v,kt.colorTexture,kt.depthStencilTexture),t.setRenderTarget(v))}let Rt=N[ue];Rt===void 0&&(Rt=new jn,Rt.layers.enable(ue),Rt.viewport=new je,N[ue]=Rt),Rt.matrix.fromArray(bt.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(bt.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),ue===0&&(F.matrix.copy(Rt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Wt===!0&&F.cameras.push(Rt)}const Qt=i.enabledFeatures;if(Qt&&Qt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const ue=u.getDepthInformation(At[0]);ue&&ue.isValid&&ue.texture&&m.init(ue,i.renderState)}if(Qt&&Qt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let ue=0;ue<At.length;ue++){const bt=At[ue].camera;if(bt){let Pt=g[bt];Pt||(Pt=new Tu,g[bt]=Pt);const Rt=u.getCameraImage(bt);Pt.sourceTexture=Rt}}}}for(let At=0;At<w.length;At++){const Wt=S[At],Qt=w[At];Wt!==null&&Qt!==void 0&&Qt.update(Wt,yt,h||a)}Ft&&Ft(mt,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),p=null}const $t=new Vu;$t.setAnimationLoop(Gt),this.setAnimationLoop=function(mt){Ft=mt},this.dispose=function(){}}}const vx=new ge,Yu=new we;Yu.set(-1,0,0,0,1,0,0,0,1);function _x(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Uu(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,M,_,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),c(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,M,_):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===zn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===zn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const M=t.get(g),_=M.envMap,v=M.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(vx.makeRotationFromEuler(v)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Yu),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=_*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,M){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===zn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const M=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Mx(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,w){const S=w.program;n.uniformBlockBinding(v,S)}function h(v,w){let S=i[v.id];S===void 0&&(m(v),S=c(v),i[v.id]=S,v.addEventListener("dispose",M));const E=w.program;n.updateUBOMapping(v,E);const y=t.render.frame;r[v.id]!==y&&(f(v),r[v.id]=y)}function c(v){const w=u();v.__bindingPointIndex=w;const S=s.createBuffer(),E=v.__size,y=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,E,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,S),S}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return Oe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const w=i[v.id],S=v.uniforms,E=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let y=0,A=S.length;y<A;y++){const L=S[y];if(Array.isArray(L))for(let N=0,F=L.length;N<F;N++)d(L[N],y,N,E);else d(L,y,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(v,w,S,E){if(x(v,w,S,E)===!0){const y=v.__offset,A=v.value;if(Array.isArray(A)){let L=0;for(let N=0;N<A.length;N++){const F=A[N],H=g(F);p(F,v.__data,L),typeof F!="number"&&typeof F!="boolean"&&!F.isMatrix3&&!ArrayBuffer.isView(F)&&(L+=H.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(A,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,y,v.__data)}}function p(v,w,S){typeof v=="number"||typeof v=="boolean"?w[0]=v:v.isMatrix3?(w[0]=v.elements[0],w[1]=v.elements[1],w[2]=v.elements[2],w[3]=0,w[4]=v.elements[3],w[5]=v.elements[4],w[6]=v.elements[5],w[7]=0,w[8]=v.elements[6],w[9]=v.elements[7],w[10]=v.elements[8],w[11]=0):ArrayBuffer.isView(v)?w.set(new v.constructor(v.buffer,v.byteOffset,w.length)):v.toArray(w,S)}function x(v,w,S,E){const y=v.value,A=w+"_"+S;if(E[A]===void 0)return typeof y=="number"||typeof y=="boolean"?E[A]=y:ArrayBuffer.isView(y)?E[A]=y.slice():E[A]=y.clone(),!0;{const L=E[A];if(typeof y=="number"||typeof y=="boolean"){if(L!==y)return E[A]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(L.equals(y)===!1)return L.copy(y),!0}}return!1}function m(v){const w=v.uniforms;let S=0;const E=16;for(let A=0,L=w.length;A<L;A++){const N=Array.isArray(w[A])?w[A]:[w[A]];for(let F=0,H=N.length;F<H;F++){const W=N[F],k=Array.isArray(W.value)?W.value:[W.value];for(let Y=0,O=k.length;Y<O;Y++){const K=k[Y],et=g(K),lt=S%E,gt=lt%et.boundary,Et=lt+gt;S+=gt,Et!==0&&E-Et<et.storage&&(S+=E-Et),W.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=S,S+=et.storage}}}const y=S%E;return y>0&&(S+=E-y),v.__size=S,v.__cache={},this}function g(v){const w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):ve("WebGLRenderer: Unsupported uniform value type.",v),w}function M(v){const w=v.target;w.removeEventListener("dispose",M);const S=a.indexOf(w.__bindingPointIndex);a.splice(S,1),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function _(){for(const v in i)s.deleteBuffer(i[v]);a=[],i={},r={}}return{bind:l,update:h,dispose:_}}const yx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ei=null;function bx(){return Ei===null&&(Ei=new Ni(yx,16,16,Ns,Ln),Ei.name="DFG_LUT",Ei.minFilter=xn,Ei.magFilter=xn,Ei.wrapS=Ii,Ei.wrapT=Ii,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}class Sx{constructor(t={}){const{canvas:e=Gf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Yn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const x=d,m=new Set([rc,sc,io]),g=new Set([Yn,ci,Yr,Zr,nc,ic]),M=new Uint32Array(4),_=new Int32Array(4),v=new B;let w=null,S=null;const E=[],y=[];let A=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let N=!1,F=null,H=null,W=null,k=null;this._outputColorSpace=$e;let Y=0,O=0,K=null,et=-1,lt=null;const gt=new je,Et=new je;let Ft=null;const Gt=new Xt(0);let $t=0,mt=e.width,yt=e.height,At=1,Wt=null,Qt=null;const oe=new je(0,0,mt,yt),le=new je(0,0,mt,yt);let ue=!1;const bt=new xs;let Pt=!1,Rt=!1;const kt=new ge,Bt=new B,Ot=new je,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ie=!1;function V(){return K===null?At:1}let C=n;function j(D,rt){return e.getContext(D,rt)}try{const D={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${tc}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",Vt,!1),C===null){const rt="webgl2";if(C=j(rt,D),C===null)throw j(rt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(D){throw Oe("WebGLRenderer: "+D.message),D}let vt,R,b,P,T,I,G,tt,q,it,ct,ut,at,ht,Tt,Z,st,U,nt,X,$,J,Q;function St(){vt=new b1(C),vt.init(),$=new dx(C,vt),R=new p1(C,vt,t,$),b=new ux(C,vt),R.reversedDepthBuffer&&f&&b.buffers.depth.setReversed(!0),H=C.createFramebuffer(),W=C.createFramebuffer(),k=C.createFramebuffer(),P=new T1(C),T=new Jg,I=new fx(C,vt,b,T,R,$,P),G=new y1(L),tt=new R0(C),J=new f1(C,tt),q=new S1(C,tt,P,J),it=new A1(C,q,tt,J,P),U=new E1(C,R,I),Tt=new m1(T),ct=new Kg(L,G,vt,R,J,Tt),ut=new _x(L,T),at=new jg,ht=new rx(vt),st=new u1(L,G,b,it,p,l),Z=new hx(L,it,R),Q=new Mx(C,P,R,b),nt=new d1(C,vt,P),X=new w1(C,vt,P),P.programs=ct.programs,L.capabilities=R,L.extensions=vt,L.properties=T,L.renderLists=at,L.shadowMap=Z,L.state=b,L.info=P}St(),x!==Yn&&(A=new R1(x,e.width,e.height,o,i,r));const Dt=new xx(L,C);this.xr=Dt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const D=vt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=vt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(D){D!==void 0&&(At=D,this.setSize(mt,yt,!1))},this.getSize=function(D){return D.set(mt,yt)},this.setSize=function(D,rt,_t=!0){if(Dt.isPresenting){ve("WebGLRenderer: Can't change size while VR device is presenting.");return}mt=D,yt=rt,e.width=Math.floor(D*At),e.height=Math.floor(rt*At),_t===!0&&(e.style.width=D+"px",e.style.height=rt+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,D,rt)},this.getDrawingBufferSize=function(D){return D.set(mt*At,yt*At).floor()},this.setDrawingBufferSize=function(D,rt,_t){mt=D,yt=rt,At=_t,e.width=Math.floor(D*_t),e.height=Math.floor(rt*_t),this.setViewport(0,0,D,rt)},this.setEffects=function(D){if(x===Yn){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let rt=0;rt<D.length;rt++)if(D[rt].isOutputPass===!0){ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(gt)},this.getViewport=function(D){return D.copy(oe)},this.setViewport=function(D,rt,_t,dt){D.isVector4?oe.set(D.x,D.y,D.z,D.w):oe.set(D,rt,_t,dt),b.viewport(gt.copy(oe).multiplyScalar(At).round())},this.getScissor=function(D){return D.copy(le)},this.setScissor=function(D,rt,_t,dt){D.isVector4?le.set(D.x,D.y,D.z,D.w):le.set(D,rt,_t,dt),b.scissor(Et.copy(le).multiplyScalar(At).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(D){b.setScissorTest(ue=D)},this.setOpaqueSort=function(D){Wt=D},this.setTransparentSort=function(D){Qt=D},this.getClearColor=function(D){return D.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(D=!0,rt=!0,_t=!0){let dt=0;if(D){let pt=!1;if(K!==null){const Yt=K.texture.format;pt=m.has(Yt)}if(pt){const Yt=K.texture.type,ee=g.has(Yt),Zt=st.getClearColor(),te=st.getClearAlpha(),fe=Zt.r,Se=Zt.g,Te=Zt.b;ee?(M[0]=fe,M[1]=Se,M[2]=Te,M[3]=te,C.clearBufferuiv(C.COLOR,0,M)):(_[0]=fe,_[1]=Se,_[2]=Te,_[3]=te,C.clearBufferiv(C.COLOR,0,_))}else dt|=C.COLOR_BUFFER_BIT}rt&&(dt|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),_t&&(dt|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),dt!==0&&C.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),F=D},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),st.dispose(),at.dispose(),ht.dispose(),T.dispose(),G.dispose(),it.dispose(),J.dispose(),Q.dispose(),ct.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",gn),Dt.removeEventListener("sessionend",wn),kn.stop()};function It(D){D.preventDefault(),Ka("WebGLRenderer: Context Lost."),N=!0}function Kt(){Ka("WebGLRenderer: Context Restored."),N=!1;const D=P.autoReset,rt=Z.enabled,_t=Z.autoUpdate,dt=Z.needsUpdate,pt=Z.type;St(),P.autoReset=D,Z.enabled=rt,Z.autoUpdate=_t,Z.needsUpdate=dt,Z.type=pt}function Vt(D){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ae(D){const rt=D.target;rt.removeEventListener("dispose",ae),Fe(rt)}function Fe(D){Me(D),T.remove(D)}function Me(D){const rt=T.get(D).programs;rt!==void 0&&(rt.forEach(function(_t){ct.releaseProgram(_t)}),D.isShaderMaterial&&ct.releaseShaderCache(D))}this.renderBufferDirect=function(D,rt,_t,dt,pt,Yt){rt===null&&(rt=jt);const ee=pt.isMesh&&pt.matrixWorld.determinantAffine()<0,Zt=Ms(D,rt,_t,dt,pt);b.setMaterial(dt,ee);let te=_t.index,fe=1;if(dt.wireframe===!0){if(te=q.getWireframeAttribute(_t),te===void 0)return;fe=2}const Se=_t.drawRange,Te=_t.attributes.position;let ce=Se.start*fe,Ie=(Se.start+Se.count)*fe;Yt!==null&&(ce=Math.max(ce,Yt.start*fe),Ie=Math.min(Ie,(Yt.start+Yt.count)*fe)),te!==null?(ce=Math.max(ce,0),Ie=Math.min(Ie,te.count)):Te!=null&&(ce=Math.max(ce,0),Ie=Math.min(Ie,Te.count));const tn=Ie-ce;if(tn<0||tn===1/0)return;J.setup(pt,dt,Zt,_t,te);let rn,ye=nt;if(te!==null&&(rn=tt.get(te),ye=X,ye.setIndex(rn)),pt.isMesh)dt.wireframe===!0?(b.setLineWidth(dt.wireframeLinewidth*V()),ye.setMode(C.LINES)):ye.setMode(C.TRIANGLES);else if(pt.isLine){let Tn=dt.linewidth;Tn===void 0&&(Tn=1),b.setLineWidth(Tn*V()),pt.isLineSegments?ye.setMode(C.LINES):pt.isLineLoop?ye.setMode(C.LINE_LOOP):ye.setMode(C.LINE_STRIP)}else pt.isPoints?ye.setMode(C.POINTS):pt.isSprite&&ye.setMode(C.TRIANGLES);if(pt.isBatchedMesh)if(vt.get("WEBGL_multi_draw"))ye.renderMultiDraw(pt._multiDrawStarts,pt._multiDrawCounts,pt._multiDrawCount);else{const Tn=pt._multiDrawStarts,ne=pt._multiDrawCounts,Nn=pt._multiDrawCount,Le=te?tt.get(te).bytesPerElement:1,Vn=T.get(dt).currentProgram.getUniforms();for(let si=0;si<Nn;si++)Vn.setValue(C,"_gl_DrawID",si),ye.render(Tn[si]/Le,ne[si])}else if(pt.isInstancedMesh)ye.renderInstances(ce,tn,pt.count);else if(_t.isInstancedBufferGeometry){const Tn=_t._maxInstanceCount!==void 0?_t._maxInstanceCount:1/0,ne=Math.min(_t.instanceCount,Tn);ye.renderInstances(ce,tn,ne)}else ye.render(ce,tn)};function Bn(D,rt,_t){D.transparent===!0&&D.side===ke&&D.forceSinglePass===!1?(D.side=zn,D.needsUpdate=!0,Hs(D,rt,_t),D.side=gs,D.needsUpdate=!0,Hs(D,rt,_t),D.side=ke):Hs(D,rt,_t)}this.compile=function(D,rt,_t=null){_t===null&&(_t=D),S=ht.get(_t),S.init(rt),y.push(S),_t.traverseVisible(function(pt){pt.isLight&&pt.layers.test(rt.layers)&&(S.pushLight(pt),pt.castShadow&&S.pushShadow(pt))}),D!==_t&&D.traverseVisible(function(pt){pt.isLight&&pt.layers.test(rt.layers)&&(S.pushLight(pt),pt.castShadow&&S.pushShadow(pt))}),S.setupLights();const dt=new Set;return D.traverse(function(pt){if(!(pt.isMesh||pt.isPoints||pt.isLine||pt.isSprite))return;const Yt=pt.material;if(Yt)if(Array.isArray(Yt))for(let ee=0;ee<Yt.length;ee++){const Zt=Yt[ee];Bn(Zt,_t,pt),dt.add(Zt)}else Bn(Yt,_t,pt),dt.add(Yt)}),S=y.pop(),dt},this.compileAsync=function(D,rt,_t=null){const dt=this.compile(D,rt,_t);return new Promise(pt=>{function Yt(){if(dt.forEach(function(ee){T.get(ee).currentProgram.isReady()&&dt.delete(ee)}),dt.size===0){pt(D);return}setTimeout(Yt,10)}vt.get("KHR_parallel_shader_compile")!==null?Yt():setTimeout(Yt,10)})};let Pn=null;function We(D){Pn&&Pn(D)}function gn(){kn.stop()}function wn(){kn.start()}const kn=new Vu;kn.setAnimationLoop(We),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(D){Pn=D,Dt.setAnimationLoop(D),D===null?kn.stop():kn.start()},Dt.addEventListener("sessionstart",gn),Dt.addEventListener("sessionend",wn),this.render=function(D,rt){if(rt!==void 0&&rt.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(D,rt);const _t=Dt.enabled===!0&&Dt.isPresenting===!0,dt=A!==null&&(K===null||_t)&&A.begin(L,K);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),rt.parent===null&&rt.matrixWorldAutoUpdate===!0&&rt.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(rt),rt=Dt.getCamera()),D.isScene===!0&&D.onBeforeRender(L,D,rt,K),S=ht.get(D,y.length),S.init(rt),S.state.textureUnits=I.getTextureUnits(),y.push(S),kt.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),bt.setFromProjectionMatrix(kt,_i,rt.reversedDepth),Rt=this.localClippingEnabled,Pt=Tt.init(this.clippingPlanes,Rt),w=at.get(D,E.length),w.init(),E.push(w),Dt.enabled===!0&&Dt.isPresenting===!0){const ee=L.xr.getDepthSensingMesh();ee!==null&&Bi(ee,rt,-1/0,L.sortObjects)}Bi(D,rt,0,L.sortObjects),w.finish(),L.sortObjects===!0&&w.sort(Wt,Qt,rt.reversedDepth),ie=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,ie&&st.addToRenderList(w,D),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Pt===!0&&Tt.beginShadows();const pt=S.state.shadowsArray;if(Z.render(pt,D,rt),Pt===!0&&Tt.endShadows(),(dt&&A.hasRenderPass())===!1){const ee=w.opaque,Zt=w.transmissive;if(S.setupLights(),rt.isArrayCamera){const te=rt.cameras;if(Zt.length>0)for(let fe=0,Se=te.length;fe<Se;fe++){const Te=te[fe];Sr(ee,Zt,D,Te)}ie&&st.render(D);for(let fe=0,Se=te.length;fe<Se;fe++){const Te=te[fe];br(w,D,Te,Te.viewport)}}else Zt.length>0&&Sr(ee,Zt,D,rt),ie&&st.render(D),br(w,D,rt)}K!==null&&O===0&&(I.updateMultisampleRenderTarget(K),I.updateRenderTargetMipmap(K)),dt&&A.end(L),D.isScene===!0&&D.onAfterRender(L,D,rt),J.resetDefaultState(),et=-1,lt=null,y.pop(),y.length>0?(S=y[y.length-1],I.setTextureUnits(S.state.textureUnits),Pt===!0&&Tt.setGlobalState(L.clippingPlanes,S.state.camera)):S=null,E.pop(),E.length>0?w=E[E.length-1]:w=null,F!==null&&F.renderEnd()};function Bi(D,rt,_t,dt){if(D.visible===!1)return;if(D.layers.test(rt.layers)){if(D.isGroup)_t=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(rt);else if(D.isLightProbeGrid)S.pushLightProbeGrid(D);else if(D.isLight)S.pushLight(D),D.castShadow&&S.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||bt.intersectsSprite(D)){dt&&Ot.setFromMatrixPosition(D.matrixWorld).applyMatrix4(kt);const ee=it.update(D),Zt=D.material;Zt.visible&&w.push(D,ee,Zt,_t,Ot.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||bt.intersectsObject(D))){const ee=it.update(D),Zt=D.material;if(dt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Ot.copy(D.boundingSphere.center)):(ee.boundingSphere===null&&ee.computeBoundingSphere(),Ot.copy(ee.boundingSphere.center)),Ot.applyMatrix4(D.matrixWorld).applyMatrix4(kt)),Array.isArray(Zt)){const te=ee.groups;for(let fe=0,Se=te.length;fe<Se;fe++){const Te=te[fe],ce=Zt[Te.materialIndex];ce&&ce.visible&&w.push(D,ee,ce,_t,Ot.z,Te)}}else Zt.visible&&w.push(D,ee,Zt,_t,Ot.z,null)}}const Yt=D.children;for(let ee=0,Zt=Yt.length;ee<Zt;ee++)Bi(Yt[ee],rt,_t,dt)}function br(D,rt,_t,dt){const{opaque:pt,transmissive:Yt,transparent:ee}=D;S.setupLightsView(_t),Pt===!0&&Tt.setGlobalState(L.clippingPlanes,_t),dt&&b.viewport(gt.copy(dt)),pt.length>0&&vs(pt,rt,_t),Yt.length>0&&vs(Yt,rt,_t),ee.length>0&&vs(ee,rt,_t),b.buffers.depth.setTest(!0),b.buffers.depth.setMask(!0),b.buffers.color.setMask(!0),b.setPolygonOffset(!1)}function Sr(D,rt,_t,dt){if((_t.isScene===!0?_t.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[dt.id]===void 0){const ce=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[dt.id]=new bn(1,1,{generateMipmaps:!0,type:ce?Ln:Yn,minFilter:oi,samples:Math.max(4,R.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ne.workingColorSpace})}const Yt=S.state.transmissionRenderTarget[dt.id],ee=dt.viewport||gt;Yt.setSize(ee.z*L.transmissionResolutionScale,ee.w*L.transmissionResolutionScale);const Zt=L.getRenderTarget(),te=L.getActiveCubeFace(),fe=L.getActiveMipmapLevel();L.setRenderTarget(Yt),L.getClearColor(Gt),$t=L.getClearAlpha(),$t<1&&L.setClearColor(16777215,.5),L.clear(),ie&&st.render(_t);const Se=L.toneMapping;L.toneMapping=yi;const Te=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),S.setupLightsView(dt),Pt===!0&&Tt.setGlobalState(L.clippingPlanes,dt),vs(D,_t,dt),I.updateMultisampleRenderTarget(Yt),I.updateRenderTargetMipmap(Yt),vt.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let Ie=0,tn=rt.length;Ie<tn;Ie++){const rn=rt[Ie],{object:ye,geometry:Tn,material:ne,group:Nn}=rn;if(ne.side===ke&&ye.layers.test(dt.layers)){const Le=ne.side;ne.side=zn,ne.needsUpdate=!0,sa(ye,_t,dt,Tn,ne,Nn),ne.side=Le,ne.needsUpdate=!0,ce=!0}}ce===!0&&(I.updateMultisampleRenderTarget(Yt),I.updateRenderTargetMipmap(Yt))}L.setRenderTarget(Zt,te,fe),L.setClearColor(Gt,$t),Te!==void 0&&(dt.viewport=Te),L.toneMapping=Se}function vs(D,rt,_t){const dt=rt.isScene===!0?rt.overrideMaterial:null;for(let pt=0,Yt=D.length;pt<Yt;pt++){const ee=D[pt],{object:Zt,geometry:te,group:fe}=ee;let Se=ee.material;Se.allowOverride===!0&&dt!==null&&(Se=dt),Zt.layers.test(_t.layers)&&sa(Zt,rt,_t,te,Se,fe)}}function sa(D,rt,_t,dt,pt,Yt){D.onBeforeRender(L,rt,_t,dt,pt,Yt),D.modelViewMatrix.multiplyMatrices(_t.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),pt.onBeforeRender(L,rt,_t,dt,D,Yt),pt.transparent===!0&&pt.side===ke&&pt.forceSinglePass===!1?(pt.side=zn,pt.needsUpdate=!0,L.renderBufferDirect(_t,rt,dt,pt,D,Yt),pt.side=gs,pt.needsUpdate=!0,L.renderBufferDirect(_t,rt,dt,pt,D,Yt),pt.side=ke):L.renderBufferDirect(_t,rt,dt,pt,D,Yt),D.onAfterRender(L,rt,_t,dt,pt,Yt)}function Hs(D,rt,_t){rt.isScene!==!0&&(rt=jt);const dt=T.get(D),pt=S.state.lights,Yt=S.state.shadowsArray,ee=pt.state.version,Zt=ct.getParameters(D,pt.state,Yt,rt,_t,S.state.lightProbeGridArray),te=ct.getProgramCacheKey(Zt);let fe=dt.programs;dt.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?rt.environment:null,dt.fog=rt.fog;const Se=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;dt.envMap=G.get(D.envMap||dt.environment,Se),dt.envMapRotation=dt.environment!==null&&D.envMap===null?rt.environmentRotation:D.envMapRotation,fe===void 0&&(D.addEventListener("dispose",ae),fe=new Map,dt.programs=fe);let Te=fe.get(te);if(Te!==void 0){if(dt.currentProgram===Te&&dt.lightsStateVersion===ee)return es(D,Zt),Te}else Zt.uniforms=ct.getUniforms(D),F!==null&&D.isNodeMaterial&&F.build(D,_t,Zt),D.onBeforeCompile(Zt,L),Te=ct.acquireProgram(Zt,te),fe.set(te,Te),dt.uniforms=Zt.uniforms;const ce=dt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(ce.clippingPlanes=Tt.uniform),es(D,Zt),dt.needsLights=ii(D),dt.lightsStateVersion=ee,dt.needsLights&&(ce.ambientLightColor.value=pt.state.ambient,ce.lightProbe.value=pt.state.probe,ce.directionalLights.value=pt.state.directional,ce.directionalLightShadows.value=pt.state.directionalShadow,ce.spotLights.value=pt.state.spot,ce.spotLightShadows.value=pt.state.spotShadow,ce.rectAreaLights.value=pt.state.rectArea,ce.ltc_1.value=pt.state.rectAreaLTC1,ce.ltc_2.value=pt.state.rectAreaLTC2,ce.pointLights.value=pt.state.point,ce.pointLightShadows.value=pt.state.pointShadow,ce.hemisphereLights.value=pt.state.hemi,ce.directionalShadowMatrix.value=pt.state.directionalShadowMatrix,ce.spotLightMatrix.value=pt.state.spotLightMatrix,ce.spotLightMap.value=pt.state.spotLightMap,ce.pointShadowMatrix.value=pt.state.pointShadowMatrix),dt.lightProbeGrid=S.state.lightProbeGridArray.length>0,dt.currentProgram=Te,dt.uniformsList=null,Te}function wr(D){if(D.uniformsList===null){const rt=D.currentProgram.getUniforms();D.uniformsList=Ha.seqWithValue(rt.seq,D.uniforms)}return D.uniformsList}function es(D,rt){const _t=T.get(D);_t.outputColorSpace=rt.outputColorSpace,_t.batching=rt.batching,_t.batchingColor=rt.batchingColor,_t.instancing=rt.instancing,_t.instancingColor=rt.instancingColor,_t.instancingMorph=rt.instancingMorph,_t.skinning=rt.skinning,_t.morphTargets=rt.morphTargets,_t.morphNormals=rt.morphNormals,_t.morphColors=rt.morphColors,_t.morphTargetsCount=rt.morphTargetsCount,_t.numClippingPlanes=rt.numClippingPlanes,_t.numIntersection=rt.numClipIntersection,_t.vertexAlphas=rt.vertexAlphas,_t.vertexTangents=rt.vertexTangents,_t.toneMapping=rt.toneMapping}function _s(D,rt){if(D.length===0)return null;if(D.length===1)return D[0].texture!==null?D[0]:null;v.setFromMatrixPosition(rt.matrixWorld);for(let _t=0,dt=D.length;_t<dt;_t++){const pt=D[_t];if(pt.texture!==null&&pt.boundingBox.containsPoint(v))return pt}return null}function Ms(D,rt,_t,dt,pt){rt.isScene!==!0&&(rt=jt),I.resetTextureUnits();const Yt=rt.fog,ee=dt.isMeshStandardMaterial||dt.isMeshLambertMaterial||dt.isMeshPhongMaterial?rt.environment:null,Zt=K===null?L.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ne.workingColorSpace,te=dt.isMeshStandardMaterial||dt.isMeshLambertMaterial&&!dt.envMap||dt.isMeshPhongMaterial&&!dt.envMap,fe=G.get(dt.envMap||ee,te),Se=dt.vertexColors===!0&&!!_t.attributes.color&&_t.attributes.color.itemSize===4,Te=!!_t.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),ce=!!_t.morphAttributes.position,Ie=!!_t.morphAttributes.normal,tn=!!_t.morphAttributes.color;let rn=yi;dt.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(rn=L.toneMapping);const ye=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,Tn=ye!==void 0?ye.length:0,ne=T.get(dt),Nn=S.state.lights;if(Pt===!0&&(Rt===!0||D!==lt)){const qe=D===lt&&dt.id===et;Tt.setState(dt,D,qe)}let Le=!1;dt.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==Nn.state.version||ne.outputColorSpace!==Zt||pt.isBatchedMesh&&ne.batching===!1||!pt.isBatchedMesh&&ne.batching===!0||pt.isBatchedMesh&&ne.batchingColor===!0&&pt.colorTexture===null||pt.isBatchedMesh&&ne.batchingColor===!1&&pt.colorTexture!==null||pt.isInstancedMesh&&ne.instancing===!1||!pt.isInstancedMesh&&ne.instancing===!0||pt.isSkinnedMesh&&ne.skinning===!1||!pt.isSkinnedMesh&&ne.skinning===!0||pt.isInstancedMesh&&ne.instancingColor===!0&&pt.instanceColor===null||pt.isInstancedMesh&&ne.instancingColor===!1&&pt.instanceColor!==null||pt.isInstancedMesh&&ne.instancingMorph===!0&&pt.morphTexture===null||pt.isInstancedMesh&&ne.instancingMorph===!1&&pt.morphTexture!==null||ne.envMap!==fe||dt.fog===!0&&ne.fog!==Yt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==Tt.numPlanes||ne.numIntersection!==Tt.numIntersection)||ne.vertexAlphas!==Se||ne.vertexTangents!==Te||ne.morphTargets!==ce||ne.morphNormals!==Ie||ne.morphColors!==tn||ne.toneMapping!==rn||ne.morphTargetsCount!==Tn||!!ne.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(Le=!0):(Le=!0,ne.__version=dt.version);let Vn=ne.currentProgram;Le===!0&&(Vn=Hs(dt,rt,pt),F&&dt.isNodeMaterial&&F.onUpdateProgram(dt,Vn,ne));let si=!1,wi=!1,ki=!1;const He=Vn.getUniforms(),un=ne.uniforms;if(b.useProgram(Vn.program)&&(si=!0,wi=!0,ki=!0),dt.id!==et&&(et=dt.id,wi=!0),ne.needsLights){const qe=_s(S.state.lightProbeGridArray,pt);ne.lightProbeGrid!==qe&&(ne.lightProbeGrid=qe,wi=!0)}if(si||lt!==D){b.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),He.setValue(C,"projectionMatrix",D.projectionMatrix),He.setValue(C,"viewMatrix",D.matrixWorldInverse);const z=He.map.cameraPosition;z!==void 0&&z.setValue(C,Bt.setFromMatrixPosition(D.matrixWorld)),R.logarithmicDepthBuffer&&He.setValue(C,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&He.setValue(C,"isOrthographic",D.isOrthographicCamera===!0),lt!==D&&(lt=D,wi=!0,ki=!0)}if(ne.needsLights&&(Nn.state.directionalShadowMap.length>0&&He.setValue(C,"directionalShadowMap",Nn.state.directionalShadowMap,I),Nn.state.spotShadowMap.length>0&&He.setValue(C,"spotShadowMap",Nn.state.spotShadowMap,I),Nn.state.pointShadowMap.length>0&&He.setValue(C,"pointShadowMap",Nn.state.pointShadowMap,I)),pt.isSkinnedMesh){He.setOptional(C,pt,"bindMatrix"),He.setOptional(C,pt,"bindMatrixInverse");const qe=pt.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),He.setValue(C,"boneTexture",qe.boneTexture,I))}pt.isBatchedMesh&&(He.setOptional(C,pt,"batchingTexture"),He.setValue(C,"batchingTexture",pt._matricesTexture,I),He.setOptional(C,pt,"batchingIdTexture"),He.setValue(C,"batchingIdTexture",pt._indirectTexture,I),He.setOptional(C,pt,"batchingColorTexture"),pt._colorsTexture!==null&&He.setValue(C,"batchingColorTexture",pt._colorsTexture,I));const fi=_t.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&U.update(pt,_t,Vn),(wi||ne.receiveShadow!==pt.receiveShadow)&&(ne.receiveShadow=pt.receiveShadow,He.setValue(C,"receiveShadow",pt.receiveShadow)),(dt.isMeshStandardMaterial||dt.isMeshLambertMaterial||dt.isMeshPhongMaterial)&&dt.envMap===null&&rt.environment!==null&&(un.envMapIntensity.value=rt.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=bx()),wi){if(He.setValue(C,"toneMappingExposure",L.toneMappingExposure),ne.needsLights&&ns(un,ki),Yt&&dt.fog===!0&&ut.refreshFogUniforms(un,Yt),ut.refreshMaterialUniforms(un,dt,At,yt,S.state.transmissionRenderTarget[D.id]),ne.needsLights&&ne.lightProbeGrid){const qe=ne.lightProbeGrid;un.probesSH.value=qe.texture,un.probesMin.value.copy(qe.boundingBox.min),un.probesMax.value.copy(qe.boundingBox.max),un.probesResolution.value.copy(qe.resolution)}Ha.upload(C,wr(ne),un,I)}if(dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(Ha.upload(C,wr(ne),un,I),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&He.setValue(C,"center",pt.center),He.setValue(C,"modelViewMatrix",pt.modelViewMatrix),He.setValue(C,"normalMatrix",pt.normalMatrix),He.setValue(C,"modelMatrix",pt.matrixWorld),dt.uniformsGroups!==void 0){const qe=dt.uniformsGroups;for(let z=0,ot=qe.length;z<ot;z++){const Mt=qe[z];Q.update(Mt,Vn),Q.bind(Mt,Vn)}}return Vn}function ns(D,rt){D.ambientLightColor.needsUpdate=rt,D.lightProbe.needsUpdate=rt,D.directionalLights.needsUpdate=rt,D.directionalLightShadows.needsUpdate=rt,D.pointLights.needsUpdate=rt,D.pointLightShadows.needsUpdate=rt,D.spotLights.needsUpdate=rt,D.spotLightShadows.needsUpdate=rt,D.rectAreaLights.needsUpdate=rt,D.hemisphereLights.needsUpdate=rt}function ii(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(D,rt,_t){const dt=T.get(D);dt.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,dt.__autoAllocateDepthBuffer===!1&&(dt.__useRenderToTexture=!1),T.get(D.texture).__webglTexture=rt,T.get(D.depthTexture).__webglTexture=dt.__autoAllocateDepthBuffer?void 0:_t,dt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,rt){const _t=T.get(D);_t.__webglFramebuffer=rt,_t.__useDefaultFramebuffer=rt===void 0},this.setRenderTarget=function(D,rt=0,_t=0){K=D,Y=rt,O=_t;let dt=null,pt=!1,Yt=!1;if(D){const Zt=T.get(D);if(Zt.__useDefaultFramebuffer!==void 0){b.bindFramebuffer(C.FRAMEBUFFER,Zt.__webglFramebuffer),gt.copy(D.viewport),Et.copy(D.scissor),Ft=D.scissorTest,b.viewport(gt),b.scissor(Et),b.setScissorTest(Ft),et=-1;return}else if(Zt.__webglFramebuffer===void 0)I.setupRenderTarget(D);else if(Zt.__hasExternalTextures)I.rebindTextures(D,T.get(D.texture).__webglTexture,T.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Se=D.depthTexture;if(Zt.__boundDepthTexture!==Se){if(Se!==null&&T.has(Se)&&(D.width!==Se.image.width||D.height!==Se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(D)}}const te=D.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Yt=!0);const fe=T.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(fe[rt])?dt=fe[rt][_t]:dt=fe[rt],pt=!0):D.samples>0&&I.useMultisampledRTT(D)===!1?dt=T.get(D).__webglMultisampledFramebuffer:Array.isArray(fe)?dt=fe[_t]:dt=fe,gt.copy(D.viewport),Et.copy(D.scissor),Ft=D.scissorTest}else gt.copy(oe).multiplyScalar(At).floor(),Et.copy(le).multiplyScalar(At).floor(),Ft=ue;if(_t!==0&&(dt=H),b.bindFramebuffer(C.FRAMEBUFFER,dt)&&b.drawBuffers(D,dt),b.viewport(gt),b.scissor(Et),b.setScissorTest(Ft),pt){const Zt=T.get(D.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Zt.__webglTexture,_t)}else if(Yt){const Zt=rt;for(let te=0;te<D.textures.length;te++){const fe=T.get(D.textures[te]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+te,fe.__webglTexture,_t,Zt)}}else if(D!==null&&_t!==0){const Zt=T.get(D.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Zt.__webglTexture,_t)}et=-1},this.readRenderTargetPixels=function(D,rt,_t,dt,pt,Yt,ee,Zt=0){if(!(D&&D.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let te=T.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ee!==void 0&&(te=te[ee]),te){b.bindFramebuffer(C.FRAMEBUFFER,te);try{const fe=D.textures[Zt],Se=fe.format,Te=fe.type;if(D.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Zt),!R.textureFormatReadable(Se)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!R.textureTypeReadable(Te)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}rt>=0&&rt<=D.width-dt&&_t>=0&&_t<=D.height-pt&&C.readPixels(rt,_t,dt,pt,$.convert(Se),$.convert(Te),Yt)}finally{const fe=K!==null?T.get(K).__webglFramebuffer:null;b.bindFramebuffer(C.FRAMEBUFFER,fe)}}},this.readRenderTargetPixelsAsync=async function(D,rt,_t,dt,pt,Yt,ee,Zt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let te=T.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ee!==void 0&&(te=te[ee]),te)if(rt>=0&&rt<=D.width-dt&&_t>=0&&_t<=D.height-pt){b.bindFramebuffer(C.FRAMEBUFFER,te);const fe=D.textures[Zt],Se=fe.format,Te=fe.type;if(D.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Zt),!R.textureFormatReadable(Se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!R.textureTypeReadable(Te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ce=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ce),C.bufferData(C.PIXEL_PACK_BUFFER,Yt.byteLength,C.STREAM_READ),C.readPixels(rt,_t,dt,pt,$.convert(Se),$.convert(Te),0);const Ie=K!==null?T.get(K).__webglFramebuffer:null;b.bindFramebuffer(C.FRAMEBUFFER,Ie);const tn=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Wf(C,tn,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ce),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Yt),C.deleteBuffer(ce),C.deleteSync(tn),Yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,rt=null,_t=0){const dt=Math.pow(2,-_t),pt=Math.floor(D.image.width*dt),Yt=Math.floor(D.image.height*dt),ee=rt!==null?rt.x:0,Zt=rt!==null?rt.y:0;I.setTexture2D(D,0),C.copyTexSubImage2D(C.TEXTURE_2D,_t,0,0,ee,Zt,pt,Yt),b.unbindTexture()},this.copyTextureToTexture=function(D,rt,_t=null,dt=null,pt=0,Yt=0){let ee,Zt,te,fe,Se,Te,ce,Ie,tn;const rn=D.isCompressedTexture?D.mipmaps[Yt]:D.image;if(_t!==null)ee=_t.max.x-_t.min.x,Zt=_t.max.y-_t.min.y,te=_t.isBox3?_t.max.z-_t.min.z:1,fe=_t.min.x,Se=_t.min.y,Te=_t.isBox3?_t.min.z:0;else{const un=Math.pow(2,-pt);ee=Math.floor(rn.width*un),Zt=Math.floor(rn.height*un),D.isDataArrayTexture?te=rn.depth:D.isData3DTexture?te=Math.floor(rn.depth*un):te=1,fe=0,Se=0,Te=0}dt!==null?(ce=dt.x,Ie=dt.y,tn=dt.z):(ce=0,Ie=0,tn=0);const ye=$.convert(rt.format),Tn=$.convert(rt.type);let ne;rt.isData3DTexture?(I.setTexture3D(rt,0),ne=C.TEXTURE_3D):rt.isDataArrayTexture||rt.isCompressedArrayTexture?(I.setTexture2DArray(rt,0),ne=C.TEXTURE_2D_ARRAY):(I.setTexture2D(rt,0),ne=C.TEXTURE_2D),b.activeTexture(C.TEXTURE0),b.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,rt.flipY),b.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rt.premultiplyAlpha),b.pixelStorei(C.UNPACK_ALIGNMENT,rt.unpackAlignment);const Nn=b.getParameter(C.UNPACK_ROW_LENGTH),Le=b.getParameter(C.UNPACK_IMAGE_HEIGHT),Vn=b.getParameter(C.UNPACK_SKIP_PIXELS),si=b.getParameter(C.UNPACK_SKIP_ROWS),wi=b.getParameter(C.UNPACK_SKIP_IMAGES);b.pixelStorei(C.UNPACK_ROW_LENGTH,rn.width),b.pixelStorei(C.UNPACK_IMAGE_HEIGHT,rn.height),b.pixelStorei(C.UNPACK_SKIP_PIXELS,fe),b.pixelStorei(C.UNPACK_SKIP_ROWS,Se),b.pixelStorei(C.UNPACK_SKIP_IMAGES,Te);const ki=D.isDataArrayTexture||D.isData3DTexture,He=rt.isDataArrayTexture||rt.isData3DTexture;if(D.isDepthTexture){const un=T.get(D),fi=T.get(rt),qe=T.get(un.__renderTarget),z=T.get(fi.__renderTarget);b.bindFramebuffer(C.READ_FRAMEBUFFER,qe.__webglFramebuffer),b.bindFramebuffer(C.DRAW_FRAMEBUFFER,z.__webglFramebuffer);for(let ot=0;ot<te;ot++)ki&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,T.get(D).__webglTexture,pt,Te+ot),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,T.get(rt).__webglTexture,Yt,tn+ot)),C.blitFramebuffer(fe,Se,ee,Zt,ce,Ie,ee,Zt,C.DEPTH_BUFFER_BIT,C.NEAREST);b.bindFramebuffer(C.READ_FRAMEBUFFER,null),b.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(pt!==0||D.isRenderTargetTexture||T.has(D)){const un=T.get(D),fi=T.get(rt);b.bindFramebuffer(C.READ_FRAMEBUFFER,W),b.bindFramebuffer(C.DRAW_FRAMEBUFFER,k);for(let qe=0;qe<te;qe++)ki?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,un.__webglTexture,pt,Te+qe):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,un.__webglTexture,pt),He?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,fi.__webglTexture,Yt,tn+qe):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,fi.__webglTexture,Yt),pt!==0?C.blitFramebuffer(fe,Se,ee,Zt,ce,Ie,ee,Zt,C.COLOR_BUFFER_BIT,C.NEAREST):He?C.copyTexSubImage3D(ne,Yt,ce,Ie,tn+qe,fe,Se,ee,Zt):C.copyTexSubImage2D(ne,Yt,ce,Ie,fe,Se,ee,Zt);b.bindFramebuffer(C.READ_FRAMEBUFFER,null),b.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else He?D.isDataTexture||D.isData3DTexture?C.texSubImage3D(ne,Yt,ce,Ie,tn,ee,Zt,te,ye,Tn,rn.data):rt.isCompressedArrayTexture?C.compressedTexSubImage3D(ne,Yt,ce,Ie,tn,ee,Zt,te,ye,rn.data):C.texSubImage3D(ne,Yt,ce,Ie,tn,ee,Zt,te,ye,Tn,rn):D.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Yt,ce,Ie,ee,Zt,ye,Tn,rn.data):D.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Yt,ce,Ie,rn.width,rn.height,ye,rn.data):C.texSubImage2D(C.TEXTURE_2D,Yt,ce,Ie,ee,Zt,ye,Tn,rn);b.pixelStorei(C.UNPACK_ROW_LENGTH,Nn),b.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Le),b.pixelStorei(C.UNPACK_SKIP_PIXELS,Vn),b.pixelStorei(C.UNPACK_SKIP_ROWS,si),b.pixelStorei(C.UNPACK_SKIP_IMAGES,wi),Yt===0&&rt.generateMipmaps&&C.generateMipmap(ne),b.unbindTexture()},this.initRenderTarget=function(D){T.get(D).__webglFramebuffer===void 0&&I.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?I.setTextureCube(D,0):D.isData3DTexture?I.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?I.setTexture2DArray(D,0):I.setTexture2D(D,0),b.unbindTexture()},this.resetState=function(){Y=0,O=0,K=null,b.reset(),J.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ne._getUnpackColorSpace()}}function Fi(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Ce;let h=0;for(let c=0;c<s.length;++c){const u=s[c];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,d,c),h+=d}}if(e){let c=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+c);c+=s[f].attributes.position.count}l.setIndex(u)}for(const c in r){const u=Lh(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(const c in a){const u=a[c][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<a[c].length;++x)d.push(a[c][x][f]);const p=Lh(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(p)}}}return l}function Lh(s){let t,e,n,i=-1,r=0;for(let h=0;h<s.length;++h){const c=s[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=c.gpuType),i!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}const a=new t(r),o=new Be(a,e,n);let l=0;for(let h=0;h<s.length;++h){const c=s[h];if(c.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=c.count;f<d;f++)for(let p=0;p<e;p++){const x=c.getComponent(f,p);o.setComponent(f+u,p,x)}}else a.set(c.array,l);l+=c.count*e}return i!==void 0&&(o.gpuType=i),o}const pe=(s,t=0,e=1)=>s<t?t:s>e?e:s,xe=(s,t,e)=>s+(t-s)*e,xi=(s,t,e)=>(e=pe((e-s)/(t-s)),e*e*(3-2*e)),Qn=(s,t,e,n)=>xe(s,t,1-Math.exp(-e*n)),Ki=(s,t)=>Math.atan2(Math.sin(s-t),Math.cos(s-t));function pn(s){let t=s>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function Si(s){const t=s.length,e=[],n=[];for(let i=0;i<t-1;i++)e.push((s[i+1][1]-s[i][1])/(s[i+1][0]-s[i][0]));for(let i=0;i<t;i++)n.push(i===0?e[0]:i===t-1?e[t-2]:e[i-1]*e[i]<=0?0:2*e[i-1]*e[i]/(e[i-1]+e[i]));return i=>{if(i<=s[0][0])return s[0][1];if(i>=s[t-1][0])return s[t-1][1];let r=0;for(;i>s[r+1][0];)r++;const a=s[r+1][0]-s[r][0],o=(i-s[r][0])/a,l=o*o,h=l*o;return(2*h-3*l+1)*s[r][1]+(h-2*l+o)*a*n[r]+(-2*h+3*l)*s[r+1][1]+(h-l)*a*n[r+1]}}const Mi=s=>7*xi(64,235,s)*(1-xi(560,745,s)),Ke={x0:64,x1:745,z0:103.2,z1:141.8},ks=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches||new URLSearchParams(location.search).has("touch"),Gr="/labs/racer/";async function _c(s){const t=await fetch(Gr+s+".gz");if(!t.ok||/html/.test(t.headers.get("content-type")||""))throw new Error(s+" missing");const e=await t.arrayBuffer(),n=new Uint8Array(e,0,2);return n[0]===31&&n[1]===139?new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():e}const Ht={shop:0,sign:1,glassA:2,glassB:3,concA:4,concB:5,houseA:6,houseB:7,gate:8,parapet:9,roof:10,concrete:11,hazard:12,metro:13,tower:14,metal:15},wx=32,be=128,Ye=2048,Tx=["SATTI KARAHI","CHAI STOP","MARGALLA BOOKS","UNITY BANK","NAAN HOUSE","PHONE BAZAAR","CITY PHARMACY","CAPITAL TOWER","POTHOHAR SWEETS","TYRE POINT","KASHMIR SHAWLS","PINDI PULAO","HILL DENTAL","STAR TAILORS","FRESH JUICE","PHOTO COPY"],Ex=[["#b3121d","#fff6d8"],["#0f5b34","#ffffff"],["#f2c417","#1a1a1a"],["#123f8c","#ffffff"],["#f4f1e8","#b3121d"],["#1c1d22","#ffc83d"],["#e8641b","#ffffff"],["#f4f1e8","#0f5b34"]];function Zu(s,t){if(typeof document>"u")return new OffscreenCanvas(s,t);const e=document.createElement("canvas");return e.width=s,e.height=t,e}function Uh(s=1){const t=()=>{const d=Zu(Ye*s,Ye*s);return d.getContext("2d").scale(s,s),d},e=t(),n=t(),i=e.getContext("2d"),r=n.getContext("2d"),a=pn(11);r.fillStyle="#000",r.fillRect(0,0,Ye,Ye);const o=()=>["#ffd9a0","#ffc67a","#ffe9c8","#cfe4ff","#fff3dc"][Math.floor(a()*5)],l=(d,p)=>{i.fillStyle=p,i.fillRect(0,d*be,Ye,be)},h=(d,p)=>{for(let x=0;x<2600;x++)i.fillStyle=`rgba(${a()<.5?"0,0,0":"255,255,255"},${a()*p})`,i.fillRect(a()*Ye,d*be+a()*be,1+a()*9,1+a()*5)},c=(d,p,x,m,g,M)=>{d.fillStyle=p,d.fillRect(x,m,g,M)},u=(d,p,x,m,g,M,_,v,w)=>{for(let S=0;S<Ye;S+=p)if(c(i,v,S+x-3,d*be+m-3,g+6,M+6),c(i,w,S+x,d*be+m,g,M),a()<_){const E=o(),y=r.createLinearGradient(0,d*be+m,0,d*be+m+M);y.addColorStop(0,E),y.addColorStop(1,"#5a4326"),r.globalAlpha=.35+a()*.65,r.fillStyle=y,r.fillRect(S+x,d*be+m,g,M),a()<.5&&(r.globalAlpha=.65,c(r,"#000",S+x+a()*g*.7,d*be+m,g*.25,M)),a()<.4&&(r.globalAlpha=.8,c(r,"#000",S+x+a()*g*.8,d*be+m+M*.45,g*.16,M)),r.globalAlpha=1}};l(Ht.shop,"#30343a");for(let d=0;d<Ye;d+=128){const p=Ht.shop*be,x=o();if(c(i,"#11151a",d+5,p+14,118,108),a()<.78){const m=r.createLinearGradient(0,p+14,0,p+122);m.addColorStop(0,"#fff6e2"),m.addColorStop(.4,x),m.addColorStop(1,"#6b4f2b"),r.fillStyle=m,r.fillRect(d+7,p+16,114,104),r.globalAlpha=.55;for(let g=0;g<26;g++)c(r,["#000","#7a2f2f","#2f5a7a","#3f6a3a"][g%4],d+9+a()*100,p+45+Math.floor(a()*4)*18,4+a()*12,13);r.globalAlpha=1,c(r,"#000",d+62,p+16,3,104)}else for(let m=0;m<13;m++)c(i,m%2?"#4b5058":"#3b4047",d+7,p+16+m*8,114,7)}l(Ht.sign,"#54514b"),Tx.forEach((d,p)=>{const x=Ht.sign*be,m=p*128,[g,M]=Ex[(p*5+(p>>3))%8],_=d.split(" ");c(i,"#2a2a2c",m+2,x+18,124,92),r.globalAlpha=.62;for(const v of[i,r])c(v,g,m+4,x+20,120,88),v.fillStyle=M,v.textAlign="center",v.font="800 26px Arial, sans-serif",_.forEach((w,S)=>v.fillText(w,m+64,x+(_.length>1?54+S*28:68),112)),v.globalAlpha*=.75,v.font="600 10px Arial, sans-serif",v.fillText(["Blue Area, Islamabad","Since 1987","Open till late","First floor"][p%4],m+64,x+100,110),v.globalAlpha=1});const f=(d,p,x,m)=>{const g=d*be,M=Math.floor(a()*(m?7:5)),_="#0e151c",v=m?["#efe9dc","#4a3423","#dcdcdc"][Math.floor(a()*3)]:"#5d5b56",w=(y,A,L,N,F)=>{c(i,"rgba(0,0,0,.3)",p+y-6,g+A-5,L+12,9),c(i,"#d9d3c6",p+y-8,g+A-11,L+16,6),c(i,v,p+y-3,g+A-3,L+6,N+6),c(i,_,p+y,g+A,L,N),a()<.55&&(i.globalAlpha=.5,c(i,["#a8977a","#8b8f96","#7c4a42","#6b7a5e"][Math.floor(a()*4)],p+y,g+A,L*(.2+a()*.35),N),i.globalAlpha=1);const H=a()<x,W=o();if(H){r.globalAlpha=.35+a()*.6;const k=r.createLinearGradient(0,g+A,0,g+A+N);k.addColorStop(0,W),k.addColorStop(1,"#5a4326"),r.fillStyle=k,r.fillRect(p+y,g+A,L,N),r.globalAlpha=1}for(let k=1;k<F;k++)c(i,v,p+y+L*k/F-1.2,g+A,2.4,N),c(r,"#000",p+y+L*k/F-1.2,g+A,2.4,N);c(i,"#cfc8ba",p+y-6,g+A+N+3,L+12,4),c(i,"rgba(40,34,26,.16)",p+y-4,g+A+N+7,L*.3,26)},S=(y,A)=>{c(i,"rgba(0,0,0,.3)",p+y+2,g+A+3,28,20),c(i,"#dfe0de",p+y,g+A,27,19),i.fillStyle="#4d5154",i.beginPath(),i.arc(p+y+10,g+A+9.5,7.2,0,7),i.fill(),c(i,"rgba(60,48,34,.2)",p+y+20,g+A+19,2,40)},E=y=>{c(i,"rgba(0,0,0,.25)",p+y+3,g,3,be),c(i,"#a9a49a",p+y,g,3.4,be)};if(M===0)w(26,36,76,56,3);else if(M===1)w(14,38,40,50,2),w(74,38,40,50,2);else if(M===2)w(18,36,58,56,2),S(90,66);else if(M===3)w(38,30,52,64,2),E(8);else if(M===4)w(22,36,34,34,1),S(74,42),E(116);else if(M===5){c(i,"#8d4b34",p+12,g,104,be);for(let y=0;y<be;y+=5)c(i,"rgba(225,205,180,.28)",p+12,g+y,104,.9);for(let y=0;y<be/5;y++)for(let A=y%2?6:0;A<104;A+=12)c(i,"rgba(225,205,180,.22)",p+12+A,g+y*5,.9,5);w(36,36,56,56,2)}else{w(34,22,60,92,3);for(let y=0;y<=100;y+=7)c(i,"#33363a",p+14+y,g+76,1.8,46);c(i,"#33363a",p+12,g+74,104,3.4),c(i,"#cfc8ba",p+8,g+121,112,7)}};l(Ht.glassA,"#1d2a38"),u(Ht.glassA,64,3,12,58,104,.5,"#3c4652","#0d1721"),l(Ht.glassB,"#1b2734"),u(Ht.glassB,64,3,12,58,104,.16,"#3c4652","#0d1721"),[[Ht.concA,.42,0],[Ht.concB,.14,0],[Ht.houseA,.48,1],[Ht.houseB,.16,1]].forEach(([d,p,x])=>{l(d,x?"#c9c0b0":"#a9a398"),h(d,.05);for(let m=0;m<40;m++){const g=a()*Ye,M=6+a()*26,_=i.createLinearGradient(0,d*be,0,d*be+be);_.addColorStop(0,`rgba(50,42,32,${.05+a()*.13})`),_.addColorStop(1,"rgba(50,42,32,0)"),i.fillStyle=_,i.fillRect(g,d*be,M,be)}for(let m=0;m<Ye;m+=128)f(d,m,p,!!x);x||c(i,"rgba(0,0,0,.2)",0,d*be,Ye,4)}),l(Ht.gate,"#c9c0b0"),h(Ht.gate,.1);for(let d=0;d<Ye;d+=256){const p=Ht.gate*be,x=["#23303a","#4a2f1c","#1f3d2c","#3a3d42"][d/256%4];c(i,"#d9d3c6",d+18,p+16,12,112),c(i,"#d9d3c6",d+122,p+16,12,112),c(i,x,d+30,p+26,92,102);for(let m=0;m<9;m++)c(i,"rgba(255,255,255,.16)",d+34+m*10,p+32,3,92);c(i,"rgba(255,255,255,.2)",d+30,p+74,92,3),c(i,"rgba(0,0,0,.5)",d+75.4,p+26,1.6,102),c(i,"#3a2c1e",d+170,p+40,40,88),c(r,"#ffd9a0",d+142,p+34,9,15)}l(Ht.parapet,"#c4bbab"),h(Ht.parapet,.07);{const d=Ht.parapet*be;c(i,"#d8d1c3",0,d,Ye,14),c(i,"rgba(0,0,0,.28)",0,d+14,Ye,5);for(let x=0;x<Ye;x+=64)c(i,"rgba(0,0,0,.13)",x,d+19,2,109);const p=i.createLinearGradient(0,d+70,0,d+128);p.addColorStop(0,"rgba(70,56,38,0)"),p.addColorStop(1,"rgba(70,56,38,.4)"),i.fillStyle=p,i.fillRect(0,d+70,Ye,58)}l(Ht.roof,"#6a665f"),h(Ht.roof,.1);for(let d=0;d<Ye;d+=96)c(i,"rgba(0,0,0,.22)",d,Ht.roof*be,2,be);l(Ht.concrete,"#7d7a74");for(let d=0;d<3e4;d++){const p=a()<.5?0:255;i.fillStyle=`rgba(${p},${p},${p},${a()*.1})`,i.fillRect(a()*Ye,Ht.concrete*be+a()*be,1,1)}for(let d=0;d<90;d++){const p=a()*Ye,x=14+a()*60,m=Ht.concrete*be,g=i.createLinearGradient(p,0,p+x,0);g.addColorStop(0,"rgba(20,18,15,0)"),g.addColorStop(.5,`rgba(20,18,15,${.05+a()*.12})`),g.addColorStop(1,"rgba(20,18,15,0)"),i.fillStyle=g,i.fillRect(p,m,x,be)}for(let d=0;d<Ye;d+=256)c(i,"rgba(0,0,0,.28)",d,Ht.concrete*be,3,be);l(Ht.hazard,"#8b8983");for(let d=-128;d<Ye;d+=64){i.fillStyle="#e0b21d",i.beginPath();const p=Ht.hazard*be;i.moveTo(d,p+128),i.lineTo(d+32,p+128),i.lineTo(d+64,p+40),i.lineTo(d+32,p+40),i.fill()}l(Ht.metro,"#d7dade");{const d=Ht.metro*be;c(i,"#b3202b",0,d,Ye,26);for(let p=0;p<Ye;p+=64)c(i,"#152029",p+4,d+34,56,86),c(r,"#bfe3ff",p+4,d+34,56,78);c(r,"#ff2b3a",0,d+6,Ye,9)}l(Ht.tower,"#24364a");for(let d=0;d<Ye;d+=32){const p=Ht.tower*be;c(i,"#6d8297",d,p,2,be),c(i,"#8fa3b5",d,p,32,5),a()<.36&&(r.globalAlpha=.25+a()*.6,c(r,a()<.5?"#ffe2b0":"#d9ecff",d+3,p+8,27,70+a()*46),r.globalAlpha=1)}l(Ht.metal,"#9aa0a6");for(let d=0;d<Ye;d+=32)c(i,"rgba(0,0,0,.1)",d,Ht.metal*be,16,be);return{a:e,e:n}}function Ax(s,t=1,e,n=[]){const i=()=>{const l=new An;return l.colorSpace=$e,l.wrapS=l.wrapT=zi,l.flipY=!1,l.anisotropy=s,l.repeat.set(1/Ye,1/Ye),l},r=i(),a=i(),o=l=>{r.image=l.a,a.image=l.e,r.needsUpdate=a.needsUpdate=!0};return e?n.push(e.then(l=>o(l??Uh(t)))):o(Uh(t)),{map:r,emissiveMap:a}}function Cx(s=512){const t=pn(5),e=new Float32Array(s*s);for(const[i,r]of[[4,.5],[8,.35],[32,.25],[128,.45],[256,.35]]){const a=new Float32Array(i*i).map(()=>t());for(let o=0;o<s;o++){const l=o/s*i,h=Math.floor(l),c=h%i*i,u=(h+1)%i*i;let f=l-h;f=f*f*(3-2*f);for(let d=0;d<s;d++){const p=d/s*i,x=Math.floor(p),m=(x+1)%i;let g=p-x;g=g*g*(3-2*g),e[o*s+d]+=r*((a[c+x]*(1-g)+a[c+m]*g)*(1-f)+(a[u+x]*(1-g)+a[u+m]*g)*f)}}}const n=new Uint8Array(s*s*4);for(let i=0;i<s;i++)for(let r=0;r<s;r++){const a=i*s+r,o=(l,h)=>e[(i+h+s)%s*s+(r+l+s)%s];n[a*4]=127+(o(-1,0)-o(1,0))*190,n[a*4+1]=127+(o(0,-1)-o(0,1))*190,n[a*4+2]=Math.min(255,e[a]*134),n[a*4+3]=255}return n}function Rx(s=1024,t=230){const e=pn(17),n=new Float32Array(t*t),i=n.slice(),r=n.slice(),a=n.slice(),o=new Float32Array(s*s),l=o.slice(),h=s/t;for(let f=0;f<t*t;f++)n[f]=e(),i[f]=e(),r[f]=e(),a[f]=.34+e()*.42;for(let f=0;f<s;f++)for(let d=0;d<s;d++){const p=d/h,x=f/h,m=Math.floor(p),g=Math.floor(x);let M=0,_=0;for(let v=-1;v<2;v++){const w=g+v,S=(w<0?w+t:w>=t?w-t:w)*t,E=x-g-v;for(let y=-1;y<2;y++){const A=m+y,L=S+(A<0?A+t:A>=t?A-t:A),N=p-m-y-n[L],F=E-i[L],H=1-(N*N+F*F)/(a[L]*a[L]);H>M&&(M=H,_=r[L])}}o[f*s+d]=Math.sqrt(M)*(.6+.4*_),l[f*s+d]=M>0?.3+.62*_*_+.12*M:.16}const c=new Uint8Array(s*s*4),u=(f,d)=>o[(d+s)%s*s+(f+s)%s];for(let f=0;f<s;f++)for(let d=0;d<s;d++){const p=f*s+d;c[p*4]=127+(u(d-1,f)-u(d+1,f))*100,c[p*4+1]=127+(u(d,f-1)-u(d,f+1))*100,c[p*4+2]=Math.min(255,l[p]*255),c[p*4+3]=o[p]*255}return c}function Ku(s,t,e){const n=new Ni(null,s,s);n.wrapS=n.wrapT=zi,n.magFilter=xn,n.minFilter=oi,n.generateMipmaps=!0,n.anisotropy=8;const i=r=>{n.image={data:r,width:s,height:s},n.needsUpdate=!0};return e?e.then(r=>i(r??t())):i(t()),n}const Ju=(s=512,t)=>Ku(s,()=>Cx(s),t),Qu=(s=1024,t=230,e)=>Ku(s,()=>Rx(s,t),e);function ju(s=1024){const t=document.createElement("canvas");t.width=t.height=s;const e=t.getContext("2d"),n=pn(29);e.fillStyle="#000",e.fillRect(0,0,s,s),e.globalCompositeOperation="lighter",e.lineCap="round";const i=o=>{for(const l of[-s,0,s])for(const h of[-s,0,s])e.save(),e.translate(l,h),o(),e.restore()};for(let o=0;o<4;o++){const l=n()*s,h=n()*s,c=70+n()*120,u=50+n()*190,f=(n()-.5)*.06,d=90+Math.floor(n()*150);i(()=>{e.translate(l,h),e.rotate(f),e.fillStyle=`rgb(0,${d},0)`,e.fillRect(0,0,c,u),e.strokeStyle="rgb(190,0,0)",e.lineWidth=3,e.strokeRect(0,0,c,u)})}const r=(o,l,h,c,u,f)=>{const d=[[o,l]];for(let p=0;p<c;p++)h+=(n()-.5)*.9,o+=Math.cos(h)*7,l+=Math.sin(h)*7,d.push([o,l]),f&&n()<.09&&r(o,l,h+(n()<.5?1:-1)*(.6+n()*.7),c*.4*n(),u*.7,f-1);i(()=>{e.strokeStyle=`rgb(${150+Math.floor(n()*90)},0,0)`,e.lineWidth=u,e.beginPath(),d.forEach(([p,x],m)=>m?e.lineTo(p,x):e.moveTo(p,x)),e.stroke()})};for(let o=0;o<8;o++)r(n()*s,n()*s,n()*6.28,24+n()*60,1.5+n()*1.3,2);for(let o=0;o<46;o++){const l=n()*s,h=n()*s,c=5+n()*n()*46,u=60+Math.floor(n()*150);i(()=>{const f=e.createRadialGradient(l,h,0,l,h,c);f.addColorStop(0,`rgba(0,0,255,${u/255})`),f.addColorStop(1,"rgba(0,0,255,0)"),e.fillStyle=f,e.fillRect(l-c,h-c,c*2,c*2)})}const a=new On(t);return a.wrapS=a.wrapT=zi,a.anisotropy=8,a}function Px(){const s=document.createElement("canvas");s.width=s.height=1024;const t=s.getContext("2d");t.textAlign="center",t.textBaseline="middle",["ST 4071","CK 2286","MG 9034","PO 1158","RB 6620","TX 3749","HZ 8412","KH 5507"].forEach((n,i)=>{const r=i%2*512,a=Math.floor(i/2)*256;t.fillStyle=i%4===3?"#e2bf3a":"#e4e4de",t.fillRect(r,a,512,256),t.strokeStyle="#17191c",t.lineWidth=9,t.strokeRect(r+14,a+14,484,228),t.fillStyle="#17191c",t.font='700 122px "Arial Narrow",Arial,sans-serif',t.fillText(n,r+256,a+106,440),t.font="700 42px Arial,sans-serif",t.fillStyle="#1b5e35",t.fillText("ISLAMABAD",r+256,a+202,400)});const e=new On(s);return e.colorSpace=$e,e.flipY=!1,e.anisotropy=8,e}function Dx(s){const t=document.createElement("canvas");t.width=1024,t.height=256;const e=t.getContext("2d"),n=pn(s);e.fillStyle="#020306",e.fillRect(0,0,1024,256);for(let r=0;r<1024;){const a=60+n()*110,o=90+n()*140;e.fillStyle="#0a0d13",e.fillRect(r,256-o,a-4,o);for(let l=256-o+8;l<212;l+=15)for(let h=r+6;h<r+a-14;h+=13)n()<.3&&(e.fillStyle=["#8a6a3c","#a07a44","#6d7f96","#5a4a30"][Math.floor(n()*4)],e.fillRect(h,l,8,8));e.fillStyle=["#ffdfae","#ffe9c8","#e8f0ff","#caa066"][Math.floor(n()*4)],e.fillRect(r+4,226,a-12,20),r+=a}const i=new On(t);return i.colorSpace=$e,i}function Ix(){const s=document.createElement("canvas");s.width=4096,s.height=512;const t=s.getContext("2d"),e=pn(3),n=(r,a,o,l)=>{t.fillStyle=o,t.beginPath(),t.moveTo(0,512);for(let h=0;h<=4096;h+=8){const c=h/4096*Math.PI*2,u=.35+.65*Math.max(0,Math.cos(c-Math.PI));t.lineTo(h,512-r-a*u*(.6+.22*Math.sin(c*5+l)+.12*Math.sin(c*13+l*2)+.06*Math.sin(c*31+l*3)))}t.lineTo(4096,512),t.fill()};n(44,250,"#101a2e",.4),n(30,170,"#0c1423",2.2);for(let r=0;r<70;r++)t.fillStyle=`rgba(255,214,150,${.3+e()*.5})`,t.fillRect(1500+e()*1100,452-e()*120,2,2);for(let r=0;r<520;r++){const a=14+e()*34,o=12+e()*e()*58,l=e()*4096;t.fillStyle="#070b14",t.fillRect(l,512-o,a,o);for(let h=0;h<a*o/60;h++)t.fillStyle=e()<.7?"rgba(255,205,140,.75)":"rgba(190,220,255,.7)",t.fillRect(l+2+Math.floor(e()*(a-4)/4)*4,512-o+3+Math.floor(e()*(o-5)/5)*5,2,2)}const i=new On(s);return i.colorSpace=$e,i.wrapS=zi,i}function Lx(){const s=document.createElement("canvas");s.width=1024,s.height=512;const t=s.getContext("2d"),e=(i,...r)=>{t.fillStyle=i,t.beginPath(),t.moveTo(r[0],r[1]);for(let a=2;a<r.length;a+=2)t.lineTo(r[a],r[a+1]);t.fill()};for(const[i,r,a]of[[292,9,60],[732,9,60],[170,13,14],[854,13,14]]){const o=t.createLinearGradient(i-r,0,i+r,0);o.addColorStop(0,"#ffffff"),o.addColorStop(.5,"#e6e8ee"),o.addColorStop(1,"#a9b2c6"),e(o,i-r,480,i-r*.72,a+96,i+r*.72,a+96,i+r,480),e("#8f98ac",i-r*.95,a+96,i-r*.95,a+86,i+r*.95,a+86,i+r*.95,a+96),e(o,i-r*.7,a+86,i,a,i+r*.7,a+86)}e("#dfe3ec",236,470,508,188,512,470),e("#b9c2d6",512,470,516,188,788,470),e("#ffffff",236,470,508,188,404,380),e("#f3f4f8",404,380,508,188,512,470,430,470),e("#cdd4e3",620,380,516,188,512,470,594,470),e("#9aa6c0",788,470,516,188,620,380),e("#6d7f9f",430,470,512,300,594,470),t.strokeStyle="rgba(255,255,255,.55)",t.lineWidth=2;for(let i=1;i<6;i++)t.beginPath(),t.moveTo(430+i*27,470),t.lineTo(512,300),t.stroke();t.strokeStyle="#c9a24a",t.lineWidth=4,t.beginPath(),t.moveTo(512,190),t.lineTo(512,158),t.stroke(),t.beginPath(),t.arc(512,146,11,.9,5.4),t.stroke(),e("#d9d6cc",130,470,894,470,910,492,114,492),e("#ffdf9c",130,474,894,474,896,480,128,480);const n=new On(s);return n.colorSpace=$e,n.anisotropy=4,n}function tf(s,t,e=1024,n=160){const i=document.createElement("canvas");i.width=e,i.height=n;const r=i.getContext("2d");r.fillStyle=t,r.font=`800 ${n*.66}px system-ui, sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillText(s,e/2,n/2,e-20);const a=new On(i);return a.colorSpace=$e,a.anisotropy=8,a}function Ux(){const e=document.createElement("canvas");e.width=4096,e.height=512;const n=e.getContext("2d"),i=n.createImageData(4096,512),r=i.data,a=pn(5),o=512*.965,l=new Float32Array(65536).map(()=>a()),h=(m,g)=>l[(g&255)<<8|m&255],c=(m,g)=>{const M=Math.floor(m),_=Math.floor(g);let v=m-M,w=g-_;return v=v*v*(3-2*v),w=w*w*(3-2*w),(h(M,_)*(1-v)+h(M+1,_)*v)*(1-w)+(h(M,_+1)*(1-v)+h(M+1,_+1)*v)*w},u=(m,g,M)=>{let _=.5,v=0;for(let w=0;w<M;w++)v+=_*(1-Math.abs(c(m,g)*2-1)),m=m*2+11.3,g=g*2+5.7,_*=.5;return v},f=m=>Math.exp(-Math.pow(Math.abs(m/4096-.5)/.27,2.6)),d=[[262,.012,.62,3],[205,.016,.47,40],[140,.02,.33,90],[70,.03,.22,150]];for(const[m,g,M,_]of d)for(let v=0;v<4096;v++){const w=f(v),S=Math.min(1,Math.min(v,4096-v)/60),E=o-m*(.07+.93*w)*(.34+.9*u(v*g*.55+_,_,5)*S);for(let y=Math.max(0,Math.floor(E));y<512;y++){const A=(y-E)/60,L=v*g*1.5+_,N=y*g*.8+_*2,F=u(L+A*.5,N,4),H=u(L+.09+A*.5,N-.03,4),W=Math.max(-1,Math.min(1,(F-H)*7)),k=c(v*.5,y*.6)-.5,Y=Math.max(0,F-.62)*1.6,O=1+W*.42+k*.3,K=Math.min(.94,M+.5*Math.max(0,(y-o+90)/110)),et=(y*4096+v)*4,lt=Math.min(1,y-E+.2),gt=(62+Y*120)*O,Et=(84+Y*84)*O,Ft=(48+Y*74)*O,Gt=gt*(1-K)+150*K*1.04,$t=Et*(1-K)+176*K*1.03,mt=Ft*(1-K)+203*K,yt=r[et+3]?lt:1;r[et]=r[et]*(1-yt)+Gt*yt,r[et+1]=r[et+1]*(1-yt)+$t*yt,r[et+2]=r[et+2]*(1-yt)+mt*yt,r[et+3]=Math.max(r[et+3],lt*255)}}n.putImageData(i,0,0);for(let m=0;m<1100;m++){const g=a()*4096,M=3+a()*a()*17,_=4+a()*12,v=168+a()*50;n.fillStyle=`rgba(${v},${v-3},${v-10},.7)`,n.fillRect(g,o-M,_,M+14)}const p=n.createLinearGradient(0,422,0,512);p.addColorStop(0,"rgba(205,219,231,0)"),p.addColorStop(1,"rgba(205,219,231,.85)"),n.globalCompositeOperation="source-atop",n.fillStyle=p,n.fillRect(0,0,4096,512);const x=new On(e);return x.colorSpace=$e,x.anisotropy=4,x}const Ai=[{id:"rosso",name:"ROSSO VELOCE",kind:"Mid-engine V8, sharp and balanced",color:13633036,accent:1052688,L:4.56,sill:.17,top:[[-2.28,.86],[-2,.93],[-1.3,1],[-.55,1.16],[.1,1.19],[.5,1.12],[1.22,.83],[1.7,.68],[2.1,.55],[2.28,.46]],sh:[[-2.28,.8],[-1.35,.88],[-.4,.8],[.6,.76],[1.38,.78],[1.9,.62],[2.28,.42]],w:[[-2.28,.86],[-1.9,.95],[-1.3,.985],[-.3,.915],[.6,.905],[1.35,.965],[1.85,.88],[2.15,.72],[2.28,.52]],cabW:.75,roofW:.54,glass:[-1.55,-.62,.3,1.26],side:[-.82,.98,-.5,.42],pillar:-.42,wf:1.36,wr:-1.3,R:.345,tw:.27,face:0,tail:0,wing:0,spokes:10,vmax:92,acc:15.5,grip:1.05,stats:[.86,.85,.9]},{id:"nord",name:"NORD APEX",kind:"Hypercar with a wing, fastest in the city",color:13817822,accent:16734738,L:4.5,sill:.13,top:[[-2.25,.84],[-1.9,.92],[-1.2,1.01],[-.5,1.1],[.05,1.12],[.45,1.07],[1.3,.78],[1.7,.66],[2.05,.52],[2.25,.4]],sh:[[-2.25,.8],[-1.35,.9],[-.35,.74],[.55,.7],[1.35,.79],[1.85,.6],[2.25,.36]],w:[[-2.25,.9],[-1.85,.99],[-1.35,1.02],[-.3,.9],[.5,.89],[1.35,1],[1.8,.94],[2.1,.78],[2.25,.56]],cabW:.74,roofW:.56,glass:[-1.1,-.98,.1,1.34],side:[-.62,1.14,-.34,.3],pillar:-9,wf:1.34,wr:-1.33,R:.35,tw:.3,face:1,tail:1,wing:1,spokes:7,vmax:100,acc:16.5,grip:1,stats:[1,.94,.82]},{id:"nine",name:"KESSEL 9",kind:"Rear-engine coupe, glued to corners",color:15906565,accent:1381653,L:4.5,sill:.18,top:[[-2.25,.72],[-2,.86],[-1.5,1],[-.8,1.2],[-.1,1.29],[.3,1.25],[.98,.94],[1.4,.86],[1.9,.74],[2.25,.5]],sh:[[-2.25,.68],[-1.4,.88],[-.4,.86],[.7,.84],[1.45,.86],[1.95,.76],[2.25,.46]],w:[[-2.25,.76],[-1.85,.93],[-1.3,.96],[-.3,.88],[.6,.875],[1.4,.925],[1.9,.86],[2.15,.7],[2.25,.55]],cabW:.75,roofW:.55,glass:[-1.5,-.6,.12,.98],side:[-1.12,.78,-.66,.26],pillar:-.3,wf:1.32,wr:-1.2,R:.345,tw:.28,face:2,tail:1,wing:0,spokes:5,vmax:88,acc:15.8,grip:1.18,stats:[.8,.88,1]},{id:"regent",name:"REGENT GT",kind:"W12 grand tourer, heavy and unstoppable",color:736556,accent:13225684,L:4.86,sill:.2,top:[[-2.43,.84],[-2.1,.98],[-1.4,1.14],[-.7,1.34],[-.15,1.39],[.2,1.35],[.82,1.06],[1.4,1],[2.1,.9],[2.43,.74]],sh:[[-2.43,.8],[-1.4,.99],[-.4,.93],[.6,.92],[1.5,.93],[2.15,.84],[2.43,.68]],w:[[-2.43,.8],[-2,.94],[-1.4,.985],[-.4,.93],[.6,.93],[1.5,.965],[2.1,.92],[2.35,.82],[2.43,.74]],cabW:.78,roofW:.57,glass:[-1.62,-.72,.02,.86],side:[-1.3,.66,-.78,.14],pillar:-.42,wf:1.5,wr:-1.36,R:.37,tw:.28,face:3,tail:2,wing:0,spokes:10,vmax:90,acc:14.4,grip:.98,stats:[.84,.78,.78]}],Ua=s=>({...Ai[3],spokes:6,wing:0,tail:2,face:4,accent:2236962,...s}),Br=[Ua({id:"sedan",L:4.5,top:[[-2.25,.9],[-1.6,1.02],[-.9,1.4],[.1,1.44],[.95,1.02],[1.8,.9],[2.25,.66]],sh:[[-2.25,.84],[-1,.92],[1,.9],[2.25,.6]],w:[[-2.25,.76],[-1.7,.86],[1.5,.86],[2.25,.7]],cabW:.75,roofW:.58,glass:[-1.6,-.9,.12,.95],side:[-1.4,.74,-.95,.14],pillar:-.35,wf:1.36,wr:-1.34,R:.31,tw:.2}),Ua({id:"urban",L:4.7,sill:.32,top:[[-2.35,1.3],[-2.1,1.72],[-1.2,1.84],[.1,1.82],[.9,1.26],[1.9,1.16],[2.35,.9]],sh:[[-2.35,1.1],[-1,1.16],[1,1.14],[2.35,.86]],w:[[-2.35,.84],[-1.9,.94],[1.8,.94],[2.35,.8]],cabW:.84,roofW:.68,glass:[-2.3,-1.95,.12,.88],side:[-2,.66,-1.8,.14],pillar:-.35,wf:1.42,wr:-1.42,R:.39,tw:.25}),Ua({id:"suv",L:4.7,sill:.32,top:[[-2.35,1.3],[-2.1,1.72],[-1.2,1.84],[.1,1.82],[.9,1.26],[1.9,1.16],[2.35,.9]],sh:[[-2.35,1.1],[-1,1.16],[1,1.14],[2.35,.86]],w:[[-2.35,.84],[-1.9,.94],[1.8,.94],[2.35,.8]],cabW:.84,roofW:.68,glass:[-2.3,-1.95,.12,.88],side:[-2,.66,-1.8,.14],pillar:-.35,wf:1.42,wr:-1.42,R:.39,tw:.25}),Ua({id:"auto",L:3.5,top:[[-1.75,.95],[-1.5,1.32],[-.9,1.43],[.1,1.42],[.9,.98],[1.5,.86],[1.75,.66]],sh:[[-1.75,.8],[-1,.88],[1,.86],[1.75,.6]],w:[[-1.75,.68],[-1.4,.74],[1.2,.74],[1.75,.62]],cabW:.68,roofW:.55,glass:[-1.72,-1.3,.12,.88],side:[-1.45,.68,-1.15,.14],pillar:-.35,wf:1.1,wr:-1.08,R:.27,tw:.17})],fs=.42,hs=.7,ar=[0,.06,.2,.34,fs,hs,.86,1],Nh=[0,.85,0,.6,1,0,0,0];function Nx(s,t,e){const n=Si(s.top),i=Si(s.sh),r=Si(s.w),a=[],o=[],l=[],h=s.L/2,c=s.face<4,u=[0];e.forEach((m,g)=>{for(let M=1;M<=m;M++)u.push(xe(ar[g],ar[g+1],M/m))});const f=u.length-1,d=(m,g)=>{const M=r(m),_=Math.max(n(m),i(m)+.012),v=i(m),w=pe((_-v)/.34),S=Math.max(0,Math.abs(m)-(h-.34))/.34,E=s.sill+.07*S*S,y=pe((Math.min(Math.abs(m-s.wf),Math.abs(m-s.wr))-s.R-.02)/.3),A=y*y*(3-2*y)*(1-S)*(c?1:.5),L=Math.min(M*.93,xe(M*.9,s.cabW,w)),N=xe(M*.62,s.roofW,w),F=[[M*.93,E],[M*(.985-.012*A),E+.075],[M*(.992-.045*A),E+(v-E)*.46],[M,v-.085],[L,v+.012],[N,xe(v,_,.86)],[N*.52,xe(v,_,.985)],[0,_]];let H=0;for(;H<6&&g>ar[H+1]+1e-6;)H++;const W=pe((g-ar[H])/(ar[H+1]-ar[H])),k=F[Math.max(0,H-1)],Y=F[H],O=F[H+1],K=F[Math.min(7,H+2)],et=Ft=>{const Gt=xe((O[Ft]-k[Ft])/2,O[Ft]-Y[Ft],Nh[H]),$t=xe((K[Ft]-Y[Ft])/2,O[Ft]-Y[Ft],Nh[H+1]),mt=W*W,yt=mt*W;return(2*yt-3*mt+1)*Y[Ft]+(yt-2*mt+W)*Gt+(-2*yt+3*mt)*O[Ft]+(yt-mt)*$t};let lt=et(0),gt=et(1);const Et=gt-s.R;if(g<.42)for(const Ft of[s.wf,s.wr]){const Gt=Math.hypot(m-Ft,Et)-s.R;lt+=.016*Math.exp(-(((Gt-.06)/.05)**2))+(c?.014:0)*Math.exp(-(((Gt-.1)/.16)**2))}if(c&&g>fs&&m>s.glass[3]+.02){const Ft=pe((m-s.glass[3]-.02)/.25)*pe((h-.12-m)/.3),Gt=.33+.1*pe((h-m)/1.2);gt+=Ft*(.016*Math.exp(-(((lt-Gt)/.05)**2))-.012*Math.exp(-((lt/.2)**2)))}return[lt,gt]},p=2*f+1;for(let m=0;m<=t;m++){const g=m/t,M=-h+s.L*(g+Math.sin(g*Math.PI*2)*-.045);for(let _=0;_<p;_++){const v=_<=f?u[_]:u[2*f-_],w=_<=f?1:-1,[S,E]=d(M,v);a.push(S*w,E,M),o.push(v,0)}}for(let m=0;m<t;m++)for(let g=0;g<p-1;g++){const M=m*p+g,_=M+p;l.push(M,M+1,_,M+1,_+1,_)}for(const[m,g]of[[0,1],[t,-1]]){const M=a.length/3,_=a[m*p*3+2],v=8;for(let w=0;w<p;w++)for(let S=0;S<=v;S++){const E=(m*p+Math.min(w,p-1-w))*3,y=a[(m*p+w)*3],A=a[E+1],L=(S/v)**1.7,N=xe(s.sill+.1,a[(m*p+f)*3+1],.5);a.push(y*(1-L),xe(A,N,L),_-g*.06*Math.pow(1-(1-L)**3,.6)),o.push(o[(m*p+w)*2],1)}for(let w=0;w<p-1;w++)for(let S=0;S<v;S++){const E=M+w*(v+1)+S,y=E+v+1;g<0?l.push(E,y,E+1,E+1,y,y+1):l.push(E,E+1,y,E+1,y+1,y)}}const x=new Ce;return x.setAttribute("position",new se(a,3)),x.setAttribute("uv",new se(o,2)),x.setIndex(l),x.computeVertexNormals(),x}const Mn=(s,t,e)=>{s.applyMatrix4(t);const n=s.attributes.position.count,i=new Float32Array(n*2);for(let r=0;r<n;r++)i[r*2]=e;return s.setAttribute("uv",new Be(i,2)),s.index||s.setIndex([...Array(n).keys()]),s},ln=(s=0,t=0,e=0,n=0,i=0,r=0)=>new ge().makeRotationFromEuler(new ui(n,i,r)).setPosition(s,t,e);function ef(s,t){const e=s.R,n=s.tw/2,i=t===0?48:14,r=[],a=e*.775,o=(f,d)=>r.push(Mn(new ro(f.map(([p,x])=>new Lt(p,x)),i),ln(0,0,0,0,0,-Math.PI/2),d));if(o([[a,-n*.92],[e*.9,-n],[e*.965,-n*.9],[e*.995,-n*.72],[e,0],[e*.995,n*.72],[e*.965,n*.9],[e*.9,n],[e*.83,n*.985],[a,n*.9]],4),t>0)return r.push(Mn(new hn(a,a,n*1.5,i),ln(0,0,0,0,0,Math.PI/2),9)),r.forEach(f=>f.computeVertexNormals()),Fi(r);o([[a,n*.9],[a+.004,n*.97],[a-.012,n*.98],[a-.022,n*.86],[a-.035,n*.5],[a-.05,-n*.9]],9);const l=s.spokes,h=f=>n*(.9-.5*(1-f/a)**1.3),c=l>=7;for(let f=0;f<l;f++)for(const d of c?[-1,1]:[0]){const p=f/l*Math.PI*2,x=e*.13,m=a-.012,g=c?Math.PI/l*.42*d:0,M=c?.011:.028,_=c?.0085:.02,v=new ur,w=Math.sin(g)*m;v.moveTo(-M,x),v.quadraticCurveTo(w*.35-_,xe(x,m,.55),w-_*1.5,m),v.lineTo(w+_*1.5,m),v.quadraticCurveTo(w*.35+_,xe(x,m,.55),M,x),v.closePath();const S=new Ls(v,{depth:.022,bevelEnabled:!0,bevelThickness:.006,bevelSize:.005,bevelSegments:2,curveSegments:7}),E=S.attributes.position;for(let y=0;y<E.count;y++){const A=E.getX(y),L=E.getY(y),N=E.getZ(y);E.setXYZ(y,h(L)-.028+N,L,-A)}r.push(Mn(S,new ge().makeRotationX(p),9))}const u=h(e*.13);r.push(Mn(new hn(e*.17,e*.19,.045,28),ln(u-.018,0,0,0,0,-Math.PI/2),9),Mn(new hn(e*.085,e*.095,.02,24),ln(u+.012,0,0,0,0,-Math.PI/2),5));for(let f=0;f<5;f++){const d=f/5*Math.PI*2;r.push(Mn(new hn(.0075,.0075,.012,6),ln(u+.006,Math.cos(d)*e*.135,Math.sin(d)*e*.135,0,0,-Math.PI/2),3))}return r.push(Mn(new hn(e*.6,e*.6,.026,44),ln(-n*.25,0,0,0,0,Math.PI/2),3)),r.push(Mn(new hn(a*.96,a*.96,.02,30),ln(-n*.8,0,0,0,0,Math.PI/2),2)),r.forEach(f=>{f.attributes.normal||f.computeVertexNormals()}),Fi(r)}const Ko=(s,t,e)=>{const n=new ur(s.map(([i,r])=>new Lt(i,r)));return Mn(new Ls(n,{depth:e,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:1}),ln(0,t+e,0,Math.PI/2),2)},Yl=s=>Math.min(Si(s.w)(s.wf),Si(s.w)(s.wr))-s.tw*.5+.004;function Zl(s,t){const e=[Nx(s,[128,26,12][t],[[3,5,6,5,8,6,8],[1,2,2,1,2,1,2],[1,1,1,1,1,1,1]][t])],n=(l,h,c,u,f)=>e.push(Mn(new Un(l,h,c),u,f)),i=s.L/2,r=Math.max(...s.w.map(l=>l[1])),a=Yl(s),o=Si(s.w);n(r*1.5,.05,s.L*.76,ln(0,s.sill+.02,0),2);for(const l of[s.wf,s.wr])for(const h of[-1,1]){const c=s.R+.075,u=s.tw+.1,f=new hn(c,c,u,t?10:28,1,!0,0,Math.PI);e.push(Mn(f,ln(h*(a-.045),s.R,l,0,0,Math.PI/2),6),Mn(new Qr(c,t?10:28),ln(h*(a-.045-u/2),s.R,l,0,h*Math.PI/2),6))}if(t>0)for(const l of[s.wf,s.wr])for(const h of[-1,1]){const c=ef(s,1);c.applyMatrix4(ln(h*a,s.R,l,0,h<0?Math.PI:0,0)),e.push(c)}if(t===0){const l=Si(s.sh),h=s.glass[3]-.36,c=l(h);for(const p of[s.wf,s.wr])for(const x of[-1,1]){const m=new hn(s.R*.68,s.R*.68,.07,12,1,!1,0,.95);new hn(s.R*.43,s.R*.43,.071,12,1,!1,0,.95);const g=ln(x*(a-s.tw*.06),s.R,p,p>0?1.1:-2,0,Math.PI/2);e.push(Mn(m,g,8))}for(const p of[-1,1]){const x=new Bs(1,22,16),m=x.attributes.position;for(let v=0;v<m.count;v++){const w=m.getZ(v);m.setZ(v,w<-.25?-.25:w),m.setY(v,m.getY(v)*(m.getY(v)<0?.75:1))}x.scale(.105,.062,.105),x.computeVertexNormals(),e.push(Mn(x,ln(p*(s.cabW+.25),c+.14,h,0,p*-.12,p*.06),s.id==="nord"?2:10)),n(.17,.014,.045,ln(p*(s.cabW+.11),c+.085,h+.01,0,0,p*.42),2);const g=[],M=s.wr+s.R+.1,_=s.wf-s.R-.1;for(let v=0;v<=10;v++){const w=xe(M,_,v/10);g.push([p*(o(w)*.965+.028),w])}e.push(Ko([[p*.55,M],...g,[p*.55,_]],s.sill-.012,.022))}{const p=s.wf+s.R+.09,x=[];for(let m=0;m<=14;m++){const g=xe(p,i,m/14);x.push([o(g)*.95+.012,g+.035*(m/14)])}x.push([0,i+.085]),e.push(Ko([...x,...x.slice(0,-1).reverse().map(([m,g])=>[-m,g])],s.sill+(s.id==="regent"?.03:.005),.018))}{const p=i-.1,x=s.sill+.17,m=s.id==="regent"?.52:.3,g=s.id==="regent"?s.sill+.29:x;if(e.push(Mn(new on(o(p)*1.86,m),ln(0,g,p),7)),s.id!=="regent")for(const M of[-.03,.03])n(o(i-.05)*1.8,.008,.04,ln(0,x+M,i-.03),2);n(o(p-.1)*1.86,m+.06,.02,ln(0,g,p-.1),6)}e.push(Ko([[-.62,-i+.4],[.62,-i+.4],[.66,-i-.03],[-.66,-i-.03]],s.sill+.035,.016));for(let p=-2;p<=2;p++)n(.012,.12,.4,ln(p*.2,s.sill+.015,-i+.17,.22),2);const u=s.tail===0?[-.5,-.39,.39,.5]:s.tail===1?s.id==="nord"?[-.075,.075]:[-.5,.5]:[-.6,.6],f=s.sill+(s.id==="nord"?.3:.17);for(const p of u){const x=s.tail===2?.05:.046,m=[[x*.86,-.1],[x*.86,.05],[x*.93,.062],[x,.056],[x,-.1]].map(([v,w])=>new Lt(v,w)),g=new ro(m,26);g.scale(s.tail===2?1.7:1,1,1);const M=ln(p,f,-i-.055,-Math.PI/2);e.push(Mn(g,M,3));const _=new Qr(x*.9,20);_.scale(s.tail===2?1.7:1,1,1),e.push(Mn(_,ln(p,f,-i-.03,0,Math.PI),6))}const d=(p,x,m,g,M)=>{const _=new ur;_.moveTo(0,0),_.bezierCurveTo(.02,.09,.3,.13,1,.015),_.lineTo(1,0),_.bezierCurveTo(.6,-.01,.2,-.05,0,0);const v=new Ls(_,{depth:p,bevelEnabled:!1,curveSegments:14});v.translate(0,0,-p/2),v.scale(x,x,1),e.push(Mn(v,ln(0,m,g,0,Math.PI/2,0).multiply(new ge().makeRotationZ(M)),2))};if(s.wing){d(1.66,.32,1.13,-i+.36,.12);for(const p of[-1,1]){const x=new ur;x.moveTo(-.17,-.09),x.lineTo(.17,-.05),x.lineTo(.2,.09),x.lineTo(-.12,.075),x.closePath(),e.push(Mn(new Ls(x,{depth:.012,bevelEnabled:!1}),ln(p*.835,1.15,-i+.2,0,Math.PI/2,0),2));const m=new ur;m.moveTo(-.12,-.3),m.lineTo(-.03,-.3),m.quadraticCurveTo(-.08,0,.1,.03),m.lineTo(.02,.035),m.quadraticCurveTo(-.16,.02,-.12,-.3),e.push(Mn(new Ls(m,{depth:.016,bevelEnabled:!1}),ln(p*.4,1.12,-i+.27,0,Math.PI/2,0),2))}}s.id==="nine"&&d(1.2,.17,.85,-i+.31,.16)}return e.forEach(l=>{for(const h of Object.keys(l.attributes))["position","normal","uv"].includes(h)||l.deleteAttribute(h)}),Fi(e)}const Fh={rosso:.52,nord:.58,nine:.4,regent:.5};async function zh(s){try{const t=await _c(`cars/${s.id}.bin`),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e)));let i=4+e;const r=n.m.map(([h,c])=>{const u=new Int16Array(t,i,h*4);i+=h*8;const f=new Int8Array(t,i,h*4);i+=h*4;const d=h<65536?new Uint16Array(t,i,c):new Uint32Array(t,i,c);i+=Math.ceil(d.byteLength/4)*4;const p=new Float32Array(h*3),x=new Float32Array(h*2);for(let g=0;g<h;g++)p[g*3]=u[g*4]/32767*3,p[g*3+1]=u[g*4+1]/32767*3,p[g*3+2]=u[g*4+2]/32767*3,x[g*2]=u[g*4+3];const m=new Ce;return m.setAttribute("position",new Be(p,3)),m.setAttribute("normal",new so(new bu(f,4),3,0,!0)),m.setAttribute("uv",new Be(x,2)),m.setIndex(new Be(d,1)),m}),a=Fh[s.id],o=new A0(new B(0,a,-5),new B(0,0,1)).intersectObject(new he(r[2],new Qe({side:ke})))[0];Object.assign(s,{L:n.L,wf:n.wf,wr:n.wr,R:n.R,tw:n.tw,w:[[-n.L/2,n.w],[n.L/2,n.w]]});const l=Math.min(n.xf,n.xr);return{b:r[0],w:r[1],b1:r[2],w1:r[3],x:[l,n.xr],plate:[a,o?o.point.z-.02:-n.L/2,0]}}catch(t){console.warn("car model not loaded, using the built-in one:",s.id,t);const e=Zl(s,0),n=ef(s,0);return{b:e,w:n,b1:e,w1:n,x:[Yl(s),Yl(s)],plate:[Fh[s.id],-s.L/2-.068,0]}}}async function Fx(s){try{const t=await _c(`cars/t-${s.id}.bin`),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e)));let i=4+e;const r=n.m.map(([l,h])=>{const c=new Int16Array(t,i,l*4);i+=l*8;const u=new Int8Array(t,i,l*4);i+=l*4;const f=new Uint16Array(t,i,l*2);i+=l*4;const d=new Uint16Array(t,i,h);i+=Math.ceil(h/2)*4;const p=new Float32Array(l*3),x=new Float32Array(l*2);for(let g=0;g<l;g++){for(let M=0;M<3;M++)p[g*3+M]=c[g*4+M]/32767*3;x[g*2]=c[g*4+3],x[g*2+1]=u[g*4+3]}const m=new Ce;return m.setAttribute("position",new Be(p,3)),m.setAttribute("normal",new so(new bu(u,4),3,0,!0)),m.setAttribute("uv",new Be(x,2)),m.setAttribute("aPic",new Be(f,2,!0)),m.setIndex(new Be(d,1)),m}),a=s.id==="suv"?null:await new Nu().loadAsync(`${Gr}cars/${s.id==="auto"?"auto":"ucb"}.webp`);a&&(a.colorSpace=$e,a.flipY=!1,a.anisotropy=4);const o={f:[9,9,-9,-9],b:[9,9,-9,-9]};{const l=r[0].attributes.position,h=r[0].attributes.uv;for(let c=0;c<l.count;c++)if(h.getX(c)===18){const u=l.getZ(c)>0?o.f:o.b,f=l.getX(c),d=l.getY(c);u[0]=Math.min(u[0],f),u[1]=Math.min(u[1],d),u[2]=Math.max(u[2],f),u[3]=Math.max(u[3],d)}}return Object.assign(s,{L:n.L,wf:n.wf,wr:n.wr,R:n.R,w:[[-n.L/2,n.w],[n.L/2,n.w]],pl:o}),[r[0],r[1],a]}catch(t){return console.warn("traffic model not loaded, using the built-in one:",s.id,t),[Zl(s,1),Zl(s,2),null]}}const Nr={racer:"uniform vec4 uDent[6]; uniform vec3 uDentD[6]; uniform int uDents;",traffic:"attribute vec4 aDent;",one:"vec3 q=(position-C.xyz)/C.w; q.y*=.75; float s=dot(q,q); if(s<1.){ float f=(1.-s)*(1.-s), cr=sin(position.x*9.+position.y*5.)*sin(position.y*11.-position.z*4.+1.)+.5*sin(position.z*8.+position.x*6.); dOff+=D*f*(1.+.3*cr)*(dc>1.5&&dc<9.5?1.3:1.); dAmt=max(dAmt,f*length(D)*3.2); objectNormal+=(4.*(1.-s)/C.w)*q*dot(D,objectNormal); }",part:"vec3 dOff=vec3(0.); float dAmt=0.; { float dc=floor(uv.x+.001); bool metal=dc!=4.&&dc!=8.&&dc!=9.&&!(uv.y>.5&&uv.x>1.5&&WHEELS);"};let zx=null;const Nt=s=>s<0?`(${s.toFixed(3)})`:s.toFixed(3);function Wr(s,t,e,n=!1,i=null){const r=new p0({color:s.color,metalness:.5,roughness:.36,clearcoat:1,clearcoatRoughness:.015,envMapIntensity:1.5,side:ke}),a={uPic:{value:i},uPlate:{value:n?zx||=Px():null},uBrake:{value:0},uAccent:{value:new Xt(s.accent)},uHead:{value:1},uDent:{value:Array.from({length:6},()=>new je)},uDentD:{value:Array.from({length:6},()=>new B)},uDents:{value:0}};r.userData=a;const o=s.L/2,[l,h,c,u]=s.glass,[f,d,p,x]=s.side,m=Si(s.sh);Si(s.top);const g=m(o-.05),M=m(-o+.05),_=Math.max(...s.w.map(F=>F[1])),v=o-(s.face===2?.34:.42),w=_*.7,S=s.sill,E=[`{ float k=(z-${Nt(o-.5)}); LP=vec2(k,ax-${Nt(w)}+k*.42); LB=vec2(.25,mix(.05,.028,smoothstep(.1,-.25,k))); LN=3.; LE=vEye.zx*vec2(1.,sign(x))/max(.35,vEye.y); hl=box(LP,LB)*step(.36,v)*step(0.,z); if(z>${Nt(o-.34)}){ vec2 q=vec2(ax-.43,y-${Nt(S+.175)}); q.y-=q.x*.12; cut=max(sbox(q,vec2(.24,.062)),sbox(vec2(ax,y-${Nt(S+.15)}),vec2(.14,.035))); } }`,`{ float k=(z-${Nt(o-.47)}); LP=vec2(k,ax-${Nt(w+.03)}+k*.3); LB=vec2(.2,.05); LN=4.; LE=vEye.zx*vec2(1.,sign(x))/max(.35,vEye.y); hl=box(LP,LB)*step(.36,v)*step(0.,z); if(z>${Nt(o-.34)}){ vec2 q=vec2(ax,y-${Nt(S+.15)}); cut=sbox(q,vec2(.6-abs(q.y)*1.5,.055))*step(.035,ax); } }`,`{ LP=vec2((z-${Nt(v)})*.74,ax-${Nt(_*.73)}); LK=1.; LB=vec2(.112); LE=vEye.zx*vec2(1.,sign(x))/max(.35,vEye.y); hl=(1.-smoothstep(.112,.115,length(LP)))*step(.3,v)*step(0.,z); if(z>${Nt(o-.34)}){ vec2 q=vec2(ax-.46,y-${Nt(S+.165)}); cut=max(sbox(q,vec2(.17,.05)),sbox(vec2(ax,y-${Nt(S+.135)}),vec2(.2,.034))); } }`,`{ if(z>${Nt(o-.3)}){ vec2 a=vec2(ax-.56,y-${Nt(g-.12)}), b=vec2(ax-.745,y-${Nt(g-.15)}); float o=step(length(b)/.062,length(a)/.095); LK=1.; LP=mix(a,b,o); LB=vec2(mix(.095,.062,o)); LE=vEye.xy*vec2(sign(x),1.)/max(.35,vEye.z); hl=1.-smoothstep(LB.x,LB.x+.003,length(LP)); float fr=1.-smoothstep(LB.x+.012,LB.x+.015,length(LP)); chrome=max(chrome,fr*(1.-hl)); vec2 g=vec2(ax,y-${Nt(g-.17)}); cut=max(sbox(g,vec2(.38,.13)),sbox(vec2(ax,y-${Nt(S+.13)}),vec2(.62,.035))); chrome=max(chrome,sbox(g,vec2(.395,.145))*(1.-cut)); chrome=max(chrome,step(ax,.008)*sbox(g,vec2(.38,.13))); cut*=1.-chrome; } }`,`if(vPart.y*step(0.,z)>.5||z>${Nt(o-.16)}){ LP=vec2(ax-${Nt(_*.66)},y-${Nt(g-.09)}); LB=vec2(.16,.055); LN=2.; LE=vec2(0.); hl=box(LP,LB); trim=max(trim,box(vec2(ax,y-${Nt(g-.1)}),vec2(${Nt(_*.4)},.045))); trim=max(trim,box(vec2(ax,y-${Nt(s.sill+.15)}),vec2(.5,.05))); }`][s.face],y=[`{ vec2 q=vec2(ax-.6,y-${Nt(M-.095)}); float r=length(q+tp*.5), e=length(q); rear=1.-smoothstep(.088,.091,e); trim=max(trim,(1.-smoothstep(.1,.103,e))*(1.-rear)); rl=(1.-smoothstep(.007,.011,abs(r-.072)))+(1.-smoothstep(.028,.032,r))*.35*step(.4,fract(r*90.)); rl*=rear; vec2 g=vec2(ax,y-${Nt(s.sill+.17)}); trim=max(trim,box(g,vec2(.7-max(0.,g.y)*1.6,.115))); }`,`{ vec2 q=vec2(ax,y-${Nt(M-.095)}); float b=box(q,vec2(${Nt(_*.86)},.036)); rear=b; vec2 q2=q+tp*.35; rl=(1.-smoothstep(.006,.01,abs(q2.y)))*b+box(vec2(ax-${Nt(_*.74)},q2.y),vec2(.09,.02))*step(.3,fract(ax*42.))*b; rl=min(rl,1.); vec2 g=vec2(ax,y-${Nt(s.sill+.17)}); trim=max(trim,box(g,vec2(.74-max(0.,g.y)*1.4,.125))); }`,`{ vec2 q=vec2(ax-${Nt(_*.64)},y-${Nt(M-.15)}); vec2 n=q/vec2(.17,.075), n2=(q+tp*.4)/vec2(.17,.075); float e=length(n), r=length(n2); rear=1.-smoothstep(.98,1.,e); chrome=max(chrome,(1.-smoothstep(1.07,1.09,e))*(1.-rear)); rl=((1.-smoothstep(.05,.08,abs(r-.8)))+.35*(1.-smoothstep(.4,.45,r))*step(.35,fract(q.y*60.)))*rear; trim=max(trim,box(vec2(ax,y-${Nt(s.sill+.12)}),vec2(.72,.06))); }`][s.tail],A={rosso:".2,.205,.215",nord:".05,.052,.058",nine:".075,.078,.085",regent:".3,.305,.315"}[s.id]||".4,.41,.43",L={rosso:".85,.5,.02",nord:".9,.16,.02",nine:".6,.01,.012",regent:".5,.008,.01"}[s.id]||".1,.1,.1",N=s.face===4;return r.onBeforeCompile=F=>{Object.assign(F.uniforms,t,a),F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCar; varying vec3 vEye; varying vec3 vPart; ${n?Nr.traffic:Nr.racer} ${n?"attribute vec3 aBrake; varying vec2 vBrake; attribute vec2 aPic; varying vec2 vPic; vec3 roll(vec3 p,float a){ float c=cos(a),s=sin(a); return vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z); }":""}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
${n?"if(uv.y>.5&&uv.x>1.5) objectNormal=roll(objectNormal,aBrake.y);":""}
${Nr.part.replace("WHEELS",n?"true":"false")} ${n?"if(metal&&aDent.z>0.){ vec4 C=vec4(aDent.x,.6,aDent.y,aDent.w); vec3 D=-normalize(vec3(aDent.x*(abs(aDent.y)>1.6?.3:1.),.05,aDent.y*(abs(aDent.y)>1.6?1.:.1)))*aDent.z; "+Nr.one+" }":"if(metal) for(int i=0;i<6;i++){ if(i>=uDents) break; vec4 C=uDent[i]; vec3 D=uDentD[i]; "+Nr.one+" }"} objectNormal=normalize(objectNormal); }`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed+=dOff; vCar=position; vPart=vec3(uv,dAmt); vEye=${n?"vec3(0.,1.,1.)":"normalize((inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz-position)"}; ${n?`vBrake=aBrake.xz; vPic=aPic; if(uv.y>.5&&uv.x>1.5){ vec3 c=vec3(0.,${Nt(s.R)},uv.y<1.5?${Nt(s.wf)}:${Nt(s.wr)}); transformed=roll(transformed-c,aBrake.y)+c; }`:""}`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vCar; varying vec3 vEye; varying vec3 vPart; uniform vec3 uAccent; uniform float uHead; ${n?`varying vec2 vBrake; varying vec2 vPic; uniform sampler2D uPic,uPlate;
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
        if(vPart.y<.5 && v<.45){ float d=min(length(vec2(z-${Nt(s.wf)},y-${Nt(s.R)})),length(vec2(z-${Nt(s.wr)},y-${Nt(s.R)}))); if(d<${Nt(s.R+.04)}) discard; }
        float back=step(z,0.)*max(vPart.y,step(z,${Nt(-o+.1)}));
        // side windows: a four-sided shape between belt line and roof rail
        float t=clamp((v-${Nt(fs)})/${Nt(hs-fs)},0.,1.); float a0=mix(${Nt(f)},${Nt(p)},t*t),a1=mix(${Nt(d)},${Nt(x)},t);
        float e=max(fwidth(z),.002), ev=max(fwidth(v),.002);
        float win=smoothstep(a0-e,a0+e,z)*(1.-smoothstep(a1-e,a1+e,z))*smoothstep(${Nt(fs+.012)}-ev,${Nt(fs+.012)}+ev,v)*(1.-smoothstep(${Nt(hs-.03)}-ev,${Nt(hs-.03)}+ev,v));
        float in2=smoothstep(a0+.02-e,a0+.02+e,z)*(1.-smoothstep(a1-.02-e,a1-.02+e,z))*smoothstep(${Nt(fs+.026)}-ev,${Nt(fs+.026)}+ev,v)*(1.-smoothstep(${Nt(hs-.05)}-ev,${Nt(hs-.05)}+ev,v));
        glass=in2*(1.-line(z-${Nt(s.pillar)},.03)); ${s.id==="regent"?"chrome=max(chrome,(win-in2)*step(v,.45)+(win-in2)*step(.62,v));":""} trim=max(trim,win*(1.-glass)*(1.-chrome));
        float mid=smoothstep(${Nt(hs+.012)}-ev,${Nt(hs+.012)}+ev,v+${s.id==="nord"?".03":"0."});
        float ws=mid*smoothstep(${Nt(c)}-e,${Nt(c)}+e,z)*(1.-smoothstep(${Nt(u)}-e,${Nt(u)}+e,z+ax*ax*.32)), rw=mid*smoothstep(${Nt(l)}-e,${Nt(l)}+e,z)*(1.-smoothstep(${Nt(h)}-e,${Nt(h)}+e,z));
        glass=max(glass,max(ws,rw)); ${s.id==="nord"?"glass=max(glass,mid*step(-.98,z)*step(z,.1));":""}
        ${s.id==="rosso"?"float sl=rw*step(.5,fract(z*11.))*step(ax,.42); glass*=1.-sl; trim=max(trim,sl);":""}
        trim=max(trim,1.-smoothstep(${Nt(s.sill+.045)},${Nt(s.sill+.05)},y));
        ${s.face<2?"{ vec2 q=vec2(z+.72+(y-.55)*.55,y-.55); float o=sbox(q,vec2(.1,.125))*step(v,.4)*(1.-vPart.y); float rimE=sbox(q,vec2(.112,.137))*step(v,.4)*(1.-vPart.y); cut=max(cut,0.); trim=max(trim,rimE); matte=max(matte,o); }":""}
        float hl=0.,LK=0.,LN=3.; vec2 LP=vec2(9.),LB=vec2(.1),LE=vec2(0.); float side=cut;
        ${E}
        ${N||n?"trim=max(trim,cut); cut=0.;":"if(cut>.5&&gl_FrontFacing) discard;"}
        float rl=0.; vec2 tp=vec2(vEye.x*sign(x),vEye.y)/min(-.35,vEye.z)*.03; if(back>.5){ ${y} }
        head=hl; float gap=0.;
        if(v<.42&&vPart.y<.5){ float dz=(y-.5)*.12; gap=max(line(z-${Nt(d-.1)}+dz,.0035),line(z-${Nt(s.pillar>-5?s.pillar-.16:-.58)}-dz,.0035))*step(${Nt(s.sill+.09)},y); gap=max(gap,line(y-${Nt(s.sill+.09)},.003)*step(${Nt(s.pillar>-5?s.pillar-.16:-.58)},z)*step(z,${Nt(d-.1)}));
          vec2 hd=vec2(z-${Nt((s.pillar>-5?s.pillar-.16:-.58)+.17)},y-${Nt(m(-.3)-.13)}); trim=max(trim,box(hd,vec2(.075,.003))); }
        if(v>.44&&z>${Nt(u+.03)}&&vPart.y<.5) gap=max(gap,line(ax-${Nt(_*.62)}-(${Nt(u)}-z)*.12,.0035)*step(z,${Nt(o-.24)}));
        if(v>.5&&vPart.y<.5) gap=max(gap,max(line(z-${Nt(u+.05)}+ax*ax*.3,.0035),line(z-${Nt(l-.05)},.0035)));
        gap=max(gap,line(z-${Nt(o-.24)}+ax*ax*.1,.003)*step(.43,v)*step(vPart.y,.5));
        ${N?"":`gap=max(gap,line(length(vec2(z-${Nt(s.wr+.02)},y-${Nt(m(s.wr)-.02)}))-.06,.003)*step(0.,x)*step(.3,v));`}
        gap*=1.-max(glass,max(trim,hl));
        ${s.id==="nord"?"float st=step(ax,.16)*step(.055,ax)*step(.5,v); diffuseColor.rgb=mix(diffuseColor.rgb,uAccent,st);":""}
        // clear-coated metallic: tiny flakes and a darker edge tone
        float vf=abs(normalize(vEye).y); ${N||n?"":"float fd=1.-smoothstep(1.5,5.,length(vW-cameraPosition)); diffuseColor.rgb*=1.+(hash(floor(vCar.xz*420.)+floor(vCar.y*420.))-.5)*.13*fd;"}
        diffuseColor.rgb*=1.-.9*gap; diffuseColor.rgb*=.4+.6*smoothstep(.12,.62,y);
        // lamp units: dark housing, projector lenses set back behind the cover, thin daylight strip
        float pr=0.,ring=0.,drl=0.; if(hl>.01){ vec2 q=LP+LE*.035; if(LK>.5){ float r=length(q)/LB.x, r0=length(LP)/LB.x; pr=1.-smoothstep(.34,.4,r); ring=smoothstep(.46,.5,r)*(1.-smoothstep(.56,.6,r)); drl=smoothstep(.8,.83,r0)*(1.-smoothstep(.9,.93,r0)); } else { float st=2.*LB.x/LN, cx=(floor(clamp((q.x+LB.x)/st,0.,LN-1.))+.5)*st-LB.x, r=length(vec2(q.x-cx,q.y))/min(LB.y,st*.5); pr=1.-smoothstep(.42,.5,r); ring=smoothstep(.6,.65,r)*(1.-smoothstep(.75,.8,r)); drl=1.-smoothstep(.0045,.007,abs(LP.y-LB.y*.86)); } }
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.019,.021),trim); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.004,.006,.008),glass); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.7),chrome); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03)+ring*.5,hl); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.002,.004),rear); diffuseColor.rgb*=1.-matte*.8;
        glow+=hl*uHead*(vec3(5.,5.6,6.6)*pr*${N?".8":"1.1"}+vec3(2.6,2.9,3.4)*drl)+rl*vec3(1.,.012,.02)*(2.+BRK*8.);
        ${N?"":"if(v<.4&&vPart.y<.5){ float mk=box(vec2(z-"+Nt(s.wf+s.R+.13)+",y-"+Nt(m(s.wf)-.16)+"),vec2(.035,.006)); glow+=mk*vec3(1.6,.45,.02); }"}
      } else if(code<3.){ diffuseColor.rgb=vec3(.016); trim=1.; } else if(code<4.){ diffuseColor.rgb=vec3(.34,.35,.38); chrome=1.; ${s.id==="regent"?"if(z>1.55&&y>.62&&ax>.2) glow+=uHead*vec3(2.6,2.9,3.4);":""} }
      else if(code<5.){ float rr=length(vec2(y,z)); diffuseColor.rgb=vec3(.017); tyre=1.; } else if(code<6.){ diffuseColor.rgb=uAccent; } else if(code<7.){ diffuseColor.rgb=vec3(.003); matte=1.; trim=1.; }
      else if(code<8.){ vec2 q=vec2(x,y)*46.; q.x+=mod(floor(q.y*1.1547),2.)*.5; vec2 c=vec2(fract(q.x)-.5,(fract(q.y*1.1547)-.5)*.866); c=abs(c); if(max(c.x,c.x*.5+c.y*.866)<.36) discard; diffuseColor.rgb=vec3(${s.id==="regent"?".45":".03"}); ${s.id==="regent"?"chrome=1.;":"trim=1.;"} }
      else if(code<9.){ diffuseColor.rgb=vec3(${L}); } else if(code<10.){ diffuseColor.rgb=vec3(${A}); rimm=1.; }
      else if(code<11.){ ${N||n?"":"float fd=1.-smoothstep(1.5,5.,length(vW-cameraPosition)); diffuseColor.rgb*=1.+(hash(floor(vCar.xz*420.)+floor(vCar.y*420.))-.5)*.13*fd;"} diffuseColor.rgb*=.4+.6*smoothstep(.12,.62,y); ${s.id==="rosso"?"if(z<-1.55){ float yy=y-.8+ax*ax*.03, hs=box(vec2(ax-.62,yy),vec2(.27,.012)); rear=hs; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.02,.002,.003),hs); glow+=hs*vec3(1.,.0,.012)*(1.1+BRK*6.); }":""} }
      else if(code<12.){ diffuseColor.rgb=vec3(.004,.006,.008); glass=1.; }
      else if(code<13.){ diffuseColor.rgb=vec3(.13,.002,.004); rear=1.; glow+=vec3(1.,.012,.02)*(1.3+BRK*6.); }
      else if(code<14.){ diffuseColor.rgb=vec3(.3); head=1.; glow+=uHead*vec3(3.6,4.,4.7); }
      else if(code<15.){ diffuseColor.rgb=vec3(.3,.08,.01); glow+=vec3(1.4,.4,.02); }
      ${n?`else { vec3 t=texture2D(uPic,vPic).rgb; diffuseColor.rgb=t; float red=clamp((t.r-max(t.g,t.b)*1.6)*2.2,0.,1.), lum=dot(t,vec3(.3,.6,.1));
        if(code<16.){ ${s.id==="auto"?"trim=.55; if(z>.88){ float hl=1.-smoothstep(.052,.062,length(vec2(ax-.32,y-.69))); head=hl; trim*=1.-hl; glow+=hl*uHead*vec3(3.,2.8,2.3); } if(z<-1.05&&ax>.3&&y>.45&&y<1.){ glow+=red*vec3(1.,.02,.02)*(1.+BRK*5.); }":"trim=.7;"} }
        else if(code<17.){ head=1.; glow+=uHead*vec3(3.,3.4,4.)*smoothstep(.06,.34,lum)*(1.-red); }
        else if(code<18.){ rear=1.; glow+=red*vec3(1.,.02,.02)*(1.1+BRK*6.); }
        else { vec4 pb=z>0.?vec4(${(s.pl?.f||[0,0,1,1]).map(Nt).join(",")}):vec4(${(s.pl?.b||[0,0,1,1]).map(Nt).join(",")}); vec2 pu=(vCar.xy-pb.xy)/max(pb.zw-pb.xy,vec2(.01)); if(z<0.) pu.x=1.-pu.x; float pn=mod(vBrake.y,8.); pu=clamp(pu,.01,.99); diffuseColor.rgb=texture2D(uPlate,vec2((mod(pn,2.)+pu.x)*.5,(floor(pn*.5)+1.-pu.y)*.25)).rgb; glow+=diffuseColor.rgb*.07; trim=1.; } }`:""}
      // road film: dust and dried spray, thick by the sills and wheels, almost none on a freshly washed race car
      float grime=0.; { float who=${n?".65+.5*fract(vBrake.y*.618)":".22"}; float n=vn(vCar*vec3(5.,7.,3.)${n?"+vBrake.y*7.":""})*.6+vn(vCar*vec3(21.,26.,15.))*.4; float dw=min(length(vec2(z-${Nt(s.wf)},y-${Nt(s.R)})),length(vec2(z-${Nt(s.wr)},y-${Nt(s.R)})));
        grime=smoothstep(.88,.25,y+(n-.5)*.5)*.8+smoothstep(${Nt(s.R+.42)},${Nt(s.R+.05)},dw+(n-.5)*.25)*.35+.1*n; grime*=who*(1.-max(head,rear)*.75)*(1.-glass*.7)*(1.-tyre*.5)*(1.-matte); grime=clamp(grime,0.,.8); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.105,.088,.068),grime*.8); }
      // damage: scratches down to the metal, soot in the folds, cracked glass, dead lamps
      if(vPart.z>.02&&tyre<.5&&rimm<.5){ float wr=vPart.z, wn=vn(vCar*vec3(13.,17.,13.)), wm=smoothstep(.2,1.1,wr+(wn-.5)*.35), sc=smoothstep(.7,.76,vn(vec3(vCar.x*4.+vCar.y*9.,vCar.y*150.+vCar.x*13.,vCar.z*4.)))*smoothstep(.05,.3,wr)*smoothstep(.45,.6,vn(vCar*vec3(3.,5.,3.)+4.));
        if(glass>.5){ vec3 g3=vCar*8.; float ck=min(abs(vn(g3)-.5),abs(vn(g3.zxy*1.7+3.)-.5)), cl=(1.-smoothstep(.005,.035,ck))*step(.05,wr); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5,.56,.58),cl*.85); glass*=1.-cl; }
        else { float pa=1.-max(trim,max(chrome,max(head,rear))); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.3,.3,.31),sc*.75*pa); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.027,.025),wm*.5); grime=max(grime,max(wm*.55,sc*.4)); }
        glow*=1.-smoothstep(.2,.3,wr); }
      if(!gl_FrontFacing&&code>9.5&&code<11.5&&vPart.z<.05){ diffuseColor.rgb=vec3(.004); trim=1.; matte=1.; glass=0.; }
      if(!gl_FrontFacing&&code<3.&&vPart.z<.05){ diffuseColor.rgb=vec3(.004); trim=1.; matte=1.; glass=0.; chrome=0.; glow=vec3(0.); } // inside of the shell
      `).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(mix(mix(mix(mix(roughness,.5,trim),.03,max(glass,max(head,rear))),.16,chrome),.88,max(tyre,matte)),.3,rimm); roughnessFactor=mix(roughnessFactor,.82,grime*.9);").replace("#include <metalnessmap_fragment>","float metalnessFactor=mix(mix(mix(metalness,0.,max(max(trim,glass),max(tyre,max(head,rear)))),1.,chrome),.85,rimm)*(1.-grime);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=glow;").replace("#include <clearcoat_normal_fragment_begin>",`#include <clearcoat_normal_fragment_begin>
if(vPart.z>.02&&vPart.x<4.){ vec3 fn=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition))), np=vCar*vec3(7.,9.,7.); fn=normalize(fn+(vec3(vn(np),vn(np.yzx+9.),vn(np.zxy+17.))-.5)*.8); float fk=smoothstep(.02,.4,vPart.z)*.85; { float r1=1.-abs(2.*vn(vCar*vec3(6.,8.,6.)+2.)-1.), r2=1.-abs(2.*vn(vCar*vec3(15.,19.,15.)+5.)-1.), hh=(r1*r1*r1*.05+r2*r2*.013)*smoothstep(.05,.7,vPart.z); vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition), R1=cross(sy,fn), R2=cross(fn,sx); float dt=dot(sx,R1); fn=normalize(abs(dt)*fn-sign(dt)*(dFdx(hh)*R1+dFdy(hh)*R2)); } normal=normalize(mix(normal,fn,fk)); clearcoatNormal=normalize(mix(clearcoatNormal,fn,fk)); }`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.clearcoat*=1.-grime; material.clearcoat*=1.-max(max(trim*.6,max(tyre,matte)),max(chrome,rimm*.6)); if(matte>.5){ material.specularColor*=0.; material.specularF90=0.; }`),e(F,!0)},r.customProgramCacheKey=()=>s.id+n+!!i,r}const qr=2.8,Na=.2;class Ga{constructor(t,e){this.spec=t,this.name=e}spec;name;x=0;y=0;z=0;h=0;vx=0;vz=0;steer=0;yawRate=0;slip=0;nitro=1;boosting=!1;onDeck=!1;roll=0;pitch=0;spin=0;rough=!1;gas=0;braking=!1;airY=0;gx=0;gz=0;grade=0;w=0;daze=0;air=0;vy=0;rollA=0;rollV=0;cr=0;cp=0;crv=0;cpv=0;dmg=0;dents=[];dentNo=0;hits=[];scrape=null;cool=0;coolV=0;mass=1;loose=0;calm=0;human=!1;aim=0;rest=0;prog=0;idx=0;done=0;lane=0;skill=1;stuck=0;get speed(){return Math.hypot(this.vx,this.vz)}get fwd(){return this.vx*Math.sin(this.h)+this.vz*Math.cos(this.h)}settle(){this.w=this.daze=this.air=this.vy=this.rollA=this.rollV=this.cr=this.cp=this.crv=this.cpv=this.loose=this.rest=0,this.hits.length=0,this.scrape=null}mend(){this.dmg=0,this.dents=[],this.dentNo++}tumble(t){this.cool-=t,this.rest-=t,this.h+=this.w*t;const e=this.air>0;if(this.w*=Math.exp(-(e?.3:2+(1-this.daze)*6+this.calm*6)*t),e||(this.daze=Math.max(0,this.daze-t*1.05)),(e||this.vy>0)&&(this.vy-=13*t,this.air+=this.vy*t,this.rollA+=this.rollV*t,this.air<=0)){const n=-this.vy;this.air=0,this.rollV&&this.blow(this.x,this.z,0,0,Math.max(6,n*1.6),5,"roof"),this.rollA=this.rollV=0,this.cpv+=n*.12,this.vy=n>2.4?n*.3:0,this.vy&&(this.air=.001)}this.crv+=(-95*this.cr-8*this.crv)*t,this.cpv+=(-95*this.cp-8*this.cpv)*t,this.cr=pe(this.cr+this.crv*t,-Na,Na),this.cp=pe(this.cp+this.cpv*t,-Na,Na)}blow(t,e,n,i,r,a,o,l=this.calm){const h=Math.sin(this.h),c=Math.cos(this.h),u=t-this.x,f=e-this.z,d=u*c-f*h,p=u*h+f*c,x={x:t,y:this.y+this.air+.5,z:e,nx:n,nz:i,v:r,vt:a,kind:o,lx:d,lz:p};if(r<2.2||this.cool>0&&r<this.coolV*1.35){Math.abs(a)>6&&(this.scrape=x);return}this.cool=.16,this.coolV=r,this.hits.length<4&&this.hits.push(x);const m=n*c-i*h,g=n*h+i*c;o==="lamp"&&(r*=.45),r>4&&(this.daze=Math.max(this.daze,pe((r-7)/17)*(1-l)),this.w*=1-l*.7,this.dent(o==="roof"?{x:.25,y:1.15,z:-.2,r:.95,dx:0,dy:-.13,dz:0}:{x:pe(d,-.95,.95),y:.55,z:pe(p,-this.spec.L/2,this.spec.L/2),r:.6+Math.min(.65,r*.022),dx:m*Math.min(.42,r*.017),dy:-.02,dz:g*Math.min(.42,r*.017)}),this.dmg=Math.min(1,this.dmg+r*.014)),o!=="roof"&&(this.cpv-=g*r*.1,this.crv+=m*r*.11,r>11&&!this.air&&(this.vy=.8+Math.min(3,(r-11)*.13),this.air=.001,r>19+l*14&&Math.abs(m)>.5&&!this.rollV&&this.rest<=0&&(this.rest=12,this.vy=5+Math.min(2.4,(r-17)*.12),this.rollV=(m>0?-1:1)*6.2832*13/(2*this.vy))))}dent(t){const e=this.dents.find(n=>Math.hypot(n.x-t.x,n.y-t.y,n.z-t.z)<.55);if(e){const n=Math.hypot(e.dx,e.dz),i=Math.hypot(t.dx,t.dz),r=Math.min(.46,n+i*.45)/(n||1);e.dx=n?e.dx*r:t.dx,e.dz=n?e.dz*r:t.dz,e.r=Math.min(1.3,Math.max(e.r,t.r))}else this.dents.length<6?this.dents.push(t):this.dents[this.dentNo%6]=t;this.dentNo++}at(t,e){return[this.vx+this.w*e,this.vz-this.w*t]}kick(t,e,n,i){this.vx+=n/this.mass,this.vz+=i/this.mass,this.w=pe(this.w+(n*e-i*t)/(this.mass*qr),-6.5,6.5)}step(t,e,n,i=1){this.tumble(n);const r=this.air>0;r?t={gas:0,brake:0,steer:0,hand:!1,nitro:!1}:this.daze>.02&&(t={...t,gas:t.gas*(1-.7*this.daze),nitro:!1});const a=this.spec,o=Math.sin(this.h),l=Math.cos(this.h);let h=this.vx*o+this.vz*l,c=this.vx*l-this.vz*o;this.rough=!this.onDeck&&!e.onRoad(this.x,this.z),this.gas=t.gas,this.braking=t.brake>.05&&h>1,this.boosting=t.nitro&&this.nitro>.02&&h>5,this.nitro=pe(this.nitro+(this.boosting?-.24:.035+Math.min(.12,Math.abs(this.slip)*.25))*n);const u=a.vmax*i*(this.boosting?1.16:1)*(this.rough?.42:1),f=pe(h/u,0,1.4);t.gas>0?h+=t.gas*a.acc*i*(this.boosting?1.7:1)*Math.max(-.6,(1-f*f*f)*(1-.35*f))*n:h-=Math.sign(h)*Math.min(Math.abs(h),(1.2+Math.abs(h)*.03)*n),h>u&&(h=Qn(h,u,this.rough?1.6:.6,n)),t.brake>0&&(h=h>.6?Math.max(0,h-t.brake*27*n):Math.max(-13,h-t.brake*9*n)),e.ground&&(h+=Math.sin(this.gx)*8*n),t.hand&&(h-=Math.sign(h)*Math.min(Math.abs(h),9*n));const d=Math.abs(h),p=a.grip*(this.rough?.6:1),x=Math.min(d/5.2,23*p/Math.max(d,9))*(t.hand?1.55:1.12)*(r?0:1-.75*this.daze);this.steer=Qn(this.steer,t.steer,t.steer?7:11,n),this.yawRate=Qn(this.yawRate,this.steer*x*Math.sign(h||1),9,n),this.h-=this.yawRate*n;const m=c,g=(t.hand?1.5:this.boosting?4.4:6.2-pe(d/90)*2.2)*p*(r?0:1-.86*this.daze),M=Math.sin(this.h),_=Math.cos(this.h),v=h*o+c*l,w=h*l-c*o;h=v*M+w*_,c=v*_-w*M,c*=Math.exp(-g*n),h=Math.sign(h)*Math.hypot(h,0)+Math.sign(h)*Math.abs(m-c)*0,this.slip=Qn(this.slip,pe(c/9,-1,1),12,n),this.vx=h*M+c*_,this.vz=h*_-c*M;const S=this.x,E=this.z;this.x+=this.vx*n,this.z+=this.vz*n,e.ground||this.deck(S,E),this.collide(e),this.stand(e,n),this.spin+=h/a.R*n,this.roll=Qn(this.roll,pe(this.yawRate*d*.0022,-.07,.07),7,n),this.pitch=Qn(this.pitch,pe((t.brake>0?.03:0)-t.gas*.018,-.03,.03),5,n)}stand(t,e){const n=t.ground;if(!n)return;const i=Math.sin(this.h),r=Math.cos(this.h),a=this.x,o=this.z,l=n(a+i*1.4,o+r*1.4),h=n(a-i*1.4,o-r*1.4),c=n(a+r*.9,o-i*.9),u=n(a-r*.9,o+i*.9);this.y=(l+h+c+u)/4,this.gx=Qn(this.gx,-Math.atan((l-h)/2.8),14,e),this.gz=Qn(this.gz,Math.atan((c-u)/1.8),14,e),this.grade=Math.tan(-this.gx)}deck(t,e){const n=this.x>Ke.x0&&this.x<Ke.x1,i=this.z>Ke.z0&&this.z<Ke.z1,r=Mi(this.x),a=t>Ke.x0&&t<Ke.x1,o=e>Ke.z0&&e<Ke.z1;if(n&&i&&(!a||r<.25&&!this.onDeck)&&(this.onDeck=!0),this.onDeck)if(!n)this.onDeck=!1;else{const l=Ke.z0+1.3,h=Ke.z1-1.3;if(this.z<l||this.z>h)if(r<.12)this.onDeck=i;else{const c=this.z<l?1:-1;this.z=pe(this.z,l,h),this.solid(0,-c*.98,0,c,0,"wall")}}else if(n&&i&&r<4.8){this.z=Math.abs(e-Ke.z0)<Math.abs(e-Ke.z1)?Ke.z0-.1:Ke.z1+.1,o&&(this.x=t);{const l=Math.sign(this.z-(Ke.z0+Ke.z1)/2);this.solid(0,-l*.98,0,l,0,"wall")}}this.y=Qn(this.y,this.onDeck?r:0,40,1/60)}collide(t){if(!this.onDeck)for(const e of[1.35,-1.35]){const n=Math.sin(this.h)*e,i=Math.cos(this.h)*e;let r=this.x+n,a=this.z+i;const o=.98,l=new Set;for(const[h,c]of[[-o,-o],[o,-o],[-o,o],[o,o]]){const u=t.key(r+h,a+c);if(l.has(u))continue;l.add(u);const f=t.walls.get(u);if(f)for(let p=0;p<f.length;p+=4){const x=f[p+2]-f[p],m=f[p+3]-f[p+1],g=pe(((r-f[p])*x+(a-f[p+1])*m)/(x*x+m*m||1)),M=r-f[p]-x*g,_=a-f[p+1]-m*g,v=Math.hypot(M,_);v<o&&v>1e-4&&(this.solid(n-M/v*o,i-_/v*o,M/v,_/v,o-v,"wall"),r=this.x+n,a=this.z+i)}const d=t.posts.get(u);if(d)for(let p=0;p<d.length;p+=4){const x=r-d[p],m=a-d[p+1],g=Math.hypot(x,m),M=o*.85+d[p+2];if(g<M&&g>1e-4){const _=x/g,v=m/g,[w,S]=this.at(n-_*o,i-v*o),E=-(w*_+S*v);d[p+3]>=0&&E>6.5?(t.knock(d,p,-_,-v,E),this.kick(n-_*o,i-v*o,_*E*.17*this.mass,v*E*.17*this.mass),this.blow(d[p],d[p+1],_,v,E,0,"lamp")):(this.solid(n-_*o,i-v*o,_,v,M-g,"post"),r=this.x+n,a=this.z+i)}}}}}solid(t,e,n,i,r,a){this.x+=n*r,this.z+=i*r;const[o,l]=this.at(t,e),h=o*n+l*i;if(h>=0)return;const c=h<-2?.3-pe(-h/45)*.2:0,u=n*e-i*t,f=-(1+c)*h/(1+u*u/qr),d=-i,p=n,x=o*d+l*p,m=d*e-p*t,g=pe(-x/(1+m*m/qr),-.22*f,.22*f);this.kick(t,e,(n*f+d*g)*this.mass,(i*f+p*g)*this.mass),this.blow(this.x+t,this.z+e,n,i,-h,x,a)}coast(t,e){this.tumble(e);const n=Math.sin(this.h),i=Math.cos(this.h);let r=this.vx*n+this.vz*i,a=this.vx*i-this.vz*n;this.air||(r-=Math.sign(r)*Math.min(Math.abs(r),5*e),a*=Math.exp(-(1+2.6*(1-this.daze))*e),a-=Math.sign(a)*Math.min(Math.abs(a),3*e)),this.vx=r*n+a*i,this.vz=r*i-a*n,this.x+=this.vx*e,this.z+=this.vz*e,this.spin+=r/this.spec.R*e,this.braking=!0,this.collide(t),this.stand(t,e)}}function Kl(s,t){if(Math.abs(s.y+s.air-t.y-t.air)>1.3)return 0;{const n=s.x-t.x,i=s.z-t.z;if(n*n+i*i>30)return 0}let e=0;for(const n of[1.25,-1.25])for(const i of[1.25,-1.25]){const r=Math.sin(s.h)*n,a=Math.cos(s.h)*n,o=Math.sin(t.h)*i,l=Math.cos(t.h)*i,h=s.x+r-t.x-o,c=s.z+a-t.z-l,u=Math.hypot(h,c);if(u>=1.95||u<.001)continue;const f=h/u,d=c/u,p=1.95-u,x=s.mass*(t.calm&&s.mass<1?.5:1),m=t.mass*(s.calm&&t.mass<1?.5:1),g=m/(x+m);s.x+=f*p*g,s.z+=d*p*g,t.x-=f*p*(1-g),t.z-=d*p*(1-g);const M=r-f*.97,_=a-d*.97,v=o+f*.97,w=l+d*.97,[S,E]=s.at(M,_),[y,A]=t.at(v,w),L=S-y,N=E-A,F=L*f+N*d;if(F>=0)continue;const H=(Ft,Gt)=>{const $t=Ft*_-Gt*M,mt=Ft*w-Gt*v;return(1+$t*$t/qr)/x+(1+mt*mt/qr)/m},W=-(F<-2?1.2:1)*F/H(f,d),k=-d,Y=f,O=L*k+N*Y,K=pe(-O/H(k,Y),-.3*W,.3*W),et=f*W+k*K,lt=d*W+Y*K;s.kick(M,_,et,lt),t.kick(v,w,-et,-lt);const gt=s.x+M,Et=s.z+_;s.blow(gt,Et,f,d,W/s.mass*1.25,O,"car",t.human?0:s.calm),t.blow(gt,Et,-f,-d,W/t.mass*1.25,-O,"car",s.human?0:t.calm),e=Math.max(e,-F)}return e}class Oh{n;half=4.2;P;S;V;len;constructor(t,e,n=19,i=17){let r=t.length/2,a=0,o=1e9;for(let l=0;l<r;l++){const h=Math.hypot(t[l*2]/10-e[0],t[l*2+1]/10-e[1]);h<o&&(o=h,a=l)}this.n=r,this.P=new Float32Array(r*2);for(let l=0;l<r;l++)this.P[l*2]=t[(l+a)%r*2]/10,this.P[l*2+1]=t[(l+a)%r*2+1]/10;this.S=new Float32Array(r+1);for(let l=0;l<r;l++){const[h,c]=[this.at(l),this.at(l+1)];this.S[l+1]=this.S[l]+Math.hypot(h[0]-c[0],h[1]-c[1])}this.len=this.S[r],this.V=new Float32Array(r);for(let l=0;l<r;l++){const h=Math.abs(Ki(this.dir(l+2),this.dir(l-2)))/24;this.V[l]=Math.min(105,Math.sqrt(n/Math.max(h,.0012)))}for(let l=0;l<2;l++)for(let h=r-1;h>=0;h--){const c=(h+1)%r;this.V[h]=Math.min(this.V[h],Math.sqrt(this.V[c]**2+2*i*(this.S[h+1]-this.S[h])))}}at(t){return t=(t%this.n+this.n)%this.n,[this.P[t*2],this.P[t*2+1]]}dir(t){const e=this.at(t),n=this.at(t+1);return Math.atan2(n[0]-e[0],n[1]-e[1])}track(t){let e=t.idx,n=1e9;for(let h=-6;h<14;h++){const[c,u]=this.at(t.idx+h),f=(c-t.x)**2+(u-t.z)**2;f<n&&(n=f,e=t.idx+h)}n<3600&&(t.idx=e);const i=Math.floor(t.idx/this.n),r=(t.idx%this.n+this.n)%this.n,a=this.dir(r),[o,l]=this.at(r);return t.prog=i*this.len+this.S[r]+(t.x-o)*Math.sin(a)+(t.z-l)*Math.cos(a),Math.sqrt(n)}}function Bh(s,t,e,n,i){const r=s.speed,a=2+Math.round(pe(r*.42,6,34)/6),[o,l]=t.at(s.idx+a),h=t.dir(s.idx+a);let c=s.lane;const u=Math.sin(s.h),f=Math.cos(s.h);let d=999,p=1e9;for(const E of e){if(E===s||Math.abs(E.y-s.y)>2)continue;const y=E.x-s.x,A=E.z-s.z,L=y*u+A*f,N=y*f-A*u,F=E.vx*u+E.vz*f,H=r-F;if(L<1||L>110||L>7+H*2.5||Math.abs(N)>2.7+L*.05||L>p)continue;p=L;const W=s.idx+Math.round(L/6),[k,Y]=t.at(W),O=t.dir(W),K=(E.x-k)*Math.cos(O)-(E.z-Y)*Math.sin(O),et=K-2.9,lt=K+2.9,gt=t.half*.92,Et=et>-gt,Ft=lt<gt,Gt=N>0;c=Et&&(Gt||!Ft)?et:Ft?lt:s.lane,(!Et&&!Ft||L<6+H*.7&&Math.abs(N)<2.1)&&(d=Math.max(3,F+Math.max(0,L-7)*.6))}s.aim+=(pe(c,-t.half*.92,t.half*.92)-s.aim)*.022,c=s.aim;const x=o+Math.cos(h)*c,m=l-Math.sin(h)*c,g=Ki(Math.atan2(x-s.x,m-s.z),s.h);let M=-g*2.6+s.w*.5;if(t.half<4){const E=Ki(t.dir(s.idx+4),t.dir(s.idx))/24,y=Math.hypot(x-s.x,m-s.z);M=-(g-E*y/2)*2.6-E*r/Math.max(.05,Math.min(r/5.2,23*s.spec.grip/Math.max(r,9))*1.12)}const _=s.prog-n.prog,v=pe(1-_/900,.84,1.1),w=((s.idx+1+Math.round(r*.02))%t.n+t.n)%t.n,S=Math.min(t.V[w]*(.9+s.skill*.1),s.spec.vmax,Math.abs(g)>.45||s.daze>.3?Math.max(13,r*.8):999,d)*v;return{gas:r<S?1:0,brake:r>S+2?pe((r-S)/8):0,steer:pe(M,-1,1),hand:!1,nitro:s.nitro>.6&&t.V[w]>80&&Math.sin(i*.4+s.lane*5)>.2}}class Ox{constructor(t,e,n){this.w=t,t.map.roads.forEach((a,o)=>{if(a[0]>5)return;const l=a[5][0],h=a[5][a[5].length-1],c=(u,f)=>{this.ends.has(u)||this.ends.set(u,[]),this.ends.get(u).push([o,f])};if(c(l,1),a[4]||c(h,-1),a[0]<5)for(let u=0;u<a[5].length-1;u++)this.segs.push([o,u])});const r=[0,1,2,0,1,3,0,2];for(let a=0;a<n;a++){const o=r[a%r.length],l=new Ga(e[o],"");l.road=-1,l.kind=o,l.seg=0,l.dirn=1,l.t=0,l.v=o===3?8:9+a%5*1.6,l.lane=a%2,l.y=-50,l.mass=e[o].id==="auto"?.35:e[o].id==="suv"?.95:.7,this.cars.push(l)}}w;cars=[];ends=new Map;segs=[];node(t){const e=this.w.map.nodes;return[e[t*2]/10,e[t*2+1]/10]}step(t,e){let n=3;for(const i of this.cars){if(i.road<0||Math.hypot(i.x-t.x,i.z-t.z)>430){n-- >0&&this.place(i,t);continue}const r=this.w.map.roads[i.road],a=r[5];if(i.hits.length&&i.loose<=0&&(i.loose=1.4),i.loose>0){const _=Math.max(1,Math.ceil(e*90));i.onDeck=!!r[3];for(let v=0;v<_;v++)i.coast(this.w,e/_);if(this.w.ground||(i.y=r[3]?Mi(i.x):0),r[3]&&(i.z=pe(i.z,Ke.z0+1.3,Ke.z1-1.3)),i.speed>1.5)for(const v of this.cars)v!==i&&v.road>=0&&Kl(i,v);if(i.speed<1&&!i.air)if(i.dmg<.14)i.loose-=e;else{const v=i.x-t.x,w=i.z-t.z,S=Math.hypot(v,w);(S>260||S>45&&v*Math.sin(t.h)+w*Math.cos(t.h)<0)&&(i.road=-1)}if(i.loose<=0&&i.road>=0){const v=this.node(a[i.seg]),w=this.node(a[i.seg+i.dirn]),S=Math.hypot(w[0]-v[0],w[1]-v[1])||1;i.loose=0,i.t=pe(((i.x-v[0])*(w[0]-v[0])+(i.z-v[1])*(w[1]-v[1]))/S,0,S)}continue}const o=this.node(a[i.seg]),l=this.node(a[i.seg+i.dirn]),h=Math.hypot(l[0]-o[0],l[1]-o[1])||1,c=(l[0]-o[0])/h,u=(l[1]-o[1])/h;let f=i.v*(r[0]<2?1.5:1);for(const _ of[t,...this.cars]){if(_===i)continue;const v=_.x-i.x,w=_.z-i.z,S=v*c+w*u;S>0&&S<15&&Math.abs(v*u-w*c)<1.9&&Math.abs(_.y-i.y)<2&&(f=Math.min(f,Math.max(0,(S-6)*1.6)))}const d=Qn(i.speed,f,2,e);i.t+=d*e;const p=r[4]?(i.lane?.5:-.5)*Math.min(3.6,r[2]/10-3):r[2]/40,x=o[0]+c*i.t+u*p,m=o[1]+u*i.t-c*p,g=Qn(i.x,x,5,e),M=Qn(i.z,m,5,e);if(i.h+=Ki(Math.atan2(c,u),i.h)*(1-Math.exp(-6*e)),i.x=g,i.z=M,i.vx=c*d,i.vz=u*d,i.y=r[3]?Mi(i.x):0,i.stand(this.w,e),i.braking=f<d-1,i.spin+=d/i.spec.R*e,i.t>=h&&(i.t-=h,i.seg+=i.dirn,i.dirn>0?i.seg>=a.length-1:i.seg<=0)){const v=a[i.dirn>0?a.length-1:0],w=(this.ends.get(v)||[]).filter(([y])=>y!==i.road);if(!w.length){i.road=-1;continue}const[S,E]=w[Math.floor(Math.random()*w.length)];i.road=S,i.dirn=E,i.seg=E>0?0:this.w.map.roads[S][5].length-1}}}place(t,e){for(let n=0;n<40;n++){const[i,r]=this.segs[Math.floor(Math.random()*this.segs.length)],a=this.w.map.roads[i],o=this.node(a[5][r]),l=Math.hypot(o[0]-e.x,o[1]-e.z);if(l<190||l>400)continue;const h=this.node(a[5][r+1]);if((o[0]-e.x)*Math.sin(e.h)+(o[1]-e.z)*Math.cos(e.h)<0&&n<30||this.cars.some(d=>d!==t&&Math.hypot(d.x-o[0],d.z-o[1])<14))continue;t.road=i,t.seg=r,t.dirn=1,t.t=0;const u=Math.hypot(h[0]-o[0],h[1]-o[1])||1,f=a[4]?(t.lane?.5:-.5)*Math.min(3.6,a[2]/10-3):a[2]/40;t.x=o[0]+(h[1]-o[1])/u*f,t.z=o[1]-(h[0]-o[0])/u*f,t.h=Math.atan2(h[0]-o[0],h[1]-o[1]),t.vx=Math.sin(t.h)*t.v,t.vz=Math.cos(t.h)*t.v,t.settle(),t.mend(),t.stuck=0,t.y=a[3]?Mi(t.x):0,t.stand(this.w,9);return}}}const Wa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class yr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Bx=new _r(-1,1,1,-1,0,1);class kx extends Ce{constructor(){super(),this.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new se([0,2,0,0,2,0],2))}}const Vx=new kx;class eo{constructor(t){this._mesh=new he(Vx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Bx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class nf extends yr{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ve?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=to.clone(t.uniforms),this.material=new Ve({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new eo(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class kh extends yr{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class Hx extends yr{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Gx{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Lt);this._width=n.width,this._height=n.height,e=new bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ln}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new nf(Wa),this.copyPass.material.blending=Li,this.timer=new T0}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}kh!==void 0&&(a instanceof kh?n=!0:a instanceof Hx&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Lt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Wx extends yr{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Xt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}const qx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Xt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class xr extends yr{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Lt(t.x,t.y):new Lt(256,256),this.clearColor=new Xt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new bn(r,a,{type:Ln}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const u=new bn(r,a,{type:Ln});u.texture.name="UnrealBloomPass.h"+c,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new bn(r,a,{type:Ln});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=qx;this.highPassUniforms=to.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ve({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Lt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=to.clone(Wa.uniforms),this.blendMaterial=new Ve({uniforms:this.copyUniforms,vertexShader:Wa.vertexShader,fragmentShader:Wa.fragmentShader,premultipliedAlpha:!0,blending:Ji,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Xt,this._oldClearAlpha=1,this._basic=new Qe,this._fsQuad=new eo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Lt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=xr.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=xr.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[],n=t/3;for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(n*n))/n);return new Ve({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Lt(.5,.5)},direction:{value:new Lt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Ve({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}xr.BlurDirectionX=new Lt(1,0);xr.BlurDirectionY=new Lt(0,1);class Jl{constructor(t,e){this.n=t,this.smoke=e;const n=new Ve({uniforms:{uC:{value:new B(.32,.31,.33)}},transparent:!0,depthWrite:!1,blending:e?Is:Ji,vertexShader:`attribute float aLife; varying vec2 vU; varying float vL; void main(){ vU=position.xy*2.; vL=aLife; vec3 c=instanceMatrix[3].xyz, v=instanceMatrix[2].xyz; float s=instanceMatrix[0].x; vec4 mv=viewMatrix*vec4(c,1.); ${e?"mv.xy+=position.xy*s;":"vec3 vv=(viewMatrix*vec4(v,0.)).xyz; vec2 dir=normalize(vv.xy+1e-4); mv.xy+=dir*position.y*(.05+length(vv.xy)*.045)+vec2(-dir.y,dir.x)*position.x*.035;"} gl_Position=aLife<=0.?vec4(2.,2.,2.,1.):projectionMatrix*mv; }`,fragmentShader:e?"varying vec2 vU; varying float vL; uniform vec3 uC; void main(){ float r=length(vU); gl_FragColor=vec4(uC,smoothstep(1.,0.,r)*vL*.3); }":"varying vec2 vU; varying float vL; void main(){ gl_FragColor=vec4(mix(vec3(3.,.7,.1),vec3(7.,5.,2.6),vL)*smoothstep(1.,.2,length(vU)),1.); }"});this.mesh=new cn(new on(1,1),n,t),this.a=new bi(new Float32Array(t),1),this.mesh.geometry.setAttribute("aLife",this.a),this.mesh.frustumCulled=!1,this.d=new Float32Array(t*9),this.mesh.renderOrder=5}n;smoke;mesh;floor=.02;d;next=0;live=0;m=new ge;a;emit(t,e,n,i,r,a,o,l=1){const h=this.next*9;this.d.set([t,e,n,i,r,a,o,o,l],h),this.next=(this.next+1)%this.n}step(t){this.live=0;for(let e=0;e<this.n;e++){const n=e*9,i=this.d;if(i[n+6]<=0){this.a.array[e]=0;continue}this.live++,i[n+6]-=t,i[n+4]+=(this.smoke?.6:-14)*t;const r=this.smoke?Math.exp(-2*t):1;i[n+3]*=r,i[n+5]*=r,i[n]+=i[n+3]*t,i[n+1]+=i[n+4]*t,i[n+2]+=i[n+5]*t,!this.smoke&&i[n+1]<this.floor&&(i[n+1]=this.floor,i[n+4]*=-.4);const a=Math.max(0,i[n+6]/i[n+7]),o=this.smoke?i[n+8]*(1+(1-a)*2.6):1;this.m.set(o,0,i[n+3],i[n],0,o,i[n+4],i[n+1],0,0,i[n+5],i[n+2],0,0,0,1),this.mesh.setMatrixAt(e,this.m),this.a.array[e]=a}this.mesh.instanceMatrix.needsUpdate=!0,this.a.needsUpdate=!0}}class Xx{constructor(t,e){this.n=t;const n=new Un(1,1,1,2,1,2),i=n.attributes.position;for(let a=0;a<i.count;a++)i.setY(a,i.getY(a)+(Math.abs(i.getX(a))<.1?.9:0)-(Math.abs(i.getZ(a))<.1?.5:0));n.computeVertexNormals();const r=new en({roughness:.42,metalness:.35});r.onBeforeCompile=a=>e(a),this.mesh=new cn(n,r,t),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.d=new Float32Array(t*14),this.q=Array.from({length:t},()=>new hi),this.m.makeScale(0,0,0);for(let a=0;a<t;a++)this.mesh.setMatrixAt(a,this.m),this.mesh.setColorAt(a,this.c)}n;mesh;live=0;next=0;d;q;m=new ge;p=new B;s=new B;r=new hi;c=new Xt;throw(t,e,n,i,r,a,o,l,h,c,u,f=9){const d=this.next,p=d*14,x=()=>Math.random()-.5;this.next=(d+1)%this.n,this.d.set([t,e,n,i,r,a,o,l,h,f,x()*22,x()*14,x()*22,u],p),this.q[d].set(x(),x(),x(),x()).normalize(),this.mesh.setColorAt(d,this.c.setHex(c)),this.mesh.instanceColor.needsUpdate=!0}step(t,e){this.live=0;const n=this.d;for(let i=0;i<this.n;i++){const r=i*14;if(n[r+9]<=0)continue;this.live++,n[r+9]-=t;const a=n[r+7]/2+.012;e&&(n[r+13]=e(n[r],n[r+2])),n[r+4]-=13*t;for(let d=0;d<3;d++)n[r+d]+=n[r+3+d]*t;const o=n[r+13]+a;if(n[r+1]<=o){n[r+1]=o;const d=n[r+4];n[r+4]=d<-1.2?-d*.36:0;const p=Math.exp(-(n[r+4]?4:3.2)*t*(d<-1.2?12:1));n[r+3]*=p,n[r+5]*=p;for(let x=10;x<13;x++)n[r+x]*=n[r+4]?.7:Math.exp(-9*t);n[r+4]||(this.r.set(0,this.q[i].y,0,this.q[i].w||.001).normalize(),this.q[i].slerp(this.r,1-Math.exp(-10*t)))}const l=n[r+10],h=n[r+11],c=n[r+12],u=Math.hypot(l,h,c);u>.05&&this.q[i].premultiply(this.r.setFromAxisAngle(this.p.set(l/u,h/u,c/u),u*t));const f=Math.min(1,Math.max(0,n[r+9])*1.5);this.mesh.setMatrixAt(i,this.m.compose(this.p.set(n[r],n[r+1],n[r+2]),this.q[i],this.s.set(n[r+6]*f,n[r+7]*f,n[r+8]*f)))}this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.visible=this.live>0}clear(){for(let t=0;t<this.n;t++)this.d[t*14+9]>0&&(this.d[t*14+9]=1e-4)}}class $x{constructor(t=900){this.n=t;const e=new Ce;this.p=new Be(new Float32Array(t*12),3),this.c=new Be(new Float32Array(t*4),1),e.setAttribute("position",this.p),e.setAttribute("aA",this.c);const n=[];for(let i=0;i<t;i++)n.push(i*4,i*4+1,i*4+2,i*4+1,i*4+3,i*4+2);e.setIndex(n),this.mesh=new he(e,new Ve({transparent:!0,depthWrite:!1,side:ke,vertexShader:"attribute float aA; varying float vA; void main(){ vA=aA; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:"varying float vA; void main(){ gl_FragColor=vec4(0.,0.,0.,vA*.6); }"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-4}n;mesh;p;c;i=0;last=new Map;add(t,e,n,i,r,a){const o=this.last.get(t);if(a<.15){o&&this.last.delete(t);return}const l=.13,h=Math.cos(r)*l,c=-Math.sin(r)*l,u=[e-h,n+.04,i-c,e+h,n+.04,i+c,e,i];if(!o){this.last.set(t,u);return}Math.hypot(o[6]-e,o[7]-i)<.5||(this.p.array.set([...o.slice(0,6),...u.slice(0,6)],this.i*12),this.c.array.set([a,a,a,a],this.i*4),this.i=(this.i+1)%this.n,this.p.needsUpdate=this.c.needsUpdate=!0,this.last.set(t,u))}}class Yx{rt=new bn(2,2,{type:Ln,generateMipmaps:!1});cam=new jn;every=1;n=0;size(t,e,n){this.rt.setSize(Math.max(2,Math.round(t*n)),Math.max(2,Math.round(e*n)))}render(t,e,n,i,r,a=!1){const o=this.cam,l=n.getWorldDirection(new B),h=n.getWorldPosition(new B),c=new B(0,1,0).applyQuaternion(n.quaternion);if(o.position.set(h.x,-h.y,h.z),o.up.set(c.x,-c.y,c.z),o.lookAt(h.x+l.x,-(h.y+l.y),h.z+l.z),o.projectionMatrix.copy(n.projectionMatrix),o.projectionMatrixInverse.copy(n.projectionMatrixInverse),o.updateMatrixWorld(),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(o.projectionMatrix).multiply(o.matrixWorldInverse),this.n++%this.every)return;if(a){const f=new us(new B(0,1,0),.02).applyMatrix4(o.matrixWorldInverse),d=o.projectionMatrix.elements,p=new je(f.normal.x,f.normal.y,f.normal.z,f.constant),x=new je((Math.sign(p.x)+d[8])/d[0],(Math.sign(p.y)+d[9])/d[5],-1,(1+d[10])/d[14]);p.multiplyScalar(2/p.dot(x)),d[2]=p.x,d[6]=p.y,d[10]=p.z+1,d[14]=p.w}const u=i.map(f=>f.visible);i.forEach(f=>f.visible=!1),t.setRenderTarget(this.rt),t.clear(),t.render(e,o),t.setRenderTarget(null),i.forEach((f,d)=>f.visible=u[d])}}const Zx={uniforms:{tDiffuse:{value:null},uSpeed:{value:0},uTime:{value:0},uGrade:{value:1},uDay:{value:0},uAspect:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 vUv; uniform sampler2D tDiffuse; uniform float uSpeed,uTime,uGrade,uAspect,uDay;
  vec3 aces(vec3 x){ const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777), b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=a*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081); return clamp(b*x,0.,1.); }
  void main(){ vec2 c=vUv-vec2(.5,.46); float r=length(c*vec2(uAspect,1.)*.8), b=uSpeed*smoothstep(.22,1.,r); vec3 col=vec3(0.); float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2))+uTime)*43758.5);
    if(b>.002){ for(int i=0;i<8;i++){ float k=(float(i)+n)/8.; vec2 u=vUv-c*k*b*.09; float ca=.0022*b*k; col+=vec3(texture2D(tDiffuse,u+c*ca).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u-c*ca).b); } col/=8.; } else col=texture2D(tDiffuse,vUv).rgb;
    col=aces(max(col,0.)*mix(1.75,1.3,uDay)); float l=dot(col,vec3(.2126,.7152,.0722)); vec3 g=col; g=mix(g*mix(vec3(.86,1.,1.16),vec3(.96,1.,1.06),uDay),g*mix(vec3(1.09,1.,.9),vec3(1.035,1.,.96),uDay),smoothstep(.12,.62,l)); g=mix(vec3(dot(g,vec3(.2126,.7152,.0722))),g,1.16); g=mix(g,g*g*(3.-2.*g),mix(.32,.2,uDay)); g+=vec3(.0,.006,.016)*(1.-l)*(1.-uDay); col=mix(col,g,uGrade); col*=1.-mix(.42,.16,uDay)*smoothstep(.35,1.15,r)*uGrade; col=max(col,0.);
    col=mix(col*12.92,1.055*pow(col,vec3(1./2.4))-.055,step(.0031308,col)); col+=(n-.5)*.018; gl_FragColor=vec4(col,1.); }`};class Kx extends yr{rt=new bn(2,2,{type:Ln,depthBuffer:!1});on={value:1};a;b;ua;ub;constructor(t,e){super();const n="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }";this.ua={...t.u,tDepth:{value:null},uInv:{value:e.projectionMatrixInverse},uWorld:{value:e.matrixWorld}},this.ub={tColor:{value:null},tFog:{value:this.rt.texture},tDepth:{value:null},uLow:{value:new Lt},uFogOn:this.on},this.a=new eo(new Ve({uniforms:this.ua,vertexShader:n,fragmentShader:t.march,depthTest:!1,depthWrite:!1})),this.b=new eo(new Ve({uniforms:this.ub,vertexShader:n,fragmentShader:t.join,depthTest:!1,depthWrite:!1}))}get materials(){return[this.a.material,this.b.material]}setSize(t,e){const n=Math.max(2,Math.round(t*.36)),i=Math.max(2,Math.round(e*.36));this.rt.setSize(n,i),this.ub.uLow.value.set(1/n,1/i)}render(t,e,n){this.ua.tDepth.value=this.ub.tDepth.value=n.depthTexture,this.ub.tColor.value=n.texture,this.on.value&&(t.setRenderTarget(this.rt),this.a.render(t)),t.setRenderTarget(this.renderToScreen?null:e),this.b.render(t)}}class Jx{fog=null;comp;bloom;grade;constructor(t,e,n,i){const r=t.getDrawingBufferSize(new Lt);this.comp=new Gx(t,new bn(r.x,r.y,{type:Ln,samples:2,...i?{depthTexture:new Fs(r.x,r.y,ci)}:{}})),this.comp.addPass(new Wx(e,n)),i&&this.comp.addPass(this.fog=new Kx(i,n)),this.bloom=new xr(new Lt(r.x/2,r.y/2),.42,.62,1),this.comp.addPass(this.bloom),this.grade=new nf(Zx),this.grade.renderToScreen=!0,this.comp.addPass(this.grade)}prime(t,e){const n=this.bloom,i=new on(2,2),r=a=>{const o=new Zi;a.forEach(l=>o.add(new he(i,l))),t.compile(o,e)};t.setRenderTarget(this.comp.renderTarget1),r([n.materialHighPassFilter,...n.separableBlurMaterials,n.compositeMaterial,n.blendMaterial,...this.fog?.materials??[]]),t.setRenderTarget(null),r([this.grade.material])}async warm(t,e,n){t.setRenderTarget(this.comp.renderTarget1);const i=t.compileAsync(e,n);t.setRenderTarget(null),await Promise.race([i,new Promise(r=>setTimeout(r,3e4))])}setTime(t){this.grade.uniforms.uDay.value=1-t,this.bloom.strength=.16+t*.26,this.bloom.threshold=1.7-t*.75}setDay(t){this.grade.uniforms.uDay.value=t?1:0,this.bloom.strength=t?.14:.42,this.bloom.threshold=t?1.5:1}size(t,e,n){this.comp.setPixelRatio(n),this.comp.setSize(t,e),this.bloom.setSize(t*n/2,e*n/2),this.grade.uniforms.uAspect.value=t/e}}class Qx{c=null;out;mus;e=null;sq;wind;windF;noise;beat=0;at=0;lastHit=0;muted=!1;music=!0;song=!1;rpm=.2;gear=1;start(){if(this.c){this.c.resume();return}const t=this.c=new AudioContext,e=(u,f)=>{const d=t.createGain();return d.gain.setValueAtTime(u,0),d.gain.value=u,d.connect(f),d},n=t.createDynamicsCompressor();n.connect(t.destination),this.out=e(this.level(),n),this.mus=e(this.music&&!this.song?.3:0,this.out),this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate);const i=this.noise.getChannelData(0);for(let u=0;u<i.length;u++)i[u]=Math.random()*2-1;const r=t.createBiquadFilter();r.type="lowpass",r.Q.value=1.4;const a=t.createWaveShaper(),o=new Float32Array(257);for(let u=0;u<257;u++)o[u]=Math.tanh((u/128-1)*2.6);a.curve=o;const l=e(0,this.out);r.connect(a),a.connect(l);const h=[1,.5,1.503,2.01].map((u,f)=>{const d=t.createOscillator();return d.type=f===1?"square":"sawtooth",d.connect(e([.5,.34,.2,.13][f],r)),d.start(),d});this.e={o:h,lp:r,g:l};const c=(u,f,d)=>{const p=t.createBufferSource(),x=t.createBiquadFilter();p.buffer=this.noise,p.loop=!0,x.type=u,x.frequency.value=f,x.Q.value=d;const m=e(0,this.out);return p.connect(x),x.connect(m),p.start(),[m,x]};[this.sq]=c("bandpass",1500,4),[this.wind,this.windF]=c("lowpass",500,.4),this.at=t.currentTime+.1}level(){return this.muted?0:this.song?.4:.7}set(t,e){this[t]=e,this.apply()}radio(t){this.song=t,this.apply()}apply(){this.c&&(this.out.gain.setTargetAtTime(this.level(),this.c.currentTime,.03),this.mus.gain.setTargetAtTime(this.music&&!this.song?.3:0,this.c.currentTime,.05))}frame(t,e,n,i,r,a){const o=this.c,l=this.e;if(!o||!l)return;const h=o.currentTime,c=pe(t/e),u=[0,.13,.27,.42,.59,.78,1.3];let f=1;for(;f<6&&c>u[f];)f++;this.gear=f;const d=pe((c-u[f-1])/(u[f]-u[f-1]));this.rpm+=((f===1?.18+d*.82:.5+d*.5)*(.86+n*.14)-this.rpm)*.18;const p=38+this.rpm*150;[1,.5,1.503,2.01].forEach((x,m)=>l.o[m].frequency.setTargetAtTime(p*x,h,.02)),l.lp.frequency.setTargetAtTime(260+this.rpm*1500*(.45+n*.55)+(r?900:0),h,.04),l.g.gain.setTargetAtTime(a?.05+n*.07+(r?.03:0):0,h,.06),this.sq.gain.setTargetAtTime(a?pe(Math.abs(i)*1.6-.35,0,.6)*.3*pe(t/12):0,h,.05),this.wind.gain.setTargetAtTime(a?c*c*.22+(r?.16:0):0,h,.1),this.windF.frequency.setTargetAtTime(300+c*900+(r?1400:0),h,.1),this.seq(o)}seq(t){const e=.14423076923076922;for(this.at<t.currentTime-.5&&(this.at=t.currentTime+.05);this.at<t.currentTime+.18;){const n=this.beat++,i=n%16,r=Math.floor(n/16),a=this.at,o=[40,40,41,38][Math.floor(r/2)%4],l=c=>440*2**((c-69)/12);([0,6,10].includes(i)||r%4===3&&i===14)&&this.kick(a),i===8&&this.hiss(a,.16,.5,1800),(i%2===0||r%2&&i>12)&&this.hiss(a,.03,.13,8e3),[0,3,6,10,13].includes(i)&&this.note(l(o-12),a,.24,"triangle",.55,700);const h=[0,1,4,5,7,8,10,12];r%8>1&&(n*5+r*3)%8<3&&this.note(l(o+24+h[(n*n+r*5)%8]),a,.13,"sawtooth",.1,2600),i===0&&[0,7,12,13].forEach(c=>this.note(l(o+12+c),a,e*15,"sawtooth",.035,900)),this.at+=e}}note(t,e,n,i,r,a){const o=this.c,l=o.createOscillator(),h=o.createGain(),c=o.createBiquadFilter();l.type=i,l.frequency.value=t,c.type="lowpass",c.frequency.setValueAtTime(a,e),c.frequency.exponentialRampToValueAtTime(a*.4,e+n),h.gain.setValueAtTime(0,0),h.gain.setValueAtTime(0,e),h.gain.linearRampToValueAtTime(r,e+.01),h.gain.exponentialRampToValueAtTime(8e-4,e+n),l.connect(c),c.connect(h),h.connect(this.mus),l.start(e),l.stop(e+n+.02)}kick(t){const e=this.c,n=e.createOscillator(),i=e.createGain();n.frequency.setValueAtTime(150,t),n.frequency.exponentialRampToValueAtTime(42,t+.12),i.gain.setValueAtTime(0,0),i.gain.setValueAtTime(.95,t),i.gain.exponentialRampToValueAtTime(.001,t+.28),n.connect(i),i.connect(this.mus),n.start(t),n.stop(t+.3)}hiss(t,e,n,i,r=this.mus){const a=this.c,o=a.createBufferSource(),l=a.createBiquadFilter(),h=a.createGain();o.buffer=this.noise,l.type=i>1e3?"highpass":"lowpass",l.frequency.value=i,h.gain.setValueAtTime(0,0),h.gain.setValueAtTime(n,t),h.gain.exponentialRampToValueAtTime(.001,t+e),o.connect(l),l.connect(h),h.connect(r),o.start(t,Math.random()),o.stop(t+e+.02)}crash(t,e=1,n=t>.35){const i=this.c;if(!i||e<.03||i.currentTime-this.lastHit<.07)return;const r=i.currentTime,a=e*(.35+.65*t);this.lastHit=r;{const o=i.createOscillator(),l=i.createGain(),h=.16+t*.3;o.frequency.setValueAtTime(110+t*40,r),o.frequency.exponentialRampToValueAtTime(30,r+h),l.gain.setValueAtTime(0,0),l.gain.setValueAtTime(a*1.1,r),l.gain.exponentialRampToValueAtTime(.001,r+h),o.connect(l),l.connect(this.out),o.start(r),o.stop(r+h+.02)}this.hiss(r,.16+t*.3,a*.9,850,this.out);for(let o=0,l=2+Math.round(t*7);o<l;o++)this.clang(r+o*(.018+Math.random()*.045),.05+Math.random()*.12*(1+t),a*(.5-o*.035),380+Math.random()*2100);for(const o of[1,1.47,2.09,2.76])this.ping(r,.12+t*.4,a*.05,(210+Math.random()*60)*o,"triangle");if(n)for(let o=0,l=5+Math.round(t*12);o<l;o++)this.ping(r+.05+Math.random()*Math.random()*.8,.05+Math.random()*.12,a*.035,2800+Math.random()*5200,"sine")}scrape(t){const e=this.c;!e||e.currentTime-this.lastScrape<.05||(this.lastScrape=e.currentTime,this.clang(e.currentTime,.11,.1+t*.22,900+Math.random()*1500+t*900))}lastScrape=0;clang(t,e,n,i){const r=this.c,a=r.createBufferSource(),o=r.createBiquadFilter(),l=r.createGain();a.buffer=this.noise,o.type="bandpass",o.Q.value=3.5,o.frequency.setValueAtTime(i,t),o.frequency.exponentialRampToValueAtTime(i*.55,t+e),l.gain.setValueAtTime(0,0),l.gain.setValueAtTime(Math.max(.002,n)*1.7,t),l.gain.exponentialRampToValueAtTime(.001,t+e),a.connect(o),o.connect(l),l.connect(this.out),a.start(t,Math.random()),a.stop(t+e+.02)}ping(t,e,n,i,r){const a=this.c,o=a.createOscillator(),l=a.createGain();o.type=r,o.frequency.value=i,l.gain.setValueAtTime(0,0),l.gain.setValueAtTime(Math.max(.0015,n),t),l.gain.exponentialRampToValueAtTime(8e-4,t+e),o.connect(l),l.connect(this.out),o.start(t),o.stop(t+e+.02)}beep(t){const e=this.c;if(!e)return;const n=e.createOscillator(),i=e.createGain(),r=e.currentTime;n.type="square",n.frequency.value=t?880:440,i.gain.setValueAtTime(0,0),i.gain.setValueAtTime(.16,r),i.gain.exponentialRampToValueAtTime(.001,r+(t?.6:.2)),n.connect(i),i.connect(this.out),n.start(r),n.stop(r+.65)}pause(t){this.c&&(t?this.c.suspend():this.c.resume())}}const ft={glassLit:0,glassDark:1,blue:2,stone:3,panel:4,red:5,white:6,floor:7,louvre:8,paving:9,tactile:10,steps:11,door:12,hedge:13,bark:14,tarmac:15},De=2048,Ql=2048,_e=128;function jx(){const s=()=>{const h=document.createElement("canvas");return h.width=De,h.height=Ql,h},t=s(),e=s(),n=t.getContext("2d"),i=e.getContext("2d"),r=pn(41);i.fillStyle="#000",i.fillRect(0,0,De,Ql);const a=(h,c,u,f,d,p)=>{h.fillStyle=c,h.fillRect(u,f,d,p)},o=h=>h[Math.floor(r()*h.length)];for(const[h,c]of[[ft.glassLit,.42],[ft.glassDark,.13]]){const u=h*_e;a(n,"#0e2a33",0,u,De,_e);for(let f=0;f<De;f+=32)a(n,o(["#123540","#0f2c37","#17414c","#0c252f"]),f+2,u,29,_e),a(n,"#5d6b70",f,u,2,_e);for(let f=0;f<De;f+=96)if(r()<c){const d=o(["#ffd9a2","#ffe6c0","#ffcf8d","#dfeaff","#ffe0ae"]),p=i.createLinearGradient(0,u,0,u+_e);p.addColorStop(0,d),p.addColorStop(1,"#b08a55"),i.globalAlpha=.3+r()*.6,i.fillStyle=p;const x=r()<.4?94:62;i.fillRect(f+2,u,x,_e),i.globalAlpha=1;for(let m=32;m<x;m+=32)a(i,"#000",f+m,u,2,_e);r()<.6&&a(i,"rgba(0,0,0,.6)",f+2+r()*x*.6,u,12+r()*14,_e)}}{const h=ft.blue*_e;a(n,"#14404f",0,h,De,_e);for(let c=0;c<De;c+=64){a(n,o(["#1a5162","#164656","#1f5b6c"]),c+3,h+3,58,59),a(n,o(["#1a5162","#164656","#1f5b6c"]),c+3,h+66,58,59);const u=i.createLinearGradient(0,h,0,h+_e);u.addColorStop(0,"#bfe4f2"),u.addColorStop(.5,"#6fa9bd"),u.addColorStop(1,"#c8b78c"),i.globalAlpha=.28+r()*.5,i.fillStyle=u,i.fillRect(c+3,h+3,58,59),i.fillRect(c+3,h+66,58,59),i.globalAlpha=1}}{const h=ft.stone*_e;a(n,"#77716a",0,h,De,_e);for(let c=0;c<8;c++)for(let u=-r()*60;u<De;){const f=26+r()*86;a(n,o(["#c7b993","#b5aa92","#8f8c85","#a8a49a","#d3c492","#9a9488","#bdb6a6","#7f7f7b","#c9b070"]),u+1,h+c*16+1,f-2,14),u+=f}}{const h=ft.panel*_e;a(n,"#9ea3a8",0,h,De,_e);for(let c=0;c<De;c+=64)a(n,o(["#a3a8ad","#9a9fa4","#a7abb0"]),c+1,h,62,_e),a(n,"#7b8085",c,h,1,_e);a(n,"#80858a",0,h+63,De,1)}{const h=ft.red*_e;a(n,"#b5121d",0,h,De,_e),a(i,"#3a0306",0,h,De,_e);for(let c=0;c<De;c+=32)a(n,"#3d0a0e",c,h,5,_e),a(i,"#000",c,h,5,_e)}a(n,"#dcdedd",0,ft.white*_e,De,_e);{const h=ft.floor*_e;a(n,"#a9a294",0,h,De,_e);for(let c=0;c<De;c+=32)a(n,"#837d72",c,h,1,_e);for(let c=0;c<4;c++)a(n,"#837d72",0,h+c*32,De,1);a(i,"#5a4526",0,h,De,_e)}{const h=ft.louvre*_e;a(n,"#5c6166",0,h,De,_e);for(let c=0;c<16;c++)a(n,"#8d9398",0,h+c*8,De,4),a(n,"#2c3034",0,h+c*8+6,De,2);for(let c=0;c<De;c+=64)a(n,"#a5aaae",c,h,4,_e)}{const h=ft.paving*_e;for(let c=0;c<8;c++)for(let u=0;u<De;u+=32)a(n,o(["#b3aa9b","#a89f90","#bdb4a6","#9f978a","#b0a28e"]),u,h+c*16,31,15);for(let c=0;c<500;c++)a(n,"rgba(60,50,40,.12)",r()*De,h+r()*_e,3+r()*20,2+r()*6)}{const h=ft.tactile*_e;a(n,"#d9a514",0,h,De,_e);for(let c=0;c<32;c++)for(let u=0;u<De;u+=4)c%2===0&&u%8===0&&a(n,"#f3cb4e",u,h+c*4,3,3)}{const h=ft.steps*_e;for(let c=0;c<16;c++)a(n,"#9b958b",0,h+c*8,De,8),a(n,"#c9c3b8",0,h+c*8,De,2),a(n,"#5f5a52",0,h+c*8+6,De,2)}{const h=ft.door*_e;a(n,"#c9cdd0",0,h,De,_e);for(let c=0;c<De;c+=48){a(n,"#17353d",c+3,h+10,42,114),a(n,"#c9cdd0",c+23,h+10,2,114),a(n,"#e8e2d0",c+19,h+62,3,22),a(n,"#e8e2d0",c+26,h+62,3,22);const u=i.createLinearGradient(0,h,0,h+_e);u.addColorStop(0,"#ffe7bd"),u.addColorStop(1,"#8a6a3c"),i.fillStyle=u,i.globalAlpha=.8,i.fillRect(c+3,h+10,20,114),i.fillRect(c+25,h+10,20,114),i.globalAlpha=1}}{const h=ft.hedge*_e;a(n,"#35502a",0,h,De,_e);for(let c=0;c<9e3;c++)a(n,o(["#27401f","#466a35","#54793f","#1d3118","#3d5d2e"]),r()*De,h+r()*_e,2+r()*4,2+r()*3)}{const h=ft.bark*_e;for(let c=0;c<32;c++)a(n,o(["#7b6b57","#6b5c4a","#88775f"]),0,h+c*4,De,4)}{const h=ft.tarmac*_e;a(n,"#5b5a59",0,h,De,_e);for(let c=0;c<9e3;c++){const u=60+r()*70;a(n,`rgba(${u},${u},${u},.5)`,r()*De,h+r()*_e,1+r()*2,1+r()*2)}for(let c=0;c<90;c++)a(n,"rgba(20,20,20,.14)",r()*De,h+r()*_e,6+r()*40,3+r()*12)}const l=h=>{const c=new On(h);return c.colorSpace=$e,c.wrapS=zi,c.flipY=!1,c.anisotropy=8,c};return{map:l(t),emissiveMap:l(e)}}class cs{p=[];n=[];u=[];c=[];i=[];quad(t,e,n,i,r,a=0,o=0,l=1,h=0,c=1,u=16777215,f=c){const d=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],p=[i[0]-t[0]||n[0]-e[0],i[1]-t[1]||n[1]-e[1],i[2]-t[2]||n[2]-e[2]];let x=d[1]*p[2]-d[2]*p[1],m=d[2]*p[0]-d[0]*p[2],g=d[0]*p[1]-d[1]*p[0];const M=Math.hypot(x,m,g)||1,_=x*r[0]+m*r[1]+g*r[2]<0?-1:1;x*=_/M,m*=_/M,g*=_/M;const v=this.p.length/3,w=E=>(a*_e+_e-3-pe(E)*(_e-6))/Ql,S=new Xt(u);this.p.push(...t,...e,...n,...i);for(let E=0;E<4;E++)this.n.push(x,m,g),this.c.push(S.r,S.g,S.b);this.u.push(o/64,w(h),l/64,w(h),l/64,w(f),o/64,w(c)),_>0?this.i.push(v,v+1,v+2,v,v+2,v+3):this.i.push(v,v+2,v+1,v,v+3,v+2)}wall(t,e,n,i,r,a,o,l=0){const h=Math.hypot(e[0]-t[0],e[1]-t[1]);for(let c=n;c<Math.max(i,r)-.01;c+=4){const u=Math.max(c,Math.min(c+4,i)),f=Math.max(c,Math.min(c+4,r));this.quad([t[0],c,t[1]],[e[0],c,e[1]],[e[0],f,e[1]],[t[0],u,t[1]],a,o,l,l+h,0,(u-c)/4,16777215,(f-c)/4)}}bar(t,e,n,i=n,r=ft.white,a=16777215){const o=new B(e[0]-t[0],e[1]-t[1],e[2]-t[2]),l=o.length();o.normalize();const h=new B().crossVectors(Math.abs(o.y)>.95?new B(1,0,0):new B(0,1,0),o).normalize().multiplyScalar(n/2),c=new B().crossVectors(o,h).normalize().multiplyScalar(i/2),u=(f,d,p)=>[f[0]+h.x*d+c.x*p,f[1]+h.y*d+c.y*p,f[2]+h.z*d+c.z*p];for(const[f,d,p,x]of[[-1,1,1,1],[1,1,1,-1],[1,-1,-1,-1],[-1,-1,-1,1]])this.quad(u(t,f,d),u(e,f,d),u(e,p,x),u(t,p,x),[h.x*(f+p)+c.x*(d+x),h.y*(f+p)+c.y*(d+x),h.z*(f+p)+c.z*(d+x)],r,0,l,.2,.8,a);for(const[f,d]of[[t,-1],[e,1]])this.quad(u(f,-1,-1),u(f,1,-1),u(f,1,1),u(f,-1,1),[o.x*d,o.y*d,o.z*d],r,0,n,.2,.8,a)}disc(t,e,n,i,r,a,o=14){const l=(h,c)=>[t+Math.cos(h/o*6.2832)*r,e+Math.sin(h/o*6.2832)*r,c];for(let h=0;h<o;h++){const c=(h+.5)/o*6.2832;this.quad(l(h,n),l(h+1,n),l(h+1,i),l(h,i),[Math.cos(c),Math.sin(c),0],ft.white,0,1,0,1,a),h%2===0&&this.quad([t,e,i],l(h,i),l(h+1,i),l(h+2,i),[0,0,Math.sign(i-n)],ft.white,0,1,0,1,a)}}block(t,e,n,i,r,a,o,l=16777215){this.bar([t,(n+i)/2,(r+a)/2],[e,(n+i)/2,(r+a)/2],a-r,i-n,o,l)}geometry(){const t=new Ce;return t.setAttribute("position",new se(this.p,3)),t.setAttribute("normal",new Be(new Int8Array(this.n.map(e=>Math.round(e*127))),3,!0)),t.setAttribute("uv",new se(this.u,2)),t.setAttribute("color",new se(this.c,3)),t.setIndex(this.i),t.computeBoundingSphere(),t}}const sf={banA:[0,0,256,1408],banB:[256,0,256,1408],screen:[512,0,768,432],shops:[0,1408,2048,160],shops2:[0,1568,2048,160],route:[512,432,1024,160],led:[512,592,768,96],ticket:[512,688,192,320],poster:[704,688,224,320],poster2:[928,688,224,320],flag:[1152,688,384,256],saddar:[1280,0,640,96],sect:[1280,96,640,96],info:[1280,192,256,192],clock:[1536,192,160,160],bus:[512,1008,1024,128],front:[512,1136,512,96],p0:[0,1728,1024,128],p1:[1024,1728,1024,128],p2:[0,1856,1024,128],park:[1696,192,256,256],doorA:[1536,448,256,320],doorB:[1792,448,256,320],tower:[1024,1136,1024,160],cam:[1536,768,512,240]};function tv(){const s=document.createElement("canvas");s.width=s.height=2048;const t=s.getContext("2d"),e=pn(19),n='Arial,"Segoe UI",sans-serif',i=(c,u,f)=>{const[d,p,x,m]=sf[c];t.save(),t.beginPath(),t.rect(d,p,x,m),t.clip(),t.translate(d,p),t.fillStyle=u,t.fillRect(0,0,x,m),f(x,m),t.restore()},r=(c,u,f,d,p,x,m="center",g=800)=>{t.fillStyle=p,t.font=`${g} ${d}px ${n}`,t.textAlign=m,t.textBaseline="middle",t.fillText(c,u,f,x)},a=(c,u,f,d,p)=>{t.save(),t.translate(u/2,f/2),t.rotate(-Math.PI/2),r(c,0,8,d,p,f*.8),t.restore()};i("banA","#b0101c",(c,u)=>{t.fillStyle="#d92631",t.beginPath(),t.moveTo(0,u*.55),t.lineTo(c,u*.3),t.lineTo(c,u*.62),t.lineTo(0,u*.87),t.fill(),a("SATTI PAINTS",c,u,168,"#fff")}),i("banB","#0d5fae",(c,u)=>{const f=t.createLinearGradient(0,0,0,u);f.addColorStop(0,"#1d9ad8"),f.addColorStop(1,"#0a3f86"),t.fillStyle=f,t.fillRect(0,0,c,u),t.fillStyle="rgba(255,255,255,.14)";for(let d=0;d<6;d++)t.beginPath(),t.arc(c/2,u*.12+d*6,40+d*34,0,7),t.fill();a("MARGALLA MOBILE",c,u,142,"#fff")}),i("screen","#10204a",(c,u)=>{const f=t.createLinearGradient(0,0,c,u);f.addColorStop(0,"#0fa3b1"),f.addColorStop(.55,"#f2b134"),f.addColorStop(1,"#d3202c"),t.fillStyle=f,t.fillRect(0,0,c,u),r("MEGA SALE",c/2,u*.4,132,"#fff",c*.9),r("LEVEL 2  TO  LEVEL 4",c/2,u*.72,50,"#16203c",c*.9)});const o=(c,u)=>i(c,"#1b1d20",(f,d)=>u.forEach(([p,x],m)=>{const g=f/u.length,M=m*g;t.fillStyle=x,t.fillRect(M+4,4,g-8,40),r(p,M+g/2,26,27,"#fff",g-24);const _=t.createLinearGradient(0,48,0,d);_.addColorStop(0,"#fff3d6"),_.addColorStop(1,"#b98d55"),t.fillStyle=_,t.fillRect(M+6,48,g-12,d-52);for(let v=0;v<26;v++){t.fillStyle=["#7a2f38","#2f4f74","#3f6a48","#c9b48a","#2a2a30","#b0643a"][Math.floor(e()*6)];const w=8+e()*14;t.fillRect(M+12+e()*(g-44),62+Math.floor(e()*4)*22,w,17)}t.fillStyle="#3a3d42";for(const v of[.33,.66])t.fillRect(M+g*v,46,3,d);t.fillStyle="#26282c",t.fillRect(M+g*.4,58,g*.2,d),t.fillStyle="#e8d2a4",t.fillRect(M+g*.4+5,63,g*.2-10,d)}));o("shops",[["POTHOHAR SWEETS","#9c2a1f"],["MARGALLA BOOKS","#1f5136"],["SATTI KARAHI","#c0571b"],["BLUE AREA WATCHES","#1c2e55"],["CHAI STOP","#7a4a1e"],["KHUSSA HOUSE","#6c1f4a"],["CITY PHARMACY","#167055"],["LAWN GALLERY","#8a3a68"]]),o("shops2",[["PHONE BAZAAR","#174d8a"],["TOY STREET","#b3331f"],["NAAN HOUSE","#8f5a17"],["ATTAR CORNER","#4d3a16"],["RAWAL SPORTS","#1d5a34"],["KIDS TOWN","#7e2c7c"],["ISLOO SHOES","#2b2d33"],["GULAB CAFE","#8d2742"]]),i("route","#f5f5f2",(c,u)=>{t.fillStyle="#b5121d",t.fillRect(0,0,c,34),r("RAWALPINDI - ISLAMABAD METRO BUS",c/2,18,24,"#fff"),t.fillStyle="#b5121d",t.fillRect(40,84,c-80,8),["Saddar","Faizabad","Khayaban-e-Johar","Faiz Ahmed Faiz","Kashmir Highway","Chaman","Ibn-e-Sina","Katchery","PIMS","Stock Exchange","7th Avenue","Shaheed-e-Millat","Parade Ground","Pak Secretariat"].forEach((f,d,p)=>{const x=46+d*(c-92)/(p.length-1);t.fillStyle="#fff",t.beginPath(),t.arc(x,88,9,0,7),t.fill(),t.lineWidth=4,t.strokeStyle="#b5121d",t.stroke(),r(f,x,d%2?60:120,13,"#222",96,"center",700)})}),i("led","#0a0b0c",(c,u)=>{r("SADDAR",24,u/2,46,"#ffa51e",300,"left"),r("2 min",c*.44,u/2,46,"#ffa51e",150,"right"),r("SECRETARIAT",c*.5,u/2,46,"#7dff6a",250,"left"),r("5 min",c-20,u/2,46,"#7dff6a",130,"right"),t.fillStyle="rgba(0,0,0,.35)";for(let f=0;f<u;f+=4)t.fillRect(0,f,c,1)}),i("ticket","#b5121d",(c,u)=>{r("TICKETS",c/2,30,34,"#fff"),t.fillStyle="#0d2430",t.fillRect(24,62,c-48,100),r("Rs",c/2,112,44,"#6fd0ff"),t.fillStyle="#d8dadc",t.fillRect(24,180,70,60),t.fillStyle="#111",t.fillRect(112,190,56,10),t.fillRect(40,268,c-80,26)}),i("poster","#f0c33c",(c,u)=>{r("CHAI",c/2,80,72,"#7a2a12"),r("STOP",c/2,142,72,"#7a2a12"),t.fillStyle="#7a2a12",t.fillRect(72,200,76,62),t.lineWidth=9,t.strokeStyle="#7a2a12",t.strokeRect(146,212,26,32)}),i("poster2","#12324d",(c,u)=>{t.fillStyle="#f4efe4",t.beginPath(),t.moveTo(0,230),t.lineTo(80,120),t.lineTo(130,180),t.lineTo(170,130),t.lineTo(c,220),t.lineTo(c,u),t.lineTo(0,u),t.fill(),r("MARGALLA",c/2,50,38,"#fff"),r("HIKING CLUB",c/2,278,28,"#12324d")}),i("flag","#01411c",(c,u)=>{t.fillStyle="#fff",t.fillRect(0,0,c/4,u),t.beginPath(),t.arc(c*.62,u/2,u*.3,0,7),t.fill(),t.fillStyle="#01411c",t.beginPath(),t.arc(c*.655,u*.44,u*.275,0,7),t.fill(),t.fillStyle="#fff",t.beginPath();for(let f=0;f<10;f++){const d=-.75+f*Math.PI/5,p=f%2?13:31;t.lineTo(c*.715+Math.cos(d)*p,u*.36+Math.sin(d)*p)}t.fill()});const l=(c,u,f,d)=>i(c,"#b5121d",(p,x)=>{r(u,p/2,36,40,"#fff",p-150),r(f,p/2,74,24,"#ffd9a8",p-150,"center",700),t.fillStyle="#fff";const m=d?40:p-40,g=d?-1:1;t.beginPath(),t.moveTo(m+24*g,x/2),t.lineTo(m-8*g,x/2-26),t.lineTo(m-8*g,x/2+26),t.fill()});l("saddar","TO SADDAR","Platform 1",!0),l("sect","TO PAK SECRETARIAT","Platform 2",!1),i("info","#0d3b66",(c,u)=>{r("i",52,u/2,130,"#fff"),r("Information",164,76,30,"#fff",160),r("Lift  Exit",164,122,26,"#bfe0ff",160)}),i("clock","#15181c",(c,u)=>{t.fillStyle="#f6f6f2",t.beginPath(),t.arc(80,80,70,0,7),t.fill(),t.strokeStyle="#111";for(let f=0;f<12;f++)t.save(),t.translate(80,80),t.rotate(f*Math.PI/6),t.fillStyle="#111",t.fillRect(-3,-64,6,14),t.restore();t.lineWidth=8,t.beginPath(),t.moveTo(80,80),t.lineTo(108,58),t.stroke(),t.lineWidth=5,t.beginPath(),t.moveTo(80,80),t.lineTo(80,26),t.stroke()}),i("bus","#b5121d",(c,u)=>{t.fillStyle="#f2f2ee",t.fillRect(0,u-26,c,9),r("METRO BUS",c*.3,52,66,"#fff"),r("Rawalpindi - Islamabad",c*.76,54,34,"#ffdcae",440)}),i("front","#0a0b0c",(c,u)=>r("PAK SECRETARIAT",c/2,u/2+2,54,"#ffa51e",c-24)),["PIMS","STOCK EXCHANGE","KATCHERY"].forEach((c,u)=>i("p"+u,"#141414",(f,d)=>{r(c+" STATION",f/2+40,d/2+2,64,"#ffb01e",f-220),t.strokeStyle="#ffb01e",t.lineWidth=6,t.strokeRect(24,22,84,84),t.fillStyle="#ffb01e",t.fillRect(40,42,52,34),t.fillStyle="#141414",t.fillRect(45,48,42,14),t.fillStyle="#ffb01e",t.fillRect(46,80,10,9),t.fillRect(76,80,10,9)})),i("park","#0b4ea2",(c,u)=>{t.strokeStyle="#fff",t.lineWidth=10,t.strokeRect(14,14,c-28,u-28),r("P",c/2,u/2+8,190,"#fff")});for(const[c,u]of[["doorA","1"],["doorB","2"]])i(c,"#c7cbce",(f,d)=>{t.fillStyle="#b5121d",t.fillRect(0,0,f,44),r("DOOR "+u,f/2,24,30,"#fff");for(const p of[10,f/2+4])t.fillStyle="#2b4b52",t.fillRect(p,52,f/2-14,d-60),t.fillStyle="rgba(255,255,255,.18)",t.beginPath(),t.moveTo(p,200),t.lineTo(p+70,52),t.lineTo(p+100,52),t.lineTo(p,262),t.fill(),t.fillStyle="#f0c12c",t.fillRect(p,190,f/2-14,10)});i("tower","#0c1420",(c,u)=>r("THE CENTAURUS",c/2,u/2+4,116,"#ffffff",c-40)),i("cam","#e9e6df",(c,u)=>{t.fillStyle="#b5121d",t.fillRect(0,0,c,40),r("PLEASE STAND BEHIND THE YELLOW LINE",c/2,21,22,"#fff",c-20),r("Let passengers get off first",c/2,92,30,"#222",c-40,"center",700),r("No smoking",c/2,142,30,"#222",c-40,"center",700),r("Helpline at the ticket office",c/2,192,26,"#555",c-40,"center",700)});const h=new On(s);return h.colorSpace=$e,h.flipY=!1,h.anisotropy=8,h}function ev(s,t=90){const e=s.index,n=s.attributes.position,i=new Map;for(let r=0;r<e.count;r+=3){const a=e.getX(r),o=Math.floor((n.getX(a)-14+t/2)/t);let l=i.get(o);l||i.set(o,l=[]),l.push(a,e.getX(r+1),e.getX(r+2))}return[...i.values()].map(r=>{const a=new Map,o=r.map(h=>{let c=a.get(h);return c===void 0&&a.set(h,c=a.size),c}),l=new Ce;for(const h in s.attributes){const c=s.attributes[h],u=c.itemSize,f=new Float32Array(a.size*u);for(const[d,p]of a)for(let x=0;x<u;x++)f[p*u+x]=c.getComponent(d,x);l.setAttribute(h,new Be(f,u))}return l.setIndex(o),l.computeBoundingSphere(),l})}class Vh{p=[];n=[];u=[];i=[];add(t,e,n,i,r,a,o=0,l=0,h=1){const[c,u,f,d]=sf[t],p=Math.cos(o),x=Math.sin(o),m=this.p.length/3;for(const[g,M]of[[-1,-1],[1,-1],[1,1],[-1,1]]){this.p.push(e+p*g*r/2,n+M*a/2,i-x*g*r/2),this.n.push(x,0,p);const _=g<0?l:h;this.u.push((c+1.5+(f-3)*_)/2048,(u+(M<0?d-1.5:1.5))/2048)}this.i.push(m,m+1,m+2,m,m+2,m+3)}two(t,e,n,i,r,a,o=0){this.add(t,e,n,i,r,a,o),this.add(t,e,n,i,r,a,o+Math.PI)}geometry(){const t=new Ce;return t.setAttribute("position",new se(this.p,3)),t.setAttribute("normal",new se(this.n,3)),t.setAttribute("uv",new se(this.u,2)),t.setIndex(this.i),t}}function nv(s){const e=new Float32Array(361).fill(1e9),n=new Float32Array(361).fill(-1e9);for(const r of s.roads)if(r[0]===8)for(let a=1;a<r[5].length;a++){const o=r[5][a-1],l=r[5][a],h=s.nodes[o*2]/10,c=s.nodes[l*2]/10,u=s.nodes[o*2+1]/10,f=s.nodes[l*2+1]/10;for(let d=Math.ceil((Math.min(h,c)+1800)/10);d<=(Math.max(h,c)+1800)/10;d++){if(d<0||d>=361)continue;const p=u+(f-u)*(d*10-1800-h)/(c-h||1);p<95||p>150||(e[d]=Math.min(e[d],p),n[d]=Math.max(n[d],p))}}let i=[116.2,126];for(let r=0;r<361;r++){if(e[r]>1e8&&(e[r]=i[0],n[r]=i[1]),n[r]-e[r]<3.6){const a=(e[r]+n[r])/2;e[r]=a-2,n[r]=a+2}i=[e[r],n[r]]}return r=>{const a=pe((r+1800)/10,0,359.999),o=Math.floor(a),l=a-o;return[e[o]+(e[o+1]-e[o])*l,n[o]+(n[o+1]-n[o])*l]}}function iv(s){const{scene:t,map:e}=s,n=e.landmark,i=new cs,r=new cs,a=new cs,o=new cs,l=new Vh,h=new cs,c=[],u=(V,C,j=1,vt=1)=>{i.bar([V[0],V[1]+j,V[2]],[C[0],C[1]+j,C[2]],.06),i.bar([V[0],V[1]+j*.55,V[2]],[C[0],C[1]+j*.55,C[2]],.035);for(let R=0;R<=vt;R++){const b=R/vt,P=V[0]+(C[0]-V[0])*b,T=V[1]+(C[1]-V[1])*b,I=V[2]+(C[2]-V[2])*b;i.bar([P,T,I],[P,T+j,I],.05)}},f=(V,C,j,vt,R,b,P,T,I=1.2)=>{const G=new he(new on(j,vt),new Qe({map:tf(V,C),transparent:!0,color:new Xt(I,I,I),depthWrite:!1}));G.position.set(R,b,P),G.rotation.y=T,G.userData={k:I},c.push(G.material),G.material.userData={k:I},t.add(G)},d=-76,p=101.4,x=-29,m=46.8,g=Si([[-86,5.5],[-74,11],[-58,19.5],[-38,24],[-16,19.5],[6,15.2],[28,18.5],[52,24],[76,19.5],[98,11],[111,5.5]]),M=(V,C)=>g(V)+3.2*(1-((C-9)/44)**2),_=-34,v=52,w=66,S=8;for(let V=0;V<w;V++){const C=-86+197*V/w,j=-86+197*(V+1)/w;for(let vt=0;vt<S;vt++){const R=_+(v-_)*vt/S,b=_+(v-_)*(vt+1)/S,P=(_+vt*11)%64;i.quad([C,M(C,R),R],[C,M(C,b),b],[j,M(j,b),b],[j,M(j,R),R],[0,1,0],ft.panel,P,P+10.75,.02,.98)}for(const[vt,R]of[[_,-1],[v,1]]){const b=M(C,vt),P=M(j,vt),T=R>0?m:x;i.quad([C,b-1.5,vt],[j,P-1.5,vt],[j,P,vt],[C,b,vt],[0,0,R],ft.panel,C,j,.3,.7),i.quad([C,b-1.5,vt],[j,P-1.5,vt],[j,P-1,T],[C,b-1,T],[0,-1,0],ft.white,C,j),o.bar([C,b-1.62,vt+R*.03],[j,P-1.62,vt+R*.03],.13)}}for(const V of[-86,111])for(let C=0;C<S;C++){const j=_+(v-_)*C/S,vt=_+(v-_)*(C+1)/S;i.quad([V,M(V,j)-1.5,j],[V,M(V,vt)-1.5,vt],[V,M(V,vt),vt],[V,M(V,j),j],[Math.sign(V),0,0],ft.panel,j+64,vt+64,.3,.7)}const E=V=>g(V)+.6;for(let V=0;V<44;V++){const C=d+(p-d)*V/44,j=d+(p-d)*(V+1)/44;for(const[vt,R]of[[x,-1],[m,1]])i.wall([C,vt],[j,vt],0,E(C),E(j),[0,0,R],ft.stone,(C+76)%64),g((C+j)/2)>16.5&&i.quad([C,g(C)-8.6,vt+R*.25],[j,g(j)-8.6,vt+R*.25],[j,g(j)-4.4,vt+R*.25],[C,g(C)-4.4,vt+R*.25],[0,0,R],ft.blue,(C+76)%64,(C+76)%64+(j-C))}for(const[V,C]of[[d,-1],[p,1]]){i.wall([V,x],[V,m],0,E(V),E(V),[C,0,0],ft.stone);for(let j=0;j<6;j++){const vt=-24+j*11.5;i.bar([V+C*.5,0,vt],[V+C*7.5,g(V+C*7.5)+1.2,vt],.7,.9),i.quad([V+C*.2,.4,vt+1],[V+C*.2,.4,vt+10],[V+C*.2,6.6,vt+10],[V+C*.2,6.6,vt+1],[C,0,0],ft.blue,vt+24,vt+33)}}for(const[V,C]of[[8,9],[-42,5.5],[58,5.5]]){const j=Math.min(g(V-C),g(V+C),g(V))-1.8,vt=m+3.4;for(let R=0;R<j;R+=4){const b=Math.min(4,j-R);i.quad([V-C,R,vt],[V+C,R,vt],[V+C,R+b,vt],[V-C,R+b,vt],[0,0,1],ft.blue,0,C*2,0,b/4);for(const P of[-1,1])i.quad([V+P*C,R,m],[V+P*C,R,vt],[V+P*C,R+b,vt],[V+P*C,R+b,m],[P,0,0],ft.blue,0,3.4,0,b/4)}i.quad([V-C,j,m],[V+C,j,m],[V+C,j,vt],[V-C,j,vt],[0,1,0],ft.panel),i.block(V-C-.8,V+C+.8,4.1,4.5,vt,vt+2.6,ft.white)}f("THE CENTAURUS","#ffffff",17,2.7,8,9.6,m+3.65,0,1.5),f("THE CENTAURUS","#ffffff",28,4.4,-18.8,6.6,m+.35,0,.95);{for(let T=0;T<=33;T++){const I=-86+197*T/33;for(let G=0;G<S;G++){const tt=_+(v-_)*G/S,q=_+(v-_)*(G+1)/S;i.bar([I,M(I,tt)+.05,tt],[I,M(I,q)+.05,q],.16,.14,ft.panel,13685976)}}for(let T=-72;T<100;T+=6)a.block(T-.25,T+.25,g(T)-.98,g(T)-.9,m+2.4,m+2.9,ft.white,16773336);const V=[[-49.5,-34.5],[-2.8,18.8],[50.7,65.3]],C=(T,I)=>V.every(([G,tt])=>I<G||T>tt);let j=0;for(let T=-73;T<98;T+=8)if(C(T,T+8)&&g(T)>8&&g(T+8)>8){const I=j++%16;l.add(I<8?"shops":"shops2",T+4,2.05,m+.34,7.7,3.9,0,I%8/8,I%8/8+.125),i.block(T,T+8,4.25,4.45,m,m+2.4,ft.white),Math.abs(T+4+18.8)>16&&i.bar([T+4,4.45,m+2.2],[T+4,6.6,m+.1],.06),a.block(T+.5,T+7.5,4.18,4.24,m+1.2,m+1.35,ft.white,16769716),i.block(T-.2,T+.2,0,4.25,m,m+.5,ft.panel)}for(const[T,I]of[[d,-1],[p,1]])for(let G=-23;G<40;G+=11.5)i.block(T+I*.1-.3,T+I*.1+.3,6.6,7,G,G+10.5,ft.white);for(const T of[34,76]){const I=m+.4,G=m+3.4,tt=5.2,q=13;for(let it=0;it<2;it++){const ct=tt+(q-tt)*it/2,ut=tt+(q-tt)*(it+1)/2,at=I+(G-I)*it/2,ht=I+(G-I)*(it+1)/2,Tt=3+it*.7,Z=3+(it+1)*.7;i.quad([T-Tt,ct,at],[T+Tt,ct,at],[T+Z,ut,ht],[T-Z,ut,ht],[0,0,1],ft.blue,0,Tt*2);for(const st of[-1,1])i.quad([T+st*Tt,ct,m],[T+st*Tt,ct,at],[T+st*Z,ut,ht],[T+st*Z,ut,m],[st,0,0],ft.blue,0,3)}i.quad([T-4.4,q,m],[T+4.4,q,m],[T+4.4,q,G],[T-4.4,q,G],[0,1,0],ft.panel),i.quad([T-3,tt,m],[T+3,tt,m],[T+3,tt,I],[T-3,tt,I],[0,-1,0],ft.panel);for(const it of[-1,1])i.bar([T+it*3,tt,I],[T+it*4.4,q,G],.24);i.bar([T-4.4,q,G],[T+4.4,q,G],.24)}for(const[T,I]of[[8,9],[-42,5.5],[58,5.5]]){const G=m+3.4;i.quad([T-I+.4,.45,G+.06],[T+I-.4,.45,G+.06],[T+I-.4,3.9,G+.06],[T-I+.4,3.9,G+.06],[0,0,1],ft.door,0,I*2-.8);const tt=Math.min(g(T-I),g(T+I),g(T))-1.8;for(let q=0;q<=4;q++)i.bar([T-I+I*q/2,.45,G+.12],[T-I+I*q/2,tt,G+.12],.2,.26);for(let q=4.4;q<tt;q+=3.2)i.bar([T-I,q,G+.1],[T+I,q,G+.1],.16);for(let q=0;q<3;q++)i.block(T-I-1-q*.35,T+I+1+q*.35,0,.45-q*.15,m,G+1.5+q*.4,ft.steps);for(const q of[-1,1])i.bar([T+q*(I+.4),0,G+2.3],[T+q*(I+.4),4.3,G+2.3],.22),i.bar([T+q*(I+.4),4.5,G+2.4],[T+q*(I+.2),7.4,G],.08);a.block(T-I,T+I,4.02,4.09,G+1.1,G+1.3,ft.white,16771528)}i.quad([-84,.015,m],[-84,.015,57.2],[108,.015,57.2],[108,.015,m],[0,1,0],ft.paving,0,10);for(let T=-84;T<108;T+=8)i.quad([T,.02,m],[T,.02,m+4],[T+8,.02,m+4],[T+8,.02,m],[0,1,0],ft.paving,0,4),i.quad([T,.02,m+4],[T,.02,57.2],[T+8,.02,57.2],[T+8,.02,m+4],[0,1,0],ft.paving,5,11.4);for(let T=-72;T<98;T+=12)C(T-3.5,T+3.5)&&(i.block(T-3,T+3,0,.55,52.6,53.9,ft.paving),i.block(T-2.8,T+2.8,.55,1.15,52.75,53.75,ft.hedge),s.solid([[T-3,52.6],[T+3,52.6],[T+3,53.9],[T-3,53.9]],1,T,53.2));for(let T=-80;T<106;T+=2.4)i.bar([T,0,56.7],[T,.85,56.7],.16,.16,ft.panel,5264730),a.block(T-.08,T+.08,.76,.8,56.61,56.79,ft.white,16777215);const vt=(T,I,G,tt)=>{let q=T,it=I;for(let ct=0;ct<5;ct++){const ut=T+Math.sin(tt)*.05*(ct+1)**1.6,at=I+Math.cos(tt)*.05*(ct+1)**1.6;i.bar([q,G*ct/5,it],[ut,G*(ct+1)/5,at],.42-ct*.035,.42-ct*.035,ft.bark),q=ut,it=at}for(let ct=0;ct<13;ct++){const ut=tt+ct*2.4,at=Math.cos(ut),ht=Math.sin(ut),Tt=.35+ct*7%5*.22;let Z=q,st=G-.1,U=it,nt=.16;for(let X=1;X<=4;X++){const $=X/4,J=2.7*$,Q=G-.1+Tt*Math.sin($*2.2)*1.5-$*$*(1.9-Tt*.7),St=q+at*J,Dt=it+ht*J,It=X===4?.05:.46-.07*X;for(const Kt of[1,-1])i.quad([Z-ht*nt,st-.12,U+at*nt],[Z+ht*nt,st-.12,U-at*nt],[St+ht*It,Q-.12,Dt-at*It],[St-ht*It,Q-.12,Dt+at*It],[0,Kt,0],ft.hedge,0,1,.2,.8,Kt>0?16777215:10135696);Z=St,st=Q,U=Dt,nt=It}}s.post(T,I,.3)};for(let T=-66,I=0;T<98;T+=12,I++)C(T-2,T+2)&&vt(T,55.3,6.4+I*5%4*.5,I*1.9);for(let T=0;T<5;T++){const I=22+T*3.2;if(T>3)break;i.bar([I,0,55],[I,11.5,55],.11,.11,ft.white),l.two("flag",I+1.5,10.4,55,2.9,1.9),s.post(I,55,.12)}for(let T=-70;T<84;T+=11)i.quad([T,.018,57.2],[T,.018,77.4],[T+11,.018,77.4],[T+11,.018,57.2],[0,1,0],ft.tarmac,T+70,T+90.2);const R=[];for(let T=0;T<e.trees.length;T+=4)R.push([e.trees[T]/10,e.trees[T+1]/10]);const b=(T,I)=>R.some(([G,tt])=>Math.abs(G-T)<2.2&&Math.abs(tt-I)<3.6);let P=0;for(const[T,I,G]of[[57.7,62.9,0],[71.7,76.9,Math.PI]])for(let tt=-66;tt<80;tt+=2.75){i.quad([tt-.05,.03,T],[tt-.05,.03,I],[tt+.05,.03,I],[tt+.05,.03,T],[0,1,0],ft.white);const q=tt+1.375,it=(T+I)/2;q>78||b(q,it)||P++*7%11>6||s.bays.push([q,it,P*5%7<2?G+Math.PI:G])}for(let T=-60;T<76;T+=22)for(const I of[1,-1]){i.quad([T-1.2,.03,67.3+I*1.7-.1],[T-1.2,.03,67.3+I*1.7+.1],[T+1.2,.03,67.3+I*1.7+.1],[T+1.2,.03,67.3+I*1.7-.1],[0,1,0],ft.white);const G=T+I*1.9;i.quad([G,.03,67.3+I*1.7],[T+I*1.1,.03,67.3+I*1.7-.5],[T+I*1.1,.03,67.3+I*1.7+.5],[G,.03,67.3+I*1.7],[0,1,0],ft.white)}i.block(82,84.4,0,2.7,64.4,66.6,ft.white,15263456),i.quad([82.2,1.1,66.63],[84.2,1.1,66.63],[84.2,2.2,66.63],[82.2,2.2,66.63],[0,0,1],ft.blue),i.quad([81.97,1.1,64.6],[81.97,1.1,66.4],[81.97,2.2,66.4],[81.97,2.2,64.6],[-1,0,0],ft.blue),i.block(81.7,84.7,2.7,2.85,64.1,66.9,ft.red),s.solid([[82,64.4],[84.4,64.4],[84.4,66.6],[82,66.6]],2.5,83.2,65.5);for(let T=0;T<6;T++)i.bar([83.4,1,67.2+T*.7],[83.4,1,67.9+T*.7],.09,.12,ft.white,T%2?16777215:12588322);l.two("park",86,3.6,69,1.4,1.4),i.bar([86,0,69],[86,2.9,69],.1);{const tt=Math.cos(-.35),q=Math.sin(-.35);for(const ct of[-2.6,2.6])i.bar([-84+tt*ct,0,63-q*ct],[-84+tt*ct,11.6,63-q*ct],.42,.42,ft.panel,6975606);const it=.35;for(const ct of[0,1])l.add("screen",-84+q*it*(ct?-1:1),8.8,63+tt*it*(ct?-1:1),9,5.06,-.35+ct*Math.PI),l.add("tower",-84+q*it*(ct?-1:1),5.2,63+tt*it*(ct?-1:1),9,1.4,-.35+ct*Math.PI);for(const ct of[4.4,6,11.4])i.bar([-84-tt*4.6,ct,63+q*4.6],[-84+tt*4.6,ct,63-q*4.6],.66,.16,ft.panel,5264730);for(const ct of[-2.6,2.6])s.post(-84+tt*ct,63-q*ct,.35)}}s.solid([[d,x],[p,x],[p,m],[d,m]],6,(d+p)/2,(x+m)/2);const y=pn(77);for(const[V,C,j]of[[-59.6,3.2,0],[-2.6,4.8,0],[50.8,3.1,.055]]){const b=[[11.3,-1.25],[9.600000000000001,-1.25],[9.600000000000001,1.25],[11.3,1.25],[11.3,8],[11.3,15],[11.3,20.4]];for(let $=1;$<=12;$++){const J=$/12*Math.PI;b.push([11.3*Math.cos(J),20.4+(26.2-20.4)*Math.sin(J)**.8])}const P=[...b,...b.map(([$,J])=>[-$,-J])].filter(($,J,Q)=>{const St=Q[(J+1)%Q.length];return Math.hypot($[0]-St[0],$[1]-St[1])>.05}),T=Math.cos(j),I=Math.sin(j),G=P.length,tt=($,J)=>[V+$*T-J*I,C+$*I+J*T],q=P.map(($,J)=>{const Q=P[(J+1)%G],St=Q[0]-$[0],Dt=Q[1]-$[1],It=Math.hypot(St,Dt);return[Dt/It,-St/It]}),it=P.map(($,J)=>{const Q=q[(J+G-1)%G],St=q[J],Dt=1/Math.max(.5,1+Q[0]*St[0]+Q[1]*St[1]);return[(Q[0]+St[0])*Dt,(Q[1]+St[1])*Dt]}),ct=$=>P.map((J,Q)=>tt(J[0]+it[Q][0]*$,J[1]+it[Q][1]*$)),ut=ct(0),at=ct(.42),ht=[0];P.forEach(($,J)=>{const Q=P[(J+1)%G];ht.push(ht[J]+Math.hypot(Q[0]-$[0],Q[1]-$[1]))});const Tt=$=>[q[$][0]*T-q[$][1]*I,0,q[$][0]*I+q[$][1]*T],Z=$=>Math.abs(P[$][1])<1.3&&Math.abs(P[($+1)%G][1])<1.3,st=$=>{const J=(P[$][1]+26.2)/52.4;return 101.5+9.5*Math.sin(Math.PI*(.2+.72*J))},U=27,nt=3.42,X=21;for(let $=0;$<G;$++){const J=($+1)%G,Q=Tt($),St=Z($);for(let It=10;It<U;It+=4.25)i.quad([ut[$][0],It,ut[$][1]],[ut[J][0],It,ut[J][1]],[ut[J][0],It+4.25,ut[J][1]],[ut[$][0],It+4.25,ut[$][1]],Q,ft.blue,ht[$],ht[$+1]);if(!St&&ht[$+1]-ht[$]>2)for(let It=0;It<=2;It++){const Kt=It/2,Vt=at[$][0]+(at[J][0]-at[$][0])*Kt,ae=at[$][1]+(at[J][1]-at[$][1])*Kt;i.bar([Vt,10,ae],[Vt,U,ae],1,.7)}for(let It=0;It<X;It++){const Kt=U+It*nt,Vt=Math.floor(y()*20)*3;if(St){i.quad([ut[$][0],Kt,ut[$][1]],[ut[J][0],Kt,ut[J][1]],[ut[J][0],Kt+nt,ut[J][1]],[ut[$][0],Kt+nt,ut[$][1]],Q,ft.glassDark,ht[$],ht[$+1],.1,.9,5592405);continue}const ae=Kt+1.25,Fe=Kt+nt;i.quad([ut[$][0],ae,ut[$][1]],[ut[J][0],ae,ut[J][1]],[ut[J][0],Fe,ut[J][1]],[ut[$][0],Fe,ut[$][1]],Q,y()<.55?ft.glassLit:ft.glassDark,Vt+ht[$],Vt+ht[$+1],0,.62),i.quad([at[$][0],Kt,at[$][1]],[at[J][0],Kt,at[J][1]],[at[J][0],ae,at[J][1]],[at[$][0],ae,at[$][1]],Q,ft.white,ht[$],ht[$+1],.2,.8),i.quad([ut[$][0],ae,ut[$][1]],[ut[J][0],ae,ut[J][1]],[at[J][0],ae,at[J][1]],[at[$][0],ae,at[$][1]],[0,1,0],ft.white),i.quad([ut[$][0],Kt,ut[$][1]],[ut[J][0],Kt,ut[J][1]],[at[J][0],Kt,at[J][1]],[at[$][0],Kt,at[$][1]],[0,-1,0],ft.white)}const Dt=U+X*nt;i.quad([at[$][0],Dt,at[$][1]],[at[J][0],Dt,at[J][1]],[at[J][0],st(J),at[J][1]],[at[$][0],st($),at[$][1]],Q,ft.panel,ht[$],ht[$+1],.02,.98),o.bar([at[$][0],st($)+.05,at[$][1]],[at[J][0],st(J)+.05,at[J][1]],.3),i.quad([at[$][0],st($),at[$][1]],[at[J][0],st(J),at[J][1]],[V,106,C],[V,106,C],[0,1,0],ft.panel,0,3,.1,.2)}{const $=U+X*nt;for(let Vt=0;Vt<G;Vt++){const ae=(Vt+1)%G,Fe=ht[Vt+1]-ht[Vt],Me=Tt(Vt);if(Z(Vt)){if(Vt%2===0||Fe>2)for(let gn=U;gn<$;gn+=nt){const wn=(ut[Vt][0]+ut[ae][0])/2,kn=(ut[Vt][1]+ut[ae][1])/2;i.bar([wn-Me[2]*.9,gn,kn+Me[0]*.9],[wn+Me[2]*.9,gn,kn-Me[0]*.9],.3,.22,ft.panel,7370106)}continue}const Bn=Math.max(1,Math.round(Fe/3.2));for(let gn=0;gn<Bn;gn++){const wn=(gn+.5)/Bn,kn=ut[Vt][0]+(ut[ae][0]-ut[Vt][0])*wn+Me[0]*.12,Bi=ut[Vt][1]+(ut[ae][1]-ut[Vt][1])*wn+Me[2]*.12;Fe>2&&i.bar([kn,U,Bi],[kn,$,Bi],.2,.3,ft.white,13949146)}for(const gn of[10]){const wn=U+gn*nt+1.25;i.quad([ut[Vt][0]+Me[0]*.05,wn,ut[Vt][1]+Me[2]*.05],[ut[ae][0]+Me[0]*.05,wn,ut[ae][1]+Me[2]*.05],[ut[ae][0]+Me[0]*.05,wn+nt-1.25,ut[ae][1]+Me[2]*.05],[ut[Vt][0]+Me[0]*.05,wn+nt-1.25,ut[Vt][1]+Me[2]*.05],Me,ft.louvre,ht[Vt],ht[Vt+1],0,.6)}const Pn=at[Vt],We=at[ae];i.quad([Pn[0]+Me[0]*.06,$+.5,Pn[1]+Me[2]*.06],[We[0]+Me[0]*.06,$+.5,We[1]+Me[2]*.06],[We[0]+Me[0]*.06,$+1.9,We[1]+Me[2]*.06],[Pn[0]+Me[0]*.06,$+1.9,Pn[1]+Me[2]*.06],Me,ft.louvre,ht[Vt],ht[Vt+1],0,.35)}const J=(Vt,ae)=>tt(Vt,ae),Q=Vt=>101.5+9.5*Math.sin(Math.PI*(.2+.72*(Vt+26.2)/(2*26.2))),St=(Vt,ae,Fe,Me,Bn,Pn,We)=>{const[gn,wn]=J(Vt,ae);i.bar([gn-Me/2*-I,(Bn+Pn)/2,wn-Me/2*T],[gn+Me/2*-I,(Bn+Pn)/2,wn+Me/2*T],Fe,Pn-Bn,We)};St(0,2,8,14,104,113.4,ft.louvre),St(0,2,8.6,14.6,113.4,113.9,ft.white),St(-3,-13,5,5,103,110.2,ft.panel),St(4,-13,3,6,103,109.4,ft.louvre);for(const Vt of[-1,1]){const[ae,Fe]=J(Vt*2.6,12.5);i.bar([ae,104,Fe],[ae,112.3,Fe],2.4,2.4,ft.white,14277852)}{const[Vt,ae]=J(7,15),[Fe,Me]=J(12.6,19);i.bar([Vt,Q(15)-4,ae],[Vt,Q(15)+2.6,ae],.6,.6,ft.white,14858554),i.bar([Vt,Q(15)+2.6,ae],[Fe,Q(15)+3.4,Me],.4,.4,ft.white,14858554)}for(const[Vt,ae]of[[-18,122],[2,126]]){const[Fe,Me]=J(0,Vt);i.bar([Fe,105,Me],[Fe,ae,Me],.22,.22,ft.white,13225168),i.bar([Fe,105,Me],[Fe,105+(ae-105)*.5,Me],.5,.5,ft.white,13225168),h.block(Fe-.35,Fe+.35,ae,ae+.7,Me-.35,Me+.35,ft.white)}const Dt=J(0,26.2+.95);if(V>-10){l.add(V>20?"banB":"banA",Dt[0],63,Dt[1],8.2,45,-j);for(const Vt of[-4.2,4.2])i.bar([Dt[0]+Vt,40.4,Dt[1]-.12],[Dt[0]+Vt,85.6,Dt[1]-.12],.16)}const It=J(0,26.2+.62);f("THE CENTAURUS",V<-10?"#ff5a3c":"#ffffff",15,2.4,It[0],101.4,It[1],-j,1.5);const Kt=J(-11.3-.6,10);f("THE CENTAURUS","#ffffff",16,2.5,Kt[0],103.6,Kt[1],-Math.PI/2-j,1.4)}s.occluders.push({x:V,z:C,r:28.6,h:88,p:new Float32Array([[-11.3,-20],[11.3,-20],[11.3,20],[-11.3,20]].flatMap(([$,J])=>tt($,J)))})}const A=nv(e),L=[2833234,6958895,3820085,13617336,1908516,8022602];for(const[V,C]of Object.entries(n))if(/Metro/.test(V)){const j=Math.min(...C.map(Z=>Z[0]))/10,vt=Math.max(...C.map(Z=>Z[0]))/10,R=vt-j,b=(A((j+vt)/2)[0]+A((j+vt)/2)[1])/2,P=2.3,T=5.2,I=Z=>j+R*Z,G=Si([[-.02,5.3],[.06,5.5],[.2,8.4],[.36,10.9],[.52,9.6],[.68,6.4],[.8,5.4],[1.02,5.3]]),tt=40,q=/PIMS/.test(V)?"PIMS":/Stock/.test(V)?"STOCK EXCHANGE":"KATCHERY";for(let Z=0;Z<tt;Z++){const st=-.02+1.04*Z/tt,U=-.02+1.04*(Z+1)/tt,nt=I(st),X=I(U),$=G(st),J=G(U);i.quad([nt,$,b-T],[nt,$,b+T],[X,J,b+T],[X,J,b-T],[0,1,0],ft.panel,0,T*2),i.quad([nt,$-.5,b-T],[nt,$-.5,b+T],[X,J-.5,b+T],[X,J-.5,b-T],[0,-1,0],ft.white,0,T*2,.2,.8);for(const Q of[-1,1])i.quad([nt,$-.72,b+Q*T],[X,J-.72,b+Q*T],[X,J+.14,b+Q*T],[nt,$+.14,b+Q*T],[0,0,Q],ft.red,nt-j+64,X-j+64,.1,.9),i.quad([nt,$-.72,b+Q*T],[X,J-.72,b+Q*T],[X,J-.72,b+Q*(T-.5)],[nt,$-.72,b+Q*(T-.5)],[0,-1,0],ft.red,nt-j+64,X-j+64,.1,.9),r.quad([nt,1,b+Q*P],[X,1,b+Q*P],[X,J-.5,b+Q*P],[nt,$-.5,b+Q*P],[0,0,Q]),Z%2&&a.bar([nt+.4,$-.56,b+Q*1.2],[X-.4,J-.56,b+Q*1.2],.22,.08),a.bar([nt,$-.78,b+Q*(T-.62)],[X,J-.78,b+Q*(T-.62)],.05)}i.block(j,vt,0,.92,b-P-.25,b+P+.25,ft.white,12104875),i.quad([j,.94,b-P],[j,.94,b+P],[vt,.94,b+P],[vt,.94,b-P],[0,1,0],ft.floor,0,P*2);const it=Math.round(R/5.9),ct=R/it;for(let Z=0;Z<=it;Z++){const st=j+Z*ct,U=G(Z/it);for(const nt of[-1,1])if(i.bar([st,.9,b+nt*P],[st,U-.4,b+nt*P],.24),i.bar([st,U-.9,b+nt*P],[st,U-.55,b+nt*(T-.2)],.16,.2),Z<it){const X=G((Z+1)/it);i.bar([st,3.5,b+nt*P],[st+ct,3.5,b+nt*P],.16),i.bar([st+ct/2,.9,b+nt*P],[st+ct/2,G((Z+.5)/it)-.5,b+nt*P],.08),Math.min(U,X)>6&&(i.bar([st,3.5,b+nt*P],[st+ct,X-.5,b+nt*P],.13),i.bar([st+ct,3.5,b+nt*P],[st,U-.5,b+nt*P],.13))}i.bar([st,U-.6,b-T+.2],[st,U-.6,b+T-.2],.14,.24)}for(let Z=0;Z<5;Z++){const st=vt-15+Z*4.4,U=6.6+Z*.75;for(const nt of[-1,1])i.bar([st,.4,b+nt*P],[st,U,b+nt*P],.3);if(i.bar([st,U,b-P-.15],[st,U,b+P+.15],.3),Z)for(const nt of[-1,1])i.bar([st-4.4,U-.75,b+nt*P],[st,U-.75,b+nt*P],.24)}for(let Z=0;Z<tt;Z++){const st=-.02+1.04*Z/tt,U=-.02+1.04*(Z+1)/tt,nt=I(st),X=I(U),$=G(st),J=G(U);for(const Q of[0,.5])i.bar([nt+(X-nt)*Q,$+(J-$)*Q+.05,b-T],[nt+(X-nt)*Q,$+(J-$)*Q+.05,b+T],.1,.12,ft.panel,13159631);for(const Q of[-3.9,-2.1,0,2.1,3.9])i.bar([nt,$-.58,b+Q],[X,J-.58,b+Q],.09,.14)}const ut=j+8,at=vt-17;for(const Z of[-1,1]){i.block(j,vt,.74,.86,Math.min(b+Z*(P+.25),b+Z*(P+.29)),Math.max(b+Z*(P+.25),b+Z*(P+.29)),ft.red);for(let st=.24;st<.7;st+=.24)i.block(j,vt,st,st+.03,Math.min(b+Z*(P+.25),b+Z*(P+.27)),Math.max(b+Z*(P+.25),b+Z*(P+.27)),ft.white,9276035);for(let st=ut;st<at;st+=8)i.quad([st,.955,b+Z*(P-.95)],[st,.955,b+Z*(P-.45)],[st+8,.955,b+Z*(P-.45)],[st+8,.955,b+Z*(P-.95)],[0,1,0],ft.tactile,0,.5);for(let st=0;st<6;st++){const U=j+R*(.17+st*.115),nt=b+Z*(P+.07);l.add(st%2?"doorB":"doorA",U,2.2,nt,2.1,2.5,Z>0?0:Math.PI),l.add(st%2?"doorB":"doorA",U,2.2,b+Z*(P-.07),2.1,2.5,Z>0?Math.PI:0);for(const X of[-1.12,1.12])i.bar([U+X,.94,nt],[U+X,3.6,nt],.16,.24,ft.white,11866653);i.bar([U-1.2,3.62,nt],[U+1.2,3.62,nt],.24,.26,ft.white,11866653),o.block(U-.9,U+.9,3.76,3.8,nt-.03,nt+.03,ft.white)}for(let st=0;st<Math.floor(R/14);st++)i.bar([j+5+st*14,4.6,b+Z*P],[j+5.35+st*14,4.45,b+Z*(P+.35)],.13,.13,ft.white,15330284)}i.quad([j-11,.02,b-1.5],[j-11,.02,b+1.5],[j,.94,b+1.5],[j,.94,b-1.5],[0,1,0],ft.paving,0,3);for(const Z of[-1,1])i.quad([j-11,0,b+Z*1.5],[j,0,b+Z*1.5],[j,.94,b+Z*1.5],[j-11,.02,b+Z*1.5],[0,0,Z],ft.white,0,1,0,1,12104875),u([j-11,.02,b+Z*1.42],[j,.94,b+Z*1.42],1,8);i.block(j+2,j+6,.94,3.4,b-1.2,b+1.2,ft.red),i.block(j+1.9,j+6.2,3.4,3.55,b-1.35,b+1.35,ft.white),i.block(j+6,j+6.35,1.9,2,b-1.1,b+1.1,ft.white),l.add("ticket",j+6.03,1.95,b-.62,.95,1.55,Math.PI/2),l.add("ticket",j+6.03,1.95,b+.62,.95,1.55,Math.PI/2),l.add("info",j+4,2.4,b+1.23,1.1,.8,0),l.add("info",j+4,2.4,b-1.23,1.1,.8,Math.PI);for(let Z=0;Z<5;Z++){const st=b-1.9+Z*.95;i.block(j+9.2,j+10.3,.94,1.92,st-.11,st+.11,ft.panel),i.block(j+9.2,j+10.3,1.92,1.97,st-.14,st+.14,ft.white,2237994),o.block(j+9.3,j+9.5,1.98,2,st-.05,st+.05,ft.white),Z<4&&i.bar([j+9.75,1.72,st+.12],[j+9.75,1.72,st+.62],.05,.05,ft.white,11866653)}const ht=(Z,st,U,nt,X,$=3.75)=>{l.two(Z,st,$,b+U,nt,X,Math.PI/2),i.bar([st,$+X/2+.03,b+U-nt/2],[st,$+X/2+.03,b+U+nt/2],.07);for(const J of[-.4,.4])i.bar([st,$+X/2,b+U+J*nt],[st,4.8,b+U+J*nt],.035)};for(let Z=0;Z<7;Z++){const st=j+15+Z*((at-j-18)/6.6);for(const U of[-1,1])for(let nt=0;nt<3;nt++)i.block(st,st+2.4,1.38,1.42,b+U*(.1+nt*.13)-.05,b+U*(.1+nt*.13)+.05,ft.panel,12765131);for(const U of[1.56,1.7,1.84])i.block(st,st+2.4,U,U+.09,b-.03,b+.03,ft.panel,12765131);for(const U of[.15,1.2,2.25])i.bar([st+U,.94,b],[st+U,1.93,b],.07),i.bar([st+U,1.36,b-.42],[st+U,1.36,b+.42],.06);if(Z%2===0){l.two(Z%4?"cam":"route",st+4.6,2.1,b,Z%4?2.1:3.4,Z%4?.98:.56);for(const U of[-1,1])i.bar([st+4.6+U*(Z%4?1.1:1.75),.94,b],[st+4.6+U*(Z%4?1.1:1.75),2.7,b],.09,.09,ft.white,5264730)}else l.two(Z%3?"poster":"poster2",st+4.3,2.05,b,1.15,1.64),i.block(st+3.68,st+4.92,.94,1.2,b-.09,b+.09,ft.white,5264730),i.bar([st+4.3,2.94,b-.1],[st+4.3,2.94,b+.1],1.3,.1,ft.white,5264730),i.block(st+5.4,st+5.8,.94,1.75,b-.2,b+.2,ft.white,3111494),i.block(st+5.36,st+5.84,1.75,1.82,b-.24,b+.24,ft.white,1842978)}for(const Z of[.24,.55])ht("sect",I(Z),-1.12,2.1,.32),ht("saddar",I(Z),1.12,2.1,.32);ht("led",I(.33),0,3.1,.39),ht("led",I(.62),0,3.1,.39,3.9),ht("clock",I(.44),0,.7,.7);const Tt=[9068356,8015928,10120527];for(let Z=0;Z<26;Z++){const st=j+R*(.17+Z%6*.115)+(y()-.5)*3.4,U=Z%2?1:-1,nt=b+U*(.75+y()*.75),X=.955,$=L[Math.floor(y()*6)],J=y()<.6,Q=.94+y()*.12,St=Tt[Z%3],Dt=y()*6.28,It=Math.cos(Dt)*.1,Kt=Math.sin(Dt)*.1,Vt=(Fe,Me,Bn=0)=>[st+It*Me-Kt*Bn,X+Fe*Q,nt+Kt*Me+It*Bn],ae=J?$:2303533;for(const Fe of[-.85,.85])i.bar(Vt(.06,Fe),Vt(.86,Fe*.9),.14,.15,ft.white,ae),i.bar(Vt(.03,Fe,-.4),Vt(.03,Fe,1.3),.09,.07,ft.white,1513498),i.bar(Vt(.82,Fe*2.35),Vt(1.38,Fe*2.1),.085,.095,ft.white,$),i.bar(Vt(.72,Fe*2.35),Vt(.83,Fe*2.35),.07,.07,ft.white,St);i.bar(Vt(J?.48:.82,0),Vt(1.12,0),J?.4:.33,J?.27:.23,ft.white,$),i.bar(Vt(1.1,0),Vt(1.43,0),.4,.23,ft.white,$),i.bar(Vt(1.42,0),Vt(1.52,0),.11,.11,ft.white,St),i.bar(Vt(1.5,0),Vt(1.72,0),.165,.19,ft.white,St),i.bar(Vt(1.66,0,-.1),Vt(1.76,0,-.1),.185,.2,ft.white,Z%5===0?15131352:1183244),Z%4===0&&i.bar(Vt(.95,0,-1.9),Vt(1.36,0,-1.9),.3,.15,ft.white,[2047866,9052208,2973500][Z%3])}{const Z=(U,nt)=>s.occluders.some(X=>{if(Math.hypot(X.x-U,X.z-nt)>X.r+1)return!1;let $=!1;const J=X.p,Q=J.length/2;for(let St=0,Dt=Q-1;St<Q;Dt=St++)J[St*2+1]>nt!=J[Dt*2+1]>nt&&U<(J[Dt*2]-J[St*2])*(nt-J[St*2+1])/(J[Dt*2+1]-J[St*2+1])+J[St*2]&&($=!$);return $}),st=U=>{for(let nt=13;nt<34;nt+=.5)for(const X of[0,10,-10,20,-20,32,-32]){const $=I(.45)+X,J=b+U*nt;let Q=!0;for(const St of[-4,0,4])for(const Dt of[-2.8,0,2.8])Q&&(s.onRoadExact($+St,J+Dt,.5)||Z($+St,J+Dt))&&(Q=!1);if(Q)return[$,J]}return null};for(const U of[-1,1]){const nt=st(U);if(!nt)continue;const[X,$]=nt,J=$-U*2,Q=$+U*2,St=U>0?Math.PI:0,Dt=(It,Kt)=>[Math.min(It,Kt),Math.max(It,Kt)];i.block(X-3.3,X+3.3,0,.16,...Dt(J-U*.6,Q),ft.paving);for(const It of[-3.1,-1,1,3.1])for(const Kt of[J,Q])i.bar([X+It,.16,Kt],[X+It,3,Kt],.18);for(const It of[-3.1,3.1])i.bar([X+It,1.6,J],[X+It,1.6,Q],.07),r.quad([X+It,.2,J],[X+It,.2,Q],[X+It,3,Q],[X+It,3,J],[Math.sign(It),0,0]);r.quad([X-3.1,.2,Q],[X+3.1,.2,Q],[X+3.1,3,Q],[X-3.1,3,Q],[0,0,U]);for(const It of[-2.05,2.05])r.quad([X+It-1.05,.2,J],[X+It+1.05,.2,J],[X+It+1.05,3,J],[X+It-1.05,3,J],[0,0,-U]);i.block(X-3.4,X+3.4,3,3.12,...Dt(J-U*.45,Q+U*.2),ft.white);for(const[It,Kt]of[[J-U*.46,-U],[Q+U*.22,U]])i.quad([X-3.5,3,It],[X+3.5,3,It],[X+3.5,3.72,It],[X-3.5,3.72,It],[0,0,Kt],ft.red,0,7);for(const It of[-1,1])i.quad([X+It*3.5,3,J-U*.46],[X+It*3.5,3,Q+U*.22],[X+It*3.5,3.72,Q+U*.22],[X+It*3.5,3.72,J-U*.46],[It,0,0],ft.red,0,4.6);i.quad([X-3.5,3.72,J-U*.46],[X+3.5,3.72,J-U*.46],[X+3.5,3.72,Q+U*.22],[X-3.5,3.72,Q+U*.22],[0,1,0],ft.panel),l.add(/PIMS/.test(q)?"p0":/STOCK/.test(q)?"p1":"p2",X,2.66,J-U*.16,4,.5,St),i.block(X-2.05,X+2.05,2.38,2.95,...Dt(J-U*.12,J),ft.white,1382428),a.block(X-2.6,X+2.6,2.9,2.96,...Dt($-.1,$+.1),ft.white),i.quad([X+.6,.17,J+U*.8],[X+.6,.17,Q-U*.4],[X+2.8,.17,Q-U*.4],[X+2.8,.17,J+U*.8],[0,1,0],ft.white,0,1,0,1,1053204);for(const It of[J+U*.8,Q-U*.4])u([X+.6,.16,It],[X+2.8,.16,It],1,2);for(let It=0;It<4;It++)i.block(X+.6+It*.3,X+.9+It*.3,.16,.18,...Dt(J+U*.85,Q-U*.45),ft.white,[11578016,8157039,4999492,2828582][It]);l.add("info",X-2.05,1.6,J-U*.05,1,.75,St),s.solid([[X-3.3,$-2],[X+3.3,$-2],[X+3.3,$+2],[X-3.3,$+2]],1,X,$)}}for(const Z of[-1,1]){const st=I(.36),U=9.1,nt=b+Z*(T+.12);i.block(st-13,st+13,U-1.15,U+1.05,Math.min(nt,nt-Z*.2),Math.max(nt,nt-Z*.2),ft.red,16777215),f(q+" METRO STATION","#ffffff",24,2.5,st,U-.05,nt+Z*.06,Z>0?0:Math.PI,1.3)}s.solid([[j,b-P-.2],[vt,b-P-.2],[vt,b+P+.2],[j,b+P+.2]],.9,(j+vt)/2,b)}const N=e.roads.filter(V=>V[0]===0&&!V[3]),F=e.roads.filter(V=>V[0]!==0&&V[0]!==8&&!V[3]),H=V=>[e.nodes[V*2]/10,e.nodes[V*2+1]/10],W=V=>new Float64Array(V.flatMap(C=>C[5].slice(1).flatMap((j,vt)=>[...H(C[5][vt]),...H(j),C[2]/20]))),k=W(N),Y=W(F),O=(V,C,j)=>{let vt=1e9;for(let R=0;R<V.length;R+=5){const b=V[R],P=V[R+1],T=V[R+2],I=V[R+3];if(Math.min(b,T)-C>24||C-Math.max(b,T)>24||Math.min(P,I)-j>24||j-Math.max(P,I)>24)continue;const G=T-b,tt=I-P,q=pe(((C-b)*G+(j-P)*tt)/(G*G+tt*tt||1));vt=Math.min(vt,Math.hypot(C-b-G*q,j-P-tt*q)-V[R+4])}return vt},K=new cs,et=[],lt=(V,C)=>{if(Math.abs(O(k,V,C))>2.2||O(Y,V,C)<7)return!1;for(let j=0;j<e.route.length;j+=2)if(Math.abs(e.route[j]/10-V)<5&&Math.abs(e.route[j+1]/10-C)<4.4)return!1;return!0};for(const V of[0,1])for(let C=-1690;C<1690;C+=4){if(C>-36&&C<780)continue;const j=b=>A(b)[V]+(V?1:-1)*4.05,vt=j(C),R=j(C+4);if(!(Math.abs(vt-R)>.7||!lt(C,vt)||!lt(C+4,R)||!lt(C+2,(vt+R)/2))){K.quad([C,.14,vt],[C+4,.14,R],[C+4,1.36,R],[C,1.36,vt],[0,0,V?1:-1]),s.wall([C,vt],[C+4,R]);for(const b of[1,3])et.push(C+b,j(C+b),Math.atan2(4,R-vt))}}s.extraKerbs(et);const gt=document.createElement("canvas");gt.width=512,gt.height=160;{const V=gt.getContext("2d");V.fillStyle="#fff",V.fillRect(0,12,512,9),V.fillRect(0,132,512,9),V.fillRect(0,0,14,160);for(let C=0;C<32;C++)V.fillRect(C*16+6,4,4,150)}const Et=new On(gt);Et.wrapS=zi,Et.anisotropy=8;{const V=K.geometry(),C=V.attributes.uv;for(let R=0;R<C.count;R++)C.setXY(R,R%4===1||R%4===2?1:0,R%4>1?1:0);const j=new en({color:723982,roughness:.5,metalness:.5,alphaMap:Et,transparent:!0,side:ke,depthWrite:!1});j.onBeforeCompile=R=>sn(R,!1);const vt=new he(V,j);vt.renderOrder=1,t.add(vt)}{const V=e.route,C=V.length/2,j=b=>[V[(b+C)%C*2]/10,V[(b+C)%C*2+1]/10],vt=[["Blue Area","The Centaurus"],["Faisal Mosque","Margalla Road"],["Zero Point","Rawalpindi"],["F-8 Markaz","PIMS"],["Aabpara","Red Zone"]];let R=0;for(let b=Math.floor(C*.03);b<C&&R<9;b+=Math.floor(C/9))for(let P=0;P<60;P++){const T=b+P*2,I=j(T-2),G=j(T+2),tt=Math.atan2(G[0]-I[0],G[1]-I[1]),[q,it]=j(T);if([-14,-8,8,14,20,26].some(ut=>Math.abs(Ki(Math.atan2(j(T+ut+2)[0]-j(T+ut-2)[0],j(T+ut+2)[1]-j(T+ut-2)[1]),tt))>.12))continue;let ct=!1;for(let ut=6;ut<13;ut+=.5){const at=q+Math.cos(tt)*ut,ht=it-Math.sin(tt)*ut;if(s.onRoadExact(at,ht,1.4))continue;const Tt=document.createElement("canvas");Tt.width=512,Tt.height=384;const Z=Tt.getContext("2d");Z.fillStyle="#0b5a38",Z.fillRect(0,0,512,384),Z.strokeStyle="#fff",Z.lineWidth=8,Z.strokeRect(14,14,484,356),Z.fillStyle="#fff",Z.font="700 58px Arial,sans-serif",Z.textBaseline="middle";const[st,U]=vt[R%5];Z.fillText(st,120,116,360),Z.fillText(U,120,268,360),Z.fillRect(40,190,432,5);for(const[Q,St]of[[116,1],[268,0]])Z.save(),Z.translate(68,Q),Z.rotate(St?0:-Math.PI/2),Z.beginPath(),Z.moveTo(0,-36),Z.lineTo(24,-6),Z.lineTo(8,-6),Z.lineTo(8,34),Z.lineTo(-8,34),Z.lineTo(-8,-6),Z.lineTo(-24,-6),Z.fill(),Z.restore();const nt=new On(Tt);nt.colorSpace=$e,nt.anisotropy=8;const X=new he(new on(3,2.25),new Qe({map:nt,color:new Xt(.62,.62,.62)}));X.position.set(at,3.5,ht),X.rotation.y=tt+Math.PI,t.add(X);const $=Math.sin(tt)*.08,J=Math.cos(tt)*.08;for(const Q of[-1.1,1.1])i.bar([at+Math.cos(tt)*Q+$,0,ht-Math.sin(tt)*Q+J],[at+Math.cos(tt)*Q+$,4.6,ht-Math.sin(tt)*Q+J],.1,.1,ft.panel,9080724);s.post(at,ht,.3),R++,ct=!0;break}if(ct)break}}const Ft=jx(),Gt=new en({map:Ft.map,emissiveMap:Ft.emissiveMap,emissive:16777215,emissiveIntensity:1.1,roughness:.6,metalness:.05,vertexColors:!0,envMapIntensity:.55});Gt.onBeforeCompile=V=>{sn(V,!1),V.fragmentShader=V.fragmentShader.replace("#include <roughnessmap_fragment>","float gz=step(vMapUv.y,.1875), roughnessFactor=mix(roughness,.08,gz);").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{ float up=exp(-max(vW.y,0.)*.16), cen=step(abs(vW.x-13.),110.)*step(abs(vW.z-9.),60.); totalEmissiveRadiance+=diffuseColor.rgb*(1.-gz)*(1.-uDay)*cen*(vec3(.16,.125,.08)*up+vec3(.05,.06,.085)); float hall=step(.9,vW.y)*step(vW.y,14.)*(1.-cen); totalEmissiveRadiance+=diffuseColor.rgb*(1.-gz)*(1.-uDay)*hall*step(.375,vMapUv.y)*(1.-step(.4375,vMapUv.y)*step(vMapUv.y,.5)*.6)*vec3(.3,.23,.14); }`)};const $t=(V,C)=>{const j=new he(V.geometry(),C);return j.frustumCulled=!1,t.add(j),j};Gt.shadowSide=ke;for(const V of ev(i.geometry())){const C=new he(V,Gt);C.castShadow=C.receiveShadow=!0,t.add(C)}const mt=new Qe,yt=new Qe({vertexColors:!0}),At=new Qe,Wt=tv(),Qt=new en({map:Wt,emissiveMap:Wt,emissive:16777215,roughness:.55});Qt.onBeforeCompile=V=>sn(V,!1),$t(o,mt),$t(a,yt),$t(h,At);{const V=new he(l.geometry(),Qt);V.frustumCulled=!1,V.receiveShadow=!0,t.add(V)}const oe=new en({color:10470596,roughness:.04,metalness:0,transparent:!0,opacity:.16,side:ke,depthWrite:!1,envMapIntensity:1.2});$t(r,oe).renderOrder=2;const le=new cs,ue=new cs,bt=new Vh,Pt=790291;for(const[V,C]of[[.5,9.1],[-9.1,-.5]]){le.block(V,C,.45,1.55,-1.25,1.25,ft.white,12586264),le.block(V,C,1.55,2.62,-1.22,1.22,ft.white,Pt),le.block(V,C,2.62,3.05,-1.25,1.25,ft.white,12586264),le.block(V+.4,C-.4,3.05,3.2,-.9,.9,ft.white,13158596);for(let j=0;j<6;j++)for(const vt of[-1,1]){const R=V+.35+j*1.42;ue.quad([R,1.68,vt*1.235],[R+1.25,1.68,vt*1.235],[R+1.25,2.5,vt*1.235],[R,2.5,vt*1.235],[0,0,vt],ft.white,0,1,0,1,9071429)}}le.block(-.5,.5,.6,2.95,-1.12,1.12,ft.white,5593180);for(const V of[7,2.1,-6.6])for(const C of[-1,1])le.disc(V,.47,C*1,C*1.29,.47,723982);for(const V of[-1,1])ue.block(9.1,9.14,.75,.98,V*.85-.2,V*.85+.2,ft.white,16777215),ue.block(-9.14,-9.1,.8,1.1,V*.95-.12,V*.95+.12,ft.white,16714250);ue.quad([9.12,2.66,-.8],[9.12,2.66,.8],[9.12,2.94,.8],[9.12,2.94,-.8],[1,0,0],ft.white,0,1,0,1,16747034);{for(const V of[7,2.1,-6.6])for(const C of[-1,1])le.block(V-.68,V+.68,.42,1.1,C*1.24-.015,C*1.24+.015,ft.white,1053204),le.disc(V,.47,C*1.27,C*1.305,.27,10133669),le.disc(V,.47,C*1.28,C*1.33,.1,3817026);for(const[V,C]of[[.5,9.1],[-9.1,-.5]]){for(const j of[-1,1]){le.block(V,C,.42,.5,j*1.25-.02,j*1.25+.02,ft.white,1776928),le.block(V,C,1.42,1.5,j*1.255-.01,j*1.255+.01,ft.white,15790057);for(const vt of[2.9,5.75]){const R=V+vt;le.block(R,R+1.24,.5,2.6,j*1.245-.02,j*1.245+.02,ft.white,1316892);for(const b of[0,.6,1.2])le.block(R+b,R+b+.05,.5,2.6,j*1.27-.01,j*1.27+.01,ft.white,12172736);ue.block(R+.1,R+.55,1.2,2.45,j*1.27-.005,j*1.27+.005,ft.white,9071429),ue.block(R+.7,R+1.15,1.2,2.45,j*1.27-.005,j*1.27+.005,ft.white,9071429)}}for(const j of[1.6,5.4])le.block(V+j,V+j+1.9,3.2,3.46,-.75,.75,ft.white,14343387),le.block(V+j+.3,V+j+1.6,3.46,3.49,-.5,.5,ft.louvre)}for(let V=0;V<6;V++)le.block(-.46+V*.17,-.39+V*.17,.5,3.05,-1.2,1.2,ft.white,2895667);le.block(9.08,9.13,1.25,2.6,-1.12,1.12,ft.white,724497),le.block(9.08,9.2,.4,.68,-1.22,1.22,ft.white,2237737),le.block(-9.13,-9.08,1.7,2.55,-1,1,ft.white,724497);for(const V of[-1,1])le.bar([9,2.5,V*1.25],[9.35,2.45,V*1.5],.05,.05,ft.white,1382170),le.block(9.28,9.36,1.95,2.45,V*1.5-.11,V*1.5+.11,ft.white,1382170),le.bar([9.15,1.28,V*.5],[9.15,1.85,V*.14],.03,.03,ft.white,329223);for(const[V,C]of[[6.6,0],[-5.4,0]])for(const j of[-1,1])bt.add("bus",V-.6,1,j*1.285,5,.62,j>0?C:Math.PI);bt.add("front",9.16,2.8,0,2,.34,Math.PI/2),bt.add("front",-9.14,2.8,0,1.6,.27,-Math.PI/2)}const Rt=le.geometry(),kt=ue.geometry(),Bt=new en({map:Ft.map,vertexColors:!0,roughness:.3,metalness:.15}),Ot=new Qe({vertexColors:!0}),jt=bt.geometry(),ie=V=>{Gt.emissiveIntensity=V?.07:1.1,Qt.emissiveIntensity=V?.1:.85,mt.color.set(6269183).multiplyScalar(V?.45:1.7),yt.color.setRGB(1.7,1.3,.8).multiplyScalar(V?.5:1),At.color.setRGB(7,.3,.15).multiplyScalar(V?.12:1),V?Ot.color.setRGB(.09,.13,.2):Ot.color.setScalar(1.6);for(const C of c)C.color.setScalar(C.userData.k*(V?.72:1))};ie(!1),s.dayHooks.push(ie),Bt.onBeforeCompile=V=>sn(V,!0);for(let V=0;V<5;V++){const C=new he(Rt,Bt);C.castShadow=C.receiveShadow=!0,C.add(new he(kt,Ot),new he(jt,Qt)),C.userData={x:-1400+V*620,d:V%2?1:-1},t.add(C),s.buses.push(C)}s.moveBuses=V=>{for(const C of s.buses){const j=C.userData;j.x+=j.d*13*V,Math.abs(j.x)>1700&&(j.d*=-1);const vt=R=>A(R)[j.d>0?0:1];C.position.set(j.x,Mi(j.x),vt(j.x)),C.rotation.set(0,(j.d>0?0:Math.PI)-Math.atan2(vt(j.x+6)-vt(j.x-6),12),Math.atan((Mi(j.x+4)-Mi(j.x-4))/8)*j.d)}}}const sv=4,Jo=9,Hh=13.5,En=(s=0,t=0,e=0)=>new B(s,t,e);function rv(){const e=document.createElement("canvas");e.width=e.height=1024;const n=e.getContext("2d"),i=pn(41);n.lineCap="round",["58,82,30","66,84,44","78,96,62","46,68,28"].forEach((u,f)=>{n.fillStyle=`rgba(${u},.006)`,n.fillRect(f%2*512,(f>>1)*512,512,512)});const a=(u,f,d,p,x,m,g)=>{n.save(),n.translate(u,f),n.rotate(d),n.fillStyle=m,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(p*.25,-x,p*.7,-x*.85,p,0),n.bezierCurveTo(p*.7,x*.85,p*.25,x,0,0),n.fill(),n.strokeStyle=g,n.lineWidth=1,n.beginPath(),n.moveTo(0,0),n.lineTo(p*.92,0),n.stroke(),n.restore()},o=(u,f,d,p)=>`rgb(${Math.min(255,u*p)|0},${Math.min(255,f*p)|0},${Math.min(255,d*p)|0})`,l=(u,f)=>{n.save(),n.beginPath(),n.rect(u%2*512+6,(u>>1)*512+6,500,500),n.clip(),n.translate(u%2*512+512/2,(u>>1)*512+512/2),f(),n.restore()},h=(u,f,d,p,x=3)=>{for(let m=0;m<u;m++){let g=m/u*6.283+(i()-.5)*.7,M=0,_=0;const v=f*(.72+i()*.28);for(let w=0;w<v;w+=p){const S=M+Math.cos(g)*p,E=_+Math.sin(g)*p;n.strokeStyle="#54452f",n.lineWidth=Math.max(1,x*(1-w/v)),n.beginPath(),n.moveTo(M,_),n.lineTo(S,E),n.stroke(),M=S,_=E,g+=(i()-.5)*.34,d(M,_,g,w/v)}}};l(0,()=>{for(const u of[.62,.86,1.12])h(12,232,(f,d,p,x)=>{if(!(x<.12)){for(const m of[-1,1])if(i()<.86){const g=u*(.8+i()*.42);a(f,d,p+m*(.55+i()*.75),21+i()*12,6+i()*3,o(78+i()*18,96,46,g),o(112,126,78,g))}}},10)}),l(1,()=>{for(const u of[.7,1])h(10,220,(f,d,p,x)=>{if(!(x<.15))for(const m of[-1,1]){const g=p+m*(.85+i()*.3),M=40+i()*16,_=u*(.85+i()*.35);for(let v=5;v<M;v+=5.5)for(const w of[-1,1])a(f+Math.cos(g)*v,d+Math.sin(g)*v,g+w*1.05,10.5,2.6,o(74,98,46,_),o(90,112,60,_))}},24);for(let u=0;u<330;u++){const f=i()*6.283,d=40+Math.sqrt(i())*180,p=.75+i()*.55,x=Math.cos(f)*d+(i()-.5)*30,m=Math.sin(f)*d+(i()-.5)*30;n.fillStyle=o(126,98,186,p),n.beginPath(),n.ellipse(x,m,7+i()*5,4.5+i()*2.5,i()*3,0,7),n.fill()}}),l(2,()=>{for(const u of[.72,.95,1.15])h(9,200,(f,d,p,x)=>{if(!(x<.12)){for(const m of[-1,1])if(i()<.75){const g=u*(.8+i()*.4);a(f,d,xe(p+m*.7,Math.PI/2,.62)+(i()-.5)*.5,48+i()*26,5+i()*2,o(84,104,66,g),o(128,140,98,g))}}},17,2.4)}),l(3,()=>{for(const u of[.7,1.15])h(7,178,(f,d,p,x)=>{if(!(x<.3))for(let m=0;m<7;m++){const g=p+(i()-.5)*1.9,M=44+i()*30,_=u*(.75+i()*.5);n.strokeStyle=o(78,98,50,_),n.lineWidth=2.1,n.beginPath(),n.moveTo(f,d),n.quadraticCurveTo(f+Math.cos(g)*M*.6,d+Math.sin(g)*M*.6,f+Math.cos(g)*M,d+Math.sin(g)*M+5),n.stroke()}},14)});const c=new On(e);return c.colorSpace=$e,c.anisotropy=4,c.flipY=!1,c}class Mc{p=[];n=[];u=[];c=[];i=[];r;mid=En();rad=1;constructor(t){this.r=pn(t)}tube(t,e,n,i,r){const a=this.p.length/3,o=En(),l=En(),h=En();t.forEach((c,u)=>{o.subVectors(t[Math.min(u+1,t.length-1)],t[Math.max(u-1,0)]).normalize(),l.set(o.y,-o.x,.13).cross(o).normalize(),h.crossVectors(o,l);const f=xe(e,n,u/(t.length-1))*(u===0&&e>.12?1.45:1);for(let d=0;d<=i;d++){const p=d/i*6.2832,x=l.x*Math.cos(p)+h.x*Math.sin(p),m=l.y*Math.cos(p)+h.y*Math.sin(p),g=l.z*Math.cos(p)+h.z*Math.sin(p);this.p.push(c.x+x*f,c.y+m*f,c.z+g*f),this.n.push(x,m,g),this.u.push(-1,.5),this.c.push(...r)}});for(let c=0;c<t.length-1;c++)for(let u=0;u<i;u++){const f=a+c*(i+1)+u,d=f+i+1;this.i.push(f,f+1,d,f+1,d+1,d)}}limb(t,e,n,i,r,a,o,l,h){const c=[t.clone()],u=e.clone().normalize(),f=t.clone();for(let d=0;d<r;d++)u.x+=(this.r()-.5)*.36,u.z+=(this.r()-.5)*.36,u.y+=i,u.normalize(),f.addScaledVector(u,n/r),c.push(f.clone());return this.tube(c,a,o,l,h),c}tuft(t,e,n,i,r=0){const a=En(),o=En(),l=En();for(let h=0;h<n;h++){l.set(this.r()-.5,(this.r()-.5)*.9+(h===0?.9:0),this.r()-.5).normalize(),a.set(this.r()-.5,r?0:(this.r()-.5)*.6,this.r()-.5).normalize(),o.crossVectors(l,a).normalize(),r&&Math.abs(o.y)<.6&&o.set(o.x*.3,-1,o.z*.3).normalize(),a.crossVectors(o,l).normalize(),r&&o.y>0&&o.negate();const c=e*(.85+this.r()*.35)*.5,u=t.clone().add(En((this.r()-.5)*e*.5,(this.r()-.5)*e*.4,(this.r()-.5)*e*.5)),f=this.p.length/3,d=i%2*.5,p=(i>>1)*.5;for(const[x,m]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const g=u.clone().addScaledVector(a,x*c).addScaledVector(o,m*c);this.p.push(g.x,g.y,g.z);const M=g.clone().sub(this.mid),_=Math.min(1,M.length()/this.rad);M.y=M.y*1.1+.35*this.rad,M.normalize(),this.n.push(M.x,M.y,M.z),this.u.push(d+(x+1)*.25,p+(m+1)*.25);const v=xe(.3,1.08,_*_)*xe(.72,1.08,Math.min(1,Math.max(0,(g.y-this.mid.y)/this.rad/2+.5)));this.c.push(v,v,v)}this.i.push(f,f+1,f+2,f,f+2,f+3)}}geometry(){const t=new Ce;return t.setAttribute("position",new se(this.p,3)),t.setAttribute("normal",new se(this.n,3)),t.setAttribute("uv",new se(this.u,2)),t.setAttribute("color",new se(this.c,3)),t.setIndex(this.i),t}}function Qo(s,t,e){const n=new Mc(s),i=n.r;n.mid.set(0,xe(e.fork,e.h,.52),0),n.rad=(e.h-e.fork)*.55;const r=n.limb(En(0,-.15,0),En((i()-.5)*.12,1,(i()-.5)*.12),e.h*.72,.12,6,.24,.07,7,e.bark),a=[r[6],r[5]];for(let o=0;o<e.limbs;o++){const l=(o+.5)/e.limbs,h=xe(e.fork/(e.h*.72),.95,l)*6,c=r[Math.floor(h)],u=r[Math.min(6,Math.floor(h)+1)],f=c.clone().lerp(u,h%1),d=o*2.4+i()*.5,p=e.spread*Math.sin(Math.PI*xe(.36,.9,l))*(.85+i()*.3),x=n.limb(f,En(Math.cos(d),e.rise+l*.7,Math.sin(d)),p,.05,4,.1*(1.15-l*.6),.025,5,e.bark);a.push(x[4],x[3]);for(let m=1;m<4;m++){const g=d+(m%2?1:-1)*(.7+i()*.5),M=n.limb(x[m],En(Math.cos(g),.35+i()*.4,Math.sin(g)),p*(.5-m*.06),.03,2,.035,.012,3,e.bark);a.push(M[2]),m<3&&a.push(M[1])}}for(const o of a)n.tuft(o,e.tuft,e.cards,t,e.droop);return n.geometry()}function av(){const s=new Mc(77),t=s.r,e=[.2,.115,.075],n=12.2;s.mid.set(0,8,0),s.rad=4.6;const i=s.limb(En(0,-.15,0),En(.03,1,.02),n-.5,.3,8,.24,.05,7,e);for(let r=0;r<21;r++){const a=r/20,o=xe(.3,.985,a)*8,l=i[Math.floor(o)].clone().lerp(i[Math.min(8,Math.floor(o)+1)],o%1),h=r*2.4+t()*.6,c=xe(2.6,.55,a**.85)*(.75+t()*.4),u=s.limb(l,En(Math.cos(h),xe(.05,.75,a),Math.sin(h)),c,.09,3,.055,.02,4,e);if(s.tuft(u[3],1.45,3,3),c>1.1&&s.tuft(u[2],1.3,2,3),c>1.8){const f=h+(r%2?.8:-.8);s.tuft(s.limb(u[1],En(Math.cos(f),.3,Math.sin(f)),c*.45,.05,2,.03,.015,3,e)[2],1.25,2,3)}}return s.tuft(i[8],1.2,3,3),s.geometry()}const ov="float lh(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); } float lv(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(lh(i),lh(i+vec3(1,0,0)),f.x),mix(lh(i+vec3(0,1,0)),lh(i+vec3(1,1,0)),f.x),f.y),mix(mix(lh(i+vec3(0,0,1)),lh(i+vec3(1,0,1)),f.x),mix(lh(i+vec3(0,1,1)),lh(i+vec3(1,1,1)),f.x),f.y),f.z); }";function lv(s,t,e,n,i){const r=rv(),a=[Qo(5,0,{h:8.2,spread:3.3,fork:2.3,limbs:9,tuft:1.75,cards:3,bark:[.13,.1,.075],rise:.35}),Qo(9,1,{h:8,spread:3.5,fork:2.5,limbs:8,tuft:1.8,cards:3,bark:[.17,.14,.11],rise:.4}),Qo(14,2,{h:12.4,spread:2.5,fork:4.6,limbs:9,tuft:1.8,cards:3,bark:[.42,.37,.31],droop:1,rise:.75}),av()],o=new en({map:r,alphaTest:.4,side:ke,vertexColors:!0,roughness:.9,envMapIntensity:0});o.onBeforeCompile=g=>{sn(g,!1),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
varying float vTn; varying vec3 vPet; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING_COLOR
        vPet=instanceColor.rgb; vColor.rgb=color.rgb;
      #else
        vPet=vec3(.56,.4,.86);
      #endif
      vTn=.78+.44*fract(instanceMatrix[3].x*.371+instanceMatrix[3].z*.713); { float ph=instanceMatrix[3].x*.13+instanceMatrix[3].z*.17, k=position.y*.0045; transformed.xz+=vec2(sin(uTime*1.1+ph+position.y*.3),cos(uTime*.9+ph))*k*position.y*.35; if(uv.x>=0.) transformed+=vec3(sin(uTime*2.9+position.z*4.+ph),sin(uTime*3.7+position.x*5.+ph),cos(uTime*2.5+position.y*4.))*.022; }`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying float vTn; varying vec3 vPet; `+ov).replace("#include <map_fragment>","bool bark=vMapUv.x<0.; if(!bark){ vec4 s=texture2D(map,vMapUv); vec2 px=fwidth(vMapUv)*1024.; s.a*=1.+max(0.,log2(min(px.x,px.y)))*.4; float pt=smoothstep(.0,.05,s.b-s.g); diffuseColor.a*=s.a; vec3 sh=diffuseColor.rgb; diffuseColor.rgb*=s.rgb; diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.6,.1))),diffuseColor.rgb,.8)*mix(vec3(1.),vec3(1.2,1.,.75),(vTn-.78)*2.)*vTn*(1.+.6*uDay); diffuseColor.rgb=mix(diffuseColor.rgb,vPet*sh*(.3+s.b*1.6)*(1.+.3*uDay),pt); } else { vec3 q=vec3(vW.x*7.,vW.y*1.6,vW.z*7.); diffuseColor.rgb*=.45+1.1*(lv(q)*.6+lv(q*2.7)*.4); }").replace("float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;","float faceDirection=1.;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      if(!bark){ vec3 Lv=directionalLights[0].direction; float th=pow(clamp(dot(-geometryViewDir,Lv),0.,1.),3.)*.9+.3*clamp(.4-dot(normal,Lv),0.,1.); reflectedLight.directDiffuse+=directionalLights[0].color*diffuseColor.rgb*vec3(1.1,1.05,.62)*th*.22*uDay; }`)};const l=a.map(g=>{const M=new cn(g,o,260);return M.count=0,M.frustumCulled=!1,M.castShadow=M.receiveShadow=!0,t.add(M),M}),h=new bn(1024,384,{samples:4,generateMipmaps:!0,minFilter:oi}),c=new pr,u=new _r(0,Jo*sv,Hh-.3,-.3,.1,60),f=new Qe({map:r,alphaTest:.35,side:ke,vertexColors:!0});f.onBeforeCompile=g=>{g.fragmentShader=g.fragmentShader.replace("#include <map_fragment>","if(vMapUv.x>=0.) diffuseColor*=texture2D(map,vMapUv); else diffuseColor.a=1.;")},u.position.z=30,a.forEach((g,M)=>{const _=new he(g,f);_.position.x=Jo*(M+.5),c.add(_)});{const g=s.getClearColor(new Xt),M=s.getClearAlpha();s.setClearColor(2898454,0),s.setRenderTarget(h),s.clear(),s.render(c,u),s.setRenderTarget(null),s.setClearColor(g,M)}const d=new on(1,1).translate(0,.5,0),p=new bi(new Float32Array(e),1);d.setAttribute("aKind",p);const x=new Ve({uniforms:{...yn,tImp:{value:h.texture},uLod:{value:85},fogColor:n,fogD:i,uSn:{value:Xr}},vertexShader:`attribute float aKind; varying vec2 vU; varying vec3 vP,vNn; varying float vD,vTn; uniform float uLod; void main(){ vec3 c=instanceMatrix[3].xyz; float s=length(instanceMatrix[0].xyz); vec3 d=cameraPosition-c; vD=length(d); vec3 f=normalize(vec3(d.x,0.,d.z)), r=vec3(f.z,0.,-f.x); float flip=step(.5,fract(c.x*.77+c.z*.31))*2.-1.; vP=c; vTn=.78+.44*fract(c.x*.371+c.z*.713); vU=vec2((aKind+.5+position.x*flip*.985)/4.,position.y); vNn=r*position.x*2.1+f*.6+vec3(0.,(position.y-.45)*1.4,0.); vec3 w=c+r*position.x*${Jo.toFixed(2)}*s+vec3(0.,(position.y*${Hh.toFixed(2)}-.3)*s,0.); if(vD<uLod||vD>1100.) w=vec3(0.,-99.,0.); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:"uniform sampler2D uBake; uniform vec4 uBakeRect; uniform float uBakeOn,uDay; varying vec2 vU; varying vec3 vP,vNn; varying float vD,vTn; uniform sampler2D tImp; uniform vec3 fogColor,uSn; uniform float fogD; void main(){ vec4 t=texture2D(tImp,vU); float al=t.a*(1.+max(0.,vD-120.)*.0016); if(al<.4) discard; vec3 a=t.rgb/max(t.a,.45); a=mix(vec3(dot(a,vec3(.3,.6,.1))),a,.8)*mix(vec3(1.),vec3(1.2,1.,.75),(vTn-.78)*2.)*vTn*1.15; vec3 n=normalize(vNn); float nl=max(dot(n,uSn),0.); vec3 day=a*(vec3(1.,.93,.82)*3.5*(nl*.75+.12)/3.1416*1.35+mix(vec3(.6,.55,.47),vec3(.75,.85,1.),n.y*.5+.5)*.55); vec3 night=a*(vec3(.16,.2,.34)+vec3(1.,.66,.34)*texture2D(uBake,(vP.xz-uBakeRect.xy)*uBakeRect.zw).r*uBakeOn*(1.4-vU.y)*1.1); vec3 c=mix(night,day,uDay); float f=1.-exp(-vD*vD*fogD*fogD); gl_FragColor=vec4(mix(c,fogColor,f),1.); }"}),m=new cn(d,x,e);return m.frustumCulled=!1,t.add(m),{near:l,far:m,kind:p,mat:o}}const cv=(s,t,e)=>{const n=(a,o)=>{const l=Math.sin(a*127.1+o*311.7)*43758.5;return l-Math.floor(l)},i=n(e,3)<.22,r=i?n(e,9):n(Math.floor(s/150),Math.floor(t/90));return r<.5?0:r<.66?1:r<.8?2:3};function hv(){return[0,1].map(s=>{const t=new Mc(31+s),e=t.r;t.mid.set(0,.35,0),t.rad=1;for(let n=0;n<3;n++){const i=n*2.1;t.limb(En(0,-.05,0),En(Math.cos(i)*.7,1,Math.sin(i)*.7),.6,0,2,.03,.012,3,[.13,.1,.07])}for(let n=0;n<9;n++){const i=n*2.4,r=n<6?.42:.12;t.tuft(En(Math.cos(i)*r,.32+n/9*.55+e()*.1,Math.sin(i)*r),.78,2,s)}return t.geometry()})}class Gh{constructor(t,e,n,i,r=!0){this.w=t,this.mesh=e,this.far=n,this.cap=i,e.frustumCulled=!1,e.count=0,e.castShadow=r,e.receiveShadow=!0,t.scene.add(e)}w;mesh;far;cap;cells=new Map;n=0;shown=0;m=new ge;q=new hi;s=new B;p=new B;up=new B(0,1,0);c=new Xt;add(t,e,n,i,r=16777215,a=1){const o=this.w.key(t,e,64);let l=this.cells.get(o);l||this.cells.set(o,l=[]),l.push(t,e,n,i,r,a),this.n++}update(t,e){let n=0;const i=Math.ceil(this.far/64),r=this.mesh;for(let a=0;a<=i;a++)for(let o=-a;o<=a;o++)for(let l=-a;l<=a;l++){if(Math.max(Math.abs(o),Math.abs(l))!==a)continue;const h=this.cells.get(this.w.key(t+o*64,e+l*64,64));if(h)for(let c=0;c<h.length;c+=6){const u=Math.hypot(h[c]-t,h[c+1]-e);if(u>this.far||n>=this.cap)continue;const f=h[c+3]*pe((this.far-u)/14);this.s.set(f*h[c+5],f,f),r.setMatrixAt(n,this.m.compose(this.p.set(h[c],0,h[c+1]),this.q.setFromAxisAngle(this.up,h[c+2]),this.s)),r.instanceColor&&r.setColorAt(n,this.c.setHex(h[c+4])),n++}}r.count=this.shown=n,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0)}}const Ri=(s,t,e=-1,n=-1)=>{const i=new Xt(t),r=s.attributes.position.count,a=new Float32Array(r*3);for(let o=0;o<r;o++)a.set([i.r,i.g,i.b],o*3);if(s.setAttribute("color",new Be(a,3)),e<0){const o=s.attributes.uv;for(let l=0;l<o.count;l++)o.setXY(l,e,n)}return s},fn=(s,t,e,n,i,r,a,o=0)=>Ri(new Un(s,t,e).rotateY(o).translate(n,i,r),a),gi=(s,t,e,n,i,r,a,o=8)=>Ri(new hn(t,s,e,o).translate(n,i+e/2,r),a);function uv(){const s=document.createElement("canvas");s.width=1024,s.height=1024;const t=s.getContext("2d"),e=pn(4),n="Arial, sans-serif",i=(l,h)=>{t.save(),t.translate(l%2*512,(l>>1)*256),t.beginPath(),t.rect(0,0,512,256),t.clip(),h(),t.restore()},r=(l,h)=>{const c=t.createLinearGradient(0,0,512,256);c.addColorStop(0,l),c.addColorStop(1,h),t.fillStyle=c,t.fillRect(0,0,512,256)},a=(l,h,c,u,f,d=800,p="left")=>{t.fillStyle=f,t.font=`${d} ${u}px ${n}`,t.textAlign=p,t.fillText(l,h,c,490-(p==="left"?h:0))};i(0,()=>{r("#0d1b2f","#3a1020"),t.fillStyle="#d51d27",t.beginPath(),t.moveTo(210,200),t.bezierCurveTo(230,160,280,156,320,132),t.bezierCurveTo(370,108,420,122,450,152),t.bezierCurveTo(490,160,500,176,498,200),t.fill(),t.fillStyle="#0a0d12";for(const l of[270,440])t.beginPath(),t.arc(l,200,22,0,7),t.fill();a("SATTI MOTORS",28,66,44,"#fff"),a("Own the avenue",30,104,26,"#ffbe4a",600)}),i(1,()=>{r("#f6e7c4","#e0a350"),t.fillStyle="#6b2f14",t.beginPath(),t.ellipse(400,160,74,52,0,0,Math.PI),t.fill(),t.fillStyle="#b5652a",t.beginPath(),t.ellipse(400,160,74,16,0,0,7),t.fill(),t.strokeStyle="rgba(255,255,255,.7)",t.lineWidth=6;for(const l of[375,400,425])t.beginPath(),t.moveTo(l,130),t.bezierCurveTo(l-18,100,l+18,84,l,50),t.stroke();a("PAHAR CHAI",28,92,52,"#7a1f12"),a("Strong like the hills",30,132,26,"#5a3a1a",600)}),i(2,()=>{r("#0b6b4a","#0a3d5c");for(let l=0;l<5;l++)t.strokeStyle=`rgba(255,255,255,${.7-l*.12})`,t.lineWidth=9,t.beginPath(),t.arc(404,190,24+l*26,Math.PI*1.2,Math.PI*1.8),t.stroke();a("BADAL MOBILE",28,82,46,"#fff"),a("Signal on every hill",30,122,26,"#a8f0cf",600),a("Unlimited weekend",30,214,24,"#ffd84d",700)}),i(3,()=>{r("#ffffff","#dfe7ef"),["#d6322b","#e9a51d","#2b8a4b","#1f5fae","#7a3f9c"].forEach((l,h)=>{t.fillStyle=l,t.fillRect(322+h*38,40,34,176-h*14)}),a("DHANAK PAINTS",26,92,42,"#16202c"),a("A colour for every wall",28,130,24,"#46525f",600)}),i(4,()=>{r("#7a1f3d","#c2571f");for(let l=0;l<9;l++)t.fillStyle=l%2?"#e8b45a":"#d99a3c",t.beginPath(),t.arc(330+l%3*62,80+Math.floor(l/3)*56,25,0,7),t.fill();a("CHAND BISCUIT",26,96,42,"#fff"),a("One more, please",28,134,26,"#ffe0a3",600)}),i(5,()=>{r("#1c2a3a","#4b6b7f");for(let l=0;l<13;l++){const h=50+e()*130;t.fillStyle=`rgba(230,238,245,${.25+e()*.5})`,t.fillRect(230+l*21,230-h,18,h)}a("MARGALLA HEIGHTS",24,58,40,"#fff"),a("Flats with a hill view",26,94,24,"#bfe0f2",600)}),i(6,()=>{r("#0a3f24","#0f6b3c"),t.fillStyle="#fff",t.beginPath(),t.arc(410,128,66,0,7),t.fill(),t.fillStyle="#0d5932",t.beginPath(),t.arc(432,112,56,0,7),t.fill(),a("KEEP ISLAMABAD",26,96,42,"#fff"),a("CLEAN AND GREEN",26,142,38,"#ffd84d")}),i(7,()=>{r("#ffcf24","#ff9d1c"),t.fillStyle="#1a1a1a",t.fillRect(0,206,512,50),t.fillStyle="#ffcf24";for(let l=0;l<512;l+=64)t.fillRect(l,228,36,6);a("DRIVE SLOW",256,104,66,"#1a1a1a",800,"center"),a("Somebody is waiting at home",256,154,28,"#1a1a1a",600,"center")});const o=new On(s);return o.colorSpace=$e,o.anisotropy=8,o}function fv(s,t,e){const{map:n,scene:i}=s,r=n.nodes,a=pn(88),o=s.occAt,l=T=>[r[T*2]/10,r[T*2+1]/10],h=ks,c=t.image,u=document.createElement("canvas");u.width=1875,u.height=1075;const f=u.getContext("2d",{willReadFrequently:!0});f.drawImage(c,0,0,1875,1075);const d=f.getImageData(0,0,1875,1075).data,p=n.bounds,x=(T,I)=>{const G=Math.floor((T-p.x0)/(p.x1-p.x0)*1875),tt=Math.floor((I-p.z0)/(p.z1-p.z0)*1075);return G>=0&&tt>=0&&G<1875&&tt<1075&&d[(tt*1875+G)*4+2]>128},m=Object.entries(n.landmark).filter(([T])=>/Metro/.test(T)).map(([,T])=>[Math.min(...T.map(I=>I[0]))/10-14,Math.max(...T.map(I=>I[0]))/10+14,Math.min(...T.map(I=>I[1]))/10-3,Math.max(...T.map(I=>I[1]))/10+3]),g=(T,I)=>T>-114&&T<130&&I>-44&&I<90||T>Ke.x0-4&&T<Ke.x1+4&&I>Ke.z0-2&&I<Ke.z1+2||m.some(G=>T>G[0]&&T<G[1]&&I>G[2]&&I<G[3]),M=(T,I,G,tt=!0)=>{if(g(T,I))return!1;for(const[q,it]of[[0,0],[G,0],[-G,0],[0,G],[0,-G]]){const ct=o(T+q,I+it);if(ct!==0&&!(tt&&ct===5))return!1}return!0},_=(T,I,G)=>n.roads.forEach((tt,q)=>{if(tt[3]||!T(tt[0]))return;let it=0,ct=I/2,ut=0;for(let at=1;at<tt[5].length;at++){const[ht,Tt]=l(tt[5][at-1]),[Z,st]=l(tt[5][at]);ut+=Math.hypot(Z-ht,st-Tt)}for(let at=1;at<tt[5].length;at++){const[ht,Tt]=l(tt[5][at-1]),[Z,st]=l(tt[5][at]),U=Math.hypot(Z-ht,st-Tt)||1;for(;ct<it+U;ct+=I){const nt=(ct-it)/U;G(ht+(Z-ht)*nt,Tt+(st-Tt)*nt,(Z-ht)/U,(st-Tt)/U,tt[2]/20,ct,q,ut)}it+=U}});for(let T=0;T<n.lamps.length;T+=5)s.take(n.lamps[T]/10,n.lamps[T+1]/10,3);for(const T of s.occluders)if(T.h<=1.5){const I=T.p.filter((tt,q)=>q%2===0),G=T.p.filter((tt,q)=>q%2===1);for(let tt=Math.min(...I)-2;tt<=Math.max(...I)+2;tt+=.5)for(let q=Math.min(...G)-3;q<=Math.max(...G)+3;q+=.5){const it=Math.floor(tt-p.x0),ct=Math.floor(q-p.z0);it>=0&&ct>=0&&it<s.occW&&ct<s.occH&&s.occ[ct*s.occW+it]!==1&&(s.occ[ct*s.occW+it]=3)}}const v=[],w=hv(),S=h?220:620,E=w.map(T=>{const I=new cn(T,e,S);I.setColorAt(0,new Xt(1,1,1));const G=new Gh(s,I,h?70:120,S);return v.push(G),G}),y=[11821008,14822002,15626296,15919342];_(T=>T<5,1.9,(T,I,G,tt,q,it,ct)=>{for(const ut of[-1,1]){const at=Math.sin(ct*5.3+ut*2+Math.floor(it/46)*12.9898)*43758.5;if(at-Math.floor(at)>.42)continue;const ht=q+1.75+a()*.25,Tt=T-tt*ht*ut,Z=I+G*ht*ut;if(!M(Tt,Z,.8))continue;const st=o(Tt-tt*2.6*ut,Z+G*2.6*ut);if(x(Tt,Z)&&st!==1)continue;const U=Math.floor(at*7)%3===0;E[U?1:0].add(Tt,Z,a()*6.28,.62+a()*.3,y[Math.abs(ct)%4]),s.take(Tt,Z,6)}});for(let T=0;T<5200;T++){const I=p.x0+60+a()*(p.x1-p.x0-120),G=p.z0+60+a()*(p.z1-p.z0-120);if(!M(I,G,1.2,!1)||x(I,G))continue;const tt=a()<.3;E[tt?1:0].add(I,G,a()*6.28,.7+a()*.8,y[T%4])}const A=uv(),L=new en({vertexColors:!0,roughness:.65,metalness:.1,map:A,side:ke});L.onBeforeCompile=T=>{sn(T,!1),T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
varying float vPh;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPh=fract(instanceMatrix[3].x*.0731+instanceMatrix[3].z*.0517);`),T.fragmentShader=T.fragmentShader.replace("#include <common>",`#include <common>
varying float vPh; uniform float uTime;`).replace("#include <map_fragment>","vec3 pc=vec3(1.); bool pl=vMapUv.x>=0.; if(pl){ float k=floor(vPh*8.); pc=texture2D(map,vec2((vMapUv.x+mod(k,2.))*.5,1.-(1.-vMapUv.y+floor(k*.5))*.25)).rgb; diffuseColor.rgb*=pc; }").replace("#include <emissivemap_fragment>","if(pl) totalEmissiveRadiance+=pc*vColor.rgb*mix(.75,.0,uDay); else if(vMapUv.x<-2.5) totalEmissiveRadiance+=vec3(1.,.85,.6)*mix(2.6,.1,uDay); else if(vMapUv.x<-1.5) totalEmissiveRadiance+=vec3(1.,.42,.03)*5.*step(.45,fract(uTime*.9+vPh));")};const N=(T,I,G,tt=!0)=>{const q=Fi(T.map(ct=>ct.index?ct.toNonIndexed():ct));q.computeVertexNormals();const it=new Gh(s,new cn(q,L,I),G,I,tt);return v.push(it),it},F=(T,I,G,tt,q=.11)=>Ri(new hn(q,q,.06,12).rotateX(Math.PI/2).translate(T,I,G),16756768,tt,0),H=[gi(.17,.1,8.6,0,0,0,9407363,6),fn(1.9,.1,.1,0,8.2,0,6117973),fn(1.3,.09,.09,0,7.5,0,6117973),...[-.85,0,.85].map(T=>gi(.05,.04,.2,T,8.24,0,7027242,6))],W=N(H,260,260),k=N([...H.map(T=>T.clone()),fn(.8,1.05,.6,.55,6.1,0,8160392),fn(.95,.08,.7,.55,6.66,0,5988965),...[.3,.55,.8].map(T=>gi(.04,.03,.25,T,6.7,0,7027242,6)),fn(1.5,.08,.7,.4,5.54,0,6117973)],60,260),Y=[];let O=null,K=-1,et=0;_(T=>T===6,34,(T,I,G,tt,q,it,ct,ut)=>{if(ct!==K&&(O=null,K=ct),ut<60)return;const at=q+1,ht=T-tt*at,Tt=I+G*at;let Z=o(ht,Tt);if(Z===3&&(Z=0),Z!==0&&Z!==5||g(ht,Tt)){O=null;return}const st=Math.atan2(G,tt);(et++%9===4?k:W).add(ht,Tt,st,1),s.post(ht,Tt,.2),s.take(ht,Tt,3);const U=[ht,Tt,Math.cos(st),-Math.sin(st)];if(O)for(const nt of[-.85,0,.85]){const X=[O[0]+O[2]*nt,O[1]+O[3]*nt],$=[ht+U[2]*nt,Tt+U[3]*nt],J=.7+et%5*.12;for(let Q=0;Q<6;Q++)for(const St of[Q/6,(Q+1)/6])Y.push(X[0]+($[0]-X[0])*St,8.44-4*J*St*(1-St),X[1]+($[1]-X[1])*St)}O=U});{const T=new Ce;T.setAttribute("position",new se(Y,3));const I=new Rd(T,new Su({color:1316378,transparent:!0,opacity:.75}));I.frustumCulled=!1,i.add(I),s.noReflect.push(I)}const lt=(T,I)=>[fn(.34,1,.24,T,I,0,1382170),fn(.62,1.26,.04,T,I,.1,789775),F(T,I,-.13,-2),Ri(new hn(.11,.11,.05,12).rotateX(Math.PI/2).translate(T,I+.31,-.13),3804172),Ri(new hn(.11,.11,.05,12).rotateX(Math.PI/2).translate(T,I-.31,-.13),798744)],gt=N([gi(.13,.09,6.2,0,0,0,4936023),Ri(new hn(.05,.07,5.2,8).rotateZ(Math.PI/2).translate(-2.5,6,0),4936023),...lt(-4.8,5.8),...lt(-2.3,5.8),...lt(.32,3.2)],60,330),Et=[],Ft=new Map;n.roads.forEach((T,I)=>T[5].forEach(G=>{Ft.has(G)||Ft.set(G,new Set),Ft.get(G).add(I)})),n.roads.forEach((T,I)=>{if(!(T[3]||T[0]>3||!T[4]||T[5].length<2))for(let G=1;G<T[5].length;G++){const tt=T[5][G];if(![...Ft.get(tt)].some(X=>X!==I&&n.roads[X][0]<5&&!n.roads[X][3]&&n.names[X]!==n.names[I]))continue;const[it,ct]=l(T[5][G-1]),[ut,at]=l(tt),ht=Math.hypot(ut-it,at-ct);if(ht<16)continue;const Tt=(ut-it)/ht,Z=(at-ct)/ht,st=T[2]/20+.75,U=ut-Tt*13+Z*st,nt=at-Z*13-Tt*st;Et.some(X=>Math.hypot(X[0]-U,X[1]-nt)<26)||o(U,nt)===1||o(U,nt)===2||g(U,nt)||(Et.push([U,nt]),gt.add(U,nt,Math.atan2(Tt,Z),1),s.post(U,nt,.2),s.take(U,nt,3))}});const Gt=T=>{const I=new on(9.4,4.7).rotateY(T?0:Math.PI).translate(0,7.4,T?.14:-.14);return Ri(I,16777215,0)},$t=N([gi(.24,.2,5,-2.6,0,0,4869973),gi(.24,.2,5,2.6,0,0,4869973),fn(9.8,5.1,.2,0,7.4,0,3422269),fn(9.8,.08,.9,0,4.8,0,4869973),Gt(0),Gt(1)],40,520),mt=N([...[-1.9,1.9].flatMap(T=>[gi(.05,.05,2.5,T,0,.7,2973509),gi(.05,.05,2.5,T,0,-.5,2973509)]),fn(4.6,.12,2,0,2.55,0,2059077),fn(4.6,.34,.06,0,2.5,-1,15328988),fn(3.8,1.3,.05,0,1.45,.7,10335160),fn(3.2,.07,.45,0,.5,.35,9067060),fn(.08,.5,.4,-1.3,.25,.35,4473924),fn(.08,.5,.4,1.3,.25,.35,4473924),Ri(new Un(3,.05,.12).translate(0,2.45,.1),16777215,-3,0)],24,300),yt=N([fn(2.8,1.05,2.1,0,.53,.2,2781068),fn(2.8,1.3,.08,0,1.7,1.2,9080716),fn(.08,1.3,2.1,-1.36,1.7,.2,2781068),fn(.08,1.3,2.1,1.36,1.7,.2,2781068),fn(3.1,.1,2.5,0,2.4,.2,10198940),Ri(new Un(3,.05,1.3).rotateX(-.32).translate(0,2.2,-1.4),12729122),...[-1,-.33,.33,1].map(T=>Ri(new Un(.34,.06,1.32).rotateX(-.32).translate(T,2.205,-1.4),15787728)),...Array.from({length:21},(T,I)=>fn(.2,.24,.2,-1.1+I%7*.36,1.35+Math.floor(I/7)*.38,1.02,[13120299,15250986,3115597,2843304,15196886][I*3%5])),fn(2.4,.03,.2,0,1.6,1.02,6967352),fn(2.4,.03,.2,0,1.98,1.02,6967352),gi(.16,.2,.3,.8,1.06,-.5,12172480,10),gi(.2,.16,.42,-2,0,-.9,11546664,8),gi(.2,.16,.42,2,0,-1.2,2843304,8),F(0,2.2,-.2,-3,.18)],30,260),At=[],Wt=(T,I,G,tt,q,it,ct,ut)=>{let at=0;_(G,tt,(ht,Tt,Z,st,U,nt,X,$)=>{if(at>=I||$<60)return;const J=U+q,Q=ht+st*J,St=Tt-Z*J;if(At.some(It=>Math.hypot(It[0]-Q,It[1]-St)<ct)||!M(Q,St,it)||!M(Q+Z*it,St+st*it,.5)||!M(Q-Z*it,St-st*it,.5))return;At.push([Q,St]);const Dt=Math.atan2(Z,st);T.add(Q,St,T===$t?Dt+.12:Dt-Math.PI/2,1);for(const[It,Kt,Vt]of ut){const ae=T===$t?Dt+.12:Dt-Math.PI/2;s.post(Q+Math.cos(ae)*It+Math.sin(ae)*Kt,St-Math.sin(ae)*It+Math.cos(ae)*Kt,Vt)}for(let It=-4;It<5;It++)for(let Kt=-2;Kt<3;Kt++)s.take(Q+Z*It+st*Kt,St+st*It-Z*Kt,6);at++})};Wt($t,60,T=>T<3,21,7.5,1.5,170,[[-2.6,0,.3],[2.6,0,.3]]),Wt(mt,26,T=>T<5,17,3.2,1,120,[[-1.9,.5,.2],[0,.5,.4],[1.9,.5,.2]]),Wt(yt,46,T=>T>0&&T<7,13,3,1,105,[[-.8,.2,1],[.8,.2,1]]);const Qt=[],oe=(T,I,G,tt)=>{for(const q of[-1.35,1.35]){const it=T+G*q,ct=I+tt*q,ut=tt*2.4,at=-G*2.4,ht=G*.05,Tt=tt*.05,Z=[[it-ut-ht,ct-at-Tt],[it-ut+ht,ct-at+Tt],[it+ut+ht,ct+at+Tt],[it+ut-ht,ct+at-Tt]];for(const st of[0,1,2,0,2,3])Qt.push(Z[st][0],.012,Z[st][1])}};let le=0;const ue=s.bays.length;for(const T of n.bld){if(T[1]>1||le>620)continue;const I=[];for(let G=2;G<T.length;G+=2)I.push([T[G]/10,T[G+1]/10]);for(let G=0;G<I.length;G++){const tt=I[G],q=I[(G+1)%I.length],it=Math.hypot(q[0]-tt[0],q[1]-tt[1]);if(it<14)continue;const ct=(q[0]-tt[0])/it,ut=(q[1]-tt[1])/it;for(const[at,ht]of[[9,0],[20.5,1]])for(let Tt=2;Tt<it-1;Tt+=2.7){const Z=tt[0]+ct*Tt+ut*at,st=tt[1]+ut*Tt-ct*at;if(!(!x(Z,st)||!M(Z,st,1.4,!1)||!M(Z+ut*2,st-ct*2,.9,!1)||!M(Z-ut*2,st+ct*2,.9,!1))){oe(Z,st,ct,ut);for(let U=-2;U<3;U++)for(const nt of[-.8,0,.8])s.take(Z+ut*U+ct*nt,st-ct*U+ut*nt,6);le++,a()<.62&&s.bays.push([Z,st,Math.atan2(ut,-ct)+(ht?Math.PI:0)+(a()<.2?Math.PI:0)])}}}}if(Qt.length){const T=new Ce;T.setAttribute("position",new se(Qt,3)),T.setAttribute("normal",new se(Qt.map((tt,q)=>q%3===1?1:0),3));const I=new en({color:12170926,roughness:.9,side:ke});I.onBeforeCompile=tt=>sn(tt,!1);const G=new he(T,I);G.receiveShadow=!0,G.renderOrder=-4,i.add(G),s.noReflect.push(G)}const bt=new Uint8Array(s.occ.length);for(let T=0;T<bt.length;T++){const I=s.occ[T];(I===1||I===2)&&(bt[T]=255)}const Pt=new Ni(bt,s.occW,s.occH,ia);Pt.minFilter=Pt.magFilter=xn,Pt.unpackAlignment=1,Pt.needsUpdate=!0;const Rt=56,kt=h?2500:1e4,Bt=[],Ot=[],jt=[];{const T=pn(6);for(let I=0;I<8;I++){const G=T()*6.283,tt=Math.sqrt(T())*.24,q=Math.cos(G)*tt,it=Math.sin(G)*tt,ct=.09+T()*.13,ut=T()*6.283,at=Math.cos(ut),ht=Math.sin(ut),Tt=.03+T()*.08,Z=Bt.length/3;Bt.push(q-ht*.011,0,it+at*.011,q+ht*.011,0,it-at*.011,q+at*Tt,ct,it+ht*Tt),Ot.push(.75,.75,.75,.75,.75,.75,1.75,1.65,1.35),jt.push(Z,Z+1,Z+2)}}const ie=new Va,V=new Float32Array(kt*4);for(let T=0;T<kt;T++)V.set([a()*Rt,a()*Rt,a(),a()],T*4);ie.setAttribute("position",new se(Bt,3)),ie.setAttribute("normal",new se(Bt.map((T,I)=>I%3===1?1:0),3)),ie.setAttribute("color",new se(Ot,3)),ie.setIndex(jt),ie.setAttribute("aG",new bi(V,4)),ie.instanceCount=kt;const C=new en({vertexColors:!0,side:ke,roughness:1,envMapIntensity:0}),j={value:new Lt};C.onBeforeCompile=T=>{sn(T,!1),Object.assign(T.uniforms,{uAt:j,uOcc:{value:Pt},uAsph:s.roadU.uAsph,uOccR:{value:new je(p.x0,p.z0,1/s.occW,1/s.occH)}}),T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aG; uniform vec2 uAt; uniform float uTime; uniform sampler2D uOcc,uBake,uAsph; uniform vec4 uOccR,uBakeRect; varying vec3 vTint;`).replace("#include <begin_vertex>",`vec2 wp=aG.xy+${Rt}.*floor((uAt-aG.xy)/${Rt}.+.5); vec3 bk=texture2D(uBake,(wp-uBakeRect.xy)*uBakeRect.zw).rgb; float n=texture2D(uAsph,wp*.13).b, n2=texture2D(uAsph,wp*.011).b, n3=texture2D(uAsph,wp*.047).b; float sz=step(texture2D(uOcc,(wp-uOccR.xy)*uOccR.zw).r,.03)*(1.-smoothstep(.25,.5,bk.b))*(1.-smoothstep(${(Rt*.3).toFixed(1)},${(Rt*.49).toFixed(1)},distance(wp,uAt)))*(.6+.8*aG.z)*(.55+1.1*smoothstep(.35,.65,n3));
      vTint=mix(vec3(.036,.056,.02),vec3(.085,.09,.036),n2)*(.75+.6*n)*bk.g; float ca=cos(aG.w*6.283), sa=sin(aG.w*6.283); vec3 lp=position; lp.xz=mat2(ca,sa,-sa,ca)*lp.xz; lp.xz+=vec2(.5,.3)*sin(uTime*2.1+wp.x*.7+wp.y*.5)*lp.y*.35; vec3 transformed=sz<.02?vec3(0.,-99.,0.):vec3(wp.x,-.07,wp.y)+lp*sz;`).replace(/vW=\(modelMatrix\*wp4\)\.xyz;/,"vW=transformed;"),T.fragmentShader=T.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTint;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=vTint*(1.+uDay*1.5);`).replace("float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;","float faceDirection=1.;")};const vt=new he(ie,C);vt.frustumCulled=!1,vt.receiveShadow=!0,i.add(vt),s.noReflect.push(vt);let R=0;const b=new B;return{count:{bushes:E.reduce((T,I)=>T+I.n,0),poles:W.n+k.n,signals:gt.n,boards:$t.n,kiosks:yt.n,shelters:mt.n,bays:le,cars:s.bays.length-ue,tufts:kt},list:v,lawn:vt,update:T=>{T.getWorldDirection(b);const I=Math.hypot(b.x,b.z)||1,G=Rt*.3;if(j.value.set(T.position.x+b.x/I*G,T.position.z+b.z/I*G),vt.visible=T.position.y<25,R++%6===0)for(const tt of v)tt.update(T.position.x,T.position.z)}}}const lr=125;class dv{constructor(t){this.map=t,this.treeP=new Float32Array(t.trees)}map;occluders=[];treeP;occ;occW=0;occH=0;key=(t,e,n=32)=>Math.floor((t+4e3)/n)<<12|Math.floor((e+4e3)/n);take0(t){this.occ=t.occ,this.occW=t.occW,this.occH=t.occH,this.yards=t.yards;for(const e of t.occluders)this.occluders.push(e);for(const[e,n]of t.walls){const i=this.wallTmp.get(e);if(i)for(const r of n)i.push(r);else this.wallTmp.set(e,n)}}plan(){const{map:t}=this,e=new Map,n=pn(21),i=this.occupancy(),r=[[1.06,1.04,.98],[1.2,1.19,1.16],[1.08,.95,.74],[.86,.5,.36],[.86,.88,.9],[1.1,.94,.82],[.95,1.02,.9],[1.02,.88,.66],[1.24,1.22,1.14],[1.14,1.1,.96],[.72,.62,.52]],a=[[.85,1,1.12],[.75,1.05,.95],[1.15,1,.8],[1,1.02,1.05],[.7,.85,1.15]],o={0:[[Ht.shop],[Ht.sign],[Ht.glassA,Ht.glassB,Ht.glassB]],1:[[Ht.shop,Ht.gate],[Ht.concA,Ht.sign],[Ht.concA,Ht.concB,Ht.concB]],2:[[Ht.gate,Ht.houseB],[Ht.houseA,Ht.houseB],[Ht.houseA,Ht.houseB]]};for(const l of t.bld){const[h,c]=l,u=[];for(let O=2;O<l.length;O+=2)u.push([l[O],l[O+1]]);const f=u.reduce((O,K)=>O+K[0],0)/u.length/10,d=u.reduce((O,K)=>O+K[1],0)/u.length/10,p=this.key(f,d,lr);if(f>-112&&f<128&&d>-42&&d<100)continue;let x=e.get(p);x||e.set(p,x={q:new qa,h:0});const m=34,g=o[c],M=h*m+9,_=x.q;x.h=Math.max(x.h,M/10+3);const v=O=>O[Math.floor(n()*O.length)],w=c===2,S=w?r[Math.floor(n()*r.length)]:h>4?a[Math.floor(n()*a.length)]:[.85+n()*.3,.84+n()*.26,.78+n()*.26],E=u.length,y=u.map((O,K)=>{const et=u[(K+1)%E],lt=Math.hypot(et[0]-O[0],et[1]-O[1])||1;return{a:O,b:et,L:lt,dx:(et[0]-O[0])/lt,dz:(et[1]-O[1])/lt}});_.tint(S);let A=-1;for(let O=0;O<h;O++){const K=h>4&&O>2&&A>=0&&n()<.8?A:v(g[Math.min(O,2)]),et=Math.floor(n()*16)*128;A=O>1?K:-1;for(let lt=0;lt<E;lt++)_.wall(u[lt],u[(lt+1)%E],O*m,(O+1)*m,K,et+lt*256,K===Ht.gate?256:128)}for(let O=0;O<E;O++)_.wall(u[O],u[(O+1)%E],h*m,M,Ht.parapet,0,64);const L=.8+n()*.5;_.tint([L,L*.98,L*.94]),_.cap(u,M,Ht.roof);const N=(O,K,et)=>{for(const{a:lt,b:gt,L:Et,dx:Ft,dz:Gt}of y){if(Et<12)continue;const $t=[lt[0]+(Gt-Ft)*K,lt[1]-(Ft+Gt)*K],mt=[gt[0]+(Gt+Ft)*K,gt[1]-(Ft-Gt)*K];_.wall($t,mt,O,O+et,Ht.concrete,0,128),_.flip([...$t,O+et],[...lt,O+et],[...gt,O+et],[...mt,O+et],Ht.concrete,0,128),_.flip([...mt,O],[...gt,O],[...lt,O],[...$t,O],Ht.concrete,0,128)}},F=[1.25,1.22,1.15];_.tint(F),h<5&&(N(h*m-1,4+n()*3,2),h>1&&n()<.6&&N(m-1,3+n()*4,1.6));const H=y.reduce((O,K)=>K.L>O.L?K:O),W=(O,K,et,lt,gt,Et,Ft,Gt=Ht.roof)=>{const $t=[[-et,-lt],[et,-lt],[et,lt],[-et,lt]].map(([mt,yt])=>[O+H.dx*mt-H.dz*yt,K+H.dz*mt+H.dx*yt]);return $t.forEach((mt,yt)=>_.wall(mt,$t[(yt+1)%4],gt,Et,Ft,0,64)),_.cap($t,Et,Gt),$t},k=(O,K)=>{let et=!1;for(let lt=0,gt=E-1;lt<E;gt=lt++)u[lt][1]>K!=u[gt][1]>K&&O<(u[gt][0]-u[lt][0])*(K-u[lt][1])/(u[gt][1]-u[lt][1])+u[lt][0]&&(et=!et);return et},Y=O=>{for(let K=0;K<8;K++){const et=f*10+(n()-.5)*H.L*.8,lt=d*10+(n()-.5)*H.L*.8;if([[0,0],[O,O],[-O,O],[O,-O],[-O,-O]].every(([gt,Et])=>k(et+gt,lt+Et)))return[et,lt]}return null};if(h>4){W(f*10,d*10,22,22,M,M+28,Ht.concrete);for(let O=0;O<4;O++){const K=Y(14);K&&W(K[0],K[1],8+n()*6,7,M,M+11,Ht.metal)}}else{const O=n()<.8?Y(26):null;if(O){_.tint(S);const K=17+n()*7;W(O[0],O[1],K,15,M,M+25,Ht.parapet),_.tint(F),W(O[0],O[1],K+2,17,M+25,M+27,Ht.concrete)}for(let K=0;K<(w?1+(n()<.4?1:0):3);K++){const et=O&&n()<.65&&K===0,lt=et?O:Y(12);if(!lt)continue;const gt=et?M+26:M,Et=5.5+n()*2.5;_.tint([[.16,.32,.72],[1.45,1.45,1.45],[.22,.22,.24],[.2,.5,.3]][Math.floor(n()*4)]);const Ft=Array.from({length:8},(Gt,$t)=>[lt[0]+Math.cos($t/8*6.2832)*Et,lt[1]+Math.sin($t/8*6.2832)*Et]);Ft.forEach((Gt,$t)=>_.wall(Gt,Ft[($t+1)%8],gt+3,gt+15,Ht.metal,0,64)),_.cap(Ft,gt+15,Ht.metal)}if(n()<.38){const K=Y(24);if(K){_.tint([.5,.62,.95]);for(let et=-1;et<2;et++){const lt=K[1]+et*15;_.both([K[0]-21,lt+6,M+3],[K[0]+21,lt+6,M+3],[K[0]+21,lt-5,M+10],[K[0]-21,lt-5,M+10],Ht.tower,0,32)}}}if(w&&h>1)for(const{a:K,L:et,dx:lt,dz:gt}of y){if(et<70||n()<.45)continue;const Et=17+n()*14,Ft=12,Gt=Et+8+n()*(et-2*Et-16),$t=K[0]+lt*Gt,mt=K[1]+gt*Gt,yt=m*(h>2&&n()<.5?2:1),At=[[-Et,Ft],[Et,Ft],[Et,0],[-Et,0]].map(([Wt,Qt])=>[$t+lt*Wt+gt*Qt,mt+gt*Wt-lt*Qt]);_.tint(n()<.5?F:S);for(let Wt=0;Wt<4;Wt++)if(Wt!==2){const Qt=At[Wt],oe=At[(Wt+1)%4];_.wall(Qt,oe,yt-2,yt+9,Ht.parapet,0,64),_.wall(oe,Qt,yt,yt+9,Ht.parapet,0,64)}_.cap(At,yt,Ht.concrete),_.flip([...At[1],yt-2],[...At[2],yt-2],[...At[3],yt-2],[...At[0],yt-2],Ht.concrete,0,64)}w&&this.yard(_,u,H,i,n,S)}this.solid(u.map(O=>[O[0]/10,O[1]/10]),M/10,f,d)}return[...e.values()].map(l=>l.q.done())}occAt=(t,e)=>{const n=this.map.bounds,i=Math.floor(t-n.x0),r=Math.floor(e-n.z0);return i<0||r<0||i>=this.occW||r>=this.occH?1:this.occ[r*this.occW+i]};take(t,e,n=4){const i=this.map.bounds,r=Math.floor(t-i.x0),a=Math.floor(e-i.z0);r>=0&&a>=0&&r<this.occW&&a<this.occH&&!this.occ[a*this.occW+r]&&(this.occ[a*this.occW+r]=n)}occupancy(){const{map:t}=this,e=t.bounds,n=this.occW=Math.ceil(e.x1-e.x0),i=this.occH=Math.ceil(e.z1-e.z0),a=Zu(n,i).getContext("2d",{willReadFrequently:!0}),o=t.nodes;a.translate(-e.x0,-e.z0),a.lineCap=a.lineJoin="round",a.strokeStyle="#f00",a.fillStyle="#0f0";for(const c of t.bld){a.beginPath();for(let u=2;u<c.length;u+=2)a.lineTo(c[u]/10,c[u+1]/10);a.fill()}for(const c of t.roads)a.beginPath(),c[5].forEach(u=>a.lineTo(o[u*2]/10,o[u*2+1]/10)),a.lineWidth=c[2]/10+(c[0]<5?7:3),a.strokeStyle="#00f",a.globalCompositeOperation="lighter",a.stroke(),a.strokeStyle="#f00",a.lineWidth=c[2]/10+.4,a.stroke();const l=a.getImageData(0,0,n,i).data;this.occ=new Uint8Array(n*i);const h=new Uint32Array(l.buffer);for(let c=0;c<n*i;c++)if(h[c])this.occ[c]=l[c*4]>60?1:l[c*4+1]>60?2:l[c*4+2]>60?5:0;else continue;for(let c=0;c<this.treeP.length;c+=4)this.take(this.treeP[c]/10,this.treeP[c+1]/10,3);return this.occAt}yards=0;yard(t,e,n,i,r,a){let o=1e9,l=-1e9,h=1e9,c=-1e9;for(const[m,g]of e){const M=m*n.dx+g*n.dz,_=-m*n.dz+g*n.dx;o=Math.min(o,M),l=Math.max(l,M),h=Math.min(h,_),c=Math.max(c,_)}const u=[32,22][Math.floor(r()*2)];o-=u,l+=u,h-=u,c+=u;const f=[[o,h],[l,h],[l,c],[o,c]].map(([m,g])=>[m*n.dx-g*n.dz,m*n.dz+g*n.dx]);let d=!1;const p=17+r()*7,x=[];for(let m=0;m<4;m++){const g=f[m],M=f[(m+1)%4],_=Math.hypot(M[0]-g[0],M[1]-g[1]),v=Math.max(2,Math.round(_/10)),w=(M[0]-g[0])/_,S=(M[1]-g[1])/_;let E=-1,y=0,A=0;for(let Y=0;Y<=v+1;Y++){const O=Math.min(1,Y/v),K=Y<=v&&i((g[0]+(M[0]-g[0])*O)/10,(g[1]+(M[1]-g[1])*O)/10)===0;K&&E<0&&(E=Y),!K&&E>=0&&(Y-1-E>A&&(A=Y-1-E,y=E),E=-1)}if(A<4)continue;const L=[g[0]+(M[0]-g[0])*y/v,g[1]+(M[1]-g[1])*y/v],N=A/v*_,F=(Y,O=0)=>[L[0]+w*Y-S*O,L[1]+S*Y+w*O],H=F(N/2),W=[3,6,9].some(Y=>i((H[0]+S*Y*10)/10,(H[1]-w*Y*10)/10)%4===1);d=!0,x.push(L,F(N)),t.tint(a);const k=(Y,O,K,et)=>{if(O-Y<4)return;const lt=F(Y),gt=F(O),Et=F(Y,2.2),Ft=F(O,2.2);t.wall(lt,gt,0,et,K,Math.floor(r()*4)*256,K===Ht.gate?256:64),t.wall(Ft,Et,0,et,Ht.parapet,0,64),t.flip([...lt,et],[...Et,et],[...Ft,et],[...gt,et],Ht.concrete,0,64)};W&&N>95?(k(0,N/2-40,Ht.parapet,p),k(N/2-40,N/2+40,Ht.gate,p+6),k(N/2+40,N,Ht.parapet,p)):k(0,N,Ht.parapet,p)}for(let m=0;m<x.length;m+=2)this.wall(x[m].map(g=>g/10),x[m+1].map(g=>g/10));if(d){this.yards++;for(let m=o-5;m<=l+5;m+=6)for(let g=h-5;g<=c+5;g+=6)this.take((m*n.dx-g*n.dz)/10,(m*n.dz+g*n.dx)/10)}}solid(t,e,n,i){const r=new Float32Array(t.flat());this.occluders.push({x:n,z:i,r:Math.max(...t.map(a=>Math.hypot(a[0]-n,a[1]-i))),h:e,p:r});for(let a=0;a<t.length;a++)this.wall(t[a],t[(a+1)%t.length])}wallTmp=new Map;wall(t,e){const n=Math.ceil(Math.hypot(e[0]-t[0],e[1]-t[1])/16)+1;let i=NaN;for(let r=0;r<=n;r++){const a=this.key(t[0]+(e[0]-t[0])*r/n,t[1]+(e[1]-t[1])*r/n);if(a===i)continue;i=a;let o=this.wallTmp.get(a);o||this.wallTmp.set(a,o=[]),o.push(t[0],t[1],e[0],e[1])}}}class qa{v=0;x=0;p=new Int16Array(3072);n=new Int8Array(3072);u=new Uint16Array(2048);c=new Uint8Array(3072);i=new Uint32Array(1536);t=[127,127,127];room(t,e){if(this.v+t>this.u.length/2){const n=Math.max(this.u.length,(this.v+t)*2),i=(r,a)=>(a.set(r),a);this.p=i(this.p,new Int16Array(n*3)),this.n=i(this.n,new Int8Array(n*3)),this.u=i(this.u,new Uint16Array(n*2)),this.c=i(this.c,new Uint8Array(n*3))}if(this.x+e>this.i.length){const n=new Uint32Array(Math.max(this.i.length*2,this.x+e));n.set(this.i),this.i=n}}put(t,e,n,i,r,a,o,l){const h=this.v++,c=h*3,u=this.t;this.p[c]=Math.round(t),this.p[c+1]=Math.round(e),this.p[c+2]=Math.round(n),this.n[c]=i,this.n[c+1]=r,this.n[c+2]=a,this.c[c]=u[0],this.c[c+1]=u[1],this.c[c+2]=u[2],this.u[h*2]=o,this.u[h*2+1]=l}tint(t){this.t=t.map(e=>Math.round(Math.min(2,e)*127))}quad(t,e,n,i,r,a,o,l=!1){this.raw(t[0],t[1],t[2],e[0],e[1],e[2],n[0],n[1],n[2],i[0],i[1],i[2],r,a,o,l)}raw(t,e,n,i,r,a,o,l,h,c,u,f,d,p,x,m){this.room(4,6);const g=this.v,M=Math.hypot(i-t,r-e)/10,_=Math.max(1,Math.round(M*wx/x))*x,v=i-t,w=a-n,S=r-e,E=c-t,y=f-n,A=u-e;let L=y*S-A*w,N=A*v-E*S,F=E*w-y*v;const H=Math.hypot(L,N,F)||1;L=L/H*127,N=N/H*127,F=F/H*127;const W=p+(m?1:0)*_,k=p+(m?0:1)*_,Y=d*be+be-3,O=d*be+3;this.put(t,n,e,L,N,F,W,Y),this.put(i,a,r,L,N,F,k,Y),this.put(o,h,l,L,N,F,k,O),this.put(c,f,u,L,N,F,W,O);const K=this.i,et=this.x;K[et]=g,K[et+1]=g+2,K[et+2]=g+1,K[et+3]=g,K[et+4]=g+3,K[et+5]=g+2,this.x+=6}both(...t){this.quad(...t),this.flip(...t)}flip(t,e,n,i,r,a,o){this.quad(e,t,i,n,r,a,o)}wall(t,e,n,i,r,a,o){this.raw(t[0],t[1],n,e[0],e[1],n,e[0],e[1],i,t[0],t[1],i,r,a,o,!0)}cap(t,e,n){this.capV(t.map(i=>[i[0],i[1],e]),n)}capV(t,e){const n=this.v;this.room(t.length,t.length*3),t.forEach(i=>this.put(i[0],i[2],i[1],0,127,0,Math.abs(Math.round(i[0]*3.2))%6e4,e*be+8+Math.abs(Math.round(i[1]*3.2))%112));for(const i of Ds.triangulateShape(t.map(r=>new Lt(r[0],r[1])),[])){const[r,a,o]=i,l=(t[a][0]-t[r][0])*(t[o][1]-t[r][1])-(t[a][1]-t[r][1])*(t[o][0]-t[r][0]);this.i[this.x++]=n+r,this.i[this.x++]=n+(l>0?o:a),this.i[this.x++]=n+(l>0?a:o)}}done(){return{p:this.p.slice(0,this.v*3),n:this.n.slice(0,this.v*3),u:this.u.slice(0,this.v*2),c:this.c.slice(0,this.v*3),i:this.i.slice(0,this.x)}}static geometry(t){const e=new Ce;return e.setAttribute("position",new Be(t.p,3)),e.setAttribute("normal",new Be(t.n,3,!0)),e.setAttribute("uv",new Be(t.u,2)),e.setAttribute("color",new Be(t.c,3,!0)),e.setIndex(new Be(t.i,1)),e.computeBoundingSphere(),e}}const pv=`uniform sampler2D uBake; uniform vec4 uBakeRect; uniform float uBakeOn,uDay; varying vec3 vW;
vec3 bake(vec3 w){ return texture2D(uBake,(w.xz-uBakeRect.xy)*uBakeRect.zw).rgb; }
float deckLit(vec3 w){ return smoothstep(1.2,2.5,w.y)*step(${Ke.x0.toFixed(1)},w.x)*step(w.x,${Ke.x1.toFixed(1)})*step(${Ke.z0.toFixed(1)}-1.,w.z)*step(w.z,${Ke.z1.toFixed(1)}+1.); }
const vec3 LAMP=vec3(1.,.66,.34);`,yn={uBake:{value:null},uBakeRect:{value:new je},uBakeOn:{value:1},uTime:{value:0},uDay:{value:0}},Xr=new B(-.52,.74,.6).normalize(),rf={light:null};function sn(s,t){Object.assign(s.uniforms,yn),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <project_vertex>",`#include <project_vertex>
    vec4 wp4=vec4(transformed,1.);
    #ifdef USE_BATCHING
      wp4=batchingMatrix*wp4;
    #endif
    #ifdef USE_INSTANCING
      wp4=instanceMatrix*wp4;
    #endif
    vW=(modelMatrix*wp4).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+pv).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
    { vec3 b=bake(vW); float l=mix(b.r,.55,deckLit(vW))*uBakeOn; vec3 wn=inverseTransformDirection(normal,viewMatrix);
      float k=${t?"l*(.35+.9*max(wn.y,0.))*1.25":"l*exp(-max(vW.y-2.,0.)*.2)*(.55+.45*abs(wn.y))*1.7"};
      reflectedLight.indirectDiffuse+=diffuseColor.rgb*LAMP*k*1.15; ${t?`vec3 vv=normalize(vW-cameraPosition), rr=reflect(vv,wn); // the real street lamps, mirrored in the paint: follow the reflection up to lamp height and read the baked map there
      if(rr.y>.04){ vec3 hp=vW+rr*((8.-vW.y)/rr.y); float L=bake(hp).r*uBakeOn, fr=.05+.95*pow(1.-max(dot(-vv,wn),0.),5.); reflectedLight.indirectSpecular+=LAMP*smoothstep(.3,1.,L)*6.*fr*(1.-smoothstep(60.,220.,length(hp-vW)))*(1.-material.roughness)
      #ifdef USE_CLEARCOAT
        *(.25+.75*material.clearcoat)
      #endif
      ; }`:""} }`),rf.light?.(s)}function af(s=yn.uDay,t=!1){return new Ve({side:zn,depthWrite:!1,uniforms:{uDay:s,uTime:yn.uTime,uS:{value:Xr},uDisc:{value:t?0:1}},vertexShader:"varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 vP; uniform float uDay,uTime,uDisc; uniform vec3 uS; float h(vec3 p){ return fract(sin(dot(p,vec3(12.98,78.2,37.7)))*43758.5); }
    float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i.xyx),h((i+vec2(1.,0.)).xyx),f.x),mix(h((i+vec2(0.,1.)).xyx),h((i+1.).xyx),f.x),f.y); } float fbm(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*vn(p); p=p*2.03+17.; a*=.5; } return s; }
    vec3 night(vec3 d,float y){ vec3 c=mix(vec3(.085,.062,.075),vec3(.012,.02,.05),smoothstep(0.,.34,y)); c=mix(c,vec3(.004,.007,.02),smoothstep(.3,1.,y)); vec3 g=d*260., q=floor(g); float s=step(.996,h(q))*smoothstep(.1,.35,y)*smoothstep(.32,.05,length(g-q-.5)); c+=s*1.5*h(q+3.); vec3 md=normalize(vec3(-.5,.42,-.75)); float m=dot(d,md); return c+vec3(.95,.97,1.)*smoothstep(.99965,.99975,m)*1.6+vec3(.12,.15,.22)*pow(max(m,0.),320.); }
    vec3 dayc(vec3 d,float y){ vec3 c=mix(vec3(.56,.68,.80),vec3(.11,.27,.62),pow(smoothstep(0.,.75,y),.55)); float s=max(dot(d,uS),0.); c+=vec3(1.,.86,.62)*(pow(s,6.)*.1+pow(s,90.)*.35)+vec3(14.)*smoothstep(.9998,.9999,s)*uDisc; vec2 u=d.xz/(y+.13)*1.15+uTime*.0025; float n=fbm(u+vec2(fbm(u*1.7),0.)), k=smoothstep(.52,.78,n)*smoothstep(.03,.24,y); return mix(c,vec3(1.02,1.01,.99)*(.82+.3*smoothstep(.85,.5,n)),k*.82); }
    void main(){ vec3 d=normalize(vP); float y=max(d.y,0.); gl_FragColor=vec4(uDay>.5?dayc(d,y):night(d,y),1.); }`})}class of extends dv{constructor(t,e){super(t),this.renderer=e}renderer;scene=new pr;bldMesh;chunks=[];walls=new Map;posts=new Map;roadMask;maskW=0;maskH=0;mapCanvas;lampXYZ;reflect={value:null};reflectM={value:new ge};roadU={uReflect:this.reflect,uReflM:this.reflectM,uReflOn:{value:1},uAsph:{value:null},uStone:{value:null},uDmg:{value:null},uWet:{value:1}};treesNearK=[];treesNear={count:0};treesFar;poles;cones;glows;bins;noReflect=[];buses=[];bays=[];moveBuses=()=>{};stats={chunks:0,frustum:0,occluded:0};opt={occlusion:!0,lod:!0};hz=new Float32Array(1024);treeCells=new Map;lampCells=new Map;binsP=[];ground=null;onStep=null;jobs=null;trees0;async pause(){this.onStep?.(),await new Promise(t=>setTimeout(t,20))}async build(t){const{map:e,scene:n}=this,i=e.bounds;t.wrapS=t.wrapT=Ii,t.flipY=!1,t.anisotropy=4,yn.uBake.value=t,yn.uBakeRect.value.set(i.x0,i.z0,1/(i.x1-i.x0),1/(i.z1-i.z0)),n.fog=new hc(659488,.0016),n.background=new Xt(461848),this.hemi=new Fu(5929144,1775378,.5);const r=this.sun=new Bu(10336511,.42);r.position.set(-.4,1,-.55),n.add(this.hemi,r,r.target);{const c=r.shadow,u=c.camera;c.mapSize.set(2048,2048),u.left=u.bottom=-125,u.right=u.top=125,u.near=20,u.far=620,c.bias=-4e-4,c.normalBias=.09}const a=this.renderer.capabilities.maxTextureSize>=8192&&!ks?2:1,o=[],l=Ax(8,a,this.jobs?.trim,o),h=new en({map:l.map,vertexColors:!0,emissiveMap:l.emissiveMap,emissive:16777215,emissiveIntensity:1.25,roughness:.75,metalness:.05});h.onBeforeCompile=c=>{sn(c,!1),c.fragmentShader=c.fragmentShader.replace("#include <color_fragment>",`vec3 gTn=vColor.rgb*2.; float gRow=floor(vMapUv.y*16.), gGl=1.-smoothstep(.02,.055,max(diffuseColor.g,diffuseColor.b)); vec3 gN0=normalize(cross(dFdx(vW),dFdy(vW))); if(dot(gN0,cameraPosition-vW)<0.) gN0=-gN0;
      diffuseColor.rgb*=mix(gTn,vec3(1.),gGl); if(gRow>12.5&&gRow<13.5) gGl=0.;`).replace("#include <opaque_fragment>",`if(gGl>.01&&uDay>.5){ vec3 V=normalize(vW-cameraPosition); float tw=step(1.5,gRow)*step(gRow,3.5)+step(13.5,gRow)*step(gRow,14.5); vec2 pc=vec2(floor(vMapUv.x*32.),floor(vMapUv.y*16.)+floor(vW.y/3.4)*7.); float h=fract(sin(dot(pc,vec2(12.98,78.23)))*43758.5); vec3 R=reflect(V,normalize(gN0+(vec3(h,fract(h*7.),fract(h*13.))-.5)*.05)); float y=max(R.y,0.); vec3 sk=mix(vec3(.6,.7,.8),vec3(.15,.31,.62),pow(smoothstep(0.,.75,y),.55)); sk=mix(sk,vec3(.17,.18,.15),smoothstep(.02,-.05,R.y)); sk*=mix(vec3(1.),clamp(gTn,.5,1.3),.8); float fr=mix(.14,.42,tw)+.6*pow(1.-max(dot(-V,gN0),0.),4.); outgoingLight=mix(outgoingLight,sk*(.8+.3*h),min(fr,.9)*gGl); }
#include <opaque_fragment>`),c.fragmentShader=c.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,.12,gGl);").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance*=mix(1.,step(vMapUv.y,.125)*.5+.015,uDay);`)},await this.pause(),this.streets(t),await this.pause(),this.kerbs(),this.trees0=lv(this.renderer,n,this.treeP.length/4,this.fogU,this.fogD),await this.pause();{const c=await this.jobs?.plan;c&&this.take0(c),this.buildings(h,c?c.drawn:this.plan())}await this.pause(),this.landmarks(h),await this.pause(),this.lampsAndTrees(),this.sky(),await this.pause(),this.street=fv(this,t,this.treeMat),this.mask(),await Promise.all(o),await this.pause()}hemi;sun;day=!1;dayHooks=[];setDay(t){this.day=t,yn.uDay.value=t?1:0;const e=this.scene.fog;e.color.setHex(t?12175574:659488),e.density=t?85e-5:.0016,this.fogU.value.copy(e.color),this.fogD.value=e.density,this.scene.background.setHex(t?12175574:461848),this.hemi.color.setHex(t?12572927:5929144),this.hemi.groundColor.setHex(t?10128760:1775378),this.hemi.intensity=t?1.25:.5,this.sun.color.setHex(t?16773334:10336511),this.sun.intensity=t?3.5:.42,this.sun.castShadow=t,t||(this.sun.position.set(-.4,1,-.55),this.sun.target.position.set(0,0,0)),this.glows.visible=!t,this.roadU.uWet.value=t?0:1,this.ring.material.map=t?this.ringDay||=Ux():this.ringNight,this.dayHooks.forEach(n=>n(t))}ring;ringNight;ringDay=null;fogU={value:new Xt(659488)};fogD={value:.0016};sunFollow(t){if(!this.day)return;const e=t.getWorldDirection(this.tv),n=75/(Math.hypot(e.x,e.z)||1),i=250/2048,r=Math.round((t.position.x+e.x*n)/i)*i,a=Math.round((t.position.z+e.z*n)/i)*i;this.sun.target.position.set(r,0,a),this.sun.position.set(r+Xr.x*330,Xr.y*330,a+Xr.z*330)}tv=new B;streets(t){const{map:e,scene:n}=this,i=e.bounds,r=e.nodes,a=new Uint8Array(r.length/2);e.roads.forEach(g=>g[5].forEach((M,_)=>a[M]+=_===0||_===g[5].length-1?1:2));const o=new en({roughness:1});o.onBeforeCompile=g=>{sn(g,!1),g.uniforms.uAsph=this.roadU.uAsph,g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uAsph;`).replace("#include <color_fragment>",`vec3 bk=bake(vW); float n=texture2D(uAsph,vW.xz*.13).b, n2=texture2D(uAsph,vW.xz*.011).b;
        vec3 grass=mix(vec3(.028,.052,.02),vec3(.075,.085,.035),n2)*(.55+.9*n); vec2 t=abs(fract(vW.xz*.5)-.5); float j=smoothstep(.485,.5,max(t.x,t.y))*(1.-smoothstep(20.,60.,length(vW-cameraPosition)));
        vec2 t4=abs(fract(vW.xz*2.+vec2(floor(vW.z*2.)*.5,0.))-.5); float j2=smoothstep(.44,.5,max(t4.x,t4.y))*(1.-smoothstep(6.,24.,length(vW-cameraPosition))); vec2 id=floor(vW.xz*2.+vec2(floor(vW.z*2.)*.5,0.)); float hs=fract(sin(dot(id,vec2(12.98,78.23)))*43758.5); vec3 pave=vec3(.17,.155,.14)*(.6+.45*n+.25*n2)*(1.-.3*j)*(1.-.5*j2)*mix(1.,.82+.36*hs,1.-smoothstep(12.,40.,length(vW-cameraPosition))); diffuseColor.rgb=mix(grass,pave,smoothstep(.4,.6,bk.b))*bk.g*(1.+uDay*mix(1.5,.75,smoothstep(.4,.6,bk.b)));`)};const l=new he(new on(6e3,5e3).rotateX(-Math.PI/2),o);l.position.set((i.x0+i.x1)/2,-.07,(i.z0+i.z1)/2),l.renderOrder=-10,l.receiveShadow=!0,n.add(l),this.noReflect.push(l);const h=[],c=[],u=[];let f=-1;const d=e.roads.map((g,M)=>M).sort((g,M)=>e.roads[g][3]-e.roads[M][3]||e.roads[M][0]-e.roads[g][0]);for(const g of d){e.roads[g][3]&&f<0&&(f=u.length);const[M,_,v,w,S,E]=e.roads[g],y=v/20;let A=E.map(Y=>[r[Y*2]/10,r[Y*2+1]/10]);const L=[];for(let Y=0;Y<A.length-1;Y++){const[O,K]=[A[Y],A[Y+1]],et=Math.hypot(K[0]-O[0],K[1]-O[1]),lt=Math.max(1,Math.ceil(et/(w?8:60)));for(let gt=0;gt<lt;gt++)L.push([O[0]+(K[0]-O[0])*gt/lt,O[1]+(K[1]-O[1])*gt/lt])}L.push(A[A.length-1]),A=L;let N=0;const F=A.map((Y,O)=>N+=O?Math.hypot(Y[0]-A[O-1][0],Y[1]-A[O-1][1]):0),H=h.length/3,W=a[E[0]]>2?0:60,k=a[E[E.length-1]]>2?0:60;if(A.forEach((Y,O)=>{const K=A[Math.max(0,O-1)],et=A[Math.min(A.length-1,O+1)];let lt=-(et[1]-K[1]),gt=et[0]-K[0];const Et=Math.hypot(lt,gt)||1;lt/=Et,gt/=Et;const Ft=Y[0]-K[0],Gt=Y[1]-K[1],$t=Math.hypot(Ft,Gt),mt=$t>.01&&O<A.length-1?1/Math.max(.6,Math.abs((-Gt*lt+Ft*gt)/$t)):1;for(const yt of[-1,1])h.push(Y[0]+lt*yt*y*mt,w?Mi(Y[0])+.05:0,Y[1]+gt*yt*y*mt),c.push(yt*y,F[O],Math.min(W+F[O],k+N-F[O]),M*16+_+(S?8:0));if(O){const yt=H+O*2;u.push(yt-2,yt-1,yt,yt-1,yt+1,yt)}}),!w)for(const Y of[0,A.length-1]){const O=A[Y],K=h.length/3;h.push(O[0],0,O[1]),c.push(0,0,-20,M*16+_);for(let et=0;et<=10;et++){const lt=et/10*Math.PI*2;h.push(O[0]+Math.cos(lt)*y*.98,0,O[1]+Math.sin(lt)*y*.98),c.push(0,0,-20,M*16+_),et&&u.push(K,K+et+1,K+et)}}}const p=new Ce;p.setAttribute("position",new se(h,3)),p.setAttribute("normal",new Be(new Int8Array(h.length).map((g,M)=>M%3===1?127:0),3,!0)),p.setAttribute("aR",new se(c,4)),p.setIndex(u),p.computeBoundingSphere();{const g=this.jobs?.stones;this.roadU.uAsph.value=Ju(512,g?.then(M=>M?.asphalt)),this.roadU.uStone.value=Qu(1024,230,g?.then(M=>M?.stones))}this.roadU.uDmg.value=ju();const x=new en({roughness:.8,side:ke,envMapIntensity:.25});if(x.depthWrite=!1,x.onBeforeCompile=g=>{sn(g,!1),Object.assign(g.uniforms,this.roadU),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aR; varying vec4 vR; varying vec4 vRef; uniform mat4 uReflM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aR; vRef=uReflM*vec4(position,1.);`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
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
        #include <opaque_fragment>`)},f>0){const g=new Ce;g.attributes=p.attributes,g.setIndex(p.index),g.setDrawRange(f,u.length-f),p.setDrawRange(0,f);const M=x.clone();M.onBeforeCompile=x.onBeforeCompile,M.depthWrite=!1,M.polygonOffset=!0,M.polygonOffsetFactor=-2,M.polygonOffsetUnits=-8;const _=new he(g,M);_.frustumCulled=!1,_.renderOrder=1,_.receiveShadow=!0,n.add(_),this.noReflect.push(_)}const m=new he(p,x);m.renderOrder=-5,m.frustumCulled=!1,m.receiveShadow=!0,n.add(m),this.noReflect.push(m)}kerbCells=new Map;kerb;kerbAt=-1;kerbCount=0;kerbs(){const{map:t}=this,e=t.nodes,n=64,i=new Map,r=new Map,a=x=>[e[x*2]/10,e[x*2+1]/10];t.roads.forEach((x,m)=>{if(!x[3])for(let g=1;g<x[5].length;g++){const[M,_]=a(x[5][g-1]),[v,w]=a(x[5][g]),S=Math.ceil(Math.hypot(v-M,w-_)/20)+1,E=new Set;for(let y=0;y<=S;y++)for(const A of[-14,0,14])for(const L of[-14,0,14]){const N=this.key(M+(v-M)*y/S+A,_+(w-_)*y/S+L,n);if(E.has(N))continue;E.add(N);let F=i.get(N);F||i.set(N,F=[]),F.push(M,_,v,w,x[2]/20,m)}}});const o=(x,m,g,M)=>{const _=i.get(this.key(x,m,n));if(!_)return!0;for(let v=0;v<_.length;v+=6){const w=_[v+2]-_[v],S=_[v+3]-_[v+1],E=pe(((x-_[v])*w+(m-_[v+1])*S)/(w*w+S*S||1));if(Math.hypot(x-_[v]-w*E,m-_[v+1]-S*E)<_[v+4]+(_[v+5]===g?M:.35))return!1}return!0},l=new ge;t.roads.forEach((x,m)=>{if(x[3]||x[0]>5)return;const g=x[2]/20+.16;for(let M=1;M<x[5].length;M++){const[_,v]=a(x[5][M-1]),[w,S]=a(x[5][M]),E=Math.hypot(w-_,S-v),y=Math.max(1,Math.round(E/2)),A=(w-_)/(E||1),L=(S-v)/(E||1),N=Math.atan2(A,L);if(!(E<.5))for(let F=0;F<y;F++)for(const H of[-1,1]){const W=(F+.5)*E/y,k=_+A*W+L*H*g,Y=v+L*W-A*H*g;if(!o(k,Y,m,.02)||!o(k+A*1.1,Y+L*1.1,m,0)||!o(k-A*1.1,Y-L*1.1,m,0))continue;const O=this.key(k,Y,n);let K=r.get(O);K||r.set(O,K=[]),l.makeRotationY(H>0?N:N+Math.PI).scale(new B(1,1,E/y/2)).setPosition(k,0,Y),K.push(...l.elements),this.kerbCount++}}});for(const[x,m]of r)this.kerbCells.set(x,new Float32Array(m));const h=[[-.1,-.08],[-.085,.1],[-.045,.14],[.14,.14],[.14,-.08]],c=[],u=[],f=[];for(let x=0;x<2;x++){const m=x?[.5,.33,.025]:[.02,.02,.022],g=x?0:-1,M=x?1:0;for(let _=0;_<4;_++){const v=c.length/3;for(const[w,S]of[[h[_],g],[h[_+1],g],[h[_],M],[h[_+1],M]])c.push(w[0],w[1],S),u.push(...m);f.push(v,v+2,v+1,v+1,v+2,v+3)}}const d=new Ce;d.setAttribute("position",new se(c,3)),d.setAttribute("color",new se(u,3)),d.setIndex(f),d.computeVertexNormals();const p=new en({vertexColors:!0,roughness:.7,side:ke});p.onBeforeCompile=x=>{sn(x,!1),x.uniforms.uAsph=this.roadU.uAsph,x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uAsph;`).replace("#include <color_fragment>",`#include <color_fragment>
float wr=texture2D(uAsph,vW.xz*.19+vW.y).b, w2=texture2D(uAsph,vW.zx*.023).b; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.12,.105),clamp(smoothstep(.5,.72,wr)+.25+.5*(w2-.5)+smoothstep(.05,-.03,vW.y)*.5,0.,1.));`)},this.kerb=new cn(d,p,6e3),this.kerb.frustumCulled=!1,this.kerb.count=0,this.kerb.receiveShadow=!0,this.scene.add(this.kerb),this.noReflect.push(this.kerb)}extraKerbs(t){const e=new ge,n=new Map;for(let i=0;i<t.length;i+=3){const r=this.key(t[i],t[i+1],64);n.has(r)||n.set(r,[]),n.get(r).push(...e.makeRotationY(t[i+2]).setPosition(t[i],0,t[i+1]).elements),this.kerbCount++}for(const[i,r]of n){const a=this.kerbCells.get(i);this.kerbCells.set(i,new Float32Array(a?[...a,...r]:r))}this.kerbAt=-1}rs=null;onRoadExact(t,e,n=0){const i=this.map.nodes,r=this.rs||=new Float64Array(this.map.roads.flatMap(a=>a[5].slice(1).flatMap((o,l)=>[i[a[5][l]*2]/10,i[a[5][l]*2+1]/10,i[o*2]/10,i[o*2+1]/10,a[2]/20])));for(let a=0;a<r.length;a+=5){const o=r[a],l=r[a+1],h=r[a+2],c=r[a+3],u=r[a+4]+n;if(t<Math.min(o,h)-u||t>Math.max(o,h)+u||e<Math.min(l,c)-u||e>Math.max(l,c)+u)continue;const f=h-o,d=c-l,p=pe(((t-o)*f+(e-l)*d)/(f*f+d*d||1));if(Math.hypot(t-o-f*p,e-l-d*p)<u)return!0}return!1}kerbUpdate(t){const e=this.key(t.x,t.z,64);if(e===this.kerbAt)return;this.kerbAt=e;const n=this.kerb.instanceMatrix.array;let i=0;const r=[];for(let a=-3;a<=3;a++)for(let o=-3;o<=3;o++){const l=this.kerbCells.get(this.key(t.x+a*64,t.z+o*64,64));l&&r.push([a*a+o*o,l])}r.sort((a,o)=>a[0]-o[0]);for(const[,a]of r){if(i+a.length>n.length)break;n.set(a,i),i+=a.length}this.kerb.count=i/16,this.kerb.instanceMatrix.needsUpdate=!0}buildings(t,e){const{scene:n}=this,i=e.map(h=>qa.geometry(h)),r=i.reduce((h,c)=>h+c.attributes.position.count,0),a=i.reduce((h,c)=>h+c.index.count,0),o=this.bldMesh=new Ad(i.length,r,a,t);o.sortObjects=!1;const l=new ge().makeScale(.1,.1,.1);i.forEach(h=>{const c=o.addInstance(o.addGeometry(h));o.setMatrixAt(c,l),h.computeBoundingBox();const u=h.boundingBox.clone();u.min.multiplyScalar(.1),u.max.multiplyScalar(.1),this.chunks.push({i:c,box:u,near:0,vis:!0}),h.dispose()}),o.castShadow=o.receiveShadow=!0,n.add(o),this.stats.chunks=i.length}street;treeMat;landmarks(t){const{scene:e}=this,n=new qa;iv(this);const i=85,r=640,a=7450;for(let h=r;h<a;h+=i){const c=Math.min(a,h+i),u=Mi(h/10)*10,f=Mi(c/10)*10,d=Ke.z0*10,p=Ke.z1*10,x=Math.max(u,f)<48;n.flip([h,d,u],[h,p,u],[c,p,f],[c,d,f],Ht.concrete,0,64);for(const[m,g]of[[d,1],[p,-1]]){const M=[h,m+g*3,u-9],_=[c,m+g*3,f-9];g>0?(n.both([c,m,x?0:f-12],[h,m,x?0:u-12],[h,m,u+9],[c,m,f+9],x?Ht.concrete:Ht.hazard,h,128),n.both([M[0],M[1],u],[_[0],_[1],f],[c,m+3,f+9],[h,m+3,u+9],Ht.concrete,0,128)):(n.both([h,m,x?0:u-12],[c,m,x?0:f-12],[c,m,f+9],[h,m,u+9],x?Ht.concrete:Ht.hazard,h,128),n.both([_[0],_[1],f],[M[0],M[1],u],[h,m-3,u+9],[c,m-3,f+9],Ht.concrete,0,128))}x||n.flip([c,d,f-12],[c,p,f-12],[h,p,u-12],[h,d,u-12],Ht.concrete,0,128)}for(const h of[262,292,322,452,482,512,540])for(const c of[109,122.5,136]){const f=Mi(h)*10-12,d=[[-9,-9],[9,-9],[9,9],[-9,9]].map(([p,x])=>[h*10+p,c*10+x]);d.forEach((p,x)=>n.wall(p,d[(x+1)%4],0,f,Ht.hazard,0,64)),this.post(h,c,1.2)}const o=qa.geometry(n.done()),l=new he(o,t);l.scale.setScalar(.1),l.frustumCulled=!1,l.castShadow=l.receiveShadow=!0,e.add(l)}fallen=new Map;gone=[];falling=0;knock(t,e,n,i,r){const a=t[e+3];this.gone.push([t,e,t[e+2]]),t[e+2]=-99;const o=a%2?.95:-.95,l=Math.cos(o),h=Math.sin(o);this.fallen.set(a,{t:.25+Math.min(.5,r*.012),dx:n*l-i*h,dz:n*h+i*l}),this.falling=2,this.glows.setMatrixAt(a,new ge().makeScale(0,0,0)),this.glows.instanceMatrix.needsUpdate=!0}mendLamps(){for(const[n,i,r]of this.gone)n[i+2]=r;const t=new ge,e=this.lampXYZ;for(const n of this.fallen.keys())this.glows.setMatrixAt(n,t.makeTranslation(e[n*5]+Math.sin(e[n*5+3])*2.2,e[n*5+1]+7.85,e[n*5+2]+Math.cos(e[n*5+3])*2.2));this.gone.length&&(this.glows.instanceMatrix.needsUpdate=!0),this.gone=[],this.fallen.clear()}post(t,e,n,i=-1){const r=this.key(t,e);this.posts.has(r)||this.posts.set(r,[]),this.posts.get(r).push(t,e,n,i)}lampsAndTrees(){const{map:t,scene:e}=this,n=new en({color:7041658,roughness:.6,metalness:.3});n.onBeforeCompile=d=>sn(d,!1);const i=Fi([new hn(.09,.16,8,7).translate(0,4,0),new hn(.05,.05,2.3,6).rotateX(Math.PI/2).translate(0,8,1.1),new Un(.34,.12,.8).translate(0,7.98,2.2)]),r=t.lamps.length/5;this.lampXYZ=new Float32Array(r*5),this.poles=new cn(i,n,700),this.poles.frustumCulled=!1,this.poles.castShadow=!0,e.add(this.poles);const a=new Ve({transparent:!0,depthWrite:!1,blending:Ji,vertexShader:"varying vec2 vU; varying float vD; void main(){ vU=position.xy*2.; vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.); float d=length(c.xyz); vD=d; c.xy+=position.xy*(1.+d*.0065); gl_Position=projectionMatrix*c; }",fragmentShader:"varying vec2 vU; varying float vD; void main(){ float r=length(vU); float a=smoothstep(1.,0.,r); gl_FragColor=vec4(vec3(1.,.72,.4)*(a*a*a*2.4+smoothstep(.28,.1,r)*5.)*exp(-vD*.0016),1.); }"});this.glows=new cn(new on(1,1),a,r),this.glows.frustumCulled=!1;const o=new ge;for(let d=0;d<r;d++){const p=t.lamps[d*5]/10,x=t.lamps[d*5+1]/10,m=t.lamps[d*5+2]/1e3,g=t.lamps[d*5+3]/10,M=Math.atan2(Math.sin(-m)*-1,Math.cos(m));this.lampXYZ.set([p,g,x,M,t.lamps[d*5+4]],d*5),o.makeTranslation(p+Math.sin(M)*2.2,g+7.85,x+Math.cos(M)*2.2),this.glows.setMatrixAt(d,o),g<.5&&this.post(p,x,.25,d);const _=this.key(p,x,lr);this.lampCells.has(_)||this.lampCells.set(_,[]),this.lampCells.get(_).push(d)}e.add(this.glows);const l=new zs(4.6,7.8,44,1,!0).translate(0,-3.9,0),h=new Ve({transparent:!0,depthWrite:!1,side:ke,blending:Ji,vertexShader:"varying vec3 vN,vV; varying float vY; void main(){ vec4 w=instanceMatrix*vec4(position,1.); vec4 mv=viewMatrix*w; vN=normalize(mat3(viewMatrix)*mat3(instanceMatrix)*normal); vV=normalize(-mv.xyz); vY=-position.y/7.8; gl_Position=projectionMatrix*mv; }",fragmentShader:"varying vec3 vN,vV; varying float vY; void main(){ float e=pow(clamp(abs(dot(normalize(vN+1e-5),normalize(vV))),0.,1.),2.2); gl_FragColor=vec4(vec3(1.,.66,.34)*e*pow(clamp(1.-vY,0.,1.),1.7)*.17,1.); }"});this.cones=new cn(l,h,90),this.cones.frustumCulled=!1,e.add(this.cones),this.noReflect.push(this.cones);const c=this.treeP.length/4,u=this.trees0;this.treesNearK=u.near,this.treeMat=u.mat,this.treesFar=u.far;for(let d=0;d<c;d++){const p=this.treeP[d*4]/10,x=this.treeP[d*4+1]/10,m=this.treeP[d*4+3]/100;u.kind.array[d]=cv(p,x,d),this.treesFar.setMatrixAt(d,this.treeM(d,o)),this.post(p,x,.22*m);const g=this.key(p,x,lr);this.treeCells.has(g)||this.treeCells.set(g,[]),this.treeCells.get(g).push(d),d%23===0&&this.binsP.push(p+1.6,x+1.2)}const f=Fi([new hn(.3,.25,.85,10).translate(0,.45,0),new hn(.33,.33,.1,10).translate(0,.92,0)]);this.bins=new cn(mv(f),new en({color:1927994,roughness:.6}),this.binsP.length/2);for(let d=0;d<this.binsP.length/2;d++)this.bins.setMatrixAt(d,o.makeTranslation(this.binsP[d*2],0,this.binsP[d*2+1]));this.bins.frustumCulled=!1,e.add(this.bins),this.noReflect.push(this.bins)}treeM(t,e){const n=this.treeP[t*4+3]/100;return e.makeRotationY(this.treeP[t*4+2]*1.7+t).scale(new B(n,n,n)).setPosition(this.treeP[t*4]/10,0,this.treeP[t*4+1]/10)}skyRing;mosque;sky(){const t=new he(new Bs(3800,32,16),af());t.renderOrder=-30,t.frustumCulled=!1,this.scene.add(t),this.skyRing=t;const e=new he(new hn(3e3,3e3,520,64,1,!0),new Qe({map:Ix(),side:zn,transparent:!0,fog:!1,depthWrite:!1}));e.scale.y=1.55,e.position.y=375,e.renderOrder=-29,t.add(e),this.ring=e,this.ringNight=e.material.map,this.mosque=new he(new on(280,140),new Qe({map:Lx(),transparent:!0,fog:!1,color:new Xt(1.1,1.1,1.15),depthWrite:!1})),this.mosque.position.set(385,62,-2300),this.mosque.renderOrder=-28,this.scene.add(this.mosque)}mask(){const{map:t}=this,e=t.bounds,n=1.5,i=this.maskW=Math.ceil((e.x1-e.x0)/n),r=this.maskH=Math.ceil((e.z1-e.z0)/n),a=document.createElement("canvas");a.width=i,a.height=r;const o=a.getContext("2d",{willReadFrequently:!0});o.lineCap=o.lineJoin="round",o.strokeStyle="#fff";for(const h of t.roads)o.lineWidth=h[2]/10/n+.6,o.beginPath(),h[5].forEach((c,u)=>{const f=(t.nodes[c*2]/10-e.x0)/n,d=(t.nodes[c*2+1]/10-e.z0)/n;u?o.lineTo(f,d):o.moveTo(f,d)}),o.stroke();const l=o.getImageData(0,0,i,r).data;this.roadMask=new Uint8Array(i*r);for(let h=0;h<i*r;h++)this.roadMask[h]=l[h*4+3]>90?1:0;this.mapCanvas=a;for(const[h,c]of this.wallTmp)this.walls.set(h,new Float32Array(c));this.wallTmp.clear()}onRoad(t,e){const n=this.map.bounds,i=Math.floor((t-n.x0)/1.5),r=Math.floor((e-n.z0)/1.5);return i>=0&&r>=0&&i<this.maskW&&r<this.maskH&&this.roadMask[r*this.maskW+i]===1}tick=0;fr=new xs;pm=new ge;update(t,e,n){yn.uTime.value=e,this.skyRing.position.set(t.position.x,0,t.position.z);const i=t.position;if(this.moveBuses(n),this.sunFollow(t),this.kerbUpdate(i),this.street.update(t),this.falling>0){this.falling-=n;for(const w of this.fallen.values())w.t=Math.min(1.7,w.t+n)}else if(this.tick++%4)return;t.updateMatrixWorld(),this.fr.setFromProjectionMatrix(this.pm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));const r=this.hz.fill(-9),a=1024,o=w=>Math.hypot(Math.max(w.min.x-i.x,0,i.x-w.max.x),Math.max(w.min.z-i.z,0,i.z-w.max.z));for(const w of this.chunks)w.near=o(w.box);this.chunks.sort((w,S)=>w.near-S.near);const l=this.opt.occlusion?this.occluders.filter(w=>w.h>i.y+.5&&Math.abs(w.x-i.x)<420&&Math.abs(w.z-i.z)<420).map(w=>({o:w,f:Math.hypot(w.x-i.x,w.z-i.z)+w.r})).sort((w,S)=>w.f-S.f):[];let h=0,c=0,u=0;const f=(w,S)=>{const E=Math.atan2(w[1]-i.z,w[0]-i.x);let y=0,A=0;for(let L=1;L<S;L++){let N=Math.atan2(w[L*2+1]-i.z,w[L*2]-i.x)-E;N>Math.PI&&(N-=6.28318),N<-Math.PI&&(N+=6.28318),N<y&&(y=N),N>A&&(A=N)}return[(E+y)/6.28318*a,(E+A)/6.28318*a]};for(const w of this.chunks){for(;h<l.length&&l[h].f<w.near;h++){const{o:E,f:y}=l[h];if(y-E.r*2<1)continue;const[A,L]=f(E.p,E.p.length/2),N=(E.h-i.y)/y;for(let F=Math.ceil(A)+1;F<=Math.floor(L)-1;F++){const H=F&a-1;N>r[H]&&(r[H]=N)}}let S=!0;if(this.opt.occlusion&&w.near>1){const E=w.box,[y,A]=f([E.min.x,E.min.z,E.max.x,E.min.z,E.max.x,E.max.z,E.min.x,E.max.z],4),L=(E.max.y-i.y)/w.near;S=!1;for(let N=Math.floor(y);N<=Math.ceil(A);N++)if(r[N&a-1]<L){S=!0;break}}w.near>1500&&(S=!1),S!==w.vis&&(w.vis=S,this.bldMesh.setVisibleAt(w.i,S)),S?this.fr.intersectsBox(w.box)||u++:c++}this.stats.occluded=c,this.stats.frustum=u;const d=new ge,p=this.opt.lod?85:0;let x=0,m=0,g=0;const M=this.treesNearK.map(()=>0),_=this.treesFar.geometry.attributes.aKind.array;this.treesFar.material.uniforms.uLod.value=p;const v=new B;for(let w=-3;w<=3;w++)for(let S=-3;S<=3;S++){const E=this.key(i.x+w*lr,i.z+S*lr,lr);if(p&&Math.abs(w)<2&&Math.abs(S)<2)for(const y of this.treeCells.get(E)||[]){v.set(this.treeP[y*4]/10,3,this.treeP[y*4+1]/10);const A=_[y];M[A]<260&&v.distanceTo(i)<p&&(this.treesNearK[A].setMatrixAt(M[A]++,this.treeM(y,d)),x++)}for(const y of this.lampCells.get(E)||[]){const A=this.lampXYZ,L=A[y*5],N=A[y*5+1],F=A[y*5+2],H=A[y*5+3],W=Math.hypot(L-i.x,F-i.z),k=this.fallen.get(y);if(W<380&&m<700){if(d.makeRotationY(H),k){const Y=Math.min(1,k.t*k.t/1.6);d.premultiply(this.pm.makeRotationAxis(v.set(k.dz,0,-k.dx).normalize(),Y*1.52))}this.poles.setMatrixAt(m++,d.setPosition(L,N+(k?.1:0),F))}!k&&W<150&&g<90&&this.cones.setMatrixAt(g++,d.makeTranslation(L+Math.sin(H)*2.2,N+7.9,F+Math.cos(H)*2.2))}}this.treesNear.count=x,this.treesNearK.forEach((w,S)=>{w.count=M[S],w.instanceMatrix.needsUpdate=!0});for(const[w,S]of[[this.poles,m],[this.cones,g]])w.count=S,w.instanceMatrix.needsUpdate=!0}}function mv(s){const t=s.attributes.normal,e=new Int8Array(t.count*3);for(let n=0;n<t.count;n++)e.set([t.getX(n)*127,t.getY(n)*127,t.getZ(n)*127],n*3);return s.setAttribute("normal",new Be(e,3,!0)),s}function gv(s,t){if(typeof Worker>"u"||typeof OffscreenCanvas>"u"||new URLSearchParams(location.search).has("onecore"))return null;const e=()=>new Worker(new URL("/labs/racer/assets/worker-ltm1F41v.js",import.meta.url),{type:"module"}),n=(i,r,a)=>{const o=r.map(()=>{let c;return{p:new Promise(f=>c=f),done:c}});let l=r.length;const h=()=>{o.forEach(c=>c.done(null)),i.terminate()};return i.onerror=c=>{console.warn("helper stopped, the page does its work:",c.message),h()},i.onmessageerror=h,i.onmessage=c=>{r.forEach((u,f)=>{c.data[u]&&(o[f].done(c.data[u]),l--)}),l||i.terminate()},a(i),o.map(c=>c.p)};try{const[i]=n(e(),["plan"],o=>{s.then(l=>o.postMessage({job:"plan",map:l.slice(0)}),()=>o.terminate())}),[r,a]=n(e(),["trim","stones"],o=>o.postMessage({job:"paint",hi:t}));return{plan:i,trim:r,stones:a}}catch{return null}}const Yi=60,jl=[{n:"Chalo Koi Gal Nahi",id:"XnciauHmPkY",at:304},{n:"Sohnriyan Akhiyan Yaar Diyan",id:"hz5pRXjoW-8",at:93},{n:"Rull Tay Gaye Han",id:"HDirF17tgy0",at:245},{n:"Aj Shadi Mery Veer Di Ay",id:"NJlT9rCSuas",at:15},{n:"Dil Tay Badshahiyan",id:"RaXqrArxMj8",at:143},{n:"Na Maheay Aan Khayal Aaya",id:"AA0tXY-p8yY",at:191},{n:"Phari Maheay",id:"hrEfWLnbRlM",at:408},{n:"Main Sadqy Dholay Tu",id:"J1g2pZT82F0",at:63},{n:"Challa Meda Jee Dhola",id:"THKpugYgnpE",at:82},{n:"Chita Chola",id:"kDtuiJ1jxzg",at:86}],Wh=s=>s.toLowerCase().normalize("NFD").replace(/[^a-z0-9 ]+/g," ").split(/\s+/).filter(t=>t.length>2),qh=s=>{const t=Wh(s);return jl.find(e=>{const n=Wh(e.n);return n.length>1&&n.every(i=>t.some(r=>r.startsWith(i.slice(0,5))))})},_n=s=>document.getElementById(s),jo=()=>new Promise((s,t)=>{const e=indexedDB.open("satti-radio",1);e.onupgradeneeded=()=>e.result.createObjectStore("songs",{autoIncrement:!0}),e.onsuccess=()=>s(e.result),e.onerror=()=>t(e.error)});class xv{constructor(t){this.onChange=t,_n("bradio").onclick=()=>{this.toggle(),_n("bradio").blur()},_n("mradio").onclick=()=>this.toggle(),_n("rclose").onclick=()=>this.toggle(!1),_n("rnext").onclick=()=>{this.next(),_n("rnext").blur()},_n("roff").onclick=()=>{this.off(),_n("roff").blur()};const e=_n("rfile");_n("radd").onclick=()=>e.click(),e.onchange=()=>{this.add([...e.files||[]]),e.value=""},_n("rclear").onclick=()=>{this.clear()},addEventListener("blur",()=>setTimeout(()=>{const n=document.activeElement;n?.tagName==="IFRAME"&&(n.blur(),window.focus())},500)),addEventListener("dragover",n=>n.preventDefault()),addEventListener("drop",n=>{n.preventDefault();const i=[...n.dataTransfer?.files||[]].filter(r=>/^audio\//.test(r.type)||/\.(mp3|m4a|aac|ogg|opus|wav|flac)$/i.test(r.name));i.length&&(this.toggle(!0),this.add(i))}),setInterval(()=>this.tick(),250),this.list(),this.load()}onChange;mine=[];cur=null;yt=null;ytReady=null;el=new Audio;url="";fails=0;muted=!1;held=!1;ticket=0;shown=0;get playing(){return this.cur?.n||""}toggle(t=_n("radio").hidden){_n("radio").hidden=!t}own(t){return this.mine.find(e=>qh(e.n)===t)||t}list(){const t=(e,n)=>{const i=_n(e);i.innerHTML="";for(const r of n){const a=document.createElement("li"),o=document.createElement("button"),l=this.own(r);if(o.textContent=r.n,e==="rnaeem"){const h=document.createElement("small");h.textContent=l.id?"video":"audio",o.append(h)}o.setAttribute("aria-pressed",String(l===this.cur)),o.onclick=()=>{this.fails=0,this.play(l),o.blur()},a.append(o),i.append(a)}};t("rnaeem",jl),t("rmine",this.mine),_n("rclear").hidden=!this.mine.length,_n("rnow").hidden=!this.cur,_n("rname").textContent=this.cur?this.cur.n:"",_n("rby").textContent=this.cur&&(this.cur.id||qh(this.cur.n))?"Naeem Hazarvi":"My songs",_n("rvideo").hidden=!this.cur?.id}api(){return this.ytReady||=new Promise((t,e)=>{const n=window,i=document.createElement("script");n.onYouTubeIframeAPIReady=()=>{const r=new n.YT.Player("rframe",{width:240,height:200,host:"https://www.youtube-nocookie.com",playerVars:{playsinline:1,rel:0,origin:location.origin},events:{onReady:()=>t(r),onError:()=>this.failed(),onStateChange:a=>{a.data===1&&(this.fails=0,(this.held||!this.cur?.id)&&r.pauseVideo()),a.data===0&&this.next()}}})},i.src="https://www.youtube.com/iframe_api",i.onerror=()=>{this.ytReady=null,i.remove(),e(new Error("offline"))},document.head.append(i)})}async play(t){const e=++this.ticket;if(this.cur=t,this.note(""),this.el.pause(),this.list(),this.onChange(!0),t.id){try{const n=this.yt=await this.api();if(e!==this.ticket)return;this.muted?n.mute():n.unMute(),n.setVolume(100),n.loadVideoById({videoId:t.id,startSeconds:t.at})}catch{this.off(),this.note("These songs need the internet. Your own songs work without it.")}return}this.yt?.pauseVideo(),this.url&&URL.revokeObjectURL(this.url),this.url=URL.createObjectURL(t.file),this.el.src=this.url,this.el.muted=this.muted,this.el.volume=0,this.el.onloadedmetadata=()=>{this.el.currentTime=Math.min(t.at,Math.max(0,this.el.duration-Yi)),this.held||this.el.play().catch(()=>this.failed())},this.el.onended=()=>this.next(),this.el.onerror=()=>this.failed()}failed(){this.cur&&(++this.fails>=3?(this.off(),this.note("The songs would not play just now. Try again in a moment.")):this.next())}next(){const t=this.mine.length&&!this.cur?.id?this.mine:jl;this.play(t[(t.indexOf(this.cur)+1)%t.length])}off(){this.ticket++,this.cur=null,this.yt?.stopVideo(),this.el.pause(),this.list(),this.onChange(!1)}mute(t){this.muted=t,this.el.muted=t,this.yt&&(t?this.yt.mute():this.yt.unMute())}hold(t){this.held=t,this.cur&&(this.cur.id?t?this.yt?.pauseVideo():this.yt?.playVideo():t?this.el.pause():this.el.play().catch(()=>0))}tick(){const t=this.cur;if(!t||this.held)return;const e=t.id?this.yt?.getCurrentTime?.()??0:this.el.currentTime,n=t.id?t.at:Math.min(t.at,Math.max(0,(this.el.duration||1e9)-Yi)),i=e-n;if(i<-2||i>Yi+30)return;const r=Math.max(0,Math.min(1,(i+.4)/1.2,(Yi-i)/2.5));if(t.id){const a=Math.round(r*100);a!==this.shown&&this.yt?.setVolume?.(this.shown=a)}else this.el.volume=r*.9;i>=Yi&&this.next()}note(t){_n("rnote").textContent=t}async load(){try{const t=await jo(),e=t.transaction("songs").objectStore("songs"),n=e.getAll(),i=e.getAllKeys();i.onsuccess=()=>{this.mine=n.result.map((r,a)=>({...r,key:i.result[a]})),this.list()}}catch{}}async add(t){let e=0;for(const n of t){this.note(`Finding the hook of ${n.name}`);try{const i={n:n.name.replace(/\.[^.]+$/,""),at:await vv(n),file:n};this.mine.push(i);try{(await jo()).transaction("songs","readwrite").objectStore("songs").add({n:i.n,at:i.at,file:n})}catch{}}catch{e++}}this.note(e?`${e} file${e>1?"s":""} could not be read as music.`:""),this.list()}async clear(){this.cur&&!this.cur.id&&this.off(),this.mine=[],this.list();try{(await jo()).transaction("songs","readwrite").objectStore("songs").clear()}catch{}}}async function vv(s){const t=new OfflineAudioContext(1,1,8e3),e=await t.decodeAudioData(await s.arrayBuffer()),n=e.getChannelData(0),i=Math.floor(e.duration),r=new Float64Array(i+1);for(let l=0;l<i;l++){let h=0;for(let c=l*e.sampleRate,u=c+e.sampleRate;c<u;c+=4)h+=n[c|0]**2;r[l+1]=r[l]+h}let a=0,o=0;for(let l=Math.min(15,Math.max(0,i-Yi));l+Yi<=i;l++)r[l+Yi]-r[l]>a&&(a=r[l+Yi]-r[l],o=l);return o}const Ci=5120,Xh=Math.PI/180,Ze={uVM:{value:null},uVH:{value:null},uVN:{value:null},uNz:{value:null},uSunT:{value:.24},uSunOn:{value:1},uNight:{value:0},uSunD:{value:new B},uSunC:{value:new Xt},uAmb:{value:new Xt},uZen:{value:new Xt},uHor:{value:new Xt},uAnti:{value:new Xt},uGlow:{value:new Xt},uMoonD:{value:new B(.38,.62,-.69).normalize()},uCam:{value:new B},uTime:yn.uTime},ps=`uniform sampler2D uVM,uVH,uVN,uNz; uniform float uSunT,uSunOn,uNight; uniform vec3 uCam;
vec2 vuv(vec2 p){ return p/${Ci}.+.5; }
float vShade(vec3 w){ float t=texture2D(uVM,vuv(w.xz)).r; return mix(1.,smoothstep(t-.012,t+.035,uSunT),uSunOn); }`,$h=s=>{Object.assign(s.uniforms,Ze),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+ps).replace("#include <lights_fragment_begin>",Ae.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color*=vShade(vW);"))},Yh=s=>`#include <lights_fragment_end>
  { vec3 Lv=directionalLights[0].direction; float th=pow(clamp(dot(-geometryViewDir,Lv),0.,1.),3.)*1.4+.32*clamp(.35-dot(normal,Lv),0.,1.); reflectedLight.directDiffuse+=directionalLights[0].color*vShade(vW)*diffuseColor.rgb*th*${s.toFixed(2)}*.32; }`,Zh=`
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
  nn=normalize(n+(a*1.9*mid+b*1.5*near)*rk+vec3(d1.g-.5,0.,d1.b-.5)*(.9*near+.05)*(1.-rk*.5)+vec3(c2.g-.5,0.,c2.b-.5)*.35*mid*(1.-snow*.5)); rgh=mix(.96,.62,snow); return c; }`,_v=()=>{const t=pn(3),e=Array.from({length:256},()=>Math.floor(t()*256)),n=(c,u,f)=>{const d=Math.floor(c),p=Math.floor(u),x=c-d,m=u-p,g=_=>_*_*_*(_*(_*6-15)+10),M=(_,v)=>{const w=e[e[((d+_)%f+f)%f]+((p+v)%f+f)%f&255]*.0245437;return Math.cos(w)*(x-_)+Math.sin(w)*(m-v)};return xe(xe(M(0,0),M(1,0),g(x)),xe(M(0,1),M(1,1),g(x)),g(m))*1.5},i=new Float32Array(256*256),r=new Float32Array(256*256),a=new Float32Array(256*256);for(let c=0;c<256;c++)for(let u=0;u<256;u++){let f=0,d=0,p=0,x=.5;for(let g=0;g<5;g++){const M=4<<g;f+=x*n(u/256*M,c/256*M,M),g&&(d+=x*2*n(u/256*M*2+5,c/256*M*2,M*2)),g<4&&(p+=x*(1-Math.abs(n(u/256*M+9,c/256*M,M))*1.8)),x*=.5}const m=c*256+u;i[m]=f,r[m]=d,a[m]=p}const o=new Uint8Array(256*256*4),l=(c,u)=>r[(u+256)%256*256+(c+256)%256];for(let c=0;c<256;c++)for(let u=0;u<256;u++){const f=c*256+u;o[f*4]=pe(.5+i[f]*.95)*255,o[f*4+1]=pe(.5+(l(u-1,c)-l(u+1,c))*1.5)*255,o[f*4+2]=pe(.5+(l(u,c-1)-l(u,c+1))*1.5)*255,o[f*4+3]=pe((a[f]-.35)*1.6)*255}const h=new Ni(o,256,256);return h.wrapS=h.wrapT=zi,h.magFilter=xn,h.minFilter=oi,h.generateMipmaps=!0,h.anisotropy=8,h.needsUpdate=!0,h},Mv=()=>{const e=document.createElement("canvas");e.width=512,e.height=256;const n=e.getContext("2d"),i=pn(12);n.fillStyle="rgb(38,52,24)",n.globalAlpha=.004,n.fillRect(0,0,512,256),n.globalAlpha=1,n.lineCap="round";const r=(o,l,h,c,u,f)=>{const d=Math.floor(c/4.4);let p=o,x=l;for(let m=0;m<d;m++){const g=m/d,M=p+Math.cos(h)*4.4,_=x+Math.sin(h)*4.4;if(n.strokeStyle="#4a3a26",n.lineWidth=Math.max(.8,u*(1-g)),n.beginPath(),n.moveTo(p,x),n.lineTo(M,_),n.stroke(),p=M,x=_,h+=(i()-.5)*.05,g>.04)for(const v of[-1,1])for(let w=0;w<2;w++){const S=h+v*(.5+i()*.6),E=(13+i()*8)*(1-g*.45)*(f?.85:1),y=.62+i()*.6;n.strokeStyle=`rgb(${Math.floor(46*y+g*26)},${Math.floor(74*y+g*26)},${Math.floor(30*y)})`,n.lineWidth=1.35,n.beginPath(),n.moveTo(p,x),n.lineTo(p+Math.cos(S)*E,x+Math.sin(S)*E),n.stroke()}if(!f&&m%7===2&&g<.92)for(const v of[-1,1])r(p,x,h+v*(.7+i()*.25),(1-g)*(90+i()*45)+20,1.6,1)}};r(4,256/2,0,486,5,0);const a=new On(e);return a.colorSpace=$e,a.anisotropy=4,a},yv=`#include <map_fragment>
  { vec2 px=fwidth(vMapUv)*vec2(512.,256.); diffuseColor.a*=1.+max(0.,log2(max(px.x,px.y)))*.42; }`,Kh=s=>{const t=[],e=[],n=[],i=[],r=[],a=pn(s?31:17),o=s?9.6:12.4,l=s?11:15,h=s?3.5:2.6,c=new B,u=new B,f=new B,d=new B,p=(M,_,v,w)=>{const S=t.length/3;M.forEach((E,y)=>{t.push(E.x,E.y,E.z),e.push(w.x,w.y,w.z),n.push(_[y][0],_[y][1]),i.push(v[y],v[y],v[y])}),r.push(S,S+1,S+2,S,S+2,S+3)};for(let M=0;M<l;M++){const _=M/(l-1),v=xe(s?1.3:2,o-.7,_**.92),w=h*(1-_)**.78+.5,S=_>.8?5:6;for(let E=0;E<S;E++){const y=M*1.1+E*6.2832/S+(a()-.5)*.5,A=w*(.82+a()*.32),L=xe(-.42,.35,_)+(a()-.5)*.16;u.set(Math.cos(y),L,Math.sin(y)).normalize(),f.set(-Math.sin(y),0,Math.cos(y)),d.crossVectors(u,f).normalize();const N=new B(Math.cos(y)*.75,.62,Math.sin(y)*.75).normalize();for(const F of _>.75?[.6,-.6]:[.42,-.5]){const H=A*.31;c.copy(f).multiplyScalar(Math.cos(F)*H).addScaledVector(d,Math.sin(F)*H);const W=new B(0,v,0),k=W.clone().addScaledVector(u,A);p([W.clone().sub(c),k.clone().sub(c),k.clone().add(c),W.clone().add(c)],[[0,0],[1,0],[1,1],[0,1]],[.3,1,1,.3],N)}}}for(let M=0;M<3;M++){const _=M*1.05;f.set(Math.cos(_),0,Math.sin(_)),p([f.clone().multiplyScalar(-.42).setY(o-1.7),f.clone().multiplyScalar(-.42).setY(o+.5),f.clone().multiplyScalar(.42).setY(o+.5),f.clone().multiplyScalar(.42).setY(o-1.7)],[[.25,0],[1,0],[1,1],[.25,1]],[.7,1.1,1.1,.7],new B(0,1,0))}const x=new Ce;x.setAttribute("position",new se(t,3)),x.setAttribute("normal",new se(e,3)),x.setAttribute("uv",new se(n,2)),x.setAttribute("color",new se(i,3)),x.setIndex(r);const m=new hn(.05,s?.27:.23,o-1,6,1,!0).translate(0,(o-1)/2-.2,0),g=m.attributes.uv;for(let M=0;M<g.count;M++)g.setXY(M,.012,.5);return m.setAttribute("color",new se(new Float32Array(g.count*3).map((M,_)=>[.62,.7,.95][_%3]),3)),Fi([x,m])},bv={zen:[[.1,.215,.45],[.045,.08,.2],[.0035,.0075,.021]],hor:[[.8,.53,.33],[.66,.25,.13],[.017,.028,.058]],anti:[[.4,.42,.52],[.2,.165,.27],[.012,.02,.043]],glow:[[1.7,.8,.3],[1.5,.42,.11],[0,0,0]],amb:[[.5,.56,.74],[.26,.24,.36],[.075,.112,.205]],gnd:[[.3,.22,.13],[.13,.08,.06],[.012,.016,.02]]},Sv=`varying vec3 vP; ${ps.replace("uniform sampler2D uVM,uVH,uVN,uNz; uniform float uSunT,uSunOn,uNight; uniform vec3 uCam;","uniform sampler2D uVM,uNz; uniform float uSunT,uSunOn,uNight,uTime,uDisc;")} uniform vec3 uSunD,uMoonD,uZen,uHor,uAnti,uGlow;
  float hs(vec3 p){ return fract(sin(dot(p,vec3(12.98,78.2,37.7)))*43758.5); }
  void main(){ vec3 d=normalize(vP); float y=max(d.y,0.), s=dot(d,uSunD), az=dot(normalize(d.xz+1e-5),normalize(uSunD.xz))*.5+.5; vec3 hz=mix(uAnti,uHor,smoothstep(.25,1.,az)); vec3 c=mix(hz,uZen,pow(smoothstep(0.,.62,y),.55)); float sp=max(s,0.);
    c+=uGlow*(pow(sp,5.)*.10+pow(sp,40.)*.34+pow(sp,400.)*1.5)*(1.-uNight*.5); vec2 u=d.xz/(y+.16); float n=texture2D(uNz,u*.055+uTime*.0004).r*.6+texture2D(uNz,u*vec2(.13,.21)-uTime*.0006).r*.4, k=smoothstep(.47,.72,n)*smoothstep(.02,.2,y)*(1.-smoothstep(.75,1.,y)*.6); vec3 cl=mix(uAnti*1.15,uGlow*.55+uHor*.75,smoothstep(.35,1.,az)*(1.-.35*smoothstep(.6,.8,n))); c=mix(c,cl+uNight*vec3(.006,.009,.018),k*.72);
    c+=vec3(16.,7.5,2.6)*smoothstep(.99975,.99988,s)*uDisc*(1.-smoothstep(.45,.56,uNight));
    if(uNight>.35){ vec3 g=d*260., q=floor(g); float st=step(.9955,hs(q))*smoothstep(.02,.2,y)*smoothstep(.32,.05,length(g-q-.5))*(1.-k*.8); c+=st*1.5*hs(q+3.)*smoothstep(.55,1.,uNight); float m=dot(d,uMoonD); float mn=smoothstep(.55,.9,uNight); c+=(vec3(.95,.97,1.)*smoothstep(.99965,.99975,m)*2.2+vec3(.10,.14,.22)*(pow(max(m,0.),300.)+.25*pow(max(m,0.),24.)))*mn; }
    float a=atan(d.z,d.x); float r1=.035+.05*texture2D(uNz,vec2(a*.35,.31)).r+.012*texture2D(uNz,vec2(a*1.9,.7)).r, r2=.02+.045*texture2D(uNz,vec2(a*.6,.83)).r; c=mix(c,mix(hz,uZen,.45)*.8,smoothstep(r1+.0015,r1-.0015,d.y)); c=mix(c,mix(hz,uZen,.3)*.62,smoothstep(r2+.0015,r2-.0015,d.y));
    gl_FragColor=vec4(c,1.); }`,Jh=(s,t)=>new Ve({side:zn,depthWrite:!1,uniforms:{...s,uDisc:{value:t}},vertexShader:"varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Sv});class $r extends of{constructor(t,e,n,i,r){super(t,e),this.head=n,this.buf=i,this.off=r}head;buf;off;static async load(t){const e=await _c("valley.bin"),n=new DataView(e).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,n))),r=i.route,a=r.length/3,o=[0,.17,.33,.53,.72,.87,1].map(c=>Math.round(c*a)),l=[];for(let c=0;c<a;c++)l.push(r[c*3]*10,r[c*3+1]*10);const h={bounds:{x0:-1300,x1:1200,z0:-1e3,z1:900},len:a*6,nodes:l,names:["Lake Road","East Shore","Deodar Climb","Cliff Road","West Bend","Crag Road"],roads:o.slice(1).map((c,u)=>[3,2,110,0,0,Array.from({length:c-o[u]+1},(f,d)=>(o[u]+d)%a)]),bld:[],lamps:[],trees:[],route:l,landmark:{}};return new $r(h,t,i,e,4+n)}H;lo;hi;segs=new Map;TR;RK;water;grass;flowers;terrain;far;near=[];dome;glass;smoke=new Jl(110,!0);tod=0;goal=0;first=!0;onTime=()=>{};patches=0;tufts=0;async build(t){const{N:e,M:n,hmin:i,hs:r,trees:a,rocks:o}=this.head,l=new Uint16Array(this.buf,this.off,e*e),h=new Uint8Array(this.buf,this.off+e*e*2,n*n*4),c=new Uint8Array(this.buf,this.off+e*e*2+n*n*4,e*e),u=this.off+e*e*3+n*n*4;this.TR=new Int16Array(this.buf.slice(u,u+a*8)),this.RK=new Int16Array(this.buf.slice(u+a*8,u+a*8+o*10));const f=this.H=new Float32Array(e*e),d=new Uint16Array(e*e),p=new Uint8Array(e*e*4),x=64,m=e/x;this.lo=new Float32Array(x*x).fill(1e9),this.hi=new Float32Array(x*x).fill(-1e9);for(let _=0;_<e*e;_++){f[_]=i+l[_]*r,d[_]=cd.toHalfFloat(f[_]);const v=Math.floor(_/e/m)*x+Math.floor(_%e/m);f[_]<this.lo[v]&&(this.lo[v]=f[_]),f[_]>this.hi[v]&&(this.hi[v]=f[_])}for(let _=0;_<e;_++)for(let v=0;v<e;v++){const w=_*e+v,S=f[_*e+Math.max(0,v-1)]-f[_*e+Math.min(e-1,v+1)],E=f[Math.max(0,_-1)*e+v]-f[Math.min(e-1,_+1)*e+v],y=Math.hypot(S,10,E);p[w*4]=S/y*127.5+127.5,p[w*4+1]=E/y*127.5+127.5,p[w*4+2]=c[w],p[w*4+3]=255}const g=(_,v,w,S,E)=>{const y=new Ni(_,v,v,w,S);return y.magFilter=xn,y.minFilter=E?oi:xn,y.generateMipmaps=E,E&&(y.anisotropy=4),y.needsUpdate=!0,y};Ze.uVH.value=g(d,e,ia,Ln,!1),Ze.uVM.value=g(h.slice(),n,Zn,Yn,!1),Ze.uVN.value=g(p,e,Zn,Yn,!0),Ze.uNz.value=_v(),rf.light=$h,yn.uBakeOn.value=0;{const _=new Ni(new Uint8Array([0,255,0,255]),1,1);_.needsUpdate=!0,yn.uBake.value=_}this.scene.fog=null,this.scene.background=null;const M=this.head.route.length/3;for(let _=0;_<M;_++){const v=this.key(this.rx(_),this.rz(_),40);for(let w=-1;w<=1;w++)for(let S=-1;S<=1;S++){const E=v+(w<<12)+S;let y=this.segs.get(E);y||this.segs.set(E,y=[]),y.push(_)}}this.ground=(_,v)=>this.floor(_,v),this.hemi=new Fu(16777215,16777215,Math.PI),this.sun=new Bu(16777215,1),this.scene.add(this.hemi,this.sun,this.sun.target);{const _=this.sun.shadow,v=_.camera;_.mapSize.set(2048,2048),v.left=v.bottom=-105,v.right=v.top=105,v.near=5,v.far=640,_.bias=-5e-4,_.normalBias=.12,_.radius=2.4,this.sun.castShadow=!0}this.cones=new cn(new Ce,new Qe,1),this.makeSky(),this.makeTerrain(),await new Promise(_=>setTimeout(_,0)),this.makeRoad(),this.makeWater(),this.makeTrees(),await new Promise(_=>setTimeout(_,0)),this.makeRocks(),this.makeHuts(),this.makeMeadow(),this.chart(),this.scene.add(this.smoke.mesh),this.noReflect.push(this.smoke.mesh);for(const[_,v]of this.wallTmp)this.walls.set(_,new Float32Array(v));this.wallTmp.clear(),this.apply(0)}rx(t){const e=this.head.route.length/3;return this.head.route[(t%e+e)%e*3]}rz(t){const e=this.head.route.length/3;return this.head.route[(t%e+e)%e*3+1]}ry(t){const e=this.head.route.length/3;return this.head.route[(t%e+e)%e*3+2]}land(t,e){const i=pe((t+Ci/2)/Ci*1024-.5,0,1022.999),r=pe((e+Ci/2)/Ci*1024-.5,0,1024-1.001),a=Math.floor(i),o=Math.floor(r),l=i-a,h=r-o,c=this.H,u=o*1024+a;return(c[u]*(1-l)+c[u+1]*l)*(1-h)+(c[u+1024]*(1-l)+c[u+1024+1]*l)*h}hit={d:99,y:0};roadAt(t,e){const n=this.hit;n.d=99;const i=this.segs.get(this.key(t,e,40));if(i)for(const r of i){const a=this.rx(r),o=this.rz(r),l=this.rx(r+1)-a,h=this.rz(r+1)-o,c=pe(((t-a)*l+(e-o)*h)/(l*l+h*h)),u=Math.hypot(t-a-l*c,e-o-h*c);u<n.d&&(n.d=u,n.y=this.ry(r)+(this.ry(r+1)-this.ry(r))*c)}return n}floor(t,e){const n=this.roadAt(t,e);if(n.d<5.8)return n.y;const i=this.land(t,e);return n.d<9?xe(n.y,i,xi(5.8,9,n.d)):i}onRoad(t,e){return this.roadAt(t,e).d<5.9}makeSky(){this.dome=new he(new Bs(4200,32,20),Jh(Ze,1)),this.dome.renderOrder=-30,this.dome.frustumCulled=!1,this.scene.add(this.dome)}environment(t){const e=this.tod;this.apply(t);const n={};for(const u in Ze){const f=Ze[u].value;n[u]={value:f?.clone&&!f.isTexture?f.clone():f}}const i=new pr;i.add(new he(new Bs(90,32,20),Jh(n,0)));const r=new Xt(...t?[.006,.009,.01]:[.17,.15,.07]),a=new Xt(...t?[.004,.007,.013]:[.16,.15,.13]),o=new he(new Qr(80,24).rotateX(-Math.PI/2),new Qe({color:r}));o.position.y=-1.3,i.add(o);const l=pn(4);for(let u=0;u<26;u++){const f=u*.2417,d=new he(new zs(9+l()*6,5+l()*12,5),new Qe({color:a.clone().multiplyScalar(.7+l()*.7)}));d.position.set(Math.cos(f)*55,1,Math.sin(f)*55),i.add(d)}const h=new na(this.renderer),c=h.fromScene(i,0,.1,200,{size:256}).texture;return this.apply(e),c}nodeA;static RANGE=[300,600,1200,2400,4800,9600,1e9];makeTerrain(){const e=[],n=[];for(let a=0;a<=32;a++)for(let o=0;o<=32;o++)e.push(o,0,a);for(let a=0;a<32;a++)for(let o=0;o<32;o++){const l=a*33+o,h=l+32+1;n.push(l,h,l+1,l+1,h,h+1)}const i=new Va;i.setAttribute("position",new se(e,3)),i.setAttribute("normal",new se(e.map((a,o)=>o%3===1?1:0),3)),i.setIndex(n),this.nodeA=new bi(new Float32Array(400*4),4),this.nodeA.setUsage(Vf),i.setAttribute("aN",this.nodeA),i.instanceCount=0;const r=new en({roughness:1,envMapIntensity:0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2});r.onBeforeCompile=a=>{$h(a),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aN; varying vec3 vW; ${ps}
        float hh(vec2 w){ return texture2D(uVH,vuv(w)).r; }`).replace("#include <begin_vertex>",`vec2 gg=position.xz, ww=aN.xy+gg/32.*aN.z; float dd=distance(vec3(ww.x,hh(ww),ww.y),uCam), mk=clamp((dd/aN.w-.88)/.12,0.,1.); gg-=mod(gg,2.)*mk; ww=aN.xy+gg/32.*aN.z; float h0=hh(ww);
        vec4 nt=texture2D(uVN,vuv(ww)); float st=1.-sqrt(max(0.,1.-dot(nt.xy*2.-1.,nt.xy*2.-1.))); float rk=smoothstep(.16,.4,st)*smoothstep(.22,.4,nt.z)*(1.-smoothstep(120.,280.,dd)); vec4 dn=texture2D(uNz,ww*.031), d2=texture2D(uNz,ww*.107); h0+=rk*((dn.r-.5)*7.+(d2.r-.5)*3.2);
        vec3 transformed=vec3(ww.x,h0,ww.y); vW=transformed;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("float vShade(vec3 w){",Zh+`
float vShade(vec3 w){`).replace("#include <color_fragment>","vec4 nt=texture2D(uVN,vuv(vW.xz)), mm=texture2D(uVM,vuv(vW.xz)); vec3 n0=vec3(nt.x*2.-1.,0.,nt.y*2.-1.); n0.y=sqrt(max(.02,1.-dot(n0,n0))); vec3 nn; float rgh; diffuseColor.rgb=surf(vW,normalize(n0),nt.z*51.,mm,distance(vW,uCam),nn,rgh);").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgh;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(nn,0.)).xyz);").replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=.35+.65*mm.g;")},this.terrain=new he(i,r),this.terrain.frustumCulled=!1,this.terrain.receiveShadow=!0,this.scene.add(this.terrain)}wedge=[0,0,0,0];pick(t,e,n,i,r){const a=this.wedge,o=i*.7072;if(i<3e3){const g=e+i/2-t.x,M=n+i/2-t.z;if(g*a[0]+M*a[1]<-o||g*a[2]+M*a[3]<-o)return}const l=Math.max(1,Math.round(i/80)),h=Math.round((e+Ci/2)/80),c=Math.round((n+Ci/2)/80);let u=1e9,f=-1e9;const d=Math.max(1,l>>3);for(let g=0;g<l;g+=d)for(let M=0;M<l;M+=d){const _=(c+g)*64+h+M;this.lo[_]<u&&(u=this.lo[_]),this.hi[_]>f&&(f=this.hi[_])}const p=Math.max(e-t.x,0,t.x-e-i),x=Math.max(n-t.z,0,t.z-n-i),m=Math.max(u-t.y,0,t.y-f);if(r&&Math.hypot(p,m,x)<$r.RANGE[r-1]){const g=i/2;this.pick(t,e,n,g,r-1),this.pick(t,e+g,n,g,r-1),this.pick(t,e,n+g,g,r-1),this.pick(t,e+g,n+g,g,r-1);return}this.patches<400&&this.nodeA.setXYZW(this.patches++,e,n,i,$r.RANGE[r])}makeRoad(){const t=this.head.route.length/3,e=[],n=[],i=[],r=[-7.9,-5.75,5.75,7.9],a=[-.75,0,0,-.75];let o=0;for(let S=0;S<=t;S++){const E=this.rx(S+1)-this.rx(S-1),y=this.rz(S+1)-this.rz(S-1),A=Math.hypot(E,y),L=-y/A,N=E/A;if(r.forEach((F,H)=>{e.push(this.rx(S)+L*F,this.ry(S)+a[H],this.rz(S)+N*F),n.push(F,o)}),S)for(let F=0;F<3;F++){const H=(S-1)*4+F;i.push(H,H+1,H+4,H+1,H+5,H+4)}o+=Math.hypot(this.rx(S+1)-this.rx(S),this.rz(S+1)-this.rz(S))}const l=new Ce;l.setAttribute("position",new se(e,3)),l.setAttribute("aR",new se(n,2)),l.setIndex(i),l.computeVertexNormals();const h={uAsph:{value:Ju()},uStone:{value:Qu()},uDmg:{value:ju()}},c=new en({roughness:.9,envMapIntensity:.2,side:ke});c.onBeforeCompile=S=>{sn(S,!1),Object.assign(S.uniforms,h),S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aR; varying vec2 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aR;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vR; uniform sampler2D uAsph,uStone,uDmg; float ln(float d,float w){ float f=max(fwidth(d),.001); return clamp((w-abs(d))/f+.5,0.,1.)*min(1.,w*2./f); }`).replace("#include <color_fragment>",`vec4 t1=texture2D(uStone,vW.xz*.31), t2=texture2D(uAsph,vW.xz*.017), tm=texture2D(uAsph,vW.zx*.11), dg=texture2D(uDmg,vW.xz*.052); float x=vR.x, s=vR.y, ax=abs(x), fd=1.-smoothstep(120.,420.,length(vW-cameraPosition)); vec3 gN=normalize(vec3((t1.r-.5)*.9*fd+(tm.r-.5)*.25,1.,(t1.g-.5)*.9*fd+(tm.g-.5)*.25));
        vec3 c=vec3(.082,.08,.078)*(.3+1.55*t1.b)*(.62+.38*t2.b+.38*tm.b); float trk=exp(-pow((abs(ax-2.75)-.82)/.3,2.)); c*=1.-.15*trk; c*=mix(1.,.62,dg.g*.8); c=mix(c,vec3(.014),dg.r*.75);
        float md=max(ln(ax-5.2,.075),ln(x,.075)*step(mod(s,12.),5.)); vec3 pc=mix(vec3(.62),vec3(.62,.44,.08),step(ax,1.)); c=mix(c,pc,md*(.5+.55*t1.b)*(1.-.7*dg.r)*mix(1.,smoothstep(.28,.5,tm.b),.5)*.88);
        float ed=smoothstep(4.7,5.75,ax+(tm.b-.5)*1.7+(t2.b-.5)*.8); vec3 gr=mix(vec3(.13,.12,.105),vec3(.24,.22,.19),t1.r)*(.5+t1.b); c=mix(c,gr,ed*.85); c=mix(c,gr*vec3(.8,.85,.6),smoothstep(6.4,7.8,ax)*.5); diffuseColor.rgb=c;`).replace("#include <normal_fragment_maps>","if(ax<5.8) normal=normalize((viewMatrix*vec4(gN,0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(1.,.85,.5)*uNight*1.6*(ln(x,.055)*ln(mod(s,12.)-8.,.055)+ln(ax-5.2,.05)*ln(mod(s,12.)-2.,.055))*(1.-smoothstep(45.,120.,length(vW-cameraPosition)));")};const u=new he(l,c);u.frustumCulled=!1,u.receiveShadow=!0,this.scene.add(u),this.noReflect.push(u);const f=[],d=[];for(const S of[-1,1]){let E=null;for(let y=0;y<=t;y++){const A=this.rx(y+1)-this.rx(y),L=this.rz(y+1)-this.rz(y),N=Math.hypot(A,L),F=-L/N*S,H=A/N*S,W=this.rx(y)+F*6.75,k=this.rz(y)+H*6.75,Y=this.ry(y);if(Math.min(this.land(W+F*15,k+H*15),this.land(W+F*36,k+H*36))<Y-1.5){for(const K of[.25,.75])f.push(new ge().makeRotationY(Math.atan2(A,L)).setPosition(W+A*K,Y+(this.ry(y+1)-Y)*K-.28,k+L*K));E&&this.wall(E,[W,k]),E=[W,k]}else E&&this.wall(E,[W,k]),E=null,y%5===0&&y<t&&(d.push(new ge().makeRotationY(Math.atan2(A,L)).setPosition(W,Y-.35,k)),this.post(W,k,.08))}}const p=(S,E)=>{const y=S.attributes.position,A=[];for(let L=0;L<y.count;L++)A.push(...E(y.getY(L),y.getZ(L)));return S.setAttribute("color",new se(A,3)),S},x=(S,E,y)=>p(new Un(.42,.95,E-S).translate(0,.4,(S+E)/2),()=>y),m=[.6,.59,.55],g=[.03,.03,.032],M=Fi([x(-1,-.34,m),x(-.34,.34,g),x(.34,1,m)]),_=new en({vertexColors:!0,roughness:.85});_.onBeforeCompile=S=>{sn(S,!1),S.fragmentShader=S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=.55+.8*texture2D(uNz,vW.xz*.4+vW.y).r;`)};const v=(S,E,y)=>{const A=new cn(S,E,Math.max(1,y.length));return y.forEach((L,N)=>A.setMatrixAt(N,L)),A.count=y.length,A.frustumCulled=!1,A.castShadow=A.receiveShadow=!0,this.scene.add(A),this.noReflect.push(A),A};this.kerbCount=f.length,v(M,_,f),v(Fi([p(new Un(.1,1.25,.1).translate(0,.62,0),S=>S>1?[.5,.03,.03]:[.62,.62,.6])]),_,d);const w=new cn(new Un(.07,.1,.13).translate(0,.95,0),this.refl=new Qe({color:16777215}),d.length);d.forEach((S,E)=>w.setMatrixAt(E,S)),w.frustumCulled=!1,this.scene.add(w),this.noReflect.push(w)}refl;makeWater(){const t=new Ve({transparent:!0,uniforms:{...Ze,uReflect:this.reflect,uReflM:this.reflectM,uReflOn:this.roadU.uReflOn},vertexShader:"varying vec3 vW; varying vec4 vRef; uniform mat4 uReflM; void main(){ vW=position; vRef=uReflM*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 vW; varying vec4 vRef; uniform sampler2D uReflect; uniform float uTime,uReflOn; uniform vec3 uSunD,uSunC,uMoonD,uAmb,uHor,uZen; ${ps}
      void main(){ vec3 V=cameraPosition-vW; float D=length(V); V/=D; vec2 p=vW.xz; float t=uTime; float calm=.35+.65*smoothstep(.35,.7,texture2D(uNz,p*.0031+t*.0011).r);
        vec2 n1=texture2D(uNz,p*.052+vec2(.013,.007)*t).gb-.5, n2=texture2D(uNz,p*.121-vec2(.011,.019)*t).gb-.5, n3=texture2D(uNz,p*.017+vec2(-.004,.006)*t).gb-.5; float fd=1./(1.+D*.006); vec2 r=(n1*.55*fd+n2*.5*fd*fd+n3*.5)*calm*.3; vec3 N=normalize(vec3(r.x,1.,r.y));
        float dep=max(0.,-texture2D(uVH,vuv(p)).r), sh=vShade(vW), fr=.02+.98*pow(1.-max(dot(N,V),0.),5.); fr=min(fr,.92); vec2 ruv=vRef.xy/vRef.w+r*vec2(.22,.34)/(1.+D*.004); vec3 sky=mix(uHor,uZen,.35), R=mix(sky,texture2D(uReflect,clamp(ruv,.002,.998)).rgb,uReflOn);
        vec3 lit=uAmb*.9+uSunC*sh*.10; vec3 body=mix(vec3(.10,.30,.27),vec3(.006,.045,.058),1.-exp(-dep*.28))*lit; body=mix(vec3(.13,.12,.10)*lit,body,1.-exp(-dep*1.6));
        vec3 L=mix(uSunD,uMoonD,step(uSunOn,.5)), Hv=normalize(L+V); float nh=max(dot(N,Hv),0.); vec3 c=mix(body,R,fr)+uSunC*sh*(pow(nh,900.)*9.+pow(nh,140.)*.7)*fr*3.;
        float fo=smoothstep(.42,.05,dep+.16*sin(t*.7+texture2D(uNz,p*.03).r*14.))*smoothstep(.42,.6,texture2D(uNz,p*.35+t*.01).r); c+=fo*.35*lit; gl_FragColor=vec4(min(c,vec3(9.)),smoothstep(0.,.22,dep)); }`});this.water=new he(new on(1500,1050,1,1).rotateX(-Math.PI/2),t),this.water.renderOrder=-6,this.scene.add(this.water),this.noReflect.push(this.water)}lake=new li(new B(-660,-1,-430),new B(660,1,430));fru=new xs;mat=new ge;lakeSeen(t){return t.updateMatrixWorld(),this.fru.setFromProjectionMatrix(this.mat.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),this.fru.intersectsBox(this.lake)}cells2=new Map;cast;makeTrees(){const t=Mv(),e=[Kh(!1),Kh(!0)],n=this.TR.length/4,i=128,r=new en({map:t,alphaTest:.42,side:ke,vertexColors:!0,roughness:.9,envMapIntensity:0});r.onBeforeCompile=d=>{sn(d,!1),d.uniforms.uTime=yn.uTime,d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ float ph=instanceMatrix[3].x*.13+instanceMatrix[3].z*.17; transformed.xz+=vec2(sin(uTime*1.1+ph+position.y*.4),cos(uTime*.9+ph))*.012*position.y+sin(uTime*3.1+position.x*3.+ph)*.02*length(position.xz); }`),d.fragmentShader=d.fragmentShader.replace("#include <map_fragment>",yv+`
  if(vMapUv.x<.0125&&vMapUv.x>.0115) diffuseColor.rgb*=.25+1.1*texture2D(uNz,vec2((vW.x+vW.z)*1.3,vW.y*.16)).r;`).replace("float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;","float faceDirection=1.;").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace("#include <lights_fragment_end>",Yh(.5))};for(const d of e){const p=new cn(d,r,420);p.count=0,p.frustumCulled=!1,p.receiveShadow=!0,this.scene.add(p),this.near.push(p),this.noReflect.push(p)}this.treesNear=this.near[0];{const d=[[2.5,2.1,5.2],[2,4.6,4.6],[1.35,7.2,4.6]].map(([p,x,m])=>new zs(p,m,7,1,!0).translate(0,x+m/2-.6,0));this.cast=new cn(Fi([...d,new hn(.15,.2,3,5,1,!0).translate(0,1.3,0)]),new Qe({colorWrite:!1,depthWrite:!1}),900),this.cast.castShadow=!0,this.cast.frustumCulled=!1,this.cast.count=0,this.scene.add(this.cast),this.noReflect.push(this.cast)}const a=new bn(512,512,{samples:4,generateMipmaps:!0,minFilter:oi}),o=new pr,l=new _r(-7,7,13.6,-.4,.1,40),h=new Qe({map:t,alphaTest:.35,side:ke,vertexColors:!0});l.position.z=20,e.forEach((d,p)=>{const x=new he(d,h);x.position.x=p?3.5:-3.5,o.add(x)});{const d=this.renderer,p=d.getClearColor(new Xt),x=d.getClearAlpha();d.setClearColor(1779218,0),d.setRenderTarget(a),d.clear(),d.render(o,l),d.setRenderTarget(null),d.setClearColor(p,x)}const c=new Float32Array(n*4),u=new Va;u.setAttribute("position",new se([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),u.setIndex([0,1,2,0,2,3]);for(let d=0;d<n;d++){const p=this.TR[d*4]/5,x=this.TR[d*4+1]/5,m=this.TR[d*4+2]/100,g=this.TR[d*4+3];c.set([p,this.land(p,x)-.25,x,(g&1?-1:1)*m],d*4),this.dRoad(p,x)<160&&this.post(p,x,.24*m);const M=this.key(p,x,i);this.cells2.has(M)||this.cells2.set(M,[]),this.cells2.get(M).push(d)}this.TP=c,u.setAttribute("aT",new bi(c,4)),u.instanceCount=n;const f=new Ve({side:ke,uniforms:{...Ze,tImp:{value:a.texture},uHemS:{value:this.hemi.color},uHemG:{value:this.hemi.groundColor}},vertexShader:`attribute vec4 aT; varying vec2 vU; varying vec3 vW,vNn; varying float vS; ${ps} uniform vec3 uSunD; void main(){ float s=abs(aT.w); vec3 c=aT.xyz, d=cameraPosition-c; float D=distance(c,uCam); vec3 f=normalize(vec3(d.x,0.,d.z)), r=vec3(f.z,0.,-f.x); vW=c+r*position.x*7.*s+vec3(0.,position.y*14.*s-.4*s,0.); vU=vec2((position.x+.5)*.5+(aT.w<0.?.5:0.),position.y); vNn=r*position.x*1.7+f*.62+vec3(0.,.35,0.); vS=.82+.36*fract(aT.x*.37+aT.z*.71); gl_Position=D<96.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(vW,1.); }`,fragmentShader:`varying vec2 vU; varying vec3 vW,vNn; varying float vS; uniform sampler2D tImp; uniform vec3 uSunD,uSunC,uMoonD,uHemS,uHemG; ${ps} void main(){ vec4 t=texture2D(tImp,vU); if(t.a<.36) discard; vec3 n=normalize(vNn), L=mix(uSunD,uMoonD,step(uSunOn,.5)), V=normalize(cameraPosition-vW); float sh=vShade(vW), th=pow(max(dot(-V,L),0.),3.)*.4; vec3 a=t.rgb/max(t.a,.5)*vS; gl_FragColor=vec4(a*(uSunC*sh*(max(dot(n,L),0.)+th)/3.1416+mix(uHemG,uHemS,n.y*.5+.5)*(.55+.45*vU.y)),1.); }`});this.far=new he(u,f),this.far.frustumCulled=!1,this.scene.add(this.far)}TP;dRoad(t,e){const n=this.head.route.length/3;let i=1e9;for(let r=0;r<n;r+=5){const a=(this.rx(r)-t)**2+(this.rz(r)-e)**2;a<i&&(i=a)}return Math.sqrt(i)}makeRocks(){const t=new en({roughness:1,envMapIntensity:0});t.onBeforeCompile=r=>{sn(r,!1),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vNw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vNw=mat3(instanceMatrix)*normal;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vNw;`).replace("float vShade(vec3 w){",Zh+`
float vShade(vec3 w){`).replace("#include <color_fragment>","vec3 nn; float rgh; vec4 mm=vec4(0.,1.,0.,0.); { vec3 q=normalize(vNw); q.y=min(q.y,.72); diffuseColor.rgb=surf(vW*vec3(1.9,1.9,1.9)+vec3(0.,20.,0.),normalize(q),40.,mm,distance(vW,uCam)*.6,nn,rgh); }").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(normalize(vNw+(nn-normalize(vNw))*.6),0.)).xyz);")};const e=(r,a)=>{const o=new gc(1,r),l=o.attributes.position,h=pn(a),c=Array.from({length:9},()=>new B(h()-.5,h()-.5,h()-.5).normalize()),u=new B;for(let p=0;p<l.count;p++){u.fromBufferAttribute(l,p);let x=1;for(const m of c)x=Math.min(x,.74/Math.max(.35,u.dot(m)));x*=1+.07*Math.sin(u.x*9+a)*Math.cos(u.z*8+u.y*5),l.setXYZ(p,u.x*x*1.25,u.y*x*.85,u.z*x)}o.deleteAttribute("uv");const f=new Map;o.computeVertexNormals();const d=o.attributes.normal;for(let p=0;p<l.count;p++){const x=`${l.getX(p).toFixed(3)},${l.getY(p).toFixed(3)},${l.getZ(p).toFixed(3)}`;f.set(x,(f.get(x)||new B).add(u.fromBufferAttribute(d,p)))}for(let p=0;p<l.count;p++){const x=f.get(`${l.getX(p).toFixed(3)},${l.getY(p).toFixed(3)},${l.getZ(p).toFixed(3)}`).clone().normalize().multiplyScalar(.5).add(u.fromBufferAttribute(d,p).multiplyScalar(.5)).normalize();d.setXYZ(p,x.x,x.y,x.z)}return o},n=this.RK,i=[[],[],[]];for(let r=0;r<n.length/5;r++)i[n[r*5+3]>180?2:r%2].push(r);[e(1,3),e(1,8),e(3,5)].forEach((r,a)=>{const o=new cn(r,t,Math.max(1,i[a].length)),l=new ui,h=new hi,c=new ge;i[a].forEach((u,f)=>{const d=n[u*5+3]/100,p=n[u*5+4]/100,x=n[u*5]/10,m=n[u*5+1]/10;o.setMatrixAt(f,c.compose(new B(x,n[u*5+2]/10+d*.35,m),h.setFromEuler(l.set(Math.sin(p*3)*.35,p,Math.cos(p*5)*.35)),new B(d,d,d))),this.post(x,m,d*.85)}),o.count=i[a].length,o.frustumCulled=!1,o.castShadow=o.receiveShadow=!0,this.scene.add(o)})}makeHuts(){const t=[],e=[],n=[],i=(f,d,p)=>{for(const x of[0,1,2,0,2,3])f.push(...d[x]),f===t&&e.push(...p)},r=[[.24,.045,.03],[.05,.13,.085],[.06,.09,.15]],a=[.165,.098,.052],o=[.06,.036,.02],l=[.2,.19,.175];for(const[f,d,p,x,m]of this.head.huts){const g=this.land(f,d),M=Math.cos(p),_=Math.sin(p),v=(F,H,W)=>[f+(F*M+W*_)*x,g+H*x,d+(W*M-F*_)*x],w=(F,H,W,k,Y,O,K,et=t)=>{const lt=[v(F,W,Y),v(H,W,Y),v(H,W,O),v(F,W,O),v(F,k,Y),v(H,k,Y),v(H,k,O),v(F,k,O)];for(const gt of[[3,2,6,7],[1,0,4,5],[2,1,5,6],[0,3,7,4],[7,6,5,4],[0,1,2,3]])i(et,gt.map(Et=>lt[Et]),K)},S=4.2,E=3.1,y=3.5,A=6.1;w(-S-.15,S+.15,-1.5,.75,-E-.15,E+.15,l);for(let F=0;F<9;F++){const H=.75+F*(y-.75)/9,W=a.map(Y=>Y*(.8+F*7%5*.1)),k=F%2?.22:0;w(-S-k,S+k,H,H+.27,-E,E,W),w(-S+.04,S-.04,H+.27,H+.31,-E+.04,E-.04,o),w(-S,S,H,H+.27,-E-(.22-k),E+(.22-k),W)}for(const F of[-1,1]){const H=[v(F*S,y,-E),v(F*S,y,E),v(F*S,A-.15,0)],W=F>0?[H[1],H[0],H[2],H[2]]:[H[0],H[1],H[2],H[2]];i(t,W,a)}for(const F of[-1,1])for(let H=0;H<12;H++){const W=-S-.7+H*(2*S+1.4)/12,k=W+(2*S+1.4)/12,Y=r[m].map(gt=>gt*(H%2?1:.78)),O=F*(E+.85),K=y-.62,et=[v(W,K,O),v(k,K,O),v(k,A,0),v(W,A,0)],lt=et.map(gt=>[gt[0],gt[1]-.14*x,gt[2]]);i(t,F>0?et:[...et].reverse(),Y),i(t,F>0?[...lt].reverse():lt,o),i(t,F>0?[lt[0],lt[1],et[1],et[0]]:[lt[1],lt[0],et[0],et[1]],o)}w(1.7,2.5,3.8,7.1,-1.5,-.7,l),w(-1.2,-.1,.75,2.85,E+.02,E+.3,o),w(-S,S,.55,.75,E,E+1.9,a);for(const F of[-S+.1,-1.4,1.4,S-.1])w(F-.09,F+.09,.75,y-.45,E+1.65,E+1.83,a);w(-S,S,y-.55,y-.4,E+1.6,E+1.86,a),w(.2,S,1.55,1.65,E+1.7,E+1.78,a),w(-S,-1.5,1.55,1.65,E+1.7,E+1.78,a);const L=(F,H,W,k)=>{w(F-W-.1*+(W>.1),F+W+.1*+(W>.1),1.45,2.8,H-k-.1*+(k>.1),H+k+.1*+(k>.1),[.3,.27,.22]);const Y=.03,O=W>.1;for(const K of[-1,1])for(const et of[0,1])O?w(F+K*(W/2)-W/2+.05,F+K*(W/2)+W/2-.05,1.55+et*.6,2.1+et*.6,H-k-Y,H+k+Y,[],n):w(F-W-Y,F+W+Y,1.55+et*.6,2.1+et*.6,H+K*(k/2)-k/2+.05,H+K*(k/2)+k/2-.05,[],n)};L(1.7,E+.24,.75,.05),L(-2.75,E+.24,.7,.05),L(1.6,-E-.24,.75,.05),L(-1.6,-E-.24,.75,.05),L(S+.24,0,.05,.75),L(-S-.24,0,.05,.75),w(S+.02,S+.06,3.9,4.6,-.35,.35,[],n),w(-S-.06,-S-.02,3.9,4.6,-.35,.35,[],n);const N=[[-S,-E],[S,-E],[S,E+1.8],[-S,E+1.8]].map(([F,H])=>{const W=v(F,0,H);return[W[0],W[2]]});N.forEach((F,H)=>this.wall(F,N[(H+1)%4]))}const h=(f,d,p)=>{const x=new Ce;x.setAttribute("position",new se(f,3)),d&&x.setAttribute("color",new se(d,3)),x.computeVertexNormals();const m=new he(x,p);return this.scene.add(m),m},c=new en({vertexColors:!0,roughness:.8,side:ke,envMapIntensity:.3});c.onBeforeCompile=f=>{sn(f,!1),f.fragmentShader=f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=.6+.8*texture2D(uNz,vec2(vW.x+vW.z,vW.y*5.)*.11).r;`)};const u=h(t,e,c);u.castShadow=u.receiveShadow=!0,h(n,null,this.glass=new Qe({color:16777215}))}makeMeadow(){const t=ks,e=(l,h,c,u,f,d)=>{const p=pn(u),x=new Float32Array(h*4);for(let _=0;_<h;_++)x.set([p()*c,p()*c,p(),p()],_*4);const m=new Va;m.index=l.index;for(const _ in l.attributes)m.setAttribute(_,l.attributes[_]);m.setAttribute("aG",new bi(x,4)),m.instanceCount=h;const g=new en({vertexColors:!0,side:ke,roughness:.85,envMapIntensity:0});g.onBeforeCompile=_=>{sn(_,!1),_.uniforms.uTime=yn.uTime,_.uniforms.uAt=this.at,_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aG; uniform float uTime; uniform vec2 uAt; varying vec3 vTint; ${ps}`).replace("#include <beginnormal_vertex>",`vec2 wp=aG.xy+${c}.*floor((uAt-aG.xy)/${c}.+.5); vec4 mm=texture2D(uVM,vuv(wp)), nt=texture2D(uVN,vuv(wp)), q1=texture2D(uNz,wp*.0047), q2=texture2D(uNz,wp.yx*.041); float hg=texture2D(uVH,vuv(wp)).r, dc=distance(wp,uCam.xz), rd=nt.z*51.; float sz=step(.3,mm.b)*smoothstep(7.4,9.5,rd+aG.z)*smoothstep(1.2,2.,hg)*(1.-smoothstep(${(c*.36).toFixed(1)},${(c*.5).toFixed(1)},distance(wp,uAt))); ${f}
          float ca=cos(aG.w*6.283), sa=sin(aG.w*6.283); vec3 lp=position; lp.xz=mat2(ca,sa,-sa,ca)*lp.xz; vec3 objectNormal=normalize(vec3(0.,1.,0.)+.35*vec3(ca,0.,sa));`).replace("#include <begin_vertex>",`float wv=sin(uTime*1.7+wp.x*.35+wp.y*.22)*.5+sin(uTime*3.3+wp.x*1.1-wp.y*.7)*.22; lp.xz+=vec2(.8,-.45)*wv*.22*lp.y*lp.y*${d.toFixed(1)}; vec3 transformed=sz<.02?vec3(0.,-99.,0.):vec3(wp.x,hg,wp.y)+lp*sz;`).replace(/vW=\(modelMatrix\*wp4\)\.xyz;/,"vW=transformed;"),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTint;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=vTint;`).replace("float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;","float faceDirection=1.;").replace("#include <lights_fragment_end>",Yh(d>1.5?2.6:1.5))};const M=new he(m,g);return M.frustumCulled=!1,M.receiveShadow=!0,this.scene.add(M),this.noReflect.push(M),M},n=pn(5),i=[],r=[],a=[];for(let l=0;l<11;l++){const h=n()*6.283,c=Math.sqrt(n())*.46,u=Math.cos(h)*c,f=Math.sin(h)*c,d=.3+n()*.42,p=.024+n()*.015,x=n()*6.283,m=Math.cos(x),g=Math.sin(x),M=.1+n()*.2,_=i.length/3;for(const[v,w,S]of[[0,1,0],[.55,.8,.32]])for(const E of[-1,1]){i.push(u-g*p*w*E+m*M*S,d*v,f+m*p*w*E+g*M*S);const y=.4+v*1.05;r.push(y,y,y)}i.push(u+m*M,d,f+g*M),r.push(1.75,1.6,1.2),a.push(_,_+1,_+2,_+1,_+3,_+2,_+2,_+3,_+4)}const o=(l,h,c)=>{const u=new Ce;return u.setAttribute("position",new se(l,3)),u.setAttribute("normal",new se(l.map((f,d)=>d%3===1?1:0),3)),u.setAttribute("color",new se(h,3)),u.setIndex(c),u};this.tufts=t?4500:16e3,this.grass=e(o(i,r,a),this.tufts,84,8,"sz*=(.55+.75*aG.z)*mix(1.,1.6,smoothstep(8.,40.,dc))*(1.-.55*mm.a)*smoothstep(.2,.42,q2.r+.1); vTint=mix(vec3(.075,.118,.024),vec3(.215,.2,.062),clamp(q1.g*.9+(q2.r-.3)*.7,0.,1.))*(.85+.3*aG.w);",1);{const l=[],h=[],c=[],u=[.12,.2,.05];l.push(-.008,0,0,.008,0,0,.008,.5,0,-.008,.5,0);for(let p=0;p<4;p++)h.push(...u.map(x=>-x));c.push(0,1,2,0,2,3);for(let p=0;p<6;p++){const x=p*1.0472,m=Math.cos(x),g=Math.sin(x),M=l.length/3;l.push(0,.5,0,m*.055-g*.038,.535,g*.055+m*.038,m*.115,.55,g*.115,m*.055+g*.038,.535,g*.055-m*.038),h.push(.55,.5,.3,1,1,1,1.15,1.15,1.15,1,1,1),c.push(M,M+1,M+2,M,M+2,M+3)}this.flowers=e(o(l,h,c),t?900:3200,80,21,"float pt=texture2D(uNz,wp*.021+.3).r; sz*=(.75+.6*aG.z)*step(.5,pt+aG.w*.08)*(1.-mm.a)*mix(1.,1.7,smoothstep(8.,40.,dc)); float hu=fract(aG.z*7.13+floor(pt*9.)*.31); vTint=hu<.34?vec3(.72,.05,.022):hu<.58?vec3(.86,.56,.05):hu<.8?vec3(.40,.17,.66):vec3(.86,.82,.74);",2);const f=this.flowers.material,d=f.onBeforeCompile;f.onBeforeCompile=(p,x)=>{d.call(f,p,x),p.fragmentShader=p.fragmentShader.replace("diffuseColor.rgb*=vTint;","if(vColor.g<0.) diffuseColor.rgb=vec3(.10,.17,.04); else diffuseColor.rgb*=vTint;")}}}at={value:new Lt};chart(){const t=this.map.bounds,e=1.5,n=document.createElement("canvas");n.width=Math.ceil((t.x1-t.x0)/e),n.height=Math.ceil((t.z1-t.z0)/e);const i=n.getContext("2d"),r=Math.ceil(n.width/6),a=Math.ceil(n.height/6),o=document.createElement("canvas");o.width=r,o.height=a;const l=o.getContext("2d"),h=l.createImageData(r,a);for(let c=0;c<a;c++)for(let u=0;u<r;u++){const f=this.land(t.x0+u*6*e,t.z0+c*6*e),d=(c*r+u)*4,p=pe(f/260);h.data.set(f<0?[70,150,210,255]:[60+p*170,95+p*130,70+p*160,255],d)}l.putImageData(h,0,0),i.drawImage(o,0,0,n.width,n.height),i.strokeStyle="#fff",i.lineWidth=9,i.lineJoin="round",i.beginPath();for(let c=0;c<this.head.route.length/3;c++)i.lineTo((this.rx(c)-t.x0)/e,(this.rz(c)-t.z0)/e);i.closePath(),i.stroke(),this.mapCanvas=n}setDay(t){this.day=t,this.goal=t?0:1,this.first&&(this.first=!1,this.tod=this.goal,this.apply(this.tod),this.onTime(this.tod,!1))}apply(t){const e=(h,c)=>{const[u,f,d]=bv[h],p=xi(0,.5,t),x=xi(.5,1,t);return c.setRGB(xe(xe(u[0],f[0],p),d[0],x),xe(xe(u[1],f[1],p),d[1],x),xe(xe(u[2],f[2],p),d[2],x))},n=xe(13.2,-8,Math.min(1,t/.86))*Xh,[i,r]=this.head.sun,a=t>.6;e("zen",Ze.uZen.value),e("hor",Ze.uHor.value),e("anti",Ze.uAnti.value),e("glow",Ze.uGlow.value),e("amb",Ze.uAmb.value),Ze.uSunD.value.set(i*Math.cos(n),Math.sin(n),r*Math.cos(n)).normalize(),Ze.uSunT.value=Math.tan(n),Ze.uSunOn.value=a?0:1,Ze.uNight.value=t;const o=Ze.uSunC.value;a?o.setRGB(.5,.66,1).multiplyScalar(1.15*xi(.6,.95,t)):o.setRGB(1,xe(.69,.34,xi(0,.5,t)),xe(.4,.11,xi(0,.5,t))).multiplyScalar(xe(8.2,3.6,xi(0,.45,t))*(1-xi(.46,.56,t))),this.sun.color.copy(o),this.sun.intensity=1,this.hemi.color.copy(Ze.uAmb.value).multiplyScalar(Math.PI*.72),e("gnd",this.hemi.groundColor).multiplyScalar(Math.PI*.72),this.hemi.intensity=1;const l=xi(.25,.75,t);this.glass?.color.setRGB(xe(.09,4.6,l),xe(.1,2.5,l),xe(.12,.85,l)),this.refl?.color.setRGB(xe(.7,2.6,l),xe(.62,1.9,l),xe(.5,.9,l)),this.smoke.mesh.material.uniforms.uC.value.setScalar(xe(.5,.05,l))}xa=new B;ya=new B;za=new B;tp=new B;beat=0;puff=0;tm=new ge;te=new ui;tq=new hi;update(t,e,n){yn.uTime.value=e;const i=t.position;if(this.tod!==this.goal&&n>0){const p=Math.sign(this.goal-this.tod);this.tod=pe(this.tod+p*n/9),(p>0&&this.tod>.999||p<0&&this.tod<.001)&&(this.tod=this.goal),this.apply(this.tod),this.onTime(this.tod,this.tod!==this.goal)}this.dome.position.copy(i),Ze.uCam.value.copy(i);const r=t.getWorldDirection(this.tp),a=Math.hypot(r.x,r.z)||1,o=r.x/a,l=r.z/a;this.at.value.set(i.x+o*34,i.z+l*34);{const p=Math.atan(Math.tan(t.fov*Xh/2)*t.aspect)+.12,x=Math.cos(p),m=Math.sin(p);this.wedge=[o*m-l*x,l*m+o*x,o*m+l*x,l*m-o*x],this.patches=0,this.pick(i,-Ci/2,-Ci/2,Ci,6),this.nodeA.needsUpdate=!0,this.terrain.geometry.instanceCount=this.patches}{const p=Ze.uSunOn.value?Ze.uSunD.value:Ze.uMoonD.value,x=this.za.copy(p);x.y<.03&&x.setY(.03).normalize();const m=this.xa.set(x.z,0,-x.x).normalize(),g=this.ya.crossVectors(x,m),M=i.x+o*62,_=i.z+l*62,v=this.land(M,_),w=210/2048,S=Math.round((M*m.x+_*m.z)/w)*w,E=Math.round((M*g.x+v*g.y+_*g.z)/w)*w,y=M*x.x+v*x.y+_*x.z;this.sun.target.position.set(0,0,0).addScaledVector(m,S).addScaledVector(g,E).addScaledVector(x,y),this.sun.position.copy(this.sun.target.position).addScaledVector(x,330),this.sun.target.updateMatrixWorld()}if((this.puff-=n)<0&&n>0){this.puff=.16;const p=this.head.huts,x=Math.floor(Math.random()*p.length),[m,g,M,_]=p[x];if(Math.hypot(m-i.x,g-i.z)<420){const v=Math.cos(M),w=Math.sin(M);this.smoke.emit(m+(2.1*v-1.1*w)*_,this.land(m,g)+7.3*_,g+(-1.1*v-2.1*w)*_,.7,1.1,-.3,5.5,1.1)}}if(n>0&&this.smoke.step(n),this.beat++%4)return;const h=[0,0];let c=0,u=this.TP;const f=i.x+o*62+Ze.uSunD.value.x*30,d=i.z+l*62+Ze.uSunD.value.z*30;for(let p=-2;p<=2;p++)for(let x=-2;x<=2;x++)for(const m of this.cells2.get(this.key(i.x+p*128,i.z+x*128,128))||[]){const g=u[m*4],M=u[m*4+1],_=u[m*4+2],v=u[m*4+3]<0?1:0,w=Math.abs(u[m*4+3]),S=Math.hypot(g-i.x,M-i.y,_-i.z),E=S<97&&(g-i.x)*o+(_-i.z)*l>-14,y=c<900&&Math.hypot(g-f,_-d)<150;!E&&!y||(this.tm.compose(this.tp.set(g,M,_),this.tq.setFromEuler(this.te.set(0,this.TR[m*4+3]/200,0)),this.xa.set(w,w,w)),E&&h[v]<420&&this.near[v].setMatrixAt(h[v]++,this.tm),y&&(v&&this.tm.scale(this.xa.set(1.25,.78,1.25)),this.cast.setMatrixAt(c++,this.tm)))}this.near.forEach((p,x)=>{p.count=h[x],p.instanceMatrix.needsUpdate=!0}),this.cast.count=c,this.cast.instanceMatrix.needsUpdate=!0}}const wv={march:`varying vec2 vUv; uniform sampler2D tDepth; uniform mat4 uInv,uWorld; uniform vec3 uSunD,uSunC,uMoonD,uAmb,uHor,uAnti,uZen; uniform float uTime; ${ps}
  float dens(vec3 p){ float e=length(p.xz/vec2(${(505*1.12).toFixed(1)},${(318*1.16).toFixed(1)})), lk=smoothstep(1.45,.72,e), y=max(p.y,0.); float n=texture2D(uNz,p.xz*.0042+vec2(uTime*.0016,p.y*.004)).r*.62+texture2D(uNz,p.xz*.0135-vec2(uTime*.0024,p.y*.011)).r*.38; n=smoothstep(.36,.66,n); return .000075*exp(-y/260.)+lk*exp(-y/7.)*(.0008+.0095*n)+.00055*exp(-y/24.)*n; }
  void main(){ float z=texture2D(tDepth,vUv).r; vec4 q=uInv*vec4(vUv*2.-1.,z*2.-1.,1.); vec3 v=q.xyz/q.w; float D=min(length(v),z>.99999?3200.:3800.); vec3 d=normalize((uWorld*vec4(normalize(v),0.)).xyz); float j=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))); vec3 L=mix(uSunD,uMoonD,step(uSunOn,.5)); float c=dot(d,L), ph=.06+.036/pow(1.30-1.1*c,1.5); float az=dot(normalize(d.xz+1e-5),normalize(uSunD.xz))*.5+.5; vec3 am=mix(uAnti,uHor,smoothstep(.2,1.,az))*.62+uAmb*.3; vec3 S=vec3(0.); float T=1., a=0.;
    for(int i=0;i<16;i++){ float k=(float(i)+j)/16., b=D*k*k, s=b-a; a=b; if(s<.01) continue; vec3 p=uCam+d*(b-s*.5); float e=1.-exp(-dens(p)*s), hz=texture2D(uVM,vuv(p.xz)).r-max(p.y-6.,0.)/420.; float sh=mix(.5,smoothstep(hz-.02,hz+.05,uSunT),uSunOn); S+=T*e*(am+uSunC*sh*ph); T*=1.-e; } float r=1.-exp(-.000085*max(D-a,0.)); S+=T*r*am; T*=1.-r; gl_FragColor=vec4(S,T); }`,join:`varying vec2 vUv; uniform sampler2D tColor,tFog,tDepth; uniform vec2 uLow; uniform float uFogOn; float lin(float z){ return 1./(1.0000652-z); }
  void main(){ vec3 c=texture2D(tColor,vUv).rgb; if(uFogOn<.5){ gl_FragColor=vec4(c,1.); return; } float z=lin(texture2D(tDepth,vUv).r); vec4 s=vec4(0.); float w=0.; vec2 g=vUv/uLow-.5, f=fract(g), o=(floor(g)+.5)*uLow; for(int i=0;i<3;i++) for(int j=0;j<3;j++){ vec2 u=o+vec2(float(i)-.5,float(j)-.5)*uLow; float zz=lin(texture2D(tDepth,u).r), k=1./(1e-3+abs(zz-z)/z)*exp(-1.1*dot(vec2(float(i)-.5,float(j)-.5)-f+.0,vec2(float(i)-.5,float(j)-.5)-f)); s+=texture2D(tFog,u)*k; w+=k; } s/=w; gl_FragColor=vec4(c*s.a+s.rgb,1.); }`};document.body.classList.toggle("touch",ks);const re=s=>document.getElementById(s),Xn=(s,t)=>{re(s).hidden=!t},or=async(s,t)=>{re("bar").style.width=s+"%",re("loadmsg").textContent=t,await new Promise(e=>setTimeout(e,16))},Xi=ks,As=new URLSearchParams(location.search),Tv=As.get("stage")||(()=>{try{return localStorage.getItem("satti-stage")}catch{return null}})(),Fa=Tv==="valley",an=new Sx({canvas:re("gl"),powerPreference:"high-performance",antialias:!1});an.info.autoReset=!1;an.toneMapping=yi;an.shadowMap.enabled=!0;an.shadowMap.type=kr;an.debug.checkShaderErrors=!1;let ai=Math.min(devicePixelRatio,1.25);const ze=new jn(60,1,.3,4600),lf=s=>s.rollA?[.6*Math.sin(s.rollA),.6*(1-Math.cos(s.rollA))]:[0,0];class Ev{constructor(t,e,n,i="SATTI 01"){this.spec=t,this.geos=n,this.mat=Wr(t,yn,sn),this.mat.color.setHex(e),this.body=new he(n.b,this.mat),this.body.castShadow=this.body.receiveShadow=!0,this.tilt.add(this.body),this.root.add(this.tilt);const r=Math.max(...t.w.map(a=>a[1]));for(const a of[t.wf,t.wr])for(const o of[-1,1]){const l=new Zi,h=new he(n.w,this.mat);h.castShadow=!0,o<0&&(l.scale.x=-1),l.position.set(o*n.x[a===t.wf?0:1],t.R,a),l.add(h),this.rims.push(h),this.wheels.push(l),this.root.add(l)}{const a=new he(Av,Cv(i));a.rotation.y=Math.PI,a.position.set(0,n.plate[0],n.plate[1]),this.tilt.add(a)}this.shadow=new he(new on(r*2+1.1,t.L+1.1).rotateX(-Math.PI/2),cf),this.shadow.position.y=.03,this.shadow.renderOrder=-3,this.root.add(this.shadow)}spec;geos;root=new Zi;tilt=new Zi;wheels=[];mat;shadow;body;rims=[];lod(t){const e=this.geos;this.body.geometry=t?e.b1:e.b;for(const n of this.rims)n.geometry=t?e.w1:e.w}dentNo=0;sync(t){const e=lf(t);if(this.root.position.set(t.x+Math.cos(t.h)*e[0],t.y+t.air+e[1],t.z-Math.sin(t.h)*e[0]),this.root.rotation.set(t.gx,t.h,t.gz+t.rollA,"YXZ"),this.tilt.rotation.set(t.pitch+t.cp,0,t.roll+t.cr),this.shadow.visible=t.air<.15,this.dentNo!==t.dentNo){this.dentNo=t.dentNo;const n=this.mat.userData;n.uDents.value=t.dents.length,t.dents.forEach((i,r)=>{n.uDent.value[r].set(i.x,i.y,i.z,i.r),n.uDentD.value[r].set(i.dx,i.dy,i.dz)})}this.wheels.forEach((n,i)=>{n.rotation.y=i<2?-t.steer*.42:0,n.children[0].rotation.x=t.spin}),this.mat.userData.uBrake.value=t.braking?1:0}}const Av=new on(.46,.115),Qh=new Map,Cv=s=>{const t=Qh.get(s);if(t)return t;const e=document.createElement("canvas");e.width=512,e.height=128;const n=e.getContext("2d");n.fillStyle="#e9e9e4",n.fillRect(0,0,512,128),n.strokeStyle="#15171a",n.lineWidth=6,n.strokeRect(8,8,496,112),n.fillStyle="#15171a",n.font='700 84px "Arial Narrow",Arial,sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(s,256,68,460);const i=new On(e);i.colorSpace=$e,i.anisotropy=8;const r=new en({map:i,emissiveMap:i,emissive:16777215,emissiveIntensity:.16,roughness:.45});return Qh.set(s,r),r},cf=new Ve({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vU; void main(){ vU=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 vU; void main(){ vec2 d=smoothstep(1.,.55,abs(vU)); gl_FragColor=vec4(0.,0.,0.,d.x*d.y*.95); }"});function Rv(s,t,e){const n=[0,1,0,3,1,0,0,3,1,0],i=90,r=260,a=s.bays.map(([c,u,f],d)=>({k:n[d%10],n:d,x:c,z:u,m:new ge().makeRotationY(f+Math.sin(d*7.3)*.03).setPosition(c+Math.sin(d*3.1)*.12,.03,u+Math.sin(d*5.7)*.25),h:f})),o=new Xt;for(const c of a){const u=Math.sin(c.h),f=Math.cos(c.h);s.post(c.x-u,c.z-f,.95),s.post(c.x+u,c.z+f,.95)}const l=[0,1,3].map(c=>{const u=t[c][1],f=new Ce;for(const m in u.attributes)m!=="aBrake"&&m!=="aDent"&&f.setAttribute(m,u.attributes[m]);f.setIndex(u.index);const d=new bi(new Float32Array(i*3),3);f.setAttribute("aBrake",d);const p=Wr(Br[c],yn,sn,!0,t[c][2]);p.color.setHex(16777215),p.userData.uHead.value=0;const x=new cn(f,p,i);return x.setColorAt(0,o),x.count=0,x.frustumCulled=!1,x.castShadow=x.receiveShadow=!0,s.scene.add(x),{k:c,m:x,br:d}});let h=0;return c=>{if(h++%10)return;const u=a.filter(f=>Math.hypot(f.x-c.position.x,f.z-c.position.z)<r).sort((f,d)=>Math.hypot(f.x-c.position.x,f.z-c.position.z)-Math.hypot(d.x-c.position.x,d.z-c.position.z));for(const{k:f,m:d,br:p}of l){let x=0;for(const m of u)m.k!==f||x>=i||(d.setMatrixAt(x,m.m),d.setColorAt(x,o.setHex(e[m.n*3%8])),p.setXYZ(x++,-.19,0,m.n));d.count=x,d.instanceMatrix.needsUpdate=p.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0)}}}async function Pv(){const s=Promise.all([zh(Ai[0]),Promise.all(Br.map(Fx))]),t=[],e=s.then(([z])=>(t.push(z),Promise.all(Ai.slice(1).map(zh)))).then(z=>{t.push(...z)});await or(12,Fa?"Shaping the mountains":"Reading the street map");const n=Fa?null:fetch(Gr+"map.json").then(z=>z.arrayBuffer()),i=n&&gv(n,an.capabilities.maxTextureSize>=8192&&!ks?2:1),r=n&&Promise.all([n.then(z=>JSON.parse(new TextDecoder().decode(z))),new Nu().loadAsync(Gr+"ground.webp")]),a=Fa?await $r.load(an):null;let o=null,l=null;const h=ks?256:512,c=()=>{if(o)return o;if(a)return o=a.environment(1);const z=new pr,ot=(zt,wt,qt,de,Re,Ut,Ue)=>{const me=new he(new on(qt,de),new Qe({color:new Xt(zt).multiplyScalar(wt),side:ke}));me.position.set(Re,Ut,Ue),me.lookAt(0,0,0),z.add(me)};z.background=new Xt(725798),ot(657932,1,60,60,0,-4,0);for(let zt=0;zt<9;zt++)ot(16756832,20,1,.35,-7,7,-24+zt*6),ot(16756832,20,1,.35,7,7,-24+zt*6);const Mt=(zt,wt,qt,de,Re)=>{const Ut=new he(new on(Re,13),new Qe({map:Dx(zt),color:new Xt(2.4,2.4,2.4)}));Ut.position.set(wt,4.6,qt),Ut.rotation.y=de,z.add(Ut)};Mt(3,-17,0,Math.PI/2,76),Mt(4,17,0,-Math.PI/2,76),Mt(5,0,-38,0,36),Mt(6,0,38,Math.PI,36);const xt=(zt,wt,qt,de,Re,Ut,Ue,me)=>{const Ee=new he(new Un(qt,de,Re),new Qe({color:new Xt(zt).multiplyScalar(wt)}));Ee.position.set(Ut,Ue,me),z.add(Ee)};ot(6256301,.3,50,24,0,24,6);for(const zt of[-1,1])xt(11845852,1.1,.8,.2,60,zt*5.5,11,0),xt(16758904,.55,.4,.9,80,zt*20,.2,0);return xt(16758904,.5,40,.8,.4,0,.2,34),xt(8823008,.5,40,.8,.4,0,.2,-34),o=new na(an).fromScene(z,0,.1,100,{size:h}).texture},u=()=>{if(l)return l;if(a)return l=a.environment(0);const z=new pr,ot=(Ct,zt,wt,qt,de,Re,Ut,Ue)=>{const me=new he(new Un(wt,qt,de),new Qe({color:new Xt(Ct).multiplyScalar(zt)}));me.position.set(Re,Ut,Ue),z.add(me)};z.add(new he(new Bs(90,32,16),af({value:1},!0))),ot(9407106,.62,170,.2,170,0,-1.4,0);const Mt=[9,6,12,7,10,5,8,11];for(const Ct of[-1,1])for(let zt=0;zt<8;zt++){const wt=Mt[(zt+(Ct>0?3:0))%8];ot([13287336,12104356,14209216,10985878][zt%4],Ct<0?.55:1,8,wt,8.6,Ct*25,wt/2-1,-34+zt*9.7);for(let qt=0;qt<wt-2;qt+=3)ot(2898502,1,.3,1.3,7.4,Ct*20.9,qt+1,-34+zt*9.7);ot(5008186,.7,2.4,2.6,2.4,Ct*14,2.6,-30+zt*9.7)}return l=new na(an).fromScene(z,0,.1,200,{size:h}).texture},f=(()=>{if(As.has("day"))return!0;if(As.has("night"))return!1;try{return(localStorage.getItem("satti-time")??(a?"day":"night"))==="day"}catch{return!!a}})();a||(f?u():c());const[d,p]=a?[a.map,new An]:await r,x=d,m=a??new of(x,an),g=m.scene,M=(z,ot)=>m.ground?.(z,ot)??0;await or(30,a?"Planting the forest":"Measuring the city");const _=new Jx(an,g,ze,a?{...wv,u:Ze}:void 0);_.prime(an,ze);const v=new y0(15134719,260,90,.42,.75,1.6);g.add(v,v.target);const w=new Set,S=new bn(1,1,{type:Ln}),E=[];let y=null;s.then(z=>y=z);const A=z=>{const ot=an.getRenderTarget();an.setRenderTarget(S),an.compile(z,ze,g),an.setRenderTarget(ot)},L=z=>{const ot=new he(t[z].b,Wr(Ai[z],yn,sn));E.push(ot),A(ot)},N=["Paving the roads","Planting the trees","Building the houses","Raising the Centaurus","Lighting the street lamps","Parking the cars"];let F=0;m.onStep=()=>{N[F]&&(re("loadmsg").textContent=N[F],re("bar").style.width=30+F*5+"%",F++),w.size||(g.environment=f?u():c(),m.sun.castShadow=f);for(const z of g.children)w.has(z)||(w.add(z),z.isLight||A(z));y&&t.length&&!E.length&&(L(0),Br.forEach((z,ot)=>{const[Mt,,xt]=y[1][ot],Ct=new cn(Mt,Wr(z,yn,sn,!0,xt),1);Ct.setColorAt(0,new Xt(1,1,1)),E.push(Ct),A(Ct)}))},m.jobs=i,await m.build(p),a&&(an.shadowMap.autoUpdate=!1),await or(60,"Polishing the cars");const[,H]=await s,W=a?new Oh(x.route,[-215,424],12.5,11):new Oh(x.route,[-250,105]),k=new Ox(m,Br,As.has("notraffic")?0:a?14:44);a&&(W.half=3.3);const Y=[14672094,10725291,1842721,7214361,1781581,15329249,5001817,9274996],O=Br.map((z,ot)=>[0,1].map(Mt=>{const xt=H[ot][Mt],Ct=24,zt=Wr(z,yn,sn,!0,H[ot][2]);zt.color.setHex(16777215),xt.setAttribute("aBrake",new bi(new Float32Array(Ct*3),3)),xt.setAttribute("aDent",new bi(new Float32Array(Ct*4),4));const wt=new cn(xt,zt,Ct);return wt.setColorAt(0,new Xt(1,1,1)),wt.frustumCulled=!1,wt.castShadow=wt.receiveShadow=!0,g.add(wt),wt})),K=Rv(m,H,Y),et=new cn(new on(2.6,5.2).rotateX(-Math.PI/2),new Ve({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vU; void main(){ vU=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:cf.fragmentShader}),48);et.frustumCulled=!1,et.renderOrder=-3,g.add(et);const lt=new Jl(Xi?300:520,!1),gt=new Jl(260,!0),Et=new Xx(Xi?90:170,z=>sn(z,!1)),Ft=new $x,Gt=new Qx,$t=new xv(z=>Gt.radio(z)),mt=new Yx;g.add(lt.mesh,gt.mesh,Ft.mesh,Et.mesh),m.noReflect.push(gt.mesh,Ft.mesh,et),a&&c();const yt=new zs(2.6,15,40,1,!0).translate(0,-7.5,0).rotateX(-Math.PI/2),At=new cn(yt,new Ve({transparent:!0,depthWrite:!1,blending:Ji,side:ke,vertexShader:"varying float vZ; varying vec3 vN,vV; void main(){ vZ=position.z/15.; mat4 m=viewMatrix*instanceMatrix; vec4 mv=m*vec4(position,1.); vN=mat3(m)*normal; vV=-mv.xyz; gl_Position=projectionMatrix*mv; }",fragmentShader:"varying float vZ; varying vec3 vN,vV; void main(){ float e=pow(clamp(abs(dot(normalize(vN+1e-5),normalize(vV))),0.,1.),2.); gl_FragColor=vec4(vec3(.8,.9,1.1)*e*pow(clamp(1.-vZ,0.,1.),2.2)*.08,1.); }"}),40);At.frustumCulled=!1,g.add(At),m.noReflect.push(At);const Wt=new he(new on(4.6,7).rotateX(-Math.PI/2),new Ve({transparent:!0,depthWrite:!1,blending:Ji,uniforms:{c:{value:new Xt(1681663)}},vertexShader:"varying vec2 vU; void main(){ vU=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 vU; uniform vec3 c; void main(){ float r=length(vU*vec2(1.,.92)); gl_FragColor=vec4(c*pow(smoothstep(1.,.2,r),2.)*.6,1.); }"}));Wt.renderOrder=-2,g.add(Wt),m.noReflect.push(Wt);const Qt=new cn(new on(9,26).rotateX(-Math.PI/2).translate(0,0,13),new Ve({transparent:!0,depthWrite:!1,blending:jh,blendSrc:eu,blendDst:tu,vertexShader:"varying vec2 vP; void main(){ vP=position.xz; gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 vP; void main(){ float z=vP.y, w=.45+.11*z, a=(vP.x-.6-.02*z)/w, b=(vP.x+.6+.02*z)/w; float k=(exp(-a*a)+exp(-b*b))*smoothstep(.2,3.5,z)*exp(-z*.085)*smoothstep(26.,18.,z)*smoothstep(4.5,3.4,abs(vP.x)); gl_FragColor=vec4(vec3(.92,1.,1.12)*min(k*2.6,2.),1.); }"}),40);Qt.frustumCulled=!1,Qt.renderOrder=-2,g.add(Qt),m.noReflect.push(Qt);const oe=new he(new zs(.11,1.5,12,1,!0).translate(0,.75,0).rotateX(-Math.PI/2),new Qe({color:new Xt(.35,.9,2.6),transparent:!0,blending:Ji,depthWrite:!1,side:ke})),le=oe.clone();g.add(oe,le);const ue=11;{const[z,ot]=W.at(ue),Mt=W.dir(ue),xt=new Zi,Ct=new en({color:2303790,roughness:.5,metalness:.6}),zt=8.6;Ct.onBeforeCompile=me=>sn(me,!1);const wt=(me,Ee,mn,Ge,nn,Kn=Ct)=>{const Dn=new he(new Un(me,Ee,mn),Kn);Dn.position.set(Ge,nn,0),xt.add(Dn)};wt(.35,7,.35,-zt,3.5),wt(.35,7,.35,zt,3.5),wt(zt*2+.6,1.9,.3,0,7);const qt=new Qe({color:new Xt(4,.5,.35)});wt(zt*2+.6,.1,.36,0,5.95,qt),wt(zt*2+.6,.1,.36,0,8.05,qt);for(const me of[0,Math.PI]){const Ee=new he(new on(15.6,1.9),new Qe({map:tf("SATTI  RACER","#ffd58a"),transparent:!0,color:new Xt(1.3,1.3,1.3)}));Ee.rotation.y=me,Ee.position.set(0,7,me?-.2:.2),xt.add(Ee)}const de=document.createElement("canvas");de.width=256,de.height=32;const Re=de.getContext("2d");for(let me=0;me<32;me++)for(let Ee=0;Ee<4;Ee++)Re.fillStyle=(me+Ee)%2?"#d8d8d2":"#0c0d10",Re.fillRect(me*8,Ee*8,8,8);const Ut=new On(de);Ut.colorSpace=$e,Ut.anisotropy=8;const Ue=new he(new on(zt*2-1.4,2.1).rotateX(-Math.PI/2),new en({map:Ut,roughness:.4,transparent:!0,depthWrite:!1}));Ue.position.y=.03,Ue.renderOrder=-6,xt.add(Ue),xt.position.set(z,M(z,ot),ot),xt.rotation.y=Mt,g.add(xt);for(const me of[-1,1]){const Ee=z+Math.cos(Mt)*zt*me,mn=ot-Math.sin(Mt)*zt*me,Ge=m.key(Ee,mn);m.posts.set(Ge,[...m.posts.get(Ge)||[],Ee,mn,.35])}}{const z=document.createElement("canvas");z.width=z.height=128;const ot=z.getContext("2d");ot.fillStyle="#0d0f14",ot.fillRect(0,0,128,128),ot.fillStyle="#ffb42e";for(const qt of[6,62])ot.beginPath(),ot.moveTo(qt,14),ot.lineTo(qt+26,14),ot.lineTo(qt+58,64),ot.lineTo(qt+26,114),ot.lineTo(qt,114),ot.lineTo(qt+32,64),ot.fill();const Mt=new On(z);Mt.colorSpace=$e;const xt=[],Ct=new B;let zt=-99;for(let qt=0;qt<W.n;qt++){const de=Ki(W.dir(qt+4),W.dir(qt-4));if(Math.abs(de)<.55||W.S[qt]-zt<9)continue;const Re=W.dir(qt),Ut=de>0?-1:1,[Ue,me]=W.at(qt);for(let Ee=9;Ee<20;Ee+=1){const mn=Ue+Math.cos(Re)*Ee*Ut,Ge=me-Math.sin(Re)*Ee*Ut;if(m.onRoad(mn,Ge))continue;zt=W.S[qt];const nn=W.dir(qt-3)+Math.PI;xt.push(new ge().compose(Ct.set(mn,M(mn,Ge)+1.35,Ge),new hi().setFromAxisAngle(new B(0,1,0),nn),new B(de>0?-1.9:1.9,1.9,1.9)));break}}const wt=new cn(new on(1,1),new Qe({map:Mt,side:ke,color:new Xt(1.7,1.7,1.7)}),Math.max(1,xt.length));xt.forEach((qt,de)=>wt.setMatrixAt(de,qt)),wt.count=xt.length,wt.frustumCulled=!1,g.add(wt)}await or(80,"Tuning the lights");const bt={x:0,y:0,r:0},Pt=()=>{const z=innerWidth,ot=innerHeight;if(z>760&&ot>520&&z>ot){bt.r=0;return}const Mt=xt=>document.querySelector(xt).getBoundingClientRect();if(z>ot){const xt=Mt(".pick").right,Ct=Mt(".side").left;bt.x=z/2-(xt+Ct)/2,bt.y=-ot*.06,bt.r=14}else{const xt=Mt("#menu header").bottom,Ct=Mt(".pick").top;bt.x=0,bt.y=ot/2-(xt+Ct)/2,bt.r=pe(15.5*(.46/(z/ot)),8,17)}},Rt=()=>{const z=innerWidth,ot=innerHeight;an.setPixelRatio(ai),an.setSize(z,ot,!1),ze.aspect=z/ot,ze.updateProjectionMatrix(),_.size(z,ot,ai),mt.size(z*ai,ot*ai,Xi?.3:.42),re("menu").hidden||Pt()};addEventListener("resize",()=>{Rt(),kt=!0});let kt=!1,Bt=!1;Rt(),m.reflect.value=mt.rt.texture;let Ot="menu",jt=!1,ie=0,V=0,C=0,j=0,vt=1;const R=[13633036,13817822,15906565,736556,1327304,1316121],b=Ai.map(z=>z.color);let P=new Ga(Ai[0],"You"),T=[],I=[P];const G=["Bilal","Hamza","Ayesha","Usman","Zoya"],tt=(z,ot,Mt)=>{const[xt,Ct]=W.at(z),zt=W.dir(z);Mt.x=xt+Math.cos(zt)*ot,Mt.z=Ct-Math.sin(zt)*ot,Mt.h=zt,Mt.vx=Mt.vz=Mt.steer=Mt.yawRate=Mt.slip=Mt.y=0,Mt.idx=z,Mt.onDeck=!1,Mt.gx=Mt.gz=0,Mt.settle(),Mt.stand(m,9)},q=z=>{Et.clear(),!a&&z&&m.mendLamps(),T.forEach(ot=>{g.remove(ot.root),ot.mat.dispose()}),P=new Ga(Ai[ie],"You"),P.human=!0,I=[P];for(let ot=0;ot<z;ot++){const Mt=new Ga(Ai[(ie+1+ot)%4],G[ot]);Mt.skill=.96-ot*.075,Mt.calm=.65,Mt.lane=ot%2?2.2:-2.2,I.push(Mt)}T=I.map((ot,Mt)=>new Ev(ot.spec,Mt?[1327304,15906565,8003504,15330802,16734738][Mt-1]:b[ie],t[Ai.indexOf(ot.spec)],Mt?`${ot.name.toUpperCase()} 0${Mt+1}`:"SATTI 01")),T.forEach(ot=>g.add(ot.root)),Tt(),I.forEach((ot,Mt)=>tt(z?Mt*2-2:0,z?Mt%2?2.4:-2.4:0,ot)),I.forEach(ot=>{W.track(ot),ot.done=0}),Wt.material.uniforms.c.value.setHex([16719926,16738842,1681663,1237130][ie])},it={i:3,h:.18,a:.95},ct=()=>{clearTimeout(at),Ot="menu",q(0),a?(tt(it.i,0,P),P.h=it.h,P.stand(m,9)):(tt(6,0,P),P.h=-2.15),k.cars.forEach(z=>z.road=-1),["hud","end","paused","touch","tools"].forEach(z=>Xn(z,!1)),Xn("menu",!0),ut(),Pt(),Gt.frame(0,1,0,0,!1,!1)},ut=()=>{const z=Ai[ie];re("cname").textContent=z.name,re("ckind").textContent=z.kind,re("cstats").innerHTML=["Top speed","Power","Grip"].map((ot,Mt)=>`<dt>${ot}</dt><dd><i style="width:${z.stats[Mt]*100}%"></i></dd>`).join(""),re("paints").innerHTML="",["Red","White","Yellow","Green","Blue","Black"].forEach((ot,Mt)=>{const xt=document.createElement("button");xt.style.background="#"+R[Mt].toString(16).padStart(6,"0"),xt.setAttribute("aria-label",ot),xt.setAttribute("aria-pressed",String(b[ie]===R[Mt])),xt.onclick=()=>{b[ie]=R[Mt],T[0].mat.color.setHex(R[Mt]),ut()},re("paints").append(xt)})};let at=0,ht=!1;const Tt=(z=a?a.tod<.42:ht)=>{T.forEach(ot=>ot.mat.userData.uHead.value=z?.22:1),O.forEach(ot=>ot.forEach(Mt=>Mt.material.userData.uHead.value=z?.08:1))},Z=z=>{g.environment=z?u():c(),g.environmentIntensity=a?z?.8:1.1:z?.62:.75,v.intensity=z?0:a?1500:260,a&&(v.angle=.5,v.distance=130),Qt.visible=!z,gn(),Tt(z),gt.mesh.material.uniforms.uC.value.setScalar(z?a?.42:.72:a?.08:.32)};let st=null;a&&(a.onTime=(z,ot)=>{_.setTime(z);const Mt=z>.42;Mt!==st&&(st=Mt,Z(!Mt),document.body.classList.toggle("day",!Mt)),re("when").textContent=ot?ht?"The sun comes up over the valley":"The sun goes down over the valley":ht?"A mountain valley, golden hour":"A mountain valley, after dark"});const U=(z,ot=!0)=>{ht=z,m.setDay(z),a||(_.setDay(z),Z(z),document.body.classList.toggle("day",z),re("when").textContent=z?"Islamabad, on a clear afternoon":"Islamabad, after midnight");for(const Mt of["mday","bday"])re(Mt).textContent=z?Mt==="mday"?"Switch to night":"Night":Mt==="mday"?"Switch to day":"Day";if(ot)try{localStorage.setItem("satti-time",z?"day":"night")}catch{}};for(const[z,ot]of[["scity","city"],["svalley","valley"]]){const Mt=re(z),xt=ot==="valley"===Fa;Mt.setAttribute("aria-pressed",String(xt)),Mt.onclick=()=>{if(xt)return;try{localStorage.setItem("satti-stage",ot)}catch{}const Ct=new URL(location.href);Ct.searchParams.has("stage")&&Ct.searchParams.set("stage",ot),location.assign(Ct.href),!Ct.search&&!Ct.hash&&location.reload()}}re("mday").onclick=()=>U(!ht),re("bday").onclick=()=>{U(!ht),re("bday").blur()};let nt=null;const X=z=>{const ot=!nt,Mt=re("race");nt=z,Mt.textContent="Loading cars",ot&&e.then(()=>{Mt.textContent="Race";const xt=nt;nt=null,xt?.()})},$=z=>{if(t.length<4)return X(()=>$(z));ie=(ie+z+4)%4,ct()};re("prev").onclick=()=>$(-1),re("next").onclick=()=>$(1);const J=z=>{if(clearTimeout(at),Gt.start(),z&&t.length<4)return X(()=>J(z));Xn("menu",!1),Xn("end",!1),Xn("paused",!1),Xn("hud",!0),Xn("tools",!0),Xn("touch",Xi),q(z?5:0),j=0,Ot=z?"count":"roam",C=3.6,jt=!1,Xn("pos",z),Xn("prog",z),es=!0,Kt(""),document.activeElement?.blur()};re("race").onclick=()=>J(!0),re("roam").onclick=()=>J(!1),re("again").onclick=()=>J(!0),re("tomenu").onclick=ct,re("quit").onclick=()=>{jt=!1,Gt.pause(!1),$t.hold(!1),ct()};const Q=z=>{Ot==="menu"||Ot==="end"||(jt=z,ae.clear(),Xn("paused",z),Gt.pause(z),$t.hold(z),z&&re("resume").focus())};re("resume").onclick=()=>Q(!1),re("bpause").onclick=()=>Q(!0),document.addEventListener("visibilitychange",()=>document.hidden&&Q(!0));const St=(z,ot)=>re(z).onclick=()=>{Gt.set(ot,!Gt[ot]),re(z).setAttribute("aria-pressed",String(ot==="muted"?!Gt.muted:Gt.music)),ot==="muted"&&$t.mute(Gt.muted),re(z).blur()};St("bmute","muted"),St("bmus","music"),re("pcam").onclick=()=>{V=(V+1)%3,Q(!1)},re("pfix").onclick=()=>{Ot!=="count"&&Me(),Q(!1)},re("pmus").onclick=()=>{re("bmus").click(),re("pmus").setAttribute("aria-pressed",String(Gt.music))},Gr.startsWith("/labs")&&(re("home").hidden=!1);const Dt=re("mfull");Xi&&document.fullscreenEnabled&&(Dt.hidden=!1,Dt.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():(await document.documentElement.requestFullscreen({navigationUI:"hide"}),await screen.orientation.lock?.("landscape"))}catch{}},document.addEventListener("fullscreenchange",()=>{Dt.textContent=document.fullscreenElement?"Leave full screen":"Full screen"})),an.domElement.addEventListener("webglcontextlost",z=>{z.preventDefault(),jt=!0,Gt.pause(!0),$t.hold(!0),Xn("lost",!0)}),re("reload").onclick=()=>location.reload();let It=0;const Kt=(z,ot=!1,Mt=1.4)=>{re("msg").textContent=z,re("msg").className=ot?"small":"",It=Mt},Vt=new Set,ae=new Set;addEventListener("keydown",z=>{if(z.repeat){Ot!=="menu"&&/Arrow|Space/.test(z.code)&&z.preventDefault();return}if(z.code==="KeyT"&&U(!ht),Ot==="menu"){z.code==="ArrowLeft"&&$(-1),z.code==="ArrowRight"&&$(1);return}Vt.add(z.code),/Arrow|Space/.test(z.code)&&!jt&&z.preventDefault(),z.code==="KeyC"&&(V=(V+1)%3),z.code==="KeyR"&&Me(),z.code==="KeyN"&&$t.next(),z.code==="KeyM"&&$t.toggle(),z.code==="Escape"&&Q(!jt),z.code==="KeyP"&&wn()}),addEventListener("keyup",z=>Vt.delete(z.code)),addEventListener("blur",()=>Vt.clear());{const z=re("steer"),ot=Ct=>{const zt=z.getBoundingClientRect(),wt=Ct.clientX<zt.left+zt.width/2;ae.delete(wt?"right":"left"),ae.add(wt?"left":"right");for(const qt of z.children)qt.classList.toggle("on",qt.dataset.k===(wt?"left":"right"))},Mt=()=>{ae.delete("left"),ae.delete("right");for(const Ct of z.children)Ct.classList.remove("on")};let xt=-1;z.onpointerdown=Ct=>{xt=Ct.pointerId,z.setPointerCapture(xt),ot(Ct)},z.onpointermove=Ct=>{Ct.pointerId===xt&&ot(Ct)},z.onpointerup=z.onpointercancel=Ct=>{Ct.pointerId===xt&&(xt=-1,Mt())},z.oncontextmenu=Ct=>Ct.preventDefault()}document.querySelectorAll("#pedals button").forEach(z=>{const ot=z.dataset.k;z.onpointerdown=Mt=>{z.setPointerCapture(Mt.pointerId),ae.add(ot),z.classList.add("on")},z.onpointerup=z.onpointercancel=()=>{ae.delete(ot),z.classList.remove("on")},z.oncontextmenu=Mt=>Mt.preventDefault()});const Fe=()=>{const z=(...zt)=>zt.some(wt=>Vt.has(wt)||ae.has(wt)),ot=navigator.getGamepads?.()[0];let Mt=(z("KeyD","ArrowRight","right")?1:0)-(z("KeyA","ArrowLeft","left")?1:0),xt=z("KeyW","ArrowUp","gas")?1:0,Ct=z("KeyS","ArrowDown","brake")?1:0;return ot&&(Math.abs(ot.axes[0])>.12&&(Mt=ot.axes[0]),xt=Math.max(xt,ot.buttons[7]?.value||0),Ct=Math.max(Ct,ot.buttons[6]?.value||0)),{steer:Mt,gas:xt,brake:Ct,hand:z("Space","hand")||!!ot?.buttons[0]?.pressed,nitro:z("ShiftLeft","ShiftRight","nitro")||!!ot?.buttons[1]?.pressed}},Me=()=>{if(P.settle(),P.mend(),Ot==="roam"){let z=[0,0],ot=1e9,Mt=0;for(const xt of x.roads)if(xt[0]<7&&!xt[3])for(let Ct=0;Ct<xt[5].length-1;Ct++){const zt=x.nodes[xt[5][Ct]*2]/10,wt=x.nodes[xt[5][Ct]*2+1]/10,qt=Math.hypot(zt-P.x,wt-P.z);qt<ot&&(ot=qt,z=[zt,wt],Mt=Math.atan2(x.nodes[xt[5][Ct+1]*2]/10-zt,x.nodes[xt[5][Ct+1]*2+1]/10-wt))}P.x=z[0],P.z=z[1],P.h=Mt,P.vx=P.vz=0,P.onDeck=!1}else Bn(P)},Bn=z=>{const ot=z.idx,Mt=W.at(ot)[0];tt(ot,0,z),z.onDeck=!a&&Mt>64&&Mt<745&&Math.abs(z.z-111)<4};let Pn=!1;const We={mirror:!0,bloom:!0,grade:!0,beams:!0,bake:!0},gn=()=>{yn.uBakeOn.value=We.bake&&!ht&&!a?1:0,m.roadU.uReflOn.value=We.mirror&&(a||!ht)?1:0,m.cones.visible=At.visible=We.beams&&!(a?a.tod<.42:ht)},wn=()=>{Pn=!Pn,Xn("tech",Pn)};re("btech").onclick=()=>{wn(),re("btech").blur()};const kn=["Emissive bloom",()=>"half size",()=>_.bloom.enabled=We.bloom=!We.bloom,()=>We.bloom],Bi=["Colour grading",()=>"teal and amber",()=>{We.grade=!We.grade,_.grade.uniforms.uGrade.value=We.grade?1:0},()=>We.grade],br=["Planar reflection",()=>`${mt.rt.width} x ${mt.rt.height}`,()=>{We.mirror=!We.mirror,gn()},()=>We.mirror],Sr=["Adaptive resolution",()=>`${ai.toFixed(2)}x`],vs=a?[["Displacement",()=>`${a.patches} ground patches`],["Procedural textures",()=>"rock, moss, snow"],["Alpha-cut foliage",()=>`${a.near[0].count+a.near[1].count} real trees`],["Billboard imposters",()=>`${a.head.trees.toLocaleString("en")} trees`],["Instancing",()=>`${a.tufts.toLocaleString("en")} grass tufts`,()=>a.grass.visible=a.flowers.visible=!a.grass.visible,()=>a.grass.visible],["Soft shadows",()=>"2048 px + mountain shade"],["Subsurface scattering",()=>"leaves, grass, petals"],br,["Animated normals",()=>"three moving layers"],["Volumetric fog",()=>`${_.fog.rt.width} x ${_.fog.rt.height}, 16 steps`,()=>_.fog.on.value=1-_.fog.on.value,()=>_.fog.on.value>0],kn,Bi,["Day to night",()=>`${Math.round(a.tod*100)}% night`,()=>U(!ht),()=>ht],Sr]:[["Procedural city fill",()=>"2,188 plots"],["Trees with cut-out leaves",()=>`${m.treesNear.count} of 9,129 near`],["House walls and gates",()=>`${m.yards.toLocaleString("en")} yards`],["Street furniture",()=>`${m.street.list.reduce((z,ot)=>z+ot.shown,0)} of ${m.street.list.reduce((z,ot)=>z+ot.n,0).toLocaleString("en")} drawn`],["Lawn grass",()=>`${m.street.count.tufts.toLocaleString("en")} tufts`],["Frustum culling",()=>`${m.stats.frustum} blocks`],["Occlusion culling",()=>`${m.stats.occluded} blocks`,()=>m.opt.occlusion=!m.opt.occlusion,()=>m.opt.occlusion],["Streets in one draw call",()=>`${x.roads.length} roads`],["Buildings in one batch",()=>`${x.bld.length} buildings`],["Level of detail",()=>`${m.treesNear.count} real trees`,()=>m.opt.lod=!m.opt.lod,()=>m.opt.lod],["Billboard imposters",()=>`${x.trees.length/4-m.treesNear.count} trees + skyline`],["Baked light and lamp map",()=>`${x.lamps.length/5} lamps`,()=>{We.bake=!We.bake,gn()},()=>We.bake],["Object pool",()=>`${lt.live+gt.live} of ${lt.n+gt.n} live`],["Mesh quantisation",()=>"16-bit walls"],["Trim sheet",()=>"1 picture, 16 strips"],["Tree shaking",()=>"build step"],["Audio synthesis",()=>"no sound files"],["Instanced street furniture",()=>`${m.poles.count} poles, ${m.bins.count} bins`],["PBR paint and asphalt",()=>"stones, cracks, dirt"],["Painted kerbs",()=>`${m.kerbCount.toLocaleString("en")} blocks`],br,kn,["Volumetric light",()=>`${m.cones.count} cones`,()=>{We.beams=!We.beams,gn()},()=>We.beams],Bi,["Sun and moving shadows",()=>ht?"2048 px, follows the car":"by day only"],Sr],sa=re("tlist"),Hs=vs.map(([z,,ot,Mt])=>{const xt=document.createElement("li"),Ct=document.createElement("b"),zt=document.createElement("span");if(Ct.textContent=z,ot){const wt=document.createElement("button");wt.textContent="On",wt.setAttribute("aria-pressed","true"),wt.setAttribute("aria-label",z),wt.onclick=()=>{ot(),wt.textContent=Mt()?"On":"Off",wt.setAttribute("aria-pressed",String(Mt())),wt.blur()};const qt=document.createElement("div");qt.append(zt," ",wt),xt.append(Ct,qt)}else xt.append(Ct,zt);return sa.append(xt),zt});let wr=performance.now(),es=!0,_s=60,Ms=0,ns=0,ii=0,D=0,rt=0,_t=0;const dt=new B,pt=new B,Yt=new ge,ee=new ui,Zt=new Xt,te=new B,fe=re("mini").getContext("2d"),Se=x.roads.map((z,ot)=>[z,x.names[ot]]).filter(([z,ot])=>ot&&z[0]<5),Te=new B,ce=new B;let Ie=0,tn=0;const rn=z=>Math.hypot(z.x-P.x,z.z-P.z),ye=()=>Math.random()-.5;function Tn(z,ot,Mt,xt){const Ct=ot===0;for(const wt of z.hits){const qt=Ct?0:rn(wt);if(qt>160)continue;const de=pe((wt.v-2)/24),Re=-wt.nz,Ut=wt.nx,Ue=wt.y,me=z.y+.02,Ee=Ct?1:pe(1-qt/90)**2*.7,mn=Xi?.55:1;(wt.kind!=="roof"||Ct)&&Gt.crash(de,Ee,de>.3&&wt.kind!=="lamp");for(let Ge=0;Ge<(5+de*46)*mn;Ge++){const nn=2+Math.random()*(5+wt.v*.35),Kn=ye()*wt.v*.9+wt.vt*.25*Math.random();lt.emit(wt.x+ye()*.5,Ue+ye()*.5,wt.z+ye()*.5,z.vx*.35+wt.nx*nn+Re*Kn,1+Math.random()*(2+de*5),z.vz*.35+wt.nz*nn+Ut*Kn,.3+Math.random()*.6)}for(let Ge=0;Ge<2+de*9;Ge++)gt.emit(wt.x+ye(),Ue-.2+Math.random()*.6,wt.z+ye(),z.vx*.12+wt.nx*1.5+ye()*3,.5+Math.random()*1.2,z.vz*.12+wt.nz*1.5+ye()*3,.7+de*.9,.9+de*1.2);if(wt.v>5){const Ge=(nn,Kn,Dn,Gs,hf,uf)=>Et.throw(wt.x+ye()*.8,Ue+ye()*.5,wt.z+ye()*.8,z.vx*(.3+Math.random()*.5)+wt.nx*(1+Math.random()*5)+Re*ye()*wt.v*.7,1.5+Math.random()*hf,z.vz*(.3+Math.random()*.5)+wt.nz*(1+Math.random()*5)+Ut*ye()*wt.v*.7,nn,Kn,Dn,Gs,me,uf);for(let nn=0;nn<(4+de*20)*mn;nn++){const Kn=.03+Math.random()*.05;Ge(Kn,.012,Kn*1.4,wt.kind==="lamp"?16771512:13623524,4+de*3,5+Math.random()*3)}for(let nn=0;nn<(1+de*9)*mn;nn++)Ge(.1+Math.random()*.28,.02,.07+Math.random()*.2,nn%3?xt:1382170,3+de*4);wt.v>12&&wt.kind!=="lamp"&&wt.kind!=="roof"&&Ge(Math.abs(wt.lz)>1.6?1.35:.9,.06,.3,Math.random()<.7?xt:1382170,4+de*3,14)}if(Ct&&(D=Math.max(D,.25+de*1.1),tn=Math.max(tn,de),ce.x-=wt.nx*wt.v*.16,ce.z-=wt.nz*wt.v*.16,ce.y-=wt.v*.05,wt.v>13&&wt.kind!=="lamp"&&(Ie=Math.max(Ie,.28+de*.45)),wt.v>3.5)){try{navigator.vibrate?.(Math.round(25+de*160))}catch{}navigator.getGamepads?.()[0]?.vibrationActuator?.playEffect?.("dual-rumble",{duration:120+de*260,strongMagnitude:.35+de*.65,weakMagnitude:.4+de*.5})?.catch(()=>{})}}z.hits.length=0;const zt=z.scrape;if(zt&&(z.scrape=null,Ct||rn(zt)<90)){const wt=pe(Math.abs(zt.vt)/45),qt=Math.sign(zt.vt);Ct&&(Gt.scrape(wt),D=Math.max(D,.08+wt*.12));for(let de=0;de<Mt*(70+wt*200)*(Xi?.6:1);de++)lt.emit(zt.x+ye()*.4,z.y+.25+Math.random()*.5,zt.z+ye()*.4,z.vx*.55+zt.nx*(1+Math.random()*3)+zt.nz*qt*ye(),.5+Math.random()*3,z.vz*.55+zt.nz*(1+Math.random()*3),.25+Math.random()*.45)}if(z.dmg>.42&&(Ct||Math.hypot(z.x-P.x,z.z-P.z)<120)&&Math.random()<Mt*(5+z.dmg*22)){const wt=z.spec.L*.36;gt.emit(z.x+Math.sin(z.h)*wt+ye()*.7,z.y+.85,z.z+Math.cos(z.h)*wt+ye()*.7,z.vx*.55+ye(),1.3+Math.random(),z.vz*.55+ye(),1.1+z.dmg*.8,.75)}}const ne=(z,ot,Mt)=>{const xt=Math.sin(z.h),Ct=Math.cos(z.h),zt=z.speed,wt=Math.abs(z.slip);for(const qt of[-1,1]){const de=z.x+xt*z.spec.wr+Ct*qt*.8,Re=z.z+Ct*z.spec.wr-xt*qt*.8;Ft.add(ot*2+(qt>0?1:0),de,z.y,Re,z.h,zt>6&&!z.rough?pe(wt*1.7-.25+(z.braking&&zt>20?.2:0)):0),wt>.3&&zt>8&&Math.random()<Mt*42&&gt.emit(de,z.y+.25,Re,z.vx*.25,.7,z.vz*.25,.9,1),z.rough&&zt>8&&Math.random()<Mt*18&&gt.emit(de,z.y+.2,Re,z.vx*.2,.5,z.vz*.2,.7,.8)}Tn(z,ot,Mt,T[ot].mat.color.getHex())},Nn=()=>[...I].sort((z,ot)=>z.done&&ot.done?z.done-ot.done:z.done?-1:ot.done?1:ot.prog-z.prog),Le=z=>`${Math.floor(z/60)}:${(z%60).toFixed(2).padStart(5,"0")}`,Vn=(As.has("short")?700:W.len)+W.S[ue];function si(z){j+=z;const ot=Ot==="race"||Ot==="roam"||Ot==="end";let Mt=Fe();if(Ot==="count"){const xt=Math.ceil(C-.6);C-=z;const Ct=Math.ceil(C-.6);xt!==Ct&&Ct>0&&Ct<4&&(Kt(String(Ct),!1,1),Gt.beep(!1)),C<=.6&&(Ot="race",j=0,Kt("GO"),Gt.beep(!0))}if((P.done||As.has("auto"))&&(Mt=Bh(P,W,[...I,...k.cars],P,j)),ot){const xt=Math.max(1,Math.ceil(z*119)),Ct=z/xt;for(let zt=0;zt<xt;zt++){I.forEach((wt,qt)=>wt.step(qt?Bh(wt,W,[...I,...k.cars],P,j):Mt,m,Ct,qt?.97:1));for(let wt=0;wt<I.length;wt++){for(let qt=wt+1;qt<I.length;qt++)Kl(I[wt],I[qt]);for(const qt of k.cars)qt.road>=0&&Kl(I[wt],qt)}}}else I.forEach(xt=>xt.gas=Mt.gas);lt.floor=P.y+.02,k.step(P,z),I.forEach((xt,Ct)=>{a&&(xt.y<-1||Math.max(Math.abs(xt.x),Math.abs(xt.z))>2350)&&(Ct||Kt(xt.y<-1?"Too deep":"End of the valley",!0,1.2),Ot==="roam"?Me():Bn(xt));const zt=W.track(xt);Ot==="race"&&!xt.done&&xt.prog>=Vn&&(xt.done=j,Ct||wi()),!Ct&&(Ot==="race"||Ot==="roam")&&!xt.done&&(xt.stuck=xt.speed<1.5&&(xt.gas>.3||xt.braking)?xt.stuck+z:0,xt.stuck>3.2&&(xt.stuck=0,Kt("Back on the road",!0,1.2),Me())),Ct&&ot&&!xt.done&&(xt.stuck=xt.speed<3?xt.stuck+z:0,(xt.stuck>2.5||zt>22)&&(Bn(xt),xt.stuck=0)),ne(xt,Ct,z)}),k.cars.forEach((xt,Ct)=>{xt.road>=0&&(xt.hits.length||xt.scrape||xt.dmg>.42)&&Tn(xt,-1-Ct,z,xt.kind===3?3111494:Y[Ct*5%8])}),lt.step(z),gt.step(z),Et.step(z,m.ground),Ot==="race"&&P.speed>8&&Math.cos(Ki(P.h,W.dir(P.idx)))<-.4&&It<=0&&Kt("Wrong way. Press R to reset",!0,.4)}const wi=()=>{const z=Nn().indexOf(P)+1;Kt("FINISH",!1,2),clearTimeout(at),at=window.setTimeout(()=>{Ot==="race"&&(Ot="end",Xn("end",!0),Xn("touch",!1),re("etitle").textContent=z===1?ht?"You own the road":"You own the night":`You came ${["","","second","third","fourth","fifth","sixth"][z]}`,re("elist").innerHTML=Nn().map((ot,Mt)=>`<li class="${ot===P?"me":""}"><span>${Mt+1}. ${ot.name}, ${ot.spec.name}</span><span>${ot.done?Le(ot.done):"on the road"}</span></li>`).join(""),re("again").focus())},2200)};function ki(z,ot){if(Ot==="menu"){const Re=(a?it.a:-1.38)+Math.sin(ot*.17)*.42,Ut=!bt.r,Ue=bt.r||6.6;{const me=P.x+Math.sin(Re)*Ue,Ee=P.z+Math.cos(Re)*Ue;ze.position.set(me,Math.max(P.y,M(me,Ee))+(a?1.25:.95)+Math.sin(ot*.2)*.2,Ee)}pt.set(P.x,P.y+(Ut?1.75:.6),P.z),ze.up.set(0,1,0),ze.lookAt(pt),Ut?ze.setViewOffset(innerWidth,innerHeight,-innerWidth*.16,0,innerWidth,innerHeight):ze.setViewOffset(innerWidth,innerHeight,bt.x,bt.y,innerWidth,innerHeight),ze.fov!==42&&(ze.fov=42,ze.updateProjectionMatrix());return}Xi&&innerHeight>innerWidth?ze.setViewOffset(innerWidth,innerHeight,0,innerHeight*.085,innerWidth,innerHeight):ze.view?.enabled&&ze.clearViewOffset();const Mt=P.speed,xt=Mt>4&&P.fwd>0?Math.atan2(P.vx,P.vz):P.h;es&&(ii=P.h),ii+=Ki(P.h+Ki(Mt>4&&P.daze>.05?Math.atan2(P.vx,P.vz):xt,P.h)*xe(.45,1,P.daze),ii)*(1-Math.exp(-(V===1?30:xe(6.5,1.6,P.daze))*z));const Ct=[5.7,-.35,8.6][V]+(V===1?0:Mt*.014+(P.boosting?.7:0)),zt=[1.75,1.12,3][V];te.set(P.x-Math.sin(ii)*Ct,P.y+zt-P.grade*Ct,P.z-Math.cos(ii)*Ct),a&&(te.y=Math.max(te.y,M(te.x,te.z)+.7)),dt.copy(te);{const Re=Math.min(z,.033);ce.addScaledVector(Te,-130*Re).multiplyScalar(Math.exp(-13*Re)),Te.addScaledVector(ce,Re).clampLength(0,.9),V!==1&&dt.add(Te)}D=Math.max(0,D-z*2.2);const wt=D*.2+(P.boosting?.016:0)+(P.rough&&Mt>8?.02:0);dt.x+=(Math.random()-.5)*wt,dt.y+=(Math.random()-.5)*wt;const qt=ze.position.y;ze.position.copy(dt),es||(ze.position.y=Qn(qt,dt.y,14,z)),pt.set(P.x+Math.sin(ii)*9,P.y+P.grade*9+[.75,1,.5][V],P.z+Math.cos(ii)*9),ze.up.set(Math.cos(ii)*-P.yawRate*.028,1,Math.sin(ii)*P.yawRate*.028),ze.lookAt(pt);const de=xe(58,80,pe(Mt/95))+(P.boosting?9:0)+(ze.aspect<.8?14:0);ze.fov=es?de:Qn(ze.fov,de,5,z),ze.updateProjectionMatrix(),es=!1}function He(z,ot){T.forEach((Ut,Ue)=>{Ut.sync(I[Ue]),Ut.root.visible=!(Ue===0&&V===1&&Ot!=="menu")});const Mt=O.map(()=>[0,0]);let xt=0,Ct=0,zt=0;const wt=Ut=>Yt.makeRotationFromEuler(ee.set(Ut.gx,Ut.h,Ut.gz,"YXZ")),qt=(Ut,Ue)=>{const me=Ue/2-.35;if(zt<40&&Ut!==P&&Qt.setMatrixAt(zt++,wt(Ut).setPosition(Ut.x+Math.sin(Ut.h)*me,Ut.y+Ut.grade*me+(a?.12:.05),Ut.z+Math.cos(Ut.h)*me)),Ct<39)for(const Ee of Ut.spec.id==="auto"?[0]:[-.6,.6])te.set(Ut.x+Math.sin(Ut.h)*me+Math.cos(Ut.h)*Ee,Ut.y+Ut.grade*me+.62,Ut.z+Math.cos(Ut.h)*me-Math.sin(Ut.h)*Ee),At.setMatrixAt(Ct++,wt(Ut).setPosition(te))};I.forEach((Ut,Ue)=>{(Ue||V!==1)&&Math.hypot(Ut.x-ze.position.x,Ut.z-ze.position.z)<160&&qt(Ut,Ut.spec.L)}),k.cars.forEach((Ut,Ue)=>{if(Ut.road<0)return;const me=Math.hypot(Ut.x-ze.position.x,Ut.z-ze.position.z),Ee=me<32||!m.opt.lod?0:1,mn=O[Ut.kind][Ee],Ge=Mt[Ut.kind][Ee]++;{const nn=lf(Ut);mn.setMatrixAt(Ge,Yt.makeRotationFromEuler(ee.set(Ut.gx+Ut.cp,Ut.h,Ut.gz+Ut.cr+Ut.rollA,"YXZ")).setPosition(Ut.x+Math.cos(Ut.h)*nn[0],Ut.y+Ut.air+nn[1],Ut.z-Math.sin(Ut.h)*nn[0]));const Kn=mn.geometry.attributes.aDent.array;let Dn=null;for(const Gs of Ut.dents)Gs.y<1&&(!Dn||Math.hypot(Gs.dx,Gs.dz)>Math.hypot(Dn.dx,Dn.dz))&&(Dn=Gs);Kn[Ge*4]=Dn?Dn.x:0,Kn[Ge*4+1]=Dn?Dn.z:0,Kn[Ge*4+2]=Dn?Math.hypot(Dn.dx,Dn.dz):0,Kn[Ge*4+3]=Dn?Dn.r:1}mn.setColorAt(Ge,Zt.setHex(Y[Ue*5%8]));{const nn=mn.geometry.attributes.aBrake.array;nn[Ge*3]=Ut.braking?1:0,nn[Ge*3+1]=Ut.spin%6.2832,nn[Ge*3+2]=Ue}xt<48&&et.setMatrixAt(xt++,wt(Ut).scale(te.set((Ut.spec.w[0][1]*2+.75)/2.6,1,(Ut.spec.L+.75)/5.2)).setPosition(Ut.x,Ut.y+.03,Ut.z)),me<90&&qt(Ut,Ut.spec.L)}),O.forEach((Ut,Ue)=>Ut.forEach((me,Ee)=>{me.count=Mt[Ue][Ee],me.visible=me.count>0,me.instanceMatrix.needsUpdate=!0,me.instanceColor&&(me.instanceColor.needsUpdate=!0),me.geometry.attributes.aBrake.needsUpdate=me.geometry.attributes.aDent.needsUpdate=!0})),et.count=xt,et.instanceMatrix.needsUpdate=!0,At.count=Ct,At.instanceMatrix.needsUpdate=!0,Qt.count=zt,Qt.instanceMatrix.needsUpdate=!0;const de=Math.sin(P.h),Re=Math.cos(P.h);v.position.set(P.x+de*(a?2.4:1.9),P.y+(a?2.3:.8),P.z+Re*(a?2.4:1.9)),v.target.position.set(P.x+de*26,P.y+P.grade*26-.4,P.z+Re*26),Wt.position.set(P.x,P.y+.045,P.z),Wt.rotation.set(P.gx,P.h,P.gz,"YXZ"),Wt.visible=(a?a.tod>.42:!ht)&&(V!==1||Ot==="menu"),[oe,le].forEach((Ut,Ue)=>{Ut.visible=P.boosting&&V!==1;const me=Ue?.46:-.46,Ee=P.spec.L/2;Ut.position.set(P.x-de*Ee+Re*me,P.y-P.grade*Ee+P.spec.sill+.17,P.z-Re*Ee-de*me),Ut.rotation.y=P.h,Ut.scale.set(1,1,.7+Math.random()*.6)}),m.update(ze,ot,z),an.info.reset(),K(ze),a&&(an.shadowMap.needsUpdate=!0),We.mirror&&(a?a.lakeSeen(ze):!ht)&&(T.forEach(Ut=>Ut.lod(!0)),mt.render(an,g,ze,m.noReflect,m.reflectM.value,!!a)),T.forEach(Ut=>Ut.lod(m.opt.lod&&Ut.root.position.distanceTo(ze.position)>20)),_.grade.uniforms.uSpeed.value=Ot==="menu"?0:pe((P.speed-32)/62)*.75+(P.boosting?.5:0)+tn*.9,_.grade.uniforms.uTime.value=ot%10,_.comp.render(z)}function un(z){if(It>0&&(It-=z)<=0&&(re("msg").textContent=""),(_t+=z)<.066)return;if(_t=0,Ot==="menu"){Pn&&fi();return}if(re("kmh").textContent=String(Math.round(P.speed*3.6)),re("gear").textContent=P.fwd<-.5?"R":String(Gt.gear),re("nos").style.transform=`scaleX(${P.nitro})`,Ot!=="roam"){const qt=Nn();re("place").textContent=String(qt.indexOf(P)+1),re("of").textContent="/ "+I.length,re("pbar").style.width=pe(P.prog/Vn)*100+"%",re("dist").textContent=`${Math.max(0,(Vn-P.prog)/1e3).toFixed(1)} km left`,re("time").textContent=Ot==="count"?"0:00.00":Le(P.done||j)}let ot="",Mt=196;for(const[qt,de]of Se){if(P.onDeck!==!!qt[3])continue;const Re=qt[5];for(let Ut=0;Ut<Re.length-1;Ut++){const Ue=x.nodes[Re[Ut]*2]/10,me=x.nodes[Re[Ut]*2+1]/10,Ee=x.nodes[Re[Ut+1]*2]/10-Ue,mn=x.nodes[Re[Ut+1]*2+1]/10-me,Ge=pe(((P.x-Ue)*Ee+(P.z-me)*mn)/(Ee*Ee+mn*mn||1)),nn=(P.x-Ue-Ee*Ge)**2+(P.z-me-mn*Ge)**2;nn<Mt&&(Mt=nn,ot=de)}}ot&&(re("street").textContent=ot);const xt=fe,Ct=220,zt=x.bounds,wt=.62*1.5;if(xt.save(),xt.clearRect(0,0,Ct,Ct),xt.beginPath(),xt.arc(Ct/2,Ct/2,Ct/2,0,7),xt.clip(),xt.fillStyle="#0b1020",xt.fillRect(0,0,Ct,Ct),xt.translate(Ct/2,Ct*.62),xt.rotate(ii+Math.PI),xt.scale(wt,wt),xt.translate(-(P.x-zt.x0)/1.5,-(P.z-zt.z0)/1.5),xt.globalAlpha=.4,xt.drawImage(m.mapCanvas,0,0),xt.globalAlpha=1,Ot!=="roam"){xt.strokeStyle="#ffb84a",xt.lineWidth=5,xt.beginPath();for(let qt=-30;qt<70;qt++){const[de,Re]=W.at(P.idx+qt);xt[qt===-30?"moveTo":"lineTo"]((de-zt.x0)/1.5,(Re-zt.z0)/1.5)}xt.stroke()}a||(xt.fillStyle="#4aa8ff",xt.fillRect((-40-zt.x0)/1.5,(-10-zt.z0)/1.5,40,20)),I.forEach((qt,de)=>{de&&(xt.fillStyle="#ff4a57",xt.beginPath(),xt.arc((qt.x-zt.x0)/1.5,(qt.z-zt.z0)/1.5,6,0,7),xt.fill())}),xt.restore(),xt.fillStyle="#fff",xt.beginPath(),xt.moveTo(Ct/2,Ct*.62-11),xt.lineTo(Ct/2+8,Ct*.62+8),xt.lineTo(Ct/2-8,Ct*.62+8),xt.fill(),Pn&&fi()}const fi=()=>{const z=an.info.render;re("tfps").textContent=`${_s.toFixed(0)} frames a second
${z.calls} draw calls, ${(z.triangles/1e3).toFixed(0)}k triangles`,vs.forEach(([,ot],Mt)=>Hs[Mt].textContent=ot())};function qe(z){requestAnimationFrame(qe);const ot=(z-wr)/1e3;wr=z,jt||(Ie=Math.max(0,Ie-ot),tn=Math.max(0,tn-ot*2.6),vt=Ie>.2?.27:Ie>0?xe(1,.27,Ie/.2):1);const Mt=Math.min(ot,1/20)*vt;if(ot>0&&ot<.5&&(_s=xe(_s,1/ot,.06)),jt){kt&&(kt=!1,He(0,z/1e3));return}if(Bt&&(Bt=!1,Rt()),Ot!=="menu"&&si(Mt),ki(Mt,z/1e3),He(Mt,z/1e3),un(Mt),Ot!=="menu"&&Gt.frame(P.speed,P.spec.vmax,P.gas,P.slip,P.boosting,!0),rt++,!As.has("fixed")&&rt>90){_s<54?(Ms+=ot,ns=0):_s>58?(ns+=ot,Ms=0):Ms=ns=0;const xt=Math.min(devicePixelRatio,Xi?1.25:1.5);Ms>1.2&&ai>.6?(ai=Math.max(.6,ai-.15),mt.every=ai<.9?2:1,Ms=0,ns=-8,Bt=!0):ns>6&&ai<xt&&(ai=Math.min(xt,ai+.1),ns=0,Bt=!0)}}ct(),f||a?U(f,!1):Z(!1),ki(.016,0),await or(88,"Preparing the picture"),await _.warm(an,g,ze),await or(100,"Ready"),He(.016,0),requestAnimationFrame(qe),re("load").style.opacity="0",setTimeout(()=>re("load").remove(),500),e.then(()=>[1,2,3].forEach(z=>setTimeout(()=>L(z),700*z)))}Pv().catch(s=>{console.error(s),re("loadmsg").textContent="This browser could not start the 3D engine. Try Chrome or Edge with hardware acceleration on."});

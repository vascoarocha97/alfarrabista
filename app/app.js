var Uf=Object.defineProperty;var Ff=(i,t)=>{for(var e in t)Uf(i,e,{get:t[e],enumerable:!0})};var wu=0,Ic=1,Au=2;var na=1,Ru=2,sr=3,gi=0,An=1,mn=2,vs=0,rr=1,Ki=2,Lc=3,Dc=4,Cu=5;var ys=100,Pu=101,Iu=102,Lu=103,Du=104,Nu=200,Uu=201,Fu=202,Ou=203,Nc=204,Uc=205,Bu=206,zu=207,ku=208,Hu=209,Gu=210,Vu=211,Wu=212,Xu=213,qu=214,to=0,eo=1,no=2,Ws=3,io=4,so=5,ro=6,ao=7,Fc=0,Yu=1,Zu=2,xi=0,Oc=1,Bc=2,zc=3,ia=4,kc=5,Hc=6,Gc=7;var Vc=300,Di=301,ji=302,sa=303,ra=304,Vi=1e3,hi=1001,oo=1002,Oe=1003,Fo=1004;var Wc=1005;var sn=1006,$u=1007;var Zn=1008;var Sn=1009,Xc=1010,qc=1011,ar=1012,Oo=1013,Gn=1014,Vn=1015,gn=1016,Bo=1017,zo=1018,Ms=1020,Yc=35902,aa=35899,Zc=1021,oa=1022,Rn=1023,di=1026,_i=1027,Ss=1028,ko=1029,Qi=1030,Ho=1031;var Go=1033,bs=33776,la=33777,ca=33778,ha=33779,Vo=35840,Wo=35841,Xo=35842,qo=35843,Yo=36196,Zo=37492,$o=37496,Jo=37488,Ko=37489,ua=37490,jo=37491,Qo=37808,tl=37809,el=37810,nl=37811,il=37812,sl=37813,rl=37814,al=37815,ol=37816,ll=37817,cl=37818,hl=37819,ul=37820,dl=37821,fl=36492,pl=36494,ml=36495,gl=36283,xl=36284,da=36285,_l=36286;var Rr=2300,lo=2301,Ka=2302,vc=2303,yc=2400,Mc=2401,Sc=2402;var Ju=3200;var vl=0,Ku=1,Ni="",Je="srgb",Cr="srgb-linear",Pr="linear",Ce="srgb";var ja=7680;var ju=519,Qu=512,td=513,ed=514,$c=515,nd=516,id=517,Jc=518,Kc=519,sd=35044;var jc="300 es",Xn=2e3,Xs=2001;function Of(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Bf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bf.Float16Array=Float16Array);function zf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rd(){let i=qs("canvas");return i.style.display="block",i}var Vh={},Ys=null;function Qc(...i){let t="THREE."+i.shift();Ys?Ys("log",t,...i):console.log(t,...i)}function ad(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function se(...i){i=ad(i);let t="THREE."+i.shift();if(Ys)Ys("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ne(...i){i=ad(i);let t="THREE."+i.shift();if(Ys)Ys("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ui(...i){let t=i.join(" ");t in Vh||(Vh[t]=!0,se(...i))}function od(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ld={[to]:to,[no]:ro,[io]:io,[Ws]:so,[eo]:eo,[ro]:no,[ao]:ao,[so]:Ws},fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ql=Math.PI/180,co=180/Math.PI;function or(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function xe(i,t,e){return Math.max(t,Math.min(e,i))}function kf(i,t){return(i%t+t)%t}function Yl(i,t,e){return(1-e)*i+e*t}function yl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function th(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Gf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Rt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==m){let x=l*d+c*f+h*m+u*_;x<0&&(d=-d,f=-f,m=-m,_=-_,x=-x);let g=1-o;if(x<.9995){let y=Math.acos(x),T=Math.sin(y);g=Math.sin(g*y)/T,o=Math.sin(o*y)/T,l=l*g+d*o,c=c*g+f*o,h=h*g+m*o,u=u*g+_*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+m*o,u=u*g+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-o*f,t[e+2]=c*m+h*f+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Zl.copy(this).projectOnVector(t),this.sub(Zl)}reflect(t){return this.sub(Zl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zl=new V,Wh=new qn,re=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=s[0],x=s[3],g=s[6],y=s[1],T=s[4],M=s[7],A=s[2],S=s[5],p=s[8];return r[0]=a*_+o*y+l*A,r[3]=a*x+o*T+l*S,r[6]=a*g+o*M+l*p,r[1]=c*_+h*y+u*A,r[4]=c*x+h*T+u*S,r[7]=c*g+h*M+u*p,r[2]=d*_+f*y+m*A,r[5]=d*x+f*T+m*S,r[8]=d*g+f*M+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($l.makeScale(t,e)),this}rotate(t){return ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($l.makeRotation(-t)),this}translate(t,e){return ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$l=new re,Xh=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qh=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vf(){let i={enabled:!0,workingColorSpace:Cr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?Pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cr]:{primaries:t,whitePoint:n,transfer:Pr,toXYZ:Xh,fromXYZ:qh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:Xh,fromXYZ:qh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}var Se=Vf();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rs,ho=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Rs===void 0&&(Rs=qs("canvas")),Rs.width=t.width,Rs.height=t.height;let s=Rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Rs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pi(e[n]/255)*255):e[n]=Pi(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wf=0,Zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=or(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jl(s[a].image)):r.push(Jl(s[a]))}else r=Jl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ho.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var Xf=0,Kl=new V,an=class i extends fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hi,s=hi,r=sn,a=Zn,o=Rn,l=Sn,c=i.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=or(),this.name="",this.source=new Zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kl).x}get height(){return this.source.getSize(Kl).y}get depth(){return this.source.getSize(Kl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vi:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vi:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Vc;an.DEFAULT_ANISOTROPY=1;var Ne=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=xe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],x=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+x)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,M=(f+1)/2,A=(g+1)/2,S=(h+d)/4,p=(u+_)/4,E=(m+x)/4;return T>M&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=S/n,r=p/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=E/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=p/r,s=E/r),this.set(n,s,r,e),this}let y=Math.sqrt((x-m)*(x-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(x-m)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uo=class extends fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends uo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ir=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $s=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var be=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,m,_,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,m,_,x)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,m,_,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=_,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Cs.setFromMatrixColumn(t,0).length(),r=1/Cs.setFromMatrixColumn(t,1).length(),a=1/Cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d+_*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qf,t,Yf)}lookAt(t,e,n){let s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),zi.crossVectors(n,On),zi.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),zi.crossVectors(n,On)),zi.normalize(),Ma.crossVectors(On,zi),s[0]=zi.x,s[4]=Ma.x,s[8]=On.x,s[1]=zi.y,s[5]=Ma.y,s[9]=On.y,s[2]=zi.z,s[6]=Ma.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],x=n[10],g=n[14],y=n[3],T=n[7],M=n[11],A=n[15],S=s[0],p=s[4],E=s[8],N=s[12],C=s[1],I=s[5],H=s[9],D=s[13],G=s[2],k=s[6],Z=s[10],q=s[14],tt=s[3],O=s[7],K=s[11],at=s[15];return r[0]=a*S+o*C+l*G+c*tt,r[4]=a*p+o*I+l*k+c*O,r[8]=a*E+o*H+l*Z+c*K,r[12]=a*N+o*D+l*q+c*at,r[1]=h*S+u*C+d*G+f*tt,r[5]=h*p+u*I+d*k+f*O,r[9]=h*E+u*H+d*Z+f*K,r[13]=h*N+u*D+d*q+f*at,r[2]=m*S+_*C+x*G+g*tt,r[6]=m*p+_*I+x*k+g*O,r[10]=m*E+_*H+x*Z+g*K,r[14]=m*N+_*D+x*q+g*at,r[3]=y*S+T*C+M*G+A*tt,r[7]=y*p+T*I+M*k+A*O,r[11]=y*E+T*H+M*Z+A*K,r[15]=y*N+T*D+M*q+A*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],_=t[7],x=t[11],g=t[15],y=l*f-c*d,T=o*f-c*u,M=o*d-l*u,A=a*f-c*h,S=a*d-l*h,p=a*u-o*h;return e*(_*y-x*T+g*M)-n*(m*y-x*A+g*S)+s*(m*T-_*A+g*p)-r*(m*M-_*S+x*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],_=t[13],x=t[14],g=t[15],y=e*o-n*a,T=e*l-s*a,M=e*c-r*a,A=n*l-s*o,S=n*c-r*o,p=s*c-r*l,E=h*_-u*m,N=h*x-d*m,C=h*g-f*m,I=u*x-d*_,H=u*g-f*_,D=d*g-f*x,G=y*D-T*H+M*I+A*C-S*N+p*E;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/G;return t[0]=(o*D-l*H+c*I)*k,t[1]=(s*H-n*D-r*I)*k,t[2]=(_*p-x*S+g*A)*k,t[3]=(d*S-u*p-f*A)*k,t[4]=(l*C-a*D-c*N)*k,t[5]=(e*D-s*C+r*N)*k,t[6]=(x*M-m*p-g*T)*k,t[7]=(h*p-d*M+f*T)*k,t[8]=(a*H-o*C+c*E)*k,t[9]=(n*C-e*H-r*E)*k,t[10]=(m*S-_*M+g*y)*k,t[11]=(u*M-h*S-f*y)*k,t[12]=(o*N-a*I-l*E)*k,t[13]=(e*I-n*N+s*E)*k,t[14]=(_*T-m*A-x*y)*k,t[15]=(h*A-u*T+d*y)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,_=a*h,x=a*u,g=o*u,y=l*c,T=l*h,M=l*u,A=n.x,S=n.y,p=n.z;return s[0]=(1-(_+g))*A,s[1]=(f+M)*A,s[2]=(m-T)*A,s[3]=0,s[4]=(f-M)*S,s[5]=(1-(d+g))*S,s[6]=(x+y)*S,s[7]=0,s[8]=(m+T)*p,s[9]=(x-y)*p,s[10]=(1-(d+_))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Cs.set(s[0],s[1],s[2]).length(),o=Cs.set(s[4],s[5],s[6]).length(),l=Cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Kn.copy(this);let c=1/a,h=1/o,u=1/l;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,e.setFromRotationMatrix(Kn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Xn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===Xn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Xs)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Xn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===Xn)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===Xs)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Cs=new V,Kn=new be,qf=new V(0,0,0),Yf=new V(1,1,1),zi=new V,Ma=new V,On=new V,Yh=new be,Zh=new qn,ni=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zh.setFromEuler(this),this.setFromQuaternion(Zh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zf=0,$h=new V,Ps=new qn,Ei=new be,Sa=new V,vr=new V,$f=new V,Jf=new qn,Jh=new V(1,0,0),Kh=new V(0,1,0),jh=new V(0,0,1),Qh={type:"added"},Kf={type:"removed"},Is={type:"childadded",child:null},jl={type:"childremoved",child:null},Ql=!0,tc=!0,Dn=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new ni,n=new qn,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new re}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=Ql,this.matrixWorldAutoUpdate=tc,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(Jh,t)}rotateY(t){return this.rotateOnAxis(Kh,t)}rotateZ(t){return this.rotateOnAxis(jh,t)}translateOnAxis(t,e){return $h.copy(t).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jh,t)}translateY(t){return this.translateOnAxis(Kh,t)}translateZ(t){return this.translateOnAxis(jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Sa.copy(t):Sa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(vr,Sa,this.up):Ei.lookAt(Sa,vr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(Ei),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qh),Is.child=t,this.dispatchEvent(Is),Is.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kf),jl.child=t,this.dispatchEvent(jl),jl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qh),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,t,$f),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,Jf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ql}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ql=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tc=t}};Dn.DEFAULT_UP=new V(0,1,0);var Ci=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},jf={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let x=e.getJointPose(_,n),g=this._getHandJoint(c,_);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ci;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},ls={h:0,s:0,l:0};function ec(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var me=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Se.workingColorSpace){if(t=kf(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ec(a,r,t+1/3),this.g=ec(a,r,t),this.b=ec(a,r,t-1/3)}return Se.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=cd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return Se.workingToColorSpace(yn.copy(this),t),Math.round(xe(yn.r*255,0,255))*65536+Math.round(xe(yn.g*255,0,255))*256+Math.round(xe(yn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(yn.copy(this),e);let n=yn.r,s=yn.g,r=yn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=Je){Se.workingToColorSpace(yn.copy(this),t);let e=yn.r,n=yn.g,s=yn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(ls),jn.s===0&&(jn.h=ls.h),ls.s===0&&(ls.h=jn.h);let n=Yl(jn.h,ls.h,e),s=Yl(jn.s,ls.s,e),r=Yl(jn.l,ls.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new me;me.NAMES=cd;var Wi=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qn=new V,Ti=new V,nc=new V,wi=new V,Ls=new V,Ds=new V,tu=new V,ic=new V,sc=new V,rc=new V,ac=new Ne,oc=new Ne,lc=new Ne,Dr=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Qn.subVectors(s,e),Ti.subVectors(n,e),nc.subVectors(t,e);let a=Qn.dot(Qn),o=Qn.dot(Ti),l=Qn.dot(nc),c=Ti.dot(Ti),h=Ti.dot(nc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(o,wi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ac.setScalar(0),oc.setScalar(0),lc.setScalar(0),ac.fromBufferAttribute(t,e),oc.fromBufferAttribute(t,n),lc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ac,r.x),a.addScaledVector(oc,r.y),a.addScaledVector(lc,r.z),a}static isFrontFacing(t,e,n,s){return Qn.subVectors(n,e),Ti.subVectors(t,e),Qn.cross(Ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Qn.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ls.subVectors(s,n),Ds.subVectors(r,n),ic.subVectors(t,n);let l=Ls.dot(ic),c=Ds.dot(ic);if(l<=0&&c<=0)return e.copy(n);sc.subVectors(t,s);let h=Ls.dot(sc),u=Ds.dot(sc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ls,a);rc.subVectors(t,r);let f=Ls.dot(rc),m=Ds.dot(rc);if(m>=0&&f<=m)return e.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Ds,o);let x=h*m-f*u;if(x<=0&&u-h>=0&&f-m>=0)return tu.subVectors(r,s),o=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(tu,o);let g=1/(x+_+d);return a=_*g,o=d*g,e.copy(n).addScaledVector(Ls,a).addScaledVector(Ds,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ba.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ba.copy(n.boundingBox)),ba.applyMatrix4(t.matrixWorld),this.union(ba)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(yr),Ea.subVectors(this.max,yr),Ns.subVectors(t.a,yr),Us.subVectors(t.b,yr),Fs.subVectors(t.c,yr),!cc(Qf,Ns,Us,Fs,Ea)))return!1;ki.subVectors(Us,Ns),Hi.subVectors(Fs,Us),cs.subVectors(Ns,Fs);let e=[0,-ki.z,ki.y,0,-Hi.z,Hi.y,0,-cs.z,cs.y,ki.z,0,-ki.x,Hi.z,0,-Hi.x,cs.z,0,-cs.x,-ki.y,ki.x,0,-Hi.y,Hi.x,0,-cs.y,cs.x,0];return cc(e,Ns,Us,Fs,Ea)?(Ta.crossVectors(ki,Hi),e=[Ta.x,Ta.y,Ta.z],cc(e,Ns,Us,Fs,Ea)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ai=[new V,new V,new V,new V,new V,new V,new V,new V],ti=new V,ba=new Yn,Ns=new V,Us=new V,Fs=new V,ki=new V,Hi=new V,cs=new V,yr=new V,Ea=new V,Ta=new V,hs=new V,Qf=[1,0,0,0,1,0,0,0,1];function cc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hs.fromArray(i,r);let o=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),l=t.dot(hs),c=e.dot(hs),h=n.dot(hs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var nn=new V,wa=new Rt,tp=0,fn=class extends fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sd,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=t!==void 0?th(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wa.fromBufferAttribute(this,e),wa.applyMatrix3(t),this.setXY(e,wa.x,wa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gf(t,this.array)}};var ps=class extends fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Nr=class extends fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends fn{constructor(t,e,n){super(new Float32Array(t),e,n)}},ep=new Yn,Mr=new V,hc=new V,pn=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ep.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mr.subVectors(t,this.center);let e=Mr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Mr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mr.copy(t.center).add(hc)),this.expandByPoint(Mr.copy(t.center).sub(hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},np=0,Wn=new be,uc=new Dn,Os=new V,Bn=new Yn,Sr=new Yn,li=new V,Aa=new V,Ra=new V,Ve=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Of(t)?Nr:ps)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return uc.lookAt(t),uc.updateMatrix(),this.applyMatrix4(uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Aa.addVectors(this.boundingBox.min,Bn.min),Ra.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(Aa),this.boundingBox.expandByPoint(Ra)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Sr.setFromBufferAttribute(o),this.morphTargetsRelative?(Aa.addVectors(Bn.min,Sr.min),Ra.addVectors(Bn.max,Sr.max),Bn.expandByPoint(Aa),Bn.expandByPoint(Ra)):(Bn.expandByPoint(Sr.min),Bn.expandByPoint(Sr.max))}Bn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)li.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(li));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)li.fromBufferAttribute(o,c),l&&(Os.fromBufferAttribute(t,c),li.add(Os)),s=Math.max(s,n.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new fn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new V,l[N]=new V;let h=new V,u=new V,d=new V,f=new Rt,m=new Rt,_=new Rt,x=new V,g=new V;function y(N,C,I){c[N]=c[C]=c[I]=1,h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,N),m.fromBufferAttribute(r,C),_.fromBufferAttribute(r,I),u.sub(h),d.sub(h),m.sub(f),_.sub(f);let H=1/(m.x*_.y-_.x*m.y);isFinite(H)&&(x.copy(u).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(H),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(H),o[N].add(x),o[C].add(x),o[I].add(x),l[N].add(g),l[C].add(g),l[I].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let N=0,C=T.length;N<C;++N){let I=T[N],H=I.start,D=I.count;for(let G=H,k=Math.min(t.count,H+D);G<k;G+=3)y(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let M=new V,A=new V,S=new V,p=new V;function E(N){S.fromBufferAttribute(s,N),p.copy(S);let C=o[N];M.copy(C),M.sub(S.multiplyScalar(S.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(p.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(p,M).normalize()),A.crossVectors(p,C);let H=A.dot(l[N])<0?-1:1;a.setXYZW(N,M.x,M.y,M.z,H)}for(let N=0,C=n.count;N<C;++N)c[N]&&E(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,h=new V,u=new V;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),_=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)li.fromBufferAttribute(t,e),li.normalize(),t.setXYZ(e,li.x,li.y,li.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let _=0,x=l.length;_<x;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new fn(d,h,u)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var dc=new V,ip=new V,sp=new re,ei=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=dc.subVectors(n,e).cross(ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(dc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||sp.getNormalMatrix(t),s=this.coplanarPoint(dc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},rp=0,Ii=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=or(),this.name="",this.type="Material",this.blending=rr,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nc,this.blendDst=Uc,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ja,this.stencilZFail=ja,this.stencilZPass=ja,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new me().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ri=new V,fc=new V,Ca=new V,Pa=new V,Ur=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ri.copy(this.origin).addScaledVector(this.direction,e),Ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){fc.copy(t).add(e).multiplyScalar(.5),Ca.copy(e).sub(t).normalize(),Pa.copy(this.origin).sub(fc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ca),o=Pa.dot(this.direction),l=-Pa.dot(Ca),c=Pa.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(fc).addScaledVector(Ca,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ri.subVectors(t.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ri)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,m=e.x-a.x,_=e.y-a.y,x=e.z-a.z,g=n.x-a.x,y=n.y-a.y,T=n.z-a.z,M=Math.abs(l),A=Math.abs(c),S=Math.abs(h),p,E,N,C,I,H,D,G,k,Z,q,tt;if(M>=A&&M>=S?(N=l,H=u,k=m,tt=g,l>=0?(p=c,E=h,C=d,I=f,D=_,G=x,Z=y,q=T):(p=h,E=c,C=f,I=d,D=x,G=_,Z=T,q=y)):A>=S?(N=c,H=d,k=_,tt=y,c>=0?(p=h,E=l,C=f,I=u,D=x,G=m,Z=T,q=g):(p=l,E=h,C=u,I=f,D=m,G=x,Z=g,q=T)):(N=h,H=f,k=x,tt=T,h>=0?(p=l,E=c,C=u,I=d,D=m,G=_,Z=g,q=y):(p=c,E=l,C=d,I=u,D=_,G=m,Z=y,q=g)),N===0)return null;let O=p/N,K=E/N,at=1/N,st=C-O*H,bt=I-K*H,nt=D-O*k,Mt=G-K*k,yt=Z-O*tt,Nt=q-K*tt,mt=yt*Mt-Nt*nt,St=st*Nt-bt*yt,te=nt*bt-Mt*st;if(s){if(mt<0||St<0||te<0)return null}else if((mt<0||St<0||te<0)&&(mt>0||St>0||te>0))return null;let Gt=mt+St+te;if(Gt===0)return null;let Yt=at*(mt*H+St*k+te*tt);return(Gt>0?Yt<0:Yt>0)?null:this.at(Yt/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ks=class extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},eu=new be,us=new Ur,Ia=new pn,nu=new V,La=new V,Da=new V,Na=new V,iu=new V,su=new V,ru=new V,Ua=new Rt,Fa=new Rt,Oa=new Rt,pc=new Ne,Ba=new Ne,au=new V,za=new V,Ee=class extends Dn{constructor(t=new Ve,e=new Ks){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ba.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(pc.fromBufferAttribute(a[c],e),o?Ba.addScaledVector(pc,u):Ba.addScaledVector(pc.sub(n),u))}n.add(Ba)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(r),us.copy(t.ray).recast(t.near),!(Ia.containsPoint(us.origin)===!1&&(us.intersectSphere(Ia,nu)===null||us.origin.distanceToSquared(nu)>(t.far-t.near)**2))&&(eu.copy(r).invert(),us.copy(t.ray).applyMatrix4(eu),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let x=d[m],g=a[x.materialIndex],y=Math.max(x.start,f.start),T=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let M=y,A=T;M<A;M+=3){let S=o.getX(M),p=o.getX(M+1),E=o.getX(M+2);s=ka(this,g,t,n,c,h,u,S,p,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let x=m,g=_;x<g;x+=3){let y=o.getX(x),T=o.getX(x+1),M=o.getX(x+2);s=ka(this,a,t,n,c,h,u,y,T,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let x=d[m],g=a[x.materialIndex],y=Math.max(x.start,f.start),T=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let M=y,A=T;M<A;M+=3){let S=M,p=M+1,E=M+2;s=ka(this,g,t,n,c,h,u,S,p,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let x=m,g=_;x<g;x+=3){let y=x,T=x+1,M=x+2;s=ka(this,a,t,n,c,h,u,y,T,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function ap(i,t,e,n,s,r,a,o){let l;if(t.side===An?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===gi,o),l===null)return null;za.copy(o),za.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(za);return c<e.near||c>e.far?null:{distance:c,point:za.clone(),object:i}}function ka(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,La),i.getVertexAttribute("position",l,Da),i.getVertexAttribute("position",c,Na);let h=ap(i,t,e,n,La,Da,Na,au);if(h){let u=new V;Dr.getBarycoord(au,La,Da,Na,u),s&&(i.getVertexAttribute("uv",o,Ua),i.getVertexAttribute("uv",l,Fa),i.getVertexAttribute("uv",c,Oa),h.uv=new Rt().addScaledVector(Ua,u.x).addScaledVector(Fa,u.y).addScaledVector(Oa,u.z)),r&&(i.getVertexAttribute("uv1",o,Ua),i.getVertexAttribute("uv1",l,Fa),i.getVertexAttribute("uv1",c,Oa),h.uv1=new Rt().addScaledVector(Ua,u.x).addScaledVector(Fa,u.y).addScaledVector(Oa,u.z)),a&&(i.getVertexAttribute("normal",o,iu),i.getVertexAttribute("normal",l,su),i.getVertexAttribute("normal",c,ru),h.normal=new V().addScaledVector(iu,u.x).addScaledVector(su,u.y).addScaledVector(ru,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new V,materialIndex:0};Dr.getNormal(La,Da,Na,d.normal),h.face=d,h.barycoord=u}return h}var Li=class extends an{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Oe,h=Oe,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xi=class extends fn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Bs=new be,ou=new be,Ha=[],lu=new Yn,op=new be,br=new Ee,Er=new pn,js=class extends Ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,op)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),lu.copy(t.boundingBox).applyMatrix4(Bs),this.boundingBox.union(lu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),Er.copy(t.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(Er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(n),t.ray.intersectsSphere(Er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bs),ou.multiplyMatrices(n,Bs),br.matrixWorld=ou,br.raycast(t,Ha);for(let a=0,o=Ha.length;a<o;a++){let l=Ha[a];l.instanceId=r,l.object=this,e.push(l)}Ha.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Li(new Float32Array(s*this.count),s,this.count,Ss,Vn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ds=new pn,lp=new Rt(.5,.5),Ga=new V,qi=class{constructor(t=new ei,e=new ei,n=new ei,s=new ei,r=new ei,a=new ei){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],x=r[10],g=r[11],y=r[12],T=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,g-m,A-y).normalize(),s[1].setComponents(c+a,f+h,g+m,A+y).normalize(),s[2].setComponents(c+o,f+u,g+_,A+T).normalize(),s[3].setComponents(c-o,f-u,g-_,A-T).normalize(),n)s[4].setComponents(l,d,x,M).normalize(),s[5].setComponents(c-l,f-d,g-x,A-M).normalize();else if(s[4].setComponents(c-l,f-d,g-x,A-M).normalize(),e===Xn)s[5].setComponents(c+l,f+d,g+x,A+M).normalize();else if(e===Xs)s[5].setComponents(l,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(t){ds.center.set(0,0,0);let e=lp.distanceTo(t.center);return ds.radius=.7071067811865476+e,ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ga.x=s.normal.x>0?t.max.x:t.min.x,Ga.y=s.normal.y>0?t.max.y:t.min.y,Ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cu=new be,fo=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];cu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qi),n[s].setFromProjectionMatrix(cu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new qi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var po=class extends Ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hu=new be,bc=new Ur,Va=new pn,Wa=new V,Qs=class extends Dn{constructor(t=new Ve,e=new po){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(s),Va.radius+=r,t.ray.intersectsSphere(Va)===!1)return;hu.copy(s).invert(),bc.copy(t.ray).applyMatrix4(hu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,_=f;m<_;m++){let x=c.getX(m);Wa.fromBufferAttribute(u,x),uu(Wa,x,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,_=f;m<_;m++)Wa.fromBufferAttribute(u,m),uu(Wa,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function uu(i,t,e,n,s,r,a){let o=bc.distanceSqToPoint(i);if(o<e){let l=new V;bc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Fr=class extends an{constructor(t=[],e,n,s,r,a,o,l,c,h,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}};var Or=class extends an{constructor(t=[],e=Di,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ms=class extends an{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ii=class extends an{constructor(t,e,n=Gn,s,r,a,o=Oe,l=Oe,c,h=di,u=1){if(h!==di&&h!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Br=class extends ii{constructor(t,e=Gn,n=Di,s,r,a=Oe,o=Oe,l,c=di){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},zr=class extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Nn=class i extends Ve{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function m(_,x,g,y,T,M,A,S,p,E,N){let C=M/p,I=A/E,H=M/2,D=A/2,G=S/2,k=p+1,Z=E+1,q=0,tt=0,O=new V;for(let K=0;K<Z;K++){let at=K*I-D;for(let st=0;st<k;st++){let bt=st*C-H;O[_]=bt*y,O[x]=at*T,O[g]=G,c.push(O.x,O.y,O.z),O[_]=0,O[x]=0,O[g]=S>0?1:-1,h.push(O.x,O.y,O.z),u.push(st/p),u.push(1-K/E),q+=1}}for(let K=0;K<E;K++)for(let at=0;at<p;at++){let st=d+at+k*K,bt=d+at+k*(K+1),nt=d+(at+1)+k*(K+1),Mt=d+(at+1)+k*K;l.push(st,bt,Mt),l.push(bt,nt,Mt),tt+=6}o.addGroup(f,tt,N),f+=tt,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var kr=class i extends Ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new V,h=new Rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(o,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},on=class i extends Ve{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,_=[],x=n/2,g=0;y(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(f,2));function y(){let M=new V,A=new V,S=0,p=(e-t)/n;for(let E=0;E<=r;E++){let N=[],C=E/r,I=C*(e-t)+t;for(let H=0;H<=s;H++){let D=H/s,G=D*l+o,k=Math.sin(G),Z=Math.cos(G);A.x=I*k,A.y=-C*n+x,A.z=I*Z,u.push(A.x,A.y,A.z),M.set(k,p,Z).normalize(),d.push(M.x,M.y,M.z),f.push(D,1-C),N.push(m++)}_.push(N)}for(let E=0;E<s;E++)for(let N=0;N<r;N++){let C=_[N][E],I=_[N+1][E],H=_[N+1][E+1],D=_[N][E+1];(t>0||N!==0)&&(h.push(C,I,D),S+=3),(e>0||N!==r-1)&&(h.push(I,H,D),S+=3)}c.addGroup(g,S,0),g+=S}function T(M){let A=m,S=new Rt,p=new V,E=0,N=M===!0?t:e,C=M===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,x*C,0),d.push(0,C,0),f.push(.5,.5),m++;let I=m;for(let H=0;H<=s;H++){let G=H/s*l+o,k=Math.cos(G),Z=Math.sin(G);p.x=N*Z,p.y=x*C,p.z=N*k,u.push(p.x,p.y,p.z),d.push(0,C,0),S.x=k*.5+.5,S.y=Z*.5*C+.5,f.push(S.x,S.y),m++}for(let H=0;H<s;H++){let D=A+H,G=I+H;M===!0?h.push(G,G+1,D):h.push(G+1,G,D),E+=3}c.addGroup(g,E,M===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Rt:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new V,s=[],r=[],a=[],o=new V,l=new be;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(xe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(xe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},tr=class extends zn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},mo=class extends tr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function eh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var du=new V,fu=new V,mc=new eh,gc=new eh,xc=new eh,go=class extends zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(fu.subVectors(s[0],s[1]).add(s[0]),c=fu);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(du.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=du),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),x<1e-4&&(x=_),mc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,_,x),gc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,_,x),xc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,_,x)}else this.curveType==="catmullrom"&&(mc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),gc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),xc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(mc.calc(l),gc.calc(l),xc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function pu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function cp(i,t){let e=1-i;return e*e*t}function hp(i,t){return 2*(1-i)*i*t}function up(i,t){return i*i*t}function wr(i,t,e,n){return cp(i,t)+hp(i,e)+up(i,n)}function dp(i,t){let e=1-i;return e*e*e*t}function fp(i,t){let e=1-i;return 3*e*e*i*t}function pp(i,t){return 3*(1-i)*i*i*t}function mp(i,t){return i*i*i*t}function Ar(i,t,e,n,s){return dp(i,t)+fp(i,e)+pp(i,n)+mp(i,s)}var Hr=class extends zn{constructor(t=new Rt,e=new Rt,n=new Rt,s=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Rt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ar(t,s.x,r.x,a.x,o.x),Ar(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xo=class extends zn{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ar(t,s.x,r.x,a.x,o.x),Ar(t,s.y,r.y,a.y,o.y),Ar(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gr=class extends zn{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends zn{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vr=class extends zn{constructor(t=new Rt,e=new Rt,n=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Rt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(wr(t,s.x,r.x,a.x),wr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends zn{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(wr(t,s.x,r.x,a.x),wr(t,s.y,r.y,a.y),wr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wr=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(pu(o,l.x,c.x,h.x,u.x),pu(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Rt().fromArray(s))}return this}},Ec=Object.freeze({__proto__:null,ArcCurve:mo,CatmullRomCurve3:go,CubicBezierCurve:Hr,CubicBezierCurve3:xo,EllipseCurve:tr,LineCurve:Gr,LineCurve3:_o,QuadraticBezierCurve:Vr,QuadraticBezierCurve3:vo,SplineCurve:Wr}),yo=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ec[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ec[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Xr=class extends yo{constructor(t){super(),this.type="Path",this.currentPoint=new Rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Gr(this.currentPoint.clone(),new Rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Vr(this.currentPoint.clone(),new Rt(t,e),new Rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Hr(this.currentPoint.clone(),new Rt(t,e),new Rt(n,s),new Rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Wr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new tr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},si=class extends Xr{constructor(t){super(t),this.uuid=or(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Xr().fromJSON(s))}return this}};function gp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=hd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Mp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=i[d],m=i[d+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return qr(r,a,e,o,l,c,0),a}function hd(i,t,e,n,s){let r;if(s===Lp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=mu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=mu(a/n|0,i[a],i[a+1],r);return r&&er(r,r.next)&&(Zr(r),r=r.next),r}function gs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(er(e,e.next)||Ge(e.prev,e,e.next)===0)){if(Zr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function qr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&wp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?_p(i,n,s,r):xp(i)){t.push(l.i,i.i,c.i),Zr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=vp(gs(i),t),qr(i,t,e,n,s,r,2)):a===2&&yp(i,t,e,n,s,r):qr(gs(i),t,e,n,s,r,1);break}}}function xp(i){let t=i.prev,e=i,n=i.next;if(Ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Tr(s,o,r,l,a,c,m.x,m.y)&&Ge(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function _p(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ge(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),m=Math.min(h,u,d),_=Math.max(o,l,c),x=Math.max(h,u,d),g=Tc(f,m,t,e,n),y=Tc(_,x,t,e,n),T=i.prevZ,M=i.nextZ;for(;T&&T.z>=g&&M&&M.z<=y;){if(T.x>=f&&T.x<=_&&T.y>=m&&T.y<=x&&T!==s&&T!==a&&Tr(o,h,l,u,c,d,T.x,T.y)&&Ge(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=f&&M.x<=_&&M.y>=m&&M.y<=x&&M!==s&&M!==a&&Tr(o,h,l,u,c,d,M.x,M.y)&&Ge(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=g;){if(T.x>=f&&T.x<=_&&T.y>=m&&T.y<=x&&T!==s&&T!==a&&Tr(o,h,l,u,c,d,T.x,T.y)&&Ge(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=_&&M.y>=m&&M.y<=x&&M!==s&&M!==a&&Tr(o,h,l,u,c,d,M.x,M.y)&&Ge(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function vp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!er(n,s)&&dd(n,e,e.next,s)&&Yr(n,s)&&Yr(s,n)&&(t.push(n.i,e.i,s.i),Zr(e),Zr(e.next),e=i=s),e=e.next}while(e!==i);return gs(e)}function yp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Cp(a,o)){let l=fd(a,o);a=gs(a,a.next),l=gs(l,l.next),qr(a,t,e,n,s,r,0),qr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Mp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=hd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Rp(c))}s.sort(Sp);for(let r=0;r<s.length;r++)e=bp(s[r],e);return e}function Sp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function bp(i,t){let e=Ep(i,t);if(!e)return t;let n=fd(e,i);return gs(n,n.next),gs(e,e.next)}function Ep(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(er(i,e))return e;do{if(er(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ud(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Yr(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Tp(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Tp(i,t){return Ge(i.prev,i,t.prev)<0&&Ge(t.next,i,i.next)<0}function wp(i,t,e,n){let s=i;do s.z===0&&(s.z=Tc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ap(s)}function Ap(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Tc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Rp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ud(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Tr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&ud(i,t,e,n,s,r,a,o)}function Cp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Pp(i,t)&&(Yr(i,t)&&Yr(t,i)&&Ip(i,t)&&(Ge(i.prev,i,t.prev)||Ge(i,t.prev,t))||er(i,t)&&Ge(i.prev,i,i.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function er(i,t){return i.x===t.x&&i.y===t.y}function dd(i,t,e,n){let s=qa(Ge(i,t,e)),r=qa(Ge(i,t,n)),a=qa(Ge(e,n,i)),o=qa(Ge(e,n,t));return!!(s!==r&&a!==o||s===0&&Xa(i,e,t)||r===0&&Xa(i,n,t)||a===0&&Xa(e,i,n)||o===0&&Xa(e,t,n))}function Xa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function qa(i){return i>0?1:i<0?-1:0}function Pp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&dd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Yr(i,t){return Ge(i.prev,i,i.next)<0?Ge(i,t,i.next)>=0&&Ge(i,i.prev,t)>=0:Ge(i,t,i.prev)<0||Ge(i,i.next,t)<0}function Ip(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function fd(i,t){let e=wc(i.i,i.x,i.y),n=wc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function mu(i,t,e,n){let s=wc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Lp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ac=class{static triangulate(t,e,n=2){return gp(t,e,n)}},fs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];gu(t),xu(n,t);let a=t.length;e.forEach(gu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,xu(n,e[l]);let o=Ac.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function gu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function xu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var pi=class i extends Ve{constructor(t=new si([new Rt(.5,.5),new Rt(-.5,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Dp,T,M=!1,A,S,p,E;if(g){T=g.getSpacedPoints(h),M=!0,d=!1;let R=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,R),S=new V,p=new V,E=new V}d||(x=0,f=0,m=0,_=0);let N=o.extractPoints(c),C=N.shape,I=N.holes;!fs.isClockWise(C)&&(C=C.reverse());for(let R=0,Q=I.length;R<Q;R++){let j=I[R];fs.isClockWise(j)&&(I[R]=j.reverse())}function D(R){let j=10000000000000001e-36,dt=R[0];for(let ft=1;ft<=R.length;ft++){let kt=ft%R.length,Ct=R[kt],jt=Ct.x-dt.x,ae=Ct.y-dt.y,pe=jt*jt+ae*ae,z=Math.max(Math.abs(Ct.x),Math.abs(Ct.y),Math.abs(dt.x),Math.abs(dt.y)),Pe=j*z*z;if(pe<=Pe){R.splice(kt,1),ft--;continue}dt=Ct}}D(C),I.forEach(D);let G=I.length,k=C;for(let R=0;R<G;R++){let Q=I[R];C=C.concat(Q)}function Z(R,Q,j){return Q||ne("ExtrudeGeometry: vec does not exist"),R.clone().addScaledVector(Q,j)}let q=C.length;function tt(R,Q,j){let dt,ft,kt,Ct=R.x-Q.x,jt=R.y-Q.y,ae=j.x-R.x,pe=j.y-R.y,z=Ct*Ct+jt*jt,Pe=Ct*pe-jt*ae;if(Math.abs(Pe)>Number.EPSILON){let F=Math.sqrt(z),W=Math.sqrt(ae*ae+pe*pe),P=Q.x-jt/F,ht=Q.y+Ct/F,it=j.x-pe/W,ut=j.y+ae/W,w=((it-P)*pe-(ut-ht)*ae)/(Ct*pe-jt*ae);dt=P+Ct*w-R.x,ft=ht+jt*w-R.y;let v=dt*dt+ft*ft;if(v<=2)return new Rt(dt,ft);kt=Math.sqrt(v/2)}else{let F=!1;Ct>Number.EPSILON?ae>Number.EPSILON&&(F=!0):Ct<-Number.EPSILON?ae<-Number.EPSILON&&(F=!0):Math.sign(jt)===Math.sign(pe)&&(F=!0),F?(dt=-jt,ft=Ct,kt=Math.sqrt(z)):(dt=Ct,ft=jt,kt=Math.sqrt(z/2))}return new Rt(dt/kt,ft/kt)}let O=[];for(let R=0,Q=k.length,j=Q-1,dt=R+1;R<Q;R++,j++,dt++)j===Q&&(j=0),dt===Q&&(dt=0),O[R]=tt(k[R],k[j],k[dt]);let K=[],at,st=O.concat();for(let R=0,Q=G;R<Q;R++){let j=I[R];at=[];for(let dt=0,ft=j.length,kt=ft-1,Ct=dt+1;dt<ft;dt++,kt++,Ct++)kt===ft&&(kt=0),Ct===ft&&(Ct=0),at[dt]=tt(j[dt],j[kt],j[Ct]);K.push(at),st=st.concat(at)}let bt;if(x===0)bt=fs.triangulateShape(k,I);else{let R=[],Q=[];for(let j=0;j<x;j++){let dt=j/x,ft=f*Math.cos(dt*Math.PI/2),kt=m*Math.sin(dt*Math.PI/2)+_;for(let Ct=0,jt=k.length;Ct<jt;Ct++){let ae=Z(k[Ct],O[Ct],kt);St(ae.x,ae.y,-ft),dt===0&&R.push(ae)}for(let Ct=0,jt=G;Ct<jt;Ct++){let ae=I[Ct];at=K[Ct];let pe=[];for(let z=0,Pe=ae.length;z<Pe;z++){let F=Z(ae[z],at[z],kt);St(F.x,F.y,-ft),dt===0&&pe.push(F)}dt===0&&Q.push(pe)}}bt=fs.triangulateShape(R,Q)}let nt=bt.length,Mt=m+_;for(let R=0;R<q;R++){let Q=d?Z(C[R],st[R],Mt):C[R];M?(p.copy(A.normals[0]).multiplyScalar(Q.x),S.copy(A.binormals[0]).multiplyScalar(Q.y),E.copy(T[0]).add(p).add(S),St(E.x,E.y,E.z)):St(Q.x,Q.y,0)}for(let R=1;R<=h;R++)for(let Q=0;Q<q;Q++){let j=d?Z(C[Q],st[Q],Mt):C[Q];M?(p.copy(A.normals[R]).multiplyScalar(j.x),S.copy(A.binormals[R]).multiplyScalar(j.y),E.copy(T[R]).add(p).add(S),St(E.x,E.y,E.z)):St(j.x,j.y,u/h*R)}for(let R=x-1;R>=0;R--){let Q=R/x,j=f*Math.cos(Q*Math.PI/2),dt=m*Math.sin(Q*Math.PI/2)+_;for(let ft=0,kt=k.length;ft<kt;ft++){let Ct=Z(k[ft],O[ft],dt);St(Ct.x,Ct.y,u+j)}for(let ft=0,kt=I.length;ft<kt;ft++){let Ct=I[ft];at=K[ft];for(let jt=0,ae=Ct.length;jt<ae;jt++){let pe=Z(Ct[jt],at[jt],dt);M?St(pe.x,pe.y+T[h-1].y,T[h-1].x+j):St(pe.x,pe.y,u+j)}}}yt(),Nt();function yt(){let R=s.length/3;if(d){let Q=0,j=q*Q;for(let dt=0;dt<nt;dt++){let ft=bt[dt];te(ft[2]+j,ft[1]+j,ft[0]+j)}Q=h+x*2,j=q*Q;for(let dt=0;dt<nt;dt++){let ft=bt[dt];te(ft[0]+j,ft[1]+j,ft[2]+j)}}else{for(let Q=0;Q<nt;Q++){let j=bt[Q];te(j[2],j[1],j[0])}for(let Q=0;Q<nt;Q++){let j=bt[Q];te(j[0]+q*h,j[1]+q*h,j[2]+q*h)}}n.addGroup(R,s.length/3-R,0)}function Nt(){let R=s.length/3,Q=0;mt(k,Q),Q+=k.length;for(let j=0,dt=I.length;j<dt;j++){let ft=I[j];mt(ft,Q),Q+=ft.length}n.addGroup(R,s.length/3-R,1)}function mt(R,Q){let j=R.length;for(;--j>=0;){let dt=j,ft=j-1;ft<0&&(ft=R.length-1);for(let kt=0,Ct=h+x*2;kt<Ct;kt++){let jt=q*kt,ae=q*(kt+1),pe=Q+dt+jt,z=Q+ft+jt,Pe=Q+ft+ae,F=Q+dt+ae;Gt(pe,z,Pe,F)}}}function St(R,Q,j){l.push(R),l.push(Q),l.push(j)}function te(R,Q,j){Yt(R),Yt(Q),Yt(j);let dt=s.length/3,ft=y.generateTopUV(n,s,dt-3,dt-2,dt-1);ie(ft[0]),ie(ft[1]),ie(ft[2])}function Gt(R,Q,j,dt){Yt(R),Yt(Q),Yt(dt),Yt(Q),Yt(j),Yt(dt);let ft=s.length/3,kt=y.generateSideWallUV(n,s,ft-6,ft-3,ft-2,ft-1);ie(kt[0]),ie(kt[1]),ie(kt[3]),ie(kt[1]),ie(kt[2]),ie(kt[3])}function Yt(R){s.push(l[R*3+0]),s.push(l[R*3+1]),s.push(l[R*3+2])}function ie(R){r.push(R.x),r.push(R.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Np(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ec[s.type]().fromJSON(s)),new i(n,t.options)}},Dp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Rt(r,a),new Rt(o,l),new Rt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],_=t[r*3],x=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Rt(a,1-l),new Rt(c,1-u),new Rt(d,1-m),new Rt(_,1-g)]:[new Rt(o,1-l),new Rt(h,1-u),new Rt(f,1-m),new Rt(x,1-g)]}};function Np(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var $r=class i extends Ve{constructor(t=[new Rt(0,-.5),new Rt(.5,0),new Rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=xe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new V,d=new Rt,f=new V,m=new V,_=new V,x=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:x=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-x,f.z=g*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:x=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-x,f.z=g*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(m)}for(let y=0;y<=e;y++){let T=n+y*h*s,M=Math.sin(T),A=Math.cos(T);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*M,u.y=t[S].y,u.z=t[S].x*A,a.push(u.x,u.y,u.z),d.x=y/e,d.y=S/(t.length-1),o.push(d.x,d.y);let p=l[3*S+0]*M,E=l[3*S+1],N=l[3*S+0]*A;c.push(p,E,N)}}for(let y=0;y<e;y++)for(let T=0;T<t.length-1;T++){let M=T+y*t.length,A=M,S=M+t.length,p=M+t.length+1,E=M+1;r.push(A,S,E),r.push(p,E,S)}this.setIndex(r),this.setAttribute("position",new ue(a,3)),this.setAttribute("uv",new ue(o,2)),this.setAttribute("normal",new ue(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Un=class i extends Ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],m=[],_=[],x=[];for(let g=0;g<h;g++){let y=g*d-a;for(let T=0;T<c;T++){let M=T*u-r;m.push(M,-y,0),_.push(0,0,1),x.push(T/o),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let T=y+c*g,M=y+c*(g+1),A=y+1+c*(g+1),S=y+1+c*g;f.push(T,M,S),f.push(M,A,S)}this.setIndex(f),this.setAttribute("position",new ue(m,3)),this.setAttribute("normal",new ue(_,3)),this.setAttribute("uv",new ue(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var mi=class i extends Ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new V,d=new V,f=[],m=[],_=[],x=[];for(let g=0;g<=n;g++){let y=[],T=g/n,M=a+T*o,A=t*Math.cos(M),S=Math.sqrt(t*t-A*A),p=0;g===0&&a===0?p=.5/e:g===n&&l===Math.PI&&(p=-.5/e);for(let E=0;E<=e;E++){let N=E/e,C=s+N*r;u.x=-S*Math.cos(C),u.y=A,u.z=S*Math.sin(C),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),x.push(N+p,1-T),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let T=h[g][y+1],M=h[g][y],A=h[g+1][y],S=h[g+1][y+1];(g!==0||a>0)&&f.push(T,M,S),(g!==n-1||l<Math.PI)&&f.push(M,A,S)}this.setIndex(f),this.setAttribute("position",new ue(m,3)),this.setAttribute("normal",new ue(_,3)),this.setAttribute("uv",new ue(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var kn=class i extends Ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new V,f=new V,m=new V;for(let _=0;_<=n;_++){let x=a+_/n*o;for(let g=0;g<=s;g++){let y=g/s*r;f.x=(t+e*Math.cos(x))*Math.cos(y),f.y=(t+e*Math.cos(x))*Math.sin(y),f.z=e*Math.sin(x),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let x=1;x<=s;x++){let g=(s+1)*_+x-1,y=(s+1)*(_-1)+x-1,T=(s+1)*(_-1)+x,M=(s+1)*_+x;l.push(g,y,M),l.push(y,T,M)}this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(_u(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(_u(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function bn(i){let t={};for(let e=0;e<i.length;e++){let n=Es(i[e]);for(let s in n)t[s]=n[s]}return t}function _u(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Up(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var pd={clone:Es,merge:bn},Fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ke=class extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fp,this.fragmentShader=Op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=Up(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new me().setHex(s.value);break;case"v2":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"m3":this.uniforms[n].value=new re().fromArray(s.value);break;case"m4":this.uniforms[n].value=new be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Mo=class extends ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Jr=class extends Ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vl,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var So=class extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bo=class extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ya(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Yi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Eo=class extends Yi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yc,endingEnd:yc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mc:r=t,o=2*e-n;break;case Sc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Mc:a=t,l=2*n-e;break;case Sc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),_=m*m,x=_*m,g=-d*x+2*d*_-d*m,y=(1+d)*x+(-1.5-2*d)*_+(-.5+d)*m+1,T=(-1-f)*x+(1.5+f)*_+.5*m,M=f*x-f*_;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+y*a[c+A]+T*a[l+A]+M*a[u+A];return r}},To=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},wo=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ao=class extends Yi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),_=1-m;for(let x=0;x!==o;++x)r[x]=a[c+x]*_+a[l+x]*m;return r}let d=o*2,f=t-1;for(let m=0;m!==o;++m){let _=a[c+m],x=a[l+m],g=f*d+m*2,y=u[g],T=u[g+1],M=t*d+m*2,A=h[M],S=h[M+1],p=zp(n,e,y,A,s);r[m]=md(p,_,T,S,x)}return r}};function md(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Bp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function zp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=md(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Bp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zs(e,this.TimeBufferType),this.values=zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zs(t.times,Array),values:zs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ya(t.settings)&&(n.settings={inTangents:zs(t.settings.inTangents,Array),outTangents:zs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new To(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ao(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Rr:e=this.InterpolantFactoryMethodDiscrete;break;case lo:e=this.InterpolantFactoryMethodLinear;break;case Ka:e=this.InterpolantFactoryMethodSmooth;break;case vc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return lo;case this.InterpolantFactoryMethodSmooth:return Ka;case this.InterpolantFactoryMethodBezier:return vc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ya(this.settings)&&(vu(this.settings.inTangents,t),vu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ya(this.settings)&&(yu(this.settings.inTangents,t),yu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ne("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ne("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&zf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ne("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ka,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let _=e[u+m];if(_!==e[d+m]||_!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ya(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function yu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=lo;var Zi=class extends Hn{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Rr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Ro.prototype.ValueTypeName="color";var Co=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Co.prototype.ValueTypeName="number";var Po=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Kr=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Po(this.times,this.values,this.getValueSize(),t)}};Kr.prototype.ValueTypeName="quaternion";Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Hn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Rr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Io.prototype.ValueTypeName="vector";var Qa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Mu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Mu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Mu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Lo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gd=new Lo,nr=class{constructor(t){this.manager=t!==void 0?t:gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};nr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ks=new WeakMap,Do=class extends nr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Qa.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=ks.get(a);u===void 0&&(u=[],ks.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=qs("img");function l(){h(),e&&e(this);let u=ks.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}ks.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Qa.remove(`image:${t}`);let d=ks.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}ks.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Qa.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var jr=class extends nr{constructor(t){super(t)}load(t,e,n,s){let r=new an,a=new Do(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Qr=class extends Dn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new me(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var _c=new be,Su=new V,bu=new V,No=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Su.setFromMatrixPosition(t.matrixWorld),e.position.copy(Su),bu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){_c.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(_c,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Xs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(_c)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Za=new V,$a=new qn,ci=new V,ta=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Za,$a,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Za,$a,ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Za,$a,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Za,$a,ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Gi=new V,Eu=new Rt,Tu=new Rt,Mn=class extends ta{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=co*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ql*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return co*2*Math.atan(Math.tan(ql*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,Eu,Tu),e.subVectors(Tu,Eu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ql*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var xs=class extends ta{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rc=class extends No{constructor(){super(new xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ir=class extends Qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new Rc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},ea=class extends Qr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var _s=class extends Ve{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Hs=-90,Gs=1,Ji=class extends Dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Hs,Gs,t,e);s.layers=this.layers,this.add(s);let r=new Mn(Hs,Gs,t,e);r.layers=this.layers,this.add(r);let a=new Mn(Hs,Gs,t,e);a.layers=this.layers,this.add(a);let o=new Mn(Hs,Gs,t,e);o.layers=this.layers,this.add(o);let l=new Mn(Hs,Gs,t,e);l.layers=this.layers,this.add(l);let c=new Mn(Hs,Gs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Uo=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ih="\\[\\]\\.:\\/",kp=new RegExp("["+ih+"]","g"),sh="[^"+ih+"]",Hp="[^"+ih.replace("\\.","")+"]",Gp=/((?:WC+[\/:])*)/.source.replace("WC",sh),Vp=/(WCOD+)?/.source.replace("WCOD",Hp),Wp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),Xp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),qp=new RegExp("^"+Gp+Vp+Wp+Xp+"$"),Yp=["material","materials","bones","map"],Ja=["__proto__","constructor","prototype"],Cc=class{constructor(t,e,n){let s=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(kp,"")}static parseTrackName(t){let e=qp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Yp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ja.includes(n)||Ja.includes(e.objectIndex)||Ja.includes(s)||Ja.includes(r)){ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=Cc;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var av=new Float32Array(1);var Pc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function rh(i,t,e,n){let s=Zp(n);switch(e){case Zc:return i*t;case Ss:return i*t/s.components*s.byteLength;case ko:return i*t/s.components*s.byteLength;case Qi:return i*t*2/s.components*s.byteLength;case Ho:return i*t*2/s.components*s.byteLength;case oa:return i*t*3/s.components*s.byteLength;case Rn:return i*t*4/s.components*s.byteLength;case Go:return i*t*4/s.components*s.byteLength;case bs:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wo:case qo:return Math.max(i,16)*Math.max(t,8)/4;case Vo:case Xo:return Math.max(i,8)*Math.max(t,8)/2;case Yo:case Zo:case Jo:case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $o:case ua:case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fl:case pl:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*16;case gl:case xl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case da:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zp(i){switch(i){case Sn:case Xc:return{byteLength:1,components:1};case ar:case qc:case gn:return{byteLength:2,components:1};case Bo:case zo:return{byteLength:2,components:4};case Gn:case Oo:case Vn:return{byteLength:4,components:1};case Yc:case aa:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Bd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Jp(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let _=d[f],x=d[m];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,d[f]=x)}d.length=f+1;for(let m=0,_=d.length;m<_;m++){let x=d[m];i.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jp=`#ifdef USE_ALPHAHASH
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
#endif`,Qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,im=`#ifdef USE_AOMAP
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
#endif`,sm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rm=`#ifdef USE_BATCHING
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
#endif`,am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hm=`#ifdef USE_IRIDESCENCE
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
#endif`,um=`#ifdef USE_BUMPMAP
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
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ym=`#define PI 3.141592653589793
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
} // validated`,Mm=`vec3 transformedNormal = objectNormal;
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
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Om=`#ifdef USE_GRADIENTMAP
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
}`,Bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gm=`#ifdef USE_ANISOTROPY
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
#endif`,Vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ym=`PhysicalMaterial material;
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
#endif`,Zm=`uniform sampler2D dfgLUT;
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
}`,$m=`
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
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Km=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a0=`#if defined( USE_POINTS_UV )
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
#endif`,o0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h0=`#if defined( USE_MORPHCOLORS )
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
#endif`,u0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`#ifdef USE_MORPHTARGETS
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
#endif`,f0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,v0=`#ifdef USE_NORMALMAP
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
#endif`,y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U0=`float getShadowMask() {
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
}`,F0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O0=`#ifdef USE_SKINNING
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
#endif`,B0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,k0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#ifdef USE_TRANSMISSION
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,J0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K0=`uniform sampler2D t2D;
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q0=`uniform float backgroundBlurriness;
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`#include <common>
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
}`,ig=`#if DEPTH_PACKING == 3200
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
}`,sg=`#define DISTANCE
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
}`,rg=`#define DISTANCE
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`uniform float scale;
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,ug=`uniform vec3 diffuse;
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
}`,dg=`#define LAMBERT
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
}`,fg=`#define LAMBERT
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
}`,pg=`#define MATCAP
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
}`,mg=`#define MATCAP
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
}`,gg=`#define NORMAL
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
}`,xg=`#define NORMAL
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
}`,_g=`#define PHONG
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
}`,vg=`#define PHONG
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
}`,yg=`#define STANDARD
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
}`,Mg=`#define STANDARD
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
}`,Sg=`#define TOON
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
}`,bg=`#define TOON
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
}`,Eg=`uniform float size;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Ag=`uniform vec3 color;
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
}`,Rg=`uniform float rotation;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:Kp,alphahash_pars_fragment:jp,alphamap_fragment:Qp,alphamap_pars_fragment:tm,alphatest_fragment:em,alphatest_pars_fragment:nm,aomap_fragment:im,aomap_pars_fragment:sm,batching_pars_vertex:rm,batching_vertex:am,begin_vertex:om,beginnormal_vertex:lm,bsdfs:cm,iridescence_fragment:hm,bumpmap_pars_fragment:um,clipping_planes_fragment:dm,clipping_planes_pars_fragment:fm,clipping_planes_pars_vertex:pm,clipping_planes_vertex:mm,color_fragment:gm,color_pars_fragment:xm,color_pars_vertex:_m,color_vertex:vm,common:ym,defaultnormal_vertex:Mm,displacementmap_pars_vertex:Sm,displacementmap_vertex:bm,emissivemap_fragment:Em,emissivemap_pars_fragment:Tm,colorspace_fragment:wm,colorspace_pars_fragment:Am,envmap_fragment:Rm,envmap_common_pars_fragment:Cm,envmap_pars_fragment:Pm,envmap_pars_vertex:Im,envmap_physical_pars_fragment:Gm,envmap_vertex:Lm,fog_vertex:Dm,fog_pars_vertex:Nm,fog_fragment:Um,fog_pars_fragment:Fm,gradientmap_pars_fragment:Om,lightmap_pars_fragment:Bm,lights_lambert_fragment:zm,lights_lambert_pars_fragment:km,lights_pars_begin:Hm,lights_toon_fragment:Vm,lights_toon_pars_fragment:Wm,lights_phong_fragment:Xm,lights_phong_pars_fragment:qm,lights_physical_fragment:Ym,lights_physical_pars_fragment:Zm,lights_fragment_begin:$m,lights_fragment_maps:Jm,lights_fragment_end:Km,lightprobes_pars_fragment:jm,logdepthbuf_fragment:Qm,logdepthbuf_pars_fragment:t0,logdepthbuf_pars_vertex:e0,logdepthbuf_vertex:n0,map_fragment:i0,map_pars_fragment:s0,map_particle_fragment:r0,map_particle_pars_fragment:a0,metalnessmap_fragment:o0,metalnessmap_pars_fragment:l0,morphinstance_vertex:c0,morphcolor_vertex:h0,morphnormal_vertex:u0,morphtarget_pars_vertex:d0,morphtarget_vertex:f0,normal_fragment_begin:p0,normal_fragment_maps:m0,normal_pars_fragment:g0,normal_pars_vertex:x0,normal_vertex:_0,normalmap_pars_fragment:v0,clearcoat_normal_fragment_begin:y0,clearcoat_normal_fragment_maps:M0,clearcoat_pars_fragment:S0,iridescence_pars_fragment:b0,opaque_fragment:E0,packing:T0,premultiplied_alpha_fragment:w0,project_vertex:A0,dithering_fragment:R0,dithering_pars_fragment:C0,roughnessmap_fragment:P0,roughnessmap_pars_fragment:I0,shadowmap_pars_fragment:L0,shadowmap_pars_vertex:D0,shadowmap_vertex:N0,shadowmask_pars_fragment:U0,skinbase_vertex:F0,skinning_pars_vertex:O0,skinning_vertex:B0,skinnormal_vertex:z0,specularmap_fragment:k0,specularmap_pars_fragment:H0,tonemapping_fragment:G0,tonemapping_pars_fragment:V0,transmission_fragment:W0,transmission_pars_fragment:X0,uv_pars_fragment:q0,uv_pars_vertex:Y0,uv_vertex:Z0,worldpos_vertex:$0,background_vert:J0,background_frag:K0,backgroundCube_vert:j0,backgroundCube_frag:Q0,cube_vert:tg,cube_frag:eg,depth_vert:ng,depth_frag:ig,distance_vert:sg,distance_frag:rg,equirect_vert:ag,equirect_frag:og,linedashed_vert:lg,linedashed_frag:cg,meshbasic_vert:hg,meshbasic_frag:ug,meshlambert_vert:dg,meshlambert_frag:fg,meshmatcap_vert:pg,meshmatcap_frag:mg,meshnormal_vert:gg,meshnormal_frag:xg,meshphong_vert:_g,meshphong_frag:vg,meshphysical_vert:yg,meshphysical_frag:Mg,meshtoon_vert:Sg,meshtoon_frag:bg,points_vert:Eg,points_frag:Tg,shadow_vert:wg,shadow_frag:Ag,sprite_vert:Rg,sprite_frag:Cg},ts=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Or(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nn(5,5,5),r=new ke({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:vs});r.uniforms.tEquirect.value=e;let a=new Ee(s,r),o=e.minFilter;return e.minFilter===Zn&&(e.minFilter=sn),new Ji(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},bl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ji(1,10,null),this._boxMesh=new Ee(new Nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Di||t.mapping===ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=_d(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_d(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function El(i,t,e){return new ts(i,{minFilter:Zn,generateMipmaps:t,type:gn,colorSpace:Cr,depthBuffer:e})}function cr(i,t,e){return new ke({name:i,uniforms:t,vertexShader:ge.cube_vert,fragmentShader:e,side:An,blending:vs,depthTest:!1,depthWrite:!1})}function xd(i){return cr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _d(i){return cr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Pg=256,vd=256,Ig=512,lh=class{constructor(t){this._cubeMapGenerator=new bl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(yl(6/r),16),Pg),o=Math.min(2*a,vd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=El(a,!1,!1),n.texture.minFilter=sn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Lg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Di||t.mapping===ji?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(yl(s),vd),Ig);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=El(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Lg(){return cr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ht={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},yi={basic:{uniforms:bn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:bn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new me(0)},envMapIntensity:{value:1}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:bn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:bn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:bn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new me(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:bn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:bn([Ht.points,Ht.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:bn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:bn([Ht.common,Ht.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:bn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:bn([Ht.sprite,Ht.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distance:{uniforms:bn([Ht.common,Ht.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distance_vert,fragmentShader:ge.distance_frag},shadow:{uniforms:bn([Ht.lights,Ht.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};yi.physical={uniforms:bn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var Ml={r:0,b:0,g:0},Dg=new be,zd=new re;zd.set(-1,0,0,0,1,0,0,0,1);function Ng(i,t,e,n,s,r){let a=new me(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,m=null;function _(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let p=S.mapping;(p===Di||p===ji||p===sa||p===ra)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=x(A):S=t.get(S)}return S}function x(A){let S=A.background,p=f.get(A);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(A,p));let E=A.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==E){let N=S.image;if(!(N&&(S.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;m===null&&(m=new lh(i)),p.renderTarget=m.fromTexture(S,E,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=E}return p.renderTarget.texture}function g(A){let S=!1,p=_(A);p===null?T(a,o):p&&p.isColor&&(T(p,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(A,S){let p=_(S);p&&p.isCubeTexture?(c===void 0&&(c=new Ee(new Nn(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:Es(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,N,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zd),c.material.toneMapped=Se.getTransfer(p.colorSpace)!==Ce,(h!==p||u!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Ee(new Un(2,2),new ke({name:"BackgroundMaterial",uniforms:Es(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Se.getTransfer(p.colorSpace)!==Ce,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function T(A,S){A.getRGB(Ml,nh(i)),e.buffers.color.setClear(Ml.r,Ml.g,Ml.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,T(a,o)},render:g,addToRenderList:y,dispose:M}}function Ug(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(I,H,D,G,k){let Z=!1,q=u(I,G,D,H);r!==q&&(r=q,c(r.object)),Z=f(I,G,D,k),Z&&m(I,G,D,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,M(I,H,D,G),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,H,D,G){let k=G.wireframe===!0,Z=n[H.id];Z===void 0&&(Z={},n[H.id]=Z);let q=I.isInstancedMesh===!0?I.id:0,tt=Z[q];tt===void 0&&(tt={},Z[q]=tt);let O=tt[D.id];O===void 0&&(O={},tt[D.id]=O);let K=O[k];return K===void 0&&(K=d(l()),O[k]=K),K}function d(I){let H=[],D=[],G=[];for(let k=0;k<e;k++)H[k]=0,D[k]=0,G[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:D,attributeDivisors:G,object:I,attributes:{},index:null}}function f(I,H,D,G){let k=r.attributes,Z=H.attributes,q=0,tt=D.getAttributes();for(let O in tt)if(tt[O].location>=0){let at=k[O],st=Z[O];if(st===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(st=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(st=I.instanceColor)),at===void 0||at.attribute!==st||st&&at.data!==st.data)return!0;q++}return r.attributesNum!==q||r.index!==G}function m(I,H,D,G){let k={},Z=H.attributes,q=0,tt=D.getAttributes();for(let O in tt)if(tt[O].location>=0){let at=Z[O];at===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(at=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(at=I.instanceColor));let st={};st.attribute=at,at&&at.data&&(st.data=at.data),k[O]=st,q++}r.attributes=k,r.attributesNum=q,r.index=G}function _(){let I=r.newAttributes;for(let H=0,D=I.length;H<D;H++)I[H]=0}function x(I){g(I,0)}function g(I,H){let D=r.newAttributes,G=r.enabledAttributes,k=r.attributeDivisors;D[I]=1,G[I]===0&&(i.enableVertexAttribArray(I),G[I]=1),k[I]!==H&&(i.vertexAttribDivisor(I,H),k[I]=H)}function y(){let I=r.newAttributes,H=r.enabledAttributes;for(let D=0,G=H.length;D<G;D++)H[D]!==I[D]&&(i.disableVertexAttribArray(D),H[D]=0)}function T(I,H,D,G,k,Z,q){q===!0?i.vertexAttribIPointer(I,H,D,k,Z):i.vertexAttribPointer(I,H,D,G,k,Z)}function M(I,H,D,G){_();let k=G.attributes,Z=D.getAttributes(),q=H.defaultAttributeValues;for(let tt in Z){let O=Z[tt];if(O.location>=0){let K=k[tt];if(K===void 0&&(tt==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),tt==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),K!==void 0){let at=K.normalized,st=K.itemSize,bt=t.get(K);if(bt===void 0)continue;let nt=bt.buffer,Mt=bt.type,yt=bt.bytesPerElement,Nt=Mt===i.INT||Mt===i.UNSIGNED_INT||K.gpuType===Oo;if(K.isInterleavedBufferAttribute){let mt=K.data,St=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,te=K.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Gt=0;Gt<O.locationSize;Gt++)g(O.location+Gt,mt.meshPerAttribute);I.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Gt=0;Gt<O.locationSize;Gt++)x(O.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let Gt=0;Gt<O.locationSize;Gt++)T(O.location+Gt,st/O.locationSize,Mt,at,St*yt,(te+st/O.locationSize*Gt)*yt,Nt)}else{if(K.isInstancedBufferAttribute){for(let mt=0;mt<O.locationSize;mt++)g(O.location+mt,K.meshPerAttribute);I.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let mt=0;mt<O.locationSize;mt++)x(O.location+mt);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let mt=0;mt<O.locationSize;mt++)T(O.location+mt,st/O.locationSize,Mt,at,st*yt,st/O.locationSize*mt*yt,Nt)}}else if(q!==void 0){let at=q[tt];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(O.location,at);break;case 3:i.vertexAttrib3fv(O.location,at);break;case 4:i.vertexAttrib4fv(O.location,at);break;default:i.vertexAttrib1fv(O.location,at)}}}}y()}function A(){N();for(let I in n){let H=n[I];for(let D in H){let G=H[D];for(let k in G){let Z=G[k];for(let q in Z)h(Z[q].object),delete Z[q];delete G[k]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let H=n[I.id];for(let D in H){let G=H[D];for(let k in G){let Z=G[k];for(let q in Z)h(Z[q].object),delete Z[q];delete G[k]}}delete n[I.id]}function p(I){for(let H in n){let D=n[H];for(let G in D){let k=D[G];if(k[I.id]===void 0)continue;let Z=k[I.id];for(let q in Z)h(Z[q].object),delete Z[q];delete k[I.id]}}}function E(I){for(let H in n){let D=n[H],G=I.isInstancedMesh===!0?I.id:0,k=D[G];if(k!==void 0){for(let Z in k){let q=k[Z];for(let tt in q)h(q[tt].object),delete q[tt];delete k[Z]}delete D[G],Object.keys(D).length===0&&delete n[H]}}}function N(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:p,initAttributes:_,enableAttribute:x,disableUnusedAttributes:y}}function Fg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Og(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Rn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let E=p===gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Sn&&p!==Vn&&!E&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(se("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:M,maxSamples:A,samples:S}}function Bg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ei,o=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,_=u.clipIntersection,x=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!x)r?h(null):c();else{let y=r?0:n,T=y*4,M=g.clippingState||null;l.value=M,M=h(m,d,T,f);for(let A=0;A!==T;++A)M[A]=e[A];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let _=u!==null?u.length:0,x=null;if(_!==0){if(x=l.value,m!==!0||x===null){let g=f+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(x===null||x.length<g)&&(x=new Float32Array(g));for(let T=0,M=f;T!==_;++T,M+=4)a.copy(u[T]).applyMatrix4(y,o),a.normal.toArray(x,M),x[M+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,x}}var yd=256,zg=3,kg=20,kd=256,Hd=16,Hg=3,Gg=new V,Vg=new me,Tl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Gg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Vg));let x=new Ji(n,s,h);return x.position.copy(o),x.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yd,yl(t))}_fromTexture(t,e){t.mapping===Di||t.mapping===ji?this._setSize(t.image.length===0?yd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=El(t,!1,!1),n=Math.log2(t)-zg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=El(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Wg(),this._integrationMaterial=Xg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Hd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Hg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(kd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=qg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Wg(){return cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kd}u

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
	`)}function Xg(){return cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hd}},`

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
	`)}function qg(){return cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kg}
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
	`)}function Yg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===sa||f===ra)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let _=new ts(m.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===sa||f===ra,_=f===Di||f===ji;if(m||_){let x=e.get(d),g=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Tl(i)),x=m?n.fromEquirectangular(d,x):n.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),x.texture;if(x!==void 0)return x.texture;{let y=d.image;return m&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Tl(i)),x=m?n.fromEquirectangular(d):n.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),d.addEventListener("dispose",h),x.texture):null}}}return d}function o(d,f){return f===sa?d.mapping=Di:f===ra&&(d.mapping=ji),d}function l(d){let f=0,m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Zg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ui("WebGLRenderer: "+n+" extension not supported."),s}}}function $g(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let x in _)t.update(_[x],i.ARRAY_BUFFER)}function u(m){let _=m.index,x=m.attributes.position,g=0;if(x===void 0)return;let y=_!==null?_.count:x.count-1,T=x.count>=65535?Nr:ps,M=new T(Math.ceil(y/3)*6,1),A=M.array;if(_!==null){let p=_.array;g=_.version;for(let E=0,N=0;E<y;E+=3){let C=p[E+0],I=p[E+1],H=p[E+2];A[N++]=C,A[N++]=I,A[N++]=I,A[N++]=H,A[N++]=H,A[N++]=C}}else{g=x.version;for(let p=0,E=0;p<y;p+=3){let N=p+0,C=p+1,I=p+2;A[E++]=N,A[E++]=C,A[E++]=C,A[E++]=I,A[E++]=I,A[E++]=N}}M.version=g;let S=r.get(m);S&&t.remove(S),r.set(m,M)}function d(m){let _=r.get(m);if(_){let x=m.index;x!==null&&_.version<x.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Jg(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let x=0;x<f;x++)_+=d[x];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Kg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ne("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function jg(i,t,e){let n=new WeakMap,s=new Ne;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let N=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],T=0;f===!0&&(T=1),m===!0&&(T=2),_===!0&&(T=3);let M=o.attributes.position.count*T,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*A*4*u),p=new Ir(S,M,A,u);p.type=Vn,p.needsUpdate=!0;let E=T*4;for(let C=0;C<u;C++){let I=x[C],H=g[C],D=y[C],G=M*A*4*C;for(let k=0;k<I.count;k++){let Z=k*E;f===!0&&(s.fromBufferAttribute(I,k),S[G+Z+0]=s.x,S[G+Z+1]=s.y,S[G+Z+2]=s.z,S[G+Z+3]=0),m===!0&&(s.fromBufferAttribute(H,k),S[G+Z+4]=s.x,S[G+Z+5]=s.y,S[G+Z+6]=s.z,S[G+Z+7]=0),_===!0&&(s.fromBufferAttribute(D,k),S[G+Z+8]=s.x,S[G+Z+9]=s.y,S[G+Z+10]=s.z,S[G+Z+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:p,size:new Rt(M,A)},n.set(o,d),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Qg(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var tx={[Oc]:"LINEAR_TONE_MAPPING",[Bc]:"REINHARD_TONE_MAPPING",[zc]:"CINEON_TONE_MAPPING",[ia]:"ACES_FILMIC_TONE_MAPPING",[Hc]:"AGX_TONE_MAPPING",[Gc]:"NEUTRAL_TONE_MAPPING",[kc]:"CUSTOM_TONE_MAPPING"};function ex(i,t,e,n,s,r){let a=new wn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ve;h.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ue([0,2,0,0,2,0],2));let u=new Mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ee(h,u),f=new xs(-1,1,1,-1,0,1),m=null,_=null,x=!1,g,y=null,T=[],M=!1,A=performance.now();this.setSize=function(S,p){a.setSize(S,p),o!==null&&o.setSize(S,p),l!==null&&l.setSize(S,p);for(let E=0;E<T.length;E++){let N=T[E];N.setSize&&N.setSize(S,p)}},this.setEffects=function(S){T=S,M=T.length>0&&T[0].isRenderPass===!0;let p=a.width,E=a.height;T.length>0&&o===null&&(o=new wn(p,E,{type:gn,depthBuffer:!1,stencilBuffer:!1}),l=new wn(p,E,{type:gn,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&T.some(C=>C.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new ii(p,E),r===!0&&(c.format=_i,c.type=Ms)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let C=0;C<T.length;C++){let I=T[C];I.setSize&&I.setSize(p,E),N&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(S,p){if(x||S.toneMapping===xi&&T.length===0)return!1;if(y=p,p!==null){let E=p.width,N=p.height;(a.width!==E||a.height!==N)&&this.setSize(E,N)}return M===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=xi,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=g,x=!0;let p=performance.now(),E=(p-A)/1e3;A=p;let N=a,C=o;for(let I=0;I<T.length;I++){let H=T[I];H.enabled!==!1&&(H.render(S,C,N,E),H.needsSwap!==!1&&(N=C,C=C===o?l:o))}if(m!==S.outputColorSpace||_!==S.toneMapping){m=S.outputColorSpace,_=S.toneMapping,u.defines={},Se.getTransfer(m)===Ce&&(u.defines.SRGB_TRANSFER="");let I=tx[_];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=N.texture,S.setRenderTarget(y),S.render(d,f),y=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Gd=new an,Vd=new ii(1,1),Wd=new Br(1),Xd=new Ir,qd=new $s,Yd=new Or,Md=[],Sd=[],bd=new Float32Array(16),Ed=new Float32Array(9),Td=new Float32Array(4);function hr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Md[s];if(r===void 0&&(r=new Float32Array(s),Md[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ln(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Al(i,t){let e=Sd[t];e===void 0&&(e=new Int32Array(t),Sd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function nx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2fv(this.addr,t),cn(e,t)}}function sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;i.uniform3fv(this.addr,t),cn(e,t)}}function rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4fv(this.addr,t),cn(e,t)}}function ax(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Td.set(n),i.uniformMatrix2fv(this.addr,!1,Td),cn(e,n)}}function ox(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Ed.set(n),i.uniformMatrix3fv(this.addr,!1,Ed),cn(e,n)}}function lx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;bd.set(n),i.uniformMatrix4fv(this.addr,!1,bd),cn(e,n)}}function cx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2iv(this.addr,t),cn(e,t)}}function ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3iv(this.addr,t),cn(e,t)}}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4iv(this.addr,t),cn(e,t)}}function fx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2uiv(this.addr,t),cn(e,t)}}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3uiv(this.addr,t),cn(e,t)}}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4uiv(this.addr,t),cn(e,t)}}function Rl(i){return i.version===0&&(i.compareFunction=Kc,i.needsUpdate=!0),i}function xx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Rl(Vd):r=Gd,e.setTexture2D(t||r,s)}function _x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||qd,s)}function vx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Rl(Wd):r=Yd,e.setTextureCube(t||r,s)}function yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Xd,s)}function Mx(i){switch(i){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ax;case 35675:return ox;case 35676:return lx;case 5124:case 35670:return cx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return dx;case 5125:return fx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return yx}}function Sx(i,t){i.uniform1fv(this.addr,t)}function bx(i,t){let e=hr(t,this.size,2);i.uniform2fv(this.addr,e)}function Ex(i,t){let e=hr(t,this.size,3);i.uniform3fv(this.addr,e)}function Tx(i,t){let e=hr(t,this.size,4);i.uniform4fv(this.addr,e)}function wx(i,t){let e=hr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ax(i,t){let e=hr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Rx(i,t){let e=hr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Cx(i,t){i.uniform1iv(this.addr,t)}function Px(i,t){i.uniform2iv(this.addr,t)}function Ix(i,t){i.uniform3iv(this.addr,t)}function Lx(i,t){i.uniform4iv(this.addr,t)}function Dx(i,t){i.uniform1uiv(this.addr,t)}function Nx(i,t){i.uniform2uiv(this.addr,t)}function Ux(i,t){i.uniform3uiv(this.addr,t)}function Fx(i,t){i.uniform4uiv(this.addr,t)}function Ox(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Rl(Vd):a=Gd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Bx(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||qd,r[a])}function zx(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Rl(Wd):a=Yd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function kx(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Xd,r[a])}function Hx(i){switch(i){case 5126:return Sx;case 35664:return bx;case 35665:return Ex;case 35666:return Tx;case 35674:return wx;case 35675:return Ax;case 35676:return Rx;case 5124:case 35670:return Cx;case 35667:case 35671:return Px;case 35668:case 35672:return Ix;case 35669:case 35673:return Lx;case 5125:return Dx;case 36294:return Nx;case 36295:return Ux;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ox;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return kx}}var ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Mx(e.type)}},hh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hx(e.type)}},uh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ah=/(\w+)(\])?(\[|\.)?/g;function wd(i,t){i.seq.push(t),i.map[t.id]=t}function Gx(i,t,e){let n=i.name,s=n.length;for(ah.lastIndex=0;;){let r=ah.exec(n),a=ah.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){wd(e,c===void 0?new ch(o,i,t):new hh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new uh(o),wd(e,u)),e=u}}}var lr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Gx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ad(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Vx=37297,Wx=0;function Xx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Rd=new re;function qx(i){Se._getMatrix(Rd,Se.workingColorSpace,i);let t=`mat3( ${Rd.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(i)){case Pr:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Cd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Xx(i.getShaderSource(t),o)}else return r}function Yx(i,t){let e=qx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Zx={[Oc]:"Linear",[Bc]:"Reinhard",[zc]:"Cineon",[ia]:"ACESFilmic",[Hc]:"AgX",[Gc]:"Neutral",[kc]:"Custom"};function $x(i,t){let e=Zx[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Sl=new V;function Jx(){Se.getLuminanceCoefficients(Sl);let i=Sl.x.toFixed(4),t=Sl.y.toFixed(4),e=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pa).join(`
`)}function jx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Qx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function pa(i){return i!==""}function Pd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Id(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var t_=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(i){return i.replace(t_,e_)}function e_(i,t){let e=ge[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return dh(e)}var n_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ld(i){return i.replace(n_,i_)}function i_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var s_={[na]:"SHADOWMAP_TYPE_PCF",[sr]:"SHADOWMAP_TYPE_VSM"};function r_(i){return s_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var a_={[ji]:"ENVMAP_MODE_REFRACTION"};function o_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":a_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var l_={[Fc]:"ENVMAP_BLENDING_MULTIPLY",[Yu]:"ENVMAP_BLENDING_MIX",[Zu]:"ENVMAP_BLENDING_ADD"};function c_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":l_[i.combine]||"ENVMAP_BLENDING_NONE"}function h_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=r_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=o_(e),u=c_(e),d=Kx(e),f=jx(r),m=s.createProgram(),_,x,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(pa).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(pa).join(`
`),x.length>0&&(x+=`
`)):(_=[Dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pa).join(`
`),x=[Dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?ge.tonemapping_pars_fragment:"",e.toneMapping!==xi?$x("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,Yx("linearToOutputTexel",e.outputColorSpace),Jx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pa).join(`
`)),a=dh(a),a=Pd(a,e),a=Id(a,e),o=dh(o),o=Pd(o,e),o=Id(o,e),a=Ld(a),o=Ld(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",e.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=g+_+a,T=g+x+o,M=Ad(s,s.VERTEX_SHADER,y),A=Ad(s,s.FRAGMENT_SHADER,T);s.attachShader(m,M),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(C){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",H=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(A)||"",G=I.trim(),k=H.trim(),Z=D.trim(),q=!0,tt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,A);else{let O=Cd(s,M,"vertex"),K=Cd(s,A,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+O+`
`+K)}else G!==""?se("WebGLProgram: Program Info Log:",G):(k===""||Z==="")&&(tt=!1);tt&&(C.diagnostics={runnable:q,programLog:G,vertexShader:{log:k,prefix:_},fragmentShader:{log:Z,prefix:x}})}s.deleteShader(M),s.deleteShader(A),p=new lr(s,m),E=Qx(s,m)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(m,Vx)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=A,this}var u_=0,fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ph(t),e.set(t,n)),n}},ph=class{constructor(t){this.id=u_++,this.code=t,this.usedTimes=0}};function d_(i){return i===Qi||i===ua||i===da}function f_(i,t,e,n,s,r){let a=new Lr,o=new fh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,E,N,C,I,H){let D=C.fog,G=I.geometry,k=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?C.environment:null,Z=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,q=t.get(p.envMap||k,Z),tt=d[p.type],O=n.precision;p.precision!==null&&(O=n.getMaxPrecision(p.precision),O!==p.precision&&se("WebGLProgram.getParameters:",p.precision,"not supported, using",O,"instead."));let K=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,at=K!==void 0?K.length:0,st=0;G.morphAttributes.position!==void 0&&(st=1),G.morphAttributes.normal!==void 0&&(st=2),G.morphAttributes.color!==void 0&&(st=3);let bt,nt,Mt,yt;if(tt){let Ut=yi[tt];bt=Ut.vertexShader,nt=Ut.fragmentShader}else{bt=p.vertexShader,nt=p.fragmentShader;let Ut=o.getVertexShaderStage(p),oe=o.getFragmentShaderStage(p);o.update(p,Ut,oe),Mt=Ut.id,yt=oe.id}let Nt=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),St=I.isInstancedMesh===!0,te=I.isBatchedMesh===!0,Gt=!!p.map,Yt=!!p.matcap,ie=!!q,R=ie&&q.isPMREMTexture===!0,Q=!!p.aoMap,j=!!p.lightMap,dt=!!p.bumpMap&&p.wireframe===!1,ft=!!p.normalMap,kt=!!p.displacementMap,Ct=!!p.emissiveMap,jt=!!p.metalnessMap,ae=!!p.roughnessMap,pe=p.anisotropy>0,z=p.clearcoat>0,Pe=p.diffuseRoughness>0,F=p.dispersion>0,W=p.retroreflectivity>0,P=p.iridescence>0,ht=p.sheen>0,it=p.transmission>0,ut=pe&&!!p.anisotropyMap,w=z&&!!p.clearcoatMap,v=z&&!!p.clearcoatNormalMap,U=z&&!!p.clearcoatRoughnessMap,ot=Pe&&!!p.diffuseRoughnessMap,Y=P&&!!p.iridescenceMap,pt=P&&!!p.iridescenceThicknessMap,_t=ht&&!!p.sheenColorMap,rt=ht&&!!p.sheenRoughnessMap,ct=!!p.specularMap,vt=!!p.specularColorMap,Ot=!!p.specularIntensityMap,L=it&&!!p.transmissionMap,lt=it&&!!p.thicknessMap,gt=!!p.gradientMap,Tt=!!p.alphaMap,wt=p.alphaTest>0,Dt=!!p.alphaHash,$t=!!p.extensions,xt=xi;p.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(xt=i.toneMapping);let Jt=R?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Xt={shaderID:tt,shaderType:p.type,shaderName:p.name,vertexShader:bt,fragmentShader:nt,defines:p.defines,customVertexShaderID:Mt,customFragmentShaderID:yt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:O,batching:te,batchingColor:te&&I._colorsTexture!==null,instancing:St,instancingColor:St&&I.instanceColor!==null,instancingMorph:St&&I.morphTexture!==null,outputColorSpace:Nt===null?i.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Gt,matcap:Yt,envMap:ie,envMapMode:ie&&q.mapping,envMapPMREM:R,envMapMaxLod:R?Jt.length-1:null,envMapSize:R?Jt[0].width:null,aoMap:Q,lightMap:j,bumpMap:dt,normalMap:ft,displacementMap:kt,emissiveMap:Ct,normalMapObjectSpace:ft&&p.normalMapType===Ku,normalMapTangentSpace:ft&&p.normalMapType===vl,packedNormalMap:ft&&p.normalMapType===vl&&d_(p.normalMap.format),metalnessMap:jt,roughnessMap:ae,anisotropy:pe,anisotropyMap:ut,clearcoat:z,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:U,diffuseRoughness:Pe,diffuseRoughnessMap:ot,dispersion:F,retroreflection:W,iridescence:P,iridescenceMap:Y,iridescenceThicknessMap:pt,sheen:ht,sheenColorMap:_t,sheenRoughnessMap:rt,specularMap:ct,specularColorMap:vt,specularIntensityMap:Ot,transmission:it,transmissionMap:L,thicknessMap:lt,gradientMap:gt,opaque:p.transparent===!1&&p.blending===rr&&p.alphaToCoverage===!1,alphaMap:Tt,alphaTest:wt,alphaHash:Dt,combine:p.combine,mapUv:Gt&&f(p.map.channel),aoMapUv:Q&&f(p.aoMap.channel),lightMapUv:j&&f(p.lightMap.channel),bumpMapUv:dt&&f(p.bumpMap.channel),normalMapUv:ft&&f(p.normalMap.channel),displacementMapUv:kt&&f(p.displacementMap.channel),emissiveMapUv:Ct&&f(p.emissiveMap.channel),metalnessMapUv:jt&&f(p.metalnessMap.channel),roughnessMapUv:ae&&f(p.roughnessMap.channel),anisotropyMapUv:ut&&f(p.anisotropyMap.channel),clearcoatMapUv:w&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:Y&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:rt&&f(p.sheenRoughnessMap.channel),specularMapUv:ct&&f(p.specularMap.channel),specularColorMapUv:vt&&f(p.specularColorMap.channel),specularIntensityMapUv:Ot&&f(p.specularIntensityMap.channel),transmissionMapUv:L&&f(p.transmissionMap.channel),thicknessMapUv:lt&&f(p.thicknessMap.channel),alphaMapUv:Tt&&f(p.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ft||pe),vertexNormals:!!G.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!G.attributes.uv&&(Gt||Tt),fog:!!D,useFog:p.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||G.attributes.normal===void 0&&ft===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:st,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(Ut=>Ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,decodeVideoTexture:Gt&&p.map.isVideoTexture===!0&&Se.getTransfer(p.map.colorSpace)===Ce,decodeVideoTextureEmissive:Ct&&p.emissiveMap.isVideoTexture===!0&&Se.getTransfer(p.emissiveMap.colorSpace)===Ce,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===mn,flipSided:p.side===An,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:$t&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&p.extensions.multiDraw===!0||te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function _(p){let E=[];if(p.shaderID?E.push(p.shaderID):(E.push(p.customVertexShaderID),E.push(p.customFragmentShaderID)),p.defines!==void 0)for(let N in p.defines)E.push(N),E.push(p.defines[N]);return p.isRawShaderMaterial===!1&&(x(E,p),g(E,p)),E.push(p.customProgramCacheKey),E.join()}function x(p,E){p.push(E.precision),p.push(E.outputColorSpace),p.push(E.envMapMode),p.push(E.envMapPMREM),p.push(E.envMapMaxLod),p.push(E.envMapSize),p.push(E.mapUv),p.push(E.alphaMapUv),p.push(E.lightMapUv),p.push(E.aoMapUv),p.push(E.bumpMapUv),p.push(E.normalMapUv),p.push(E.displacementMapUv),p.push(E.emissiveMapUv),p.push(E.metalnessMapUv),p.push(E.roughnessMapUv),p.push(E.anisotropyMapUv),p.push(E.clearcoatMapUv),p.push(E.clearcoatNormalMapUv),p.push(E.clearcoatRoughnessMapUv),p.push(E.diffuseRoughnessMapUv),p.push(E.iridescenceMapUv),p.push(E.iridescenceThicknessMapUv),p.push(E.sheenColorMapUv),p.push(E.sheenRoughnessMapUv),p.push(E.specularMapUv),p.push(E.specularColorMapUv),p.push(E.specularIntensityMapUv),p.push(E.transmissionMapUv),p.push(E.thicknessMapUv),p.push(E.combine),p.push(E.fogExp2),p.push(E.sizeAttenuation),p.push(E.morphTargetsCount),p.push(E.numSunLights),p.push(E.numDirLights),p.push(E.numPointLights),p.push(E.numSpotLights),p.push(E.numSpotLightMaps),p.push(E.numHemiLights),p.push(E.numRectAreaLights),p.push(E.numSunLightShadows),p.push(E.numDirLightShadows),p.push(E.numPointLightShadows),p.push(E.numSpotLightShadows),p.push(E.numSpotLightShadowsWithMaps),p.push(E.numLightProbeGrids),p.push(E.shadowMapType),p.push(E.toneMapping),p.push(E.numClippingPlanes),p.push(E.numClipIntersection),p.push(E.depthPacking)}function g(p,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function y(p){let E=d[p.type],N;if(E){let C=yi[E];N=pd.clone(C.uniforms)}else N=p.uniforms;return N}function T(p,E){let N=h.get(E);return N!==void 0?++N.usedTimes:(N=new h_(i,E,p,s),c.push(N),h.set(E,N)),N}function M(p){if(--p.usedTimes===0){let E=c.indexOf(p);c[E]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function A(p){o.remove(p)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:y,acquireProgram:T,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:S}}function p_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function m_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Nd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ud(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,_,x,g){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:x,group:g},i[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=m,y.materialVariant=a(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=x,y.group=g),t++,y}function l(d,f,m,_,x,g,y){y.reversedDepth===!0&&(x=-x);let T=o(d,f,m,_,x,g);m.transmission>0?n.push(T):m.transparent===!0?s.push(T):e.push(T)}function c(d,f,m,_,x,g){let y=o(d,f,m,_,x,g);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||m_),n.length>1&&n.sort(f||Nd),s.length>1&&s.sort(f||Nd)}function u(){for(let d=t,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function g_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ud,i.set(n,[a])):s>=r.length?(a=new Ud,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function x_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new me};break;case"SpotLight":e={position:new V,direction:new V,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new me,groundColor:new me};break;case"RectAreaLight":e={color:new me,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function __(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var v_=0;function y_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function M_(i){let t=new x_,e=__(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new be,a=new be;function o(c){let h=0,u=0,d=0,f=0,m=0,_=0,x=0,g=0,y=0,T=0,M=0,A=0,S=0,p=0,E=0,N=0;c.sort(y_);for(let I=0,H=c.length;I<H;I++){let D=c[I],G=D.color,k=D.intensity,Z=D.distance,q=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Qi?q=D.shadow.map.texture:q=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=G.r*k,u+=G.g*k,d+=G.b*k;else if(D.isSunLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let O=D.shadow,K=e.get(D);K.shadowIntensity=O.intensity,K.shadowBias=O.bias,K.shadowNormalBias=O.normalBias,K.shadowRadius=O.radius,K.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[m]=K,n.sunShadowMap[m]=q;let at=O.getViewportCount();for(let st=0;st<at;st++)n.sunShadowMatrix[_+st]=O.getMatrix(st),n.sunShadowCascade[_+st]=O._cascadeData[st];_+=at,m++}n.sun[f]=tt,f++}else if(D.isDirectionalLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let O=D.shadow,K=e.get(D);K.shadowIntensity=O.intensity,K.shadowBias=O.bias,K.shadowNormalBias=O.normalBias,K.shadowRadius=O.radius,K.shadowMapSize=O.mapSize,n.directionalShadow[x]=K,n.directionalShadowMap[x]=q,n.directionalShadowMatrix[x]=D.shadow.matrix,A++}n.directional[x]=tt,x++}else if(D.isSpotLight){let tt=t.get(D);tt.position.setFromMatrixPosition(D.matrixWorld),tt.color.copy(G).multiplyScalar(k),tt.distance=Z,tt.coneCos=Math.cos(D.angle),tt.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),tt.decay=D.decay,n.spot[y]=tt;let O=D.shadow;if(D.map&&(n.spotLightMap[E]=D.map,E++,O.updateMatrices(D),D.castShadow&&N++),n.spotLightMatrix[y]=O.matrix,D.castShadow){let K=e.get(D);K.shadowIntensity=O.intensity,K.shadowBias=O.bias,K.shadowNormalBias=O.normalBias,K.shadowRadius=O.radius,K.shadowMapSize=O.mapSize,n.spotShadow[y]=K,n.spotShadowMap[y]=q,p++}y++}else if(D.isRectAreaLight){let tt=t.get(D);tt.color.copy(G).multiplyScalar(k),tt.halfWidth.set(D.width*.5,0,0),tt.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=tt,T++}else if(D.isPointLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),tt.distance=D.distance,tt.decay=D.decay,D.castShadow){let O=D.shadow,K=e.get(D);K.shadowIntensity=O.intensity,K.shadowBias=O.bias,K.shadowNormalBias=O.normalBias,K.shadowRadius=O.radius,K.shadowMapSize=O.mapSize,K.shadowCameraNear=O.camera.near,K.shadowCameraFar=O.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=D.shadow.matrix,S++}n.point[g]=tt,g++}else if(D.isHemisphereLight){let tt=t.get(D);tt.skyColor.copy(D.color).multiplyScalar(k),tt.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[M]=tt,M++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ht.LTC_FLOAT_1,n.rectAreaLTC2=Ht.LTC_FLOAT_2):(n.rectAreaLTC1=Ht.LTC_HALF_1,n.rectAreaLTC2=Ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.sunLength!==f||C.directionalLength!==x||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==T||C.hemiLength!==M||C.numSunShadows!==m||C.numDirectionalShadows!==A||C.numPointShadows!==S||C.numSpotShadows!==p||C.numSpotMaps!==E)&&(n.sun.length=f,n.directional.length=x,n.spot.length=y,n.rectArea.length=T,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+E-N,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=N,C.sunLength=f,C.directionalLength=x,C.pointLength=g,C.spotLength=y,C.rectAreaLength=T,C.hemiLength=M,C.numSunShadows=m,C.numDirectionalShadows=A,C.numPointShadows=S,C.numSpotShadows=p,C.numSpotMaps=E,n.version=v_++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0,x=0,g=h.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let M=c[y];if(M.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(M.isSpotLight){let A=n.spot[m];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let A=n.hemi[x];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function Fd(i){let t=new M_(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function S_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Fd(i),t.set(s,[o])):r>=a.length?(o=new Fd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var b_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E_=`uniform sampler2D shadow_pass;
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
}`,T_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],w_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Od=new be,fa=new V,oh=new V;function A_(i,t,e){let n=new qi,s=new Rt,r=new Rt,a=new Ne,o=new So,l=new bo,c={},h=e.maxTextureSize,u={[gi]:An,[An]:gi,[mn]:mn},d=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:b_,fragmentShader:E_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ve;m.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ee(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=na;let g=this.type;this.render=function(S,p,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||S.length===0)return;this.type===Ru&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=na);let N=i.getRenderTarget(),C=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),H=i.state;H.setBlending(vs),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let D=g!==this.type;D&&p.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(k=>k.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,k=S.length;G<k;G++){let Z=S[G],q=Z.shadow;if(q===void 0){se("WebGLShadowMap:",Z,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let tt=q.getFrameExtents();s.multiply(tt),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,q.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=O,q.map===null||D===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===sr){if(Z.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new wn(s.x,s.y,{format:Qi,type:gn,minFilter:sn,magFilter:sn,generateMipmaps:!1}),q.map.texture.name=Z.name+".shadowMap",q.map.depthTexture=new ii(s.x,s.y,Vn),q.map.depthTexture.name=Z.name+".shadowMapDepth",q.map.depthTexture.format=di,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Oe,q.map.depthTexture.magFilter=Oe}else Z.isPointLight?(q.map=new ts(s.x),q.map.depthTexture=new Br(s.x,Gn)):(q.map=new wn(s.x,s.y),q.map.depthTexture=new ii(s.x,s.y,Gn)),q.map.depthTexture.name=Z.name+".shadowMap",q.map.depthTexture.format=di,this.type===na?(q.map.depthTexture.compareFunction=O?Jc:$c,q.map.depthTexture.minFilter=sn,q.map.depthTexture.magFilter=sn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Oe,q.map.depthTexture.magFilter=Oe);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let K=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();Z.isPointLight!==!0&&q.updateMatrices(Z,E);let at=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:E.layers;for(let st=0;st<K;st++){let bt=q.getCamera(st);if(Z.isPointLight){let nt=q.camera,Mt=q.matrix,yt=Z.distance||nt.far;yt!==nt.far&&(nt.far=yt,nt.updateProjectionMatrix()),fa.setFromMatrixPosition(Z.matrixWorld),nt.position.copy(fa),oh.copy(nt.position),oh.add(T_[st]),nt.up.copy(w_[st]),nt.lookAt(oh),nt.updateMatrixWorld(),Mt.makeTranslation(-fa.x,-fa.y,-fa.z),Od.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Od,nt.coordinateSystem,nt.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,st),i.clear();else{st===0&&(i.setRenderTarget(q.map),i.clear());let nt=q.getViewport(st);a.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),H.viewport(a)}n=q.getFrustum(st),M(p,E,bt,Z,at,this.type)}q.isPointLightShadow!==!0&&this.type===sr&&y(q,E),q.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(N,C,I)};function y(S,p){let E=t.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new wn(s.x,s.y,{format:Qi,type:gn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(p,null,E,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(p,null,E,f,_,null)}function T(S,p,E,N){let C=null,I=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)C=I;else if(C=E.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let H=C.uuid,D=p.uuid,G=c[H];G===void 0&&(G={},c[H]=G);let k=G[D];k===void 0&&(k=C.clone(),G[D]=k,p.addEventListener("dispose",A)),C=k}if(C.visible=p.visible,C.wireframe=p.wireframe,N===sr?C.side=p.shadowSide!==null?p.shadowSide:p.side:C.side=p.shadowSide!==null?p.shadowSide:u[p.side],C.alphaMap=p.alphaMap,C.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,C.map=p.map,C.clipShadows=p.clipShadows,C.clippingPlanes=p.clippingPlanes,C.clipIntersection=p.clipIntersection,C.displacementMap=p.displacementMap,C.displacementScale=p.displacementScale,C.displacementBias=p.displacementBias,C.wireframeLinewidth=p.wireframeLinewidth,C.linewidth=p.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let H=i.properties.get(C);H.light=E}return C}function M(S,p,E,N,C,I){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===sr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let G=t.update(S),k=S.material;if(Array.isArray(k)){let Z=G.groups;for(let q=0,tt=Z.length;q<tt;q++){let O=Z[q],K=k[O.materialIndex];if(K&&K.visible){let at=T(S,K,N,I);S.onBeforeShadow(i,S,p,E,G,at,O),i.renderBufferDirect(E,null,G,at,S,O),S.onAfterShadow(i,S,p,E,G,at,O)}}}else if(k.visible){let Z=T(S,k,N,I);S.onBeforeShadow(i,S,p,E,G,Z,null),i.renderBufferDirect(E,null,G,Z,S,null),S.onAfterShadow(i,S,p,E,G,Z,null)}}let D=S.children;for(let G=0,k=D.length;G<k;G++)M(D[G],p,E,N,C,I)}function A(S){S.target.removeEventListener("dispose",A);for(let E in c){let N=c[E],C=S.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}function R_(i,t){function e(){let L=!1,lt=new Ne,gt=null,Tt=new Ne(0,0,0,0);return{setMask:function(wt){gt!==wt&&!L&&(i.colorMask(wt,wt,wt,wt),gt=wt)},setLocked:function(wt){L=wt},setClear:function(wt,Dt,$t,xt,Jt){Jt===!0&&(wt*=xt,Dt*=xt,$t*=xt),lt.set(wt,Dt,$t,xt),Tt.equals(lt)===!1&&(i.clearColor(wt,Dt,$t,xt),Tt.copy(lt))},reset:function(){L=!1,gt=null,Tt.set(-1,0,0,0)}}}function n(){let L=!1,lt=!1,gt=null,Tt=null,wt=null;return{setReversed:function(Dt){if(lt!==Dt){let $t=t.get("EXT_clip_control");Dt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),lt=Dt;let xt=wt;wt=null,this.setClear(xt)}},getReversed:function(){return lt},setTest:function(Dt){Dt?mt(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(Dt){gt!==Dt&&!L&&(i.depthMask(Dt),gt=Dt)},setFunc:function(Dt){if(lt&&(Dt=ld[Dt]),Tt!==Dt){switch(Dt){case to:i.depthFunc(i.NEVER);break;case eo:i.depthFunc(i.ALWAYS);break;case no:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case io:i.depthFunc(i.EQUAL);break;case so:i.depthFunc(i.GEQUAL);break;case ro:i.depthFunc(i.GREATER);break;case ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Tt=Dt}},setLocked:function(Dt){L=Dt},setClear:function(Dt){wt!==Dt&&(wt=Dt,lt&&(Dt=1-Dt),i.clearDepth(Dt))},reset:function(){L=!1,gt=null,Tt=null,wt=null,lt=!1}}}function s(){let L=!1,lt=null,gt=null,Tt=null,wt=null,Dt=null,$t=null,xt=null,Jt=null;return{setTest:function(Xt){L||(Xt?mt(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(Xt){lt!==Xt&&!L&&(i.stencilMask(Xt),lt=Xt)},setFunc:function(Xt,Ut,oe){(gt!==Xt||Tt!==Ut||wt!==oe)&&(i.stencilFunc(Xt,Ut,oe),gt=Xt,Tt=Ut,wt=oe)},setOp:function(Xt,Ut,oe){(Dt!==Xt||$t!==Ut||xt!==oe)&&(i.stencilOp(Xt,Ut,oe),Dt=Xt,$t=Ut,xt=oe)},setLocked:function(Xt){L=Xt},setClear:function(Xt){Jt!==Xt&&(i.clearStencil(Xt),Jt=Xt)},reset:function(){L=!1,lt=null,gt=null,Tt=null,wt=null,Dt=null,$t=null,xt=null,Jt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],_=null,x=!1,g=null,y=null,T=null,M=null,A=null,S=null,p=null,E=new me(0,0,0),N=0,C=!1,I=null,H=null,D=null,G=null,k=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,tt=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(O)[1]),q=tt>=1):O.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),q=tt>=2);let K=null,at={},st=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),nt=new Ne().fromArray(st),Mt=new Ne().fromArray(bt);function yt(L,lt,gt,Tt){let wt=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(L,Dt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<gt;$t++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,Tt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(lt+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Dt}let Nt={};Nt[i.TEXTURE_2D]=yt(i.TEXTURE_2D,i.TEXTURE_2D,1),Nt[i.TEXTURE_CUBE_MAP]=yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[i.TEXTURE_2D_ARRAY]=yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Nt[i.TEXTURE_3D]=yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),a.setFunc(Ws),ft(!1),kt(Ic),mt(i.CULL_FACE),j(vs);function mt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function St(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function te(L,lt){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===lt&&d[i.READ_FRAMEBUFFER]===lt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,lt),d[i.DRAW_FRAMEBUFFER]=lt,d[i.READ_FRAMEBUFFER]=lt,!0):d[L]===lt?!1:(i.bindFramebuffer(L,lt),d[L]=lt,!0)}function Gt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function Yt(L,lt){let gt=m,Tt=!1;if(L){gt=f.get(lt),gt===void 0&&(gt=[],f.set(lt,gt));let wt=L.textures;if(gt.length!==wt.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,$t=wt.length;Dt<$t;Dt++)gt[Dt]=i.COLOR_ATTACHMENT0+Dt;gt.length=wt.length,Tt=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,Tt=!0);Tt&&i.drawBuffers(gt)}function ie(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let R={[ys]:i.FUNC_ADD,[Pu]:i.FUNC_SUBTRACT,[Iu]:i.FUNC_REVERSE_SUBTRACT};R[Lu]=i.MIN,R[Du]=i.MAX;let Q={[Nu]:i.ZERO,[Uu]:i.ONE,[Fu]:i.SRC_COLOR,[Nc]:i.SRC_ALPHA,[Gu]:i.SRC_ALPHA_SATURATE,[ku]:i.DST_COLOR,[Bu]:i.DST_ALPHA,[Ou]:i.ONE_MINUS_SRC_COLOR,[Uc]:i.ONE_MINUS_SRC_ALPHA,[Hu]:i.ONE_MINUS_DST_COLOR,[zu]:i.ONE_MINUS_DST_ALPHA,[Vu]:i.CONSTANT_COLOR,[Wu]:i.ONE_MINUS_CONSTANT_COLOR,[Xu]:i.CONSTANT_ALPHA,[qu]:i.ONE_MINUS_CONSTANT_ALPHA};function j(L,lt,gt,Tt,wt,Dt,$t,xt,Jt,Xt){if(L===vs){x===!0&&(St(i.BLEND),x=!1);return}if(x===!1&&(mt(i.BLEND),x=!0),L!==Cu){if(L!==g||Xt!==C){if((y!==ys||A!==ys)&&(i.blendEquation(i.FUNC_ADD),y=ys,A=ys),Xt)switch(L){case rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ki:i.blendFunc(i.ONE,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ne("WebGLState: Invalid blending: ",L);break}else switch(L){case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lc:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dc:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",L);break}T=null,M=null,S=null,p=null,E.set(0,0,0),N=0,g=L,C=Xt}return}wt=wt||lt,Dt=Dt||gt,$t=$t||Tt,(lt!==y||wt!==A)&&(i.blendEquationSeparate(R[lt],R[wt]),y=lt,A=wt),(gt!==T||Tt!==M||Dt!==S||$t!==p)&&(i.blendFuncSeparate(Q[gt],Q[Tt],Q[Dt],Q[$t]),T=gt,M=Tt,S=Dt,p=$t),(xt.equals(E)===!1||Jt!==N)&&(i.blendColor(xt.r,xt.g,xt.b,Jt),E.copy(xt),N=Jt),g=L,C=!1}function dt(L,lt){L.side===mn?St(i.CULL_FACE):mt(i.CULL_FACE);let gt=L.side===An;lt&&(gt=!gt),ft(gt),L.blending===rr&&L.transparent===!1?j(vs):j(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let Tt=L.stencilWrite;o.setTest(Tt),Tt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),jt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(L){I!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),I=L)}function kt(L){L!==wu?(mt(i.CULL_FACE),L!==H&&(L===Ic?i.cullFace(i.BACK):L===Au?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),H=L}function Ct(L){L!==D&&(q&&i.lineWidth(L),D=L)}function jt(L,lt,gt){L?(mt(i.POLYGON_OFFSET_FILL),(G!==lt||k!==gt)&&(G=lt,k=gt,a.getReversed()&&(lt=-lt,gt=-gt),i.polygonOffset(lt,gt))):St(i.POLYGON_OFFSET_FILL)}function ae(L){L?mt(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function pe(L){L===void 0&&(L=i.TEXTURE0+Z-1),K!==L&&(i.activeTexture(L),K=L)}function z(L,lt,gt){gt===void 0&&(K===null?gt=i.TEXTURE0+Z-1:gt=K);let Tt=at[gt];Tt===void 0&&(Tt={type:void 0,texture:void 0},at[gt]=Tt),(Tt.type!==L||Tt.texture!==lt)&&(K!==gt&&(i.activeTexture(gt),K=gt),i.bindTexture(L,lt||Nt[L]),Tt.type=L,Tt.texture=lt)}function Pe(){let L=at[K];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function F(){try{i.compressedTexImage2D(...arguments)}catch(L){ne("WebGLState:",L)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(L){ne("WebGLState:",L)}}function P(){try{i.texSubImage2D(...arguments)}catch(L){ne("WebGLState:",L)}}function ht(){try{i.texSubImage3D(...arguments)}catch(L){ne("WebGLState:",L)}}function it(){try{i.compressedTexSubImage2D(...arguments)}catch(L){ne("WebGLState:",L)}}function ut(){try{i.compressedTexSubImage3D(...arguments)}catch(L){ne("WebGLState:",L)}}function w(){try{i.texStorage2D(...arguments)}catch(L){ne("WebGLState:",L)}}function v(){try{i.texStorage3D(...arguments)}catch(L){ne("WebGLState:",L)}}function U(){try{i.texImage2D(...arguments)}catch(L){ne("WebGLState:",L)}}function ot(){try{i.texImage3D(...arguments)}catch(L){ne("WebGLState:",L)}}function Y(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function pt(L,lt){u[L]!==lt&&(i.pixelStorei(L,lt),u[L]=lt)}function _t(L){nt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),nt.copy(L))}function rt(L){Mt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Mt.copy(L))}function ct(L,lt){let gt=c.get(lt);gt===void 0&&(gt=new WeakMap,c.set(lt,gt));let Tt=gt.get(L);Tt===void 0&&(Tt=i.getUniformBlockIndex(lt,L.name),i.uniformBlockBinding(lt,Tt,Tt),gt.set(L,Tt))}function vt(L,lt,gt){let wt=c.get(lt).get(L);l[wt]!==gt&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,gt),l[wt]=gt)}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,at={},d={},l={},f=new WeakMap,m=[],_=null,x=!1,g=null,y=null,T=null,M=null,A=null,S=null,p=null,E=new me(0,0,0),N=0,C=!1,I=null,H=null,D=null,G=null,k=null,nt.set(0,0,i.canvas.width,i.canvas.height),Mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:St,bindFramebuffer:te,getBoundFramebuffer:Gt,drawBuffers:Yt,useProgram:ie,setBlending:j,setMaterial:dt,setFlipSided:ft,setCullFace:kt,setLineWidth:Ct,setPolygonOffset:jt,setScissorTest:ae,activeTexture:pe,bindTexture:z,unbindTexture:Pe,compressedTexImage2D:F,compressedTexImage3D:W,texImage2D:U,texImage3D:ot,pixelStorei:pt,getParameter:Y,updateUBOMapping:ct,uniformBlockBinding:vt,texStorage2D:w,texStorage3D:v,texSubImage2D:P,texSubImage3D:ht,compressedTexSubImage2D:it,compressedTexSubImage3D:ut,scissor:_t,viewport:rt,reset:Ot}}function C_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,_=new FinalizationRegistry(w=>m.delete(w)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,v){return x?new OffscreenCanvas(w,v):qs("canvas")}function y(w,v,U){let ot=1,Y=ut(w);if((Y.width>U||Y.height>U)&&(ot=U/Math.max(Y.width,Y.height)),ot<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let pt=Math.floor(ot*Y.width),_t=Math.floor(ot*Y.height);d===void 0&&(d=g(pt,_t));let rt=v?g(pt,_t):d;return rt.width=pt,rt.height=_t,rt.getContext("2d").drawImage(w,0,0,pt,_t),se("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+pt+"x"+_t+")."),rt}else return"data"in w&&se("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),w;return w}function T(w){return w.type===Vn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function M(w){i.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(w,v,U,ot,Y,pt=!1){if(w!==null){if(i[w]!==void 0)return i[w];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let _t;ot&&(_t=t.get("EXT_texture_norm16"),_t||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=v;if(v===i.RED&&(U===i.FLOAT&&(rt=i.R32F),U===i.HALF_FLOAT&&(rt=i.R16F),U===i.UNSIGNED_BYTE&&(rt=i.R8),U===i.UNSIGNED_SHORT&&_t&&(rt=_t.R16_EXT),U===i.SHORT&&_t&&(rt=_t.R16_SNORM_EXT)),v===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(rt=i.R8UI),U===i.UNSIGNED_SHORT&&(rt=i.R16UI),U===i.UNSIGNED_INT&&(rt=i.R32UI),U===i.BYTE&&(rt=i.R8I),U===i.SHORT&&(rt=i.R16I),U===i.INT&&(rt=i.R32I)),v===i.RG&&(U===i.FLOAT&&(rt=i.RG32F),U===i.HALF_FLOAT&&(rt=i.RG16F),U===i.UNSIGNED_BYTE&&(rt=i.RG8),U===i.UNSIGNED_SHORT&&_t&&(rt=_t.RG16_EXT),U===i.SHORT&&_t&&(rt=_t.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(rt=i.RG8UI),U===i.UNSIGNED_SHORT&&(rt=i.RG16UI),U===i.UNSIGNED_INT&&(rt=i.RG32UI),U===i.BYTE&&(rt=i.RG8I),U===i.SHORT&&(rt=i.RG16I),U===i.INT&&(rt=i.RG32I)),v===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),U===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),U===i.UNSIGNED_INT&&(rt=i.RGB32UI),U===i.BYTE&&(rt=i.RGB8I),U===i.SHORT&&(rt=i.RGB16I),U===i.INT&&(rt=i.RGB32I)),v===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),U===i.UNSIGNED_INT&&(rt=i.RGBA32UI),U===i.BYTE&&(rt=i.RGBA8I),U===i.SHORT&&(rt=i.RGBA16I),U===i.INT&&(rt=i.RGBA32I)),v===i.RGB&&(U===i.UNSIGNED_SHORT&&_t&&(rt=_t.RGB16_EXT),U===i.SHORT&&_t&&(rt=_t.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),v===i.RGBA){let ct=pt?Pr:Se.getTransfer(Y);U===i.FLOAT&&(rt=i.RGBA32F),U===i.HALF_FLOAT&&(rt=i.RGBA16F),U===i.UNSIGNED_BYTE&&(rt=ct===Ce?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&_t&&(rt=_t.RGBA16_EXT),U===i.SHORT&&_t&&(rt=_t.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function p(w,v){let U;return w?v===null||v===Gn||v===Ms?U=i.DEPTH24_STENCIL8:v===Vn?U=i.DEPTH32F_STENCIL8:v===ar&&(U=i.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Gn||v===Ms?U=i.DEPTH_COMPONENT24:v===Vn?U=i.DEPTH_COMPONENT32F:v===ar&&(U=i.DEPTH_COMPONENT16),U}function E(w,v){return T(w)===!0||w.isFramebufferTexture&&w.minFilter!==Oe&&w.minFilter!==sn?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function N(w){let v=new WeakRef(w);n.get(w).__ref=v,m.add(v),_.register(w,v,v)}function C(w){let v=n.get(w).__ref;v!==void 0&&(m.delete(v),_.unregister(v))}function I(w){D(w.target)}function H(w){G(w.target)}function D(w){w.removeEventListener("dispose",I),C(w),Z(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&u.delete(w)}function G(w){w.removeEventListener("dispose",H),C(w),tt(w)}function k(){for(let w of m){let v=w.deref();v!==void 0&&(v.isRenderTarget===!0?G(v):D(v))}m.clear(),u.clear()}function Z(w){let v=n.get(w);if(v.__webglInit===void 0)return;let U=w.source,ot=f.get(U);if(ot){let Y=ot[v.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&q(w),Object.keys(ot).length===0&&f.delete(U)}n.remove(w)}function q(w){let v=n.get(w);i.deleteTexture(v.__webglTexture);let U=w.source,ot=f.get(U);delete ot[v.__cacheKey],a.memory.textures--}function tt(w){let v=n.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();let U=w.depthTexture;if(U&&U.renderTarget===w&&D(U),w.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(v.__webglFramebuffer[Y]))for(let pt=0;pt<v.__webglFramebuffer[Y].length;pt++)i.deleteFramebuffer(v.__webglFramebuffer[Y][pt]);else i.deleteFramebuffer(v.__webglFramebuffer[Y]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Y])}else{if(Array.isArray(v.__webglFramebuffer))for(let Y=0;Y<v.__webglFramebuffer.length;Y++)i.deleteFramebuffer(v.__webglFramebuffer[Y]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Y=0;Y<v.__webglColorRenderbuffer.length;Y++)v.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Y]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ot=w.textures;for(let Y=0,pt=ot.length;Y<pt;Y++){let _t=n.get(ot[Y]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),a.memory.textures--),n.remove(ot[Y])}n.remove(w)}let O=0;function K(){O=0}function at(){return O}function st(w){O=w}function bt(){let w=O;return w>=s.maxTextures&&se("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,w}function nt(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function Mt(w,v){let U=n.get(w);if(w.isVideoTexture&&ht(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&U.__version!==w.version){let ot=w.image;if(ot===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{j(U,w,v);return}}else w.isExternalTexture&&(U.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+v)}function yt(w,v){let U=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){j(U,w,v);return}else w.isExternalTexture&&(U.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+v)}function Nt(w,v){let U=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){j(U,w,v);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+v)}function mt(w,v){let U=n.get(w);if(w.version>0&&U.__version!==w.version){dt(U,w,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+v)}let St={[Vi]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[oo]:i.MIRRORED_REPEAT},te={[Oe]:i.NEAREST,[Fo]:i.NEAREST_MIPMAP_NEAREST,[Wc]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[$u]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},Gt={[Qu]:i.NEVER,[Kc]:i.ALWAYS,[td]:i.LESS,[$c]:i.LEQUAL,[ed]:i.EQUAL,[Jc]:i.GEQUAL,[nd]:i.GREATER,[id]:i.NOTEQUAL};function Yt(w,v){let U=v.magFilter,ot=v.minFilter;if(v.type===Vn&&v.format!==di&&v.format!==_i&&t.has("OES_texture_float_linear")===!1&&((U!==Oe||ot!==Oe&&ot!==Fo)&&ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=Oe,ot=ot!==Oe&&ot!==sn&&v.mipmaps.length>0?Fo:Oe),i.texParameteri(w,i.TEXTURE_WRAP_S,St[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,St[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,St[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,te[U]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,te[ot]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Gt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Oe||v.minFilter!==Wc&&v.minFilter!==Zn||v.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ie(w,v){let U=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",I),N(v));let ot=v.source,Y=f.get(ot);Y===void 0&&(Y={},f.set(ot,Y));let pt=nt(v);if(pt!==w.__cacheKey){Y[pt]===void 0&&(Y[pt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),Y[pt].usedTimes++;let _t=Y[w.__cacheKey];_t!==void 0&&(Y[w.__cacheKey].usedTimes--,_t.usedTimes===0&&q(v)),w.__cacheKey=pt,w.__webglTexture=Y[pt].texture}return U}function R(w,v,U){return Math.floor(Math.floor(w/U)/v)}function Q(w,v,U,ot){let pt=w.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,U,ot,v.data);else{pt.sort((Ot,L)=>Ot.start-L.start);let _t=0;for(let Ot=1;Ot<pt.length;Ot++){let L=pt[_t],lt=pt[Ot],gt=L.start+L.count,Tt=R(lt.start,v.width,4),wt=R(L.start,v.width,4);lt.start<=gt+1&&Tt===wt&&R(lt.start+lt.count-1,v.width,4)===Tt?L.count=Math.max(L.count,lt.start+lt.count-L.start):(++_t,pt[_t]=lt)}pt.length=_t+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),ct=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Ot=0,L=pt.length;Ot<L;Ot++){let lt=pt[Ot],gt=Math.floor(lt.start/4),Tt=Math.ceil(lt.count/4),wt=gt%v.width,Dt=Math.floor(gt/v.width),$t=Tt,xt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(i.TEXTURE_2D,0,wt,Dt,$t,xt,U,ot,v.data)}w.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function j(w,v,U){let ot=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ot=i.TEXTURE_3D);let Y=ie(w,v),pt=v.source;e.bindTexture(ot,w.__webglTexture,i.TEXTURE0+U);let _t=n.get(pt);if(pt.version!==_t.__version||Y===!0){if(e.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let xt=Se.getPrimaries(Se.workingColorSpace),Jt=v.colorSpace===Ni?null:Se.getPrimaries(v.colorSpace),Xt=v.colorSpace===Ni||xt===Jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let ct=y(v.image,!1,s.maxTextureSize);ct=it(v,ct);let vt=r.convert(v.format,v.colorSpace),Ot=r.convert(v.type),L=S(v.internalFormat,vt,Ot,v.normalized,v.colorSpace,v.isVideoTexture);Yt(ot,v);let lt,gt=v.mipmaps,Tt=v.isVideoTexture!==!0,wt=_t.__version===void 0||Y===!0,Dt=pt.dataReady,$t=E(v,ct);if(v.isDepthTexture)L=p(v.format===_i,v.type),wt&&(Tt?e.texStorage2D(i.TEXTURE_2D,1,L,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,L,ct.width,ct.height,0,vt,Ot,null));else if(v.isDataTexture)if(gt.length>0){Tt&&wt&&e.texStorage2D(i.TEXTURE_2D,$t,L,gt[0].width,gt[0].height);for(let xt=0,Jt=gt.length;xt<Jt;xt++)lt=gt[xt],Tt?Dt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,lt.width,lt.height,vt,Ot,lt.data):e.texImage2D(i.TEXTURE_2D,xt,L,lt.width,lt.height,0,vt,Ot,lt.data);v.generateMipmaps=!1}else Tt?(wt&&e.texStorage2D(i.TEXTURE_2D,$t,L,ct.width,ct.height),Dt&&Q(v,ct,vt,Ot)):e.texImage2D(i.TEXTURE_2D,0,L,ct.width,ct.height,0,vt,Ot,ct.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Tt&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,L,gt[0].width,gt[0].height,ct.depth);for(let xt=0,Jt=gt.length;xt<Jt;xt++)if(lt=gt[xt],v.format!==Rn)if(vt!==null)if(Tt){if(Dt)if(v.layerUpdates.size>0){let Xt=rh(lt.width,lt.height,v.format,v.type);for(let Ut of v.layerUpdates){let oe=lt.data.subarray(Ut*Xt/lt.data.BYTES_PER_ELEMENT,(Ut+1)*Xt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,Ut,lt.width,lt.height,1,vt,oe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,lt.width,lt.height,ct.depth,vt,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,L,lt.width,lt.height,ct.depth,0,lt.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?Dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,lt.width,lt.height,ct.depth,vt,Ot,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,L,lt.width,lt.height,ct.depth,0,vt,Ot,lt.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Tt&&wt&&e.texStorage2D(i.TEXTURE_2D,$t,L,gt[0].width,gt[0].height);for(let xt=0,Jt=gt.length;xt<Jt;xt++)lt=gt[xt],v.format!==Rn?vt!==null?Tt?Dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,lt.width,lt.height,vt,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,L,lt.width,lt.height,0,lt.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?Dt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,lt.width,lt.height,vt,Ot,lt.data):e.texImage2D(i.TEXTURE_2D,xt,L,lt.width,lt.height,0,vt,Ot,lt.data)}else if(v.isDataArrayTexture)if(Tt){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,L,ct.width,ct.height,ct.depth),Dt)if(v.layerUpdates.size>0){let xt=rh(ct.width,ct.height,v.format,v.type);for(let Jt of v.layerUpdates){let Xt=ct.data.subarray(Jt*xt/ct.data.BYTES_PER_ELEMENT,(Jt+1)*xt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Jt,ct.width,ct.height,1,vt,Ot,Xt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,vt,Ot,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,ct.width,ct.height,ct.depth,0,vt,Ot,ct.data);else if(v.isData3DTexture)Tt?(wt&&e.texStorage3D(i.TEXTURE_3D,$t,L,ct.width,ct.height,ct.depth),Dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,vt,Ot,ct.data)):e.texImage3D(i.TEXTURE_3D,0,L,ct.width,ct.height,ct.depth,0,vt,Ot,ct.data);else if(v.isFramebufferTexture){if(wt)if(Tt)e.texStorage2D(i.TEXTURE_2D,$t,L,ct.width,ct.height);else{let xt=ct.width,Jt=ct.height;for(let Xt=0;Xt<$t;Xt++)e.texImage2D(i.TEXTURE_2D,Xt,L,xt,Jt,0,vt,Ot,null),xt>>=1,Jt>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let xt=i.canvas;if(xt.getAttribute("content")!=="drawable"&&xt.setAttribute("content","drawable"),ct.hasAttribute("drawable")||ct.setAttribute("drawable",""),ct.parentNode!==xt){xt.appendChild(ct),u.add(v),xt.onpaint=oe=>{let Xe=oe.changedElements;for(let dn of u)Xe.includes(dn.image)&&(dn.needsUpdate=!0)},xt.requestPaint();return}let Jt;try{Jt=xt.getElementImageDefaultSize(ct)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;xt.requestPaint();return}let Xt=Math.ceil(Jt.width),Ut=Math.ceil(Jt.height);if(Xt===0||Ut===0)return;(wt||w.__width!==Xt||w.__height!==Ut)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xt,Ut,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=Xt,w.__height=Ut),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ct,{width:Xt,height:Ut}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(gt.length>0){if(Tt&&wt){let xt=ut(gt[0]);e.texStorage2D(i.TEXTURE_2D,$t,L,xt.width,xt.height)}for(let xt=0,Jt=gt.length;xt<Jt;xt++)lt=gt[xt],Tt?Dt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,vt,Ot,lt):e.texImage2D(i.TEXTURE_2D,xt,L,vt,Ot,lt);v.generateMipmaps=!1}else if(Tt){if(wt){let xt=ut(ct);e.texStorage2D(i.TEXTURE_2D,$t,L,xt.width,xt.height)}Dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Ot,ct)}else e.texImage2D(i.TEXTURE_2D,0,L,vt,Ot,ct);T(v)&&v.mipmapsAutoUpdate===!0&&M(ot),_t.__version=pt.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function dt(w,v,U){if(v.image.length!==6)return;let ot=ie(w,v),Y=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+U);let pt=n.get(Y);if(Y.version!==pt.__version||ot===!0){e.activeTexture(i.TEXTURE0+U);let _t=Se.getPrimaries(Se.workingColorSpace),rt=v.colorSpace===Ni?null:Se.getPrimaries(v.colorSpace),ct=v.colorSpace===Ni||_t===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let vt=v.isCompressedTexture||v.image[0].isCompressedTexture,Ot=v.image[0]&&v.image[0].isDataTexture,L=[];for(let Ut=0;Ut<6;Ut++)!vt&&!Ot?L[Ut]=y(v.image[Ut],!0,s.maxCubemapSize):L[Ut]=Ot?v.image[Ut].image:v.image[Ut],L[Ut]=it(v,L[Ut]);let lt=L[0],gt=r.convert(v.format,v.colorSpace),Tt=r.convert(v.type),wt=S(v.internalFormat,gt,Tt,v.normalized,v.colorSpace),Dt=v.isVideoTexture!==!0,$t=pt.__version===void 0||ot===!0,xt=Y.dataReady,Jt=E(v,lt);Yt(i.TEXTURE_CUBE_MAP,v);let Xt;if(v.isDepthTexture){if(wt=p(v.format===_i,v.type),$t)if(Dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,lt.width,lt.height);else for(let Ut=0;Ut<6;Ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,wt,lt.width,lt.height,0,gt,Tt,null)}else if(vt){Dt&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,wt,lt.width,lt.height);for(let Ut=0;Ut<6;Ut++){Xt=L[Ut].mipmaps;for(let oe=0;oe<Xt.length;oe++){let Xe=Xt[oe];v.format!==Rn?gt!==null?Dt?xt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,oe,0,0,Xe.width,Xe.height,gt,Xe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,oe,wt,Xe.width,Xe.height,0,Xe.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,oe,0,0,Xe.width,Xe.height,gt,Tt,Xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,oe,wt,Xe.width,Xe.height,0,gt,Tt,Xe.data)}}}else{if(Xt=v.mipmaps,Dt&&$t){Xt.length>0&&Jt++;let Ut=ut(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,wt,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(Ot){Dt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,L[Ut].width,L[Ut].height,gt,Tt,L[Ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,wt,L[Ut].width,L[Ut].height,0,gt,Tt,L[Ut].data);for(let oe=0;oe<Xt.length;oe++){let dn=Xt[oe].image[Ut].image;Dt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,oe+1,0,0,dn.width,dn.height,gt,Tt,dn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,oe+1,wt,dn.width,dn.height,0,gt,Tt,dn.data)}}else{Dt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,gt,Tt,L[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,wt,gt,Tt,L[Ut]);for(let oe=0;oe<Xt.length;oe++){let Xe=Xt[oe];Dt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,oe+1,0,0,gt,Tt,Xe.image[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,oe+1,wt,gt,Tt,Xe.image[Ut])}}}T(v)&&v.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),pt.__version=Y.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function ft(w,v,U,ot,Y,pt){let _t=r.convert(U.format,U.colorSpace),rt=r.convert(U.type),ct=S(U.internalFormat,_t,rt,U.normalized,U.colorSpace),vt=n.get(v),Ot=n.get(U);if(Ot.__renderTarget=v,!vt.__hasExternalTextures){let L=Math.max(1,v.width>>pt),lt=Math.max(1,v.height>>pt);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?e.texImage3D(Y,pt,ct,L,lt,v.depth,0,_t,rt,null):e.texImage2D(Y,pt,ct,L,lt,0,_t,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),P(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,Y,Ot.__webglTexture,0,W(v)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,Y,Ot.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(w,v,U){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){let ot=v.depthTexture,Y=ot&&ot.isDepthTexture?ot.type:null,pt=p(v.stencilBuffer,Y),_t=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;P(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,W(v),pt,v.width,v.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,W(v),pt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,pt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,w)}else{let ot=v.textures;for(let Y=0;Y<ot.length;Y++){let pt=ot[Y],_t=r.convert(pt.format,pt.colorSpace),rt=r.convert(pt.type),ct=S(pt.internalFormat,_t,rt,pt.normalized,pt.colorSpace);P(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,W(v),ct,v.width,v.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,W(v),ct,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ct,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(w,v,U){let ot=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=n.get(v.depthTexture);Y.__renderTarget=v;let pt=ot?v.depthTexture.image[0]:v.depthTexture.image;(!Y.__webglTexture||pt.width!==v.width||pt.height!==v.height)&&(pt.width=v.width,pt.height=v.height,v.depthTexture.needsUpdate=!0),ot?mt(v.depthTexture,0):Mt(v.depthTexture,0);let _t=Y.__webglTexture,rt=W(v),ct=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,vt=v.depthTexture.format===_i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===di)P(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,ct,_t,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,vt,ct,_t,0);else if(v.depthTexture.format===_i)P(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,ct,_t,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,vt,ct,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(w){let v=n.get(w),U=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let ot=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ot){let Y=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ot.removeEventListener("dispose",Y)};ot.addEventListener("dispose",Y),v.__depthDisposeCallback=Y}v.__boundDepthTexture=ot}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(U)for(let ot=0;ot<6;ot++)Ct(v.__webglFramebuffer[ot],w,ot);else w.texture.mipmaps.length>0?Ct(v.__webglFramebuffer[0],w,0):Ct(v.__webglFramebuffer,w,0);else if(U){v.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ot]),v.__webglDepthbuffer[ot]===void 0)v.__webglDepthbuffer[ot]=i.createRenderbuffer(),kt(v.__webglDepthbuffer[ot],w,!1);else{let Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=v.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,pt)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),kt(v.__webglDepthbuffer,w,!1);else{let Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(w,v,U){let ot=n.get(w);v!==void 0&&ft(ot.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&jt(w)}function pe(w){let v=w.texture,U=n.get(w),ot=n.get(v);w.addEventListener("dispose",H),N(w);let Y=w.textures,pt=w.isWebGLCubeRenderTarget===!0,_t=Y.length>1;if(_t||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=v.version,a.memory.textures++),pt){U.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(v.mipmaps.length>0){U.__webglFramebuffer[rt]=[];for(let ct=0;ct<v.mipmaps.length;ct++)U.__webglFramebuffer[rt][ct]=i.createFramebuffer()}else U.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(v.mipmaps.length>0){U.__webglFramebuffer=[];for(let rt=0;rt<v.mipmaps.length;rt++)U.__webglFramebuffer[rt]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(_t)for(let rt=0,ct=Y.length;rt<ct;rt++){let vt=n.get(Y[rt]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&P(w)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let rt=0;rt<Y.length;rt++){let ct=Y[rt];U.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[rt]);let vt=r.convert(ct.format,ct.colorSpace),Ot=r.convert(ct.type),L=S(ct.internalFormat,vt,Ot,ct.normalized,ct.colorSpace,w.isXRRenderTarget===!0),lt=W(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,L,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,U.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),kt(U.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),Yt(i.TEXTURE_CUBE_MAP,v);for(let rt=0;rt<6;rt++)if(v.mipmaps.length>0)for(let ct=0;ct<v.mipmaps.length;ct++)ft(U.__webglFramebuffer[rt][ct],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ct);else ft(U.__webglFramebuffer[rt],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);T(v)?M(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let rt=0,ct=Y.length;rt<ct;rt++){let vt=Y[rt],Ot=n.get(vt),L=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(L=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,Ot.__webglTexture),Yt(L,vt),ft(U.__webglFramebuffer,w,vt,i.COLOR_ATTACHMENT0+rt,L,0),T(vt)&&M(L)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(rt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,ot.__webglTexture),Yt(rt,v),v.mipmaps.length>0)for(let ct=0;ct<v.mipmaps.length;ct++)ft(U.__webglFramebuffer[ct],w,v,i.COLOR_ATTACHMENT0,rt,ct);else ft(U.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,rt,0);T(v)?M(rt):v.mipmaps.length>0&&i.texParameteri(rt,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&jt(w)}function z(w){let v=w.textures;for(let U=0,ot=v.length;U<ot;U++){let Y=v[U];if(T(Y)&&Y.mipmapsAutoUpdate===!0){let pt=A(w),_t=n.get(Y).__webglTexture;e.bindTexture(pt,_t),M(pt),e.unbindTexture()}}}let Pe=[];function F(w){if(w.samples>0){if(P(w)===!1){let v=w.textures,U=w.width,ot=w.height,Y=i.COLOR_BUFFER_BIT,pt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(w),rt=v.length>1;if(rt)for(let vt=0;vt<v.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let vt=0;vt<v.length;vt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[vt]);let Ot=n.get(v[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ot,0)}i.blitFramebuffer(0,0,U,ot,0,0,U,ot,Y,i.NEAREST),l===!0&&(Pe.length=0,Pe.push(i.COLOR_ATTACHMENT0+vt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Pe.push(pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let vt=0;vt<v.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[vt]);let Ot=n.get(v[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function W(w){return Math.min(s.maxSamples,w.samples)}function P(w){let v=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ht(w){let v=a.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function it(w,v){let U=w.colorSpace,ot=w.format,Y=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||U!==Cr&&U!==Ni&&(Se.getTransfer(U)===Ce?(ot!==Rn||Y!==Sn)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",U)),v}function ut(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=bt,this.resetTextureUnits=K,this.getTextureUnits=at,this.setTextureUnits=st,this.setTexture2D=Mt,this.setTexture2DArray=yt,this.setTexture3D=Nt,this.setTextureCube=mt,this.rebindTextures=ae,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=F,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=P,this.dispose=k}function P_(i,t){function e(n,s=Ni){let r,a=Se.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===Bo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===aa)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xc)return i.BYTE;if(n===qc)return i.SHORT;if(n===ar)return i.UNSIGNED_SHORT;if(n===Oo)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===gn)return i.HALF_FLOAT;if(n===Zc)return i.ALPHA;if(n===oa)return i.RGB;if(n===Rn)return i.RGBA;if(n===di)return i.DEPTH_COMPONENT;if(n===_i)return i.DEPTH_STENCIL;if(n===Ss)return i.RED;if(n===ko)return i.RED_INTEGER;if(n===Qi)return i.RG;if(n===Ho)return i.RG_INTEGER;if(n===Go)return i.RGBA_INTEGER;if(n===bs||n===la||n===ca||n===ha)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vo||n===Wo||n===Xo||n===qo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yo||n===Zo||n===$o||n===Jo||n===Ko||n===ua||n===jo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yo||n===Zo)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$o)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jo)return r.COMPRESSED_R11_EAC;if(n===Ko)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ua)return r.COMPRESSED_RG11_EAC;if(n===jo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===el)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===il)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===al)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ol)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ll)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ul)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fl||n===pl||n===ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fl)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gl||n===xl||n===da||n===_l)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===gl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var I_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L_=`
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

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new zr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ke({vertexShader:I_,fragmentShader:L_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new Un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends fi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,_=typeof XRWebGLBinding<"u",x=new mh,g={},y=e.getContextAttributes(),T=null,M=null,A=[],S=[],p=new Rt,E=null,N=null,C=new Mn;C.viewport=new Ne;let I=new Mn;I.viewport=new Ne;let H=[C,I],D=new Uo,G=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let Mt=A[nt];return Mt===void 0&&(Mt=new Js,A[nt]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(nt){let Mt=A[nt];return Mt===void 0&&(Mt=new Js,A[nt]=Mt),Mt.getGripSpace()},this.getHand=function(nt){let Mt=A[nt];return Mt===void 0&&(Mt=new Js,A[nt]=Mt),Mt.getHandSpace()};function Z(nt){let Mt=S.indexOf(nt.inputSource);if(Mt===-1)return;let yt=A[Mt];yt!==void 0&&(yt.update(nt.inputSource,nt.frame,c||a),yt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function q(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",tt);for(let nt=0;nt<A.length;nt++){let Mt=S[nt];Mt!==null&&(S[nt]=null,A[nt].disconnect(Mt))}G=null,k=null,x.reset();for(let nt in g)delete g[nt];if(t.setRenderTarget(T),f=null,d=null,u=null,s=null,M=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(p.width,p.height,!1),N!==null){let nt=N.camera;nt.fov=N.fov,nt.zoom=N.zoom,nt.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",q),s.addEventListener("inputsourceschange",tt),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(p),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Nt=null,mt=null;y.depth&&(mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=y.stencil?_i:di,Nt=y.stencil?Ms:Gn);let St={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(St),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new wn(d.textureWidth,d.textureHeight,{format:Rn,type:Sn,depthTexture:new ii(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let yt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new wn(f.framebufferWidth,f.framebufferHeight,{format:Rn,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function tt(nt){for(let Mt=0;Mt<nt.removed.length;Mt++){let yt=nt.removed[Mt],Nt=S.indexOf(yt);Nt>=0&&(S[Nt]=null,A[Nt].disconnect(yt))}for(let Mt=0;Mt<nt.added.length;Mt++){let yt=nt.added[Mt],Nt=S.indexOf(yt);if(Nt===-1){for(let St=0;St<A.length;St++)if(St>=S.length){S.push(yt),Nt=St;break}else if(S[St]===null){S[St]=yt,Nt=St;break}if(Nt===-1)break}let mt=A[Nt];mt&&mt.connect(yt)}}function O(nt,Mt){Mt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(Mt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let Mt=nt.near,yt=nt.far;x.texture!==null&&(x.depthNear>0&&(Mt=x.depthNear),x.depthFar>0&&(yt=x.depthFar)),D.near=I.near=C.near=Mt,D.far=I.far=C.far=yt,(G!==D.near||k!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),G=D.near,k=D.far),D.layers.mask=nt.layers.mask|6,C.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let Nt=nt.parent,mt=D.cameras;O(D,Nt);for(let St=0;St<mt.length;St++)O(mt[St],Nt);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),N===null&&nt.isPerspectiveCamera&&(N={camera:nt,fov:nt.fov,zoom:nt.zoom}),K(nt,D,Nt)};function K(nt,Mt,yt){yt===null?nt.matrix.copy(Mt.matrixWorld):(nt.matrix.copy(yt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(Mt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(Mt.projectionMatrix),nt.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=co*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(nt){l=nt,d!==null&&(d.fixedFoveation=nt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=nt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(D)},this.getCameraTexture=function(nt){return g[nt]};let at=null;function st(nt,Mt){if(h=Mt.getViewerPose(c||a),m=Mt,h!==null){let yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Nt=!1;yt.length!==D.cameras.length&&(D.cameras.length=0,Nt=!0);for(let Gt=0;Gt<yt.length;Gt++){let Yt=yt[Gt],ie=null;if(f!==null)ie=f.getViewport(Yt);else{let Q=u.getViewSubImage(d,Yt);ie=Q.viewport,Gt===0&&(t.setRenderTargetTextures(M,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(M))}let R=H[Gt];R===void 0&&(R=new Mn,R.layers.enable(Gt),R.viewport=new Ne,H[Gt]=R),R.matrix.fromArray(Yt.transform.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale),R.projectionMatrix.fromArray(Yt.projectionMatrix),R.projectionMatrixInverse.copy(R.projectionMatrix).invert(),R.viewport.set(ie.x,ie.y,ie.width,ie.height),Gt===0&&(D.matrix.copy(R.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Nt===!0&&D.cameras.push(R)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Gt=u.getDepthInformation(yt[0]);Gt&&Gt.isValid&&Gt.texture&&x.init(Gt,s.renderState)}if(mt&&mt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let Gt=0;Gt<yt.length;Gt++){let Yt=yt[Gt].camera;if(Yt){let ie=g[Yt];ie||(ie=new zr,g[Yt]=ie);let R=u.getCameraImage(Yt);ie.sourceTexture=R}}}}for(let yt=0;yt<A.length;yt++){let Nt=S[yt],mt=A[yt];Nt!==null&&mt!==void 0&&mt.update(Nt,Mt,c||a)}at&&at(nt,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),m=null}let bt=new Bd;bt.setAnimationLoop(st),this.setAnimationLoop=function(nt){at=nt},this.dispose=function(){}}},D_=new be,Zd=new re;Zd.set(-1,0,0,0,1,0,0,0,1);function N_(i,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,nh(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,y,T,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(x,g):g.isMeshLambertMaterial?(r(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(x,g),u(x,g)):g.isMeshPhongMaterial?(r(x,g),h(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(x,g),d(x,g),g.isMeshPhysicalMaterial&&f(x,g,M)):g.isMeshMatcapMaterial?(r(x,g),m(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),_(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?l(x,g,y,T):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===An&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===An&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let y=t.get(g),T=y.envMap,M=y.envMapRotation;T&&(x.envMap.value=T,x.envMapRotation.value.setFromMatrix4(D_.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Zd),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,y,T){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*y,x.scale.value=T*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function u(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function d(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function f(x,g,y){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===An&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,g){g.matcap&&(x.matcap.value=g.matcap)}function _(x,g){let y=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U_(i,t,e,n){let s={},r={};function a(y,T){let M=T.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,T){let M=s[y.id];M===void 0&&(m(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",x));let A=T.program;n.updateUBOMapping(y,A);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let T=i.createBuffer(),M=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(y){let T=s[y.id],M=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let S=0,p=M.length;S<p;S++){let E=M[S];if(Array.isArray(E))for(let N=0,C=E.length;N<C;N++)h(E[N],S,N,A);else h(E,S,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,T,M,A){if(d(y,T,M,A)===!0){let S=y.__offset,p=y.value;if(Array.isArray(p)){let E=0;for(let N=0;N<p.length;N++){let C=p[N],I=_(C,!0);u(C,y.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function u(y,T,M){typeof y=="number"||typeof y=="boolean"?T[M]=y:y.isMatrix3?(T[M]=y.elements[0],T[M+1]=y.elements[1],T[M+2]=y.elements[2],T[M+3]=0,T[M+4]=y.elements[3],T[M+5]=y.elements[4],T[M+6]=y.elements[5],T[M+7]=0,T[M+8]=y.elements[6],T[M+9]=y.elements[7],T[M+10]=y.elements[8],T[M+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-M),M):y.toArray(T,M)}function d(y,T,M,A){let S=y.value,p=T+"_"+M;if(Array.isArray(S)){A[p]===void 0&&(A[p]=[]);let E=A[p],N=!1;for(let C=0;C<S.length;C++)f(S[C],E,C)===!0&&(N=!0);return N}return f(S,A,p)}function f(y,T,M){if(T[M]===void 0)return typeof y=="number"||typeof y=="boolean"?T[M]=y:ArrayBuffer.isView(y)?T[M]=y.slice():T[M]=y.clone(),!0;{let A=T[M];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return T[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function m(y){let T=y.uniforms,M=0,A=16;for(let p=0,E=T.length;p<E;p++){let N=Array.isArray(T[p])?T[p]:[T[p]];for(let C=0,I=N.length;C<I;C++){let H=N[C],D=Array.isArray(H.value)?H.value:[H.value],G=Array.isArray(T[p])||Array.isArray(H.value),k=M;for(let q=0,tt=D.length;q<tt;q++){let O=D[q],K=_(O,G),at=M%A,st=at%K.boundary,bt=at+st;M+=st,bt!==0&&A-bt<K.storage&&(M+=A-bt),q===0&&(k=M),M+=K.storage}let Z=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new Z((M-k)/Float32Array.BYTES_PER_ELEMENT),H.__offset=k}}let S=M%A;return S>0&&(M+=A-S),y.__size=M,y.__cache={},this}function _(y,T){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):se("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function x(y){let T=y.target;T.removeEventListener("dispose",x),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var F_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function O_(){return vi===null&&(vi=new Li(F_,16,16,Qi,gn),vi.name="DFG_LUT",vi.minFilter=sn,vi.magFilter=sn,vi.wrapS=hi,vi.wrapT=hi,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var wl=class{constructor(t={}){let{canvas:e=rd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Sn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=f,x=new Set([Go,Ho,ko]),g=new Set([Sn,Gn,ar,Ms,Bo,zo]),y=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,p=[],E=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,H=null,D=null,G=null,k=null;this._outputColorSpace=Je;let Z=0,q=0,tt=null,O=-1,K=null,at=new Ne,st=new Ne,bt=null,nt=new me(0),Mt=0,yt=e.width,Nt=e.height,mt=1,St=null,te=null,Gt=new Ne(0,0,yt,Nt),Yt=new Ne(0,0,yt,Nt),ie=!1,R=new qi,Q=new fo,j=!1,dt=!1,ft=new be,kt=new V,Ct=new Ne,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function pe(){return tt===null?mt:1}let z=n;function Pe(b,B){return e.getContext(b,B)}let F,W,P,ht,it,ut,w,v,U,ot,Y,pt,_t,rt,ct,vt,Ot,L,lt,gt,Tt,wt,Dt;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),z===null){let B="webgl2";if(z=Pe(B,b),z===null)throw Pe(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(b){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),ne("WebGLRenderer: "+b.message),b}function $t(){F=new Zg(z),F.init(),Tt=new P_(z,F),W=new Og(z,F,t,Tt),P=new R_(z,F),W.reversedDepthBuffer&&d&&P.buffers.depth.setReversed(!0),D=z.createFramebuffer(),G=z.createFramebuffer(),k=z.createFramebuffer(),ht=new Kg(z),it=new p_,ut=new C_(z,F,P,it,W,Tt,ht),w=new Yg(C),v=new Jp(z),wt=new Ug(z,v),U=new $g(z,v,ht,wt),ot=new Qg(z,U,v,wt,ht),L=new jg(z,W,ut),ct=new Bg(it),Y=new f_(C,w,F,W,wt,ct),pt=new N_(C,it),_t=new g_,rt=new S_(F),Ot=new Ng(C,w,P,ot,m,l),vt=new A_(C,ot,W),Dt=new U_(z,ht,W,P),lt=new Fg(z,F,ht),gt=new Jg(z,F,ht),ht.programs=Y.programs,C.capabilities=W,C.extensions=F,C.properties=it,C.renderLists=_t,C.shadowMap=vt,C.state=P,C.info=ht}_!==Sn&&(N=new ex(_,e.width,e.height,o,s,r));let xt=new gh(C,z);this.xr=xt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let b=F.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=F.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(b){b===void 0||b===mt||(mt=b,this.setSize(yt,Nt,!1))},this.getSize=function(b){return b.set(yt,Nt)},this.setSize=function(b,B,et=!0){if(xt.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=b,Nt=B,e.width=Math.floor(b*mt),e.height=Math.floor(B*mt),et===!0&&(e.style.width=b+"px",e.style.height=B+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set(yt*mt,Nt*mt).floor()},this.setDrawingBufferSize=function(b,B,et){yt=b,Nt=B,mt=et,e.width=Math.floor(b*et),e.height=Math.floor(B*et),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,b,B)},this.setEffects=function(b){if(_===Sn){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let B=0;B<b.length;B++)if(b[B].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(at)},this.getViewport=function(b){return b.copy(Gt)},this.setViewport=function(b,B,et,J){b.isVector4?Gt.set(b.x,b.y,b.z,b.w):Gt.set(b,B,et,J),P.viewport(at.copy(Gt).multiplyScalar(pe()).round())},this.getScissor=function(b){return b.copy(Yt)},this.setScissor=function(b,B,et,J){b.isVector4?Yt.set(b.x,b.y,b.z,b.w):Yt.set(b,B,et,J),P.scissor(st.copy(Yt).multiplyScalar(pe()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(b){P.setScissorTest(ie=b)},this.setOpaqueSort=function(b){St=b},this.setTransparentSort=function(b){te=b},this.getClearColor=function(b){return b.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(b=!0,B=!0,et=!0){let J=0;if(b){let X=!1;if(tt!==null){let Et=tt.texture.format;X=x.has(Et)}if(X){let Et=tt.texture.type,Bt=g.has(Et),Pt=Ot.getClearColor(),Lt=Ot.getClearAlpha(),Zt=Pt.r,ee=Pt.g,Me=Pt.b;Bt?(y[0]=Zt,y[1]=ee,y[2]=Me,y[3]=Lt,z.clearBufferuiv(z.COLOR,0,y)):(T[0]=Zt,T[1]=ee,T[2]=Me,T[3]=Lt,z.clearBufferiv(z.COLOR,0,T))}else J|=z.COLOR_BUFFER_BIT}B&&(J|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(J|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&z.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),H=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),N!==null&&N.dispose(),Ot.dispose(),_t.dispose(),rt.dispose(),ut.dispose(),it.dispose(),w.dispose(),ot.dispose(),U.dispose(),wt.dispose(),Dt.dispose(),Y.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",zt),xt.removeEventListener("sessionend",Vt),It.stop()};function Jt(b){b.preventDefault(),Qc("WebGLRenderer: Context Lost."),I=!0}function Xt(){Qc("WebGLRenderer: Context Restored."),I=!1;let b=ht.autoReset,B=vt.enabled,et=vt.autoUpdate,J=vt.needsUpdate,X=vt.type;$t(),ht.autoReset=b,vt.enabled=B,vt.autoUpdate=et,vt.needsUpdate=J,vt.type=X}function Ut(b){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function oe(b){let B=b.target;B.removeEventListener("dispose",oe),Xe(B)}function Xe(b){dn(b),it.remove(b)}function dn(b){let B=it.get(b).programs;B!==void 0&&(B.forEach(function(et){Y.releaseProgram(et)}),(b.isShaderMaterial||b.isNodeMaterial)&&Y.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,et,J,X,Et){B===null&&(B=jt);let Bt=X.isMesh&&X.matrixWorld.determinantAffine()<0,Pt=Ln(b,B,et,J,X);P.setMaterial(J,Bt);let Lt=et.index,Zt=1;if(J.wireframe===!0){if(Lt=U.getWireframeAttribute(et),Lt===void 0)return;Zt=2}let ee=et.drawRange,Me=et.attributes.position,qt=ee.start*Zt,_e=(ee.start+ee.count)*Zt;Et!==null&&(qt=Math.max(qt,Et.start*Zt),_e=Math.min(_e,(Et.start+Et.count)*Zt)),Lt!==null?(qt=Math.max(qt,0),_e=Math.min(_e,Lt.count)):Me!=null&&(qt=Math.max(qt,0),_e=Math.min(_e,Me.count));let Ze=_e-qt;if(Ze<0||Ze===1/0)return;wt.setup(X,J,Pt,et,Lt);let De,Le=lt;if(Lt!==null&&(De=v.get(Lt),Le=gt,Le.setIndex(De)),X.isMesh)J.wireframe===!0?(P.setLineWidth(J.wireframeLinewidth*pe()),Le.setMode(z.LINES)):Le.setMode(z.TRIANGLES);else if(X.isLine){let xn=J.linewidth;xn===void 0&&(xn=1),P.setLineWidth(xn*pe()),X.isLineSegments?Le.setMode(z.LINES):X.isLineLoop?Le.setMode(z.LINE_LOOP):Le.setMode(z.LINE_STRIP)}else X.isPoints?Le.setMode(z.POINTS):X.isSprite&&Le.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(F.get("WEBGL_multi_draw"))Le.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let xn=X._multiDrawStarts,Wt=X._multiDrawCounts,Tn=X._multiDrawCount,Re=Lt?v.get(Lt).bytesPerElement:1,as=it.get(J).currentProgram.getUniforms();for(let _n=0;_n<Tn;_n++)as.setValue(z,"_gl_DrawID",_n),Le.render(xn[_n]/Re,Wt[_n])}else if(X.isInstancedMesh)Le.renderInstances(qt,Ze,X.count);else if(et.isInstancedBufferGeometry){let xn=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Wt=Math.min(et.instanceCount,xn);Le.renderInstances(qt,Ze,Wt)}else Le.render(qt,Ze)};function _r(b,B,et,J){H!==null&&b.isNodeMaterial&&H.setObject(J,b),j===!0&&ct.setState(b,et,!1),b.transparent===!0&&b.side===mn&&b.forceSinglePass===!1?(b.side=An,b.needsUpdate=!0,ze(b,B,J),b.side=gi,b.needsUpdate=!0,ze(b,B,J),b.side=mn):ze(b,B,J)}this.compile=function(b,B,et=null){et===null&&(et=b),H!==null&&H.renderStart(b,B,et),S=rt.get(et),S.init(B),E.push(S),et.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),b!==et&&b.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),H!==null&&H.updateLights(S.state.lightsArray),dt=this.localClippingEnabled,j=ct.init(this.clippingPlanes,dt),j===!0&&ct.setGlobalState(this.clippingPlanes,B),H!==null&&vt.render(S.state.shadowsArray,et,B);let J=new Set;return b.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Et=X.material;if(Et)if(Array.isArray(Et))for(let Bt=0;Bt<Et.length;Bt++){let Pt=Et[Bt];_r(Pt,et,B,X),J.add(Pt)}else _r(Et,et,B,X),J.add(Et)}),S=E.pop(),H!==null&&H.renderEnd(),J},this.compileAsync=function(b,B,et=null){let J=this.compile(b,B,et);return new Promise(X=>{function Et(){if(J.forEach(function(Bt){let Lt=it.get(Bt).currentProgram;(Lt===void 0||Lt.isReady())&&J.delete(Bt)}),J.size===0){X(b);return}setTimeout(Et,10)}F.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let $=null;function At(b){$&&$(b)}function zt(){It.stop()}function Vt(){It.start()}let It=new Bd;It.setAnimationLoop(At),typeof self<"u"&&It.setContext(self),this.setAnimationLoop=function(b){$=b,xt.setAnimationLoop(b),b===null?It.stop():It.start()},xt.addEventListener("sessionstart",zt),xt.addEventListener("sessionend",Vt),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;H!==null&&H.renderStart(b,B);let et=xt.enabled===!0&&xt.isPresenting===!0,J=N!==null&&(tt===null||et)&&N.begin(C,tt);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(B),B=xt.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,B,tt),S=rt.get(b,E.length),S.init(B),S.state.textureUnits=ut.getTextureUnits(),E.push(S),ft.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Q.setFromArrayCamera(B):R.setFromProjectionMatrix(ft,Xn,B.reversedDepth),dt=this.localClippingEnabled,j=ct.init(this.clippingPlanes,dt),A=_t.get(b,p.length),A.init(),p.push(A),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let Bt=C.xr.getDepthSensingMesh();Bt!==null&&Ft(Bt,B,-1/0,C.sortObjects)}Ft(b,B,0,C.sortObjects),A.finish(),H!==null&&H.updateLights(S.state.lightsArray),C.sortObjects===!0&&A.sort(St,te),ae=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,ae&&Ot.addToRenderList(A,b),this.info.autoReset===!0&&this.info.reset(),j===!0&&ct.beginShadows();let X=S.state.shadowsArray;if(vt.render(X,b,B),j===!0&&ct.endShadows(),(J&&N.hasRenderPass())===!1){let Bt=A.opaque,Pt=A.transmissive;if(S.setupLights(),B.isArrayCamera){let Lt=B.cameras;if(Pt.length>0)for(let Zt=0,ee=Lt.length;Zt<ee;Zt++){let Me=Lt[Zt];Kt(Bt,Pt,b,Me)}ae&&Ot.render(b);for(let Zt=0,ee=Lt.length;Zt<ee;Zt++){let Me=Lt[Zt];he(A,b,Me,Me.viewport)}}else Pt.length>0&&Kt(Bt,Pt,b,B),ae&&Ot.render(b),he(A,b,B)}tt!==null&&q===0&&(ut.updateMultisampleRenderTarget(tt),ut.updateRenderTargetMipmap(tt)),J&&N.end(C),b.isScene===!0&&b.onAfterRender(C,b,B),wt.resetDefaultState(),O=-1,K=null,E.pop(),E.length>0?(S=E[E.length-1],ut.setTextureUnits(S.state.textureUnits),j===!0&&ct.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?A=p[p.length-1]:A=null,H!==null&&H.renderEnd()};function Ft(b,B,et,J){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)et=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)S.pushLight(b),b.castShadow&&S.pushShadow(b);else if(b.isSprite){let Bt=B.isArrayCamera?Q:R;if(!b.frustumCulled||b.intersectsFrustum(Bt)){J&&Ct.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ft);let Pt=ot.update(b),Lt=b.material;Lt.visible&&A.push(b,Pt,Lt,et,Ct.z,null,B)}}else if(b.isMesh||b.isLine||b.isPoints){let Bt=B.isArrayCamera?Q:R;if(!b.frustumCulled||b.intersectsFrustum(Bt)){let Pt=ot.update(b),Lt=b.material;if(J&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ct.copy(b.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Ct.copy(Pt.boundingSphere.center)),Ct.applyMatrix4(b.matrixWorld).applyMatrix4(ft)),Array.isArray(Lt)){let Zt=Pt.groups;for(let ee=0,Me=Zt.length;ee<Me;ee++){let qt=Zt[ee],_e=Lt[qt.materialIndex];_e&&_e.visible&&A.push(b,Pt,_e,et,Ct.z,qt,B)}}else Lt.visible&&A.push(b,Pt,Lt,et,Ct.z,null,B)}}}let Et=b.children;for(let Bt=0,Pt=Et.length;Bt<Pt;Bt++)Ft(Et[Bt],B,et,J)}function he(b,B,et,J){let{opaque:X,transmissive:Et,transparent:Bt}=b;S.setupLightsView(et),j===!0&&ct.setGlobalState(C.clippingPlanes,et),J&&P.viewport(at.copy(J)),X.length>0&&Ie(X,B,et),Et.length>0&&Ie(Et,B,et),Bt.length>0&&Ie(Bt,B,et),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function Kt(b,B,et,J){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[J.id]===void 0){let qt=F.has("EXT_color_buffer_half_float")||F.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[J.id]=new wn(1,1,{generateMipmaps:!0,type:qt?gn:Sn,minFilter:Zn,samples:Math.max(4,W.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let Et=S.state.transmissionRenderTarget[J.id],Bt=J.viewport||at;Et.setSize(Bt.z*C.transmissionResolutionScale,Bt.w*C.transmissionResolutionScale);let Pt=C.getRenderTarget(),Lt=C.getActiveCubeFace(),Zt=C.getActiveMipmapLevel();C.setRenderTarget(Et),C.getClearColor(nt),Mt=C.getClearAlpha(),Mt<1&&C.setClearColor(16777215,.5),C.clear(),ae&&Ot.render(et);let ee=C.toneMapping;C.toneMapping=xi;let Me=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),S.setupLightsView(J),j===!0&&ct.setGlobalState(C.clippingPlanes,J),Ie(b,et,J),ut.updateMultisampleRenderTarget(Et),ut.updateRenderTargetMipmap(Et),F.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let _e=0,Ze=B.length;_e<Ze;_e++){let De=B[_e],{object:Le,geometry:xn,material:Wt,group:Tn}=De;if(Wt.side===mn&&Le.layers.test(J.layers)){let Re=Wt.side;Wt.side=An,Wt.needsUpdate=!0,qe(Le,et,J,xn,Wt,Tn),Wt.side=Re,Wt.needsUpdate=!0,qt=!0}}qt===!0&&(ut.updateMultisampleRenderTarget(Et),ut.updateRenderTargetMipmap(Et))}C.setRenderTarget(Pt,Lt,Zt),C.setClearColor(nt,Mt),Me!==void 0&&(J.viewport=Me),C.toneMapping=ee}function Ie(b,B,et){let J=B.isScene===!0?B.overrideMaterial:null;for(let X=0,Et=b.length;X<Et;X++){let Bt=b[X],{object:Pt,geometry:Lt,group:Zt}=Bt,ee=Bt.material;ee.allowOverride===!0&&J!==null&&(ee=J),Pt.layers.test(et.layers)&&qe(Pt,B,et,Lt,ee,Zt)}}function qe(b,B,et,J,X,Et){H!==null&&X.isNodeMaterial&&H.setObject(b,X),b.onBeforeRender(C,B,et,J,X,Et),b.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(C,B,et,J,b,Et),X.transparent===!0&&X.side===mn&&X.forceSinglePass===!1?(X.side=An,X.needsUpdate=!0,C.renderBufferDirect(et,B,J,X,b,Et),X.side=gi,X.needsUpdate=!0,C.renderBufferDirect(et,B,J,X,b,Et),X.side=mn):C.renderBufferDirect(et,B,J,X,b,Et),b.onAfterRender(C,B,et,J,X,Et)}function le(b){let B=0;for(let et of b)et.texture!==null&&B++;return B}function ze(b,B,et){B.isScene!==!0&&(B=jt);let J=it.get(b),X=S.state.lights,Et=S.state.shadowsArray,Bt=X.state.version,Pt=Y.getParameters(b,X.state,Et,B,et,S.state.lightProbeGridArray),Lt=Y.getProgramCacheKey(Pt),Zt=J.programs;J.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?B.environment:null,J.fog=B.fog;let ee=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;J.envMap=w.get(b.envMap||J.environment,ee),J.envMapRotation=J.environment!==null&&b.envMap===null?B.environmentRotation:b.envMapRotation,Zt===void 0&&(b.addEventListener("dispose",oe),Zt=new Map,J.programs=Zt,J.programVariants=new Map);let Me=Zt.get(Lt);if(Me!==void 0){if(J.currentProgram===Me&&J.lightsStateVersion===Bt)return Ye(b,Pt),Me}else Pt.uniforms=Y.getUniforms(b),H!==null&&b.isNodeMaterial&&H.build(b,et,Pt),b.onBeforeCompile(Pt,C),Me=Y.acquireProgram(Pt,Lt),Zt.set(Lt,Me),J.uniforms=Pt.uniforms;let qt=J.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(qt.clippingPlanes=ct.uniform),Ye(b,Pt),J.needsLights=bi(b),J.lightsStateVersion=Bt,J.needsLights&&(qt.ambientLightColor.value=X.state.ambient,qt.sunLights.value=X.state.sun,qt.sunLightShadows.value=X.state.sunShadow,qt.directionalLights.value=X.state.directional,qt.directionalLightShadows.value=X.state.directionalShadow,qt.spotLights.value=X.state.spot,qt.spotLightShadows.value=X.state.spotShadow,qt.rectAreaLights.value=X.state.rectArea,qt.ltc_1.value=X.state.rectAreaLTC1,qt.ltc_2.value=X.state.rectAreaLTC2,qt.pointLights.value=X.state.point,qt.pointLightShadows.value=X.state.pointShadow,qt.hemisphereLights.value=X.state.hemi,qt.sunShadowMatrix.value=X.state.sunShadowMatrix,qt.sunShadowCascade.value=X.state.sunShadowCascade,qt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,qt.spotLightMatrix.value=X.state.spotLightMatrix,qt.spotLightMap.value=X.state.spotLightMap,qt.pointShadowMatrix.value=X.state.pointShadowMatrix),J.numLightProbeGrids=le(S.state.lightProbeGridArray),J.currentProgram=Me,J.uniformsList=null,Me}function tn(b,B,et,J,X){let Et=it.get(b),Bt=Et.currentProgram.id+","+J+","+X,Pt=Et.programVariants.get(Bt);return Pt===void 0?(Pt=ze(b,B,et),Et.programVariants.set(Bt,Pt)):(Et.currentProgram=Pt,Et.uniformsList=null,Et.outputColorSpace=J,Et.toneMapping=X),Pt}function en(b){if(b.uniformsList===null){let B=b.currentProgram.getUniforms();b.uniformsList=lr.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function Ye(b,B){let et=it.get(b);et.outputColorSpace=B.outputColorSpace,et.batching=B.batching,et.batchingColor=B.batchingColor,et.instancing=B.instancing,et.instancingColor=B.instancingColor,et.instancingMorph=B.instancingMorph,et.skinning=B.skinning,et.morphTargets=B.morphTargets,et.morphNormals=B.morphNormals,et.morphColors=B.morphColors,et.morphTargetsCount=B.morphTargetsCount,et.numClippingPlanes=B.numClippingPlanes,et.numIntersection=B.numClipIntersection,et.vertexAlphas=B.vertexAlphas,et.vertexTangents=B.vertexTangents,et.toneMapping=B.toneMapping}function Ln(b,B,et,J,X){B.isScene!==!0&&(B=jt),ut.resetTextureUnits();let Et=B.fog,Bt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?B.environment:null,Pt=tt===null?C.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Se.workingColorSpace,Lt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Zt=w.get(J.envMap||Bt,Lt),ee=J.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Me=!!et.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),qt=!!et.morphAttributes.position,_e=!!et.morphAttributes.normal,Ze=!!et.morphAttributes.color,De=xi;J.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(De=C.toneMapping);let Le=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,xn=Le!==void 0?Le.length:0,Wt=it.get(J),Tn=S.state.lights;if(j===!0&&(dt===!0||b!==K)){let Ue=b===K&&J.id===O;ct.setState(J,b,Ue)}let Re=!1,as=!1;J.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==Tn.state.version||X.isBatchedMesh&&Wt.batching===!1||!X.isBatchedMesh&&Wt.batching===!0||X.isBatchedMesh&&Wt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Wt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Wt.instancing===!1||!X.isInstancedMesh&&Wt.instancing===!0||X.isSkinnedMesh&&Wt.skinning===!1||!X.isSkinnedMesh&&Wt.skinning===!0||X.isInstancedMesh&&Wt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Wt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Wt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Wt.instancingMorph===!1&&X.morphTexture!==null||Wt.envMap!==Zt||J.fog===!0&&Wt.fog!==Et||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==ct.numPlanes||Wt.numIntersection!==ct.numIntersection)||Wt.vertexAlphas!==ee||Wt.vertexTangents!==Me||Wt.morphTargets!==qt||Wt.morphNormals!==_e||Wt.morphColors!==Ze||Wt.morphTargetsCount!==xn||Wt.numLightProbeGrids!==le(S.state.lightProbeGridArray)?Re=!0:(Wt.outputColorSpace!==Pt||Wt.toneMapping!==De)&&(as=!0):(Re=!0,Wt.__version=J.version);let _n=Wt.currentProgram;(Re===!0||as===!0)&&(_n=as===!0?tn(J,B,X,Pt,De):ze(J,B,X),H&&J.isNodeMaterial&&H.onUpdateProgram(J,_n,Wt));let ya=!1,Bi=!1,os=!1,we=_n.getUniforms(),hn=Wt.uniforms;if(P.useProgram(_n.program)&&(ya=!0,Bi=!0,os=!0),J.id!==O&&(O=J.id,Bi=!0),ya||K!==b){P.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),we.setValue(z,"projectionMatrix",b.projectionMatrix),we.setValue(z,"viewMatrix",b.matrixWorldInverse);let rn=we.map.cameraPosition;rn!==void 0&&rn.setValue(z,kt.setFromMatrixPosition(b.matrixWorld)),W.logarithmicDepthBuffer&&we.setValue(z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&we.setValue(z,"isOrthographic",b.isOrthographicCamera===!0),K!==b&&(K=b,Bi=!0,os=!0)}if(Wt.needsLights&&(Tn.state.sunShadowMap.length>0&&we.setValue(z,"sunShadowMap",Tn.state.sunShadowMap,ut),Tn.state.directionalShadowMap.length>0&&we.setValue(z,"directionalShadowMap",Tn.state.directionalShadowMap,ut),Tn.state.spotShadowMap.length>0&&we.setValue(z,"spotShadowMap",Tn.state.spotShadowMap,ut),Tn.state.pointShadowMap.length>0&&we.setValue(z,"pointShadowMap",Tn.state.pointShadowMap,ut)),X.isSkinnedMesh){we.setOptional(z,X,"bindMatrix"),we.setOptional(z,X,"bindMatrixInverse");let Ue=X.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),we.setValue(z,"boneTexture",Ue.boneTexture,ut))}X.isBatchedMesh&&(we.setOptional(z,X,"batchingTexture"),we.setValue(z,"batchingTexture",X._matricesTexture,ut),we.setOptional(z,X,"batchingIdTexture"),we.setValue(z,"batchingIdTexture",X._indirectTexture,ut),we.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&we.setValue(z,"batchingColorTexture",X._colorsTexture,ut));let Jn=et.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&L.update(X,et,_n),(Bi||Wt.receiveShadow!==X.receiveShadow)&&(Wt.receiveShadow=X.receiveShadow,we.setValue(z,"receiveShadow",X.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&B.environment!==null&&(hn.envMapIntensity.value=B.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=O_()),Bi){if(we.setValue(z,"toneMappingExposure",C.toneMappingExposure),Wt.needsLights&&$n(hn,os),Et&&J.fog===!0&&pt.refreshFogUniforms(hn,Et),pt.refreshMaterialUniforms(hn,J,mt,Nt,S.state.transmissionRenderTarget[b.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let Ue=M,rn=0;for(let oi of S.state.lightProbeGridArray)oi.texture!==null&&(Ue.textures[rn]=oi.texture,Ue.min[rn]=oi.boundingBox.min,Ue.max[rn]=oi.boundingBox.max,Ue.resolution[rn]=oi.resolution,Ue.intensity[rn]=oi.intensity,rn++);for(let oi in Ue)Ue[oi].length=rn;hn.probesSH.value=Ue.textures,hn.probesMin.value=Ue.min,hn.probesMax.value=Ue.max,hn.probesResolution.value=Ue.resolution,hn.probesIntensity.value=Ue.intensity}lr.upload(z,en(Wt),hn,ut)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(lr.upload(z,en(Wt),hn,ut),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&we.setValue(z,"center",X.center),we.setValue(z,"modelViewMatrix",X.modelViewMatrix),we.setValue(z,"normalMatrix",X.normalMatrix),we.setValue(z,"modelMatrix",X.matrixWorld),J.uniformsGroups!==void 0){let Ue=J.uniformsGroups;for(let rn=0,oi=Ue.length;rn<oi;rn++){let Gh=Ue[rn];Dt.update(Gh,_n),Dt.bind(Gh,_n)}}return _n}function $n(b,B){b.ambientLightColor.needsUpdate=B,b.sunLights.needsUpdate=B,b.sunLightShadows.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function bi(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(b,B,et){let J=it.get(b);J.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),it.get(b.texture).__webglTexture=B,it.get(b.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:et,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,B){let et=it.get(b);et.__webglFramebuffer=B,et.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(b,B=0,et=0){tt=b,Z=B,q=et;let J=null,X=!1,Et=!1;if(b){let Pt=it.get(b);if(Pt.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(z.FRAMEBUFFER,Pt.__webglFramebuffer),at.copy(b.viewport),st.copy(b.scissor),bt=b.scissorTest,P.viewport(at),P.scissor(st),P.setScissorTest(bt),O=-1;return}else if(Pt.__webglFramebuffer===void 0)ut.setupRenderTarget(b);else if(Pt.__hasExternalTextures)ut.rebindTextures(b,it.get(b.texture).__webglTexture,it.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ee=b.depthTexture;if(Pt.__boundDepthTexture!==ee){if(ee!==null&&it.has(ee)&&(b.width!==ee.image.width||b.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ut.setupDepthRenderbuffer(b)}}let Lt=b.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Et=!0);let Zt=it.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Zt[B])?J=Zt[B][et]:J=Zt[B],X=!0):b.samples>0&&ut.useMultisampledRTT(b)===!1?J=it.get(b).__webglMultisampledFramebuffer:Array.isArray(Zt)?J=Zt[et]:J=Zt,at.copy(b.viewport),st.copy(b.scissor),bt=b.scissorTest}else at.copy(Gt).multiplyScalar(mt).round(),st.copy(Yt).multiplyScalar(mt).round(),bt=ie;if(et!==0&&(J=D),P.bindFramebuffer(z.FRAMEBUFFER,J)&&P.drawBuffers(b,J),P.viewport(at),P.scissor(st),P.setScissorTest(bt),X){let Pt=it.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,Pt.__webglTexture,et)}else if(Et){let Pt=B;for(let Lt=0;Lt<b.textures.length;Lt++){let Zt=it.get(b.textures[Lt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Lt,Zt.__webglTexture,et,Pt)}}else if(b!==null&&et!==0){let Pt=it.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Pt.__webglTexture,et)}O=-1};function rs(b){let B=it.get(b);return(B.__readFormat!==b.format||B.__readType!==b.type)&&(B.__readFormat=b.format,B.__readType=b.type,B.__formatReadable=W.textureFormatReadable(b.format),B.__typeReadable=W.textureTypeReadable(b.type)),B}this.readRenderTargetPixels=function(b,B,et,J,X,Et,Bt,Pt=0){if(!(b&&b.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=it.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Bt!==void 0&&(Lt=Lt[Bt]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let Zt=P.getBoundFramebuffer(z.READ_FRAMEBUFFER);P.bindFramebuffer(z.READ_FRAMEBUFFER,Lt);try{let ee=b.textures[Pt],Me=ee.format,qt=ee.type;b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Pt);let _e=rs(ee);if(_e.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_e.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-J&&et>=0&&et<=b.height-X&&z.readPixels(B,et,J,X,Tt.convert(Me),Tt.convert(qt),Et)}finally{P.bindFramebuffer(z.READ_FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(b,B,et,J,X,Et,Bt,Pt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=it.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Bt!==void 0&&(Lt=Lt[Bt]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(B>=0&&B<=b.width-J&&et>=0&&et<=b.height-X){let Zt=P.getBoundFramebuffer(z.READ_FRAMEBUFFER);P.bindFramebuffer(z.READ_FRAMEBUFFER,Lt);let ee=b.textures[Pt],Me=ee.format,qt=ee.type;b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Pt);let _e=rs(ee);if(_e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ze),z.bufferData(z.PIXEL_PACK_BUFFER,Et.byteLength,z.STREAM_READ),z.readPixels(B,et,J,X,Tt.convert(Me),Tt.convert(qt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(z.READ_FRAMEBUFFER,Zt);let De=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await od(z,De,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ze),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Et),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Ze),z.deleteSync(De),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,B=null,et=0){let J=Math.pow(2,-et),X=Math.floor(b.image.width*J),Et=Math.floor(b.image.height*J),Bt=B!==null?B.x:0,Pt=B!==null?B.y:0;ut.setTexture2D(b,0),P.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,et,0,0,Bt,Pt,X,Et),P.unbindTexture()},this.copyTextureToTexture=function(b,B,et=null,J=null,X=0,Et=0){let Bt,Pt,Lt,Zt,ee,Me,qt,_e,Ze,De=b.isCompressedTexture?b.mipmaps[Et]:b.image;if(et!==null)Bt=et.max.x-et.min.x,Pt=et.max.y-et.min.y,Lt=et.isBox3?et.max.z-et.min.z:1,Zt=et.min.x,ee=et.min.y,Me=et.isBox3?et.min.z:0;else{let we=Math.pow(2,-X);Bt=Math.floor(b.width*we),Pt=Math.floor(b.height*we),b.isDataArrayTexture?Lt=De.depth:b.isData3DTexture?Lt=Math.floor(De.depth*we):Lt=1,Zt=0,ee=0,Me=0}J!==null?(qt=J.x,_e=J.y,Ze=J.z):(qt=0,_e=0,Ze=0);let Le=Tt.convert(B.format),xn=Tt.convert(B.type),Wt;B.isData3DTexture?(ut.setTexture3D(B,0),Wt=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ut.setTexture2DArray(B,0),Wt=z.TEXTURE_2D_ARRAY):(ut.setTexture2D(B,0),Wt=z.TEXTURE_2D),P.activeTexture(z.TEXTURE0),P.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let Tn=P.getParameter(z.UNPACK_ROW_LENGTH),Re=P.getParameter(z.UNPACK_IMAGE_HEIGHT),as=P.getParameter(z.UNPACK_SKIP_PIXELS),_n=P.getParameter(z.UNPACK_SKIP_ROWS),ya=P.getParameter(z.UNPACK_SKIP_IMAGES);P.pixelStorei(z.UNPACK_ROW_LENGTH,De.width),P.pixelStorei(z.UNPACK_IMAGE_HEIGHT,De.height),P.pixelStorei(z.UNPACK_SKIP_PIXELS,Zt),P.pixelStorei(z.UNPACK_SKIP_ROWS,ee),P.pixelStorei(z.UNPACK_SKIP_IMAGES,Me);let Bi=b.isDataArrayTexture||b.isData3DTexture,os=B.isDataArrayTexture||B.isData3DTexture;if(b.isDepthTexture){let we=it.get(b),hn=it.get(B),Jn=it.get(we.__renderTarget),Ue=it.get(hn.__renderTarget);P.bindFramebuffer(z.READ_FRAMEBUFFER,Jn.__webglFramebuffer),P.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let rn=0;rn<Lt;rn++)Bi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,it.get(b).__webglTexture,X,Me+rn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,it.get(B).__webglTexture,Et,Ze+rn)),z.blitFramebuffer(Zt,ee,Zt+Bt,ee+Pt,qt,_e,qt+Bt,_e+Pt,z.DEPTH_BUFFER_BIT,z.NEAREST);P.bindFramebuffer(z.READ_FRAMEBUFFER,null),P.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||b.isRenderTargetTexture||it.has(b)){let we=it.get(b),hn=it.get(B);P.bindFramebuffer(z.READ_FRAMEBUFFER,G),P.bindFramebuffer(z.DRAW_FRAMEBUFFER,k);for(let Jn=0;Jn<Lt;Jn++)Bi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,we.__webglTexture,X,Me+Jn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,we.__webglTexture,X),os?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,hn.__webglTexture,Et,Ze+Jn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,hn.__webglTexture,Et),X!==0?z.blitFramebuffer(Zt,ee,Zt+Bt,ee+Pt,qt,_e,qt+Bt,_e+Pt,z.COLOR_BUFFER_BIT,z.NEAREST):os?z.copyTexSubImage3D(Wt,Et,qt,_e,Ze+Jn,Zt,ee,Bt,Pt):z.copyTexSubImage2D(Wt,Et,qt,_e,Zt,ee,Bt,Pt);P.bindFramebuffer(z.READ_FRAMEBUFFER,null),P.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else os?b.isDataTexture||b.isData3DTexture?z.texSubImage3D(Wt,Et,qt,_e,Ze,Bt,Pt,Lt,Le,xn,De.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Wt,Et,qt,_e,Ze,De.width,De.height,Lt,Le,De.data):z.texSubImage3D(Wt,Et,qt,_e,Ze,Bt,Pt,Lt,Le,xn,De):b.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Et,qt,_e,Bt,Pt,Le,xn,De.data):b.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Et,qt,_e,De.width,De.height,Le,De.data):z.texSubImage2D(z.TEXTURE_2D,Et,qt,_e,Bt,Pt,Le,xn,De);P.pixelStorei(z.UNPACK_ROW_LENGTH,Tn),P.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Re),P.pixelStorei(z.UNPACK_SKIP_PIXELS,as),P.pixelStorei(z.UNPACK_SKIP_ROWS,_n),P.pixelStorei(z.UNPACK_SKIP_IMAGES,ya),Et===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Wt),P.unbindTexture()},this.initRenderTarget=function(b){it.get(b).__webglFramebuffer===void 0&&ut.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ut.setTextureCube(b,0):b.isData3DTexture?ut.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ut.setTexture2DArray(b,0):ut.setTexture2D(b,0),P.unbindTexture()},this.resetState=function(){Z=0,q=0,tt=null,P.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};var En=2.6599999999999997,ma=6.5,$d=6.5,He=3.05,Ui=5.45,Jd=i=>.15+(6-i)*.355+.025,xh=i=>{let t=e=>(e/=255,e<.04045?e/12.92:((e+.055)/1.055)**2.4);return[t(parseInt(i.slice(0,2),16)),t(parseInt(i.slice(2,4),16)),t(parseInt(i.slice(4,6),16))]},Cl=i=>i.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();function Cn(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Si=(i,t=i)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]};function Pn(i,t=!0,e=4){let n=new ms(i);return n.colorSpace=Je,n.anisotropy=e,t&&(n.wrapS=n.wrapT=Vi),n}function ri(i,t,e){let n=Cn(e),s=new Float32Array(i*t).map(()=>n());return(r,a)=>{r=(r%1+1)%1*i,a=(a%1+1)%1*t;let o=r|0,l=a|0,c=r-o,h=a-l,u=c*c*(3-2*c),d=h*h*(3-2*h),f=(o+1)%i,m=(l+1)%t;return(s[l%t*i+o%i]*(1-u)+s[l%t*i+f]*u)*(1-d)+(s[m*i+o%i]*(1-u)+s[m*i+f]*u)*d}}function Pl(i,t,e){let[n,s]=Si(i,t),r=s.createImageData(i,t),a=0;for(let o=0;o<t;o++)for(let l=0;l<i;l++){let c=e(l/i,o/t);r.data[a++]=c[0],r.data[a++]=c[1],r.data[a++]=c[2],r.data[a++]=255}return s.putImageData(r,0,0),n}function _h(i,t,e=1){let n=ri(3,14,e),s=ri(8,90,e+1),r=ri(40,256,e+2),a=ri(70,700,e+3);return Pn(Pl(1024,1024,(o,l)=>{let c=n(o,l)*3.2+n(o*2,l)*.8,h=.5+.5*Math.sin((l*15+c)*6.283),u=Math.min(1,Math.max(0,.17*h+.5*s(o,l)+.36*r(o,l)-.05-.34*Math.max(0,a(o,l)-.62)));return[0,1,2].map(d=>i[d]+(t[d]-i[d])*u)}))}function Kd(){let e=ri(6,60,5),n=ri(200,200,7),s=Cn(3),r=[...Array(32)].map(()=>[s(),s()]);return Pn(Pl(1024,1024,(a,o)=>{let l=a*4,c=l|0,h=l-c,u=o*8+(c&1?1-h:h)*1.15,d=(u%8+8)%8,f=(d|0)+c*8,m=d-(d|0),_=r[f],x=Math.min(m,1-m,.9),g=Math.min(1,x*18)*Math.min(1,Math.min(h,1-h)*42),y=e(h*.4+_[1],m*.3+_[0])*.6+n(a,o)*.25,T=(.52+_[0]*.42+y*.38)*(.35+.65*g);return[118*T,70*T,38*T]}),!0,8)}function dr(i,t,e,n=.1,s=9){let r=ri(64,64,s),a=ri(180,180,s+1);return Pn(Pl(256,256,(o,l)=>{let c=1-n+n*2*(r(o,l)*.5+a(o,l)*.5);return[i*c,t*c,e*c]}))}function jd(){let i=ri(4,4,31),t=ri(11,11,32),e=ri(30,30,33);return Pn(Pl(512,512,(n,s)=>{let r=i(n,s)+t(n,s)*.5+e(n,s)*.22,a=Math.pow(1-Math.abs(Math.sin((n+s+r*1.2)*6.283)),7),o=1-.1*r;return[46*o+a*150,40*o+a*132,38*o+a*110]}))}function Mi(i,t,e,n,s,r){for(let a=0;a<8;a++)i.save(),i.translate(t,e),i.rotate(a*Math.PI/4),i.fillStyle=a&1?s:r,i.beginPath(),i.ellipse(0,-n*.58,n*.17,n*.42,0,0,7),i.fill(),i.restore();i.fillStyle=r,i.beginPath(),i.arc(t,e,n*.2,0,7),i.fill()}function Qd(){let[i,t]=Si(512);t.fillStyle="#1c3a30",t.fillRect(0,0,512,512);let e=(n,s)=>{t.strokeStyle="#2f5746",t.fillStyle="#2a4f40",t.lineWidth=5;for(let r of[-1,1])t.beginPath(),t.moveTo(n,s-118),t.bezierCurveTo(n+r*110,s-70,n+r*110,s+50,n,s+118),t.stroke(),t.beginPath(),t.moveTo(n,s+90),t.bezierCurveTo(n+r*70,s+40,n+r*20,s,n+r*44,s-46),t.bezierCurveTo(n+r*74,s-6,n+r*70,s+60,n,s+90),t.fill();Mi(t,n,s-10,44,"#345f4d","#3d6b57")};e(128,128),e(384,384),e(384,-128),e(128,640),e(384,384),t.globalAlpha=.06;for(let n=0;n<512;n+=3)t.fillStyle=n&1?"#000":"#fff",t.fillRect(n,0,1,512);return Pn(i)}function tf(){let[i,t]=Si(512,1024);t.fillStyle="#5e1316",t.fillRect(0,0,512,1024);let e=(n,s,r)=>{t.fillStyle=r,t.fillRect(n,0,s,1024),t.fillRect(512-n-s,0,s,1024)};e(0,12,"#1b1210"),e(12,8,"#b98a45"),e(20,60,"#152c3c"),e(80,6,"#b98a45"),e(86,10,"#7b1d1d");for(let n=0;n<16;n++)for(let s of[50,462])Mi(t,s,32+n*64,22,"#a33a2c","#c89b55");for(let n=0;n<4;n++){let s=128+n*256;t.save(),t.translate(256,s),t.fillStyle="#152c3c",t.beginPath(),t.moveTo(0,-112),t.lineTo(104,0),t.lineTo(0,112),t.lineTo(-104,0),t.fill(),t.strokeStyle="#b98a45",t.lineWidth=5,t.stroke(),t.restore(),Mi(t,256,s,66,"#8f2a24","#c89b55");for(let r of[-1,1])Mi(t,256+r*118,s+128,34,"#152c3c","#b98a45");Mi(t,256,s+128,24,"#b98a45","#e0c08a")}return ef(t,512,1024),Pn(i,!0,16)}function ef(i,t,e){i.globalAlpha=.1;for(let n=0;n<e;n+=3)i.fillStyle=n%2?"#000":"#ffd",i.fillRect(0,n,t,1);for(let n=0;n<t;n+=3)i.fillStyle="#000",i.fillRect(n,0,1,e);i.globalAlpha=1}function nf(){let[i,t]=Si(1024,768);t.fillStyle="#152c3c",t.fillRect(0,0,1024,768);let e=(n,s)=>{t.fillStyle=s,t.fillRect(n,n,1024-2*n,768-2*n)};e(14,"#b98a45"),e(22,"#5e1316"),e(100,"#b98a45"),e(108,"#23160f"),e(120,"#64161a");for(let n=0;n<14;n++)for(let s of[61,707])Mi(t,61+n*69.4,s,28,"#152c3c","#d0a562");for(let n=1;n<9;n++)for(let s of[61,963])Mi(t,s,61+n*71.8,28,"#152c3c","#d0a562");for(let[n,s,r]of[[330,220,"#b98a45"],[320,212,"#152c3c"],[230,150,"#b98a45"],[222,144,"#7b1d1d"],[110,80,"#152c3c"]])t.fillStyle=r,t.beginPath(),t.ellipse(512,384,n,s,0,0,7),t.fill();for(let n=0;n<16;n++){let s=n/16*6.283;Mi(t,512+274*Math.cos(s),384+178*Math.sin(s),30,"#a33a2c","#d0a562")}Mi(t,512,384,72,"#c89b55","#8f2a24");for(let[n,s]of[[190,190],[834,190],[190,578],[834,578]])Mi(t,n,s,58,"#b98a45","#152c3c");return ef(t,1024,768),Pn(i,!1,16)}function sf(){let[i,t]=Si(512);t.fillStyle="#3a2114",t.fillRect(0,0,512,512);for(let e=0;e<2;e++)for(let n=0;n<2;n++){let s=e*256,r=n*256;t.fillStyle="#8a6230",t.fillRect(s+16,r+16,224,224),t.fillStyle="#24140c",t.fillRect(s+22,r+22,212,212),t.fillStyle="#143038",t.fillRect(s+34,r+34,188,188),t.strokeStyle="#a87c3c",t.lineWidth=3,t.strokeRect(s+42,r+42,172,172);for(let a=0;a<8;a++)t.save(),t.translate(s+128,r+128),t.rotate(a*Math.PI/4),t.fillStyle="#d9ae5e",t.beginPath(),t.moveTo(0,-(a&1?34:58)),t.lineTo(8,-12),t.lineTo(-8,-12),t.fill(),t.restore();t.fillStyle="#f0cf86";for(let[a,o]of[[62,62],[194,62],[62,194],[194,194]])t.beginPath(),t.arc(s+a,r+o,5,0,7),t.fill()}return Pn(i)}function rf(){let[i,t]=Si(1024,512),e=Cn(12);t.fillStyle="#1a0e08",t.fillRect(0,0,1024,512);let n=["#5a1f1b","#23402f","#1f3247","#6b4a22","#3a2217","#7a5a35","#40202c","#8a7448","#2a2a26","#5b3a1e"];for(let s=0;s<4;s++){let r=6;for(;r<1012;){let a=9+e()*17,o=84+e()*28;t.fillStyle=n[e()*n.length|0],t.fillRect(r,120-o+s*128,a-1,o);let l=t.createLinearGradient(r,0,r+a,0);l.addColorStop(0,"#0009"),l.addColorStop(.4,"#fff2"),l.addColorStop(1,"#000a"),t.fillStyle=l,t.fillRect(r,120-o+s*128,a-1,o),t.fillStyle="#c9a05a99",e()<.8&&(t.fillRect(r+1,128-o+s*128,a-3,2),t.fillRect(r+1,108+s*128,a-3,2),t.fillRect(r+a*.3,140-o+s*128,a*.35,o*.35)),r+=a}t.fillStyle="#4a2b18",t.fillRect(0,120+s*128,1024,8),t.fillStyle="#0008",t.fillRect(0,s*128,1024,10)}for(let s of[0,506])t.fillStyle="#4a2b18",t.fillRect(s,0,12,512);return Pn(i)}function af(i){let[t,e]=Si(512,384),n=Cn(77+i),s=e.createLinearGradient(0,0,0,260),r=[["#2c2a3a","#b4703c","#e9b766"],["#23323a","#7d8a78","#d8c48e"],["#2a1c1a","#8d4a2c","#e2a056"],["#1a2430","#4d6472","#c9b58c"]][i%4];r.forEach((a,o)=>s.addColorStop(o/2,a)),e.fillStyle=s,e.fillRect(0,0,512,384);for(let a=0;a<50;a++)e.globalAlpha=.12,e.fillStyle=r[n()*3|0],e.beginPath(),e.ellipse(n()*512,n()*200,40+n()*90,8+n()*18,0,0,7),e.fill();e.globalAlpha=1;for(let a=0;a<5;a++){e.fillStyle=`rgb(${60-a*10},${58-a*8},${44-a*7})`,e.beginPath(),e.moveTo(0,384);let o=210+a*34;for(let l=0;l<=512;l+=8)o+=(n()-.5)*7,e.lineTo(l,o+Math.sin(l*.012*(a+1)+i)*14);e.lineTo(512,384),e.fill()}for(let a=0;a<9;a++){let o=n()*512,l=280+n()*70;e.fillStyle="#17130d",e.fillRect(o,l-50,4,56);for(let c=0;c<26;c++)e.globalAlpha=.6,e.fillStyle=c&1?"#2a2a18":"#46401f",e.beginPath(),e.arc(o+(n()-.5)*46,l-60+(n()-.5)*44,5+n()*9,0,7),e.fill();e.globalAlpha=1}return e.fillStyle="#3a220a22",e.fillRect(0,0,512,384),Pn(t,!1)}function of(){let[i,t]=Si(512);t.fillStyle="#e9dcb8",t.beginPath(),t.arc(256,256,256,0,7),t.fill(),t.strokeStyle="#8a6230",t.lineWidth=14,t.beginPath(),t.arc(256,256,246,0,7),t.stroke(),t.fillStyle="#21150c",t.font="700 50px Cinzel,serif",t.textAlign="center",t.textBaseline="middle","XII I II III IV V VI VII VIII IX X XI".split(" ").forEach((e,n)=>{let s=n*Math.PI/6;t.save(),t.translate(256+Math.sin(s)*190,256-Math.cos(s)*190),t.fillText(e,0,0),t.restore()});for(let e=0;e<60;e++){let n=e*Math.PI/30;t.lineWidth=e%5?2:5,t.strokeStyle="#21150c",t.beginPath(),t.moveTo(256+Math.sin(n)*226,256-Math.cos(n)*226),t.lineTo(256+Math.sin(n)*236,256-Math.cos(n)*236),t.stroke()}return Pn(i,!1)}function lf(i){let n=Math.ceil(i.length/2),[s,r]=Si(2048,n*204);return i.forEach((a,o)=>{let l=(o&1)*1024,c=(o>>1)*204;r.save(),r.translate(l,c);let h=r.createLinearGradient(0,0,0,204);h.addColorStop(0,"#17382c"),h.addColorStop(1,"#0e251d"),r.fillStyle="#2b180d",r.fillRect(0,0,1024,204),r.fillStyle=h,r.fillRect(12,12,1e3,180),r.strokeStyle="#d3a552",r.lineWidth=4,r.strokeRect(22,22,980,160),r.lineWidth=1.5,r.strokeRect(30,30,964,144);for(let[g,y]of[[30,30],[994,30],[30,174],[994,174]])r.fillStyle="#0e251d",r.beginPath(),r.arc(g,y,13,0,7),r.fill(),r.stroke();r.textAlign="center",r.textBaseline="middle";let u=a.a.toUpperCase(),d=(g,y)=>{for(;;y-=2)if(r.font=`700 ${y}px Cinzel,serif`,y<=26||Math.max(...g.map(T=>r.measureText(T).width))<=928)return y},f=[u],m=d(f,84);if(m<64){let g=u.split(" ");for(let y=1;y<g.length;y++){let T=[g.slice(0,y).join(" "),g.slice(y).join(" ")],M=d(T,a.b?58:70);M>m&&(m=M,f=T)}}let _=f.length>1?a.b?63:70:a.b?84:104,x=m*.99;f.forEach((g,y)=>{let T=_+y*x,M=r.createLinearGradient(0,T-m/2,0,T+m/2);M.addColorStop(0,"#fff6d8"),M.addColorStop(.55,"#f4d58c"),M.addColorStop(1,"#cf9c48"),r.font=`700 ${m}px Cinzel,serif`,r.fillStyle="#000a",r.fillText(g,1024/2+3,T+4),r.fillStyle=M,r.fillText(g,1024/2,T)}),a.b&&(r.font=`italic 400 ${f.length>1?32:44}px "EB Garamond",serif`,r.fillStyle="#ead6a8",r.fillText(a.b,1024/2,f.length>1?165:150)),r.restore()}),{t:Pn(s,!1,16),uv:a=>{let o=(a&1)/2,l=1-(a>>1)/n;return[o,l-1/n,o+.5,l]}}}function cf(i){let n=Math.ceil(i.length/4),[s,r]=Si(2048,n*72);return i.forEach((a,o)=>{r.save(),r.translate((o&3)*512,(o>>2)*72);let l=r.createLinearGradient(0,0,0,72);l.addColorStop(0,"#caa055"),l.addColorStop(.5,"#e6c884"),l.addColorStop(1,"#9b7434"),r.fillStyle=l,r.fillRect(0,0,512,72),r.strokeStyle="#4a3212",r.lineWidth=3,r.strokeRect(6,6,500,60),r.fillStyle="#2a1a08",r.textAlign="center",r.textBaseline="middle";let c=38;for(r.font=`700 ${c}px Cinzel,serif`;r.measureText(a).width>472&&c>16;)r.font=`700 ${--c}px Cinzel,serif`;r.fillText(a,512/2,72/2+2),r.restore()}),{t:Pn(s,!1,16),uv:a=>{let o=(a&3)/4,l=1-(a>>2)/n;return[o,l-1/n,o+.25,l]}}}var de={uT:{value:0},uFl:{value:1},uA:{value:15},uZE:{value:-56},env:{value:null},uHov:{value:-1},uHovA:{value:0},uIns:{value:-1},uSt:{value:null},uFind:{value:-1},lA:{value:null},lB:{value:null},lN:{value:new V(1,1,1)},lD:{value:1}},Il=i=>Number(i).toFixed(4),Ts=`
uniform float uT,uFl,uA,uZE;uniform highp sampler3D lA,lB;uniform vec3 lN;uniform float lD;
const float P=${Il(3.3)},HW=${Il(2.8)},LZ0=${Il(ma)};
vec3 fogL=vec3(.2,.12,.06);
void lit(vec3 p,vec3 n,vec3 v,float g,out vec3 D,out vec3 S){
 vec3 q=p+n*.12;vec3 t=(vec3(abs(q.x),q.y,LZ0-q.z)/lD+.5)/lN;vec4 a=texture(lA,t);vec3 r=texture(lB,t).xyz*2.-1.;if(q.x<0.)r.x=-r.x;
 vec3 L=(a.rgb+vec3(1.,.36,.10)*a.a*uFl)*.40;float R=max(length(r),.001),c=.5+.5*dot(n,r)/R,w=1.+2.*R,k=(1.-R)/(1.+R);
 D=L*(k+(1.-k)*(w+1.)*pow(max(c,.001),w));fogL=L;S=vec3(0.);
 if(g>1.){float nh=max(dot(n,normalize(r/R+v)),0.);S=L*(R*R*exp2(1.5*g*(nh-1.))*(g+8.)*.05);}
}
// o ar ganha a cor da luz que o atravessa
vec3 haze(vec3 c,vec3 p){float d=length(p-cameraPosition);return mix(c,fogL*.15+vec3(.010,.009,.009),1.-exp(-d*.006-d*d*.0005));}
`,z_=`invariant gl_Position;attribute float ao;varying vec3 vP,vN;varying vec2 vU;varying float vA;
void main(){vU=uv;vA=ao;
#ifdef USE_INSTANCING
vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vN=mat3(modelMatrix)*mat3(instanceMatrix)*normal;
#else
vec4 w=modelMatrix*vec4(position,1.);vN=mat3(modelMatrix)*normal;
#endif
vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;function $e(i){let t={};return i.floor&&(t.FLOOR=1),(i.metal||i.refl)&&(t.REFL=1),new ke({defines:t,side:i.side||gi,uniforms:{...de,map:{value:i.map},tint:{value:new me(...i.tint||[1,1,1])},g:{value:i.gloss||1},sp:{value:i.spec||0},metal:{value:i.metal||0},refl:{value:i.refl||0},lod:{value:i.lod??3}},vertexShader:z_,fragmentShader:`
${Ts}
uniform sampler2D map;uniform vec3 tint;uniform float g,sp,metal,refl,lod;uniform samplerCube env;
varying vec3 vP,vN;varying vec2 vU;varying float vA;
void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 v=normalize(cameraPosition-vP),D,S;vec3 a=texture2D(map,vU,-.9).rgb*tint;float ao=vA;
#ifdef FLOOR
 float px=abs(vP.x),z=-vP.z/P;if(z>-.2&&z<uA+.2){float dz=max(abs(fract(z+.5)-.5)*P-${Il(.66/2)},0.),dx=max(HW-px,0.);ao*=mix(.28,1.,smoothstep(0.,.55,length(vec2(dx,dz))));}
 ao*=mix(.45,1.,smoothstep(0.,.5,5.9-px));
#endif
 lit(vP,n,v,g,D,S);float l=dot(a,vec3(.33));
 vec3 c=a*D*ao*(1.-metal*.75)+S*sp*ao*mix(vec3(.3+l*2.),a*2.5,metal);
#ifdef REFL
 float fr=pow(1.-max(dot(n,v),0.),4.);vec3 e=textureLod(env,reflect(-v,n),lod).rgb;c+=e*mix(vec3(refl*(.05+fr*.8)*(.4+l*2.)),a*1.7,metal)*ao;
#endif
 gl_FragColor=vec4(haze(c,vP),1.);}`})}var vh=(i,t=1)=>new ke({uniforms:{...de,c:{value:new me(...i).multiplyScalar(t)}},vertexShader:`varying vec3 vN,vV;void main(){
#ifdef USE_INSTANCING
vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vN=mat3(instanceMatrix)*normal;
#else
vec4 w=modelMatrix*vec4(position,1.);vN=mat3(modelMatrix)*normal;
#endif
vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:"uniform vec3 c;varying vec3 vN,vV;void main(){float f=abs(dot(normalize(vN),normalize(vV)));gl_FragColor=vec4(c*(.55+.6*f),1.);}"}),yh=`uniform float uHov,uHovA,uIns,uFind;uniform sampler2D uSt;
float hid(float i){int k=int(i+.5);return (k<16384&&texelFetch(uSt,ivec2(k%128,k/128),0).r>.5)||abs(mod(i,20000.)-uIns)<.5?1.:0.;}
float pull(float i){return abs(i-uHov)<.5?uHovA*.075:0.;}`;function hf(i,t){return new ke({defines:{ATG:t.toFixed(1)},uniforms:{...de,atl:{value:i}},vertexShader:`
${yh}
${Ts}
varying vec3 vD,vS;
invariant gl_Position;attribute vec3 iP,iS,iC,iF;attribute vec4 iA;attribute float iTop;
varying vec3 vP,vN,vL,vC,vF;varying vec3 vQ;varying vec4 vA;varying float vTop,vFind;
void main(){float dir=iA.x;vec3 l=vec3(position.x*iS.x,position.y*iS.y,position.z*iS.z);l.z+=pull(iA.y);
 if(hid(iA.y)>.5)l*=0.;
 vec3 w=iP+vec3(dir*l.x,l.y,dir*l.z);vP=w;vL=normal;vN=vec3(dir*normal.x,normal.y,dir*normal.z);vQ=vec3(position.x,position.y*iS.y,iS.y);
 vC=iC*.68+.004;vF=iF*.92;vA=vec4(iA.yzw,iS.x);vTop=iTop;vFind=abs(iA.y-uFind)<.5?1.:0.;lit(w,vN,normalize(cameraPosition-w),20.,vD,vS);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`
${Ts}
varying vec3 vD,vS;uniform sampler2D atl;varying vec3 vP,vN,vL,vC,vF,vQ;varying vec4 vA;varying float vTop,vFind;
float ln(float y,float c,float w){float a=fwidth(y);return(1.-smoothstep(w-a,w+a,abs(y-c)))*min(1.,w*2./max(a,1e-5));}
void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vP),D,S,a=vC;float ao=1.,g=26.,sp=.12;float dist=length(cameraPosition-vP);
 float u=vQ.x,y=vQ.y,h=vQ.z,seed=vA.y;
 if(vL.z>.5){
  if(vA.z>.5){vec2 t=vec2(mod(vA.x,ATG),floor(vA.x/ATG));vec2 q=clamp(vec2(u,1.-y/h),.03,.97);vec2 e=vec2(24.,32.)*vec2(u,y/h);float lod=clamp(log2(max(length(dFdx(e)),length(dFdy(e)))),0.,2.);
   a=textureLod(atl,(t+q)/vec2(ATG),lod).rgb;g=40.;sp=.2;}
  else{
   float c=(u-.5)*2.;vec3 R=vec3(vN.z,0.,0.);float lx=sign(vP.x)*4.05-vP.x;ao*=1.-.30*c*c+.22*c*clamp(lx*vN.z,-1.,1.);
   float st=floor(seed*7.),m=0.,b=0.;
   if(st<1.){m=ln(y,.030,.0008)+ln(y,h-.012,.0008)+ln(y,.0335,.0004)+ln(y,h-.0155,.0004);}
   else if(st<2.){for(int i=0;i<5;i++){float yy=.034+(h-.05)*float(i)/4.;float d=(y-yy)/.0035;b+=exp(-d*d)*(d>0.?1.:-1.);m+=ln(y,yy-.0055,.0004);}}
   else if(st<3.){m=ln(y,.031,.0016)+ln(y,h-.010,.0016);}
   else if(st<4.){a*=mix(.62,1.,step(.034,y));m=ln(y,.034,.0005);}
   else if(st<5.){m=ln(y,.032,.0005)+ln(y,h-.010,.0005);}
   ao*=1.+b*.22;
   float gr=fract(sin(dot(floor(vec2(u*40.,y*1400.)),vec2(12.99,78.2)))*43758.5);a*=1.+(gr-.5)*.16*smoothstep(2.4,.8,dist);
   m=clamp(m,0.,1.)*(1.-.4*abs(c));a=mix(a,vF,m*.85);sp+=m*.5;
   float far=smoothstep(3.7,5.3,dist);
   if(far>0.){float ty=(y-.045)/(h-.07);float r=fract(sin(floor(ty*17.)+seed*91.)*4375.5);float t=step(0.,ty)*step(ty,.55+seed*.4)*step(.22,r)*(1.-smoothstep(.16,.3,abs(c+.1)));a=mix(a,vF,t*.55*far);}
   ao*=1.-.55*c*c*c*c;
  }
 }else if(abs(vL.y)>.5||vL.z<-.5){a=mix(vC,vec3(.62,.53,.39),step(.08,u)*step(u,.92));ao=.55;}
 else ao=.5;
 ao*=mix(.42,1.,smoothstep(-.02,.13,vTop-vP.y))*mix(.62,1.,smoothstep(0.,.05,y));
 fogL=vD;D=mix(vD,vec3(dot(vD,vec3(.42,.42,.16))),.3);S=vS;vec3 c=a*D*ao+S*sp*ao;c+=vFind*vec3(1.,.62,.2)*(.35+.3*sin(uT*4.));
 gl_FragColor=vec4(haze(c,vP),1.);}`})}function uf(i){return new ke({uniforms:{...de,map:{value:i}},polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4,vertexShader:`${yh}
${Ts}
varying vec3 vD,vS;attribute vec2 iI,lc;varying vec3 vP,vN;varying vec2 vU,vL;varying float vF;void main(){vU=uv;vL=lc;vec3 w=position;w.z+=iI.y*(pull(iI.x)+.0008);if(hid(iI.x)>.5)w=vec3(0.,-9.,0.);vP=w;vN=vec3(0.,0.,iI.y);vF=abs(iI.x-uFind)<.5?1.:0.;lit(w,vN,normalize(cameraPosition-w),40.,vD,vS);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`${Ts}
uniform sampler2D map;varying vec3 vD,vS;varying vec3 vP,vN;varying vec2 vU,vL;varying float vF;void main(){vec3 S=vS,D=mix(vD,vec3(dot(vD,vec3(.42,.42,.16))),.45);fogL=vD;
 // vinco da lombada, arestas do cartao e sombra da prateleira
 float x=vL.x,h1=(x-.045)/.009,h2=(x-.063)/.011,e=min(min(x,1.-x)*.68,min(vL.y,1.-vL.y));float k=1.-.24*exp(-h1*h1)+.10*exp(-h2*h2);k*=mix(.66,1.,smoothstep(0.,.010,e))*mix(.72,1.,smoothstep(0.,.12,vL.y));
 gl_FragColor=vec4(haze(texture2D(map,vU,-1.).rgb*D*.80*k+S*.10*k+vF*vec3(1.,.62,.2)*(.2+.18*sin(uT*4.)),vP),1.);}`})}function df(i){return new ke({uniforms:{...de,sdf:{value:i}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-6,vertexShader:`${yh}
attribute vec3 gO;attribute vec4 gS;attribute vec4 gU;attribute vec3 gC;attribute float gI;varying vec2 vU;varying vec3 vC;varying float vD;
void main(){float ds=length(cameraPosition-gO);vD=1.-smoothstep(4.2,5.4,ds);if(vD<=0.||hid(gI)>.5){gl_Position=vec4(0.,0.,-9.,1.);return;}vec2 q=position.xy*gS.xy;float dir=gS.z;vec3 w=gO+(gS.w>.5?vec3(dir*q.x,q.y,0.):vec3(-dir*q.y,q.x,0.));w.z+=dir*(pull(gI)+.0007);
 vU=mix(gU.xy,gU.zw,vec2(position.x,1.-position.y));vC=gC;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`
uniform sampler2D sdf;varying vec2 vU;varying vec3 vC;varying float vD;void main(){float d=texture2D(sdf,vU).r,fw=fwidth(d),w=max(fw*.55,.02),e=.70-min(fw*.45,.13);float a=smoothstep(e-w,e+w,d)*vD;if(a<.02)discard;gl_FragColor=vec4(vC,a);}`})}var ff=null,k_=i=>{let t=i>>10&31,e=i&1023;return t?(1+e/1024)*2**(t-15):e*2**-24};async function pf(i){let t=await(await fetch(i)).arrayBuffer(),[e,n,s,r,a]=new Float32Array(t,0,8),o=e*n*s*4,l=new Uint16Array(t,32,o),c=new Uint8Array(t,32+o*2,o),h=(u,d)=>{let f=new $s(u,e,n,s);return f.type=d,f.format=Rn,f.minFilter=f.magFilter=sn,f.unpackAlignment=4,f.needsUpdate=!0,f};return de.lA.value=h(l,gn),de.lB.value=h(c,Sn),de.lN.value.set(e,n,s),de.lD.value=r,ff={x:e,y:n,z:s,d:r,a:l,r:c},a}var mf=(i,t,e,n)=>{let{x:s,y:r,z:a,d:o,a:l,r:c}=ff,h=Math.min(s-1,Math.round(Math.abs(i)/o)),u=Math.min(r-1,Math.round(t/o)),d=Math.max(0,Math.min(a-1,Math.round((ma-e-n*.12)/o))),f=((d*r+u)*s+h)*4,m=[0,1,2].map(S=>c[f+S]/127.5-1),_=Math.max(.001,Math.hypot(...m)),x=.5+.5*m[2]*n/_,g=1+2*_,y=(1-_)/(1+_),T=.4*(y+(1-y)*(g+1)*Math.max(x,.001)**g),M=[0,1,2].map(S=>k_(l[f+S])*T),A=M[0]*.42+M[1]*.42+M[2]*.16;return M.map(S=>S*.7+A*.3)},Mh=`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return vn(p)*.55+vn(p*2.1+3.)*.28+vn(p*4.3+7.)*.17;}`,Sh="varying vec2 vU;varying vec3 vP;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",bh=(i=0)=>new ke({defines:i?{ROSE:1}:{},uniforms:{...de},vertexShader:Sh,fragmentShader:`uniform float uT;varying vec2 vU;varying vec3 vP;${Mh}
vec3 drop(vec2 uv,float t,float s){uv*=s;vec2 g=vec2(1.,.32)*vec2(7.,7.);vec2 id=floor(uv*g);float r=h2(id+floor(vP.z*3.7)*.0);uv.y+=t*(.05+.09*h2(vec2(id.x,3.)));id=floor(uv*g);r=h2(id);vec2 q=fract(uv*g)-.5;q.x-=(r-.5)*.6;float d=smoothstep(.16,.02,length(q*vec2(1.,.55)));float tr=smoothstep(.07,.0,abs(q.x))*step(0.,q.y)*(1.-q.y*2.);return vec3(q*d*step(.45,r),(d+tr*.35)*step(.45,r));}
void main(){vec2 u=vU;
#ifdef ROSE
 vec2 c=(u-.5)*2.;float r=length(c),an=atan(c.y,c.x);if(r>1.)discard;float pet=abs(sin(an*6.));float lead=smoothstep(.05,.02,abs(r-.32))+smoothstep(.04,.015,abs(r-.94))+smoothstep(.09,.03,abs(sin(an*6.))*r)*step(.32,r)+smoothstep(.05,.02,abs(r-.7+pet*.1));
 vec3 hue=r<.3?vec3(.95,.62,.25):mix(vec3(.12,.24,.62),vec3(.62,.14,.16),step(.5,fract(an*6./6.2832+.25)));if(r>.72)hue=mix(vec3(.10,.38,.34),vec3(.8,.5,.18),step(.5,fract(an*12./6.2832)));
 vec3 col=hue*(.35+.5*vn(c*6.))*(.85+.15*sin(uT*.2));col*=1.-clamp(lead,0.,1.)*.94;gl_FragColor=vec4(col*1.1,1.);
#else
 float yy=u.y*1.62;if(u.y>.69&&length(vec2((u.x-.5)*2.,(yy-1.118)*2.))>1.)discard;
 vec3 a=drop(u,uT,1.),b=drop(u+3.3,uT*1.4,1.8);vec2 q=u+a.xy*.25+b.xy*.12;
 vec3 sky=mix(vec3(.030,.055,.115),vec3(.075,.115,.20),q.y);float cl=fb(q*vec2(3.,5.)+vec2(uT*.012,vP.z));sky*=.55+cl*.95;
 vec2 m=q-vec2(.62,.76);sky+=vec3(.42,.52,.70)*(exp(-dot(m,m)*26.)*.45+smoothstep(.075,.06,length(m*vec2(1.,1.5)))*.8);
 float tr=.26+.16*fb(vec2(q.x*7.+vP.z,1.))+.05*fb(vec2(q.x*40.,3.));sky=mix(sky,vec3(.008,.012,.016),smoothstep(.02,-.02,q.y-tr));
 float lamp=exp(-length((q-vec2(.25,.17))*vec2(1.,1.6))*18.);sky+=vec3(1.,.55,.2)*lamp*.9;
 sky+=vec3(.35,.45,.6)*(a.z+b.z)*.10;
 vec2 gd=abs(fract(u*vec2(3.,6.)+vec2(0.,.0))-.5);float l=smoothstep(.465,.475,gd.x)+smoothstep(.475,.482,gd.y);sky*=1.-clamp(l,0.,1.)*.93;
 float e=smoothstep(.0,.03,u.x)*smoothstep(1.,.97,u.x);gl_FragColor=vec4(sky*1.25*e,1.);
#endif
}`}),gf=()=>new ke({uniforms:{...de},transparent:!0,depthWrite:!1,blending:Ki,side:mn,vertexShader:Sh,fragmentShader:`uniform float uT;varying vec2 vU;varying vec3 vP;${Mh}
void main(){vec2 u=vU;float x=(u.x-.5)*2.;float n=fb(vec2(x*2.3+vP.z*5.,u.y*2.2-uT*1.7));float n2=fb(vec2(x*5.,u.y*4.-uT*2.9));float f=1.-u.y*1.25-abs(x)*(.75+u.y*.6)+(n-.42)*1.25+(n2-.5)*.35;f*=smoothstep(0.,.08,u.y);float a=smoothstep(.05,.55,f);vec3 c=mix(vec3(1.2,.16,.02),vec3(2.6,1.05,.22),smoothstep(.2,.6,f));c=mix(c,vec3(3.4,2.5,1.2),smoothstep(.6,1.,f));gl_FragColor=vec4(c*a,a);}`}),xf=()=>new ke({uniforms:{...de},transparent:!0,depthWrite:!1,blending:Ki,side:mn,vertexShader:Sh,fragmentShader:`uniform float uT;varying vec2 vU;varying vec3 vP;${Mh}
void main(){float a=smoothstep(0.,.25,vU.x)*smoothstep(1.,.75,vU.x)*pow(clamp(1.-vU.y,0.,1.),1.5);a*=.6+.5*vn(vec2(vU.x*9.+vP.z,uT*.05));gl_FragColor=vec4(vec3(.22,.33,.58)*a*.11,1.);}`}),_f=()=>new ke({uniforms:{...de,res:{value:1e3}},transparent:!0,depthWrite:!1,blending:Ki,vertexShader:"attribute vec4 c;uniform float res;varying vec3 vC;void main(){vec4 m=viewMatrix*vec4(position,1.);vC=c.rgb;gl_Position=projectionMatrix*m;gl_PointSize=min(c.a*res/-m.z,420.);}",fragmentShader:"varying vec3 vC;void main(){float d=length(gl_PointCoord-.5)*2.;float a=max(0.,1.-d);gl_FragColor=vec4(vC*a*a*a,1.);}"}),vf=()=>new ke({uniforms:{...de,res:{value:1e3}},transparent:!0,depthWrite:!1,blending:Ki,vertexShader:"uniform float uT,res;varying float vA;void main(){vec3 b=vec3(9.,4.,9.);vec3 p=position*b+vec3(sin(uT*.11+position.y*40.)*.4,uT*.018*(position.x+.3),cos(uT*.09+position.x*50.)*.4);p=mod(p-cameraPosition,b)-b*.5+cameraPosition;vec4 m=viewMatrix*vec4(p,1.);float d=-m.z;vA=smoothstep(.3,1.2,d)*smoothstep(4.5,2.,d)*(.4+.6*sin(uT*.7+position.z*90.));gl_Position=projectionMatrix*m;gl_PointSize=clamp(.006*res/max(d,.1),1.,7.);}",fragmentShader:"varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.,.72,.42)*max(0.,1.-d)*max(vA,0.)*.32,1.);}"});var Th=be,Ll=V,Ke=class{constructor(){this.p=[],this.n=[],this.u=[],this.a=[],this.i=[],this.r=Cn(5)}quad(t,e,n,s,r,a,o){let l=this.p.length/3;this.p.push(...t,...e,...n,...s);for(let f=0;f<4;f++)this.n.push(...r);this.u.push(...a);let c=Array.isArray(o)?o:[o,o,o,o];this.a.push(...c);let h=e.map((f,m)=>f-t[m]),u=n.map((f,m)=>f-t[m]);(h[1]*u[2]-h[2]*u[1])*r[0]+(h[2]*u[0]-h[0]*u[2])*r[1]+(h[0]*u[1]-h[1]*u[0])*r[2]>=0?this.i.push(l,l+1,l+2,l,l+2,l+3):this.i.push(l,l+2,l+1,l,l+3,l+2)}box(t,e,n,s,r,a,o=1,l=1){let c=Array.isArray(o)?o:[o,o,o,o,o,o],h=this.r(),u=this.r(),d=[s,r,a],f=[t,e,n],m=s>=r&&s>=a?0:r>=a?1:2;for(let _=0;_<3;_++)for(let x of[1,-1]){let g=c[_*2+(x<0?1:0)];if(g<0)continue;let y=(_+1)%3,T=(_+2)%3,M=(N,C)=>{let I=[0,0,0];return I[_]=f[_]+x*d[_]/2,I[y]=f[y]+N*d[y]/2,I[T]=f[T]+C*d[T]/2,I},A=[0,0,0];A[_]=x;let S=x>0?[M(-1,-1),M(1,-1),M(1,1),M(-1,1)]:[M(-1,1),M(1,1),M(1,-1),M(-1,-1)],p=m===T?T:y,E=p===y?T:y;this.quad(...S,A,S.flatMap(N=>[(N[p]-f[p])*.55*l+h,(N[E]-f[E])*l*.8+u]),g)}}add(t,e,n=1,s=1){t=(t.index,t);let r=this.p.length/3,a=t.attributes.position,o=t.attributes.normal,l=t.attributes.uv,c=new Ll,h=new re().getNormalMatrix(e);for(let u=0;u<a.count;u++)c.fromBufferAttribute(a,u).applyMatrix4(e),this.p.push(c.x,c.y,c.z),c.fromBufferAttribute(o,u).applyMatrix3(h).normalize(),this.n.push(c.x,c.y,c.z),this.u.push(l?l.getX(u)*s:0,l?l.getY(u)*s:0),this.a.push(n);if(t.index)for(let u of t.index.array)this.i.push(r+u);else for(let u=0;u<a.count;u++)this.i.push(r+u);return this}geo(){let t=new Ve;return t.setAttribute("position",new ue(this.p,3)),t.setAttribute("normal",new ue(this.n,3)),t.setAttribute("uv",new ue(this.u,2)),t.setAttribute("ao",new ue(this.a,1)),t.setIndex(this.i),t}mesh(t,e=0){let n=new Ee(this.geo(),t);return n.renderOrder=e,n.matrixAutoUpdate=!1,n.frustumCulled=!1,n}},Qt=(i,t,e,n=0,s=0,r=0,a=1,o=a,l=a)=>new Th().compose(new Ll(i,t,e),new qn().setFromEuler(new ni(n,s,r)),new Ll(a,o,l));function Fi(i,t,e,n,s=3){let r=new si,a=i/2-n,o=t/2-n;r.absarc(a,o,n,0,Math.PI/2),r.absarc(-a,o,n,Math.PI/2,Math.PI),r.absarc(-a,-o,n,Math.PI,Math.PI*1.5),r.absarc(a,-o,n,Math.PI*1.5,Math.PI*2);let l=new pi(r,{depth:Math.max(.001,e-2*n),bevelEnabled:!0,bevelSize:0,bevelThickness:n,bevelOffset:0,bevelSegments:s,curveSegments:4});return l.translate(0,0,-(e-2*n)/2),l}var ai=(i,t)=>new $r(i.map(e=>new Rt(...e)),t);function H_(i,t){for(let e of i.children.slice()){if(!e.isMesh||e.isInstancedMesh||!e.geometry.index||e.geometry.index.count<4e3||e.matrixAutoUpdate||!e.geometry.attributes.ao)continue;let n=e.geometry.index.array,s=e.geometry.attributes.position.array,r=new Map;for(let a=0;a<n.length;a+=3){let o=n[a]*3,l=n[a+1]*3,c=n[a+2]*3,h=(s[o]+s[l]+s[c])/3,u=(s[o+2]+s[l+2]+s[c+2])/3,d=Math.max(s[o+2],s[l+2],s[c+2])-Math.min(s[o+2],s[l+2],s[c+2]),f=h<-2.6?-1:h>2.6?1:0,m=d>8?-99:Math.floor(-u/3.3),_=d>8?"g":f+"|"+(f?m:m>>1),x=r.get(_);x||r.set(_,x={l:d>8?0:f,k:m,i:[]}),x.i.push(n[a],n[a+1],n[a+2])}i.remove(e);for(let a of r.values()){let o=new Ve;for(let u in e.geometry.attributes)o.setAttribute(u,e.geometry.attributes[u]);o.setIndex(a.i);let l=new Yn,c=new Ll;for(let u of a.i)l.expandByPoint(c.fromArray(s,u*3));o.boundingBox=l,o.boundingSphere=l.getBoundingSphere(new pn);let h=new Ee(o,e.material);h.matrixAutoUpdate=!1,h.renderOrder=e.renderOrder,h.userData={l:a.l,k:a.k},i.add(h),t.push(h)}}}function un(i,t,e){let n=t*3.3,s=ma,r=-n-$d,a=s-r,o=(s+r)/2;de.uA.value=t,de.uZE.value=r;let l=new Ke,c=new Ke,h=new Ke,u=new Ke,d=new Ke,f=new Ke,m=new Ke,_=new Ke,x=new Ke,g=new Ke,y=[],T=(F,W,P,ht)=>y.push([Math.min(F,W),Math.max(F,W),Math.min(P,ht),Math.max(P,ht)]);_.quad([-5.9,0,s],[5.9,0,s],[5.9,0,r],[-5.9,0,r],[0,1,0],[0,0,5.9*2/1.7,0,5.9*2/1.7,a/1.7,0,a/1.7],1);let M=new Ke;{let W=s-1.1,P=r+4.3;M.quad([-.95,.008,W],[.95,.008,W],[.95,.008,P],[-.95,.008,P],[0,1,0],[0,0,1,0,1,(W-P)/3.8,0,(W-P)/3.8],1)}let A=[.3,.3,.75,.3,1,1];for(let F=0;F<=t;F++)for(let W of[-1,1]){let P=-F*3.3,ht=W*(2.8+2.5/2),it=F===0,ut=F===t;l.box(ht,En/2,P,2.5,En,.05,[1,1,1,1,.34,.34]);for(let v of[1,-1]){let U=it&&v>0||ut&&v<0,ot=P+v*(.66/4+.0125),Y=.66/2-.025;if(U){l.box(ht,En/2,ot,2.5,En,Y);for(let pt=0;pt<2;pt++)for(let[_t,rt]of[[.62,.8],[1.75,1.2]]){let ct=W*(2.8+.65+pt*1.2),vt=P+v*(.66/2+.008);c.box(ct,_t,vt,1.02,rt,.016),l.box(ct,_t,vt+v*.012,.86,rt-.16,.02)}continue}for(let pt=0;pt<3;pt++)l.box(W*(2.8+.03+pt*(2.5-.06)/2),En/2,ot,pt===1?.05:.06,En,Y,[.6,.6,1,1,1,1]);for(let pt=0;pt<=7;pt++)for(let _t=0;_t<2;_t++)l.box(W*(2.8+.03+(_t+.5)*(2.5-.06)/2),.15+pt*.355+.025/2,ot,1.25-.08,.025,Y-.012,[-1,-1,.62,.36,1,1]);l.box(ht,.15/2,P+v*(.66/2-.012),2.5,.15,.05),c.box(ht,.035,P+v*(.66/2+.012),2.5+.03,.07,.03)}c.box(ht,En+.045,P,2.5+.06,.09,.66+.07),l.box(ht,En+.115,P,2.5+.12,.05,.66+.13),c.box(ht,En+.155,P,2.5+.16,.03,.66+.17);let w=W*(2.8-.012);c.box(w,.09,P,.05,.18,.66+.03),c.box(w,1.45,P,.03,2.3,.66-.02,[1,1,1,1,.8,.8]),l.box(w-W*.018,.85,P,.02,1.1,.66-.2),l.box(w-W*.018,2.02,P,.02,.98,.66-.2);for(let[v,U]of[[.85,1.1],[2.02,.98]])for(let ot of[-1,1])h.box(w-W*.03,v,P+ot*(.66/2-.115),.008,U-.02,.012),h.box(w-W*.03,v+ot*(U/2-.012),P,.008,.012,.66-.23);l.box(W*(2.8-.03),(En+.17+He)/2,P,.22,He-En-.17,.3),T(W*(2.8-.06),W*(2.8+2.5+.02),P-.66/2-.02,P+.66/2+.02)}for(let F of[-1,1]){d.quad([F*5.9,0,F>0?s:r],[F*5.9,0,F>0?r:s],[F*5.9,He,F>0?r:s],[F*5.9,He,F>0?s:r],[-F,0,0],[0,0,a/1.1,0,a/1.1,He/1.1,0,He/1.1],[.6,.6,.8,.8]),c.box(F*(5.9-.03),.5,o,.06,1,a,[1,1,1,1,1,1]),l.box(F*(5.9-.05),1.02,o,.1,.05,a),c.box(F*(5.9-.05),.08,o,.1,.16,a);for(let W of[[0,s],[r,-n]])for(let P=W[0]+.4;P<W[1]-.3;P+=.8)l.box(F*(5.9-.066),.55,P+.1,.015,.66,.6);for(let W=0;W<t;W++){let P=-(W+.5)*3.3,ht=F*(5.9-.27);l.box(ht,.22,P,.54,.44,3.3-.66-.02,[1,1,1,1,.4,.4]),f.add(Fi(.5,.1,3.3-.66-.1,.04),Qt(ht,.49,P),1,1),T(F*(5.9-.56),F*5.9,P-3.3/2,P+3.3/2)}}for(let[F,W]of[[s,-1],[r,1]]){let P=(ht,it,ut,w)=>ut.quad([-W*5.9,ht,F],[W*5.9,ht,F],[W*5.9,it,F],[-W*5.9,it,F],[0,0,W],[0,0,5.9*2/w,0,5.9*2/w,(it-ht)/w,0,(it-ht)/w],.95);P(0,He,d,1.1),P(He,8.6,d,1.1),c.box(0,.5,F+W*.03,5.9*2,1,.06),l.box(0,1.02,F+W*.05,5.9*2,.05,.1),l.box(0,He+.02,F+W*.12,5.9*2,.3,.24),c.box(0,He+.2,F+W*.15,5.9*2,.05,.3)}let S=2.8-.12;for(let F of[-1,1]){g.box(F*(S+5.9)/2,He+.05,o,5.9-S,.1,a,[1,1,.5,1,1,1]),l.box(F*(S-0),He+.06,o,.1,.26,a),c.box(F*(S-.05),He+.17,o,.14,.05,a),c.box(F*(S-.05),He-.05,o,.13,.035,a),x.box(F*(S-.055),He+.06,o,.012,.02,a);for(let P=s-3.3/2;P>r;P-=3.3)l.box(F*(S+5.9)/2,He-.05,P,5.9-S,.12,.16,.8);c.box(F*(S+.02),He+1.02,o,.09,.055,a),l.box(F*(S+.02),He+.24,o,.07,.05,a);let W=F*4.75;m.quad([W,He+.1,F>0?s:r],[W,He+.1,F>0?r:s],[W,Ui,F>0?r:s],[W,Ui,F>0?s:r],[-F,0,0],[0,0,a/2.6,0,a/2.6,1.6,0,1.6],[.7,.7,.45,.45]),g.box(F*(2.8+1.1),Ui+.03,o,2.4,.06,a,[1,1,1,.45,1,1]),l.box(F*(2.8-.02),Ui+.12,o,.3,.3,a),c.box(F*(2.8-.1),Ui+.29,o,.34,.06,a),x.box(F*(2.8-.175),Ui+.12,o,.012,.03,a)}let p=ai([[.11,0],[.11,.06],[.085,.1],[.07,.16],[.066,1.3],[.062,1.95],[.085,2],[.075,2.04],[.12,2.13],[.12,2.2]],14),E=new si;{let F=3.3-0,W=.62;E.moveTo(-F/2,0),E.lineTo(-F/2+.1,0),E.absellipse(0,0,F/2-.1,.5,Math.PI,0,!0),E.lineTo(F/2,0),E.lineTo(F/2,W),E.lineTo(-F/2,W)}let N=new pi(E,{depth:.12,bevelEnabled:!1,curveSegments:18});for(let F of[-1,1])for(let W=Math.floor(s/3.3)*3.3;W>r-.01;W-=3.3)c.add(p,Qt(F*(2.8-.03),He+.2,W),1,1.5),x.add(new kn(.082,.012,6,14),Qt(F*(2.8-.03),He+.37,W,Math.PI/2)),W-3.3>r-.6&&l.add(N,Qt(F*(2.8-.03)-.06,Ui-.62,W-3.3/2,0,Math.PI/2),1,.6);{let F=2.8-.05,W=2.35,P=Ui+.3,ht=26,it=1,ut=new Ke;for(let U=0;U<ht;U++){let ot=Math.PI*U/ht,Y=Math.PI*(U+1)/ht,pt=[Math.cos(ot)*F,P+Math.sin(ot)*W],_t=[Math.cos(Y)*F,P+Math.sin(Y)*W],rt=(ot+Y)/2,ct=[-Math.cos(rt),-Math.sin(rt),0],vt=Ot=>Ot/ht*6;ut.quad([pt[0],pt[1],s],[_t[0],_t[1],s],[_t[0],_t[1],r],[pt[0],pt[1],r],ct,[0,vt(U),0,vt(U+1),a/3.3*2,vt(U+1),a/3.3*2,vt(U)],1)}i.add(ut.mesh($e({map:sf(),side:mn,gloss:20,spec:.1,tint:[1.25,1.2,1.1]})));let w=new si;w.absellipse(0,0,F+.05,W+.05,0,Math.PI,!1),w.lineTo(-F+.14,0),w.absellipse(0,0,F-.14,W-.14,Math.PI,0,!0);let v=new pi(w,{depth:.2,bevelEnabled:!1,curveSegments:26});for(let U=Math.floor(s/3.3)*3.3;U>r;U-=3.3)c.add(v,Qt(0,P,U-.1),1,.7)}let C=bh(),I=1.15,H=1.86,D=new Ke,G=new si;G.moveTo(-I/2-.09,0),G.lineTo(-I/2-.09,1.29),G.absellipse(0,1.29,I/2+.09,.57+.09,Math.PI,0,!0),G.lineTo(I/2+.09,0),G.lineTo(I/2,0),G.lineTo(I/2,1.29),G.absellipse(0,1.29,I/2,.57,0,Math.PI,!1),G.lineTo(-I/2,0);let k=new pi(G,{depth:.1,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:16}),Z=new Ke;for(let F of[-1,1])for(let W=0;W<t;W++){let P=-(W+.5)*3.3,ht=F*(5.9-.02),it=1.07;D.quad([ht,it,P+F*I/2],[ht,it,P-F*I/2],[ht,it+H,P-F*I/2],[ht,it+H,P+F*I/2],[-F,0,0],[0,0,1,0,1,1,0,1],1),c.add(k,Qt(F*(5.9+0),it,P,0,-F*Math.PI/2),1,.6),c.box(F*(5.9-.09),it-.03,P,.2,.05,I+.3),Z.quad([ht-F*.1,2.6,P+.5],[ht-F*.1,2.6,P-.5],[ht-F*1.9,.05,P-.75],[ht-F*1.9,.05,P+.75],[0,1,0],[0,0,1,0,1,1,0,1],1)}i.add(D.mesh(C));let q=Z.mesh(xf());q.renderOrder=5,i.add(q);{let F=new Ee(new Un(2.7,2.7),bh(1));F.position.set(0,5.95,r+.03),i.add(F),c.add(new kn(1.38,.09,8,48),Qt(0,5.95,r+.05),1,3),x.add(new kn(1.29,.02,6,48),Qt(0,5.95,r+.1))}let tt=[],O=[],K=null,at=ai([[0,0],[.03,.01],[.04,.035],[.018,.04],[.018,.12],[0,.12]],8);for(let F=-1;F<=Math.floor(t/2);F++){let W=-(F+.5)*2*3.3;if(W<r+1||W>s-1)continue;let P=4.35;h.add(new on(.012,.012,8-P-.2,6),Qt(0,(8+P)/2,W)),h.add(new kn(.62,.022,8,40),Qt(0,P-.02,W,Math.PI/2)),h.add(new kn(.34,.014,6,28),Qt(0,P+.28,W,Math.PI/2)),h.add(ai([[0,-.3],[.03,-.27],[.075,-.2],[.05,-.12],[.03,-.05],[.05,.05],[.09,.12],[.05,.2],[.03,.4],[0,.45]],14),Qt(0,P,W));for(let ht=0;ht<10;ht++){let it=ht*Math.PI/5,ut=[Math.cos(it)*.62,Math.sin(it)*.62];h.add(new on(.008,.008,.6,5),Qt(ut[0]/2,P-.05,W+ut[1]/2,0,-it,Math.PI/2)),h.add(at,Qt(ut[0],P,W+ut[1])),tt.push([ut[0],P+.155,W+ut[1],.032,1.7])}for(let ht=0;ht<5;ht++){let it=ht*Math.PI/2.5+.3;h.add(at,Qt(Math.cos(it)*.34,P+.29,W+Math.sin(it)*.34)),tt.push([Math.cos(it)*.34,P+.44,W+Math.sin(it)*.34,.028,1.7]),h.add(new on(.006,.006,.34,5),Qt(Math.cos(it)*.17,P+.28,W+Math.sin(it)*.17,0,-it,Math.PI/2))}O.push([0,P+.1,W,.62,.34,.13,1.9])}for(let F of[-1,1])for(let W=-1;W<=t;W++){let P=-(W+.5)*3.3,ht=F*4.05,it=2.42;h.add(new on(.007,.007,.42,5),Qt(ht,2.8,P)),h.add(ai([[0,.17],[.035,.16],[.05,.13],[.125,.09],[.13,.075],[.05,.075]],16),Qt(ht,it,P)),h.add(new kn(.1,.008,6,20),Qt(ht,it-.005,P,Math.PI/2)),tt.push([ht,it,P,.085,1]),O.push([ht,it,P,.42,.21,.07,.75])}{let F=new mi(1,10,7),W=new js(F,vh([1,.62,.27],3.1),tt.length);tt.forEach((P,ht)=>W.setMatrixAt(ht,Qt(P[0],P[1],P[2],0,0,0,P[3],P[3]*P[4],P[3]))),W.frustumCulled=!1,i.add(W)}{let F=ai([[.022,0],[.022,.05],[.012,.09],[.028,.22],[.03,.3],[.014,.46],[.011,.6],[.022,.68],[.022,.74]],6),W=s-.1,P=.19,ht=Math.floor((a-.2)/P),it=new Float32Array(F.attributes.position.count).fill(1);F.setAttribute("ao",new fn(it,1)),un.bal=[];for(let ut of[-1,1])for(let w=0;w<ht;w+=35){let v=Math.min(35,ht-w),U=new js(F,null,v);for(let ot=0;ot<v;ot++)U.setMatrixAt(ot,Qt(ut*(S+.02),He+.255,W-(w+ot)*P));U.computeBoundingSphere(),U.userData={l:ut,k:-99},i.add(U),un.bal.push(U)}}let st=r;{u.box(-1,.65,st+.22,.36,1.3,.44),u.box(1,.65,st+.22,.36,1.3,.44),u.box(0,1.2,st+.22,1.7,.24,.4),u.box(0,1.36,st+.27,2.66,.09,.6),u.box(0,1.29,st+.25,2.5,.05,.52),u.box(0,.04,st+.62,2.8,.08,1.1),l.box(0,2.2,st+.1,2.5,1.62,.2);for(let P of[-1,1])u.box(P*1,1.05,st+.45,.26,.08,.03),x.add(new kn(.07,.014,6,20),Qt(P*1,.72,st+.455)),c.box(P*1.36,2.2,st+.14,.2,1.62,.28);c.box(0,3,st+.16,3,.08,.36);let F=new Ke;F.box(0,.6,st+.06,1.64,1,.02,1),F.box(-.8,.6,st+.2,.02,1,.36),F.box(.8,.6,st+.2,.02,1,.36),i.add(F.mesh($e({map:dr(40,26,20,.5,41)})));for(let P=0;P<5;P++)l.add(new on(.045+.012*(P%2),.05,.85-.1*(P%3),9),Qt((P-2)*.09,.14+P%2*.085,st+.24+P%3*.05,.1*(P-2),.25*(P-2),Math.PI/2),.5);for(let P of[-1,1])h.box(P*.42,.2,st+.45,.03,.25,.03),h.add(new mi(.035,10,8),Qt(P*.42,.35,st+.45));h.box(0,.13,st+.45,.9,.02,.02);let W=gf();for(let P=0;P<4;P++){let ht=new Ee(new Un(1.05-.12*P,.85-.05*P),W);ht.position.set((P%2-.5)*.1,.5,st+.18+P*.07),ht.rotation.y=(P-1.5)*.13,ht.renderOrder=6,i.add(ht)}O.push([0,.45,st+.5,.9,.32,.07,2.3]),T(-1.4,1.4,st,st+1)}let bt=(F,W,P,ht,it,ut,w)=>{let v=new Ee(new Un(ut,w),null);v.geometry.setAttribute("ao",new fn(new Float32Array(4).fill(1),1)),v.material=$e({map:af(F),gloss:30,spec:.06,tint:[1.15,1.1,1]}),v.position.set(W,P,ht),v.rotation.y=it,i.add(v);let ot=new Th().makeRotationY(it).setPosition(W,P,ht);for(let Y of[-1,1])x.add(Fi(.075,w+.15,.05,.018),ot.clone().multiply(Qt(Y*(ut/2+.035),0,0))),x.add(Fi(ut+.15,.075,.05,.018),ot.clone().multiply(Qt(0,Y*(w/2+.035),0)))};bt(0,0,2.24,st+.24,0,1.7,1.1),bt(1,-3.6,1.95,st+.05,0,1.3,.95),bt(2,3.6,1.95,st+.05,0,1.3,.95),bt(3,5.9-.05,1.95,3.4,-Math.PI/2,1.5,1.05),bt(2,-5.9+.05,1.95,3.4,Math.PI/2,1.5,1.05),bt(1,5.9-.05,1.95,r+3.2,-Math.PI/2,1.5,1.05),bt(0,-5.9+.05,1.95,r+3.2,Math.PI/2,1.5,1.05);let nt=$e({map:nf()});((F,W,P,ht,it)=>{let ut=new Ee(new Un(P,ht),nt);ut.geometry.setAttribute("ao",new fn(new Float32Array(4).fill(1),1)),ut.rotation.set(-Math.PI/2,0,it),ut.position.set(F,.012,W),i.add(ut)})(0,r+2.55,4.2,3,0);let yt=(F,W,P)=>{let ht=new Th().makeRotationY(P).setPosition(F,0,W),it=(ut,w,v=f)=>v.add(ut,ht.clone().multiply(w),1,1.4);it(Fi(.66,.2,.66,.07),Qt(0,.38,.03)),it(Fi(.6,.13,.58,.06),Qt(0,.5,.06)),it(Fi(.74,.72,.18,.085),Qt(0,.82,-.31,-.16)),it(Fi(.17,.34,.7,.08),Qt(-.38,.52,.02)),it(Fi(.17,.34,.7,.08),Qt(.38,.52,.02));for(let ut of[-1,1]){it(Fi(.13,.4,.24,.06),Qt(ut*.36,.95,-.25,-.1,-ut*.3));for(let w of[-1,1])it(new on(.03,.018,.28,8),Qt(ut*.28,.14,w*.27),c)}for(let ut=0;ut<3;ut++)for(let w=0;w<3;w++)it(new mi(.013,6,5),Qt((ut-1)*.19,.72+w*.15,-.225-w*.024),h);T(F-.42,F+.42,W-.42,W+.42)};yt(-1.55,r+2.7,2.6),yt(1.55,r+2.7,-2.6);let Nt=(F,W,P,ht)=>{c.add(ai([[0,ht],[P,ht],[P+.012,ht-.012],[P,ht-.03],[.05,ht-.04],[.03,ht-.12],[.05,ht*.5],[.028,ht*.3],[.05,.08],[.2,.03],[.21,0]],24),Qt(F,0,W)),T(F-P,F+P,W-P,W+P)},mt=(F,W,P)=>{h.add(ai([[.075,0],[.075,.012],[.02,.03],[.012,.06],[.012,.3],[0,.3]],16),Qt(F,W,P));let ht=new Ee(ai([[.05,.42],[.12,.26],[.125,.255]],22),vh([.95,.55,.22],1.5));ht.material.side=mn,ht.position.set(F,W,P),i.add(ht),O.push([F,W+.3,P,.34,.18,.06,.8])};Nt(0,r+3.35,.3,.6),mt(.05,.6,r+3.3);let St=2.15,te=3.1;l.box(St,.5,te,.62,1,2),c.box(St,1.03,te,.76,.06,2.14),c.box(St,.06,te,.68,.12,2.06);for(let F=0;F<3;F++)c.box(St-.318,.53,te-.64+F*.64,.02,.74,.54),l.box(St-.332,.53,te-.64+F*.64,.02,.58,.38);T(St-.4,St+.4,te-1.1,te+1.1),mt(St+.08,1.06,te+.72),h.add(ai([[0,.065],[.012,.06],[.05,.045],[.058,.015],[.065,0]],16),Qt(St-.12,1.06,te-.75)),h.add(new mi(.01,8,6),Qt(St-.12,1.13,te-.75));let Gt={x:1.35,z:1};{let F=St-.05,W=1.15;Gt.x=F,Gt.z=W;for(let P of[-1,1]){c.box(F+P*.27,.62,W,.035,.95,.5);for(let ht of[-1,1])h.add(new kn(.055,.014,6,16),Qt(F+P*.27,.07,W+ht*.17,0,Math.PI/2));h.add(new on(.012,.012,.42,8),Qt(F+P*.29,1.05,W,Math.PI/2))}for(let P of[.2,.55,.9])l.box(F,P,W,.52,.025,.46),l.box(F,P+.045,W+.225,.52,.07,.015);T(F-.33,F+.33,W-.28,W+.28)}{c.add(ai([[.22,0],[.22,.04],[.05,.09],[.035,.3],[.06,.45],[.03,.62],[0,.62]],20),Qt(-2,0,3.3)),h.add(new kn(.33,.014,8,40),Qt(-2,.98,3.3,0,.4,.41));let P=new mi(.3,30,20);P.setAttribute("ao",new fn(new Float32Array(P.attributes.position.count).fill(1),1));let ht=document.createElement("canvas");ht.width=512,ht.height=256;let it=ht.getContext("2d"),ut=Cn(8);it.fillStyle="#8fa392",it.fillRect(0,0,512,256),it.strokeStyle="#5d6f5c55";for(let U=0;U<=24;U++)it.beginPath(),it.moveTo(U*21.3,0),it.lineTo(U*21.3,256),it.stroke();for(let U=0;U<12;U++)it.beginPath(),it.moveTo(0,U*21.3),it.lineTo(512,U*21.3),it.stroke();let w=(U,ot,Y,pt,_t)=>{for(let rt=0;rt<_t;rt++)it.fillStyle=["#c9a765","#b98f52","#a9834a"][rt%3],it.beginPath(),it.ellipse(U+(ut()-.5)*Y,ot+(ut()-.5)*pt,6+ut()*Y*.2,5+ut()*pt*.16,ut()*3,0,7),it.fill()};w(120,75,80,60,40),w(160,155,42,80,34),w(265,125,56,84,44),w(270,68,56,34,26),w(370,75,130,60,60),w(430,165,44,28,18);let v=new Ee(P,$e({map:Pn(ht),gloss:60,spec:.3}));v.position.set(-2,.98,3.3),v.rotation.z=.41,i.add(v),un.globe=v,T(-2-.34,-2+.34,3.3-.34,3.3+.34)}let Yt=[];{let W=s-.32;l.box(-2.35,.22,W,.5,.44,.34),l.box(-2.35,1.05,W,.38,1.25,.27),l.box(-2.35,1.92,W,.5,.52,.32),c.box(-2.35,1.66,W,.54,.05,.36),c.box(-2.35,2.2,W,.58,.06,.38),c.add(new on(.25,.25,.3,24,1,!1,0,Math.PI),Qt(-2.35,2.22,W,Math.PI/2,Math.PI/2,0),1,1);let P=new Ee(new kr(.2,32),$e({map:of(),gloss:40,spec:.2}));P.geometry.setAttribute("ao",new fn(new Float32Array(P.geometry.attributes.position.count).fill(1),1)),P.position.set(-2.35,1.92,W-.165),P.rotation.y=Math.PI,i.add(P);let ht=new Ks({color:656899});for(let[ut,w]of[[.014,.1],[.009,.155],[.02,0]]){if(!w)continue;let v=new Nn(ut,w,.004);v.translate(0,w/2-.015,0);let U=new Ee(v,ht);U.position.set(-2.35,1.92,W-.172),U.rotation.y=Math.PI,i.add(U),Yt.push(U)}let it=new Ke;it.add(new on(.006,.006,.7,6),Qt(0,-.35,0)),it.add(new on(.075,.075,.02,24),Qt(0,-.72,0,Math.PI/2)),un.pend=it,un.pendPos=[-2.35,1.6,W-.15],T(-2.35-.28,-2.35+.28,W-.2,W+.3),c.box(-2.35,1.05,W-.139,.27,1.1,.006)}{let F=s-.05;for(let W of[-1,1]){l.box(W*.52,1.2,F,1.02,2.4,.08);for(let[P,ht]of[[.6,.8],[1.7,1.1]])c.box(W*.52,P,F-.045,.78,ht,.02),l.box(W*.52,P,F-.06,.6,ht-.18,.02);h.add(new mi(.035,12,10),Qt(W*.1,1.12,F-.1))}for(let W of[-1,1])c.box(W*1.13,1.25,F-.02,.2,2.5,.18);c.box(0,2.55,F-.02,2.5,.2,.2),c.box(0,2.68,F-.03,2.7,.06,.28)}for(let F=1;F<t;F+=3)for(let W of[-1,1]){let P=-F*3.3-.66/2-.02,ht=W*(2.8+2.5*.5);h.add(new on(.012,.012,2.5-.1,8),Qt(ht,2.47,P-.04,0,0,Math.PI/2));let it=Qt(W*(2.8+2.5-.42),0,P-.05,.13);for(let ut of[-1,1])c.add(new Nn(.035,2.5,.06),it.clone().multiply(Qt(ut*.19,1.25,-.32)),1,1);for(let ut=0;ut<8;ut++)c.add(new Nn(.36,.022,.08),it.clone().multiply(Qt(0,.25+ut*.29,-.32)),1,1);T(W*(2.8+2.5-.65),W*(2.8+2.5-.2),P,P-.42)}{let F=new Ke,W=Cn(4);for(let[P,ht]of[[-4.9,1.1],[4.9,1.1],[-4.9,r+.9],[4.9,r+.9],[-4.9,5.6],[4.9,5.6]]){h.add(ai([[.12,0],[.16,.04],[.2,.2],[.22,.34],[.24,.36],[.2,.36]],18),Qt(P,0,ht));for(let it=0;it<34;it++){let ut=W()*6.28,w=.45+W()*.5,v=.035+W()*.02,U=.5+W()*.8,ot=[0,.34,0],Y=null;for(let pt=0;pt<=6;pt++){let _t=pt/6,rt=w*Math.sin(_t*U*1.2)*.75,ct=.34+w*(Math.sin(_t*2.1)*.75),vt=v*(1-_t*.9)*(_t<.1?.4:1)*1.6,Ot=P+Math.cos(ut)*rt,L=ht+Math.sin(ut)*rt,lt=-Math.sin(ut)*vt,gt=Math.cos(ut)*vt;Y&&F.quad([Y[0]-Y[3],Y[1],Y[2]-Y[4]],[Y[0]+Y[3],Y[1],Y[2]+Y[4]],[Ot+lt,ct,L+gt],[Ot-lt,ct,L-gt],[0,1,0],[0,0,1,0,1,1,0,1],.4+_t*.6),Y=[Ot,ct,L,lt,gt]}}T(P-.25,P+.25,ht-.25,ht+.25)}i.add(F.mesh($e({map:dr(46,82,34,.35,51),side:mn,gloss:12,spec:.1})))}let ie=lf(e.map(F=>({a:F.nome,b:F.sub}))),R=new Ke,Q=(F,W,P,ht,it,ut)=>R.quad(F,W,P,ht,it,[ut[0],ut[1],ut[2],ut[1],ut[2],ut[3],ut[0],ut[3]],1);e.forEach((F,W)=>{let P=F.s,ht=-(F.k+.5)*3.3,it=ie.uv(W);{let v=P*(2.8-.95),U=2.64;l.box(v,U,ht,1.5+.04,.3+.04,.035);for(let ot of[-1,1]){let Y=ht+ot*.019;Q([v-ot*1.5/2,U-.3/2,Y],[v+ot*1.5/2,U-.3/2,Y],[v+ot*1.5/2,U+.3/2,Y],[v-ot*1.5/2,U+.3/2,Y],[0,0,ot],it),h.add(new on(.006,.006,.4,5),Qt(v+ot*.5,U+.3,ht))}h.add(new on(.012,.012,1.5,8),Qt(v+P*.1,U+.46,ht,0,0,Math.PI/2))}});let j=[R.mesh($e({map:ie.t,gloss:50,spec:.25,tint:[1.8,1.72,1.56]}))];j[0].userData.alt=.3,i.add(j[0]);let dt=cf(e.flatMap(F=>F.placas)),ft=new Ke,kt=0;e.forEach(F=>{F.faces.forEach((W,P)=>{for(let ht=0;ht<2;ht++){let it=dt.uv(kt++),ut=W.x0+W.dir*(ht*1.25+1.25/2-.02),w=En+.045,v=W.z+W.dir*.04,U=.62,ot=.0875,Y=W.dir;ft.quad([ut-Y*U/2,w-ot/2,v],[ut+Y*U/2,w-ot/2,v],[ut+Y*U/2,w+ot/2,v],[ut-Y*U/2,w+ot/2,v],[0,0,Y],[it[0],it[1],it[2],it[1],it[2],it[3],it[0],it[3]],1)}})}),j.push(ft.mesh($e({map:dt.t,gloss:40,spec:.4,tint:[1.1,1.1,1.1]}))),j[1].userData.alt=.0875,i.add(j[1]);let Ct=_h([50,27,17],[92,54,33],1),jt=_h([72,41,25],[128,80,49],21),ae=$e({map:Ct,gloss:34,spec:.16,refl:.35,lod:3.5}),pe=$e({map:jt,gloss:42,spec:.2,refl:.4,lod:3.5}),z=dr(214,164,84,.06,3);i.add(l.mesh(ae),c.mesh(pe),h.mesh($e({map:z,metal:1,gloss:60,spec:.5,lod:2.2})),x.mesh($e({map:z,metal:.8,gloss:30,spec:.5,lod:4})),u.mesh($e({map:jd(),gloss:80,spec:.3,refl:.8,lod:2.5})),d.mesh($e({map:Qd(),gloss:10,spec:.05}),1),f.mesh($e({map:dr(112,34,24,.16,61),gloss:26,spec:.28})),m.mesh($e({map:rf(),gloss:18,spec:.08}),1),g.mesh($e({map:dr(168,136,98,.06,71)})),_.mesh($e({map:Kd(),floor:1,gloss:70,spec:.32,refl:1.1,lod:2.6}),1),M.mesh($e({map:tf(),floor:1})));let Pe=[...un.bal];H_(i,Pe);for(let F of un.bal)F.material=pe;{let F=un.pend.mesh($e({map:z,metal:1,gloss:60,spec:.5,lod:2}));F.matrixAutoUpdate=!0,F.position.set(...un.pendPos),i.add(F),un.pend=F}{let F=new Ve;F.setAttribute("position",new ue(O.flatMap(ut=>ut.slice(0,3)),3)),F.setAttribute("c",new ue(O.flatMap(ut=>[ut[3]*.42,ut[4]*.42,ut[5]*.42,ut[6]]),4));let W=new Qs(F,_f());W.frustumCulled=!1,W.renderOrder=7,i.add(W),un.glow=W;let P=new Ve,ht=Cn(2);P.setAttribute("position",new ue([...Array(420*3)].map(()=>ht()),3));let it=new Qs(P,vf());it.frustumCulled=!1,it.renderOrder=8,i.add(it),un.dust=it}return{letras:j,partes:Pe,col:y,Z0:s,Z1:r,L:n,hands:Yt,pend:un.pend,globe:un.globe,pts:[un.glow.material,un.dust.material],cart:Gt}}var G_=720,Ah=i=>Math.min(.058,Math.max(.015,.009+i*545e-7)),V_=i=>{let t="";for(let[e,n]of[[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]])for(;i>=e;)t+=n,i-=e;return t};function Mf(i){let t=i.sec.length,e=Array(t).fill(-1),n=Array(t).fill(0);i.s.forEach((u,d)=>{e[u]<0&&(e[u]=d),n[u]++});let s=n.map(u=>Math.ceil(u/G_)),r=s.reduce((u,d)=>u+d);if(r&1){let u=-1;for(let d=0;d<t;d++)s[d]&&(u<0||n[d]/s[d]>n[u]/s[u])&&(u=d);s[u]++,r++}let a=r/2,o=[],l=[],c=0,h=u=>(i.sk[u]||"").split(",")[0].replace(/\.$/,"");for(let u=0;u<t;u++)for(let d=0;d<s[u];d++){let f=e[u]+Math.round(n[u]*d/s[u]),m=e[u]+Math.round(n[u]*(d+1)/s[u]),_=c&1?1:-1,x=c>>1,y=(_>0?[[x+1,1,2.8+.05],[x,-1,2.8+2.5-.05]]:[[x,-1,-(2.8+.05)],[x+1,1,-(2.8+2.5-.05)]]).map(([A,S,p])=>({z:-A*3.3+S*.66/2,dir:S,x0:p,k:A,s:_,bays:[]})),T=[];for(let A=0;A<4;A++){let S=f+Math.round((m-f)*A/4),p=f+Math.round((m-f)*(A+1)/4),E=y[A>>1],N={i0:S,i1:p,f:E,b:A&1,sec:u,al:c,x0:E.x0+E.dir*(A&1)*1.25,rows:[]};E.bays.push(N),T.push(p>S?h(S)===h(p-1)?h(S):h(S)+" \u2013 "+h(p-1):i.sec[u])}let M=i.sec[u]+(s[u]>1?" "+V_(d+1):"");o.push({nome:M,sub:m>f?`${h(f)} \u2014 ${h(m-1)}`:"",s:_,k:x,sec:u,i0:f,i1:m,faces:y,placas:T}),l.push(...y),c++}return{A:a,alc:o,faces:l,first:e,cnt:n}}function Sf(i,t){let e=i.n,n={x:new Float32Array(e),y:new Float32Array(e),z:new Float32Array(e),t:new Float32Array(e),h:new Float32Array(e),d:new Float32Array(e),k:new Uint8Array(e),w:new Float32Array(e),bay:[],bi:new Int32Array(e),row:new Uint8Array(e)},s=Cn(99);for(let r=0;r<e;r++){n.t[r]=Ah(i.pg[r]);let a=.198+s()*.046,o=a*i.ar[r];n.h[r]=a,n.d[r]=Math.min(.19,o)}for(let r of t.faces)for(let a of r.bays){let o=n.bay.length;n.bay.push(a),a.id=o;let l=a.i1-a.i0,c=0;for(let d=a.i0;d<a.i1;d++)c+=n.t[d]+.0012;let h=Math.min(l,Math.max(0,Math.floor((7*1.19-c-.5)/.175))),u=!1;for(;!u;){let d=new Set;if(h>0)for(let _=0;_<h;_++)d.add(a.i0+Math.min(l-1,Math.floor((_+.5)*l/h)));let f=[[]],m=.012;u=!0;for(let _=a.i0;_<a.i1;_++){let x=d.has(_),g=x?n.h[_]*i.ar[_]+.016:n.t[_]+.0012;if(m+g>1.19-.008){if(f.length===7){u=!1;break}f.push([]),m=.012}n.w[_]=m+(x?.008:0),n.k[_]=x?1:0,f[f.length-1].push(_),m+=g,f[f.length-1].end=m}if(u){let _=Math.max(0,Math.min(2,Math.floor((7-f.length)/2)));f.forEach((x,g)=>{let y=g+_,T=x.every(S=>n.k[S]),M=T?(1.19-.012-x.end)/(x.length+1):0,A=0;x.forEach((S,p)=>{T&&(n.w[S]+=M*(p+1)),n.row[S]=y,n.bi[S]=o,n.x[S]=a.x0+r.dir*(n.w[S]+.008),n.y[S]=Jd(y)+5e-4,n.z[S]=r.z-r.dir*(n.k[S]?.035:.028+s()*.016)}),a.rows[y]=x})}else if(h===0)for(let _=a.i0;_<a.i1;_++)n.t[_]*=.95;else h=Math.max(0,h-2)}}return n}var Ul=class{constructor(t,e,n,s,r){this.D=e,this.pl=n,this.B=s,this.scene=t,this.state=new Uint8Array(16384),this.stT=new Li(this.state,128,128,Ss),this.stT.needsUpdate=!0,de.uSt.value=this.stT,this.bg=e.bg.map(xh),this.fg=e.fg.map(xh),this.mat=hf(r,e.g||104);let a=new Nn(1,1,1);a.translate(.5,.5,-.5);let o=[...a.index.array].filter((l,c)=>{let h=c/6|0;return h!==3&&h!==5});this.box={p:a.attributes.position,n:a.attributes.normal,i:o,t:[...a.index.array]},this.alm=[];for(let l of n.alc)for(let c of l.faces){let h=c.bays[0].i0,u=c.bays[1].i1;if(u<=h)continue;c.al=l;let d=this.inst([...Array(u-h)].map((m,_)=>h+_),new pn(new V(l.s*(2.8+2.5/2),1.4,c.z),1.95)),f=new _s;for(let m in d.geometry.attributes)f.setAttribute(m,d.geometry.attributes[m]);f.setIndex(this.frente??=new ps([...a.index.array].slice(24,30),1)),f.instanceCount=d.geometry.instanceCount,f.boundingSphere=d.geometry.boundingSphere,t.add(d),this.alm.push([d,d.geometry,f,d.geometry.boundingSphere.center,c])}this.sdf=q_(e),this.gm=df(this.sdf.tex),this.bays=s.bay.map(l=>({b:l,st:0,c:new V(l.x0+l.f.dir*1.19/2,1.4,l.f.z),g:null,cv:null,use:0})),this.busy=0,this.frame=0}inst(t,e,n){let{D:s,B:r}=this,a=t.length,o=new _s;o.setAttribute("position",this.box.p),o.setAttribute("normal",this.box.n),o.setIndex(n?this.box.t:this.box.i),o.instanceCount=a;let l=new Float32Array(a*3),c=new Float32Array(a*3),h=new Float32Array(a*3),u=new Float32Array(a*3),d=new Float32Array(a*4),f=new Float32Array(a),m=Cn(7+t[0]);t.forEach((g,y)=>{let T=n?null:r.bay[r.bi[g]].f,M=n?0:r.k[g];l.set(n?n[y]:[r.x[g],r.y[g],r.z[g]],y*3),c.set(M?[r.h[g]*s.ar[g],r.h[g],Math.min(r.t[g],.05)]:[r.t[g],r.h[g],r.d[g]],y*3),h.set(this.bg[g],y*3),u.set(this.fg[g],y*3),d.set([n?-1:T.dir,n?2e4+g:g,s.id[g]*.618034%1,M],y*4),f[y]=n?99:r.y[g]+.355-.025});let _=(g,y,T)=>o.setAttribute(g,new Xi(y,T));_("iP",l,3),_("iS",c,3),_("iC",h,3),_("iF",u,3),_("iA",d,4),_("iTop",f,1),o.boundingSphere=e;let x=new Ee(o,this.mat);return x.matrixAutoUpdate=!1,x}hide(t,e){this.state[t]=e?255:0,this.stT.needsUpdate=!0}glyphs(t,e){let{D:n,B:s,sdf:r}=this,a=[],o=[],l=[],c=[],h=[],u=t.f,d=u.dir,f=e?e.l:Array.from({length:t.i1-t.i0},(g,y)=>t.i0+y);for(let g=0;g<f.length;g++){let y=f[g];if(!e&&s.k[y])continue;let T=s.t[y],M=s.h[y],[A,S,p]=e?e.p[g]:[s.x[y],s.y[y],s.z[y]],E=mf(A,S+M*.5,p,d),N=this.fg[y].map((O,K)=>O*E[K]),C=(O,K,at,st,bt,nt,Mt)=>{let yt=0,Nt=[];for(let mt of O){let St=r.get(K,mt);St&&(Nt.push([St,yt]),yt+=St.adv*at)}for(let[mt,St]of Nt){let te=mt.w*at,Gt=mt.h*at,Yt=St+mt.x*at,ie=mt.y*at;nt?a.push(A+d*(st+Yt),S+bt+ie,p):a.push(A+d*(st-ie),S+bt+Yt,p),o.push(te,Gt,d,nt?1:0),l.push(...mt.uv),c.push(...N),h.push(e?2e4+y:y)}},I=(O,K,at)=>r.width(K,O)*at,H=n.y[y]?String(n.y[y]):"",D=Math.min(.0088,T*.36);H&&C(H,0,D,T/2-I(H,0,D)/2,.0145-D*.3,!0);let G=.043,k=M-G-.02,Z=n.c[y]||n.t[y],q=n.a[y].split(", ")[0],tt=(O,K,at,st)=>{let bt=Math.min(at,k/r.width(K,O));if(bt<st){for(bt=st;O.length>4&&I(O+"\u2026",K,bt)>k;)O=O.slice(0,-1).trimEnd();O+="\u2026"}return[O,bt]};if(T>=.0225){let O=[Z],K=Math.min(T*.4,.0165);if(r.width(0,Z)*Math.min(K,.0105)>k&&T>.028){let mt=Z.split(" "),St=1e9,te=1;for(let Gt=1;Gt<mt.length;Gt++){let Yt=Math.max(r.width(0,mt.slice(0,Gt).join(" ")),r.width(0,mt.slice(Gt).join(" ")));Yt<St&&(St=Yt,te=Gt)}mt.length>1&&(O=[mt.slice(0,te).join(" "),mt.slice(te).join(" ")])}let at=O.length>1?Math.min(T*.27,.0125):K,st=O.map(mt=>tt(mt,0,at,.0068)),bt=Math.min(...st.map(mt=>mt[1])),[nt,Mt]=tt(q.toUpperCase(),1,Math.min(T*.2,.0078),.0046),yt=bt*1.02*st.length+Mt*1.35,Nt=(T-yt)/2;st.forEach(([mt])=>{Nt+=bt*1.02,C(mt,0,bt,Nt-bt*.27,G+(k-I(mt,0,bt))/2)}),Nt+=Mt*1.35,C(nt,1,Mt,Nt-Mt*.25,G+(k-I(nt,1,Mt))/2)}else{let O=Math.min(T*.52,.0105),K=O,at=O*.68,st=I(q.toUpperCase(),1,at),bt=I(Z,0,K),nt=.008,Mt=st+bt+nt;if(Mt>k){let yt=Math.max(.62,k/Mt);K*=yt,at*=yt,st*=yt,bt*=yt}if(st+bt+nt>k+5e-4){for(;Z.length>5&&st+I(Z+"\u2026",0,K)+nt>k;)Z=Z.slice(0,-1).trimEnd();Z+="\u2026",bt=I(Z,0,K)}C(Z,0,K,T/2+K*.28,G),C(q.toUpperCase(),1,at,T/2+at*.33,G+k-st)}}let m=new _s;m.setAttribute("position",X_),m.setIndex([0,1,2,0,2,3]);let _=(g,y,T)=>m.setAttribute(g,new Xi(new Float32Array(y),T));_("gO",a,3),_("gS",o,4),_("gU",l,4),_("gC",c,3),_("gI",h,1),m.instanceCount=h.length,m.boundingSphere=new pn(new V(t.x0+d*1.19/2,1.4,u.z),1.5);let x=new Ee(m,this.gm);return x.renderOrder=2,x.matrixAutoUpdate=!1,x}async covers(t,e){let{D:n,B:s}=this,r=t.b,a=[];for(let p=r.i0;p<r.i1;p++)s.k[p]&&a.push(p);if(!a.length)return;let o=7,l=Math.ceil(a.length/o),c=e?272:128,h=e?408:192,u=e?2:7,d=[],f=[],m=[],_=[],x=[],g=r.f.dir,y=!e&&(this.s3??=!!this.R.getContext().getExtension("WEBGL_compressed_texture_s3tc_srgb")),T=await W_({bc:y,o:location.origin,c:o,rw:l,tw:c,th:h,gr:u,l:a.map(p=>[n.id[p],n.bg[p],n.fg[p],n.t[p],n.a[p].split(", ")[0]])});a.forEach((p,E)=>{let N=s.h[p]*n.ar[p],C=s.h[p],I=s.x[p],H=s.y[p],D=s.z[p],G=d.length/3;d.push(I,H,D,I+g*N,H,D,I+g*N,H+C,D,I,H+C,D);let k=(E%o+.006)/o,Z=(E%o+.994)/o,q=((E/o|0)+.004)/l,tt=((E/o|0)+.996)/l;m.push(k,tt,Z,tt,Z,q,k,q),f.push(0,0,1,0,1,1,0,1);for(let O=0;O<4;O++)_.push(p,g);x.push(G,G+1,G+2,G,G+2,G+3)});let M=y?new Fr(T,o*c,l*h,bs):new Li(null,o*c,l*h);M.minFilter=Zn,M.magFilter=sn,M.generateMipmaps=!y,y||(M.source.dataReady=!1),M.needsUpdate=!0,M.colorSpace=Je,M.anisotropy=e?8:4;let A=new Ve;A.setAttribute("position",new ue(d,3)),A.setAttribute("uv",new ue(m,2)),A.setAttribute("lc",new ue(f,2)),A.setAttribute("iI",new ue(_,2)),A.setIndex(x),A.boundingSphere=new pn(t.c,1.6);let S=new Ee(A,uf(M));if(S.matrixAutoUpdate=!1,y){await new Promise(p=>{let E=0,N=()=>{E||(E=1,p())};requestAnimationFrame(N),setTimeout(N,80)}),this.R.initTexture(M),M.mipmaps=[];for(let p of T)p.data=null}else await this.envia(M,T,h,u*c,Math.ceil(o/u));return S}async envia(t,e,n,s,r){let a=this.R,o=a.getContext(),l=o.TEXTURE_2D,c=()=>{a.state.bindTexture(l,a.properties.get(t).__webglTexture)};a.initTexture(t);for(let h=0;h<e.length;h++){await new Promise(d=>{let f=0,m=()=>{f||(f=1,d())};requestAnimationFrame(m),setTimeout(m,80)}),c();let u=(d,f)=>a.state.pixelStorei?a.state.pixelStorei(d,f):o.pixelStorei(d,f);u(o.UNPACK_FLIP_Y_WEBGL,!1),u(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),u(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.NONE),u(o.UNPACK_ALIGNMENT,4),o.texSubImage2D(l,0,h%r*s,(h/r|0)*n,o.RGBA,o.UNSIGNED_BYTE,e[h]),e[h].close()}c(),o.generateMipmap(l)}update(t,e){this.frame++;let n=t.position,s=Math.abs(n.x)>2.8+.12&&n.z<0&&n.z>-this.pl.A*3.3,r=Math.sign(n.x),a=Math.floor(-n.z/3.3),o=m=>(n.z-m.z)*m.dir>-.05&&(!s||m.s!==r||m.al.k===a);for(let[m,_,x,g,y]of this.alm){if(m.visible=o(y),!m.visible)continue;let T=Math.hypot(g.x-n.x,g.z-n.z);m.geometry=T>9?x:_,m.renderOrder=-20+T*.1}for(let m of this.partes||[]){let _=m.userData;m.visible=!(s&&_.l===r&&Math.abs(_.k-a)>1),m.visible&&_.k>-90&&(m.renderOrder=-9+Math.floor(Math.abs(-n.z/3.3-(_.l?_.k:_.k*2+1))/2)*.2)}let l=null,c=1e9,h=null,u=1e9,d=null,f=1e9;for(let m of this.bays){let _=m.c.x-n.x,x=m.c.z-n.z,g=Math.hypot(_,x),y=o(m.b.f),T=_*e.x+x*e.z<-1.3,M=g+(T?4:0);m.g?(m.g.visible=y&&g<6,g>14&&(this.scene.remove(m.g),m.g.geometry.dispose(),m.g=null)):y&&g<6.4&&M<c&&(c=M,l=m),m.hd?(m.hd.visible=y,g>7.5&&(this.larga(m.hd),m.hd=null)):m.st===2&&!m.pd&&y&&g<4.4&&this.calmo&&M<f&&(f=M,d=m),m.cv?(m.cv.visible=y&&!m.hd&&g<24,!this.s3&&g>13&&m.st===2&&(this.larga(m.cv),m.cv=null,m.st=0)):m.st===0&&(this.s3||y&&g<10)&&M+(y?0:5)<u&&(u=M+(y?0:5),h=m)}l&&this.frame%4===0?(l.g=this.glyphs(l.b),this.scene.add(l.g)):d&&this.busy<1&&this.frame%5===2?(this.busy++,d.pd=1,this.covers(d,1).then(m=>{m&&(d.hd=m,this.scene.add(m))}).catch(()=>{}).finally(()=>{this.busy--,d.pd=0})):h&&this.busy<1&&this.frame%5===2&&(this.busy++,h.st=1,this.covers(h).then(m=>{m&&(h.cv=m,this.scene.add(m)),h.st=m?2:3}).catch(()=>{h.st=3}).finally(()=>this.busy--))}larga(t){this.scene.remove(t),t.geometry.dispose(),t.material.uniforms.map.value.dispose(),t.material.dispose()}pick(t,e,n){let{pl:s,B:r,D:a}=this,o=null,l=n;for(let _ of s.faces){if(e.z*_.dir>=-1e-4)continue;let x=(_.z-_.dir*.03-t.z)/e.z;if(x<=.05||x>=l)continue;let g=t.x+e.x*x,y=t.y+e.y*x,T=(g-_.x0)*_.dir;if(T<-.02||T>2*1.25||y<.1||y>En)continue;let M=!1;for(let A=0;A<=s.A;A++){let p=(-A*3.3-t.z)/e.z;if(p>0&&p<x-.05){let E=Math.abs(t.x+e.x*p);if(E>2.8-.02&&E<2.8+2.5&&t.y+e.y*p<En+.15){M=!0;break}}}M||(o={f:_,x:g,y,u:T,t:x},l=x)}if(!o)return-1;let c=o.f.bays[Math.min(1,Math.max(0,o.u/1.25|0))],h=o.u-c.b*1.25-.008,u=6-Math.floor((o.y-.15-.025)/.355),d=c.rows[u];if(!d)return-1;let f=-1,m=.012;for(let _ of d){if(this.state[_])continue;let x=r.k[_]?r.h[_]*a.ar[_]:r.t[_],g=Math.max(r.w[_]-h,h-r.w[_]-x,0);if(g<m&&(m=g,f=_,!g))break}return f>=0&&o.y>r.y[f]+r.h[f]+.03?-1:(this.hitT=o.t,f)}},Nl,yf=0,wh=new Map;function W_(i){return Nl||(Nl=new Worker(URL.createObjectURL(new Blob([`onmessage=async e=>{const{n,m}=e.data;const pr=Math.ceil(m.c/m.gr),F=Array.from({length:m.rw*pr},(_,i)=>{const c=new OffscreenCanvas(Math.min(m.gr,m.c-i%pr*m.gr)*m.tw,m.th);return[c,c.getContext('2d',{alpha:false,willReadFrequently:true})]});await Promise.all(m.l.map(async([id,bg,fg,t,a],q)=>{const co=q%m.c,X=co%m.gr*m.tw,Y=0,x=F[(q/m.c|0)*pr+(co/m.gr|0)][1];x.fillStyle='#'+bg;x.fillRect(X,Y,m.tw,m.th);try{const r=await fetch(m.o+'/covers/'+id+'.webp?3');if(!r.ok)throw 0;const b=await createImageBitmap(await r.blob());x.imageSmoothingQuality='high';x.drawImage(b,X,Y,m.tw,m.th);b.close()}catch{x.fillStyle='#'+fg;x.textAlign='center';x.font='600 20px Georgia,serif';let l='',y=Y+80;for(const w of t.split(' ')){if(l&&x.measureText(l+' '+w).width>m.tw-30){x.fillText(l,X+m.tw/2,y);y+=24;l=w}else l=l?l+' '+w:w}x.fillText(l,X+m.tw/2,y);x.font='14px Georgia,serif';x.fillText(a,X+m.tw/2,Y+m.th-30,m.tw-20)}}));if(m.bc){const L=[];let W=m.c*m.tw,H=m.rw*m.th,p=new Uint8ClampedArray(W*H*4);F.forEach((c,i)=>p.set(c[1].getImageData(0,0,W,m.th).data,i*W*m.th*4));for(let l=0;l<5;l++){L.push({data:bc1(p,W,H),width:W,height:H});const w=W>>1,h=H>>1,q=new Uint8ClampedArray(w*h*4);if(l<4)for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=(y*2*W+x*2)*4,b=a+W*4,o=(y*w+x)*4;for(let k=0;k<3;k++)q[o+k]=(p[a+k]+p[a+4+k]+p[b+k]+p[b+4+k]+2)>>2}p=q;W=w;H=h}postMessage({n,b:L},L.map(l=>l.data.buffer));return}
const b=F.map(c=>c[0].transferToImageBitmap());postMessage({n,b},b)};
// compressao BC1: extremos pela diagonal da caixa de cores, um passo de minimos quadrados
const P=(r,g,b)=>{const c=(v,n)=>Math.max(0,Math.min(n,Math.round(v/255*n)));return c(r,31)<<11|c(g,63)<<5|c(b,31)},U=v=>[(v>>11)*255/31,(v>>5&63)*255/63,(v&31)*255/31];
function bc1(p,W,H){const O=new Uint8Array(W*H/2),V=new DataView(O.buffer),B=new Float32Array(48),I=new Uint8Array(16);let o=0;
const ind=(c0,c1)=>{const a=U(c0),b=U(c1),d=[a[0]-b[0],a[1]-b[1],a[2]-b[2]],n=d[0]*d[0]+d[1]*d[1]+d[2]*d[2]||1;for(let i=0;i<16;i++){const t=((B[i*3]-b[0])*d[0]+(B[i*3+1]-b[1])*d[1]+(B[i*3+2]-b[2])*d[2])/n;I[i]=Math.max(0,Math.min(3,Math.round(t*3)))}};
for(let y=0;y<H;y+=4)for(let x=0;x<W;x+=4,o+=8){const lo=[255,255,255],hi=[0,0,0],me=[0,0,0];for(let i=0;i<16;i++){const q=((y+(i>>2))*W+x+(i&3))*4;for(let k=0;k<3;k++){const v=B[i*3+k]=p[q+k];if(v<lo[k])lo[k]=v;if(v>hi[k])hi[k]=v;me[k]+=v/16}}
let cr=0,cb=0;for(let i=0;i<16;i++){const g=B[i*3+1]-me[1];cr+=(B[i*3]-me[0])*g;cb+=(B[i*3+2]-me[2])*g}if(cr<0)[lo[0],hi[0]]=[hi[0],lo[0]];if(cb<0)[lo[2],hi[2]]=[hi[2],lo[2]];
let c0=P(...hi),c1=P(...lo);if(c0!==c1){ind(c0,c1);let aa=0,ab=0,bb=0;const A=[0,0,0],Z=[0,0,0];for(let i=0;i<16;i++){const u=I[i]/3,v=1-u;aa+=u*u;ab+=u*v;bb+=v*v;for(let k=0;k<3;k++){A[k]+=u*B[i*3+k];Z[k]+=v*B[i*3+k]}}const D=aa*bb-ab*ab;if(D>1e-3){c0=P(...A.map((a,k)=>(a*bb-Z[k]*ab)/D));c1=P(...A.map((a,k)=>(Z[k]*aa-a*ab)/D))}if(c0<c1)[c0,c1]=[c1,c0]}
let bits=0;if(c0!==c1){ind(c0,c1);for(let i=15;i>=0;i--)bits=(bits<<2|[1,3,2,0][I[i]])>>>0}V.setUint16(o,c0,true);V.setUint16(o+2,c1,true);V.setUint32(o+4,bits,true)}return O}`],{type:"text/javascript"}))),Nl.onmessage=t=>{wh.get(t.data.n)(t.data.b),wh.delete(t.data.n)}),new Promise(t=>{wh.set(++yf,t),Nl.postMessage({n:yf,m:i})})}var X_=new ue([0,0,0,1,0,0,1,1,0,0,1,0],3);function bf(i,t,e,n,s,r,a){i.save(),i.translate(n,s),i.fillStyle="#"+t.bg[e],i.fillRect(0,0,r,a),i.strokeStyle=i.fillStyle="#"+t.fg[e],i.lineWidth=r*.01,i.strokeRect(r*.06,r*.06,r*.88,a-r*.12),i.textAlign="center";let o=r*.11;i.font=`600 ${o}px "EB Garamond",serif`;let l=t.t[e].split(" "),c="",h=a*.3;for(let u of l)i.measureText(c+" "+u).width>r*.78&&c?(i.fillText(c,r/2,h),h+=o*1.15,c=u):c=c?c+" "+u:u;i.fillText(c,r/2,h),i.font=`400 ${o*.62}px Cinzel,serif`,i.fillText(t.a[e].split(", ")[0].slice(0,28),r/2,a*.86,r*.8),i.restore()}function q_(i){let n=['600 44px "EB Garamond","Palatino Linotype",serif','700 44px Cinzel,"EB Garamond",serif'],s=[new Set("0123456789\u2026"),new Set("\u2026")];for(let I=0;I<i.n;I++){for(let H of i.c[I]||i.t[I])s[0].add(H);for(let H of i.a[I].split(", ")[0].toUpperCase())s[1].add(H)}let r=62,a=66,o=2048,l=o/r|0,c=[];s.forEach((I,H)=>{for(let D of I)c.push([H,D])});let h=Math.min(4096,Math.ceil(c.length/l)*a),u=new Uint8Array(o*h),d=document.createElement("canvas");d.width=r,d.height=a;let f=d.getContext("2d",{willReadFrequently:!0});f.textBaseline="alphabetic",f.fillStyle="#fff";let m=new Map,_=r*a,x=1e20,g=new Float64Array(_),y=new Float64Array(_),T=Math.max(r,a),M=new Float64Array(T),A=new Uint16Array(T),S=new Float64Array(T+1),p=(I,H,D,G)=>{A[0]=0,S[0]=-x,S[1]=x;for(let k=0;k<G;k++)M[k]=I[H+k*D];for(let k=1,Z=0,q=0;k<G;k++){do{let tt=A[Z];q=(M[k]-M[tt]+k*k-tt*tt)/(k-tt)/2}while(q<=S[Z]&&--Z>-1);Z++,A[Z]=k,S[Z]=q,S[Z+1]=x}for(let k=0,Z=0;k<G;k++){for(;S[Z+1]<k;)Z++;let q=A[Z];I[H+k*D]=M[q]+(k-q)*(k-q)}},E=I=>{for(let H=0;H<r;H++)p(I,H,r,a);for(let H=0;H<a;H++)p(I,H*r,1,r)},N=-1;c.forEach(([I,H],D)=>{if((D/l|0)*a+a>h)return;N!==I&&(f.font=n[I],N=I),f.clearRect(0,0,r,a);let G=f.measureText(H),k=Math.min(13,5+Math.ceil(Math.max(0,G.actualBoundingBoxLeft))),Z=a-5-13;f.fillText(H,k,Z);let q=f.getImageData(0,0,r,a).data;for(let at=0;at<_;at++){let st=q[at*4+3]/255;g[at]=st===1?0:st===0?x:Math.max(0,.5-st)**2,y[at]=st===1?x:st===0?0:Math.max(0,st-.5)**2}E(g),E(y);let tt=D%l*r,O=(D/l|0)*a;for(let at=0;at<a;at++)for(let st=0;st<r;st++){let bt=at*r+st,nt=Math.sqrt(g[bt])-Math.sqrt(y[bt]);u[(O+at)*o+tt+st]=Math.max(0,Math.min(255,255-255*(nt/8+.28)))}let K=Math.min(r-1,k+Math.ceil(G.actualBoundingBoxRight)+5);m.set(I+H,{adv:G.width/44,w:K/44,h:a/44,x:-k/44,y:-(a-Z)/44,uv:[tt/o,O/h,(tt+K)/o,(O+a)/h]})});let C=new Li(u,o,h,Ss);return C.minFilter=Zn,C.magFilter=sn,C.generateMipmaps=!0,C.anisotropy=8,C.needsUpdate=!0,{tex:C,get:(I,H)=>m.get(I+H),width:(I,H)=>{let D=0;for(let G of H)D+=m.get(I+G)?.adv||0;return Math.max(D,.01)}}}var Gl={};Ff(Gl,{antena2:()=>Z_,aoMudar:()=>$_,debug:()=>K_,fonte:()=>wf,pos:()=>Fh,setVol:()=>Y_,sfx:()=>mr,start:()=>Dh,vol:()=>va});var Te,Fl,Be={},Ol,va={musica:.7,ambiente:.55,efeitos:.7,...JSON.parse(localStorage.getItem("bv_vol")||"{}")},Ph,Rh,Qe,pr=[],Hl=0,In=Math.random;function Y_(i,t){va[i]=t,localStorage.setItem("bv_vol",JSON.stringify(va)),i==="musica"&&Qe&&(Qe.volume=t*t),Be[i]&&Be[i].gain.setTargetAtTime(t*t,Te.currentTime,.05)}async function Dh(){if(Te){Te.resume();return}Te=new AudioContext,Fl=Te.createDynamicsCompressor(),Fl.threshold.value=-14,Fl.connect(Te.destination);for(let e of["ambiente","efeitos"])Be[e]=Te.createGain(),Be[e].gain.value=va[e]**2,Be[e].connect(Fl);let i=Te.sampleRate*4;Ol=Te.createBuffer(2,i,Te.sampleRate);for(let e=0;e<2;e++){let n=Ol.getChannelData(e),s=0;for(let r=0;r<i;r++){let a=In()*2-1;s=.985*s+.015*a*6,n[r]=a*.35+s*.65}}let t=(e,n,s,r,a=1)=>{let o=Te.createBufferSource();o.buffer=Ol,o.loop=!0,o.playbackRate.value=a;let l=Te.createBiquadFilter();l.type=e,l.frequency.value=n,l.Q.value=s;let c=Te.createGain();return c.gain.value=r,o.connect(l).connect(c).connect(Be.ambiente),o.start(0,In()*3),c};t("lowpass",900,.3,.045,.9),t("bandpass",3400,.5,.014),Ph=t("lowpass",420,.6,0,.7),Rh=Te.createGain(),Rh.gain.value=0,Rh.connect(Be.ambiente),Rf(),Cf(),setInterval(()=>{Q_(),J_()},1e3),Qe=new Audio,Qe.volume=va.musica**2,Qe.addEventListener("ended",()=>{ss==="ficheiros"?(Hl=(Hl+1)%pr.length,Af()):_a()&&Lh()}),Qe.addEventListener("error",()=>{_a()&&Qe.getAttribute("src")&&Lh()}),Qe.addEventListener("playing",()=>{_a()&&(Uh=0,ns("direto"))}),await wf(ss,ws)}var Nh={n:"Antena 2",u:"https://radiocast.rtp.pt/antena280a.mp3"},ws=Nh,ss="radio",Ef=()=>{},is=0,Ih=0,Bl=0,Uh=0;{let i=localStorage.getItem("bv_fonte");(i==="ficheiros"||i==="nada")&&(ss=i);try{let t=JSON.parse(localStorage.getItem("bv_radio"));t&&typeof t.n=="string"&&/^https?:/.test(t.u)&&(ws=t)}catch{}}var _a=()=>ss==="radio",ns=i=>Ef(ss,i,ws),Z_=Nh,$_=i=>{Ef=i,ns(_a()?"ligar":ss)},Tf=()=>{clearTimeout(is),is=0,Bl=0,Ih=0,Qe.loop=!1,Qe.src=ws.u,Qe.play().catch(()=>{})},Lh=()=>{if(!is){if(++Uh>3&&ws.u!==Nh.u){Qe.pause(),is=-1,ns("morta");return}ns("falha"),is=setTimeout(Tf,5e3)}};async function wf(i,t){if(ss=i,t&&(ws=t),localStorage.setItem("bv_fonte",i),localStorage.setItem("bv_radio",JSON.stringify(ws)),clearTimeout(is),is=0,Uh=0,!!Te)if(Qe.pause(),Qe.removeAttribute("src"),Qe.load(),i==="radio")ns("ligar"),Tf();else if(i==="ficheiros"){try{pr=await(await fetch("/api/musica")).json()}catch{pr=[]}if(ss!==i)return;Hl=0,pr.length?(ns(i),Af()):ns("vazio")}else ns("nada")}function J_(){!_a()||is||(Qe.currentTime!==Ih?(Ih=Qe.currentTime,Bl=0):++Bl>12&&(Bl=0,Lh()))}var Af=()=>{Qe.loop=pr.length===1,Qe.src="/musica/"+encodeURIComponent(pr[Hl]),Qe.play().catch(()=>{})},K_=()=>({C:Te,bus:Be,mus:Qe});function Fn(i,{f:t=800,q:e=1,g:n=.3,d:s=.08,type:r="bandpass",rate:a=1,at:o=0,a:l=.002,f2:c}={}){if(!Te)return;let h=Te.currentTime+o,u=Te.createBufferSource();u.buffer=Ol,u.playbackRate.value=a;let d=Te.createBiquadFilter();d.type=r,d.frequency.setValueAtTime(t,h),c&&d.frequency.exponentialRampToValueAtTime(c,h+s),d.Q.value=e;let f=Te.createGain();f.gain.setValueAtTime(0,h),f.gain.linearRampToValueAtTime(n,h+l),f.gain.exponentialRampToValueAtTime(1e-4,h+s),u.connect(d).connect(f).connect(i),u.start(h,In()*3),u.stop(h+s+.02)}function Ch(i,t,e,n,s=0){let r=Te.currentTime+s,a=Te.createOscillator(),o=Te.createGain();a.frequency.value=t,o.gain.setValueAtTime(0,r),o.gain.linearRampToValueAtTime(e,r+.004),o.gain.exponentialRampToValueAtTime(1e-4,r+n),a.connect(o).connect(i),a.start(r),a.stop(r+n+.05)}var zl=99,kl=99,j_=0;function Rf(){if(Te.state==="running"&&zl<16){let i=.5/(1+zl*zl*.06);Fn(Be.ambiente,{f:900+In()*3800,q:2+In()*5,g:i*(.15+In()*In()*.9),d:.008+In()*.035,type:"bandpass"}),In()<.06&&Fn(Be.ambiente,{f:240,q:1,g:i*.8,d:.12})}setTimeout(Rf,30+In()*In()*420)}function Cf(){Te.state==="running"&&Fn(Be.ambiente,{f:1800+In()*2600,q:7,g:.012+In()*.03,d:.02+In()*.03}),setTimeout(Cf,25+In()*150)}function Q_(){if(Te.state!=="running"||kl>13)return;let i=.22/(1+kl*kl*.09);Fn(Be.ambiente,{f:j_^=2300,q:9,g:i,d:.03}),Fn(Be.ambiente,{f:320,q:3,g:i*.7,d:.05})}function Fh(i,t){zl=i,kl=t,Ph&&Ph.gain.setTargetAtTime(.28/(1+i*i*.07),Te.currentTime,.2)}var mr={hover(){Te&&Fn(Be.efeitos,{f:1300,q:.8,g:.035,d:.07,a:.02})},tirar(){Te&&(Fn(Be.efeitos,{f:700,f2:2100,q:.8,g:.24,d:.26,a:.06}),Fn(Be.efeitos,{f:170,g:.3,d:.09,type:"lowpass",at:.22}))},pagina(){Te&&Fn(Be.efeitos,{f:1800,f2:4200,q:.6,g:.2,d:.22,a:.05})},guardar(){Te&&(Fn(Be.efeitos,{f:1500,f2:500,q:.8,g:.2,d:.2,a:.03}),Fn(Be.efeitos,{f:140,g:.55,d:.1,type:"lowpass",at:.17}))},carrinho(){Te&&(Fn(Be.efeitos,{f:130,g:.7,d:.13,type:"lowpass"}),Fn(Be.efeitos,{f:500,g:.18,d:.07,at:.01}),Ch(Be.efeitos,1318,.035,.5,.06))},tirarCarrinho(){Te&&Fn(Be.efeitos,{f:900,f2:300,q:.8,g:.2,d:.2,a:.02})},campainha(){Te&&([2093,2794,4186].forEach((i,t)=>Ch(Be.efeitos,i,.11/(t+1),1.8-t*.4)),[2093,2794].forEach((i,t)=>Ch(Be.efeitos,i,.08/(t+1),1.6,.22)))}};var tv="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",Oi=Rt,ev=gn,Pf=`vec3 film(vec3 x){x=max(x,0.);x*=pow(dot(x,vec3(.3,.59,.11))+1e-4,.24);return clamp((x*(2.2*x+.05))/(x*(2.12*x+.78)+.16),0.,1.);}
 vec3 cor(vec3 c,vec3 A,vec3 B,vec2 u,float f){c+=(A*.05+B*vec3(.125,.10,.075))*(1.-.5*f);vec2 q=u-.5;c*=2.3*(1.-dot(q,q)*.85)*(1.-f*.3);c=film(c*vec3(.955,1.,1.005));return max(mix(vec3(dot(c,vec3(.3,.59,.11))),c,.86+.10*dot(c,vec3(.3,.59,.11))),0.);}
 vec3 fim(vec3 c,float T){float l=dot(c,vec3(.3,.59,.11));c=pow(c,vec3(1./2.2))+vec3(.006,.009,.014)*(1.-l)*(1.-l);return c+(fract(sin(dot(gl_FragCoord.xy+T*3.,vec2(12.9898,78.233)))*43758.5453)-.5)*(.026-.016*l);}`,Vl=(i,t)=>new ke({toneMapped:!1,uniforms:Object.fromEntries(Object.entries(t).map(([e,n])=>[e,{value:n}])),vertexShader:tv,fragmentShader:i,depthTest:!1,depthWrite:!1}),If=(i,t)=>{let e=1,n=0;for(;i;)e/=t,n+=e*(i%t),i=i/t|0;return n},nv=Array.from({length:16},(i,t)=>[If(t+1,2)-.5,If(t+1,3)-.5]);function Lf(i,t,e,n,s,r){let a=new Wi,o={d:{value:null},a:{value:null},b:{value:null},C:{value:new Oi},dp:{value:new Oi},nf:{value:new Oi},f:{value:0},T:{value:0}};for(let O of r){let K=O.material.uniforms,at=new Ee(O.geometry,new ke({toneMapped:!1,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{...de,...o,map:K.map,tint:K.tint,g:K.g,sp:K.sp,alt:{value:O.userData.alt}},vertexShader:"varying vec3 vP,vN;varying vec2 vU;varying float vZ;void main(){vU=uv;vP=position;vN=normal;vec4 q=viewMatrix*vec4(position,1.);vZ=-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:`${Ts}${Pf}
  uniform sampler2D map,d,a,b;uniform vec3 tint;uniform float g,sp,alt,f,T;uniform vec2 C,dp,nf;varying vec3 vP,vN;varying vec2 vU;varying float vZ;
  float livre(vec2 u){float z=nf.x*nf.y/(nf.y-texture2D(d,u).r*(nf.y-nf.x));return step(vZ-.04-vZ*.008,z);}
  void main(){vec2 u=gl_FragCoord.xy/C;float px=alt/length(vec2(length(dFdy(vP)),0.));float A=smoothstep(6.,9.,px)*(1.-smoothstep(0.,.25,f));if(A<=0.)discard;
   A*=.25*(livre(u+dp*vec2(-.5,-.5))+livre(u+dp*vec2(.5,-.5))+livre(u+dp*vec2(-.5,.5))+livre(u+dp*vec2(.5,.5)));if(A<=0.)discard;
   vec3 v=normalize(cameraPosition-vP),D,S,t=texture2D(map,vU,-.6).rgb*tint;lit(vP,normalize(vN),v,g,D,S);vec3 c=haze(t*D+S*sp*(.3+dot(t,vec3(.33))*2.),vP);
   gl_FragColor=vec4(fim(cor(c,texture2D(a,u).rgb,texture2D(b,u).rgb,u,f),T),A);}`}));at.matrixAutoUpdate=!1,at.frustumCulled=!1,a.add(at)}let l=new Ee(new Un(2,2)),c=new xs(-1,1,1,-1,0,1);l.frustumCulled=!1;let h=Vl("uniform sampler2D t;uniform vec2 p;varying vec2 u;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i%2==0?-1.:1.,i<2?-1.:1.);c+=min(texture2D(t,u+o*p).rgb,vec3(9.));}gl_FragColor=vec4(c*.25,1.);}",{t:null,p:new Oi}),u=Vl("uniform sampler2D t;uniform vec2 p;varying vec2 u;void main(){vec3 c=texture2D(t,u).rgb*.204;c+=(texture2D(t,u+p*1.407).rgb+texture2D(t,u-p*1.407).rgb)*.304;c+=(texture2D(t,u+p*3.294).rgb+texture2D(t,u-p*3.294).rgb)*.094;gl_FragColor=vec4(c,1.);}",{t:null,p:new Oi}),d=Vl(`uniform sampler2D t,d,h;uniform vec2 p,hp,j;uniform mat4 M;uniform float r,n,mexe,T;varying vec2 u;
 vec3 K(vec3 c){return sqrt(c/(1.+max(c.r,max(c.g,c.b))));}
 vec3 hist(vec2 q){vec2 s=q/hp,c=floor(s-.5)+.5,f=s-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2,m=(c+w2/w)*hp,a=(c-1.)*hp,b=(c+2.)*hp;
  float k0=w.x*w0.y,k1=w0.x*w.y,k2=w.x*w.y,k3=w3.x*w.y,k4=w.x*w3.y;return max((texture2D(h,vec2(m.x,a.y)).rgb*k0+texture2D(h,vec2(a.x,m.y)).rgb*k1+texture2D(h,m).rgb*k2+texture2D(h,vec2(b.x,m.y)).rgb*k3+texture2D(h,vec2(m.x,b.y)).rgb*k4)/(k0+k1+k2+k3+k4),0.);}
 void main(){vec2 q=u/p-j,i=floor(q)+.5,e=(i-q)*r;float w=exp(-1.6*dot(e,e));vec2 c0=i*p;vec3 c=K(texture2D(t,c0).rgb);
  vec3 N=K(texture2D(t,c0+vec2(0.,p.y)).rgb),S=K(texture2D(t,c0-vec2(0.,p.y)).rgb),E=K(texture2D(t,c0+vec2(p.x,0.)).rgb),W=K(texture2D(t,c0-vec2(p.x,0.)).rgb);
  vec4 P=M*vec4(u*2.-1.,texture2D(d,c0).r*2.-1.,1.);vec2 o=P.xy/P.w*.5+.5;float v=length((o-u)/hp);
  vec3 cur=c,H=cur;float a=1.;
  if(n>.5&&o.x>0.&&o.y>0.&&o.x<1.&&o.y<1.){H=v>.04?hist(o):texture2D(h,u).rgb;vec3 lo=min(c,min(min(N,S),min(E,W))),hi=max(c,max(max(N,S),max(E,W))),m=(lo+hi)*.5,x=(hi-lo)*.62+.012;H=mix(H,clamp(H,m-x,m+x),max(mexe,smoothstep(.04,.7,v)));a=max(mix(.03+.10*w,.07+.11*w,smoothstep(0.,1.,v)),1./(n+1.));}
  float g=fract(sin(dot(gl_FragCoord.xy+T*7.,vec2(12.9898,78.233)))*43758.5453)-.5;gl_FragColor=vec4(mix(H,cur,a)+g*.0014,1.);}`,{t:null,d:null,h:null,p:new Oi,hp:new Oi,j:new Oi,M:new be,r:1,n:0,mexe:0,T:0}),f=Vl(`uniform sampler2D t,a,b,m;uniform vec2 p;uniform float f,T,o,nit;varying vec2 u;
 vec3 D(vec3 c){c=min(c*c,.985);return c/(1.-max(c.r,max(c.g,c.b)));}
 ${Pf}
 void main(){vec3 c=texture2D(t,u).rgb,n=texture2D(t,u+vec2(0.,p.y)).rgb,s=texture2D(t,u-vec2(0.,p.y)).rgb,e=texture2D(t,u+vec2(p.x,0.)).rgb,w=texture2D(t,u-vec2(p.x,0.)).rgb;
  vec3 lo=min(c,min(min(n,s),min(e,w))),hi=max(c,max(max(n,s),max(e,w)));c=clamp(c+(c-(n+s+e+w)*.25)*nit,lo-(hi-lo)*.12,hi+(hi-lo)*.12);c=D(max(c,0.));
  vec3 A=texture2D(a,u).rgb,B=texture2D(b,u).rgb;c=mix(c,mix(A,B,.5)*.5,f);
  c=cor(c,A,B,u,f);
  if(o>.5){vec4 X=texture2D(m,u);c=c*(1.-X.a)+film(X.rgb*2.1);}
  gl_FragColor=vec4(fim(c,T),1.);}`,{t:null,a:null,b:null,m:null,p:new Oi,f:0,T:0,o:0,nit:.55}),m,_,x,g,y,T,M,A,S=.62,p=0,E=0,N=0,C=0,I=new be,H=new be,D=new be,G={type:aa,format:oa},k=(O,K,at,st,bt)=>{O.uniforms.t.value=K,O.uniforms.p.value.set(st,bt),l.material=O,i.setRenderTarget(at),i.render(l,c)},Z=(O,K,at)=>new wn(Math.max(2,O|0),Math.max(2,K|0),at);function q(){for(let st of[m,_,x,g,y])st?.dispose();let O=Math.round(N*S),K=Math.round(C*S);m=Z(O,K,{...G,depthTexture:new ii(O,K,Gn)}),m.depthTexture.minFilter=m.depthTexture.magFilter=Oe;let at={...G,depthBuffer:!1};_=Z(O/4,K/4,at),x=Z(O/4,K/4,at),g=Z(O/16,K/16,at),y=Z(O/16,K/16,at)}return{get escala(){return S},set escala(O){O!==S&&(S=O,q())},get alvo(){return m},corta(){p=0},tamanho(O){let K=i.getDrawingBufferSize(o.C.value),at=Math.min(1,Math.sqrt(O/(K.x*K.y)));N=Math.round(K.x*at),C=Math.round(K.y*at),f.uniforms.nit.value=Math.min(1,.55+(1/at-1)*.8);let st=1;for(let bt of[M,A,T])bt?.dispose();[M,A]=[0,1].map(()=>Z(N*st,C*st,{type:"UNSIGNED_INT_2_10_10_10_REV",internalFormat:"RGB10_A2",format:Rn,depthBuffer:!1})),T=Z(N*st,C*st,{type:ev,samples:4}),p=0,q()},desenha({foco:O,mexe:K,livro:at,congela:st}){if(!st){let[nt,Mt]=nv[E++&15];e.updateMatrixWorld(),H.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),D.copy(H).invert(),e.setViewOffset(m.width,m.height,nt,Mt,m.width,m.height),i.setRenderTarget(m),i.clear(),i.render(t,e),e.clearViewOffset(),k(h,m.texture,_,1/m.width,1/m.height),k(u,_.texture,x,1/_.width,0),k(u,x.texture,_,0,1/_.height),k(h,_.texture,g,1/_.width,1/_.height),k(u,g.texture,y,1/g.width,0),k(u,y.texture,g,0,1/g.height);let yt=d.uniforms;yt.d.value=m.depthTexture,yt.h.value=M.texture,yt.hp.value.set(1/M.width,1/M.height),yt.j.value.set(nt,-Mt),yt.r.value=M.width/m.width,yt.n.value=p,yt.mexe.value=K,yt.T.value=E%61,yt.M.value.multiplyMatrices(I,D),k(d,m.texture,A,1/m.width,1/m.height),[M,A]=[A,M],I.copy(H),p=Math.min(p+1,60)}at&&(i.setRenderTarget(T),i.setClearColor(0,0),i.clear(),i.render(n,s),i.setClearColor(0,1));let bt=f.uniforms;bt.a.value=_.texture,bt.b.value=g.texture,bt.m.value=T.texture,bt.f.value=O,bt.o.value=at?1:0,bt.T.value=(E+performance.now()/40|0)%61,k(f,M.texture,null,1/M.width,1/M.height),!at&&O<.25&&(o.d.value=m.depthTexture,o.a.value=_.texture,o.b.value=g.texture,o.dp.value.set(1/m.width,1/m.height),o.nf.value.set(e.near,e.far),o.f.value=O,o.T.value=bt.T.value,i.render(a,e))}}}var Oh=["de1","de2","fi1"],kh=[["Cl\xE1ssica",["classical","classica"]],["\xD3pera",["opera"]],["Piano",["piano"]],["Jazz",["jazz"]],["Fado",["fado"]],["Bossa nova",["bossa nova","mpb"]],["Blues",["blues"]],["Lo-fi",["lofi","lo-fi","chillhop"]],["Ambiente",["ambient"]],["Chillout",["chillout","lounge"]],["Folk",["folk"]],["Celta",["celtic","irish"]],["Bandas sonoras",["soundtrack","film music"]],["Soul e funk",["soul","funk"]],["Rock",["rock"]],["Indie",["indie"]],["Pop",["pop"]],["Eletr\xF3nica",["electronic"]],["Anos 80",["80s"]],["Natal",["christmas"]],["Not\xEDcias",["news","noticias"]]],Bh=0;async function zh(i){let t=new URLSearchParams({hidebroken:"true",order:"clickcount",reverse:"true",limit:"150",...i}),e;for(let n=0;n<Oh.length;n++)try{let s=await fetch(`https://${Oh[Bh]}.api.radio-browser.info/json/stations/search?${t}`,{signal:AbortSignal.timeout(9e3),referrerPolicy:"no-referrer"});if(!s.ok)throw Error(s.status);return await s.json()}catch(s){e=s,Bh=(Bh+1)%Oh.length}throw e}async function Df({tags:i,texto:t,pais:e}){let n=e?{countrycode:e}:{},s=await Promise.all(i?i.map(l=>zh({tag:l,...n})):[zh({name:t,...n}),zh({tag:t.toLowerCase(),...n})]),r=new Set,a=new Set,o=[];for(let l of s.flat().sort((c,h)=>h.clickcount-c.clickcount)){let c=l.url_resolved||l.url,h=String(l.name||"").trim().replace(/\s+/g," ");if(!h||l.hls||!/^https?:\/\//.test(c)||!/^(MP3|AAC|OGG|OPUS|FLAC)/i.test(l.codec))continue;let u=h.toLowerCase()+l.countrycode;r.has(c)||a.has(u)||(r.add(c),a.add(u),o.push({n:h,u:c,p:l.countrycode,b:l.bitrate,t:String(l.tags||"").split(",").filter(Boolean).slice(0,3).join(", ")}))}return o.slice(0,100)}var ce=(i,t=document)=>t.querySelector(i),ye=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n},iv={pt:'<rect width="12" height="20" fill="#046a38"/><rect x="12" width="18" height="20" fill="#da291c"/><circle cx="12" cy="10" r="4.6" fill="#ffe900"/><circle cx="12" cy="10" r="3.7" fill="none" stroke="#b58b00" stroke-width=".5"/><path d="M9.6 7.6h4.8v3.2a2.4 2.4 0 0 1-4.8 0z" fill="#da291c" stroke="#fff" stroke-width=".4"/><path d="M10.7 8.5h2.6v2.2a1.3 1.3 0 0 1-2.6 0z" fill="#fff"/><path d="M11.6 8.9h.8v.7h-.8zM11.6 10.3h.8v.7h-.8zM10.9 9.6h.7v.7h-.7zM12.4 9.6h.7v.7h-.7z" fill="#002d72"/>',br:'<rect width="30" height="20" fill="#009c3b"/><path d="M15 2 27.5 10 15 18 2.500 10z" fill="#ffdf00"/><circle cx="15" cy="10" r="4.2" fill="#002776"/><path d="M11 9.100c2.800-.6 5.900.2 8 2.200" fill="none" stroke="#fff" stroke-width=".8"/>',en:'<rect width="30" height="20" fill="#012169"/><path d="M0 0 30 20M30 0 0 20" stroke="#fff" stroke-width="4"/><path d="M0 0 30 20M30 0 0 20" stroke="#c8102e" stroke-width="1.500"/><path d="M15 0V20M0 10H30" stroke="#fff" stroke-width="6.600"/><path d="M15 0V20M0 10H30" stroke="#c8102e" stroke-width="4"/>',es:'<rect width="30" height="20" fill="#aa151b"/><rect y="5" width="30" height="10" fill="#f1bf00"/><rect x="7" y="7.500" width="4" height="5" rx="1" fill="#aa151b"/>',fr:'<rect width="10" height="20" fill="#002654"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#ce1126"/>',it:'<rect width="10" height="20" fill="#009246"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#ce2b37"/>',de:'<rect width="30" height="6.700" fill="#000"/><rect y="6.700" width="30" height="6.700" fill="#d00"/><rect y="13.300" width="30" height="6.700" fill="#ffce00"/>'},Hh={pt:"Portugu\xEAs de Portugal",br:"Portugu\xEAs do Brasil",en:"Ingl\xEAs",es:"Espanhol",fr:"Franc\xEAs",it:"Italiano",de:"Alem\xE3o"},Wl=i=>{let t=ye("span","flag");return t.title=t.ariaLabel=Hh[i]||i,t.setAttribute("role","img"),t.innerHTML=`<svg viewBox="0 0 30 20" aria-hidden="true">${iv[i]||'<rect width="30" height="20" fill="#777"/>'}</svg>`,t};function Nf(i){let{D:t,S:e}=i,n=t.n,s=t.t.map((R,Q)=>Cl(R+" "+t.a[Q]+" "+t.se[Q])),r=new Set,a=new Map,o=-1,l=null,c=null,h=async R=>{let Q=R/100|0;return a.has(Q)||a.set(Q,fetch(`/data/sinopses/${Q}.json`).then(j=>j.json())),(await a.get(Q))[R%100]},u=R=>[t.a[R],t.y[R]||null].filter(Boolean).join(", "),d=(R,Q)=>{let j=ye("img",Q);return j.loading="lazy",j.alt="",j.src="/covers/"+t.id[R]+".webp?3",j.style.background="#"+t.bg[R],j.onerror=()=>{j.onerror=null,j.src="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2 3"/>')},j},f=ce("#dica");function m(R){if(R<0){f.classList.remove("on");return}f.replaceChildren(d(R),(()=>{let Q=ye("div"),j=ye("h3","",t.t[R]);Q.append(j,ye("p","",u(R)));let dt=ye("p","ln");dt.append(Wl(t.l[R]),ye("span","",r.has(R)?"No carrinho":t.x?.includes(t.id[R])?"Ficheiro danificado":t.k[R]?"J\xE1 no Kobo":t.sec[t.s[R]])),Q.append(dt);let ft=ye("p","tk");return ft.innerHTML="<kbd>clique</kbd> ver <kbd>E</kbd> "+(r.has(R)?"devolver":"levar"),Q.append(ft),Q})()),f.classList.add("on")}let _=ce("#ficha");async function x(R){if(o=R,document.body.classList.toggle("inspec",R>=0),R<0){if(_.classList.remove("on"),c){let ae=c;c=null,G(ae)}return}ce("#f-sec").textContent=t.sec[t.s[R]],ce("#f-tit").textContent=t.t[R],ce("#f-tit").classList.toggle("longo",t.t[R].length>48),ce("#f-aut").textContent=t.a[R],ce("#f-lin").replaceChildren(Wl(t.l[R]),ye("span","",Hh[t.l[R]]||t.l[R]));let j=ce("#f-dados");j.replaceChildren();let dt=(ae,pe)=>{pe&&j.append(ye("dt","",ae),ye("dd","",pe))};dt("Ano",t.y[R]||"Sem data"),dt("S\xE9rie",t.se[R]),dt("Editora",t.p[R]),dt("P\xE1ginas","cerca de "+Math.max(10,Math.round(t.pg[R]*.056)*10)),dt("ISBN",t.i[R]);let ft=ce("#f-aviso"),kt=t.x?.includes(t.id[R]);ft.hidden=!(kt||t.k[R]),ft.textContent=kt?"O ficheiro deste livro est\xE1 danificado e n\xE3o abre no Kobo.":"Este livro j\xE1 est\xE1 no teu Kobo.",ft.classList.toggle("mau",!!kt);let Ct=ce("#f-sin");Ct.textContent="",Ct.scrollTop=0,g(),_.classList.add("on");let jt=await h(R).catch(()=>"");o===R&&Ct.replaceChildren(...jt?jt.split(`
`).map(ae=>ye("p","",ae)):[ye("p","vazio","Este ficheiro n\xE3o traz sinopse.")])}let g=()=>{let R=ce("#f-add"),Q=r.has(o);R.innerHTML=(Q?"Devolver \xE0 prateleira":"P\xF4r no carrinho")+" <kbd>E</kbd>",R.classList.toggle("sim",Q)},y=()=>localStorage.setItem("bv_cart",JSON.stringify([...r].map(R=>t.id[R])));function T(){ce("#n").textContent=r.size,ce("#btn-cart").classList.toggle("tem",r.size>0),i.pintar([...r]),l==="carrinho"&&E(),o>=0&&g()}function M(R){if(r.has(R)){if(r.delete(R),i.esconder(R,!1),e.sfx.tirarCarrinho(),S("Voltou \xE0 prateleira: "+t.t[R]),o===R){y(),T(),i.closeBook();return}}else r.add(R),i.esconder(R,!0),e.sfx.carrinho(),S("No carrinho: "+t.t[R]);y(),T()}let A,S=R=>{let Q=ce("#aviso");Q.textContent=R,Q.classList.add("on"),clearTimeout(A),A=setTimeout(()=>Q.classList.remove("on"),2600)};function p(R,Q){let j=ye("li"),dt=ye("button","lv");dt.append(d(R),(()=>{let Ct=ye("span","tx");Ct.append(ye("b","",t.t[R]),ye("span","",u(R)));let jt=ye("span","sm");return jt.append(Wl(t.l[R]),ye("span","",t.sec[t.s[R]]+(t.k[R]?" \xB7 j\xE1 no Kobo":"")+(t.x?.includes(t.id[R])?" \xB7 danificado":""))),Ct.append(jt),Ct})());let ft=()=>{c=l,i.abrir(R)};dt.onclick=ft,dt.title="Ver capa e sinopse";let kt=ye("button","mini",Q?"Devolver \xE0 prateleira":"Ir \xE0 estante");if(kt.onclick=()=>Q?M(R):i.irLivro(R),j.append(dt),Q){let Ct=ye("button","mini","Ver");Ct.onclick=ft,j.append(Ct,kt)}else{r.has(R)||j.append(kt);let Ct=ye("button","mini"+(r.has(R)?" sim":""),r.has(R)?"No carrinho":"Levar");Ct.onclick=()=>{M(R),j.replaceWith(p(R))},j.append(Ct)}return j}function E(){ce("#c-lista").replaceChildren(...[...r].map(Q=>p(Q,!0))),ce("#c-vazio").hidden=r.size>0,ce("#c-exp").disabled=!r.size,ce("#c-limpar").hidden=!r.size,ce("#c-tot").textContent=r.size===1?"1 livro":r.size+" livros"}ce("#c-exp").onclick=async()=>{let R=[...r].map(j=>({id:t.id[j],titulo:t.t[j],autor:t.a[j],ano:t.y[j]||null,lingua:Hh[t.l[j]],seccao:t.sec[t.s[j]],no_kobo:!!t.k[j]})),Q=ce("#c-msg");Q.hidden=!1;try{let j=await fetch("/api/exportar",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({livros:R})});if(!j.ok)throw 0;let dt=await j.json();e.sfx.campainha(),Q.className="bom",Q.replaceChildren(ye("b","",`Lista guardada: ${dt.ficheiro}`),ye("span","",`Est\xE1 na pasta \u201Clistas\u201D, com ${dt.total} ${dt.total===1?"livro":"livros"}.`));for(let ft of r)i.esconder(ft,!1);r.clear(),y(),T()}catch{Q.className="mau",Q.textContent="N\xE3o consegui guardar a lista. Confirma que a janela \u201CAlfarrabista\u201D continua aberta e tenta de novo. O carrinho n\xE3o se perdeu."}},ce("#c-limpar").onclick=()=>{for(let R of r)i.esconder(R,!1);r.clear(),y(),T()};let N=ce("#q"),C=ce("#q-ling"),I="";for(let[R,Q]of[["","Todas"],["pt",""],["br",""],["x","Outras"]]){let j=ye("button",R===""?"on":"",Q);Q||j.append(Wl(R),ye("span","",R==="pt"?"Portugal":"Brasil")),j.onclick=()=>{I=R,[...C.children].forEach(dt=>dt.classList.toggle("on",dt===j)),H()},C.append(j)}function H(){let R=Cl(N.value.trim()).split(/\s+/).filter(Boolean),Q=ce("#q-res");if(!R.length&&!I){ce("#q-n").textContent=`${n.toLocaleString("pt-PT")} livros em ${i.pl.cnt.filter(Boolean).length} sec\xE7\xF5es`,Q.className="secs",Q.replaceChildren(...t.sec.flatMap((ft,kt)=>{if(!i.pl.cnt[kt])return[];let Ct=ye("li"),jt=ye("button","sec");return jt.append(ye("b","",ft),ye("span","",i.pl.cnt[kt].toLocaleString("pt-PT"))),jt.onclick=()=>i.irSec(kt),Ct.append(jt),Ct}));return}let j=[],dt=0;for(let ft=0;ft<n;ft++){if(I&&(I==="x"?t.l[ft]==="pt"||t.l[ft]==="br":t.l[ft]!==I))continue;let kt=!0;for(let Ct of R)if(!s[ft].includes(Ct)){kt=!1;break}if(kt){dt++;let Ct=R.length?s[ft].startsWith(R.join(" "))?0:Cl(t.a[ft]).includes(R.join(" "))?1:2:2;j.push([Ct,ft])}}j.sort((ft,kt)=>ft[0]-kt[0]||ft[1]-kt[1]),Q.className="",Q.replaceChildren(...j.slice(0,120).map(ft=>p(ft[1]))),ce("#q-n").textContent=dt?`${dt.toLocaleString("pt-PT")} ${dt===1?"livro":"livros"}${dt>120?", a mostrar os primeiros 120":""}`:"Nenhum livro com essas palavras. Experimenta s\xF3 o apelido do autor."}let D;N.oninput=()=>{clearTimeout(D),D=setTimeout(H,90)};function G(R){k(1),l=R,ce("#"+R).classList.add("on"),document.body.classList.add("painel"),R==="catalogo"&&(H(),setTimeout(()=>N.focus(),60),e.sfx.pagina()),R==="carrinho"&&(ce("#c-msg").hidden=!0,E())}function k(R){l&&(ce("#"+l).classList.remove("on"),l=null,document.body.classList.remove("painel"),document.activeElement?.blur?.(),R!==1&&i.lock())}let Z=R=>l===R?k():G(R);for(let R of document.querySelectorAll("[data-abre]"))R.onclick=()=>Z(R.dataset.abre);for(let R of document.querySelectorAll("[data-fecha]"))R.onclick=()=>k();ce("#f-add").onclick=()=>M(o),ce("#f-virar").onclick=i.virar,ce("#f-fechar").onclick=i.closeBook;for(let R of["musica","ambiente","efeitos"]){let Q=ce("#v-"+R);Q.value=e.vol[R]*100,Q.oninput=()=>e.setVol(R,Q.value/100)}let q={ligar:R=>`A ligar a ${R}\u2026`,direto:R=>`${R}, em direto.`,falha:R=>`Sem liga\xE7\xE3o a ${R}. A tentar de novo\u2026`,morta:R=>`${R} n\xE3o responde. Escolhe outra r\xE1dio.`,vazio:()=>"Ainda n\xE3o h\xE1 ficheiros. P\xF5e m\xFAsica na pasta \u201Cmusica\u201D e volta a escolher esta op\xE7\xE3o.",ficheiros:()=>"A tocar os ficheiros da pasta \u201Cmusica\u201D.",nada:()=>"S\xF3 os sons da biblioteca."},tt="",O=(R,Q)=>{R.classList.toggle("on",Q),R.setAttribute("aria-pressed",Q)},K=()=>{for(let R of ce("#r-lista").querySelectorAll("button"))O(R,R.dataset.u===tt)};e.aoMudar((R,Q,j)=>{tt=R==="radio"?j.u:"";for(let dt of ce("#v-fonte").children)O(dt,dt.dataset.f==="antena2"?tt===e.antena2.u:dt.dataset.f===R);K(),ce("#v-aviso").textContent=q[Q]?.(j.n)||""});for(let R of ce("#v-fonte").children)R.onclick=()=>R.dataset.f==="antena2"?e.fonte("radio",e.antena2):e.fonte(R.dataset.f);let at=ce("#r-q"),st=ce("#r-n"),bt=ce("#r-lista"),nt=new Intl.DisplayNames(["pt-PT"],{type:"region"}),Mt=R=>{try{return nt.of(R)}catch{return""}},yt=null,Nt="",mt=0;async function St(){let R=at.value.trim();if(!yt&&R.length<2){mt++,st.textContent="Escolhe um g\xE9nero ou escreve o nome de uma r\xE1dio.",bt.replaceChildren();return}let Q=++mt;st.textContent="A procurar\u2026";try{let j=await Df({tags:yt&&yt[1],texto:R,pais:Nt});if(Q!==mt)return;st.textContent=j.length?`${j.length===100?"As 100 mais ouvidas":j.length===1?"1 r\xE1dio":j.length+" r\xE1dios"}`:Nt?"Nenhuma em Portugal. Experimenta \u201CTodo o mundo\u201D.":"Nenhuma r\xE1dio encontrada. Experimenta outro g\xE9nero.",bt.replaceChildren(...j.map(dt=>{let ft=ye("li"),kt=ye("button","rd");return kt.dataset.u=dt.u,kt.append(ye("b","",dt.n),ye("span","",[Mt(dt.p),dt.t,dt.b?dt.b+" kbps":""].filter(Boolean).join(" \xB7 "))),kt.onclick=()=>e.fonte("radio",{n:dt.n,u:dt.u}),ft.append(kt),ft})),K()}catch{Q===mt&&(bt.replaceChildren(),st.textContent="N\xE3o consegui consultar a lista de r\xE1dios. Confirma a liga\xE7\xE3o \xE0 internet e tenta de novo.")}}let te=kh.map(R=>{let Q=ye("button","",R[0]);return Q.onclick=()=>{yt=yt===R?null:R,at.value="",te.forEach((j,dt)=>O(j,kh[dt]===yt)),St()},O(Q,!1),Q});ce("#r-gen").append(...te);let Gt=[["","Todo o mundo"],["PT","Portugal"]].map(([R,Q])=>{let j=ye("button","",Q);return j.onclick=()=>{Nt=R,Gt.forEach(dt=>O(dt,dt===j)),St()},O(j,!R),j});ce("#r-pais").append(...Gt);let Yt;at.oninput=()=>{yt=null,te.forEach(R=>O(R,!1)),clearTimeout(Yt),Yt=setTimeout(St,450)},St();let ie={hover:m,inspect:x,toggle:M,sinopse:h,fechar:k,alternar:Z,aberto:()=>l,joy:null,musica(){}};if(matchMedia("(pointer:coarse)").matches){let R=ce("#joy");R.hidden=!1;let Q=j=>{let dt=R.getBoundingClientRect(),ft=(j.clientX-dt.left)/dt.width*2-1,kt=(j.clientY-dt.top)/dt.height*2-1,Ct=Math.max(1,Math.hypot(ft,kt));ie.joy=[ft/Ct,kt/Ct],R.firstElementChild.style.transform=`translate(${ft/Ct*34}px,${kt/Ct*34}px)`};R.onpointerdown=j=>{j.stopPropagation(),R.setPointerCapture(j.pointerId),Q(j)},R.onpointermove=j=>{ie.joy&&Q(j)},R.onpointerup=R.onpointercancel=()=>{ie.joy=null,R.firstElementChild.style.transform=""}}try{for(let R of JSON.parse(localStorage.getItem("bv_cart")||"[]")){let Q=t.fr[R];Q!=null&&(r.add(Q),i.esconder(Q,!0))}}catch{}return setTimeout(T),ie}var As=i=>document.querySelector(i),xr=(i,t)=>{As("#carga i").style.width=t+"%",As("#carga span").textContent=i},gr=()=>new Promise(i=>{let t=0,e=()=>{t||(t=1,i())};requestAnimationFrame(e),setTimeout(e,60)});async function sv(){xr("A abrir o cat\xE1logo\u2026",8);let i=await(await fetch("/data/livros.json")).json();i.fr=Object.fromEntries(i.id.map(($,At)=>[$,At])),As(".sub").textContent=i.n===1?"Um livro, uma lareira acesa e chuva l\xE1 fora.":i.n.toLocaleString("pt-PT")+" livros, uma lareira acesa e chuva l\xE1 fora.",await Promise.all([document.fonts.load("700 40px Cinzel","A\xC7\xE3\u0160"),document.fonts.load('600 40px "EB Garamond"',"A\xC7\xE3\u0160\u0161"),document.fonts.load('italic 400 40px "EB Garamond"',"A\xE3"),document.fonts.load('400 40px "EB Garamond"',"A\xE3")]),xr("A acender os candeeiros\u2026",30),await gr();let t=As("#c"),e=new wl({canvas:t,antialias:!1,alpha:!1,depth:!1,powerPreference:"high-performance",stencil:!1});e.autoClear=!1,e.toneMapping=ia,e.toneMappingExposure=1.05;let n=new Wi;n.matrixWorldAutoUpdate=!0;let s=new Mn(68,1,.05,90);s.rotation.order="YXZ",s.position.set(0,1.64,5.2);let r=new ts(4);de.env.value=r.texture;let a=Mf(i);await pf("/data/luz.bin")!==a.A&&console.warn("O numero de alcovas mudou: correr node tools/luz.mjs");let o=un(n,a.A,a.alc);xr("A arrumar os livros nas estantes\u2026",58),await gr();let l=Sf(i,a),c=await new jr().loadAsync("/data/atlas.webp");c.colorSpace=Je,c.flipY=!1,c.anisotropy=2,xr("A gravar as lombadas a ouro\u2026",78),await gr();let h=new Ul(n,i,a,l,c);h.partes=o.partes,h.R=e;let u=new ts(128,{type:gn,generateMipmaps:!0,minFilter:Zn}),d=new Ji(.1,60,u);d.position.set(0,2.6,-a.A*3.3*.45),n.add(d),e.autoClear=!0,d.update(e,n),e.autoClear=!1,n.remove(d),de.env.value=u.texture;let f=0,m=0,_=null,x=128e4;function g(){f=innerWidth,m=innerHeight,e.setPixelRatio(Math.min(devicePixelRatio||1,Math.sqrt(26e5/(f*m)))),e.setSize(f,m,!1),s.aspect=f/m,s.updateProjectionMatrix(),_.tamanho(x),y()}let y=()=>{for(let $ of o.pts)$.uniforms.res.value=_.alvo.height/(2*Math.tan(34*Math.PI/180))*1.35},T=new Wi,M=new Mn(32,1,.05,20);T.add(new ea(16769728,.9));let A=new ir(16767400,2.7);A.position.set(-1.5,2,3);let S=new ir(8364287,.7);S.position.set(3,.5,1),T.add(A,S),_=Lf(e,n,s,T,M,o.letras),addEventListener("resize",g),g();let p={on:!1,i:-1,t:0,g:null,ry:0,rx:0,tr:0,tx:0,flip:0,zoom:1},E=($,At,zt,Vt)=>{let It=new si;It.moveTo(-$/2,-At/2),It.lineTo($/2,-At/2),It.lineTo($/2,At/2),It.lineTo(-$/2,At/2);let Ft=new pi(It,{depth:zt-2*Vt,bevelEnabled:!0,bevelSize:Vt,bevelOffset:-Vt,bevelThickness:Vt,bevelSegments:2});return Ft.translate(0,0,-(zt-2*Vt)/2),Ft},N=$=>{let At=new ms($);return At.colorSpace=Je,At.anisotropy=16,At};function C($,At,zt,Vt){let It=[],Ft="";for(let he of At.split(/\s+/))if($.measureText(Ft+" "+he).width>zt&&Ft){if(It.push(Ft),Ft=he,It.length>=Vt)return It[Vt-1]+="\u2026",It}else Ft=Ft?Ft+" "+he:he;return Ft&&It.push(Ft),It}function I($,At,zt){let Vt=document.createElement("canvas");Vt.height=1400,Vt.width=Math.round(1400*At/zt);let It=Vt.getContext("2d"),Ft=Vt.width;It.fillStyle="#"+i.bg[$],It.fillRect(0,0,Ft,1400);let he="#"+i.fg[$];It.fillStyle=he;for(let ze of[40,56,1230,1246])It.fillRect(Ft*.08,ze,Ft*.84,4);if(It.textAlign="center",It.textBaseline="middle",i.y[$]){let ze=Math.min(58,Ft*.34);It.font=`600 ${ze}px "EB Garamond",serif`,It.fillText(i.y[$],Ft/2,1312)}It.save(),It.translate(Ft/2,640),It.rotate(-Math.PI/2);let Kt=i.c[$]||i.t[$],Ie=Math.min(Ft*.42,110);do Ie-=2,It.font=`600 ${Ie}px "EB Garamond",serif`;while(Ie>30&&It.measureText(Kt).width>1120);It.fillText(Kt,0,-Ft*.12,1130);let qe=Math.min(Ft*.2,48);do qe-=1,It.font=`700 ${qe}px Cinzel,serif`;while(qe>16&&It.measureText(i.a[$].split(", ")[0].toUpperCase()).width>1100);It.fillText(i.a[$].split(", ")[0].toUpperCase(),0,Ft*.26,1130),It.restore();let le=It.createLinearGradient(0,0,Ft,0);return le.addColorStop(0,"#0006"),le.addColorStop(.3,"#fff1"),le.addColorStop(1,"#0007"),It.fillStyle=le,It.fillRect(0,0,Ft,1400),N(Vt)}function H($,At){let zt=document.createElement("canvas");zt.width=900,zt.height=Math.round(900/i.ar[$]);let Vt=zt.getContext("2d");Vt.fillStyle="#"+i.bg[$],Vt.fillRect(0,0,900,zt.height),Vt.fillStyle="#"+i.fg[$],Vt.textAlign="center",Vt.font="700 38px Cinzel,serif";let It=110;for(let he of C(Vt,(i.c[$]||i.t[$]).toUpperCase(),740,3))Vt.fillText(he,450,It),It+=48;It+=22,Vt.textAlign="left",Vt.font='400 30px "EB Garamond",serif';for(let he of C(Vt,At||"",740,Math.floor((zt.height-It-170)/39)))Vt.fillText(he,80,It),It+=39;Vt.fillStyle="#f4eedd",Vt.fillRect(590,zt.height-150,230,100),Vt.fillStyle="#111";let Ft=Cn(i.id[$]);for(let he=604;he<806;){let Kt=2+(Ft()*3|0)*2;Vt.fillRect(he,zt.height-140,Kt,62),he+=Kt+2+(Ft()*3|0)*2}return Vt.font='400 20px "EB Garamond",serif',Vt.fillText(i.i[$]||String(i.id[$]),622,zt.height-58),N(zt)}async function D($,At,zt){let Vt=await fetch($);if(!Vt.ok)throw 0;let It=await Vt.blob(),Ft=await createImageBitmap(It,{imageOrientation:"flipY"});if(zt){let[Ie,qe,le,ze]=zt,tn=Ft.width,en=Ft.height,Ye=await createImageBitmap(Ft,Math.round(Ie*tn),Math.round(ze*en),Math.round((1-Ie-le)*tn),Math.round((1-qe-ze)*en));Ft.close(),Ft=Ye}let he=Ft;Ft.height>At&&(he=await createImageBitmap(Ft,{resizeHeight:At,resizeWidth:Math.round(Ft.width*At/Ft.height),resizeQuality:"high"}),Ft.close());let Kt=new an(he);return Kt.flipY=!1,Kt.colorSpace=Je,Kt.anisotropy=16,Kt.needsUpdate=!0,Kt}function G(){let $=p.g;$&&(T.remove($),$.traverse(At=>{if(At.isMesh){At.geometry.dispose();for(let zt of[At.material].flat())zt.map?.dispose(),zt.dispose()}}),p.g=null)}function k($,At){p.on&&G();let zt=2,Vt=zt*i.ar[$],It=Math.max(.13,Ah(i.pg[$])/.22*2),Ft=new Ci,he=X=>new Jr({roughness:.55,...X}),Kt=.022,Ie="#"+i.bg[$],qe=document.createElement("canvas");qe.width=qe.height=64;let le=qe.getContext("2d");for(let X=0;X<64;X++)le.fillStyle=X%3?"#e9dcc0":"#cdbc99",le.fillRect(0,X,64,1);let ze=N(qe);ze.wrapS=ze.wrapT=Vi;let tn=new Ee(new Nn(Vt-.05,zt-.06,It-2*Kt),he({map:ze,roughness:.95}));{let X=tn.geometry.attributes.uv,Et=tn.geometry.attributes.normal;for(let Bt=0;Bt<X.count;Bt++)Math.abs(Et.getX(Bt))>.5?X.setXY(Bt,X.getY(Bt),X.getX(Bt)*It*4):X.setXY(Bt,X.getX(Bt),X.getY(Bt)*It*4)}tn.position.x=0,Ft.add(tn);let en=he({color:Ie}),Ye=he({color:16777215,roughness:.42}),Ln=he({roughness:.5}),$n=(X,Et,Bt)=>{let Pt=new Ee(E(Vt,zt,Kt,.006),en);Pt.position.z=Et;let Lt=new Ee(new Un(Vt-.004,zt-.004),X);Lt.position.z=Et+Math.sign(Et)*(Kt/2+.0012),Lt.rotation.y=Bt,Ft.add(Pt,Lt)};$n(Ye,It/2-Kt/2,0),$n(Ln,-It/2+Kt/2,Math.PI);let bi=10,rs=new on(It/2*1.18,It/2*1.18,zt,bi,1,!0,-Math.PI/2-1.01,2.02),b=new Ee(rs,he({map:I($,It,zt),roughness:.5}));b.position.x=-Vt/2+It/2*1.18*Math.cos(1.01),Ft.add(b);let B=document.createElement("canvas");B.width=300,B.height=Math.round(300/i.ar[$]),bf(B.getContext("2d"),i,$,0,0,300,B.height),Ye.map=N(B);let et=Ft,J=(X,Et)=>{if(p.g!==et){Et.dispose();return}X.map?.dispose(),X.map=Et,X.needsUpdate=!0};D("/covers/"+i.id[$]+".webp?3",400).then(X=>{et.hd||J(Ye,X)}).catch(()=>{}),D("/capa/"+i.id[$],1500,i.cr?.[i.id[$]]).then(X=>{et.hd=1,J(Ye,X)}).catch(()=>{}),Y.sinopse($).then(X=>J(Ln,H($,X))),T.add(Ft),Object.assign(p,{on:!0,i:$,t:0,g:Ft,ry:-1.45,rx:0,tr:.42,tx:0,flip:0,zoom:1,w:Vt,h:2,from:At,close:0}),de.uIns.value=$,mr.tirar(),j(),Y.inspect($)}function Z(){!p.on||p.close||(p.close=1,p.t=Math.min(p.t,1),mr.guardar(),Y.inspect(-1),Y.aberto()||Q())}let q=2e4,tt={},O=new V,K=0,at=-.02,st=0,bt=0,nt=1.64,Mt=68,yt=68,Nt=-1,mt=null,St=null,te=!1,Gt=0,Yt=0,ie=()=>Y.aberto()||p.on&&!p.close,R=()=>{if(clearTimeout(Yt),!Gt||dt()||ie()||!document.hasFocus())return;let $=()=>{clearTimeout(Yt),performance.now()<Gt&&(Yt=setTimeout(R,200))};try{t.requestPointerLock({unadjustedMovement:!1})?.catch?.($)}catch{$()}},Q=()=>{!te||matchMedia("(pointer:coarse)").matches||(Gt=performance.now()+2500,R())},j=()=>{Gt=0,clearTimeout(Yt),document.pointerLockElement&&document.exitPointerLock()},dt=()=>document.pointerLockElement===t,ft=()=>Y.aberto()||p.on||!te;document.addEventListener("pointerlockchange",()=>{dt()&&ie()&&j(),document.body.classList.toggle("preso",dt())});let kt=($,At,zt)=>{let Vt=zt*Mt/68;K-=$*Vt,at=Math.max(-1.45,Math.min(1.45,at-At*Vt))};t.addEventListener("pointerdown",$=>{$.button||(St={x:$.clientX,y:$.clientY,m:0,l:dt()},St.l||t.setPointerCapture($.pointerId))}),addEventListener("pointermove",$=>{if(p.on&&!p.close){St&&(p.tr+=($.clientX-St.x)*.008,p.tx=Math.max(-.9,Math.min(.9,p.tx+($.clientY-St.y)*.005)),St.x=$.clientX,St.y=$.clientY,St.m+=9);return}if(dt()){kt(Math.max(-160,Math.min(160,$.movementX)),Math.max(-160,Math.min(160,$.movementY)),.0021);return}if(mt=$.target===t?[$.clientX/f*2-1,1-$.clientY/m*2]:null,St&&!ft()){let At=$.clientX-St.x,zt=$.clientY-St.y;St.m+=Math.abs(At)+Math.abs(zt),St.m>5&&kt(-At,-zt,.0032),St.x=$.clientX,St.y=$.clientY}}),addEventListener("pointerup",()=>{let $=St;St=null,!(!$||ft())&&($.l||$.m<=5)&&(Nt>=0?Nt>=q?ot(Nt-q):Ct(Nt):$.l||Q())});let Ct=$=>k($,new V(l.x[$],l.y[$]+l.h[$]/2,l.z[$]));t.addEventListener("wheel",$=>{$.preventDefault(),p.on?p.zoom=Math.max(.7,Math.min(1.9,p.zoom*(1-$.deltaY*9e-4))):yt=Math.max(22,Math.min(72,yt+$.deltaY*.03))},{passive:!1}),addEventListener("keydown",$=>{if($.target.matches?.("input[type=text],input[type=search]")){$.key==="Escape"&&Y.fechar();return}if(!te)return;let At=$.code;if(!($.ctrlKey||$.metaKey||$.altKey)){if(At==="Escape"){p.on?Z():Y.fechar();return}if(At==="KeyF"||At==="Tab"){$.preventDefault(),p.on||(j(),Y.alternar("catalogo"));return}if(At==="KeyL"){p.on||(j(),Y.alternar("carrinho"));return}if(At==="KeyM"){p.on||(j(),Y.alternar("som"));return}if(At==="KeyE"&&!$.repeat){let zt=p.on?p.i:Nt%q;zt>=0&&!(Y.aberto()&&!p.on)&&Y.toggle(zt);return}if(At==="KeyR"&&p.on){jt();return}tt[At]=1,!$.repeat&&!dt()&&!St&&!ie()&&/^(Key[WASD]|Arrow)/.test(At)&&Q(),(At.startsWith("Arrow")||At==="Space")&&$.preventDefault()}}),addEventListener("keyup",$=>{tt[$.code]=0}),addEventListener("blur",()=>{for(let $ in tt)tt[$]=0});let jt=()=>{p.flip^=1,p.tr=p.flip?Math.PI+.35:.42,p.tx=0,mr.pagina()},ae=matchMedia("(prefers-reduced-motion:reduce)").matches?0:1;function pe($){let At=(tt.KeyW||tt.ArrowUp?1:0)-(tt.KeyS||tt.ArrowDown?1:0),zt=(tt.KeyD||tt.ArrowRight?1:0)-(tt.KeyA||tt.ArrowLeft?1:0);Y.joy&&(At-=Y.joy[1],zt+=Y.joy[0]),ft()&&(At=zt=0);let Vt=Math.hypot(At,zt)||1,It=(tt.ShiftLeft||tt.ShiftRight?4.6:2.35)*Math.min(1,Math.hypot(At,zt)),Ft=Math.sin(K),he=Math.cos(K),Kt=(-Ft*At+he*zt)/Vt*It,Ie=(-he*At-Ft*zt)/Vt*It,qe=1-Math.exp(-$*9);O.x+=(Kt-O.x)*qe,O.z+=(Ie-O.z)*qe;let le=s.position,ze=le.x,tn=le.z;le.x+=O.x*$,le.z+=O.z*$;let en=.27;for(let bi=0;bi<2;bi++)for(let[rs,b,B,et]of o.col){let J=Math.max(rs,Math.min(b,le.x)),X=Math.max(B,Math.min(et,le.z)),Et=le.x-J,Bt=le.z-X,Pt=Et*Et+Bt*Bt;if(!(Pt>=en*en))if(Pt>1e-9){let Lt=en/Math.sqrt(Pt);le.x=J+Et*Lt,le.z=X+Bt*Lt}else{let Lt=[[le.x-rs,-1,0],[b-le.x,1,0],[le.z-B,0,-1],[et-le.z,0,1]].sort((Zt,ee)=>Zt[0]-ee[0])[0];le.x+=Lt[1]*(Lt[0]+en),le.z+=Lt[2]*(Lt[0]+en)}}le.x=Math.max(-5.9+.35,Math.min(5.9-.35,le.x)),le.z=Math.max(o.Z1+.4,Math.min(o.Z0-.45,le.z));let Ln=Math.hypot(le.x-ze,le.z-tn)/$;Ln>.35?st+=$*(1+.37*Math.min(Ln,4.6)):Ln<.1&&(st=Math.floor(st)+.6),bt+=(Math.min(1,Ln/2.3)*ae-bt)*(1-Math.exp(-$*6));let $n=tt.KeyC?1:1.64;nt+=($n-nt)*(1-Math.exp(-$*8)),le.y=nt-Math.cos(st*2*Math.PI)*.0045*bt,s.rotation.set(at,K,0),Mt+=(yt-Mt)*(1-Math.exp(-$*10)),Math.abs(s.fov-Mt)>.01&&(s.fov=Mt,s.updateProjectionMatrix())}let z=As("#cortina"),Pe=0;async function F($,At,zt,Vt=0){z.classList.add("on"),await new Promise(It=>setTimeout(It,330)),s.position.x=$,s.position.z=At,K=zt,at=Vt,yt=Mt=68,O.set(0,0,0),_.corta();for(let It=0;It<4;It++)await gr();await new Promise(It=>setTimeout(It,160)),z.classList.remove("on")}let W=async $=>{let At=l.bay[l.bi[$]].f,zt=l.x[$]+At.dir*(l.k[$]?l.h[$]*i.ar[$]:l.t[$])/2,Vt=l.y[$]+l.h[$]/2,It=1.25;Y.fechar(),await F(zt,At.z+At.dir*It,At.dir>0?0:Math.PI,Math.atan2(Vt-1.64,It)),yt=52,de.uFind.value=$,Pe=8,Q()},P=async $=>{let At=a.alc.find(zt=>zt.sec===$);Y.fechar(),await F(At.s*1,-(At.k+.5)*3.3,-At.s*Math.PI/2,0),Q()},ht=null,it=null,ut=[],w=[],v=$=>{for(let he of[ht,it])he&&(n.remove(he),he.geometry.dispose());if(ht=it=null,ut=[],w=[],!$.length)return;let At=[],zt=[],Vt=0,It=0,Ft=o.cart;for(let he of $){let Kt=l.t[he]+.001;if(Vt+Kt>.47&&(Vt=0,It++,It>2))break;At.push([Ft.x+.24-Vt,.915-It*.35,Ft.z-.19]),zt.push(he),Vt+=Kt}ut=zt,w=At,ht=h.inst(zt,new pn(new V(Ft.x,.6,Ft.z),1),At),it=h.glyphs({f:{dir:-1,z:Ft.z},x0:Ft.x},{l:zt,p:At}),it.geometry.boundingSphere=ht.geometry.boundingSphere,n.add(ht,it)},U=($,At,zt)=>{let Vt=-1,It=zt;return ut.forEach((Ft,he)=>{let Kt=w[he],Ie=[Kt[0]-l.t[Ft],Kt[1],Kt[2]],qe=[Kt[0],Kt[1]+l.h[Ft],Kt[2]+l.d[Ft]],le=[$.x,$.y,$.z],ze=[At.x,At.y,At.z],tn=0,en=It;for(let Ye=0;Ye<3;Ye++){let Ln=1/(ze[Ye]||1e-9),$n=(Ie[Ye]-le[Ye])*Ln,bi=(qe[Ye]-le[Ye])*Ln;tn=Math.max(tn,Math.min($n,bi)),en=Math.min(en,Math.max($n,bi))}tn<=en&&tn<It&&(It=tn,Vt=q+Ft)}),Vt},ot=$=>{let At=w[ut.indexOf($)];k($,At?new V(At[0],At[1]+l.h[$]/2,At[2]):null)},Y=Nf({D:i,S:Gl,pl:a,irLivro:W,irSec:P,closeBook:Z,virar:jt,lock:Q,esconder:($,At)=>h.hide($,At),pintar:v,abrir:$=>{Y.fechar(1),k($,null)}}),pt=new V,_t=new V,rt=new V,ct=performance.now(),vt=0,Ot=14,L=0,lt=0,gt=0,Tt={get fps(){return 1e3/Ot},get gpu(){return Jt},temTimer:()=>!!Dt,escala($){Xt=$?1:0,$&&(_.escala=$,y()),Jt=0},get scale(){return _.escala},im:_,info:e.info,cam:s,bk:h,D:i,B:l,pl:a,ins:p,set yaw($){K=$},set pit($){at=$},set tf($){yt=$},get hov(){return Nt},S:Gl,ui:Y,scene:n,get trolley(){return[ut,w]},frame:dn,ir:F,abrir:Ct,irLivro:W,irSec:P,U:de};window.__bv=Tt,e.info.autoReset=!1;let wt=e.getContext(),Dt=wt.getExtension("EXT_disjoint_timer_query_webgl2"),$t=[],xt=null,Jt=0,Xt=0,Ut=0,oe=15e3,Xe=0;function dn($){if(Dt){for(;$t.length&&wt.getQueryParameter($t[0],wt.QUERY_RESULT_AVAILABLE);){let Kt=$t.shift();if(!wt.getParameter(Dt.GPU_DISJOINT_EXT)){let Ie=wt.getQueryParameter(Kt,wt.QUERY_RESULT)/1e6;Jt=Jt?Jt+(Ie-Jt)*.12:Ie}wt.deleteQuery(Kt)}$t.length<5&&lt%3===0&&(xt=wt.createQuery(),wt.beginQuery(Dt.TIME_ELAPSED_EXT,xt))}let At=$-ct,zt=Math.min(.05,Math.max(.001,At/1e3));if(ct=$,vt+=zt,lt++,de.uT.value=vt,de.uFl.value=.86+.1*Math.sin(vt*9.1)*Math.sin(vt*5.3)+.07*Math.sin(vt*17.7+1.3),e.info.reset(),pe(zt),s.updateMatrixWorld(),s.getWorldDirection(rt),h.update(s,rt),!ft()&&lt%2===0){dt()||!mt?pt.copy(rt):pt.set(mt[0],mt[1],.5).unproject(s).sub(s.position).normalize();let Kt=St&&!St.l&&St.m>5?-1:(Ie=>Ie>=0?Ie:h.pick(s.position,pt,2.6*Math.max(1,60/Mt)))(U(s.position,pt,2.6*Math.max(1,60/Mt)));Kt!==Nt&&(Nt=Kt,Kt>=0&&(mr.hover(),de.uHov.value=Kt,de.uHovA.value=0),Y.hover(Kt<0?Kt:Kt%q)),t.style.cursor=Kt>=0?"pointer":"grab"}else ft()&&Nt>=0&&(Nt=-1,Y.hover(-1));de.uHovA.value+=((Nt>=0?1:0)-de.uHovA.value)*(1-Math.exp(-zt*12)),Nt<0&&de.uHovA.value<.02&&(de.uHov.value=-1),Pe>0&&(Pe-=zt)<=0&&(de.uFind.value=-1);let Vt=s.position;Fh(Math.hypot(Vt.x,Vt.z-o.Z1),Math.hypot(Vt.x+2.35,Vt.z-o.Z0)),o.pend.rotation.z=Math.sin(vt*Math.PI)*.07,o.globe.rotation.y=vt*.05;let It=new Date;if(o.hands[0].rotation.z=(It.getHours()%12+It.getMinutes()/60)*Math.PI/6,o.hands[1].rotation.z=It.getMinutes()*Math.PI/30,p.on){p.t=p.close?Math.max(0,p.t-zt*3.2):Math.min(1,p.t+zt*1.7);let Kt=1-(1-p.t)**3,Ie=p.g;p.ry+=(p.tr-p.ry)*(1-Math.exp(-zt*9)),p.rx+=(p.tx-p.rx)*(1-Math.exp(-zt*9));let qe=f<900;M.aspect=f/m,M.updateProjectionMatrix();let le=2*Math.tan(16*Math.PI/180),ze=(qe?8.6:4.6)/p.zoom,tn=0,en=0;p.from&&(_t.copy(p.from).project(s),tn=Math.max(-1,Math.min(1,_t.x))*le/2*M.aspect,en=Math.max(-1,Math.min(1,_t.y))*le/2);let Ye=ze+(1-Kt)*9,Ln=qe?0:-le*M.aspect*.215*ze,$n=qe?le*ze*.24:0;Ie.position.set(tn*Ye*(1-Kt)+Ln*Kt,en*Ye*(1-Kt)+$n*Kt+Math.sin(vt*1.1)*.012,-Ye),Ie.rotation.set(p.rx+Math.sin(vt*.7)*.012,p.close?p.ry*Kt+1.45*(1-Kt):p.ry,0),p.close&&p.t<=0&&(G(),p.on=!1,de.uIns.value=-1)}let Ft=p.on&&!p.close?1:0;gt+=(Ft-gt)*(1-Math.exp(-zt*7)),h.calmo=Math.hypot(O.x,O.z)<1.2;let he=Nt>=0?de.uHovA.value<.98:de.uHovA.value>.02;if(_.desenha({foco:gt*.96,mexe:he||de.uFind.value>=0?1:0,livro:p.on,congela:p.on&&!p.close&&gt>.985}),xt&&(wt.endQuery(Dt.TIME_ELAPSED_EXT),$t.push(xt),xt=null),At<200){if(Ot+=(Math.min(At,120)-Ot)*.05,Xt||p.on)return;if(++L>50){L=0;let Kt=Dt&&Jt>0;(Kt?Jt>14||Ot>18.6&&Jt>8.5:Ot>19)&&_.escala>.54?(_.escala=Ot>20.5?.54:Math.max(.54,_.escala-.06),y(),oe=Math.min(oe*2,12e4),Ut=$+oe,Jt=0,L=-20):_.escala<=.541&&Ot>20.5&&x>1e6&&++Xe>1?(x=88e4,g(),Jt=0,L=-60):Kt&&Jt<9&&Ot<17.4&&_.escala<.85&&$>Ut&&(_.escala=Math.min(.85,_.escala+.04),y(),Ut=$+3e3,Jt=0,L=-20)}}}{let $=h.bays.find(Ft=>Ft.b.i1>Ft.b.i0),At=h.glyphs($.b),zt=await h.covers($);n.add(At),zt&&n.add(zt),At.frustumCulled=!1,zt&&(zt.frustumCulled=!1);let Vt=s.position.clone();k(0,null),p.t=.5;for(let Ft=0;Ft<3;Ft++)dn(performance.now()),await gr();await new Promise(Ft=>setTimeout(Ft,250)),dn(performance.now()),window.__keep=[At.material,zt?.material,...p.g.children.map(Ft=>Ft.material.clone())],G(),p.on=!1,p.i=-1,de.uIns.value=-1,gt=0,Y.inspect(-1),n.remove(At),zt&&n.remove(zt),At.geometry.dispose();let It=[];for(let Ft of[4,-2,-8]){s.position.z=Ft;for(let he=0;he<10;he++)dn(performance.now()),await gr()}s.position.copy(Vt)}let _r=$=>{dn($),requestAnimationFrame(_r)};requestAnimationFrame(_r),xr("Pronta.",100),document.body.classList.add("pronta"),As("#entrar").disabled=!1,As("#entrar").onclick=async()=>{te=!0,document.body.classList.add("dentro"),Q();let $=await Dh();Y.musica($)}}sv().catch(i=>{console.error(i),xr("N\xE3o foi poss\xEDvel abrir: "+i.message,100)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

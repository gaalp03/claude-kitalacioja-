(()=>{var Vu=0,Yc=1,Wu=2;var Qn=1,Xu=2,ks=3,On=0,ii=1,ai=2,ts=0,zs=1,Zc=2,$c=3,Kc=4,qu=5;var es=100,Yu=101,Zu=102,$u=103,Ku=104,Ju=200,ju=201,Qu=202,td=203,Jc=204,jc=205,ed=206,id=207,nd=208,sd=209,rd=210,od=211,ad=212,ld=213,cd=214,Xo=0,qo=1,Yo=2,As=3,Zo=4,$o=5,Ko=6,Jo=7,Qc=0,hd=1,ud=2,Qi=0,th=1,eh=2,ih=3,Vr=4,nh=5,sh=6,rh=7;var oh=300,is=301,Bs=302,Ca=303,Pa=304,Hi=1e3,Ki=1001,jo=1002,je=1003,dd=1004;var Wr=1005;var ui=1006,Ia=1007;var Wi=1008;var mi=1009,ah=1010,lh=1011,Hs=1012,La=1013,Xi=1014,Ci=1015,qi=1016,Da=1017,Na=1018,ns=1020,ch=35902,hh=35899,uh=1021,dh=1022,Yi=1023,pn=1026,vn=1027,Ua=1028,Fa=1029,kn=1030,Oa=1031;var ka=1033,Xr=33776,qr=33777,Yr=33778,Zr=33779,za=35840,Ba=35841,Ha=35842,Ga=35843,Va=36196,Wa=37492,Xa=37496,qa=37488,Ya=37489,$r=37490,Za=37491,$a=37808,Ka=37809,Ja=37810,ja=37811,Qa=37812,tl=37813,el=37814,il=37815,nl=37816,sl=37817,rl=37818,ol=37819,al=37820,ll=37821,cl=36492,hl=36494,ul=36495,dl=36283,fl=36284,Kr=36285,pl=36286;var dr=2300,Qo=2301,Vo=2302,Uc=2303,Fc=2400,Oc=2401,kc=2402;var fd=3200;var ml=0,pd=1,Mn="",De="srgb",fr="srgb-linear",pr="linear",Se="srgb";var Wo=7680;var md=519,gd=512,xd=513,yd=514,fh=515,_d=516,vd=517,ph=518,mh=519,Md=35044,gh=35048;var xh="300 es",Ti=2e3,Rs=2001;function ap(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function lp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function mr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function bd(){let s=mr("canvas");return s.style.display="block",s}var hu={},Cs=null;function yh(...s){let t="THREE."+s.shift();Cs?Cs("log",t,...s):console.log(t,...s)}function Sd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Gt(...s){s=Sd(s);let t="THREE."+s.shift();if(Cs)Cs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Wt(...s){s=Sd(s);let t="THREE."+s.shift();if(Cs)Cs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function cr(...s){let t=s.join(" ");t in hu||(hu[t]=!0,Gt(...s))}function wd(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Ed={[Xo]:Xo,[Yo]:Ko,[Zo]:Zo,[As]:$o,[qo]:qo,[Ko]:Yo,[Jo]:Jo,[$o]:As},Ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hc=Math.PI/180,ta=180/Math.PI;function Gs(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ri[s&255]+ri[s>>8&255]+ri[s>>16&255]+ri[s>>24&255]+"-"+ri[t&255]+ri[t>>8&255]+"-"+ri[t>>16&15|64]+ri[t>>24&255]+"-"+ri[e&63|128]+ri[e>>8&255]+"-"+ri[e>>16&255]+ri[e>>24&255]+ri[i&255]+ri[i>>8&255]+ri[i>>16&255]+ri[i>>24&255]).toLowerCase()}function re(s,t,e){return Math.max(t,Math.min(e,s))}function cp(s,t){return(s%t+t)%t}function uc(s,t,e){return(1-e)*s+e*t}function Td(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function _h(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hp(s,t){if(t.constructor===Float32Array)return s;let e=_h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function up(s,t){if(t.constructor===Float32Array)return s;let e=_h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Eh=class Eh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Eh.prototype.isVector2=!0;var at=Eh,ze=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,a=Math.sin(a*y)/M,l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+x*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(r/2),f=l(i/2),d=l(n/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-n)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(n+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(n+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-n)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Th=class Th{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=n+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return dc.copy(this).projectOnVector(t),this.sub(dc)}reflect(t){return this.sub(dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Th.prototype.isVector3=!0;var R=Th,dc=new R,uu=new ze,Ah=class Ah{constructor(t,e,i,n,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],x=n[0],m=n[3],g=n[6],y=n[1],M=n[4],_=n[7],b=n[2],S=n[5],v=n[8];return r[0]=o*x+a*y+l*b,r[3]=o*m+a*M+l*S,r[6]=o*g+a*_+l*v,r[1]=c*x+h*y+u*b,r[4]=c*m+h*M+u*S,r[7]=c*g+h*_+u*v,r[2]=f*x+d*y+p*b,r[5]=f*m+d*M+p*S,r[8]=f*g+d*_+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+i*f+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(a*i-n*o)*x,t[3]=f*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return cr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fc.makeScale(t,e)),this}rotate(t){return cr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fc.makeRotation(-t)),this}translate(t,e){return cr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ah.prototype.isMatrix3=!0;var Zt=Ah,fc=new Zt,du=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fu=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dp(){let s={enabled:!0,workingColorSpace:fr,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(n.r=fn(n.r),n.g=fn(n.g),n.b=fn(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(n.r=Ts(n.r),n.g=Ts(n.g),n.b=Ts(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Mn?pr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[fr]:{primaries:t,whitePoint:i,transfer:pr,toXYZ:du,fromXYZ:fu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:t,whitePoint:i,transfer:Se,toXYZ:du,fromXYZ:fu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:De}}}),s}var ue=dp();function fn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ts(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ds,ea=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ds===void 0&&(ds=mr("canvas")),ds.width=t.width,ds.height=t.height;let n=ds.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=ds}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=fn(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(fn(e[i]/255)*255):e[i]=fn(e[i]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fp=0,Ps=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(pc(n[o].image)):r.push(pc(n[o]))}else r=pc(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function pc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ea.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var pp=0,mc=new R,di=class s extends Ji{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Ki,n=Ki,r=ui,o=Wi,a=Yi,l=mi,c=s.DEFAULT_ANISOTROPY,h=Mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Gs(),this.name="",this.source=new Ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mc).x}get height(){return this.source.getSize(mc).y}get depth(){return this.source.getSize(mc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==oh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hi:t.x=t.x-Math.floor(t.x);break;case Ki:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hi:t.y=t.y-Math.floor(t.y);break;case Ki:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};di.DEFAULT_IMAGE=null;di.DEFAULT_MAPPING=oh;di.DEFAULT_ANISOTROPY=1;var Rh=class Rh{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(d+1)/2,b=(g+1)/2,S=(h+f)/4,v=(u+x)/4,w=(p+m)/4;return M>_&&M>b?M<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=S/i,r=v/i):_>b?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=S/n,r=w/n):b<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(b),i=v/r,n=w/r),this.set(i,n,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rh.prototype.isVector4=!0;var Re=Rh,ia=class extends Ji{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new di({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ui,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Ps(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends ia{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},gr=class extends di{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=je,this.minFilter=je,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var na=class extends di{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=je,this.minFilter=je,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ra=class Ra{constructor(t,e,i,n,r,o,a,l,c,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,h,u,f,d,p,x,m)}set(t,e,i,n,r,o,a,l,c,h,u,f,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ra().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),o=1/fs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mp,t,gp)}lookAt(t,e,i){let n=this.elements;return xi.subVectors(t,e),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),An.crossVectors(i,xi),An.lengthSq()===0&&(Math.abs(i.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),An.crossVectors(i,xi)),An.normalize(),yo.crossVectors(xi,An),n[0]=An.x,n[4]=yo.x,n[8]=xi.x,n[1]=An.y,n[5]=yo.y,n[9]=xi.y,n[2]=An.z,n[6]=yo.z,n[10]=xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],y=i[3],M=i[7],_=i[11],b=i[15],S=n[0],v=n[4],w=n[8],C=n[12],A=n[1],L=n[5],U=n[9],z=n[13],I=n[2],k=n[6],W=n[10],B=n[14],nt=n[3],X=n[7],Q=n[11],it=n[15];return r[0]=o*S+a*A+l*I+c*nt,r[4]=o*v+a*L+l*k+c*X,r[8]=o*w+a*U+l*W+c*Q,r[12]=o*C+a*z+l*B+c*it,r[1]=h*S+u*A+f*I+d*nt,r[5]=h*v+u*L+f*k+d*X,r[9]=h*w+u*U+f*W+d*Q,r[13]=h*C+u*z+f*B+d*it,r[2]=p*S+x*A+m*I+g*nt,r[6]=p*v+x*L+m*k+g*X,r[10]=p*w+x*U+m*W+g*Q,r[14]=p*C+x*z+m*B+g*it,r[3]=y*S+M*A+_*I+b*nt,r[7]=y*v+M*L+_*k+b*X,r[11]=y*w+M*U+_*W+b*Q,r[15]=y*C+M*z+_*B+b*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=l*d-c*f,M=a*d-c*u,_=a*f-l*u,b=o*d-c*h,S=o*f-l*h,v=o*u-a*h;return e*(x*y-m*M+g*_)-i*(p*y-m*b+g*S)+n*(p*M-x*b+g*v)-r*(p*_-x*S+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+n*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*a-i*o,M=e*l-n*o,_=e*c-r*o,b=i*l-n*a,S=i*c-r*a,v=n*c-r*l,w=h*x-u*p,C=h*m-f*p,A=h*g-d*p,L=u*m-f*x,U=u*g-d*x,z=f*g-d*m,I=y*z-M*U+_*L+b*A-S*C+v*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/I;return t[0]=(a*z-l*U+c*L)*k,t[1]=(n*U-i*z-r*L)*k,t[2]=(x*v-m*S+g*b)*k,t[3]=(f*S-u*v-d*b)*k,t[4]=(l*A-o*z-c*C)*k,t[5]=(e*z-n*A+r*C)*k,t[6]=(m*_-p*v-g*M)*k,t[7]=(h*v-f*_+d*M)*k,t[8]=(o*U-a*A+c*w)*k,t[9]=(i*A-e*U-r*w)*k,t[10]=(p*S-x*_+g*y)*k,t[11]=(u*_-h*S-d*y)*k,t[12]=(a*C-o*L-l*w)*k,t[13]=(e*L-i*C+n*w)*k,t[14]=(x*M-p*b-m*y)*k,t[15]=(h*b-u*M+f*y)*k,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,m=o*u,g=a*u,y=l*c,M=l*h,_=l*u,b=i.x,S=i.y,v=i.z;return n[0]=(1-(x+g))*b,n[1]=(d+_)*b,n[2]=(p-M)*b,n[3]=0,n[4]=(d-_)*S,n[5]=(1-(f+g))*S,n[6]=(m+y)*S,n[7]=0,n[8]=(p+M)*v,n[9]=(m-y)*v,n[10]=(1-(f+x))*v,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=fs.set(n[0],n[1],n[2]).length(),a=fs.set(n[4],n[5],n[6]).length(),l=fs.set(n[8],n[9],n[10]).length();r<0&&(o=-o),Oi.copy(this);let c=1/o,h=1/a,u=1/l;return Oi.elements[0]*=c,Oi.elements[1]*=c,Oi.elements[2]*=c,Oi.elements[4]*=h,Oi.elements[5]*=h,Oi.elements[6]*=h,Oi.elements[8]*=u,Oi.elements[9]*=u,Oi.elements[10]*=u,e.setFromRotationMatrix(Oi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,n,r,o,a=Ti,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Ti)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Rs)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Ti,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Ti)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Rs)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ra.prototype.isMatrix4=!0;var de=Ra,fs=new R,Oi=new de,mp=new R(0,0,0),gp=new R(1,1,1),An=new R,yo=new R,xi=new R,pu=new de,mu=new ze,vi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mu.setFromEuler(this),this.setFromQuaternion(mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xp=0,gu=new R,ps=new ze,ln=new de,_o=new R,ir=new R,yp=new R,_p=new ze,xu=new R(1,0,0),yu=new R(0,1,0),_u=new R(0,0,1),vu={type:"added"},vp={type:"removed"},ms={type:"childadded",child:null},gc={type:"childremoved",child:null},we=class s extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new R,e=new vi,i=new ze,n=new R(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new de},normalMatrix:{value:new Zt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.multiply(ps),this}rotateOnWorldAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.premultiply(ps),this}rotateX(t){return this.rotateOnAxis(xu,t)}rotateY(t){return this.rotateOnAxis(yu,t)}rotateZ(t){return this.rotateOnAxis(_u,t)}translateOnAxis(t,e){return gu.copy(t).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xu,t)}translateY(t){return this.translateOnAxis(yu,t)}translateZ(t){return this.translateOnAxis(_u,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ln.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?_o.copy(t):_o.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ln.lookAt(ir,_o,this.up):ln.lookAt(_o,ir,this.up),this.quaternion.setFromRotationMatrix(ln),n&&(ln.extractRotation(n.matrixWorld),ps.setFromRotationMatrix(ln),this.quaternion.premultiply(ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vu),ms.child=t,this.dispatchEvent(ms),ms.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vp),gc.child=t,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vu),ms.child=t,this.dispatchEvent(ms),ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,t,yp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,_p,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};we.DEFAULT_UP=new R(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var lt=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mp={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mp)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new lt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},vo={h:0,s:0,l:0};function xc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ue.workingColorSpace){if(t=cp(t,1),e=re(e,0,1),i=re(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=xc(o,r,t+1/3),this.g=xc(o,r,t),this.b=xc(o,r,t-1/3)}return ue.colorSpaceToWorking(this,n),this}setStyle(t,e=De){function i(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let i=Ad[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fn(t.r),this.g=fn(t.g),this.b=fn(t.b),this}copyLinearToSRGB(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return ue.workingToColorSpace(oi.copy(this),t),Math.round(re(oi.r*255,0,255))*65536+Math.round(re(oi.g*255,0,255))*256+Math.round(re(oi.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(oi.copy(this),e);let i=oi.r,n=oi.g,r=oi.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(oi.copy(this),e),t.r=oi.r,t.g=oi.g,t.b=oi.b,t}getStyle(t=De){ue.workingToColorSpace(oi.copy(this),t);let e=oi.r,i=oi.g,n=oi.b;return t!==De?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Rn),this.setHSL(Rn.h+t,Rn.s+e,Rn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Rn),t.getHSL(vo);let i=uc(Rn.h,vo.h,e),n=uc(Rn.s,vo.s,e),r=uc(Rn.l,vo.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oi=new qt;qt.NAMES=Ad;var yr=class s{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new qt(t),this.near=e,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Kn=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ki=new R,cn=new R,yc=new R,hn=new R,gs=new R,xs=new R,Mu=new R,_c=new R,vc=new R,Mc=new R,bc=new Re,Sc=new Re,wc=new Re,Ln=class s{constructor(t=new R,e=new R,i=new R){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),ki.subVectors(t,e),n.cross(ki);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){ki.subVectors(n,e),cn.subVectors(i,e),yc.subVectors(t,e);let o=ki.dot(ki),a=ki.dot(cn),l=ki.dot(yc),c=cn.dot(cn),h=cn.dot(yc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,hn)===null?!1:hn.x>=0&&hn.y>=0&&hn.x+hn.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hn.x),l.addScaledVector(o,hn.y),l.addScaledVector(a,hn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return bc.setScalar(0),Sc.setScalar(0),wc.setScalar(0),bc.fromBufferAttribute(t,e),Sc.fromBufferAttribute(t,i),wc.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(bc,r.x),o.addScaledVector(Sc,r.y),o.addScaledVector(wc,r.z),o}static isFrontFacing(t,e,i,n){return ki.subVectors(i,e),cn.subVectors(t,e),ki.cross(cn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),cn.subVectors(this.a,this.b),ki.cross(cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;gs.subVectors(n,i),xs.subVectors(r,i),_c.subVectors(t,i);let l=gs.dot(_c),c=xs.dot(_c);if(l<=0&&c<=0)return e.copy(i);vc.subVectors(t,n);let h=gs.dot(vc),u=xs.dot(vc);if(h>=0&&u<=h)return e.copy(n);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(gs,o);Mc.subVectors(t,r);let d=gs.dot(Mc),p=xs.dot(Mc);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(xs,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Mu.subVectors(r,n),a=(u-h)/(u-h+(d-p)),e.copy(n).addScaledVector(Mu,a);let g=1/(m+x+f);return o=x*g,a=f*g,e.copy(i).addScaledVector(gs,o).addScaledVector(xs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ai=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zi):zi.fromBufferAttribute(r,o),zi.applyMatrix4(t.matrixWorld),this.expandByPoint(zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mo.copy(i.boundingBox)),Mo.applyMatrix4(t.matrixWorld),this.union(Mo)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zi),zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nr),bo.subVectors(this.max,nr),ys.subVectors(t.a,nr),_s.subVectors(t.b,nr),vs.subVectors(t.c,nr),Cn.subVectors(_s,ys),Pn.subVectors(vs,_s),Xn.subVectors(ys,vs);let e=[0,-Cn.z,Cn.y,0,-Pn.z,Pn.y,0,-Xn.z,Xn.y,Cn.z,0,-Cn.x,Pn.z,0,-Pn.x,Xn.z,0,-Xn.x,-Cn.y,Cn.x,0,-Pn.y,Pn.x,0,-Xn.y,Xn.x,0];return!Ec(e,ys,_s,vs,bo)||(e=[1,0,0,0,1,0,0,0,1],!Ec(e,ys,_s,vs,bo))?!1:(So.crossVectors(Cn,Pn),e=[So.x,So.y,So.z],Ec(e,ys,_s,vs,bo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},un=[new R,new R,new R,new R,new R,new R,new R,new R],zi=new R,Mo=new Ai,ys=new R,_s=new R,vs=new R,Cn=new R,Pn=new R,Xn=new R,nr=new R,bo=new R,So=new R,qn=new R;function Ec(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){qn.fromArray(s,r);let a=n.x*Math.abs(qn.x)+n.y*Math.abs(qn.y)+n.z*Math.abs(qn.z),l=t.dot(qn),c=e.dot(qn),h=i.dot(qn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ve=new R,wo=new at,bp=0,me=class extends Ji{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Md,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=t!==void 0?_h(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)wo.fromBufferAttribute(this,e),wo.applyMatrix3(t),this.setXY(e,wo.x,wo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):up(t,this.array)}};var _r=class extends me{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var vr=class extends me{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Yt=class extends me{constructor(t,e,i){super(new Float32Array(t),e,i)}},Sp=new Ai,sr=new R,Tc=new R,Gi=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Sp.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);let e=sr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(sr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add(Tc)),this.expandByPoint(sr.copy(t.center).sub(Tc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},wp=0,Ei=new de,Ac=new we,Ms=new R,yi=new Ai,rr=new Ai,Je=new R,ve=class s extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ap(t)?vr:_r)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ei.makeRotationFromQuaternion(t),this.applyMatrix4(Ei),this}rotateX(t){return Ei.makeRotationX(t),this.applyMatrix4(Ei),this}rotateY(t){return Ei.makeRotationY(t),this.applyMatrix4(Ei),this}rotateZ(t){return Ei.makeRotationZ(t),this.applyMatrix4(Ei),this}translate(t,e,i){return Ei.makeTranslation(t,e,i),this.applyMatrix4(Ei),this}scale(t,e,i){return Ei.makeScale(t,e,i),this.applyMatrix4(Ei),this}lookAt(t){return Ac.lookAt(t),Ac.updateMatrix(),this.applyMatrix4(Ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];yi.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,yi.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let i=this.boundingSphere.center;if(yi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];rr.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(yi.min,rr.min),yi.expandByPoint(Je),Je.addVectors(yi.max,rr.max),yi.expandByPoint(Je)):(yi.expandByPoint(rr.min),yi.expandByPoint(rr.max))}yi.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)Je.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Je.fromBufferAttribute(a,c),l&&(Ms.fromBufferAttribute(t,c),Je.add(Ms)),n=Math.max(n,i.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new me(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new R,l[C]=new R;let h=new R,u=new R,f=new R,d=new at,p=new at,x=new at,m=new R,g=new R;function y(C,A,L){c[C]=c[A]=c[L]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,A),f.fromBufferAttribute(i,L),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,L),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let U=1/(p.x*x.y-x.x*p.y);isFinite(U)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(U),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(U),a[C].add(m),a[A].add(m),a[L].add(m),l[C].add(g),l[A].add(g),l[L].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,A=M.length;C<A;++C){let L=M[C],U=L.start,z=L.count;for(let I=U,k=U+z;I<k;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let _=new R,b=new R,S=new R,v=new R;function w(C){S.fromBufferAttribute(n,C),v.copy(S);let A=a[C];_.copy(A),_.sub(S.multiplyScalar(S.dot(A))).normalize(),b.crossVectors(v,A);let U=b.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,U)}for(let C=0,A=i.count;C<A;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new me(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new me(f,h,u)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Rc=new R,Ep=new R,Tp=new Zt,Bi=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Rc.subVectors(i,e).cross(Ep.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Rc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Tp.getNormalMatrix(t),n=this.coplanarPoint(Rc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ap=0,mn=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=zs,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jc,this.blendDst=jc,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wo,this.stencilZFail=Wo,this.stencilZPass=Wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Bi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new at().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var dn=new R,Cc=new R,Eo=new R,To=new R,Mr=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(dn.copy(this.origin).addScaledVector(this.direction,e),dn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Cc.copy(t).add(e).multiplyScalar(.5),Eo.copy(e).sub(t).normalize(),To.copy(this.origin).sub(Cc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Eo),a=To.dot(this.direction),l=-To.dot(Eo),c=To.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Cc).addScaledVector(Eo,f),d}intersectSphere(t,e){if(t.radius<0)return null;dn.subVectors(t.center,this.origin);let i=dn.dot(this.direction),n=dn.dot(dn)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,n=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,n=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,dn)!==null}intersectTriangle(t,e,i,n,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=i.x-o.x,y=i.y-o.y,M=i.z-o.z,_=Math.abs(l),b=Math.abs(c),S=Math.abs(h),v,w,C,A,L,U,z,I,k,W,B,nt;if(_>=b&&_>=S?(C=l,U=u,k=p,nt=g,l>=0?(v=c,w=h,A=f,L=d,z=x,I=m,W=y,B=M):(v=h,w=c,A=d,L=f,z=m,I=x,W=M,B=y)):b>=S?(C=c,U=f,k=x,nt=y,c>=0?(v=h,w=l,A=d,L=u,z=m,I=p,W=M,B=g):(v=l,w=h,A=u,L=d,z=p,I=m,W=g,B=M)):(C=h,U=d,k=m,nt=M,h>=0?(v=l,w=c,A=u,L=f,z=p,I=x,W=g,B=y):(v=c,w=l,A=f,L=u,z=x,I=p,W=y,B=g)),C===0)return null;let X=v/C,Q=w/C,it=1/C,Et=A-X*U,Dt=L-Q*U,Z=z-X*k,mt=I-Q*k,Tt=W-X*nt,Nt=B-Q*nt,vt=Tt*mt-Nt*Z,Ut=Et*Nt-Dt*Tt,be=Z*Dt-mt*Et;if(n){if(vt<0||Ut<0||be<0)return null}else if((vt<0||Ut<0||be<0)&&(vt>0||Ut>0||be>0))return null;let Ht=vt+Ut+be;if(Ht===0)return null;let ie=it*(vt*U+Ut*k+be*nt);return(Ht>0?ie<0:ie>0)?null:this.at(ie/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ti=class extends mn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bu=new de,Yn=new Mr,Ao=new Gi,Su=new R,Ro=new R,Co=new R,Po=new R,Pc=new R,Io=new R,wu=new R,Lo=new R,$t=class extends we{constructor(t=new ve,e=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){Io.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Pc.fromBufferAttribute(u,t),o?Io.addScaledVector(Pc,h):Io.addScaledVector(Pc.sub(e),h))}e.add(Io)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ao.copy(i.boundingSphere),Ao.applyMatrix4(r),Yn.copy(t.ray).recast(t.near),!(Ao.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(Ao,Su)===null||Yn.origin.distanceToSquared(Su)>(t.far-t.near)**2))&&(bu.copy(r).invert(),Yn.copy(t.ray).applyMatrix4(bu),!(i.boundingBox!==null&&Yn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Yn)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,b=M;_<b;_+=3){let S=a.getX(_),v=a.getX(_+1),w=a.getX(_+2);n=Do(this,g,t,i,c,h,u,S,v,w),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);n=Do(this,o,t,i,c,h,u,y,M,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,b=M;_<b;_+=3){let S=_,v=_+1,w=_+2;n=Do(this,g,t,i,c,h,u,S,v,w),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=m,M=m+1,_=m+2;n=Do(this,o,t,i,c,h,u,y,M,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function Rp(s,t,e,i,n,r,o,a){let l;if(t.side===ii?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===On,a),l===null)return null;Lo.copy(a),Lo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Lo);return c<e.near||c>e.far?null:{distance:c,point:Lo.clone(),object:s}}function Do(s,t,e,i,n,r,o,a,l,c){s.getVertexPosition(a,Ro),s.getVertexPosition(l,Co),s.getVertexPosition(c,Po);let h=Rp(s,t,e,i,Ro,Co,Po,wu);if(h){let u=new R;Ln.getBarycoord(wu,Ro,Co,Po,u),n&&(h.uv=Ln.getInterpolatedAttribute(n,a,l,c,u,new at)),r&&(h.uv1=Ln.getInterpolatedAttribute(r,a,l,c,u,new at)),o&&(h.normal=Ln.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new R,materialIndex:0};Ln.getNormal(Ro,Co,Po,f.normal),h.face=f,h.barycoord=u}return h}var br=class extends di{constructor(t=null,e=1,i=1,n,r,o,a,l,c=je,h=je,u,f){super(null,o,a,l,c,h,n,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ls=class extends me{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},bs=new de,Eu=new de,No=[],Tu=new Ai,Cp=new de,or=new $t,ar=new Gi,gn=class extends $t{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ls(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Cp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,bs),Tu.copy(t.boundingBox).applyMatrix4(bs),this.boundingBox.union(Tu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,bs),ar.copy(t.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(ar)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(or.geometry=this.geometry,or.material=this.material,or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ar.copy(this.boundingSphere),ar.applyMatrix4(i),t.ray.intersectsSphere(ar)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,bs),Eu.multiplyMatrices(i,bs),or.matrixWorld=Eu,or.raycast(t,No);for(let o=0,a=No.length;o<a;o++){let l=No[o];l.instanceId=r,l.object=this,e.push(l)}No.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new br(new Float32Array(n*this.count),n,this.count,Ua,Ci));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zn=new Gi,Pp=new at(.5,.5),Uo=new R,Dn=class{constructor(t=new Bi,e=new Bi,i=new Bi,n=new Bi,r=new Bi,o=new Bi){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ti,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],M=r[13],_=r[14],b=r[15];if(n[0].setComponents(c-o,d-h,g-p,b-y).normalize(),n[1].setComponents(c+o,d+h,g+p,b+y).normalize(),n[2].setComponents(c+a,d+u,g+x,b+M).normalize(),n[3].setComponents(c-a,d-u,g-x,b-M).normalize(),i)n[4].setComponents(l,f,m,_).normalize(),n[5].setComponents(c-l,d-f,g-m,b-_).normalize();else if(n[4].setComponents(c-l,d-f,g-m,b-_).normalize(),e===Ti)n[5].setComponents(c+l,d+f,g+m,b+_).normalize();else if(e===Rs)n[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(t){Zn.center.set(0,0,0);let e=Pp.distanceTo(t.center);return Zn.radius=.7071067811865476+e,Zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Uo.x=n.normal.x>0?t.max.x:t.min.x,Uo.y=n.normal.y>0?t.max.y:t.min.y,Uo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Au=new de,sa=class s{constructor(){this.coordinateSystem=Ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Au.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Dn),i[n].setFromProjectionMatrix(Au,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Dn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var ra=class extends mn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ru=new de,zc=new Mr,Fo=new Gi,Oo=new R,Sr=class extends we{constructor(t=new ve,e=new ra){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fo.copy(i.boundingSphere),Fo.applyMatrix4(n),Fo.radius+=r,t.ray.intersectsSphere(Fo)===!1)return;Ru.copy(n).invert(),zc.copy(t.ray).applyMatrix4(Ru);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let m=c.getX(p);Oo.fromBufferAttribute(u,m),Cu(Oo,m,l,n,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)Oo.fromBufferAttribute(u,p),Cu(Oo,p,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Cu(s,t,e,i,n,r,o){let a=zc.distanceSqToPoint(s);if(a<e){let l=new R;zc.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var wr=class extends di{constructor(t=[],e=is,i,n,r,o,a,l,c,h){super(t,e,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ri=class extends di{constructor(t,e,i,n,r,o,a,l,c){super(t,e,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xn=class extends di{constructor(t,e,i=Xi,n,r,o,a=je,l=je,c,h=pn,u=1){if(h!==pn&&h!==vn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Er=class extends xn{constructor(t,e=Xi,i=is,n,r,o=je,a=je,l,c=pn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Tr=class extends di{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},We=class s extends ve{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,n,o,2),p("x","z","y",1,-1,t,i,-e,n,o,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2));function p(x,m,g,y,M,_,b,S,v,w,C){let A=_/v,L=b/w,U=_/2,z=b/2,I=S/2,k=v+1,W=w+1,B=0,nt=0,X=new R;for(let Q=0;Q<W;Q++){let it=Q*L-z;for(let Et=0;Et<k;Et++){let Dt=Et*A-U;X[x]=Dt*y,X[m]=it*M,X[g]=I,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=S>0?1:-1,h.push(X.x,X.y,X.z),u.push(Et/v),u.push(1-Q/w),B+=1}}for(let Q=0;Q<w;Q++)for(let it=0;it<v;it++){let Et=f+it+k*Q,Dt=f+it+k*(Q+1),Z=f+(it+1)+k*(Q+1),mt=f+(it+1)+k*Q;l.push(Et,Dt,mt),l.push(Dt,Z,mt),nt+=6}a.addGroup(d,nt,C),d+=nt,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ds=class s extends ve{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=i*2+r,x=n+1,m=new R,g=new R;for(let y=0;y<=p;y++){let M=0,_=0,b=0,S=0;if(y<=i){let C=y/i,A=C*Math.PI/2;_=-h-t*Math.cos(A),b=t*Math.sin(A),S=-t*Math.cos(A),M=C*u}else if(y<=i+r){let C=(y-i)/r;_=-h+C*e,b=t,S=0,M=u+C*f}else{let C=(y-i-r)/i,A=C*Math.PI/2;_=h+t*Math.sin(A),b=t*Math.cos(A),S=t*Math.sin(A),M=u+f+C*u}let v=Math.max(0,Math.min(1,M/d)),w=0;y===0?w=.5/n:y===p&&(w=-.5/n);for(let C=0;C<=n;C++){let A=C/n,L=A*Math.PI*2,U=Math.sin(L),z=Math.cos(L);g.x=-b*z,g.y=_,g.z=b*U,a.push(g.x,g.y,g.z),m.set(-b*z,S,b*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+w,v)}if(y>0){let C=(y-1)*x;for(let A=0;A<n;A++){let L=C+A,U=C+A+1,z=y*x+A,I=y*x+A+1;o.push(L,U,z),o.push(U,I,z)}}}this.setIndex(o),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ar=class s extends ve{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new R,h=new at;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*n;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Be=class s extends ve{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],m=i/2,g=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(d,2));function y(){let _=new R,b=new R,S=0,v=(e-t)/i;for(let w=0;w<=r;w++){let C=[],A=w/r,L=A*(e-t)+t;for(let U=0;U<=n;U++){let z=U/n,I=z*l+a,k=Math.sin(I),W=Math.cos(I);b.x=L*k,b.y=-A*i+m,b.z=L*W,u.push(b.x,b.y,b.z),_.set(k,v,W).normalize(),f.push(_.x,_.y,_.z),d.push(z,1-A),C.push(p++)}x.push(C)}for(let w=0;w<n;w++)for(let C=0;C<r;C++){let A=x[C][w],L=x[C+1][w],U=x[C+1][w+1],z=x[C][w+1];(t>0||C!==0)&&(h.push(A,L,z),S+=3),(e>0||C!==r-1)&&(h.push(L,U,z),S+=3)}c.addGroup(g,S,0),g+=S}function M(_){let b=p,S=new at,v=new R,w=0,C=_===!0?t:e,A=_===!0?1:-1;for(let U=1;U<=n;U++)u.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;let L=p;for(let U=0;U<=n;U++){let I=U/n*l+a,k=Math.cos(I),W=Math.sin(I);v.x=C*W,v.y=m*A,v.z=C*k,u.push(v.x,v.y,v.z),f.push(0,A,0),S.x=k*.5+.5,S.y=W*.5*A+.5,d.push(S.x,S.y),p++}for(let U=0;U<n;U++){let z=b+U,I=L+U;_===!0?h.push(I,I+1,z):h.push(I+1,I,z),w+=3}c.addGroup(g,w,_===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ns=class s extends Be{constructor(t=1,e=1,i=32,n=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},oa=class s extends ve{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],o=[];a(n),c(i),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new R,_=new R,b=new R;for(let S=0;S<e.length;S+=3)d(e[S+0],M),d(e[S+1],_),d(e[S+2],b),l(M,_,b,y)}function l(y,M,_,b){let S=b+1,v=[];for(let w=0;w<=S;w++){v[w]=[];let C=y.clone().lerp(_,w/S),A=M.clone().lerp(_,w/S),L=S-w;for(let U=0;U<=L;U++)U===0&&w===S?v[w][U]=C:v[w][U]=C.clone().lerp(A,U/L)}for(let w=0;w<S;w++)for(let C=0;C<2*(S-w)-1;C++){let A=Math.floor(C/2);C%2===0?(f(v[w][A+1]),f(v[w+1][A]),f(v[w][A])):(f(v[w][A+1]),f(v[w+1][A+1]),f(v[w+1][A]))}}function c(y){let M=new R;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(y),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let y=new R;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let _=m(y)/2/Math.PI+.5,b=g(y)/Math.PI+.5;o.push(_,1-b)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let M=o[y+0],_=o[y+2],b=o[y+4],S=Math.max(M,_,b),v=Math.min(M,_,b);S>.9&&v<.1&&(M<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,M){let _=y*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function p(){let y=new R,M=new R,_=new R,b=new R,S=new at,v=new at,w=new at;for(let C=0,A=0;C<r.length;C+=9,A+=6){y.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),_.set(r[C+6],r[C+7],r[C+8]),S.set(o[A+0],o[A+1]),v.set(o[A+2],o[A+3]),w.set(o[A+4],o[A+5]),b.copy(y).add(M).add(_).divideScalar(3);let L=m(b);x(S,A+0,y,L),x(v,A+2,M,L),x(w,A+4,_,L)}}function x(y,M,_,b){b<0&&y.x===1&&(o[M]=y.x-1),_.x===0&&_.z===0&&(o[M]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Gt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(r-1);let h=i[n],f=i[n+1]-h,d=(o-h)/f;return(n+d)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let o=this.getPoint(n),a=this.getPoint(r),l=e||(o.isVector2?new at:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new R,n=[],r=[],o=[],a=new R,l=new de;for(let d=0;d<=t;d++){let p=d/t;n[d]=this.getTangentAt(p,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(n[d-1],n[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(re(n[d-1].dot(n[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(n[d],r[d])}if(e===!0){let d=Math.acos(re(r[0].dot(r[t]),-1,1));d/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],d*p)),o[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Us=class extends Mi{constructor(t=0,e=0,i=1,n=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new at){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(o?r=0:r=n),this.aClockwise===!0&&!o&&(r===n?r=-n:r=r-n);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},aa=class extends Us{constructor(t,e,i,n,r,o){super(t,e,i,i,n,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function vh(){let s=0,t=0,e=0,i=0;function n(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){n(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,n(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+i*a}}}var Pu=new R,Iu=new R,Ic=new vh,Lc=new vh,Dc=new vh,la=class extends Mi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new R){let i=e,n=this.points,r=n.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%r]:(Iu.subVectors(n[0],n[1]).add(n[0]),c=Iu);let u=n[a%r],f=n[(a+1)%r];if(this.closed||a+2<r?h=n[(a+2)%r]:(Pu.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Pu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Ic.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),Lc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),Dc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Ic.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Lc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Dc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Ic.calc(l),Lc.calc(l),Dc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new R().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lu(s,t,e,i,n){let r=(i-t)*.5,o=(n-e)*.5,a=s*s,l=s*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*s+e}function Ip(s,t){let e=1-s;return e*e*t}function Lp(s,t){return 2*(1-s)*s*t}function Dp(s,t){return s*s*t}function hr(s,t,e,i){return Ip(s,t)+Lp(s,e)+Dp(s,i)}function Np(s,t){let e=1-s;return e*e*e*t}function Up(s,t){let e=1-s;return 3*e*e*s*t}function Fp(s,t){return 3*(1-s)*s*s*t}function Op(s,t){return s*s*s*t}function ur(s,t,e,i,n){return Np(s,t)+Up(s,e)+Fp(s,i)+Op(s,n)}var Rr=class extends Mi{constructor(t=new at,e=new at,i=new at,n=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new at){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ur(t,n.x,r.x,o.x,a.x),ur(t,n.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ca=class extends Mi{constructor(t=new R,e=new R,i=new R,n=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new R){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ur(t,n.x,r.x,o.x,a.x),ur(t,n.y,r.y,o.y,a.y),ur(t,n.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cr=class extends Mi{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends Mi{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pr=class extends Mi{constructor(t=new at,e=new at,i=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new at){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(hr(t,n.x,r.x,o.x),hr(t,n.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends Mi{constructor(t=new R,e=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new R){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(hr(t,n.x,r.x,o.x),hr(t,n.y,r.y,o.y),hr(t,n.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ir=class extends Mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let i=e,n=this.points,r=(n.length-1)*t,o=Math.floor(r),a=r-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set(Lu(a,l.x,c.x,h.x,u.x),Lu(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new at().fromArray(n))}return this}},Bc=Object.freeze({__proto__:null,ArcCurve:aa,CatmullRomCurve3:la,CubicBezierCurve:Rr,CubicBezierCurve3:ca,EllipseCurve:Us,LineCurve:Cr,LineCurve3:ha,QuadraticBezierCurve:Pr,QuadraticBezierCurve3:ua,SplineCurve:Ir}),da=class extends Mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let o=n[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let o=r[n],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Bc[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Lr=class extends da{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Cr(this.currentPoint.clone(),new at(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new Pr(this.currentPoint.clone(),new at(t,e),new at(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,o){let a=new Rr(this.currentPoint.clone(),new at(t,e),new at(i,n),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ir(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,n,r,o),this}absarc(t,e,i,n,r,o){return this.absellipse(t,e,i,i,n,r,o),this}ellipse(t,e,i,n,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,o,a,l),this}absellipse(t,e,i,n,r,o,a,l){let c=new Us(t,e,i,n,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ji=class extends Lr{constructor(t){super(t),this.uuid=Gs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Lr().fromJSON(n))}return this}};function kp(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=Rd(s,0,n,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Vp(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,u=l;for(let f=e;f<n;f+=e){let d=s[f],p=s[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Dr(r,o,e,a,l,c,0),o}function Rd(s,t,e,i,n){let r;if(n===tm(s,t,e,i)>0)for(let o=t;o<e;o+=i)r=Du(o/i|0,s[o],s[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Du(o/i|0,s[o],s[o+1],r);return r&&Fs(r,r.next)&&(Ur(r),r=r.next),r}function Jn(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Fs(e,e.next)||Ue(e.prev,e,e.next)===0)){if(Ur(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Dr(s,t,e,i,n,r,o){if(!s)return;!o&&r&&Zp(s,i,n,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Bp(s,i,n,r):zp(s)){t.push(l.i,s.i,c.i),Ur(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Hp(Jn(s),t),Dr(s,t,e,i,n,r,2)):o===2&&Gp(s,t,e,i,n,r):Dr(Jn(s),t,e,i,n,r,1);break}}}function zp(s){let t=s.prev,e=s,i=s.next;if(Ue(t,e,i)>=0)return!1;let n=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(n,r,o),u=Math.min(a,l,c),f=Math.max(n,r,o),d=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&lr(n,a,r,l,o,c,p.x,p.y)&&Ue(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Bp(s,t,e,i){let n=s.prev,r=s,o=s.next;if(Ue(n,r,o)>=0)return!1;let a=n.x,l=r.x,c=o.x,h=n.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),x=Math.max(a,l,c),m=Math.max(h,u,f),g=Hc(d,p,t,e,i),y=Hc(x,m,t,e,i),M=s.prevZ,_=s.nextZ;for(;M&&M.z>=g&&_&&_.z<=y;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==n&&M!==o&&lr(a,h,l,u,c,f,M.x,M.y)&&Ue(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==n&&_!==o&&lr(a,h,l,u,c,f,_.x,_.y)&&Ue(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==n&&M!==o&&lr(a,h,l,u,c,f,M.x,M.y)&&Ue(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==n&&_!==o&&lr(a,h,l,u,c,f,_.x,_.y)&&Ue(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Hp(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Fs(i,n)&&Pd(i,e,e.next,n)&&Nr(i,n)&&Nr(n,i)&&(t.push(i.i,e.i,n.i),Ur(e),Ur(e.next),e=s=n),e=e.next}while(e!==s);return Jn(e)}function Gp(s,t,e,i,n,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Jp(o,a)){let l=Id(o,a);o=Jn(o,o.next),l=Jn(l,l.next),Dr(o,t,e,i,n,r,0),Dr(l,t,e,i,n,r,0);return}a=a.next}o=o.next}while(o!==s)}function Vp(s,t,e,i){let n=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:s.length,c=Rd(s,a,l,i,!1);c===c.next&&(c.steiner=!0),n.push(Kp(c))}n.sort(Wp);for(let r=0;r<n.length;r++)e=Xp(n[r],e);return e}function Wp(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function Xp(s,t){let e=qp(s,t);if(!e)return t;let i=Id(e,s);return Jn(i,i.next),Jn(e,e.next)}function qp(s,t){let e=t,i=s.x,n=s.y,r=-1/0,o;if(Fs(s,e))return e;do{if(Fs(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Cd(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);Nr(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Yp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Yp(s,t){return Ue(s.prev,s,t.prev)<0&&Ue(t.next,s,s.next)<0}function Zp(s,t,e,i){let n=s;do n.z===0&&(n.z=Hc(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,$p(n)}function $p(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(n=i,i=i.nextZ,a--):(n=o,o=o.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=o}r.nextZ=null,e*=2}while(t>1);return s}function Hc(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Kp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Cd(s,t,e,i,n,r,o,a){return(n-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(n-o)*(i-a)}function lr(s,t,e,i,n,r,o,a){return!(s===o&&t===a)&&Cd(s,t,e,i,n,r,o,a)}function Jp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!jp(s,t)&&(Nr(s,t)&&Nr(t,s)&&Qp(s,t)&&(Ue(s.prev,s,t.prev)||Ue(s,t.prev,t))||Fs(s,t)&&Ue(s.prev,s,s.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Fs(s,t){return s.x===t.x&&s.y===t.y}function Pd(s,t,e,i){let n=zo(Ue(s,t,e)),r=zo(Ue(s,t,i)),o=zo(Ue(e,i,s)),a=zo(Ue(e,i,t));return!!(n!==r&&o!==a||n===0&&ko(s,e,t)||r===0&&ko(s,i,t)||o===0&&ko(e,s,i)||a===0&&ko(e,t,i))}function ko(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function zo(s){return s>0?1:s<0?-1:0}function jp(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Pd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Nr(s,t){return Ue(s.prev,s,s.next)<0?Ue(s,t,s.next)>=0&&Ue(s,s.prev,t)>=0:Ue(s,t,s.prev)<0||Ue(s,s.next,t)<0}function Qp(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function Id(s,t){let e=Gc(s.i,s.x,s.y),i=Gc(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Du(s,t,e,i){let n=Gc(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Ur(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Gc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tm(s,t,e,i){let n=0;for(let r=t,o=e-i;r<e;r+=i)n+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return n}var Vc=class{static triangulate(t,e,i=2){return kp(t,e,i)}},$n=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Nu(t),Uu(i,t);let o=t.length;e.forEach(Nu);for(let l=0;l<e.length;l++)n.push(o),o+=e[l].length,Uu(i,e[l]);let a=Vc.triangulate(i,n);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Nu(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Uu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var yn=class s extends ve{constructor(t=new ji([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Yt(n,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:em,M,_=!1,b,S,v,w;if(g){M=g.getSpacedPoints(h),_=!0,f=!1;let et=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(h,et),S=new R,v=new R,w=new R}f||(m=0,d=0,p=0,x=0);let C=a.extractPoints(c),A=C.shape,L=C.holes;if(!$n.isClockWise(A)){A=A.reverse();for(let et=0,dt=L.length;et<dt;et++){let ct=L[et];$n.isClockWise(ct)&&(L[et]=ct.reverse())}}function z(et){let ct=10000000000000001e-36,At=et[0];for(let Mt=1;Mt<=et.length;Mt++){let Jt=Mt%et.length,Lt=et[Jt],ae=Lt.x-At.x,le=Lt.y-At.y,_e=ae*ae+le*le,F=Math.max(Math.abs(Lt.x),Math.abs(Lt.y),Math.abs(At.x),Math.abs(At.y)),He=ct*F*F;if(_e<=He){et.splice(Jt,1),Mt--;continue}At=Lt}}z(A),L.forEach(z);let I=L.length,k=A;for(let et=0;et<I;et++){let dt=L[et];A=A.concat(dt)}function W(et,dt,ct){return dt||Wt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(dt,ct)}let B=A.length;function nt(et,dt,ct){let At,Mt,Jt,Lt=et.x-dt.x,ae=et.y-dt.y,le=ct.x-et.x,_e=ct.y-et.y,F=Lt*Lt+ae*ae,He=Lt*_e-ae*le;if(Math.abs(He)>Number.EPSILON){let se=Math.sqrt(F),Te=Math.sqrt(le*le+_e*_e),xt=dt.x-ae/se,Fe=dt.y+Lt/se,Bt=ct.x-_e/Te,Xt=ct.y+le/Te,P=((Bt-xt)*_e-(Xt-Fe)*le)/(Lt*_e-ae*le);At=xt+Lt*P-et.x,Mt=Fe+ae*P-et.y;let E=At*At+Mt*Mt;if(E<=2)return new at(At,Mt);Jt=Math.sqrt(E/2)}else{let se=!1;Lt>Number.EPSILON?le>Number.EPSILON&&(se=!0):Lt<-Number.EPSILON?le<-Number.EPSILON&&(se=!0):Math.sign(ae)===Math.sign(_e)&&(se=!0),se?(At=-ae,Mt=Lt,Jt=Math.sqrt(F)):(At=Lt,Mt=ae,Jt=Math.sqrt(F/2))}return new at(At/Jt,Mt/Jt)}let X=[];for(let et=0,dt=k.length,ct=dt-1,At=et+1;et<dt;et++,ct++,At++)ct===dt&&(ct=0),At===dt&&(At=0),X[et]=nt(k[et],k[ct],k[At]);let Q=[],it,Et=X.concat();for(let et=0,dt=I;et<dt;et++){let ct=L[et];it=[];for(let At=0,Mt=ct.length,Jt=Mt-1,Lt=At+1;At<Mt;At++,Jt++,Lt++)Jt===Mt&&(Jt=0),Lt===Mt&&(Lt=0),it[At]=nt(ct[At],ct[Jt],ct[Lt]);Q.push(it),Et=Et.concat(it)}let Dt;if(m===0)Dt=$n.triangulateShape(k,L);else{let et=[],dt=[];for(let ct=0;ct<m;ct++){let At=ct/m,Mt=d*Math.cos(At*Math.PI/2),Jt=p*Math.sin(At*Math.PI/2)+x;for(let Lt=0,ae=k.length;Lt<ae;Lt++){let le=W(k[Lt],X[Lt],Jt);Ut(le.x,le.y,-Mt),At===0&&et.push(le)}for(let Lt=0,ae=I;Lt<ae;Lt++){let le=L[Lt];it=Q[Lt];let _e=[];for(let F=0,He=le.length;F<He;F++){let se=W(le[F],it[F],Jt);Ut(se.x,se.y,-Mt),At===0&&_e.push(se)}At===0&&dt.push(_e)}}Dt=$n.triangulateShape(et,dt)}let Z=Dt.length,mt=p+x;for(let et=0;et<B;et++){let dt=f?W(A[et],Et[et],mt):A[et];_?(v.copy(b.normals[0]).multiplyScalar(dt.x),S.copy(b.binormals[0]).multiplyScalar(dt.y),w.copy(M[0]).add(v).add(S),Ut(w.x,w.y,w.z)):Ut(dt.x,dt.y,0)}for(let et=1;et<=h;et++)for(let dt=0;dt<B;dt++){let ct=f?W(A[dt],Et[dt],mt):A[dt];_?(v.copy(b.normals[et]).multiplyScalar(ct.x),S.copy(b.binormals[et]).multiplyScalar(ct.y),w.copy(M[et]).add(v).add(S),Ut(w.x,w.y,w.z)):Ut(ct.x,ct.y,u/h*et)}for(let et=m-1;et>=0;et--){let dt=et/m,ct=d*Math.cos(dt*Math.PI/2),At=p*Math.sin(dt*Math.PI/2)+x;for(let Mt=0,Jt=k.length;Mt<Jt;Mt++){let Lt=W(k[Mt],X[Mt],At);Ut(Lt.x,Lt.y,u+ct)}for(let Mt=0,Jt=L.length;Mt<Jt;Mt++){let Lt=L[Mt];it=Q[Mt];for(let ae=0,le=Lt.length;ae<le;ae++){let _e=W(Lt[ae],it[ae],At);_?Ut(_e.x,_e.y+M[h-1].y,M[h-1].x+ct):Ut(_e.x,_e.y,u+ct)}}}Tt(),Nt();function Tt(){let et=n.length/3;if(f){let dt=0,ct=B*dt;for(let At=0;At<Z;At++){let Mt=Dt[At];be(Mt[2]+ct,Mt[1]+ct,Mt[0]+ct)}dt=h+m*2,ct=B*dt;for(let At=0;At<Z;At++){let Mt=Dt[At];be(Mt[0]+ct,Mt[1]+ct,Mt[2]+ct)}}else{for(let dt=0;dt<Z;dt++){let ct=Dt[dt];be(ct[2],ct[1],ct[0])}for(let dt=0;dt<Z;dt++){let ct=Dt[dt];be(ct[0]+B*h,ct[1]+B*h,ct[2]+B*h)}}i.addGroup(et,n.length/3-et,0)}function Nt(){let et=n.length/3,dt=0;vt(k,dt),dt+=k.length;for(let ct=0,At=L.length;ct<At;ct++){let Mt=L[ct];vt(Mt,dt),dt+=Mt.length}i.addGroup(et,n.length/3-et,1)}function vt(et,dt){let ct=et.length;for(;--ct>=0;){let At=ct,Mt=ct-1;Mt<0&&(Mt=et.length-1);for(let Jt=0,Lt=h+m*2;Jt<Lt;Jt++){let ae=B*Jt,le=B*(Jt+1),_e=dt+At+ae,F=dt+Mt+ae,He=dt+Mt+le,se=dt+At+le;Ht(_e,F,He,se)}}}function Ut(et,dt,ct){l.push(et),l.push(dt),l.push(ct)}function be(et,dt,ct){ie(et),ie(dt),ie(ct);let At=n.length/3,Mt=y.generateTopUV(i,n,At-3,At-2,At-1);oe(Mt[0]),oe(Mt[1]),oe(Mt[2])}function Ht(et,dt,ct,At){ie(et),ie(dt),ie(At),ie(dt),ie(ct),ie(At);let Mt=n.length/3,Jt=y.generateSideWallUV(i,n,Mt-6,Mt-3,Mt-2,Mt-1);oe(Jt[0]),oe(Jt[1]),oe(Jt[3]),oe(Jt[1]),oe(Jt[2]),oe(Jt[3])}function ie(et){n.push(l[et*3+0]),n.push(l[et*3+1]),n.push(l[et*3+2])}function oe(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return im(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Bc[n.type]().fromJSON(n)),new s(i,t.options)}},em={generateTopUV:function(s,t,e,i,n){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new at(r,o),new at(a,l),new at(c,h)]},generateSideWallUV:function(s,t,e,i,n,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[n*3],d=t[n*3+1],p=t[n*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new at(o,1-l),new at(c,1-u),new at(f,1-p),new at(x,1-g)]:[new at(a,1-l),new at(h,1-u),new at(d,1-p),new at(m,1-g)]}};function im(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Vi=class s extends oa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Fr=class s extends ve{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=re(n,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new R,f=new at,d=new R,p=new R,x=new R,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let y=0;y<=e;y++){let M=i+y*h*n,_=Math.sin(M),b=Math.cos(M);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*_,u.y=t[S].y,u.z=t[S].x*b,o.push(u.x,u.y,u.z),f.x=y/e,f.y=S/(t.length-1),a.push(f.x,f.y);let v=l[3*S+0]*_,w=l[3*S+1],C=l[3*S+0]*b;c.push(v,w,C)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){let _=M+y*t.length,b=_,S=_+t.length,v=_+t.length+1,w=_+1;r.push(b,S,w),r.push(v,w,S)}this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("uv",new Yt(a,2)),this.setAttribute("normal",new Yt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Oe=class s extends ve{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*f-o;for(let M=0;M<c;M++){let _=M*u-r;p.push(_,-y,0),x.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let M=y+c*g,_=y+c*(g+1),b=y+1+c*(g+1),S=y+1+c*g;d.push(M,_,S),d.push(_,b,S)}this.setIndex(d),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},_n=class s extends ve{constructor(t=.5,e=1,i=32,n=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/n,d=new R,p=new at;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){let g=r+m/i*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<n;x++){let m=x*(i+1);for(let g=0;g<i;g++){let y=g+m,M=y,_=y+i+1,b=y+i+2,S=y+1;a.push(M,_,S),a.push(_,b,S)}}this.setIndex(a),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ei=class s extends ve{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new R,f=new R,d=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let y=[],M=g/i,_=o+M*a,b=t*Math.cos(_),S=Math.sqrt(t*t-b*b),v=0;g===0&&o===0?v=.5/e:g===i&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let C=w/e,A=n+C*r;u.x=-S*Math.cos(A),u.y=b,u.z=S*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(C+v,1-M),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let M=h[g][y+1],_=h[g][y],b=h[g+1][y],S=h[g+1][y+1];(g!==0||o>0)&&d.push(M,_,S),(g!==i-1||l<Math.PI)&&d.push(_,b,S)}this.setIndex(d),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var jn=class s extends ve{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],f=new R,d=new R,p=new R;for(let x=0;x<=i;x++){let m=o+x/i*a;for(let g=0;g<=n;g++){let y=g/n*r;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/n),u.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=n;m++){let g=(n+1)*x+m-1,y=(n+1)*(x-1)+m-1,M=(n+1)*(x-1)+m,_=(n+1)*x+m;l.push(g,y,_),l.push(y,M,_)}this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ss(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Fu(n))n.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Fu(n[0])){let r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function li(s){let t={};for(let e=0;e<s.length;e++){let i=ss(s[e]);for(let n in i)t[n]=i[n]}return t}function Fu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function nm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Mh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var Ld={clone:ss,merge:li},sm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pi=class extends mn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sm,this.fragmentShader=rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=nm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new qt().setHex(n.value);break;case"v2":this.uniforms[i].value=new at().fromArray(n.value);break;case"v3":this.uniforms[i].value=new R().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Re().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Zt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new de().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fa=class extends pi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qt=class extends mn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var pa=class extends mn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ma=class extends mn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ss(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Bo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Nn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ga=class extends Nn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fc,endingEnd:Fc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Oc:r=t,a=2*e-i;break;case kc:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Oc:o=t,l=2*i-e;break;case kc:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(n-e),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*x+.5*p,_=d*m-d*x;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+y*o[c+b]+M*o[l+b]+_*o[u+b];return r}},xa=class extends Nn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ya=class extends Nn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},_a=class extends Nn{interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(n-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=d*f+p*2,y=u[g],M=u[g+1],_=t*f+p*2,b=h[_],S=h[_+1],v=am(i,e,y,b,n);r[p]=Dd(v,x,M,S,m)}return r}};function Dd(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function om(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function am(s,t,e,i,n){let r=(s-t)/(n-t);for(let o=0;o<8;o++){let a=Dd(r,t,e,i,n)-s;if(Math.abs(a)<1e-10)break;let l=om(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var bi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ss(e,this.TimeBufferType),this.values=Ss(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ss(t.times,Array),values:Ss(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Bo(t.settings)&&(i.settings={inTangents:Ss(t.settings.inTangents,Array),outTangents:Ss(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _a(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case dr:e=this.InterpolantFactoryMethodDiscrete;break;case Qo:e=this.InterpolantFactoryMethodLinear;break;case Vo:e=this.InterpolantFactoryMethodSmooth;break;case Uc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Gt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return Vo;case this.InterpolantFactoryMethodBezier:return Uc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Bo(this.settings)&&(Ou(this.settings.inTangents,t),Ou(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Bo(this.settings)&&(ku(this.settings.inTangents,t),ku(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Wt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&lp(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Vo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Bo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ou(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function ku(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}bi.prototype.ValueTypeName="";bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=Qo;var Un=class extends bi{constructor(t,e,i){super(t,e,i)}};Un.prototype.ValueTypeName="bool";Un.prototype.ValueBufferType=Array;Un.prototype.DefaultInterpolation=dr;Un.prototype.InterpolantFactoryMethodLinear=void 0;Un.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends bi{constructor(t,e,i,n){super(t,e,i,n)}};va.prototype.ValueTypeName="color";var Ma=class extends bi{constructor(t,e,i,n){super(t,e,i,n)}};Ma.prototype.ValueTypeName="number";var ba=class extends Nn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)ze.slerpFlat(r,0,o,c-a,o,c,l);return r}},Or=class extends bi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new ba(this.times,this.values,this.getValueSize(),t)}};Or.prototype.ValueTypeName="quaternion";Or.prototype.InterpolantFactoryMethodSmooth=void 0;var Fn=class extends bi{constructor(t,e,i){super(t,e,i)}};Fn.prototype.ValueTypeName="string";Fn.prototype.ValueBufferType=Array;Fn.prototype.DefaultInterpolation=dr;Fn.prototype.InterpolantFactoryMethodLinear=void 0;Fn.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends bi{constructor(t,e,i,n){super(t,e,i,n)}};Sa.prototype.ValueTypeName="vector";var wa=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nd=new wa,Ea=class{constructor(t){this.manager=t!==void 0?t:Nd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ea.DEFAULT_MATERIAL_NAME="__DEFAULT";var kr=class extends we{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},zr=class extends kr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Nc=new de,zu=new R,Bu=new R,Ta=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dn,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;zu.setFromMatrixPosition(t.matrixWorld),e.position.copy(zu),Bu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Nc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Nc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=n?n.z/r.x:1,a=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===Rs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ho=new R,Go=new ze,$i=new R,Br=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ho,Go,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Go,$i.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ho,Go,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Go,$i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},In=new R,Hu=new at,Gu=new at,hi=class extends Br{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ta*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ta*2*Math.atan(Math.tan(hc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(In.x,In.y).multiplyScalar(-t/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(In.x,In.y).multiplyScalar(-t/In.z)}getViewSize(t,e){return this.getViewBounds(t,Hu,Gu),e.subVectors(Gu,Hu)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hc*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Hr=class extends Br{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wc=class extends Ta{constructor(){super(new Hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gr=class extends kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new Wc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ws=-90,Es=1,Os=class extends we{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new hi(ws,Es,t,e);n.layers=this.layers,this.add(n);let r=new hi(ws,Es,t,e);r.layers=this.layers,this.add(r);let o=new hi(ws,Es,t,e);o.layers=this.layers,this.add(o);let a=new hi(ws,Es,t,e);a.layers=this.layers,this.add(a);let l=new hi(ws,Es,t,e);l.layers=this.layers,this.add(l);let c=new hi(ws,Es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Aa=class extends hi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var bh="\\[\\]\\.:\\/",lm=new RegExp("["+bh+"]","g"),Sh="[^"+bh+"]",cm="[^"+bh.replace("\\.","")+"]",hm=/((?:WC+[\/:])*)/.source.replace("WC",Sh),um=/(WCOD+)?/.source.replace("WCOD",cm),dm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),fm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),pm=new RegExp("^"+hm+um+dm+fm+"$"),mm=["material","materials","bones","map"],Xc=class{constructor(t,e,i){let n=i||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Pe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lm,"")}static parseTrackName(t){let e=pm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);mm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=Xc;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U_=new Float32Array(1);var Ch=class Ch{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};Ch.prototype.isMatrix2=!0;var qc=Ch;function wh(s,t,e,i){let n=gm(i);switch(e){case uh:return s*t;case Ua:return s*t/n.components*n.byteLength;case Fa:return s*t/n.components*n.byteLength;case kn:return s*t*2/n.components*n.byteLength;case Oa:return s*t*2/n.components*n.byteLength;case dh:return s*t*3/n.components*n.byteLength;case Yi:return s*t*4/n.components*n.byteLength;case ka:return s*t*4/n.components*n.byteLength;case Xr:case qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Yr:case Zr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ba:case Ga:return Math.max(s,16)*Math.max(t,8)/4;case za:case Ha:return Math.max(s,8)*Math.max(t,8)/2;case Va:case Wa:case qa:case Ya:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Xa:case $r:case Za:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ja:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case tl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case el:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case il:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case nl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case sl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case rl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ol:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case al:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ll:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case cl:case hl:case ul:return Math.ceil(s/4)*Math.ceil(t/4)*16;case dl:case fl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Kr:case pl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gm(s){switch(s){case mi:case ah:return{byteLength:1,components:1};case Hs:case lh:case qi:return{byteLength:2,components:1};case Da:case Na:return{byteLength:2,components:4};case Xi:case La:case Ci:return{byteLength:4,components:1};case ch:case hh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function nf(){let s=null,t=!1,e=null,i=null;function n(r,o){i=s.requestAnimationFrame(n),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function wm(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:r,update:o}}var Em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tm=`#ifdef USE_ALPHAHASH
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
#endif`,Am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Im=`#ifdef USE_AOMAP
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
#endif`,Lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dm=`#ifdef USE_BATCHING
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
#endif`,Nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,km=`#ifdef USE_IRIDESCENCE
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
#endif`,zm=`#ifdef USE_BUMPMAP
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zm=`#define PI 3.141592653589793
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
} // validated`,$m=`vec3 transformedNormal = objectNormal;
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
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t0="gl_FragColor = linearToOutputTexel( gl_FragColor );",e0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u0=`#ifdef USE_GRADIENTMAP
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
}`,d0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M0=`PhysicalMaterial material;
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
#endif`,b0=`uniform sampler2D dfgLUT;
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
}`,S0=`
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
#endif`,w0=`#if defined( RE_IndirectDiffuse )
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
#endif`,E0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,A0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,L0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N0=`#if defined( USE_POINTS_UV )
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
#endif`,U0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k0=`#if defined( USE_MORPHCOLORS )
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
#endif`,z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`#ifdef USE_MORPHTARGETS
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
#endif`,H0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Y0=`#ifdef USE_NORMALMAP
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
#endif`,Z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cg=`float getShadowMask() {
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
}`,hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eg=`uniform sampler2D t2D;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform float backgroundBlurriness;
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`#include <common>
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
}`,Ig=`#if DEPTH_PACKING == 3200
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
}`,Lg=`#define DISTANCE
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
}`,Dg=`#define DISTANCE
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`uniform float scale;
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
}`,Og=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,zg=`uniform vec3 diffuse;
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
}`,Bg=`#define LAMBERT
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
}`,Hg=`#define LAMBERT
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
}`,Gg=`#define MATCAP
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
}`,Vg=`#define MATCAP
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
}`,Wg=`#define NORMAL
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
}`,Xg=`#define NORMAL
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
}`,qg=`#define PHONG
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
}`,Yg=`#define PHONG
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
}`,Zg=`#define STANDARD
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
}`,$g=`#define STANDARD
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
}`,Kg=`#define TOON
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
}`,Jg=`#define TOON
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
}`,jg=`uniform float size;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,tx=`#include <common>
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
}`,ex=`uniform vec3 color;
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
}`,ix=`uniform float rotation;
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
}`,nx=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Em,alphahash_pars_fragment:Tm,alphamap_fragment:Am,alphamap_pars_fragment:Rm,alphatest_fragment:Cm,alphatest_pars_fragment:Pm,aomap_fragment:Im,aomap_pars_fragment:Lm,batching_pars_vertex:Dm,batching_vertex:Nm,begin_vertex:Um,beginnormal_vertex:Fm,bsdfs:Om,iridescence_fragment:km,bumpmap_pars_fragment:zm,clipping_planes_fragment:Bm,clipping_planes_pars_fragment:Hm,clipping_planes_pars_vertex:Gm,clipping_planes_vertex:Vm,color_fragment:Wm,color_pars_fragment:Xm,color_pars_vertex:qm,color_vertex:Ym,common:Zm,defaultnormal_vertex:$m,displacementmap_pars_vertex:Km,displacementmap_vertex:Jm,emissivemap_fragment:jm,emissivemap_pars_fragment:Qm,colorspace_fragment:t0,colorspace_pars_fragment:e0,envmap_fragment:i0,envmap_common_pars_fragment:n0,envmap_pars_fragment:s0,envmap_pars_vertex:r0,envmap_physical_pars_fragment:g0,envmap_vertex:o0,fog_vertex:a0,fog_pars_vertex:l0,fog_fragment:c0,fog_pars_fragment:h0,gradientmap_pars_fragment:u0,lightmap_pars_fragment:d0,lights_lambert_fragment:f0,lights_lambert_pars_fragment:p0,lights_pars_begin:m0,lights_toon_fragment:x0,lights_toon_pars_fragment:y0,lights_phong_fragment:_0,lights_phong_pars_fragment:v0,lights_physical_fragment:M0,lights_physical_pars_fragment:b0,lights_fragment_begin:S0,lights_fragment_maps:w0,lights_fragment_end:E0,lightprobes_pars_fragment:T0,logdepthbuf_fragment:A0,logdepthbuf_pars_fragment:R0,logdepthbuf_pars_vertex:C0,logdepthbuf_vertex:P0,map_fragment:I0,map_pars_fragment:L0,map_particle_fragment:D0,map_particle_pars_fragment:N0,metalnessmap_fragment:U0,metalnessmap_pars_fragment:F0,morphinstance_vertex:O0,morphcolor_vertex:k0,morphnormal_vertex:z0,morphtarget_pars_vertex:B0,morphtarget_vertex:H0,normal_fragment_begin:G0,normal_fragment_maps:V0,normal_pars_fragment:W0,normal_pars_vertex:X0,normal_vertex:q0,normalmap_pars_fragment:Y0,clearcoat_normal_fragment_begin:Z0,clearcoat_normal_fragment_maps:$0,clearcoat_pars_fragment:K0,iridescence_pars_fragment:J0,opaque_fragment:j0,packing:Q0,premultiplied_alpha_fragment:tg,project_vertex:eg,dithering_fragment:ig,dithering_pars_fragment:ng,roughnessmap_fragment:sg,roughnessmap_pars_fragment:rg,shadowmap_pars_fragment:og,shadowmap_pars_vertex:ag,shadowmap_vertex:lg,shadowmask_pars_fragment:cg,skinbase_vertex:hg,skinning_pars_vertex:ug,skinning_vertex:dg,skinnormal_vertex:fg,specularmap_fragment:pg,specularmap_pars_fragment:mg,tonemapping_fragment:gg,tonemapping_pars_fragment:xg,transmission_fragment:yg,transmission_pars_fragment:_g,uv_pars_fragment:vg,uv_pars_vertex:Mg,uv_vertex:bg,worldpos_vertex:Sg,background_vert:wg,background_frag:Eg,backgroundCube_vert:Tg,backgroundCube_frag:Ag,cube_vert:Rg,cube_frag:Cg,depth_vert:Pg,depth_frag:Ig,distance_vert:Lg,distance_frag:Dg,equirect_vert:Ng,equirect_frag:Ug,linedashed_vert:Fg,linedashed_frag:Og,meshbasic_vert:kg,meshbasic_frag:zg,meshlambert_vert:Bg,meshlambert_frag:Hg,meshmatcap_vert:Gg,meshmatcap_frag:Vg,meshnormal_vert:Wg,meshnormal_frag:Xg,meshphong_vert:qg,meshphong_frag:Yg,meshphysical_vert:Zg,meshphysical_frag:$g,meshtoon_vert:Kg,meshtoon_frag:Jg,points_vert:jg,points_frag:Qg,shadow_vert:tx,shadow_frag:ex,sprite_vert:ix,sprite_frag:nx},St={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},en={basic:{uniforms:li([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:li([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:li([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:li([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:li([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new qt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:li([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:li([St.points,St.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:li([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:li([St.common,St.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:li([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:li([St.sprite,St.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:li([St.common,St.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:li([St.lights,St.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};en.physical={uniforms:li([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var gl={r:0,b:0,g:0},sx=new de,sf=new Zt;sf.set(-1,0,0,0,1,0,0,0,1);function rx(s,t,e,i,n,r){let o=new qt(0),a=n===!0?0:1,l,c,h=null,u=0,f=null;function d(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let _=y.backgroundBlurriness>0;M=t.get(M,_)}return M}function p(y){let M=!1,_=d(y);_===null?m(o,a):_&&_.isColor&&(m(_,1),M=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(y,M){let _=d(M);_&&_.isCubeTexture?(c===void 0&&(c=new $t(new We(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:ss(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,S,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sx.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sf),c.material.toneMapped=ue.getTransfer(_.colorSpace)!==Se,(h!==_||u!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new $t(new Oe(2,2),new pi({name:"BackgroundMaterial",uniforms:ss(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ue.getTransfer(_.colorSpace)!==Se,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,M){y.getRGB(gl,Mh(s)),e.buffers.color.setClear(gl.r,gl.g,gl.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:x,dispose:g}}function ox(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,o=!1;function a(L,U,z,I,k){let W=!1,B=u(L,I,z,U);r!==B&&(r=B,c(r.object)),W=d(L,I,z,k),W&&p(L,I,z,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,_(L,U,z,I),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function u(L,U,z,I){let k=I.wireframe===!0,W=i[U.id];W===void 0&&(W={},i[U.id]=W);let B=L.isInstancedMesh===!0?L.id:0,nt=W[B];nt===void 0&&(nt={},W[B]=nt);let X=nt[z.id];X===void 0&&(X={},nt[z.id]=X);let Q=X[k];return Q===void 0&&(Q=f(l()),X[k]=Q),Q}function f(L){let U=[],z=[],I=[];for(let k=0;k<e;k++)U[k]=0,z[k]=0,I[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:z,attributeDivisors:I,object:L,attributes:{},index:null}}function d(L,U,z,I){let k=r.attributes,W=U.attributes,B=0,nt=z.getAttributes();for(let X in nt)if(nt[X].location>=0){let it=k[X],Et=W[X];if(Et===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(Et=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(Et=L.instanceColor)),it===void 0||it.attribute!==Et||Et&&it.data!==Et.data)return!0;B++}return r.attributesNum!==B||r.index!==I}function p(L,U,z,I){let k={},W=U.attributes,B=0,nt=z.getAttributes();for(let X in nt)if(nt[X].location>=0){let it=W[X];it===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(it=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(it=L.instanceColor));let Et={};Et.attribute=it,it&&it.data&&(Et.data=it.data),k[X]=Et,B++}r.attributes=k,r.attributesNum=B,r.index=I}function x(){let L=r.newAttributes;for(let U=0,z=L.length;U<z;U++)L[U]=0}function m(L){g(L,0)}function g(L,U){let z=r.newAttributes,I=r.enabledAttributes,k=r.attributeDivisors;z[L]=1,I[L]===0&&(s.enableVertexAttribArray(L),I[L]=1),k[L]!==U&&(s.vertexAttribDivisor(L,U),k[L]=U)}function y(){let L=r.newAttributes,U=r.enabledAttributes;for(let z=0,I=U.length;z<I;z++)U[z]!==L[z]&&(s.disableVertexAttribArray(z),U[z]=0)}function M(L,U,z,I,k,W,B){B===!0?s.vertexAttribIPointer(L,U,z,k,W):s.vertexAttribPointer(L,U,z,I,k,W)}function _(L,U,z,I){x();let k=I.attributes,W=z.getAttributes(),B=U.defaultAttributeValues;for(let nt in W){let X=W[nt];if(X.location>=0){let Q=k[nt];if(Q===void 0&&(nt==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),nt==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){let it=Q.normalized,Et=Q.itemSize,Dt=t.get(Q);if(Dt===void 0)continue;let Z=Dt.buffer,mt=Dt.type,Tt=Dt.bytesPerElement,Nt=mt===s.INT||mt===s.UNSIGNED_INT||Q.gpuType===La;if(Q.isInterleavedBufferAttribute){let vt=Q.data,Ut=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,be=Q.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Ht=0;Ht<X.locationSize;Ht++)g(X.location+Ht,vt.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Ht=0;Ht<X.locationSize;Ht++)m(X.location+Ht);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Ht=0;Ht<X.locationSize;Ht++)M(X.location+Ht,Et/X.locationSize,mt,it,Ut*Tt,(be+Et/X.locationSize*Ht)*Tt,Nt)}else{if(Q.isInstancedBufferAttribute){for(let vt=0;vt<X.locationSize;vt++)g(X.location+vt,Q.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let vt=0;vt<X.locationSize;vt++)m(X.location+vt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let vt=0;vt<X.locationSize;vt++)M(X.location+vt,Et/X.locationSize,mt,it,Et*Tt,Et/X.locationSize*vt*Tt,Nt)}}else if(B!==void 0){let it=B[nt];if(it!==void 0)switch(it.length){case 2:s.vertexAttrib2fv(X.location,it);break;case 3:s.vertexAttrib3fv(X.location,it);break;case 4:s.vertexAttrib4fv(X.location,it);break;default:s.vertexAttrib1fv(X.location,it)}}}}y()}function b(){C();for(let L in i){let U=i[L];for(let z in U){let I=U[z];for(let k in I){let W=I[k];for(let B in W)h(W[B].object),delete W[B];delete I[k]}}delete i[L]}}function S(L){if(i[L.id]===void 0)return;let U=i[L.id];for(let z in U){let I=U[z];for(let k in I){let W=I[k];for(let B in W)h(W[B].object),delete W[B];delete I[k]}}delete i[L.id]}function v(L){for(let U in i){let z=i[U];for(let I in z){let k=z[I];if(k[L.id]===void 0)continue;let W=k[L.id];for(let B in W)h(W[B].object),delete W[B];delete k[L.id]}}}function w(L){for(let U in i){let z=i[U],I=L.isInstancedMesh===!0?L.id:0,k=z[I];if(k!==void 0){for(let W in k){let B=k[W];for(let nt in B)h(B[nt].object),delete B[nt];delete k[W]}delete z[I],Object.keys(z).length===0&&delete i[U]}}}function C(){A(),o=!0,r!==n&&(r=n,c(r.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function ax(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function lx(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(v){return!(v!==Yi&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let w=v===qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==mi&&v!==Ci&&!w&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Gt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:b,samples:S}}function cx(s){let t=this,e=null,i=0,n=!1,r=!1,o=new Bi,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!n||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,M=y*4,_=g.clippingState||null;l.value=_,_=h(p,f,M,d);for(let b=0;b!==M;++b)_[b]=e[b];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=d;M!==x;++M,_+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Qr=class extends _i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new wr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new We(5,5,5),r=new pi({name:"CubemapFromEquirect",uniforms:ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ii,blending:ts});r.uniforms.tEquirect.value=e;let o=new $t(n,r),a=e.minFilter;return e.minFilter===Wi&&(e.minFilter=ui),new Os(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},Ud=256,hx=3,ux=20,rf=256,of=16,dx=3,fx=new R,px=new qt,Ws=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Os(1,10,null),this._boxMesh=new $t(new We(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=fx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(px));let m=new Os(i,n,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ud,Td(t))}_fromTexture(t,e){t.mapping===is||t.mapping===Bs?this._setSize(t.image.length===0?Ud:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Fd(t,!1,!1),i=Math.log2(t)-hx;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Fd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===is||t.mapping===Bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=kd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Od()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=mx(),this._integrationMaterial=gx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/of);for(let o=0;o<=i;o++){let a=s.lodToRoughness(o,i);if(o>i-dx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(rf*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=xx());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function Fd(s,t,e){return new Qr(s,{minFilter:Wi,generateMipmaps:t,type:qi,colorSpace:fr,depthBuffer:e})}function to(s,t,e){return new pi({name:s,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:ii,blending:ts,depthTest:!1,depthWrite:!1})}function mx(){return to("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rf}u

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
	`)}function gx(){return to("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:of}},`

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
	`)}function xx(){return to("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ux}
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
	`)}function Od(){return to("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kd(){return to("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function yx(s){let t=new WeakMap,e=new WeakMap,i=null;function n(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ca||d===Pa)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new Qr(p.height);return x.fromEquirectangularTexture(s,f),t.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Ca||d===Pa,x=d===is||d===Bs;if(p||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Ws(s)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new Ws(s)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===Ca?f.mapping=is:d===Pa&&(f.mapping=Bs),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function _x(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&cr("WebGLRenderer: "+i+" extension not supported."),n}}}function vx(s,t,e,i){let n={},r=new WeakMap,o=new FinalizationRegistry(p=>delete n[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete n[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return n[x.id]!==void 0||(x.addEventListener("dispose",a),n[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?vr:_r,_=new M(Math.ceil(y/3)*6,1),b=_.array;if(x!==null){let v=x.array;g=x.version;for(let w=0,C=0;w<y;w+=3){let A=v[w+0],L=v[w+1],U=v[w+2];b[C++]=A,b[C++]=L,b[C++]=L,b[C++]=U,b[C++]=U,b[C++]=A}}else{g=m.version;for(let v=0,w=0;v<y;v+=3){let C=v+0,A=v+1,L=v+2;b[w++]=C,b[w++]=A,b[w++]=A,b[w++]=L,b[w++]=L,b[w++]=C}}_.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,_)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in n){let x=n[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Mx(s,t,e){let i;function n(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){s.drawElements(i,f,r,u*o),e.update(f,i,1)}function c(u,f,d){d!==0&&(s.drawElementsInstanced(i,f,r,u*o,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];e.update(x,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function bx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Wt("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Sx(s,t,e){let i=new WeakMap,n=new Re;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let C=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let _=a.attributes.position.count*M,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*b*4*u),v=new gr(S,_,b,u);v.type=Ci,v.needsUpdate=!0;let w=M*4;for(let A=0;A<u;A++){let L=m[A],U=g[A],z=y[A],I=_*b*4*A;for(let k=0;k<L.count;k++){let W=k*w;d===!0&&(n.fromBufferAttribute(L,k),S[I+W+0]=n.x,S[I+W+1]=n.y,S[I+W+2]=n.z,S[I+W+3]=0),p===!0&&(n.fromBufferAttribute(U,k),S[I+W+4]=n.x,S[I+W+5]=n.y,S[I+W+6]=n.z,S[I+W+7]=0),x===!0&&(n.fromBufferAttribute(z,k),S[I+W+8]=n.x,S[I+W+9]=n.y,S[I+W+10]=n.z,S[I+W+11]=z.itemSize===4?n.w:1)}}f={count:u,texture:v,size:new at(_,b)},i.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function wx(s,t,e,i,n){let r=new WeakMap;function o(c){let h=n.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Ex={[th]:"LINEAR_TONE_MAPPING",[eh]:"REINHARD_TONE_MAPPING",[ih]:"CINEON_TONE_MAPPING",[Vr]:"ACES_FILMIC_TONE_MAPPING",[sh]:"AGX_TONE_MAPPING",[rh]:"NEUTRAL_TONE_MAPPING",[nh]:"CUSTOM_TONE_MAPPING"};function Tx(s,t,e,i,n,r){let o=new _i(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ve;h.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let u=new fa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new $t(h,u),d=new Hr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,M=[],_=!1;this.setSize=function(b,S){o.setSize(b,S),a!==null&&a.setSize(b,S),l!==null&&l.setSize(b,S);for(let v=0;v<M.length;v++){let w=M[v];w.setSize&&w.setSize(b,S)}},this.setEffects=function(b){M=b,_=M.length>0&&M[0].isRenderPass===!0;let S=o.width,v=o.height;M.length>0&&a===null&&(a=new _i(S,v,{type:qi,depthBuffer:!1,stencilBuffer:!1}),l=new _i(S,v,{type:qi,depthBuffer:!1,stencilBuffer:!1}));let w=n===!0&&M.some(C=>C.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new xn(S,v),r===!0&&(c.format=vn,c.type=ns)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let C=0;C<M.length;C++){let A=M[C];A.setSize&&A.setSize(S,v),w&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(b,S){if(m||b.toneMapping===Qi&&M.length===0)return!1;if(y=S,S!==null){let v=S.width,w=S.height;(o.width!==v||o.height!==w)&&this.setSize(v,w)}return _===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=Qi,!0},this.hasRenderPass=function(){return _},this.end=function(b,S){b.toneMapping=g,m=!0;let v=o,w=a;for(let C=0;C<M.length;C++){let A=M[C];A.enabled!==!1&&(A.render(b,w,v,S),A.needsSwap!==!1&&(v=w,w=w===a?l:a))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,u.defines={},ue.getTransfer(p)===Se&&(u.defines.SRGB_TRANSFER="");let C=Ex[x];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,b.setRenderTarget(y),b.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var af=new di,lf=new xn(1,1),cf=new Er(1),hf=new gr,uf=new na,df=new wr,zd=[],Bd=[],Hd=new Float32Array(16),Gd=new Float32Array(9),Vd=new Float32Array(4);function Xs(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=zd[n];if(r===void 0&&(r=new Float32Array(n),zd[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function qe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ye(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function _l(s,t){let e=Bd[t];e===void 0&&(e=new Int32Array(t),Bd[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Ax(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Rx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2fv(this.addr,t),Ye(e,t)}}function Cx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;s.uniform3fv(this.addr,t),Ye(e,t)}}function Px(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4fv(this.addr,t),Ye(e,t)}}function Ix(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Vd.set(i),s.uniformMatrix2fv(this.addr,!1,Vd),Ye(e,i)}}function Lx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Gd.set(i),s.uniformMatrix3fv(this.addr,!1,Gd),Ye(e,i)}}function Dx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Hd.set(i),s.uniformMatrix4fv(this.addr,!1,Hd),Ye(e,i)}}function Nx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Ux(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2iv(this.addr,t),Ye(e,t)}}function Fx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;s.uniform3iv(this.addr,t),Ye(e,t)}}function Ox(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4iv(this.addr,t),Ye(e,t)}}function kx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function zx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2uiv(this.addr,t),Ye(e,t)}}function Bx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;s.uniform3uiv(this.addr,t),Ye(e,t)}}function Hx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4uiv(this.addr,t),Ye(e,t)}}function vl(s){return s.version===0&&(s.compareFunction=mh,s.needsUpdate=!0),s}function Gx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=vl(lf):r=af,e.setTexture2D(t||r,n)}function Vx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||uf,n)}function Wx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=vl(cf):r=df,e.setTextureCube(t||r,n)}function Xx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||hf,n)}function qx(s){switch(s){case 5126:return Ax;case 35664:return Rx;case 35665:return Cx;case 35666:return Px;case 35674:return Ix;case 35675:return Lx;case 35676:return Dx;case 5124:case 35670:return Nx;case 35667:case 35671:return Ux;case 35668:case 35672:return Fx;case 35669:case 35673:return Ox;case 5125:return kx;case 36294:return zx;case 36295:return Bx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Wx;case 36289:case 36303:case 36311:case 36292:return Xx}}function Yx(s,t){s.uniform1fv(this.addr,t)}function Zx(s,t){let e=Xs(t,this.size,2);s.uniform2fv(this.addr,e)}function $x(s,t){let e=Xs(t,this.size,3);s.uniform3fv(this.addr,e)}function Kx(s,t){let e=Xs(t,this.size,4);s.uniform4fv(this.addr,e)}function Jx(s,t){let e=Xs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function jx(s,t){let e=Xs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Qx(s,t){let e=Xs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function ty(s,t){s.uniform1iv(this.addr,t)}function ey(s,t){s.uniform2iv(this.addr,t)}function iy(s,t){s.uniform3iv(this.addr,t)}function ny(s,t){s.uniform4iv(this.addr,t)}function sy(s,t){s.uniform1uiv(this.addr,t)}function ry(s,t){s.uniform2uiv(this.addr,t)}function oy(s,t){s.uniform3uiv(this.addr,t)}function ay(s,t){s.uniform4uiv(this.addr,t)}function ly(s,t,e){let i=this.cache,n=t.length,r=_l(e,n);qe(i,r)||(s.uniform1iv(this.addr,r),Ye(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=vl(lf):o=af;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,r[a])}function cy(s,t,e){let i=this.cache,n=t.length,r=_l(e,n);qe(i,r)||(s.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||uf,r[o])}function hy(s,t,e){let i=this.cache,n=t.length,r=_l(e,n);qe(i,r)||(s.uniform1iv(this.addr,r),Ye(i,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=vl(cf):o=df;for(let a=0;a!==n;++a)e.setTextureCube(t[a]||o,r[a])}function uy(s,t,e){let i=this.cache,n=t.length,r=_l(e,n);qe(i,r)||(s.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||hf,r[o])}function dy(s){switch(s){case 5126:return Yx;case 35664:return Zx;case 35665:return $x;case 35666:return Kx;case 35674:return Jx;case 35675:return jx;case 35676:return Qx;case 5124:case 35670:return ty;case 35667:case 35671:return ey;case 35668:case 35672:return iy;case 35669:case 35673:return ny;case 5125:return sy;case 36294:return ry;case 36295:return oy;case 36296:return ay;case 35678:case 36198:case 36298:case 36306:case 35682:return ly;case 35679:case 36299:case 36307:return cy;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return uy}}var Lh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=qx(e.type)}},Dh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dy(e.type)}},Nh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},Ph=/(\w+)(\])?(\[|\.)?/g;function Wd(s,t){s.seq.push(t),s.map[t.id]=t}function fy(s,t,e){let i=s.name,n=i.length;for(Ph.lastIndex=0;;){let r=Ph.exec(i),o=Ph.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){Wd(e,c===void 0?new Lh(a,s,t):new Dh(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Nh(a),Wd(e,u)),e=u}}}var Vs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);fy(a,l,this)}let n=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function Xd(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var py=37297,my=0;function gy(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var qd=new Zt;function xy(s){ue._getMatrix(qd,ue.workingColorSpace,s);let t=`mat3( ${qd.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(s)){case pr:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Yd(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+gy(s.getShaderSource(t),a)}else return r}function yy(s,t){let e=xy(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _y={[th]:"Linear",[eh]:"Reinhard",[ih]:"Cineon",[Vr]:"ACESFilmic",[sh]:"AgX",[rh]:"Neutral",[nh]:"Custom"};function vy(s,t){let e=_y[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xl=new R;function My(){ue.getLuminanceCoefficients(xl);let s=xl.x.toFixed(4),t=xl.y.toFixed(4),e=xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function by(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function Sy(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function wy(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function jr(s){return s!==""}function Zd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $d(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ey=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uh(s){return s.replace(Ey,Ty)}function Ty(s,t){let e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Uh(e)}var Ay=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kd(s){return s.replace(Ay,Ry)}function Ry(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Jd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Cy={[Qn]:"SHADOWMAP_TYPE_PCF",[ks]:"SHADOWMAP_TYPE_VSM"};function Py(s){return Cy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Iy={[Bs]:"ENVMAP_MODE_REFRACTION"};function Ly(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Iy[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dy={[Qc]:"ENVMAP_BLENDING_MULTIPLY",[hd]:"ENVMAP_BLENDING_MIX",[ud]:"ENVMAP_BLENDING_ADD"};function Ny(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Dy[s.combine]||"ENVMAP_BLENDING_NONE"}function Uy(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Py(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ly(e),u=Ny(e),f=by(e),d=Sy(r),p=n.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(jr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(jr).join(`
`),m.length>0&&(m+=`
`)):(x=[Jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),m=[Jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qi?"#define TONE_MAPPING":"",e.toneMapping!==Qi?ee.tonemapping_pars_fragment:"",e.toneMapping!==Qi?vy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,yy("linearToOutputTexel",e.outputColorSpace),My(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jr).join(`
`)),o=Uh(o),o=Zd(o,e),o=$d(o,e),a=Uh(a),a=Zd(a,e),a=$d(a,e),o=Kd(o),a=Kd(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+o,M=g+m+a,_=Xd(n,n.VERTEX_SHADER,y),b=Xd(n,n.FRAGMENT_SHADER,M);n.attachShader(p,_),n.attachShader(p,b),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function S(A){if(s.debug.checkShaderErrors){let L=n.getProgramInfoLog(p)||"",U=n.getShaderInfoLog(_)||"",z=n.getShaderInfoLog(b)||"",I=L.trim(),k=U.trim(),W=z.trim(),B=!0,nt=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,_,b);else{let X=Yd(n,_,"vertex"),Q=Yd(n,b,"fragment");Wt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+X+`
`+Q)}else I!==""?Gt("WebGLProgram: Program Info Log:",I):(k===""||W==="")&&(nt=!1);nt&&(A.diagnostics={runnable:B,programLog:I,vertexShader:{log:k,prefix:x},fragmentShader:{log:W,prefix:m}})}n.deleteShader(_),n.deleteShader(b),v=new Vs(n,p),w=wy(n,p)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(p,py)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=my++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=b,this}var Fy=0,Fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Oh(t),e.set(t,i)),i}},Oh=class{constructor(t){this.id=Fy++,this.code=t,this.usedTimes=0}};function Oy(s){return s===kn||s===$r||s===Kr}function ky(s,t,e,i,n,r){let o=new xr,a=new Fh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,w,C,A,L,U){let z=A.fog,I=L.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=t.get(v.envMap||k,W),nt=f[v.type],X=i.precision;v.precision!==null&&(X=i.getMaxPrecision(v.precision),X!==v.precision&&Gt("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));let Q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,it=Q!==void 0?Q.length:0,Et=0;I.morphAttributes.position!==void 0&&(Et=1),I.morphAttributes.normal!==void 0&&(Et=2),I.morphAttributes.color!==void 0&&(Et=3);let Dt,Z,mt,Tt;if(nt){let bt=en[nt];Dt=bt.vertexShader,Z=bt.fragmentShader}else{Dt=v.vertexShader,Z=v.fragmentShader;let bt=a.getVertexShaderStage(v),Ee=a.getFragmentShaderStage(v);a.update(v,bt,Ee),mt=bt.id,Tt=Ee.id}let Nt=s.getRenderTarget(),vt=s.state.buffers.depth.getReversed(),Ut=L.isInstancedMesh===!0,be=L.isBatchedMesh===!0,Ht=!!v.map,ie=!!v.matcap,oe=!!B,et=oe&&B.isPMREMTexture===!0,dt=!!v.aoMap,ct=!!v.lightMap,At=!!v.bumpMap&&v.wireframe===!1,Mt=!!v.normalMap,Jt=!!v.displacementMap,Lt=!!v.emissiveMap,ae=!!v.metalnessMap,le=!!v.roughnessMap,_e=v.anisotropy>0,F=v.clearcoat>0,He=v.diffuseRoughness>0,se=v.dispersion>0,Te=v.retroreflectivity>0,xt=v.iridescence>0,Fe=v.sheen>0,Bt=v.transmission>0,Xt=_e&&!!v.anisotropyMap,P=F&&!!v.clearcoatMap,E=F&&!!v.clearcoatNormalMap,G=F&&!!v.clearcoatRoughnessMap,st=He&&!!v.diffuseRoughnessMap,tt=xt&&!!v.iridescenceMap,ht=xt&&!!v.iridescenceThicknessMap,yt=Fe&&!!v.sheenColorMap,$=Fe&&!!v.sheenRoughnessMap,K=!!v.specularMap,ft=!!v.specularColorMap,D=!!v.specularIntensityMap,j=Bt&&!!v.transmissionMap,Y=Bt&&!!v.thicknessMap,pt=!!v.gradientMap,ot=!!v.alphaMap,ut=v.alphaTest>0,Ft=!!v.alphaHash,te=!!v.extensions,rt=Qi;v.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(rt=s.toneMapping);let kt=et?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,jt={shaderID:nt,shaderType:v.type,shaderName:v.name,vertexShader:Dt,fragmentShader:Z,defines:v.defines,customVertexShaderID:mt,customFragmentShaderID:Tt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:be,batchingColor:be&&L._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&L.instanceColor!==null,instancingMorph:Ut&&L.morphTexture!==null,outputColorSpace:Nt===null?s.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ht,matcap:ie,envMap:oe,envMapMode:oe&&B.mapping,envMapPMREM:et,envMapMaxLod:et?kt.length-1:null,envMapSize:et?kt[0].width:null,aoMap:dt,lightMap:ct,bumpMap:At,normalMap:Mt,displacementMap:Jt,emissiveMap:Lt,normalMapObjectSpace:Mt&&v.normalMapType===pd,normalMapTangentSpace:Mt&&v.normalMapType===ml,packedNormalMap:Mt&&v.normalMapType===ml&&Oy(v.normalMap.format),metalnessMap:ae,roughnessMap:le,anisotropy:_e,anisotropyMap:Xt,clearcoat:F,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:He,diffuseRoughnessMap:st,dispersion:se,retroreflection:Te,iridescence:xt,iridescenceMap:tt,iridescenceThicknessMap:ht,sheen:Fe,sheenColorMap:yt,sheenRoughnessMap:$,specularMap:K,specularColorMap:ft,specularIntensityMap:D,transmission:Bt,transmissionMap:j,thicknessMap:Y,gradientMap:pt,opaque:v.transparent===!1&&v.blending===zs&&v.alphaToCoverage===!1,alphaMap:ot,alphaTest:ut,alphaHash:Ft,combine:v.combine,mapUv:Ht&&d(v.map.channel),aoMapUv:dt&&d(v.aoMap.channel),lightMapUv:ct&&d(v.lightMap.channel),bumpMapUv:At&&d(v.bumpMap.channel),normalMapUv:Mt&&d(v.normalMap.channel),displacementMapUv:Jt&&d(v.displacementMap.channel),emissiveMapUv:Lt&&d(v.emissiveMap.channel),metalnessMapUv:ae&&d(v.metalnessMap.channel),roughnessMapUv:le&&d(v.roughnessMap.channel),anisotropyMapUv:Xt&&d(v.anisotropyMap.channel),clearcoatMapUv:P&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(v.sheenRoughnessMap.channel),specularMapUv:K&&d(v.specularMap.channel),specularColorMapUv:ft&&d(v.specularColorMap.channel),specularIntensityMapUv:D&&d(v.specularIntensityMap.channel),transmissionMapUv:j&&d(v.transmissionMap.channel),thicknessMapUv:Y&&d(v.thicknessMap.channel),alphaMapUv:ot&&d(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Mt||_e),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(Ht||ot),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&Mt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:Et,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:U.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:rt,decodeVideoTexture:Ht&&v.map.isVideoTexture===!0&&ue.getTransfer(v.map.colorSpace)===Se,decodeVideoTextureEmissive:Lt&&v.emissiveMap.isVideoTexture===!0&&ue.getTransfer(v.emissiveMap.colorSpace)===Se,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ai,flipSided:v.side===ii,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:te&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&v.extensions.multiDraw===!0||be)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt}function x(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)w.push(C),w.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(m(w,v),g(w,v),w.push(s.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function m(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function g(v,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let w=f[v.type],C;if(w){let A=en[w];C=Ld.clone(A.uniforms)}else C=v.uniforms;return C}function M(v,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new Uy(s,w,v,n),c.push(C),h.set(w,C)),C}function _(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function b(v){a.remove(v)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:_,releaseShaderCache:b,programs:c,dispose:S}}function zy(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function By(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function jd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Qd(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,x,m,g){let y=s[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},s[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=m,y.group=g),t++,y}function l(f,d,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let M=a(f,d,p,x,m,g);p.transmission>0?i.push(M):p.transparent===!0?n.push(M):e.push(M)}function c(f,d,p,x,m,g){let y=a(f,d,p,x,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?n.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||By),i.length>1&&i.sort(d||jd),n.length>1&&n.sort(d||jd)}function u(){for(let f=t,d=s.length;f<d;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function Hy(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new Qd,s.set(i,[o])):n>=r.length?(o=new Qd,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Gy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new R,color:new qt};break;case"SpotLight":e={position:new R,direction:new R,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new R,halfWidth:new R,halfHeight:new R};break}return s[t.id]=e,e}}}function Vy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Wy=0;function Xy(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function qy(s){let t=new Gy,e=Vy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);let n=new R,r=new de,o=new de;function a(c){let h=0,u=0,f=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,y=0,M=0,_=0,b=0,S=0,v=0,w=0,C=0,A=0;c.sort(Xy);for(let U=0,z=c.length;U<z;U++){let I=c[U],k=I.color,W=I.intensity,B=I.distance,nt=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===kn?nt=I.shadow.map.texture:nt=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=k.r*W,u+=k.g*W,f+=k.b*W;else if(I.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(I.sh.coefficients[X],W);A++}else if(I.isSunLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,it=e.get(I);it.shadowIntensity=Q.intensity,it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[p]=it,i.sunShadowMap[p]=nt;let Et=Q.getViewportCount();for(let Dt=0;Dt<Et;Dt++)i.sunShadowMatrix[x+Dt]=Q.getMatrix(Dt),i.sunShadowCascade[x+Dt]=Q._cascadeData[Dt];x+=Et,p++}i.sun[d]=X,d++}else if(I.isDirectionalLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,it=e.get(I);it.shadowIntensity=Q.intensity,it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize=Q.mapSize,i.directionalShadow[m]=it,i.directionalShadowMap[m]=nt,i.directionalShadowMatrix[m]=I.shadow.matrix,b++}i.directional[m]=X,m++}else if(I.isSpotLight){let X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(k).multiplyScalar(W),X.distance=B,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,i.spot[y]=X;let Q=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,Q.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[y]=Q.matrix,I.castShadow){let it=e.get(I);it.shadowIntensity=Q.intensity,it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize=Q.mapSize,i.spotShadow[y]=it,i.spotShadowMap[y]=nt,v++}y++}else if(I.isRectAreaLight){let X=t.get(I);X.color.copy(k).multiplyScalar(W),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),i.rectArea[M]=X,M++}else if(I.isPointLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let Q=I.shadow,it=e.get(I);it.shadowIntensity=Q.intensity,it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize=Q.mapSize,it.shadowCameraNear=Q.camera.near,it.shadowCameraFar=Q.camera.far,i.pointShadow[g]=it,i.pointShadowMap[g]=nt,i.pointShadowMatrix[g]=I.shadow.matrix,S++}i.point[g]=X,g++}else if(I.isHemisphereLight){let X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(W),X.groundColor.copy(I.groundColor).multiplyScalar(W),i.hemi[_]=X,_++}}M>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let L=i.hash;(L.sunLength!==d||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==y||L.rectAreaLength!==M||L.hemiLength!==_||L.numSunShadows!==p||L.numDirectionalShadows!==b||L.numPointShadows!==S||L.numSpotShadows!==v||L.numSpotMaps!==w||L.numLightProbes!==A)&&(i.sun.length=d,i.directional.length=m,i.spot.length=y,i.rectArea.length=M,i.point.length=g,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+w-C,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,L.sunLength=d,L.directionalLength=m,L.pointLength=g,L.spotLength=y,L.rectAreaLength=M,L.hemiLength=_,L.numSunShadows=p,L.numDirectionalShadows=b,L.numPointShadows=S,L.numSpotShadows=v,L.numSpotMaps=w,L.numLightProbes=A,i.version=Wy++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let _=c[y];if(_.isSunLight){let b=i.sun[u];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let b=i.directional[f];b.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(g),f++}else if(_.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let b=i.rectArea[x];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let b=i.hemi[m];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function tf(s){let t=new qy(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function o(u){u.isLightProbeGrid?n.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),n.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Yy(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new tf(s),t.set(n,[a])):r>=o.length?(a=new tf(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Zy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$y=`uniform sampler2D shadow_pass;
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
}`,Ky=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],Jy=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],ef=new de,Jr=new R,Ih=new R;function jy(s,t,e){let i=new Dn,n=new at,r=new at,o=new Re,a=new pa,l=new ma,c={},h=e.maxTextureSize,u={[On]:ii,[ii]:On,[ai]:ai},f=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Zy,fragmentShader:$y}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ve;p.setAttribute("position",new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $t(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qn;let g=this.type;this.render=function(S,v,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Xu&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qn);let C=s.getRenderTarget(),A=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),U=s.state;U.setBlending(ts),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let z=g!==this.type;z&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(k=>k.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,k=S.length;I<k;I++){let W=S[I],B=W.shadow;if(B===void 0){Gt("WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);let nt=B.getFrameExtents();n.multiply(nt),r.copy(B.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/nt.x),n.x=r.x*nt.x,B.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/nt.y),n.y=r.y*nt.y,B.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||z===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ks){if(W.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new _i(n.x,n.y,{format:kn,type:qi,minFilter:ui,magFilter:ui,generateMipmaps:!1}),B.map.texture.name=W.name+".shadowMap",B.map.depthTexture=new xn(n.x,n.y,Ci),B.map.depthTexture.name=W.name+".shadowMapDepth",B.map.depthTexture.format=pn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=je,B.map.depthTexture.magFilter=je}else W.isPointLight?(B.map=new Qr(n.x),B.map.depthTexture=new Er(n.x,Xi)):(B.map=new _i(n.x,n.y),B.map.depthTexture=new xn(n.x,n.y,Xi)),B.map.depthTexture.name=W.name+".shadowMap",B.map.depthTexture.format=pn,this.type===Qn?(B.map.depthTexture.compareFunction=X?ph:fh,B.map.depthTexture.minFilter=ui,B.map.depthTexture.magFilter=ui):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=je,B.map.depthTexture.magFilter=je);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==n.x||B.map.height!==n.y)&&B.map.setSize(n.x,n.y);let Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();W.isPointLight!==!0&&B.updateMatrices(W,w);let it=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:w.layers;for(let Et=0;Et<Q;Et++){let Dt=B.getCamera(Et);if(W.isPointLight){let Z=B.camera,mt=B.matrix,Tt=W.distance||Z.far;Tt!==Z.far&&(Z.far=Tt,Z.updateProjectionMatrix()),Jr.setFromMatrixPosition(W.matrixWorld),Z.position.copy(Jr),Ih.copy(Z.position),Ih.add(Ky[Et]),Z.up.copy(Jy[Et]),Z.lookAt(Ih),Z.updateMatrixWorld(),mt.makeTranslation(-Jr.x,-Jr.y,-Jr.z),ef.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(ef,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,Et),s.clear();else{Et===0&&(s.setRenderTarget(B.map),s.clear());let Z=B.getViewport(Et);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(o)}i=B.getFrustum(Et),_(v,w,Dt,W,it,this.type)}B.isPointLightShadow!==!0&&this.type===ks&&y(B,w),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(C,A,L)};function y(S,v){let w=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new _i(n.x,n.y,{format:kn,type:qi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(v,null,w,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(v,null,w,d,x,null)}function M(S,v,w,C){let A=null,L=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)A=L;else if(A=w.isPointLight===!0?l:a,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let U=A.uuid,z=v.uuid,I=c[U];I===void 0&&(I={},c[U]=I);let k=I[z];k===void 0&&(k=A.clone(),I[z]=k,v.addEventListener("dispose",b)),A=k}if(A.visible=v.visible,A.wireframe=v.wireframe,C===ks?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:u[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=s.properties.get(A);U.light=w}return A}function _(S,v,w,C,A,L){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===ks)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let I=t.update(S),k=S.material;if(Array.isArray(k)){let W=I.groups;for(let B=0,nt=W.length;B<nt;B++){let X=W[B],Q=k[X.materialIndex];if(Q&&Q.visible){let it=M(S,Q,C,L);S.onBeforeShadow(s,S,v,w,I,it,X),s.renderBufferDirect(w,null,I,it,S,X),S.onAfterShadow(s,S,v,w,I,it,X)}}}else if(k.visible){let W=M(S,k,C,L);S.onBeforeShadow(s,S,v,w,I,W,null),s.renderBufferDirect(w,null,I,W,S,null),S.onAfterShadow(s,S,v,w,I,W,null)}}let z=S.children;for(let I=0,k=z.length;I<k;I++)_(z[I],v,w,C,A,L)}function b(S){S.target.removeEventListener("dispose",b);for(let w in c){let C=c[w],A=S.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function Qy(s,t){function e(){let D=!1,j=new Re,Y=null,pt=new Re(0,0,0,0);return{setMask:function(ot){Y!==ot&&!D&&(s.colorMask(ot,ot,ot,ot),Y=ot)},setLocked:function(ot){D=ot},setClear:function(ot,ut,Ft,te,rt){rt===!0&&(ot*=te,ut*=te,Ft*=te),j.set(ot,ut,Ft,te),pt.equals(j)===!1&&(s.clearColor(ot,ut,Ft,te),pt.copy(j))},reset:function(){D=!1,Y=null,pt.set(-1,0,0,0)}}}function i(){let D=!1,j=!1,Y=null,pt=null,ot=null;return{setReversed:function(ut){if(j!==ut){let Ft=t.get("EXT_clip_control");ut?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),j=ut;let te=ot;ot=null,this.setClear(te)}},getReversed:function(){return j},setTest:function(ut){ut?vt(s.DEPTH_TEST):Ut(s.DEPTH_TEST)},setMask:function(ut){Y!==ut&&!D&&(s.depthMask(ut),Y=ut)},setFunc:function(ut){if(j&&(ut=Ed[ut]),pt!==ut){switch(ut){case Xo:s.depthFunc(s.NEVER);break;case qo:s.depthFunc(s.ALWAYS);break;case Yo:s.depthFunc(s.LESS);break;case As:s.depthFunc(s.LEQUAL);break;case Zo:s.depthFunc(s.EQUAL);break;case $o:s.depthFunc(s.GEQUAL);break;case Ko:s.depthFunc(s.GREATER);break;case Jo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pt=ut}},setLocked:function(ut){D=ut},setClear:function(ut){ot!==ut&&(ot=ut,j&&(ut=1-ut),s.clearDepth(ut))},reset:function(){D=!1,Y=null,pt=null,ot=null,j=!1}}}function n(){let D=!1,j=null,Y=null,pt=null,ot=null,ut=null,Ft=null,te=null,rt=null;return{setTest:function(kt){D||(kt?vt(s.STENCIL_TEST):Ut(s.STENCIL_TEST))},setMask:function(kt){j!==kt&&!D&&(s.stencilMask(kt),j=kt)},setFunc:function(kt,jt,bt){(Y!==kt||pt!==jt||ot!==bt)&&(s.stencilFunc(kt,jt,bt),Y=kt,pt=jt,ot=bt)},setOp:function(kt,jt,bt){(ut!==kt||Ft!==jt||te!==bt)&&(s.stencilOp(kt,jt,bt),ut=kt,Ft=jt,te=bt)},setLocked:function(kt){D=kt},setClear:function(kt){rt!==kt&&(s.clearStencil(kt),rt=kt)},reset:function(){D=!1,j=null,Y=null,pt=null,ot=null,ut=null,Ft=null,te=null,rt=null}}}let r=new e,o=new i,a=new n,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,M=null,_=null,b=null,S=null,v=null,w=new qt(0,0,0),C=0,A=!1,L=null,U=null,z=null,I=null,k=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,nt=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=nt>=1):X.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=nt>=2);let Q=null,it={},Et=s.getParameter(s.SCISSOR_BOX),Dt=s.getParameter(s.VIEWPORT),Z=new Re().fromArray(Et),mt=new Re().fromArray(Dt);function Tt(D,j,Y,pt){let ot=new Uint8Array(4),ut=s.createTexture();s.bindTexture(D,ut),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ft=0;Ft<Y;Ft++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(j,0,s.RGBA,1,1,pt,0,s.RGBA,s.UNSIGNED_BYTE,ot):s.texImage2D(j+Ft,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ot);return ut}let Nt={};Nt[s.TEXTURE_2D]=Tt(s.TEXTURE_2D,s.TEXTURE_2D,1),Nt[s.TEXTURE_CUBE_MAP]=Tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[s.TEXTURE_2D_ARRAY]=Tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Nt[s.TEXTURE_3D]=Tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),vt(s.DEPTH_TEST),o.setFunc(As),At(!1),Mt(Yc),vt(s.CULL_FACE),dt(ts);function vt(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function Ut(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function be(D,j){return f[D]!==j?(s.bindFramebuffer(D,j),f[D]=j,D===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=j),D===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=j),!0):!1}function Ht(D,j){let Y=p,pt=!1;if(D){Y=d.get(j),Y===void 0&&(Y=[],d.set(j,Y));let ot=D.textures;if(Y.length!==ot.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let ut=0,Ft=ot.length;ut<Ft;ut++)Y[ut]=s.COLOR_ATTACHMENT0+ut;Y.length=ot.length,pt=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,pt=!0);pt&&s.drawBuffers(Y)}function ie(D){return x!==D?(s.useProgram(D),x=D,!0):!1}let oe={[es]:s.FUNC_ADD,[Yu]:s.FUNC_SUBTRACT,[Zu]:s.FUNC_REVERSE_SUBTRACT};oe[$u]=s.MIN,oe[Ku]=s.MAX;let et={[Ju]:s.ZERO,[ju]:s.ONE,[Qu]:s.SRC_COLOR,[Jc]:s.SRC_ALPHA,[rd]:s.SRC_ALPHA_SATURATE,[nd]:s.DST_COLOR,[ed]:s.DST_ALPHA,[td]:s.ONE_MINUS_SRC_COLOR,[jc]:s.ONE_MINUS_SRC_ALPHA,[sd]:s.ONE_MINUS_DST_COLOR,[id]:s.ONE_MINUS_DST_ALPHA,[od]:s.CONSTANT_COLOR,[ad]:s.ONE_MINUS_CONSTANT_COLOR,[ld]:s.CONSTANT_ALPHA,[cd]:s.ONE_MINUS_CONSTANT_ALPHA};function dt(D,j,Y,pt,ot,ut,Ft,te,rt,kt){if(D===ts){m===!0&&(Ut(s.BLEND),m=!1);return}if(m===!1&&(vt(s.BLEND),m=!0),D!==qu){if(D!==g||kt!==A){if((y!==es||b!==es)&&(s.blendEquation(s.FUNC_ADD),y=es,b=es),kt)switch(D){case zs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zc:s.blendFunc(s.ONE,s.ONE);break;case $c:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Wt("WebGLState: Invalid blending: ",D);break}else switch(D){case zs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case $c:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kc:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",D);break}M=null,_=null,S=null,v=null,w.set(0,0,0),C=0,g=D,A=kt}return}ot=ot||j,ut=ut||Y,Ft=Ft||pt,(j!==y||ot!==b)&&(s.blendEquationSeparate(oe[j],oe[ot]),y=j,b=ot),(Y!==M||pt!==_||ut!==S||Ft!==v)&&(s.blendFuncSeparate(et[Y],et[pt],et[ut],et[Ft]),M=Y,_=pt,S=ut,v=Ft),(te.equals(w)===!1||rt!==C)&&(s.blendColor(te.r,te.g,te.b,rt),w.copy(te),C=rt),g=D,A=!1}function ct(D,j){D.side===ai?Ut(s.CULL_FACE):vt(s.CULL_FACE);let Y=D.side===ii;j&&(Y=!Y),At(Y),D.blending===zs&&D.transparent===!1?dt(ts):dt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let pt=D.stencilWrite;a.setTest(pt),pt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Lt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?vt(s.SAMPLE_ALPHA_TO_COVERAGE):Ut(s.SAMPLE_ALPHA_TO_COVERAGE)}function At(D){L!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),L=D)}function Mt(D){D!==Vu?(vt(s.CULL_FACE),D!==U&&(D===Yc?s.cullFace(s.BACK):D===Wu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ut(s.CULL_FACE),U=D}function Jt(D){D!==z&&(B&&s.lineWidth(D),z=D)}function Lt(D,j,Y){D?(vt(s.POLYGON_OFFSET_FILL),(I!==j||k!==Y)&&(I=j,k=Y,o.getReversed()&&(j=-j,Y=-Y),s.polygonOffset(j,Y))):Ut(s.POLYGON_OFFSET_FILL)}function ae(D){D?vt(s.SCISSOR_TEST):Ut(s.SCISSOR_TEST)}function le(D){D===void 0&&(D=s.TEXTURE0+W-1),Q!==D&&(s.activeTexture(D),Q=D)}function _e(D,j,Y){Y===void 0&&(Q===null?Y=s.TEXTURE0+W-1:Y=Q);let pt=it[Y];pt===void 0&&(pt={type:void 0,texture:void 0},it[Y]=pt),(pt.type!==D||pt.texture!==j)&&(Q!==Y&&(s.activeTexture(Y),Q=Y),s.bindTexture(D,j||Nt[D]),pt.type=D,pt.texture=j)}function F(){let D=it[Q];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function He(){try{s.compressedTexImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function se(){try{s.compressedTexImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function Te(){try{s.texSubImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function xt(){try{s.texSubImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function Fe(){try{s.compressedTexSubImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function Bt(){try{s.compressedTexSubImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function Xt(){try{s.texStorage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function P(){try{s.texStorage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function E(){try{s.texImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function G(){try{s.texImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function st(D){return u[D]!==void 0?u[D]:s.getParameter(D)}function tt(D,j){u[D]!==j&&(s.pixelStorei(D,j),u[D]=j)}function ht(D){Z.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function yt(D){mt.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),mt.copy(D))}function $(D,j){let Y=c.get(j);Y===void 0&&(Y=new WeakMap,c.set(j,Y));let pt=Y.get(D);pt===void 0&&(pt=s.getUniformBlockIndex(j,D.name),s.uniformBlockBinding(j,pt,pt),Y.set(D,pt))}function K(D,j,Y){let ot=c.get(j).get(D);l[ot]!==Y&&(s.bindBufferBase(s.UNIFORM_BUFFER,ot,Y),l[ot]=Y)}function ft(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,it={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,M=null,_=null,b=null,S=null,v=null,w=new qt(0,0,0),C=0,A=!1,L=null,U=null,z=null,I=null,k=null,Z.set(0,0,s.canvas.width,s.canvas.height),mt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:vt,disable:Ut,bindFramebuffer:be,drawBuffers:Ht,useProgram:ie,setBlending:dt,setMaterial:ct,setFlipSided:At,setCullFace:Mt,setLineWidth:Jt,setPolygonOffset:Lt,setScissorTest:ae,activeTexture:le,bindTexture:_e,unbindTexture:F,compressedTexImage2D:He,compressedTexImage3D:se,texImage2D:E,texImage3D:G,pixelStorei:tt,getParameter:st,updateUBOMapping:$,uniformBlockBinding:K,texStorage2D:Xt,texStorage3D:P,texSubImage2D:Te,texSubImage3D:xt,compressedTexSubImage2D:Fe,compressedTexSubImage3D:Bt,scissor:ht,viewport:yt,reset:ft}}function t_(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return m?new OffscreenCanvas(P,E):mr("canvas")}function y(P,E,G){let st=1,tt=Xt(P);if((tt.width>G||tt.height>G)&&(st=G/Math.max(tt.width,tt.height)),st<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ht=Math.floor(st*tt.width),yt=Math.floor(st*tt.height);f===void 0&&(f=g(ht,yt));let $=E?g(ht,yt):f;return $.width=ht,$.height=yt,$.getContext("2d").drawImage(P,0,0,ht,yt),Gt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ht+"x"+yt+")."),$}else return"data"in P&&Gt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function M(P){return P.generateMipmaps}function _(P){s.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(P,E,G,st,tt,ht=!1){if(P!==null){if(s[P]!==void 0)return s[P];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let yt;st&&(yt=t.get("EXT_texture_norm16"),yt||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=E;if(E===s.RED&&(G===s.FLOAT&&($=s.R32F),G===s.HALF_FLOAT&&($=s.R16F),G===s.UNSIGNED_BYTE&&($=s.R8),G===s.UNSIGNED_SHORT&&yt&&($=yt.R16_EXT),G===s.SHORT&&yt&&($=yt.R16_SNORM_EXT)),E===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.R8UI),G===s.UNSIGNED_SHORT&&($=s.R16UI),G===s.UNSIGNED_INT&&($=s.R32UI),G===s.BYTE&&($=s.R8I),G===s.SHORT&&($=s.R16I),G===s.INT&&($=s.R32I)),E===s.RG&&(G===s.FLOAT&&($=s.RG32F),G===s.HALF_FLOAT&&($=s.RG16F),G===s.UNSIGNED_BYTE&&($=s.RG8),G===s.UNSIGNED_SHORT&&yt&&($=yt.RG16_EXT),G===s.SHORT&&yt&&($=yt.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RG8UI),G===s.UNSIGNED_SHORT&&($=s.RG16UI),G===s.UNSIGNED_INT&&($=s.RG32UI),G===s.BYTE&&($=s.RG8I),G===s.SHORT&&($=s.RG16I),G===s.INT&&($=s.RG32I)),E===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RGB8UI),G===s.UNSIGNED_SHORT&&($=s.RGB16UI),G===s.UNSIGNED_INT&&($=s.RGB32UI),G===s.BYTE&&($=s.RGB8I),G===s.SHORT&&($=s.RGB16I),G===s.INT&&($=s.RGB32I)),E===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&($=s.RGBA8UI),G===s.UNSIGNED_SHORT&&($=s.RGBA16UI),G===s.UNSIGNED_INT&&($=s.RGBA32UI),G===s.BYTE&&($=s.RGBA8I),G===s.SHORT&&($=s.RGBA16I),G===s.INT&&($=s.RGBA32I)),E===s.RGB&&(G===s.UNSIGNED_SHORT&&yt&&($=yt.RGB16_EXT),G===s.SHORT&&yt&&($=yt.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),E===s.RGBA){let K=ht?pr:ue.getTransfer(tt);G===s.FLOAT&&($=s.RGBA32F),G===s.HALF_FLOAT&&($=s.RGBA16F),G===s.UNSIGNED_BYTE&&($=K===Se?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&yt&&($=yt.RGBA16_EXT),G===s.SHORT&&yt&&($=yt.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(P,E){let G;return P?E===null||E===Xi||E===ns?G=s.DEPTH24_STENCIL8:E===Ci?G=s.DEPTH32F_STENCIL8:E===Hs&&(G=s.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Xi||E===ns?G=s.DEPTH_COMPONENT24:E===Ci?G=s.DEPTH_COMPONENT32F:E===Hs&&(G=s.DEPTH_COMPONENT16),G}function w(P,E){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==je&&P.minFilter!==ui?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function C(P){let E=new WeakRef(P);i.get(P).__ref=E,p.add(E),x.register(P,E,E)}function A(P){let E=i.get(P).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function L(P){z(P.target)}function U(P){I(P.target)}function z(P){P.removeEventListener("dispose",L),A(P),W(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function I(P){P.removeEventListener("dispose",U),A(P),nt(P)}function k(){for(let P of p){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):z(E))}p.clear(),u.clear()}function W(P){let E=i.get(P);if(E.__webglInit===void 0)return;let G=P.source,st=d.get(G);if(st){let tt=st[E.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&B(P),Object.keys(st).length===0&&d.delete(G)}i.remove(P)}function B(P){let E=i.get(P);s.deleteTexture(E.__webglTexture);let G=P.source,st=d.get(G);delete st[E.__cacheKey],o.memory.textures--}function nt(P){let E=i.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=P.depthTexture;if(G&&G.renderTarget===P&&z(G),P.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(E.__webglFramebuffer[tt]))for(let ht=0;ht<E.__webglFramebuffer[tt].length;ht++)s.deleteFramebuffer(E.__webglFramebuffer[tt][ht]);else s.deleteFramebuffer(E.__webglFramebuffer[tt]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[tt])}else{if(Array.isArray(E.__webglFramebuffer))for(let tt=0;tt<E.__webglFramebuffer.length;tt++)s.deleteFramebuffer(E.__webglFramebuffer[tt]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let tt=0;tt<E.__webglColorRenderbuffer.length;tt++)E.__webglColorRenderbuffer[tt]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[tt]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let st=P.textures;for(let tt=0,ht=st.length;tt<ht;tt++){let yt=i.get(st[tt]);yt.__webglTexture&&(s.deleteTexture(yt.__webglTexture),o.memory.textures--),i.remove(st[tt])}i.remove(P)}let X=0;function Q(){X=0}function it(){return X}function Et(P){X=P}function Dt(){let P=X;return P>=n.maxTextures&&Gt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+n.maxTextures),X+=1,P}function Z(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function mt(P,E){let G=i.get(P);if(P.isVideoTexture&&Fe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let st=P.image;if(st===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(G,P,E);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+E)}function Tt(P,E){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){ct(G,P,E);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+E)}function Nt(P,E){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){ct(G,P,E);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+E)}function vt(P,E){let G=i.get(P);if(P.version>0&&G.__version!==P.version){At(G,P,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+E)}let Ut={[Hi]:s.REPEAT,[Ki]:s.CLAMP_TO_EDGE,[jo]:s.MIRRORED_REPEAT},be={[je]:s.NEAREST,[dd]:s.NEAREST_MIPMAP_NEAREST,[Wr]:s.NEAREST_MIPMAP_LINEAR,[ui]:s.LINEAR,[Ia]:s.LINEAR_MIPMAP_NEAREST,[Wi]:s.LINEAR_MIPMAP_LINEAR},Ht={[gd]:s.NEVER,[mh]:s.ALWAYS,[xd]:s.LESS,[fh]:s.LEQUAL,[yd]:s.EQUAL,[ph]:s.GEQUAL,[_d]:s.GREATER,[vd]:s.NOTEQUAL};function ie(P,E){if(E.type===Ci&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===ui||E.magFilter===Ia||E.magFilter===Wr||E.magFilter===Wi||E.minFilter===ui||E.minFilter===Ia||E.minFilter===Wr||E.minFilter===Wi)&&Gt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,Ut[E.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Ut[E.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Ut[E.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,be[E.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,be[E.minFilter]),E.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Ht[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===je||E.minFilter!==Wr&&E.minFilter!==Wi||E.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function oe(P,E){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",L),C(E));let st=E.source,tt=d.get(st);tt===void 0&&(tt={},d.set(st,tt));let ht=Z(E);if(ht!==P.__cacheKey){tt[ht]===void 0&&(tt[ht]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),tt[ht].usedTimes++;let yt=tt[P.__cacheKey];yt!==void 0&&(tt[P.__cacheKey].usedTimes--,yt.usedTimes===0&&B(E)),P.__cacheKey=ht,P.__webglTexture=tt[ht].texture}return G}function et(P,E,G){return Math.floor(Math.floor(P/G)/E)}function dt(P,E,G,st){let ht=P.updateRanges;if(ht.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,G,st,E.data);else{ht.sort((D,j)=>D.start-j.start);let yt=0;for(let D=1;D<ht.length;D++){let j=ht[yt],Y=ht[D],pt=j.start+j.count,ot=et(Y.start,E.width,4),ut=et(j.start,E.width,4);Y.start<=pt+1&&ot===ut&&et(Y.start+Y.count-1,E.width,4)===ot?j.count=Math.max(j.count,Y.start+Y.count-j.start):(++yt,ht[yt]=Y)}ht.length=yt+1;let $=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),ft=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let D=0,j=ht.length;D<j;D++){let Y=ht[D],pt=Math.floor(Y.start/4),ot=Math.ceil(Y.count/4),ut=pt%E.width,Ft=Math.floor(pt/E.width),te=ot,rt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ft),e.texSubImage2D(s.TEXTURE_2D,0,ut,Ft,te,rt,G,st,E.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,$),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,ft)}}function ct(P,E,G){let st=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(st=s.TEXTURE_3D);let tt=oe(P,E),ht=E.source;e.bindTexture(st,P.__webglTexture,s.TEXTURE0+G);let yt=i.get(ht);if(ht.version!==yt.__version||tt===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let rt=ue.getPrimaries(ue.workingColorSpace),kt=E.colorSpace===Mn?null:ue.getPrimaries(E.colorSpace),jt=E.colorSpace===Mn||rt===kt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let K=y(E.image,!1,n.maxTextureSize);K=Bt(E,K);let ft=r.convert(E.format,E.colorSpace),D=r.convert(E.type),j=S(E.internalFormat,ft,D,E.normalized,E.colorSpace,E.isVideoTexture);ie(st,E);let Y,pt=E.mipmaps,ot=E.isVideoTexture!==!0,ut=yt.__version===void 0||tt===!0,Ft=ht.dataReady,te=w(E,K);if(E.isDepthTexture)j=v(E.format===vn,E.type),ut&&(ot?e.texStorage2D(s.TEXTURE_2D,1,j,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,j,K.width,K.height,0,ft,D,null));else if(E.isDataTexture)if(pt.length>0){ot&&ut&&e.texStorage2D(s.TEXTURE_2D,te,j,pt[0].width,pt[0].height);for(let rt=0,kt=pt.length;rt<kt;rt++)Y=pt[rt],ot?Ft&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,Y.width,Y.height,ft,D,Y.data):e.texImage2D(s.TEXTURE_2D,rt,j,Y.width,Y.height,0,ft,D,Y.data);E.generateMipmaps=!1}else ot?(ut&&e.texStorage2D(s.TEXTURE_2D,te,j,K.width,K.height),Ft&&dt(E,K,ft,D)):e.texImage2D(s.TEXTURE_2D,0,j,K.width,K.height,0,ft,D,K.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ot&&ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,te,j,pt[0].width,pt[0].height,K.depth);for(let rt=0,kt=pt.length;rt<kt;rt++)if(Y=pt[rt],E.format!==Yi)if(ft!==null)if(ot){if(Ft)if(E.layerUpdates.size>0){let jt=wh(Y.width,Y.height,E.format,E.type);for(let bt of E.layerUpdates){let Ee=Y.data.subarray(bt*jt/Y.data.BYTES_PER_ELEMENT,(bt+1)*jt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,bt,Y.width,Y.height,1,ft,Ee)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,Y.width,Y.height,K.depth,ft,Y.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,rt,j,Y.width,Y.height,K.depth,0,Y.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Ft&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,Y.width,Y.height,K.depth,ft,D,Y.data):e.texImage3D(s.TEXTURE_2D_ARRAY,rt,j,Y.width,Y.height,K.depth,0,ft,D,Y.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ot&&ut&&e.texStorage2D(s.TEXTURE_2D,te,j,pt[0].width,pt[0].height);for(let rt=0,kt=pt.length;rt<kt;rt++)Y=pt[rt],E.format!==Yi?ft!==null?ot?Ft&&e.compressedTexSubImage2D(s.TEXTURE_2D,rt,0,0,Y.width,Y.height,ft,Y.data):e.compressedTexImage2D(s.TEXTURE_2D,rt,j,Y.width,Y.height,0,Y.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Ft&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,Y.width,Y.height,ft,D,Y.data):e.texImage2D(s.TEXTURE_2D,rt,j,Y.width,Y.height,0,ft,D,Y.data)}else if(E.isDataArrayTexture)if(ot){if(ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,te,j,K.width,K.height,K.depth),Ft)if(E.layerUpdates.size>0){let rt=wh(K.width,K.height,E.format,E.type);for(let kt of E.layerUpdates){let jt=K.data.subarray(kt*rt/K.data.BYTES_PER_ELEMENT,(kt+1)*rt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,kt,K.width,K.height,1,ft,D,jt)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ft,D,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,j,K.width,K.height,K.depth,0,ft,D,K.data);else if(E.isData3DTexture)ot?(ut&&e.texStorage3D(s.TEXTURE_3D,te,j,K.width,K.height,K.depth),Ft&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ft,D,K.data)):e.texImage3D(s.TEXTURE_3D,0,j,K.width,K.height,K.depth,0,ft,D,K.data);else if(E.isFramebufferTexture){if(ut)if(ot)e.texStorage2D(s.TEXTURE_2D,te,j,K.width,K.height);else{let rt=K.width,kt=K.height;for(let jt=0;jt<te;jt++)e.texImage2D(s.TEXTURE_2D,jt,j,rt,kt,0,ft,D,null),rt>>=1,kt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in s){let rt=s.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),K.parentNode!==rt){rt.appendChild(K),u.add(E),rt.onpaint=kt=>{let jt=kt.changedElements;for(let bt of u)jt.includes(bt.image)&&(bt.needsUpdate=!0)},rt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,K);else{let jt=s.RGBA,bt=s.RGBA,Ee=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,jt,bt,Ee,K)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(pt.length>0){if(ot&&ut){let rt=Xt(pt[0]);e.texStorage2D(s.TEXTURE_2D,te,j,rt.width,rt.height)}for(let rt=0,kt=pt.length;rt<kt;rt++)Y=pt[rt],ot?Ft&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,ft,D,Y):e.texImage2D(s.TEXTURE_2D,rt,j,ft,D,Y);E.generateMipmaps=!1}else if(ot){if(ut){let rt=Xt(K);e.texStorage2D(s.TEXTURE_2D,te,j,rt.width,rt.height)}Ft&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft,D,K)}else e.texImage2D(s.TEXTURE_2D,0,j,ft,D,K);M(E)&&E.mipmapsAutoUpdate===!0&&_(st),yt.__version=ht.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function At(P,E,G){if(E.image.length!==6)return;let st=oe(P,E),tt=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+G);let ht=i.get(tt);if(tt.version!==ht.__version||st===!0){e.activeTexture(s.TEXTURE0+G);let yt=ue.getPrimaries(ue.workingColorSpace),$=E.colorSpace===Mn?null:ue.getPrimaries(E.colorSpace),K=E.colorSpace===Mn||yt===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ft=E.isCompressedTexture||E.image[0].isCompressedTexture,D=E.image[0]&&E.image[0].isDataTexture,j=[];for(let bt=0;bt<6;bt++)!ft&&!D?j[bt]=y(E.image[bt],!0,n.maxCubemapSize):j[bt]=D?E.image[bt].image:E.image[bt],j[bt]=Bt(E,j[bt]);let Y=j[0],pt=r.convert(E.format,E.colorSpace),ot=r.convert(E.type),ut=S(E.internalFormat,pt,ot,E.normalized,E.colorSpace),Ft=E.isVideoTexture!==!0,te=ht.__version===void 0||st===!0,rt=tt.dataReady,kt=w(E,Y);ie(s.TEXTURE_CUBE_MAP,E);let jt;if(E.isDepthTexture){if(ut=v(E.format===vn,E.type),te)if(Ft)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ut,Y.width,Y.height);else for(let bt=0;bt<6;bt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ut,Y.width,Y.height,0,pt,ot,null)}else if(ft){Ft&&te&&e.texStorage2D(s.TEXTURE_CUBE_MAP,kt,ut,Y.width,Y.height);for(let bt=0;bt<6;bt++){jt=j[bt].mipmaps;for(let Ee=0;Ee<jt.length;Ee++){let $e=jt[Ee];E.format!==Yi?pt!==null?Ft?rt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ee,0,0,$e.width,$e.height,pt,$e.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ee,ut,$e.width,$e.height,0,$e.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ee,0,0,$e.width,$e.height,pt,ot,$e.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ee,ut,$e.width,$e.height,0,pt,ot,$e.data)}}}else{if(jt=E.mipmaps,Ft&&te){jt.length>0&&kt++;let bt=Xt(j[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,kt,ut,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(D){Ft?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,j[bt].width,j[bt].height,pt,ot,j[bt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ut,j[bt].width,j[bt].height,0,pt,ot,j[bt].data);for(let Ee=0;Ee<jt.length;Ee++){let En=jt[Ee].image[bt].image;Ft?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ee+1,0,0,En.width,En.height,pt,ot,En.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ee+1,ut,En.width,En.height,0,pt,ot,En.data)}}else{Ft?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,pt,ot,j[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ut,pt,ot,j[bt]);for(let Ee=0;Ee<jt.length;Ee++){let $e=jt[Ee];Ft?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ee+1,0,0,pt,ot,$e.image[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ee+1,ut,pt,ot,$e.image[bt])}}}M(E)&&E.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),ht.__version=tt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Mt(P,E,G,st,tt,ht){let yt=r.convert(G.format,G.colorSpace),$=r.convert(G.type),K=S(G.internalFormat,yt,$,G.normalized,G.colorSpace),ft=i.get(E),D=i.get(G);if(D.__renderTarget=E,!ft.__hasExternalTextures){let j=Math.max(1,E.width>>ht),Y=Math.max(1,E.height>>ht);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,ht,K,j,Y,E.depth,0,yt,$,null):e.texImage2D(tt,ht,K,j,Y,0,yt,$,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),xt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,tt,D.__webglTexture,0,Te(E)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,tt,D.__webglTexture,ht),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Jt(P,E,G){if(s.bindRenderbuffer(s.RENDERBUFFER,P),E.depthBuffer){let st=E.depthTexture,tt=st&&st.isDepthTexture?st.type:null,ht=v(E.stencilBuffer,tt),yt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;xt(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te(E),ht,E.width,E.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te(E),ht,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ht,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,yt,s.RENDERBUFFER,P)}else{let st=E.textures;for(let tt=0;tt<st.length;tt++){let ht=st[tt],yt=r.convert(ht.format,ht.colorSpace),$=r.convert(ht.type),K=S(ht.internalFormat,yt,$,ht.normalized,ht.colorSpace);xt(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te(E),K,E.width,E.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te(E),K,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,K,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Lt(P,E,G){let st=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(E.depthTexture);tt.__renderTarget=E;let ht=st?E.depthTexture.image[0]:E.depthTexture.image;(!tt.__webglTexture||ht.width!==E.width||ht.height!==E.height)&&(ht.width=E.width,ht.height=E.height,E.depthTexture.needsUpdate=!0),st?vt(E.depthTexture,0):mt(E.depthTexture,0);let yt=tt.__webglTexture,$=Te(E),K=st?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,ft=E.depthTexture.format===vn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===pn)xt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,K,yt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ft,K,yt,0);else if(E.depthTexture.format===vn)xt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,K,yt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ft,K,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(P){let E=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let st=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),st){let tt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),E.__depthDisposeCallback=tt}E.__boundDepthTexture=st}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let st=0;st<6;st++)Lt(E.__webglFramebuffer[st],P,st);else P.texture.mipmaps.length>0?Lt(E.__webglFramebuffer[0],P,0):Lt(E.__webglFramebuffer,P,0);else if(G){E.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[st]),E.__webglDepthbuffer[st]===void 0)E.__webglDepthbuffer[st]=s.createRenderbuffer(),Jt(E.__webglDepthbuffer[st],P,!1);else{let tt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=E.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,ht)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Jt(E.__webglDepthbuffer,P,!1);else{let tt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,ht)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function le(P,E,G){let st=i.get(P);E!==void 0&&Mt(st.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&ae(P)}function _e(P){let E=P.texture,G=i.get(P),st=i.get(E);P.addEventListener("dispose",U),C(P);let tt=P.textures,ht=P.isWebGLCubeRenderTarget===!0,yt=tt.length>1;if(yt||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=E.version,o.memory.textures++),ht){G.__webglFramebuffer=[];for(let $=0;$<6;$++)if(E.mipmaps.length>0){G.__webglFramebuffer[$]=[];for(let K=0;K<E.mipmaps.length;K++)G.__webglFramebuffer[$][K]=s.createFramebuffer()}else G.__webglFramebuffer[$]=s.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let $=0;$<E.mipmaps.length;$++)G.__webglFramebuffer[$]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(yt)for(let $=0,K=tt.length;$<K;$++){let ft=i.get(tt[$]);ft.__webglTexture===void 0&&(ft.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&xt(P)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let $=0;$<tt.length;$++){let K=tt[$];G.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[$]);let ft=r.convert(K.format,K.colorSpace),D=r.convert(K.type),j=S(K.internalFormat,ft,D,K.normalized,K.colorSpace,P.isXRRenderTarget===!0),Y=Te(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,j,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,G.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),Jt(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ht){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),ie(s.TEXTURE_CUBE_MAP,E);for(let $=0;$<6;$++)if(E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)Mt(G.__webglFramebuffer[$][K],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else Mt(G.__webglFramebuffer[$],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);M(E)?_(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let $=0,K=tt.length;$<K;$++){let ft=tt[$],D=i.get(ft),j=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(j=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,D.__webglTexture),ie(j,ft),Mt(G.__webglFramebuffer,P,ft,s.COLOR_ATTACHMENT0+$,j,0),M(ft)&&_(j)}e.unbindTexture()}else{let $=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&($=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,st.__webglTexture),ie($,E),E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)Mt(G.__webglFramebuffer[K],P,E,s.COLOR_ATTACHMENT0,$,K);else Mt(G.__webglFramebuffer,P,E,s.COLOR_ATTACHMENT0,$,0);M(E)?_($):E.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&ae(P)}function F(P){let E=P.textures;for(let G=0,st=E.length;G<st;G++){let tt=E[G];if(M(tt)&&tt.mipmapsAutoUpdate===!0){let ht=b(P),yt=i.get(tt).__webglTexture;e.bindTexture(ht,yt),_(ht),e.unbindTexture()}}}let He=[];function se(P){if(P.samples>0){if(xt(P)===!1){let E=P.textures,G=P.width,st=P.height,tt=s.COLOR_BUFFER_BIT,ht=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=i.get(P),$=E.length>1;if($)for(let ft=0;ft<E.length;ft++)e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let ft=0;ft<E.length;ft++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,yt.__webglColorRenderbuffer[ft]);let D=i.get(E[ft]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,D,0)}s.blitFramebuffer(0,0,G,st,0,0,G,st,tt,s.NEAREST),l===!0&&(He.length=0,He.push(s.COLOR_ATTACHMENT0+ft),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&He.push(ht),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,He))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let ft=0;ft<E.length;ft++){e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,yt.__webglColorRenderbuffer[ft]);let D=i.get(E[ft]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,D,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Te(P){return Math.min(n.maxSamples,P.samples)}function xt(P){let E=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Fe(P){let E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Bt(P,E){let G=P.colorSpace,st=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==fr&&G!==Mn&&(ue.getTransfer(G)===Se?(st!==Yi||tt!==mi)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",G)),E}function Xt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Dt,this.resetTextureUnits=Q,this.getTextureUnits=it,this.setTextureUnits=Et,this.setTexture2D=mt,this.setTexture2DArray=Tt,this.setTexture3D=Nt,this.setTextureCube=vt,this.rebindTextures=le,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=xt,this.dispose=k}function e_(s,t){function e(i,n=Mn){let r,o=ue.getTransfer(n);if(i===mi)return s.UNSIGNED_BYTE;if(i===Da)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Na)return s.UNSIGNED_SHORT_5_5_5_1;if(i===ch)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===hh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===ah)return s.BYTE;if(i===lh)return s.SHORT;if(i===Hs)return s.UNSIGNED_SHORT;if(i===La)return s.INT;if(i===Xi)return s.UNSIGNED_INT;if(i===Ci)return s.FLOAT;if(i===qi)return s.HALF_FLOAT;if(i===uh)return s.ALPHA;if(i===dh)return s.RGB;if(i===Yi)return s.RGBA;if(i===pn)return s.DEPTH_COMPONENT;if(i===vn)return s.DEPTH_STENCIL;if(i===Ua)return s.RED;if(i===Fa)return s.RED_INTEGER;if(i===kn)return s.RG;if(i===Oa)return s.RG_INTEGER;if(i===ka)return s.RGBA_INTEGER;if(i===Xr||i===qr||i===Yr||i===Zr)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===za||i===Ba||i===Ha||i===Ga)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Va||i===Wa||i===Xa||i===qa||i===Ya||i===$r||i===Za)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Va||i===Wa)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xa)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===qa)return r.COMPRESSED_R11_EAC;if(i===Ya)return r.COMPRESSED_SIGNED_R11_EAC;if(i===$r)return r.COMPRESSED_RG11_EAC;if(i===Za)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===$a||i===Ka||i===Ja||i===ja||i===Qa||i===tl||i===el||i===il||i===nl||i===sl||i===rl||i===ol||i===al||i===ll)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===$a)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ka)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ja)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ja)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qa)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===tl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===el)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===il)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===rl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ol)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===al)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ll)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===cl||i===hl||i===ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===cl)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dl||i===fl||i===Kr||i===pl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===dl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ns?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var i_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n_=`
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

}`,kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Tr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new pi({vertexShader:i_,fragmentShader:n_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new Oe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zh=class extends Ji{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new kh,g={},y=e.getContextAttributes(),M=null,_=null,b=[],S=[],v=new at,w=null,C=null,A=new hi;A.viewport=new Re;let L=new hi;L.viewport=new Re;let U=[A,L],z=new Aa,I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let mt=b[Z];return mt===void 0&&(mt=new Is,b[Z]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(Z){let mt=b[Z];return mt===void 0&&(mt=new Is,b[Z]=mt),mt.getGripSpace()},this.getHand=function(Z){let mt=b[Z];return mt===void 0&&(mt=new Is,b[Z]=mt),mt.getHandSpace()};function W(Z){let mt=S.indexOf(Z.inputSource);if(mt===-1)return;let Tt=b[mt];Tt!==void 0&&(Tt.update(Z.inputSource,Z.frame,c||o),Tt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){n.removeEventListener("select",W),n.removeEventListener("selectstart",W),n.removeEventListener("selectend",W),n.removeEventListener("squeeze",W),n.removeEventListener("squeezestart",W),n.removeEventListener("squeezeend",W),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",nt);for(let Z=0;Z<b.length;Z++){let mt=S[Z];mt!==null&&(S[Z]=null,b[Z].disconnect(mt))}I=null,k=null,m.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(M),d=null,f=null,u=null,n=null,_=null,Dt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(v.width,v.height,!1),C!==null){let Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",W),n.addEventListener("selectstart",W),n.addEventListener("selectend",W),n.addEventListener("squeeze",W),n.addEventListener("squeezestart",W),n.addEventListener("squeezeend",W),n.addEventListener("end",B),n.addEventListener("inputsourceschange",nt),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Nt=null,vt=null;y.depth&&(vt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=y.stencil?vn:pn,Nt=y.stencil?ns:Xi);let Ut={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ut),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new _i(f.textureWidth,f.textureHeight,{format:Yi,type:mi,depthTexture:new xn(f.textureWidth,f.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Tt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,Tt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new _i(d.framebufferWidth,d.framebufferHeight,{format:Yi,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),Dt.setContext(n),Dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt(Z){for(let mt=0;mt<Z.removed.length;mt++){let Tt=Z.removed[mt],Nt=S.indexOf(Tt);Nt>=0&&(S[Nt]=null,b[Nt].disconnect(Tt))}for(let mt=0;mt<Z.added.length;mt++){let Tt=Z.added[mt],Nt=S.indexOf(Tt);if(Nt===-1){for(let Ut=0;Ut<b.length;Ut++)if(Ut>=S.length){S.push(Tt),Nt=Ut;break}else if(S[Ut]===null){S[Ut]=Tt,Nt=Ut;break}if(Nt===-1)break}let vt=b[Nt];vt&&vt.connect(Tt)}}function X(Z,mt){mt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(mt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let mt=Z.near,Tt=Z.far;m.texture!==null&&(m.depthNear>0&&(mt=m.depthNear),m.depthFar>0&&(Tt=m.depthFar)),z.near=L.near=A.near=mt,z.far=L.far=A.far=Tt,(I!==z.near||k!==z.far)&&(n.updateRenderState({depthNear:z.near,depthFar:z.far}),I=z.near,k=z.far),z.layers.mask=Z.layers.mask|6,A.layers.mask=z.layers.mask&-5,L.layers.mask=z.layers.mask&-3;let Nt=Z.parent,vt=z.cameras;X(z,Nt);for(let Ut=0;Ut<vt.length;Ut++)X(vt[Ut],Nt);z.projectionMatrix.copy(A.projectionMatrix),z.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,z,Nt)};function Q(Z,mt,Tt){Tt===null?Z.matrix.copy(mt.matrixWorld):(Z.matrix.copy(Tt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(mt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(mt.projectionMatrix),Z.projectionMatrixInverse.copy(mt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ta*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(Z){return g[Z]};let it=null;function Et(Z,mt){if(h=mt.getViewerPose(c||o),p=mt,h!==null){let Tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Nt=!1;Tt.length!==z.cameras.length&&(z.cameras.length=0,Nt=!0);for(let Ht=0;Ht<Tt.length;Ht++){let ie=Tt[Ht],oe=null;if(d!==null)oe=d.getViewport(ie);else{let dt=u.getViewSubImage(f,ie);oe=dt.viewport,Ht===0&&(t.setRenderTargetTextures(_,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(_))}let et=U[Ht];et===void 0&&(et=new hi,et.layers.enable(Ht),et.viewport=new Re,U[Ht]=et),et.matrix.fromArray(ie.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(ie.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(oe.x,oe.y,oe.width,oe.height),Ht===0&&(z.matrix.copy(et.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Nt===!0&&z.cameras.push(et)}let vt=n.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Ht=u.getDepthInformation(Tt[0]);Ht&&Ht.isValid&&Ht.texture&&m.init(Ht,n.renderState)}if(vt&&vt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Ht=0;Ht<Tt.length;Ht++){let ie=Tt[Ht].camera;if(ie){let oe=g[ie];oe||(oe=new Tr,g[ie]=oe);let et=u.getCameraImage(ie);oe.sourceTexture=et}}}}for(let Tt=0;Tt<b.length;Tt++){let Nt=S[Tt],vt=b[Tt];Nt!==null&&vt!==void 0&&vt.update(Nt,mt,c||o)}it&&it(Z,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),p=null}let Dt=new nf;Dt.setAnimationLoop(Et),this.setAnimationLoop=function(Z){it=Z},this.dispose=function(){}}},s_=new de,ff=new Zt;ff.set(-1,0,0,0,1,0,0,0,1);function r_(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Mh(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,y,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ii&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ii&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),M=y.envMap,_=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(s_.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ff),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ii&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function o_(s,t,e,i){let n={},r={};function o(y,M){let _=M.program;i.uniformBlockBinding(y,_,n[y.id])}function a(y,M){let _=n[y.id];_===void 0&&(p(y),_=l(y),n[y.id]=_,y.addEventListener("dispose",m));let b=M.program;i.updateUBOMapping(y,b);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let M=s.createBuffer(),_=y.__size,b=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,_,b),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(y){let M=n[y.id],_=y.uniforms,b=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let S=0,v=_.length;S<v;S++){let w=_[S];if(Array.isArray(w))for(let C=0,A=w.length;C<A;C++)h(w[C],S,C,b);else h(w,S,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,M,_,b){if(f(y,M,_,b)===!0){let S=y.__offset,v=y.value;if(Array.isArray(v)){let w=0;for(let C=0;C<v.length;C++){let A=v[C],L=x(A,!0);u(A,y.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,y.__data)}}function u(y,M,_){typeof y=="number"||typeof y=="boolean"?M[_]=y:y.isMatrix3?(M[_]=y.elements[0],M[_+1]=y.elements[1],M[_+2]=y.elements[2],M[_+3]=0,M[_+4]=y.elements[3],M[_+5]=y.elements[4],M[_+6]=y.elements[5],M[_+7]=0,M[_+8]=y.elements[6],M[_+9]=y.elements[7],M[_+10]=y.elements[8],M[_+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-_),_):y.toArray(M,_)}function f(y,M,_,b){let S=y.value,v=M+"_"+_;if(Array.isArray(S)){b[v]===void 0&&(b[v]=[]);let w=b[v],C=!1;for(let A=0;A<S.length;A++)d(S[A],w,A)===!0&&(C=!0);return C}return d(S,b,v)}function d(y,M,_){if(M[_]===void 0)return typeof y=="number"||typeof y=="boolean"?M[_]=y:ArrayBuffer.isView(y)?M[_]=y.slice():M[_]=y.clone(),!0;{let b=M[_];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return M[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function p(y){let M=y.uniforms,_=0,b=16;for(let v=0,w=M.length;v<w;v++){let C=Array.isArray(M[v])?M[v]:[M[v]];for(let A=0,L=C.length;A<L;A++){let U=C[A],z=Array.isArray(U.value)?U.value:[U.value],I=Array.isArray(M[v])||Array.isArray(U.value),k=_;for(let B=0,nt=z.length;B<nt;B++){let X=z[B],Q=x(X,I),it=_%b,Et=it%Q.boundary,Dt=it+Et;_+=Et,Dt!==0&&b-Dt<Q.storage&&(_+=b-Dt),B===0&&(k=_),_+=Q.storage}let W=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new W((_-k)/Float32Array.BYTES_PER_ELEMENT),U.__offset=k}}let S=_%b;return S>0&&(_+=b-S),y.__size=_,y.__cache={},this}function x(y,M){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let M=y.target;M.removeEventListener("dispose",m),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function g(){for(let y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:o,update:a,dispose:g}}var a_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),tn=null;function l_(){return tn===null&&(tn=new br(a_,16,16,kn,qi),tn.name="DFG_LUT",tn.minFilter=ui,tn.magFilter=ui,tn.wrapS=Ki,tn.wrapT=Ki,tn.generateMipmaps=!1,tn.needsUpdate=!0),tn}var yl=class{constructor(t={}){let{canvas:e=bd(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=mi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=d,m=new Set([ka,Oa,Fa]),g=new Set([mi,Xi,Hs,ns,Da,Na]),y=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},b=null,S=null,v=[],w=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,U=null,z=null,I=null,k=null;this._outputColorSpace=De;let W=0,B=0,nt=null,X=-1,Q=null,it=new Re,Et=new Re,Dt=null,Z=new qt(0),mt=0,Tt=e.width,Nt=e.height,vt=1,Ut=null,be=null,Ht=new Re(0,0,Tt,Nt),ie=new Re(0,0,Tt,Nt),oe=!1,et=new Dn,dt=new sa,ct=!1,At=!1,Mt=new de,Jt=new R,Lt=new Re,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function _e(){return nt===null?vt:1}let F=i;function He(T,N){return e.getContext(T,N)}let se,Te,xt,Fe,Bt,Xt,P,E,G,st,tt,ht,yt,$,K,ft,D,j,Y,pt,ot,ut,Ft;try{let T={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),F===null){let N="webgl2";if(F=He(N,T),F===null)throw He(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(T){throw e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Wt("WebGLRenderer: "+T.message),T}function te(){se=new _x(F),se.init(),ot=new e_(F,se),Te=new lx(F,se,t,ot),xt=new Qy(F,se),Te.reversedDepthBuffer&&f&&xt.buffers.depth.setReversed(!0),z=F.createFramebuffer(),I=F.createFramebuffer(),k=F.createFramebuffer(),Fe=new bx(F),Bt=new zy,Xt=new t_(F,se,xt,Bt,Te,ot,Fe),P=new yx(A),E=new wm(F),ut=new ox(F,E),G=new vx(F,E,Fe,ut),st=new wx(F,G,E,ut,Fe),j=new Sx(F,Te,Xt),K=new cx(Bt),tt=new ky(A,P,se,Te,ut,K),ht=new r_(A,Bt),yt=new Hy,$=new Yy(se),D=new rx(A,P,xt,st,p,l),ft=new jy(A,st,Te),Ft=new o_(F,Fe,Te,xt),Y=new ax(F,se,Fe),pt=new Mx(F,se,Fe),Fe.programs=tt.programs,A.capabilities=Te,A.extensions=se,A.properties=Bt,A.renderLists=yt,A.shadowMap=ft,A.state=xt,A.info=Fe}x!==mi&&(C=new Tx(x,e.width,e.height,a,n,r));let rt=new zh(A,F);this.xr=rt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=se.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=se.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(T){T!==void 0&&(vt=T,this.setSize(Tt,Nt,!1))},this.getSize=function(T){return T.set(Tt,Nt)},this.setSize=function(T,N,q=!0){if(rt.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=T,Nt=N,e.width=Math.floor(T*vt),e.height=Math.floor(N*vt),q===!0&&(e.style.width=T+"px",e.style.height=N+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(Tt*vt,Nt*vt).floor()},this.setDrawingBufferSize=function(T,N,q){Tt=T,Nt=N,vt=q,e.width=Math.floor(T*q),e.height=Math.floor(N*q),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(x===mi){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(it)},this.getViewport=function(T){return T.copy(Ht)},this.setViewport=function(T,N,q,H){T.isVector4?Ht.set(T.x,T.y,T.z,T.w):Ht.set(T,N,q,H),xt.viewport(it.copy(Ht).multiplyScalar(_e()).round())},this.getScissor=function(T){return T.copy(ie)},this.setScissor=function(T,N,q,H){T.isVector4?ie.set(T.x,T.y,T.z,T.w):ie.set(T,N,q,H),xt.scissor(Et.copy(ie).multiplyScalar(_e()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(T){xt.setScissorTest(oe=T)},this.setOpaqueSort=function(T){Ut=T},this.setTransparentSort=function(T){be=T},this.getClearColor=function(T){return T.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,q=!0){let H=0;if(T){let V=!1;if(nt!==null){let _t=nt.texture.format;V=m.has(_t)}if(V){let _t=nt.texture.type,Rt=g.has(_t),gt=D.getClearColor(),wt=D.getClearAlpha(),It=gt.r,Kt=gt.g,ce=gt.b;Rt?(y[0]=It,y[1]=Kt,y[2]=ce,y[3]=wt,F.clearBufferuiv(F.COLOR,0,y)):(M[0]=It,M[1]=Kt,M[2]=ce,M[3]=wt,F.clearBufferiv(F.COLOR,0,M))}else H|=F.COLOR_BUFFER_BIT}N&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),D.dispose(),yt.dispose(),$.dispose(),Xt.dispose(),Bt.dispose(),P.dispose(),st.dispose(),G.dispose(),ut.dispose(),Ft.dispose(),tt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",tu),rt.removeEventListener("sessionend",eu),Gn.stop()};function kt(T){T.preventDefault(),yh("WebGLRenderer: Context Lost."),L=!0}function jt(){yh("WebGLRenderer: Context Restored."),L=!1;let T=Fe.autoReset,N=ft.enabled,q=ft.autoUpdate,H=ft.needsUpdate,V=ft.type;te(),Fe.autoReset=T,ft.enabled=N,ft.autoUpdate=q,ft.needsUpdate=H,ft.type=V}function bt(T){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ee(T){let N=T.target;N.removeEventListener("dispose",Ee),$e(N)}function $e(T){En(T),Bt.remove(T)}function En(T){let N=Bt.get(T).programs;N!==void 0&&(N.forEach(function(q){tt.releaseProgram(q)}),T.isShaderMaterial&&tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,q,H,V,_t){N===null&&(N=ae);let Rt=V.isMesh&&V.matrixWorld.determinantAffine()<0,gt=sp(T,N,q,H,V);xt.setMaterial(H,Rt);let wt=q.index,It=1;if(H.wireframe===!0){if(wt=G.getWireframeAttribute(q),wt===void 0)return;It=2}let Kt=q.drawRange,ce=q.attributes.position,Ct=Kt.start*It,he=(Kt.start+Kt.count)*It;_t!==null&&(Ct=Math.max(Ct,_t.start*It),he=Math.min(he,(_t.start+_t.count)*It)),wt!==null?(Ct=Math.max(Ct,0),he=Math.min(he,wt.count)):ce!=null&&(Ct=Math.max(Ct,0),he=Math.min(he,ce.count));let Ge=he-Ct;if(Ge<0||Ge===1/0)return;ut.setup(V,H,gt,q,wt);let Ce,Ae=Y;if(wt!==null&&(Ce=E.get(wt),Ae=pt,Ae.setIndex(Ce)),V.isMesh)H.wireframe===!0?(xt.setLineWidth(H.wireframeLinewidth*_e()),Ae.setMode(F.LINES)):Ae.setMode(F.TRIANGLES);else if(V.isLine){let ni=H.linewidth;ni===void 0&&(ni=1),xt.setLineWidth(ni*_e()),V.isLineSegments?Ae.setMode(F.LINES):V.isLineLoop?Ae.setMode(F.LINE_LOOP):Ae.setMode(F.LINE_STRIP)}else V.isPoints?Ae.setMode(F.POINTS):V.isSprite&&Ae.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Ae.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let ni=V._multiDrawStarts,Pt=V._multiDrawCounts,ci=V._multiDrawCount,Me=wt?E.get(wt).bytesPerElement:1,Vn=Bt.get(H).currentProgram.getUniforms();for(let si=0;si<ci;si++)Vn.setValue(F,"_gl_DrawID",si),Ae.render(ni[si]/Me,Pt[si])}else if(V.isInstancedMesh)Ae.renderInstances(Ct,Ge,V.count);else if(q.isInstancedBufferGeometry){let ni=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Pt=Math.min(q.instanceCount,ni);Ae.renderInstances(Ct,Ge,Pt)}else Ae.render(Ct,Ge)};function Qh(T,N,q,H){U!==null&&T.isNodeMaterial&&U.setObject(H,T),ct===!0&&K.setState(T,q,!1),T.transparent===!0&&T.side===ai&&T.forceSinglePass===!1?(T.side=ii,T.needsUpdate=!0,er(T,N,H),T.side=On,T.needsUpdate=!0,er(T,N,H),T.side=ai):er(T,N,H)}this.compile=function(T,N,q=null){q===null&&(q=T),U!==null&&U.renderStart(T,N,q),S=$.get(q),S.init(N),w.push(S),q.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),T!==q&&T.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),At=this.localClippingEnabled,ct=K.init(this.clippingPlanes,At),ct===!0&&K.setGlobalState(this.clippingPlanes,N),U!==null&&ft.render(S.state.shadowsArray,q,N);let H=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let _t=V.material;if(_t)if(Array.isArray(_t))for(let Rt=0;Rt<_t.length;Rt++){let gt=_t[Rt];Qh(gt,q,N,V),H.add(gt)}else Qh(_t,q,N,V),H.add(_t)}),S=w.pop(),U!==null&&U.renderEnd(),H},this.compileAsync=function(T,N,q=null){let H=this.compile(T,N,q);return new Promise(V=>{function _t(){if(H.forEach(function(Rt){let wt=Bt.get(Rt).currentProgram;(wt===void 0||wt.isReady())&&H.delete(Rt)}),H.size===0){V(T);return}setTimeout(_t,10)}se.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let lc=null;function ip(T){lc&&lc(T)}function tu(){Gn.stop()}function eu(){Gn.start()}let Gn=new nf;Gn.setAnimationLoop(ip),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(T){lc=T,rt.setAnimationLoop(T),T===null?Gn.stop():Gn.start()},rt.addEventListener("sessionstart",tu),rt.addEventListener("sessionend",eu),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(T,N);let q=rt.enabled===!0&&rt.isPresenting===!0,H=C!==null&&(nt===null||q)&&C.begin(A,nt);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(N),N=rt.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,N,nt),S=$.get(T,w.length),S.init(N),S.state.textureUnits=Xt.getTextureUnits(),w.push(S),Mt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?dt.setFromArrayCamera(N):et.setFromProjectionMatrix(Mt,Ti,N.reversedDepth),At=this.localClippingEnabled,ct=K.init(this.clippingPlanes,At),b=yt.get(T,v.length),b.init(),v.push(b),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Rt=A.xr.getDepthSensingMesh();Rt!==null&&cc(Rt,N,-1/0,A.sortObjects)}cc(T,N,0,A.sortObjects),b.finish(),U!==null&&U.updateLights(S.state.lightsArray),A.sortObjects===!0&&b.sort(Ut,be),le=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,le&&D.addToRenderList(b,T),this.info.autoReset===!0&&this.info.reset(),ct===!0&&K.beginShadows();let V=S.state.shadowsArray;if(ft.render(V,T,N),ct===!0&&K.endShadows(),(H&&C.hasRenderPass())===!1){let Rt=b.opaque,gt=b.transmissive;if(S.setupLights(),N.isArrayCamera){let wt=N.cameras;if(gt.length>0)for(let It=0,Kt=wt.length;It<Kt;It++){let ce=wt[It];nu(Rt,gt,T,ce)}le&&D.render(T);for(let It=0,Kt=wt.length;It<Kt;It++){let ce=wt[It];iu(b,T,ce,ce.viewport)}}else gt.length>0&&nu(Rt,gt,T,N),le&&D.render(T),iu(b,T,N)}nt!==null&&B===0&&(Xt.updateMultisampleRenderTarget(nt),Xt.updateRenderTargetMipmap(nt)),H&&C.end(A),T.isScene===!0&&T.onAfterRender(A,T,N),ut.resetDefaultState(),X=-1,Q=null,w.pop(),w.length>0?(S=w[w.length-1],Xt.setTextureUnits(S.state.textureUnits),ct===!0&&K.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?b=v[v.length-1]:b=null,U!==null&&U.renderEnd()};function cc(T,N,q,H){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Rt=N.isArrayCamera?dt:et;if(!T.frustumCulled||T.intersectsFrustum(Rt)){H&&Lt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Mt);let gt=st.update(T),wt=T.material;wt.visible&&b.push(T,gt,wt,q,Lt.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let Rt=N.isArrayCamera?dt:et;if(!T.frustumCulled||T.intersectsFrustum(Rt)){let gt=st.update(T),wt=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Lt.copy(T.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Lt.copy(gt.boundingSphere.center)),Lt.applyMatrix4(T.matrixWorld).applyMatrix4(Mt)),Array.isArray(wt)){let It=gt.groups;for(let Kt=0,ce=It.length;Kt<ce;Kt++){let Ct=It[Kt],he=wt[Ct.materialIndex];he&&he.visible&&b.push(T,gt,he,q,Lt.z,Ct,N)}}else wt.visible&&b.push(T,gt,wt,q,Lt.z,null,N)}}}let _t=T.children;for(let Rt=0,gt=_t.length;Rt<gt;Rt++)cc(_t[Rt],N,q,H)}function iu(T,N,q,H){let{opaque:V,transmissive:_t,transparent:Rt}=T;S.setupLightsView(q),ct===!0&&K.setGlobalState(A.clippingPlanes,q),H&&xt.viewport(it.copy(H)),V.length>0&&go(V,N,q),_t.length>0&&go(_t,N,q),Rt.length>0&&go(Rt,N,q),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function nu(T,N,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){let Ct=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new _i(1,1,{generateMipmaps:!0,type:Ct?qi:mi,minFilter:Wi,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let _t=S.state.transmissionRenderTarget[H.id],Rt=H.viewport||it;_t.setSize(Rt.z*A.transmissionResolutionScale,Rt.w*A.transmissionResolutionScale);let gt=A.getRenderTarget(),wt=A.getActiveCubeFace(),It=A.getActiveMipmapLevel();A.setRenderTarget(_t),A.getClearColor(Z),mt=A.getClearAlpha(),mt<1&&A.setClearColor(16777215,.5),A.clear(),le&&D.render(q);let Kt=A.toneMapping;A.toneMapping=Qi;let ce=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),ct===!0&&K.setGlobalState(A.clippingPlanes,H),go(T,q,H),Xt.updateMultisampleRenderTarget(_t),Xt.updateRenderTargetMipmap(_t),se.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let he=0,Ge=N.length;he<Ge;he++){let Ce=N[he],{object:Ae,geometry:ni,material:Pt,group:ci}=Ce;if(Pt.side===ai&&Ae.layers.test(H.layers)){let Me=Pt.side;Pt.side=ii,Pt.needsUpdate=!0,su(Ae,q,H,ni,Pt,ci),Pt.side=Me,Pt.needsUpdate=!0,Ct=!0}}Ct===!0&&(Xt.updateMultisampleRenderTarget(_t),Xt.updateRenderTargetMipmap(_t))}A.setRenderTarget(gt,wt,It),A.setClearColor(Z,mt),ce!==void 0&&(H.viewport=ce),A.toneMapping=Kt}function go(T,N,q){let H=N.isScene===!0?N.overrideMaterial:null;for(let V=0,_t=T.length;V<_t;V++){let Rt=T[V],{object:gt,geometry:wt,group:It}=Rt,Kt=Rt.material;Kt.allowOverride===!0&&H!==null&&(Kt=H),gt.layers.test(q.layers)&&su(gt,N,q,wt,Kt,It)}}function su(T,N,q,H,V,_t){U!==null&&V.isNodeMaterial&&U.setObject(T,V),T.onBeforeRender(A,N,q,H,V,_t),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(A,N,q,H,T,_t),V.transparent===!0&&V.side===ai&&V.forceSinglePass===!1?(V.side=ii,V.needsUpdate=!0,A.renderBufferDirect(q,N,H,V,T,_t),V.side=On,V.needsUpdate=!0,A.renderBufferDirect(q,N,H,V,T,_t),V.side=ai):A.renderBufferDirect(q,N,H,V,T,_t),T.onAfterRender(A,N,q,H,V,_t)}function ru(T){let N=0;for(let q of T)q.texture!==null&&N++;return N}function er(T,N,q){N.isScene!==!0&&(N=ae);let H=Bt.get(T),V=S.state.lights,_t=S.state.shadowsArray,Rt=V.state.version,gt=tt.getParameters(T,V.state,_t,N,q,S.state.lightProbeGridArray),wt=tt.getProgramCacheKey(gt),It=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let Kt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=P.get(T.envMap||H.environment,Kt),H.envMapRotation=H.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,It===void 0&&(T.addEventListener("dispose",Ee),It=new Map,H.programs=It,H.programVariants=new Map);let ce=It.get(wt);if(ce!==void 0){if(H.currentProgram===ce&&H.lightsStateVersion===Rt)return au(T,gt),ce}else gt.uniforms=tt.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,q,gt),T.onBeforeCompile(gt,A),ce=tt.acquireProgram(gt,wt),It.set(wt,ce),H.uniforms=gt.uniforms;let Ct=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ct.clippingPlanes=K.uniform),au(T,gt),H.needsLights=op(T),H.lightsStateVersion=Rt,H.needsLights&&(Ct.ambientLightColor.value=V.state.ambient,Ct.lightProbe.value=V.state.probe,Ct.sunLights.value=V.state.sun,Ct.sunLightShadows.value=V.state.sunShadow,Ct.directionalLights.value=V.state.directional,Ct.directionalLightShadows.value=V.state.directionalShadow,Ct.spotLights.value=V.state.spot,Ct.spotLightShadows.value=V.state.spotShadow,Ct.rectAreaLights.value=V.state.rectArea,Ct.ltc_1.value=V.state.rectAreaLTC1,Ct.ltc_2.value=V.state.rectAreaLTC2,Ct.pointLights.value=V.state.point,Ct.pointLightShadows.value=V.state.pointShadow,Ct.hemisphereLights.value=V.state.hemi,Ct.sunShadowMatrix.value=V.state.sunShadowMatrix,Ct.sunShadowCascade.value=V.state.sunShadowCascade,Ct.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ct.spotLightMatrix.value=V.state.spotLightMatrix,Ct.spotLightMap.value=V.state.spotLightMap,Ct.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=ru(S.state.lightProbeGridArray),H.currentProgram=ce,H.uniformsList=null,ce}function np(T,N,q,H,V){let _t=Bt.get(T),Rt=_t.currentProgram.id+","+H+","+V,gt=_t.programVariants.get(Rt);return gt===void 0?(gt=er(T,N,q),_t.programVariants.set(Rt,gt)):(_t.currentProgram=gt,_t.uniformsList=null,_t.outputColorSpace=H,_t.toneMapping=V),gt}function ou(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=Vs.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function au(T,N){let q=Bt.get(T);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function sp(T,N,q,H,V){N.isScene!==!0&&(N=ae),Xt.resetTextureUnits();let _t=N.fog,Rt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,gt=nt===null?A.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ue.workingColorSpace,wt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,It=P.get(H.envMap||Rt,wt),Kt=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ce=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ct=!!q.morphAttributes.position,he=!!q.morphAttributes.normal,Ge=!!q.morphAttributes.color,Ce=Qi;H.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Ce=A.toneMapping);let Ae=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ni=Ae!==void 0?Ae.length:0,Pt=Bt.get(H),ci=S.state.lights;if(ct===!0&&(At===!0||T!==Q)){let Ne=T===Q&&H.id===X;K.setState(H,T,Ne)}let Me=!1,Vn=!1;H.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==ci.state.version||V.isBatchedMesh&&Pt.batching===!1||!V.isBatchedMesh&&Pt.batching===!0||V.isBatchedMesh&&Pt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Pt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Pt.instancing===!1||!V.isInstancedMesh&&Pt.instancing===!0||V.isSkinnedMesh&&Pt.skinning===!1||!V.isSkinnedMesh&&Pt.skinning===!0||V.isInstancedMesh&&Pt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Pt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Pt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Pt.instancingMorph===!1&&V.morphTexture!==null||Pt.envMap!==It||H.fog===!0&&Pt.fog!==_t||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==K.numPlanes||Pt.numIntersection!==K.numIntersection)||Pt.vertexAlphas!==Kt||Pt.vertexTangents!==ce||Pt.morphTargets!==Ct||Pt.morphNormals!==he||Pt.morphColors!==Ge||Pt.morphTargetsCount!==ni||Pt.numLightProbeGrids!==ru(S.state.lightProbeGridArray)?Me=!0:(Pt.outputColorSpace!==gt||Pt.toneMapping!==Ce)&&(Vn=!0):(Me=!0,Pt.__version=H.version);let si=Pt.currentProgram;(Me===!0||Vn===!0)&&(si=Vn===!0?np(H,N,V,gt,Ce):er(H,N,V),U&&H.isNodeMaterial&&U.onUpdateProgram(H,si,Pt));let xo=!1,Tn=!1,Wn=!1,xe=si.getUniforms(),Qe=Pt.uniforms;if(xt.useProgram(si.program)&&(xo=!0,Tn=!0,Wn=!0),H.id!==X&&(X=H.id,Tn=!0),xo||Q!==T){xt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),xe.setValue(F,"projectionMatrix",T.projectionMatrix),xe.setValue(F,"viewMatrix",T.matrixWorldInverse);let Ke=xe.map.cameraPosition;Ke!==void 0&&Ke.setValue(F,Jt.setFromMatrixPosition(T.matrixWorld)),Te.logarithmicDepthBuffer&&xe.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&xe.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,Tn=!0,Wn=!0)}if(Pt.needsLights&&(ci.state.sunShadowMap.length>0&&xe.setValue(F,"sunShadowMap",ci.state.sunShadowMap,Xt),ci.state.directionalShadowMap.length>0&&xe.setValue(F,"directionalShadowMap",ci.state.directionalShadowMap,Xt),ci.state.spotShadowMap.length>0&&xe.setValue(F,"spotShadowMap",ci.state.spotShadowMap,Xt),ci.state.pointShadowMap.length>0&&xe.setValue(F,"pointShadowMap",ci.state.pointShadowMap,Xt)),V.isSkinnedMesh){xe.setOptional(F,V,"bindMatrix"),xe.setOptional(F,V,"bindMatrixInverse");let Ne=V.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),xe.setValue(F,"boneTexture",Ne.boneTexture,Xt))}V.isBatchedMesh&&(xe.setOptional(F,V,"batchingTexture"),xe.setValue(F,"batchingTexture",V._matricesTexture,Xt),xe.setOptional(F,V,"batchingIdTexture"),xe.setValue(F,"batchingIdTexture",V._indirectTexture,Xt),xe.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&xe.setValue(F,"batchingColorTexture",V._colorsTexture,Xt));let Fi=q.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&j.update(V,q,si),(Tn||Pt.receiveShadow!==V.receiveShadow)&&(Pt.receiveShadow=V.receiveShadow,xe.setValue(F,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(Qe.envMapIntensity.value=N.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=l_()),Tn){if(xe.setValue(F,"toneMappingExposure",A.toneMappingExposure),Pt.needsLights&&rp(Qe,Wn),_t&&H.fog===!0&&ht.refreshFogUniforms(Qe,_t),ht.refreshMaterialUniforms(Qe,H,vt,Nt,S.state.transmissionRenderTarget[T.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Ne=_,Ke=0;for(let an of S.state.lightProbeGridArray)an.texture!==null&&(Ne.textures[Ke]=an.texture,Ne.min[Ke]=an.boundingBox.min,Ne.max[Ke]=an.boundingBox.max,Ne.resolution[Ke]=an.resolution,Ke++);for(let an in Ne)Ne[an].length=Ke;Qe.probesSH.value=Ne.textures,Qe.probesMin.value=Ne.min,Qe.probesMax.value=Ne.max,Qe.probesResolution.value=Ne.resolution}Vs.upload(F,ou(Pt),Qe,Xt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Vs.upload(F,ou(Pt),Qe,Xt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&xe.setValue(F,"center",V.center),xe.setValue(F,"modelViewMatrix",V.modelViewMatrix),xe.setValue(F,"normalMatrix",V.normalMatrix),xe.setValue(F,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let Ne=H.uniformsGroups;for(let Ke=0,an=Ne.length;Ke<an;Ke++){let cu=Ne[Ke];Ft.update(cu,si),Ft.bind(cu,si)}}return si}function rp(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function op(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(T,N,q){let H=Bt.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Bt.get(T.texture).__webglTexture=N,Bt.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let q=Bt.get(T);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,q=0){nt=T,W=N,B=q;let H=null,V=!1,_t=!1;if(T){let gt=Bt.get(T);if(gt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(F.FRAMEBUFFER,gt.__webglFramebuffer),it.copy(T.viewport),Et.copy(T.scissor),Dt=T.scissorTest,xt.viewport(it),xt.scissor(Et),xt.setScissorTest(Dt),X=-1;return}else if(gt.__webglFramebuffer===void 0)Xt.setupRenderTarget(T);else if(gt.__hasExternalTextures)Xt.rebindTextures(T,Bt.get(T.texture).__webglTexture,Bt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Kt=T.depthTexture;if(gt.__boundDepthTexture!==Kt){if(Kt!==null&&Bt.has(Kt)&&(T.width!==Kt.image.width||T.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(T)}}let wt=T.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(_t=!0);let It=Bt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(It[N])?H=It[N][q]:H=It[N],V=!0):T.samples>0&&Xt.useMultisampledRTT(T)===!1?H=Bt.get(T).__webglMultisampledFramebuffer:Array.isArray(It)?H=It[q]:H=It,it.copy(T.viewport),Et.copy(T.scissor),Dt=T.scissorTest}else it.copy(Ht).multiplyScalar(vt).floor(),Et.copy(ie).multiplyScalar(vt).floor(),Dt=oe;if(q!==0&&(H=z),xt.bindFramebuffer(F.FRAMEBUFFER,H)&&xt.drawBuffers(T,H),xt.viewport(it),xt.scissor(Et),xt.setScissorTest(Dt),V){let gt=Bt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,gt.__webglTexture,q)}else if(_t){let gt=N;for(let wt=0;wt<T.textures.length;wt++){let It=Bt.get(T.textures[wt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+wt,It.__webglTexture,q,gt)}}else if(T!==null&&q!==0){let gt=Bt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,gt.__webglTexture,q)}X=-1};function lu(T){let N=Bt.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=Te.textureFormatReadable(T.format),N.__typeReadable=Te.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,q,H,V,_t,Rt,gt=0){if(!(T&&T.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt],Array.isArray(wt)&&(wt=wt[0])),wt){xt.bindFramebuffer(F.FRAMEBUFFER,wt);try{let It=T.textures[gt],Kt=It.format,ce=It.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+gt);let Ct=lu(It);if(Ct.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-H&&q>=0&&q<=T.height-V&&F.readPixels(N,q,H,V,ot.convert(Kt),ot.convert(ce),_t)}finally{let It=nt!==null?Bt.get(nt).__webglFramebuffer:null;xt.bindFramebuffer(F.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(T,N,q,H,V,_t,Rt,gt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Rt!==void 0&&(wt=wt[Rt],Array.isArray(wt)&&(wt=wt[0])),wt)if(N>=0&&N<=T.width-H&&q>=0&&q<=T.height-V){xt.bindFramebuffer(F.FRAMEBUFFER,wt);let It=T.textures[gt],Kt=It.format,ce=It.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+gt);let Ct=lu(It);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let he=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,he),F.bufferData(F.PIXEL_PACK_BUFFER,_t.byteLength,F.STREAM_READ),F.readPixels(N,q,H,V,ot.convert(Kt),ot.convert(ce),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Ge=nt!==null?Bt.get(nt).__webglFramebuffer:null;xt.bindFramebuffer(F.FRAMEBUFFER,Ge);let Ce=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await wd(F,Ce,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,he),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,_t),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(he),F.deleteSync(Ce),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,q=0){let H=Math.pow(2,-q),V=Math.floor(T.image.width*H),_t=Math.floor(T.image.height*H),Rt=N!==null?N.x:0,gt=N!==null?N.y:0;Xt.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Rt,gt,V,_t),xt.unbindTexture()},this.copyTextureToTexture=function(T,N,q=null,H=null,V=0,_t=0){let Rt,gt,wt,It,Kt,ce,Ct,he,Ge,Ce=T.isCompressedTexture?T.mipmaps[_t]:T.image;if(q!==null)Rt=q.max.x-q.min.x,gt=q.max.y-q.min.y,wt=q.isBox3?q.max.z-q.min.z:1,It=q.min.x,Kt=q.min.y,ce=q.isBox3?q.min.z:0;else{let xe=Math.pow(2,-V);Rt=Math.floor(Ce.width*xe),gt=Math.floor(Ce.height*xe),T.isDataArrayTexture?wt=Ce.depth:T.isData3DTexture?wt=Math.floor(Ce.depth*xe):wt=1,It=0,Kt=0,ce=0}H!==null?(Ct=H.x,he=H.y,Ge=H.z):(Ct=0,he=0,Ge=0);let Ae=ot.convert(N.format),ni=ot.convert(N.type),Pt;N.isData3DTexture?(Xt.setTexture3D(N,0),Pt=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Xt.setTexture2DArray(N,0),Pt=F.TEXTURE_2D_ARRAY):(Xt.setTexture2D(N,0),Pt=F.TEXTURE_2D),xt.activeTexture(F.TEXTURE0),xt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),xt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),xt.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let ci=xt.getParameter(F.UNPACK_ROW_LENGTH),Me=xt.getParameter(F.UNPACK_IMAGE_HEIGHT),Vn=xt.getParameter(F.UNPACK_SKIP_PIXELS),si=xt.getParameter(F.UNPACK_SKIP_ROWS),xo=xt.getParameter(F.UNPACK_SKIP_IMAGES);xt.pixelStorei(F.UNPACK_ROW_LENGTH,Ce.width),xt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ce.height),xt.pixelStorei(F.UNPACK_SKIP_PIXELS,It),xt.pixelStorei(F.UNPACK_SKIP_ROWS,Kt),xt.pixelStorei(F.UNPACK_SKIP_IMAGES,ce);let Tn=T.isDataArrayTexture||T.isData3DTexture,Wn=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let xe=Bt.get(T),Qe=Bt.get(N),Fi=Bt.get(xe.__renderTarget),Ne=Bt.get(Qe.__renderTarget);xt.bindFramebuffer(F.READ_FRAMEBUFFER,Fi.__webglFramebuffer),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ke=0;Ke<wt;Ke++)Tn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bt.get(T).__webglTexture,V,ce+Ke),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bt.get(N).__webglTexture,_t,Ge+Ke)),F.blitFramebuffer(It,Kt,It+Rt,Kt+gt,Ct,he,Ct+Rt,he+gt,F.DEPTH_BUFFER_BIT,F.NEAREST);xt.bindFramebuffer(F.READ_FRAMEBUFFER,null),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Bt.has(T)){let xe=Bt.get(T),Qe=Bt.get(N);xt.bindFramebuffer(F.READ_FRAMEBUFFER,I),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,k);for(let Fi=0;Fi<wt;Fi++)Tn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,xe.__webglTexture,V,ce+Fi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xe.__webglTexture,V),Wn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Qe.__webglTexture,_t,Ge+Fi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Qe.__webglTexture,_t),V!==0?F.blitFramebuffer(It,Kt,It+Rt,Kt+gt,Ct,he,Ct+Rt,he+gt,F.COLOR_BUFFER_BIT,F.NEAREST):Wn?F.copyTexSubImage3D(Pt,_t,Ct,he,Ge+Fi,It,Kt,Rt,gt):F.copyTexSubImage2D(Pt,_t,Ct,he,It,Kt,Rt,gt);xt.bindFramebuffer(F.READ_FRAMEBUFFER,null),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Wn?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Pt,_t,Ct,he,Ge,Rt,gt,wt,Ae,ni,Ce.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Pt,_t,Ct,he,Ge,Rt,gt,wt,Ae,Ce.data):F.texSubImage3D(Pt,_t,Ct,he,Ge,Rt,gt,wt,Ae,ni,Ce):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,_t,Ct,he,Rt,gt,Ae,ni,Ce.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,_t,Ct,he,Ce.width,Ce.height,Ae,Ce.data):F.texSubImage2D(F.TEXTURE_2D,_t,Ct,he,Rt,gt,Ae,ni,Ce);xt.pixelStorei(F.UNPACK_ROW_LENGTH,ci),xt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Me),xt.pixelStorei(F.UNPACK_SKIP_PIXELS,Vn),xt.pixelStorei(F.UNPACK_SKIP_ROWS,si),xt.pixelStorei(F.UNPACK_SKIP_IMAGES,xo),_t===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Pt),xt.unbindTexture()},this.initRenderTarget=function(T){Bt.get(T).__webglFramebuffer===void 0&&Xt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Xt.setTextureCube(T,0):T.isData3DTexture?Xt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Xt.setTexture2DArray(T,0):Xt.setTexture2D(T,0),xt.unbindTexture()},this.resetState=function(){W=0,B=0,nt=null,xt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var c_={KeyW:["move","y",1],KeyS:["move","y",-1],KeyA:["move","x",-1],KeyD:["move","x",1],ArrowUp:["tool","y",1],ArrowDown:["tool","y",-1],ArrowLeft:["tool","x",-1],ArrowRight:["tool","x",1],KeyI:["tool","y",1],KeyK:["tool","y",-1],KeyJ:["tool","x",-1],KeyL:["tool","x",1],KeyQ:["aux","x",-1],KeyE:["aux","x",1]},pf={Space:"action",KeyF:"interact",Enter:"interact",Tab:"mode",KeyG:"mode",KeyC:"camera",KeyV:"camera",KeyH:"horn",ShiftLeft:"run",ShiftRight:"run",KeyP:"pause",Escape:"pause",KeyM:"map",F1:"help",Slash:"help",KeyR:"reset",KeyB:"beacon",Digit1:"v1",Digit2:"v2",Digit3:"v3",Digit4:"v4",Digit5:"v5",KeyO:"shop"},h_=new Set(["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","F1","Slash"]),Ml=class{constructor(t){this.dom=t,this.keys=new Set,this.axes={move:{x:0,y:0},tool:{x:0,y:0},aux:{x:0,y:0}},this.touchAxes={move:{x:0,y:0},tool:{x:0,y:0},aux:{x:0,y:0}},this.touchButtons=new Set,this.held=new Set,this.pressedSet=new Set,this.mouse={dx:0,dy:0,wheel:0,dragging:!1,lastMove:0},this.lastDevice="keyboard",this.enabled=!0,this.layoutMap=null,this.gamepadPrev={},this._bind(),navigator.keyboard&&navigator.keyboard.getLayoutMap&&navigator.keyboard.getLayoutMap().then(e=>this.layoutMap=e).catch(()=>{})}_bind(){window.addEventListener("keydown",o=>{if(h_.has(o.code)&&o.preventDefault(),!(o.target&&(o.target.tagName==="INPUT"||o.target.tagName==="SELECT"))){if(this.lastDevice="keyboard",!this.keys.has(o.code)){let a=pf[o.code];a&&this.pressedSet.add(a)}this.keys.add(o.code)}}),window.addEventListener("keyup",o=>{this.keys.delete(o.code)}),window.addEventListener("blur",()=>this.keys.clear());let t=this.dom,e=!1,i=0,n=0;t.addEventListener("pointerdown",o=>{if(o.pointerType!=="touch"){e=!0,i=o.clientX,n=o.clientY,this.mouse.dragging=!0,this.lastDevice="keyboard";try{t.setPointerCapture(o.pointerId)}catch{}}}),t.addEventListener("pointermove",o=>{o.pointerType==="touch"||!e||(this.mouse.dx+=o.clientX-i,this.mouse.dy+=o.clientY-n,i=o.clientX,n=o.clientY,this.mouse.lastMove=performance.now())});let r=o=>{o.pointerType!=="touch"&&(e=!1,this.mouse.dragging=!1)};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r),window.addEventListener("wheel",o=>{o.preventDefault(),this.mouse.wheel+=Math.sign(o.deltaY)*Math.min(3,Math.abs(o.deltaY)/60+.5)},{passive:!1}),t.addEventListener("contextmenu",o=>o.preventDefault())}setTouchAxis(t,e,i){this.touchAxes[t].x=e,this.touchAxes[t].y=i,this.lastDevice="touch"}touchPress(t){this.pressedSet.add(t),this.touchButtons.add(t),this.lastDevice="touch"}touchRelease(t){this.touchButtons.delete(t)}touchLook(t,e){this.mouse.dx+=t,this.mouse.dy+=e,this.mouse.lastMove=performance.now()}touchZoom(t){this.mouse.wheel+=t}update(){let t=this.axes;for(let e in t)t[e].x=0,t[e].y=0;if(this.held.clear(),!this.enabled){this.pressedSet.clear();return}for(let e of this.keys){let i=c_[e];i&&(t[i[0]][i[1]]+=i[2]);let n=pf[e];n&&this.held.add(n)}for(let e in t)t[e].x=Math.max(-1,Math.min(1,t[e].x+this.touchAxes[e].x)),t[e].y=Math.max(-1,Math.min(1,t[e].y+this.touchAxes[e].y));for(let e of this.touchButtons)this.held.add(e);this._pollGamepad()}_pollGamepad(){let t=navigator.getGamepads?navigator.getGamepads():[],e=null;for(let d of t)if(d&&d.connected){e=d;break}if(!e)return;let i=d=>Math.abs(d)<.15?0:(d-Math.sign(d)*.15)/.85,n=i(e.axes[0]||0),r=i(e.axes[1]||0),o=i(e.axes[2]||0),a=i(e.axes[3]||0),l=this.axes;(n||r||o||a)&&(this.lastDevice="gamepad"),l.move.x=eo(l.move.x+n),l.move.y=eo(l.move.y-r),l.tool.x=eo(l.tool.x+o),l.tool.y=eo(l.tool.y-a);let c=d=>!!(e.buttons[d]&&e.buttons[d].pressed),h={0:"action",3:"interact",2:"mode",1:"camera",9:"pause",8:"map",10:"run",11:"horn"};for(let d in h){let p=c(+d);p&&(this.held.add(h[d]),this.gamepadPrev[d]||(this.pressedSet.add(h[d]),this.lastDevice="gamepad")),this.gamepadPrev[d]=p}c(4)&&(l.aux.x-=1),c(5)&&(l.aux.x+=1);let u=e.buttons[7]?e.buttons[7].value:0,f=e.buttons[6]?e.buttons[6].value:0;(u>.05||f>.05)&&(l.move.y=eo(l.move.y+u-f)),c(12)&&(l.tool.y=1),c(13)&&(l.tool.y=-1),c(14)&&(l.tool.x=-1),c(15)&&(l.tool.x=1)}axis(t){return this.axes[t]}down(t){return this.held.has(t)}pressed(t){return this.pressedSet.has(t)}consume(t){let e=this.pressedSet.has(t);return this.pressedSet.delete(t),e}takeMouse(){let t={dx:this.mouse.dx,dy:this.mouse.dy,wheel:this.mouse.wheel};return this.mouse.dx=0,this.mouse.dy=0,this.mouse.wheel=0,t}endFrame(){this.pressedSet.clear()}keyLabel(t){let e={Space:"Space",Tab:"Tab",ShiftLeft:"Shift",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",Escape:"Esc",Enter:"Enter"};return e[t]?e[t]:this.layoutMap&&this.layoutMap.get(t)?this.layoutMap.get(t).toUpperCase():t.startsWith("Key")?t.slice(3):t.startsWith("Digit")?t.slice(5):t}};function eo(s){return s<-1?-1:s>1?1:s}var Bh=Math.PI*2,Fb=Math.PI/180,J=(s,t,e)=>s<t?t:s>e?e:s,rs=(s,t,e)=>s+(t-s)*e,u_=(s,t,e)=>J((e-s)/(t-s),0,1),os=(s,t,e)=>{let i=u_(s,t,e);return i*i*(3-2*i)},ge=(s,t,e,i)=>rs(s,t,1-Math.exp(-e*i));function ye(s,t,e){return s<t?Math.min(s+e,t):Math.max(s-e,t)}function io(s){return s=(s+Math.PI)%Bh,s<0&&(s+=Bh),s-Math.PI}function bn(s,t){return io(t-s)}function qs(s,t,e,i){return s+bn(s,t)*(1-Math.exp(-e*i))}function Xe(s){let t=s>>>0;return function(){t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}var bl=class{constructor(t=1){let e=Xe(t),i=new Uint8Array(256);for(let n=0;n<256;n++)i[n]=n;for(let n=255;n>0;n--){let r=Math.floor(e()*(n+1)),o=i[n];i[n]=i[r],i[r]=o}this.perm=new Uint8Array(512);for(let n=0;n<512;n++)this.perm[n]=i[n&255];this.gx=new Float32Array(256),this.gy=new Float32Array(256);for(let n=0;n<256;n++){let r=e()*Bh;this.gx[n]=Math.cos(r),this.gy[n]=Math.sin(r)}}noise(t,e){let i=Math.floor(t),n=Math.floor(e),r=t-i,o=e-n,a=i&255,l=n&255,c=this.perm,h=this.gx,u=this.gy,f=c[a+c[l]],d=c[a+c[l+1]],p=c[a+1+c[l]],x=c[a+1+c[l+1]],m=h[f]*r+u[f]*o,g=h[p]*(r-1)+u[p]*o,y=h[d]*r+u[d]*(o-1),M=h[x]*(r-1)+u[x]*(o-1),_=r*r*r*(r*(r*6-15)+10),b=o*o*o*(o*(o*6-15)+10),S=m+(g-m)*_,v=y+(M-y)*_;return(S+(v-S)*b)*1.41}fbm(t,e,i=4,n=2,r=.5){let o=1,a=1,l=0,c=0;for(let h=0;h<i;h++)l+=o*this.noise(t*a,e*a),c+=o,o*=r,a*=n;return l/c}tile(t,e,i,n=4){let r=1,o=0,a=0,l=1;for(let c=0;c<n;c++){let h=i*l,u=t*l,f=e*l,d=this.noise(u,f),p=this.noise(u-h,f),x=this.noise(u,f-h),m=this.noise(u-h,f-h),g=u/h,y=f/h,M=d*(1-g)*(1-y)+p*g*(1-y)+x*(1-g)*y+m*g*y;o+=M*r,a+=r,r*=.5,l*=2}return o/a}};function nn(s){return"$"+Math.round(s).toString().replace(/\B(?=(\d{3})+(?!\d))/g,",")}var Sl=class{constructor(t,e){this.camera=t,this.terrain=e,this.yaw=0,this.pitch=.42,this.dist=10,this.distTarget=10,this.target=new R,this.smoothTarget=new R,this.mode="orbit",this.lastLook=0,this.cabYaw=0,this.cabPitch=-.08,this.shake=0,this._v=new R,this._q=new ze,this.first=!0,this.minDist=3,this.maxDist=40}snap(){this.first=!0}update(t,e,i,n){if((e.dx||e.dy)&&(this.lastLook=n),this.mode==="orbit"){if(this.yaw-=e.dx*.0055,this.pitch=J(this.pitch+e.dy*.0055,-.15,1.35),e.wheel&&(this.distTarget=J(this.distTarget*Math.pow(1.12,e.wheel),this.minDist,this.maxDist)),i.follow&&(Math.abs(i.speed)>1.2||i.followAlways)&&n-this.lastLook>1800){let d=i.heading+Math.PI+(i.speed<-.5?Math.PI:0);this.yaw=qs(this.yaw,d,i.followAlways?1.1:1.6,t)}this.target.copy(i.pos),this.target.y+=i.height||1.6,this.first?(this.smoothTarget.copy(this.target),this.dist=this.distTarget):(this.smoothTarget.x=ge(this.smoothTarget.x,this.target.x,10,t),this.smoothTarget.y=ge(this.smoothTarget.y,this.target.y,6,t),this.smoothTarget.z=ge(this.smoothTarget.z,this.target.z,10,t)),this.dist=ge(this.dist,this.distTarget,6,t);let o=Math.cos(this.pitch),a=Math.sin(this.pitch),l=this.dist,c=this._v.set(Math.sin(this.yaw)*o,a,Math.cos(this.yaw)*o),h=this.terrain;for(let d=.25;d<=1;d+=.125){let p=this.smoothTarget.x+c.x*l*d,x=this.smoothTarget.z+c.z*l*d,m=this.smoothTarget.y+c.y*l*d,g=h.heightAt(p,x)+.45;if(m<g){l=Math.max(this.minDist*.6,l*d-.3);break}}let u=this.camera;u.position.set(this.smoothTarget.x+c.x*l,this.smoothTarget.y+c.y*l,this.smoothTarget.z+c.z*l);let f=h.heightAt(u.position.x,u.position.z)+.5;u.position.y<f&&(u.position.y=f),u.up.set(0,1,0),u.lookAt(this.smoothTarget)}else if(this.mode==="cab"&&i.cab){this.cabYaw=J(this.cabYaw-e.dx*.0055,-2.2,2.2),this.cabPitch=J(this.cabPitch-e.dy*.0055,-1,.7),n-this.lastLook>2500&&(this.cabYaw=ge(this.cabYaw,i.cabYawHint||0,1.2,t),this.cabPitch=ge(this.cabPitch,i.cabPitchHint??-.08,1.2,t));let o=this.camera;o.position.copy(i.cab.pos),this._q.setFromEuler(new vi(this.cabPitch,this.cabYaw+Math.PI,0,"YXZ")),o.quaternion.copy(i.cab.quat).multiply(this._q)}else if(this.mode==="hook"&&i.hook){let o=this.camera;o.position.copy(i.hook.from),o.up.set(Math.sin(i.heading),0,Math.cos(i.heading)),o.lookAt(i.hook.at)}if(this.shake>0){this.shake=Math.max(0,this.shake-t*2.5);let o=this.shake*.08;this.camera.position.x+=(Math.random()-.5)*o,this.camera.position.y+=(Math.random()-.5)*o}this.first=!1}setOrbitBehind(t,e=null){this.yaw=io(t+Math.PI),e&&(this.distTarget=this.dist=e)}};var mf="assets/audio/",sn={dig:["dig_0","dig_1","dig_2","dig_3"],dirtThud:["dirt_drop_0","dirt_drop_1"],rockslide:["rockslide_0","rockslide_1","rockslide_2"],chain:["chain_0","chain_1"],panelDown:["panel_down","panel_down_1"],step_grass:["step_grass_0","step_grass_1","step_grass_2","step_grass_3"],step_concrete:["step_concrete_0","step_concrete_1","step_concrete_2","step_concrete_3"],step_dirt:["step_dirt_0","step_dirt_1","step_dirt_2","step_dirt_3"]},d_={engineStart:"engine_start",engineStop:"engine_stop",bump:"bump",clunk:"clunk",bucketThud:"bucket_thud",lever:"lever",outrigger:"hydraulic_hit",placed:"placed",perfect:"perfect",stageDone:"stage_done",cash:"cash",cashBig:"cash_big",fanfare:"fanfare",confetti:"confetti",uiClick:"ui_click",uiOpen:"ui_open",uiClose:"ui_close",uiError:"ui_error",uiTick:"ui_tick",uiConfirm:"ui_confirm",horn:"horn",airBrake:"air_brake",door:"door"},gf=["engine_idle","engine_load","tracks","machine_work","hydraulic","tip_hydraulic","dirt_pour","mixer_drum","concrete_pour","winch"],f_=[...gf,"engine_start","engine_stop","bump","clunk","bucket_thud","lever","ui_click","ui_open","ui_close","ui_error","ui_tick","ui_confirm","cash","door",...sn.dig,...sn.dirtThud,...sn.step_grass,...sn.step_dirt,...sn.step_concrete],p_=["air_brake","horn","hydraulic_hit","placed","perfect","stage_done","cash_big","fanfare","confetti",...sn.rockslide,...sn.chain,...sn.panelDown,"amb_birds","amb_site"],Hh=["music_construction","music_funshine","music_keep_moving"],wl=class{constructor(){this.ctx=null,this.buffers={},this.pending={},this.settings={master:.85,sfx:1,music:.45},this.sdkMuted=!1,this.adMuted=!1,this.voices=new Map,this._f=new R,this._u=new R,this.lastStep=0,this.musicIndex=Math.floor(Math.random()*Hh.length)}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t({latencyHint:"interactive"});let e=this.ctx;this.master=e.createGain(),this.master.connect(e.destination);let i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=3,i.connect(this.master),this.sfx=e.createGain(),this.sfx.connect(i),this.ui=e.createGain(),this.ui.connect(this.master),this.amb=e.createGain(),this.amb.gain.value=.9,this.amb.connect(this.sfx),this.musicBus=e.createGain(),this.musicBus.connect(this.master),this.applyVolumes(),this.loadAll(f_).then(()=>this.loadAll(p_)).then(()=>this.startAmbience())}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!this.musicStarted&&this.settings.music>0&&this.startMusic()}get ready(){return!!this.ctx}applyVolumes(){if(!this.ctx)return;let t=this.sdkMuted||this.adMuted,e=this.ctx.currentTime;this.master.gain.setTargetAtTime(t?0:this.settings.master,e,.05),this.sfx.gain.setTargetAtTime(this.settings.sfx,e,.05),this.ui.gain.setTargetAtTime(this.settings.sfx*.8,e,.05),this.musicBus.gain.setTargetAtTime(this.settings.music*.5,e,.2),this.musicEl&&(t||this.settings.music<=0?this.musicEl.pause():this.musicStarted&&this.musicEl.play().catch(()=>{}))}async loadAll(t){await Promise.all(t.map(e=>this.loadBuffer(e)))}loadBuffer(t){if(this.buffers[t])return Promise.resolve(this.buffers[t]);if(this.pending[t])return this.pending[t];let e=gf.includes(t)?".wav":".mp3",i=fetch(mf+t+e).then(n=>n.ok?n.arrayBuffer():Promise.reject(new Error(t))).then(n=>new Promise((r,o)=>this.ctx.decodeAudioData(n,r,o))).then(n=>(this.buffers[t]=n,e===".mp3"&&(n._trim=m_(n)),n)).catch(()=>null);return this.pending[t]=i,i}resolve(t){if(sn[t]){let e=sn[t];return e[Math.floor(Math.random()*e.length)]}return d_[t]||t}panner(t){let e=this.ctx.createPanner();return e.panningModel="equalpower",e.distanceModel="inverse",e.refDistance=7,e.rolloffFactor=1.1,e.maxDistance=400,t&&Gh(e,t),e}play(t,e={}){if(!this.ctx)return null;let i=this.resolve(t),n=this.buffers[i];if(!n)return this.pending[i]||this.loadBuffer(i),null;let r=this.ctx,o=r.createBufferSource();o.buffer=n,o.playbackRate.value=(e.rate||1)*(e.vary===!1?1:.94+Math.random()*.12);let a=r.createGain();a.gain.value=e.volume??1,o.connect(a);let l=t.startsWith("ui")||t==="cash"||t==="cashBig"||t==="placed"||t==="perfect"||t==="stageDone"||t==="fanfare"||t==="confetti";if(e.pos&&!l){let c=this.panner(e.pos);a.connect(c),c.connect(this.sfx)}else a.connect(l?this.ui:this.sfx);return o.start(),o}footstep(t,e,i){let n=performance.now();if(n-this.lastStep<120)return;this.lastStep=n;let r=t==="grass"?"step_grass":t==="concrete"?"step_concrete":"step_dirt";this.play(r,{pos:i,volume:.55*e})}makeLoop(t,e,i=null){let n=this.ctx,r=this.buffers[t];if(!r)return this.loadBuffer(t),null;let o=n.createBufferSource();o.buffer=r,o.loop=!0,r._trim&&(o.loopStart=r._trim[0],o.loopEnd=r._trim[1]);let a=n.createGain();a.gain.value=0,o.connect(a);let l=a,c=null;return i&&(c=this.panner(i),a.connect(c),l=c),l.connect(e||this.sfx),o.start(0,Math.random()*r.duration*.9),{src:o,g:a,pan:c,vol:0}}machineVoice(t){let e=this.voices.get(t);return e||(e={loops:{},beep:null,beepPhase:0,digT:0,wasMoving:!1,wasTip:!1},this.voices.set(t,e)),e}setLoop(t,e,i,n,r,o){let a=t.loops[e];if(i<.002&&(!a||a.vol<.002)){if(a&&!a.stopped&&this.ctx.currentTime-(a.silentSince||0)>1.5){try{a.src.stop()}catch{}a.stopped=!0,delete t.loops[e]}else a&&!a.silentSince&&(a.silentSince=this.ctx.currentTime);a&&a.g.gain.setTargetAtTime(0,this.ctx.currentTime,.05);return}if(!a){if(a=this.makeLoop(e,this.sfx,r),!a)return;t.loops[e]=a}a.silentSince=0,a.vol=i;let l=this.ctx.currentTime;a.g.gain.setTargetAtTime(i,l,.06),a.src.playbackRate.setTargetAtTime(n,l,.05),a.pan&&r&&Gh(a.pan,r)}updateMachine(t,e,i){if(!this.ctx)return;let n=this.machineVoice(t),r=t.pos,o=e?1.25:1,a=t.rpm||0,l=t.engineOn&&a>200,c=J((a-750)/1300,0,1.4),h=t.engineLoad||0;this.setLoop(n,"engine_idle",l?(.42-h*.15)*o:0,.88+c*1.15,r,e),this.setLoop(n,"engine_load",l?(.06+h*.38+c*.12)*o:0,.78+c*.75,r,e);let u=t.type;if(u==="excavator"){let p=Math.abs(t.trackL||0)+Math.abs(t.trackR||0);this.setLoop(n,"tracks",l?J(p*.35,0,.6):0,.8+J(p*.15,0,.5),r,e);let x=t.hydraulicDemand||0;this.setLoop(n,"hydraulic",l?J(x*.3,0,.42):0,.85+J(x*.25,0,.5),r,e),this.setLoop(n,"dirt_pour",J((t.spillRate||0)*.5,0,.75),.9,r,e),n.digT-=1/60,(t.digRate||0)>.08&&n.digT<=0&&(n.digT=.28+Math.random()*.25,this.play("dig",{pos:t.lastTeeth||r,volume:J(t.digRate*.6,.25,.9)}))}else if(u==="truck")this.setLoop(n,"tip_hydraulic",t.tipMoving?.35:0,1,r,e),this.setLoop(n,"dirt_pour",J((t.outRate||0)*.35,0,.8),.85,r,e),(t.outRate||0)>.5&&!n.slid&&(n.slid=!0,this.play("rockslide",{pos:r,volume:.8})),(t.outRate||0)<.05&&(n.slid=!1);else if(u==="mixer")this.setLoop(n,"mixer_drum",l?J(Math.abs(t.drumSpeed||0)*.25,0,.5):0,.8+J(Math.abs(t.drumSpeed||0)*.12,0,.4),r,e),this.setLoop(n,"concrete_pour",J((t.pour||0)*.6,0,.6),1,r,e),this.setLoop(n,"dirt_pour",t.loading?.35:0,.7,r,e);else if(u==="crane"){let p=t.vel||{};this.setLoop(n,"winch",l?J(Math.abs(p.rope||0)*.25,0,.45):0,.85+J(Math.abs(p.rope||0)*.1,0,.3),r,e),this.setLoop(n,"hydraulic",l?J((t.hydraulicDemand||0)*.25,0,.35):0,.8,r,e)}let f=Math.abs(t.speed)>1.5;n.wasMoving&&Math.abs(t.speed)<.05&&t.type!=="excavator"&&this.play("airBrake",{pos:r,volume:.5}),f?n.wasMoving=!0:Math.abs(t.speed)<.05&&(n.wasMoving=!1);let d=t.speed<-.15&&t.type!=="excavator";this.updateBeeper(n,d&&l,r)}updateBeeper(t,e,i){let n=this.ctx;if(e&&!t.beep){let r=n.createOscillator();r.type="square",r.frequency.value=1180;let o=n.createBiquadFilter();o.type="bandpass",o.frequency.value=1180,o.Q.value=2;let a=n.createGain();a.gain.value=0;let l=this.panner(i);r.connect(o),o.connect(a),a.connect(l),l.connect(this.sfx),r.start();let c=n.currentTime+.05;for(let h=0;h<400;h++)a.gain.setValueAtTime(.16,c+h*.85),a.gain.setValueAtTime(0,c+h*.85+.45);t.beep={osc:r,g:a,p:l}}else if(!e&&t.beep){let r=t.beep;r.g.gain.cancelScheduledValues(n.currentTime),r.g.gain.setValueAtTime(0,n.currentTime);try{r.osc.stop(n.currentTime+.05)}catch{}t.beep=null}t.beep&&i&&Gh(t.beep.p,i)}startAmbience(){if(this.ambStarted||!this.ctx)return;let t=this.makeLoop("amb_birds",this.amb),e=this.makeLoop("amb_site",this.amb);if(!t&&!e)return;this.ambStarted=!0;let i=this.ctx.currentTime;t&&t.g.gain.setTargetAtTime(.5,i,1.5),e&&e.g.gain.setTargetAtTime(.22,i,2)}startMusic(){if(this.ctx){if(this.musicStarted=!0,!this.musicEl){let t=new Audio;t.preload="auto",t.crossOrigin="anonymous",t.addEventListener("ended",()=>{this.musicIndex=(this.musicIndex+1)%Hh.length,setTimeout(()=>this.playTrack(),12e3)}),this.musicEl=t;try{this.ctx.createMediaElementSource(t).connect(this.musicBus)}catch{t.volume=this.settings.music*.5}}this.playTrack()}}playTrack(){if(!this.musicEl||this.settings.music<=0||this.sdkMuted||this.adMuted)return;let t=Hh[this.musicIndex],e=this.musicEl;this.musicBlobs=this.musicBlobs||{};let i=n=>{e.src=n,e.play().catch(()=>{})};if(this.musicBlobs[t])return i(this.musicBlobs[t]);fetch(mf+t+".mp3").then(n=>n.ok?n.blob():Promise.reject(new Error(t))).then(n=>{let r=URL.createObjectURL(n);this.musicBlobs[t]=r,!this.sdkMuted&&!this.adMuted&&this.settings.music>0&&i(r)}).catch(()=>{})}update(t){if(!this.ctx)return;let e=this.ctx.listener,i=t.position,n=this._f.set(0,0,-1).applyQuaternion(t.quaternion),r=this._u.set(0,1,0).applyQuaternion(t.quaternion);if(e.positionX){let o=this.ctx.currentTime;e.positionX.setTargetAtTime(i.x,o,.02),e.positionY.setTargetAtTime(i.y,o,.02),e.positionZ.setTargetAtTime(i.z,o,.02),e.forwardX.setTargetAtTime(n.x,o,.02),e.forwardY.setTargetAtTime(n.y,o,.02),e.forwardZ.setTargetAtTime(n.z,o,.02),e.upX.setTargetAtTime(r.x,o,.02),e.upY.setTargetAtTime(r.y,o,.02),e.upZ.setTargetAtTime(r.z,o,.02)}else e.setPosition(i.x,i.y,i.z),e.setOrientation(n.x,n.y,n.z,r.x,r.y,r.z)}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{}),this.musicEl&&this.musicEl.pause()}resume(){this.ctx&&this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{}),this.musicEl&&this.musicStarted&&this.settings.music>0&&!this.sdkMuted&&!this.adMuted&&this.musicEl.play().catch(()=>{})}};function Gh(s,t){if(s.positionX){let e=s.context.currentTime;s.positionX.setTargetAtTime(t.x,e,.03),s.positionY.setTargetAtTime(t.y+1,e,.03),s.positionZ.setTargetAtTime(t.z,e,.03)}else s.setPosition(t.x,t.y+1,t.z)}function m_(s){let t=s.getChannelData(0),e=1e-4,i=0,n=t.length-1;for(;i<t.length&&Math.abs(t[i])<e;)i++;for(;n>i&&Math.abs(t[n])<e;)n--;return[i/s.sampleRate,(n+1)/s.sampleRate]}var El=class{constructor(){this.sdk=null,this.env="none",this.settingsListeners=[],this.gameplay=!1,this.adRunning=!1,this.systemInfo=null,this.user=null}async init(t=2500){let e=window.CrazyGames&&window.CrazyGames.SDK;if(!e)return this;let i=new Promise(n=>setTimeout(()=>n("timeout"),t));try{let n=await Promise.race([e.init().then(()=>"ok"),i]);if(this.env=e.environment||"uninitialized",n==="timeout"&&this.env!=="crazygames"&&this.env!=="local")return e.init().then(()=>{this.env=e.environment}).catch(()=>{}),this;if(this.env==="crazygames"||this.env==="local"){this.sdk=e;try{this.systemInfo=e.user&&e.user.systemInfo}catch{}try{e.game.addSettingsChangeListener(r=>this.settingsListeners.forEach(o=>o(r)))}catch{}}}catch(n){console.warn("CrazyGames SDK init failed",n)}return this}get active(){return!!this.sdk}get muteAudio(){try{return!!(this.sdk&&this.sdk.game.settings&&this.sdk.game.settings.muteAudio)}catch{return!1}}onSettings(t){this.settingsListeners.push(t)}deviceType(){try{return this.systemInfo&&this.systemInfo.device&&this.systemInfo.device.type}catch{return null}}locale(){try{return this.systemInfo&&this.systemInfo.locale}catch{return null}}loadingStart(){this._call(()=>this.sdk.game.loadingStart())}loadingStop(){this._call(()=>this.sdk.game.loadingStop())}gameplayStart(){this.gameplay||(this.gameplay=!0,this._call(()=>this.sdk.game.gameplayStart()))}gameplayStop(){this.gameplay&&(this.gameplay=!1,this._call(()=>this.sdk.game.gameplayStop()))}happytime(){this._call(()=>this.sdk.game.happytime())}requestAd(t,e={}){return new Promise(i=>{if(!this.sdk){i(!1);return}let n=!1,r=o=>{n||(n=!0,this.adRunning=!1,e.end&&e.end(),i(o))};try{this.sdk.ad.requestAd(t,{adStarted:()=>{this.adRunning=!0,e.start&&e.start()},adFinished:()=>r(!0),adError:()=>r(!1)})}catch{r(!1)}})}async hasAdblock(){if(!this.sdk)return!1;try{return await this.sdk.ad.hasAdblock()}catch{return!1}}getItem(t){if(this.sdk)try{return this.sdk.data.getItem(t)}catch{}try{return window.localStorage.getItem(t)}catch{return null}}setItem(t,e){if(this.sdk)try{this.sdk.data.setItem(t,e);return}catch{}try{window.localStorage.setItem(t,e)}catch{}}removeItem(t){if(this.sdk)try{this.sdk.data.removeItem(t)}catch{}try{window.localStorage.removeItem(t)}catch{}}_call(t){if(this.sdk)try{t()}catch{}}};var Vh="hardhat-valley-save-v1",xf="hardhat-valley-settings-v1",Tl=class{constructor(t){this.game=t,this.dirty=!1,this.timer=0,this.urgent=!1}load(){try{let t=this.game.sdk.getItem(Vh);if(!t)return null;let e=JSON.parse(t);return!e||e.v!==1?null:e}catch(t){return console.warn("save unreadable, starting fresh",t),null}}loadSettings(){try{let t=this.game.sdk.getItem(xf);return t?JSON.parse(t):null}catch{return null}}saveSettings(t){this.game.sdk.setItem(xf,JSON.stringify(t))}mark(t=!1){this.dirty=!0,t&&(this.urgent=!0)}update(t){this.timer+=t,(this.dirty&&this.timer>20||this.urgent)&&this.write()}write(){let t=this.game;if(!t.jobs)return;this.timer=0,this.dirty=!1,this.urgent=!1;let e={v:1,t:Date.now(),jobs:t.jobs.serialize(),upgrades:t.upgrades,paint:t.paint,ownedPaints:t.ownedPaints,machines:Object.fromEntries(t.vehicles.map(i=>[i.type,i.serialize()])),player:t.active?null:{x:+t.player.pos.x.toFixed(2),z:+t.player.pos.z.toFixed(2)},terrain:t.world.terrain.serialize(),tutorial:t.tutorial?t.tutorial.serialize():null,playTime:Math.round(t.playTime||0)};try{t.sdk.setItem(Vh,JSON.stringify(e))}catch(i){console.warn("save failed",i)}}clear(){this.game.sdk.removeItem(Vh)}};var zt={GRASS:0,DIRT:1,GRAVEL:2,BASE:3,SAND:4},gi=64,Al=class{constructor(t=224,e=.5){this.size=t,this.cell=e,this.half=t/2,this.N=Math.round(t/e)+1;let i=this.N*this.N;this.h=new Float32Array(i),this.h0=new Float32Array(i),this.hard=new Uint8Array(i),this.floor=new Float32Array(i).fill(-1e9),this.mat=new Uint8Array(i),this.mat0=new Uint8Array(i),this.chunks=[],this.cps=Math.ceil((this.N-1)/gi),this.dirty=new Set,this.cellArea=e*e,this.version=0,this.listeners=[]}gi(t){return(t+this.half)/this.cell}wx(t){return t*this.cell-this.half}idx(t,e){return e*this.N+t}inside(t,e){return t>=0&&e>=0&&t<this.N&&e<this.N}generate(t){let e=this.N,i={h:0,mat:0,hard:0,floor:null};for(let n=0;n<e;n++)for(let r=0;r<e;r++){i.h=0,i.mat=zt.GRASS,i.hard=0,i.floor=null,t(this.wx(r),this.wx(n),i);let o=n*e+r;this.h[o]=this.h0[o]=i.h,this.mat[o]=this.mat0[o]=i.mat,this.hard[o]=i.hard,this.floor[o]=i.hard?i.floor!==null?i.floor:i.h:-1e9}}heightAt(t,e){let i=this.N,n=(t+this.half)/this.cell,r=(e+this.half)/this.cell;n=J(n,0,i-1.001),r=J(r,0,i-1.001);let o=n|0,a=r|0,l=n-o,c=r-a,h=a*i+o,u=this.h,f=u[h],d=u[h+1],p=u[h+i],x=u[h+i+1];return f+(d-f)*l+(p-f)*c+(f-d-p+x)*l*c}normalAt(t,e,i=new R){let n=this.cell,r=this.heightAt(t-n,e),o=this.heightAt(t+n,e),a=this.heightAt(t,e-n),l=this.heightAt(t,e+n);return i.set(r-o,2*n,a-l).normalize(),i}matAt(t,e){let i=Math.round(this.gi(t)),n=Math.round(this.gi(e));return this.inside(i,n)?this.mat[this.idx(i,n)]:zt.GRASS}hardAt(t,e){let i=Math.round(this.gi(t)),n=Math.round(this.gi(e));return this.inside(i,n)?this.hard[this.idx(i,n)]:1}buildMeshes(t,e){let i=gi+1,n=[];for(let a=0;a<gi;a++)for(let l=0;l<gi;l++){let c=a*i+l,h=c+1,u=c+i,f=u+1;l+a&1?n.push(c,u,h,h,u,f):n.push(c,u,f,c,f,h)}let r=new me(new Uint16Array(n),1),o=[];for(let a=0;a<gi;a+=2)for(let l=0;l<gi;l+=2){let c=a*i+l,h=c+2,u=c+i*2,f=u+2;o.push(c,u,f,c,f,h)}this.indexFull=r,this.indexHalf=new me(new Uint16Array(o),1);for(let a=0;a<this.cps;a++)for(let l=0;l<this.cps;l++){let c=new ve,h=new Float32Array(i*i*3),u=new Float32Array(i*i*3),f=new Float32Array(i*i*4);c.setAttribute("position",new me(h,3)),c.setAttribute("normal",new me(u,3)),c.setAttribute("splat",new me(f,4)),c.setIndex(r);let d=new $t(c,t);d.receiveShadow=!0,d.castShadow=!0,d.matrixAutoUpdate=!1,d.userData.ci=l,d.userData.cj=a,e.add(d),this.chunks.push(d),this._fillChunk(d,!0)}}_fillChunk(t,e){let{ci:i,cj:n}=t.userData,r=this.N,o=gi+1,a=this.cell,l=t.geometry,c=l.attributes.position.array,h=l.attributes.normal.array,u=l.attributes.splat.array,f=this.h,d=this.h0,p=this.mat,x=i*gi,m=n*gi,g=1/0,y=-1/0;for(let S=0;S<o;S++){let v=Math.min(m+S,r-1);for(let w=0;w<o;w++){let C=Math.min(x+w,r-1),A=v*r+C,L=S*o+w,U=f[A];U<g&&(g=U),U>y&&(y=U),e&&(c[L*3]=C*a-this.half,c[L*3+2]=v*a-this.half),c[L*3+1]=U;let z=C>0?A-1:A,I=C<r-1?A+1:A,k=v>0?A-r:A,W=v<r-1?A+r:A,B=f[z]-f[I],nt=2*a,X=f[k]-f[W],Q=1/Math.hypot(B,nt,X);h[L*3]=B*Q,h[L*3+1]=nt*Q,h[L*3+2]=X*Q;let it=0,Et=0,Dt=0;for(let Tt=-1;Tt<=1;Tt++){let Nt=v+Tt;if(!(Nt<0||Nt>=r))for(let vt=-1;vt<=1;vt++){let Ut=C+vt;if(Ut<0||Ut>=r)continue;let be=p[Nt*r+Ut];be===zt.GRASS?it++:be===zt.DIRT?Et++:be===zt.GRAVEL?Dt++:be===zt.SAND?(Et+=.4,Dt+=.6):(Dt+=.55,Et+=.45)}}let Z=it+Et+Dt||1;u[L*4]=it/Z,u[L*4+1]=Et/Z;let mt=U-d[A];u[L*4+2]=mt>0?Math.min(1,mt):0,u[L*4+3]=mt<0?Math.min(1,-mt):0}}l.attributes.position.needsUpdate=!0,l.attributes.normal.needsUpdate=!0,l.attributes.splat.needsUpdate=!0;let M=x*a-this.half,_=m*a-this.half,b=gi*a;l.boundingBox||(l.boundingBox=new Ai),l.boundingBox.min.set(M,g-.1,_),l.boundingBox.max.set(M+b,y+.1,_+b),l.boundingSphere||(l.boundingSphere=new Gi),l.boundingBox.getBoundingSphere(l.boundingSphere)}updateLod(t,e=75){let i=e*e;for(let n of this.chunks){let r=n.geometry.boundingSphere;if(!r)continue;let o=r.center.x-t.x,a=r.center.z-t.z,c=Math.max(0,Math.hypot(o,a)-r.radius*.7)**2>i?this.indexHalf:this.indexFull;n.geometry.index!==c&&n.geometry.setIndex(c)}}markDirty(t,e,i,n){let r=Math.max(0,Math.floor((t-1)/gi)),o=Math.min(this.cps-1,Math.floor((i+1)/gi)),a=Math.max(0,Math.floor((e-1)/gi)),l=Math.min(this.cps-1,Math.floor((n+1)/gi));for(let c=a;c<=l;c++)for(let h=r;h<=o;h++)this.dirty.add(c*this.cps+h);this.version++}flush(t=8){if(!this.dirty.size)return;let e=0;for(let i of this.dirty)if(this._fillChunk(this.chunks[i],!1),this.dirty.delete(i),++e>=t)break}carveSpheres(t,e,i={},n=!1){let r=this.N,o=this.cell,a=this.h;i.removed=0,i.want=0,i.hardPen=0;let l=r,c=r,h=-1,u=-1,f=this._best||(this._best=new Map);f.clear();let d=0;for(let m of t){let g=m.r,y=this.gi(m.x),M=this.gi(m.z),_=g/o,b=Math.max(0,Math.floor(y-_)),S=Math.min(r-1,Math.ceil(y+_)),v=Math.max(0,Math.floor(M-_)),w=Math.min(r-1,Math.ceil(M+_));for(let C=v;C<=w;C++)for(let A=b;A<=S;A++){let L=this.wx(A)-m.x,U=this.wx(C)-m.z,z=L*L+U*U;if(z>g*g)continue;let I=m.y-Math.sqrt(g*g-z),k=C*r+A,W=this.floor[k];if(I<W&&(d+=Math.min(a[k],W)-I>0?Math.min(a[k],W)-I:0,I=W),a[k]>I+.002){let B=f.get(k);(B===void 0||I<B)&&f.set(k,I)}}}i.hardPen=d*this.cellArea;let p=0;for(let[m,g]of f)p+=(a[m]-g)*this.cellArea;if(i.want=p,n||p<=1e-6)return i;let x=e>=p?1:Math.max(0,e/p);if(x<=0)return i;for(let[m,g]of f){let y=(a[m]-g)*x;a[m]-=y,i.removed+=y*this.cellArea,this.mat[m]===zt.GRASS&&(this.mat[m]=zt.DIRT);let M=m%r,_=m/r|0;M<l&&(l=M),M>h&&(h=M),_<c&&(c=_),_>u&&(u=_)}return this.markDirty(l,c,h,u),this._relaxRect(l-2,c-2,h+2,u+2,2,.42),i}deposit(t,e,i,n=.7,r=zt.DIRT){let o=this.N,a=this.cell,l=this.h,c=this.gi(t),h=this.gi(e),u=n/a,f=Math.max(0,Math.floor(c-u)),d=Math.min(o-1,Math.ceil(c+u)),p=Math.max(0,Math.floor(h-u)),x=Math.min(o-1,Math.ceil(h+u)),m=0;for(let y=p;y<=x;y++)for(let M=f;M<=d;M++){let _=Math.hypot(this.wx(M)-t,this.wx(y)-e);_<n&&(m+=1-_/n)}if(m<=0){let y=J(Math.round(c),0,o-1),M=J(Math.round(h),0,o-1);l[M*o+y]+=i/this.cellArea,this.mat[M*o+y]=r,this.markDirty(y,M,y,M);return}let g=i/this.cellArea/m;for(let y=p;y<=x;y++)for(let M=f;M<=d;M++){let _=Math.hypot(this.wx(M)-t,this.wx(y)-e);if(_>=n)continue;let b=y*o+M;l[b]+=g*(1-_/n),this.mat[b]=r}this.markDirty(f,p,d,x),this._relaxRect(f-3,p-3,d+3,x+3,4,r===zt.GRAVEL?.36:.4)}_relaxRect(t,e,i,n,r,o){let a=this.N,l=this.h,c=this.floor,h=this.mat;t=Math.max(1,t),e=Math.max(1,e),i=Math.min(a-2,i),n=Math.min(a-2,n);let u=o*Math.SQRT2,f=[1,-1,a,-a,a+1,a-1,-a+1,-a-1],d=i,p=n,x=t,m=e,g=!1;for(let y=0;y<r;y++)for(let M=e;M<=n;M++)for(let _=t;_<=i;_++){let b=M*a+_;if(!(l[b]-c[b]<=.001))for(let v=0;v<8;v++){let w=b+f[v],C=l[b]-l[w],A=v<4?o:u;if(C>A){let L=Math.min((C-A)*(v<4?.2:.1),l[b]-c[b]);if(L<=0)break;l[b]-=L,l[w]+=L,(h[w]===zt.GRASS||L>.01)&&(h[w]=h[b]===zt.GRASS?zt.DIRT:h[b]),g=!0,_<d&&(d=_),_>x&&(x=_),M<p&&(p=M),M>m&&(m=M)}}}return g&&this.markDirty(d-1,p-1,x+1,m+1),g}relaxAround(t,e,i,n=3,r=.42){let o=this.gi(t),a=this.gi(e),l=i/this.cell;return this._relaxRect(Math.floor(o-l),Math.floor(a-l),Math.ceil(o+l),Math.ceil(a+l),n,r)}levelRect(t,e,i,n,r){let o=this.N,a=J(Math.floor(this.gi(t)),0,o-1),l=J(Math.ceil(this.gi(i)),0,o-1),c=J(Math.floor(this.gi(e)),0,o-1),h=J(Math.ceil(this.gi(n)),0,o-1);for(let u=c;u<=h;u++)for(let f=a;f<=l;f++){let d=u*o+f;r(d,this.wx(f),this.wx(u))}this.markDirty(a,c,l,h)}forRect(t,e,i,n,r){let o=this.N,a=J(Math.ceil(this.gi(t)),0,o-1),l=J(Math.floor(this.gi(i)),0,o-1),c=J(Math.ceil(this.gi(e)),0,o-1),h=J(Math.floor(this.gi(n)),0,o-1);for(let u=c;u<=h;u++)for(let f=a;f<=l;f++)r(u*o+f,this.wx(f),this.wx(u))}serialize(){let t=this.h.length,e=[],i=0;for(;i<t;){if(Math.abs(this.h[i]-this.h0[i])<.005&&this.mat[i]===this.mat0[i]){i++;continue}let l=i,c=[];for(;i<t&&(Math.abs(this.h[i]-this.h0[i])>=.005||this.mat[i]!==this.mat0[i])&&c.length<4e3;)c.push(Math.round((this.h[i]-this.h0[i])*100),this.mat[i]),i++;e.push(l,c.length/2,...c)}let n=new Int16Array(e.length*2),r=0;for(let l=0;l<e.length;){let c=e[l++],h=e[l++];n[r++]=c&65535,n[r++]=c>>>16&65535,n[r++]=h;for(let u=0;u<h;u++)n[r++]=e[l++],n[r++]=e[l++]}let o=new Uint8Array(n.buffer,0,r*2),a="";for(let l=0;l<o.length;l+=32768)a+=String.fromCharCode.apply(null,o.subarray(l,l+32768));return btoa(a)}deserialize(t){if(t)try{let e=atob(t),i=new Uint8Array(e.length);for(let o=0;o<e.length;o++)i[o]=e.charCodeAt(o);let n=new Int16Array(i.buffer,0,i.length>>1),r=0;for(;r<n.length;){let o=n[r++]&65535|(n[r++]&65535)<<16,a=n[r++];for(let l=0;l<a;l++){let c=o+l,h=n[r++],u=n[r++];c>=0&&c<this.h.length&&(this.h[c]=this.h0[c]+h/100,this.mat[c]=u)}}for(let o of this.chunks)this._fillChunk(o,!1)}catch(e){console.warn("terrain restore failed",e)}}};function yf(s){let t=new Qt({color:16777215,roughness:.96,metalness:0});return t.userData.uPit={value:new Re},t.userData.uPitY={value:0},t.userData.uPitOn={value:0},t.userData.uLot={value:new Re},t.userData.uLotOn={value:0},t.onBeforeCompile=e=>{e.uniforms.tGrass={value:s.grass},e.uniforms.tDirt={value:s.dirt},e.uniforms.tGravel={value:s.gravel},e.uniforms.tDetailN={value:s.detailN},e.uniforms.uPit=t.userData.uPit,e.uniforms.uPitY=t.userData.uPitY,e.uniforms.uPitOn=t.userData.uPitOn,e.uniforms.uLot=t.userData.uLot,e.uniforms.uLotOn=t.userData.uLotOn,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 splat;
varying vec4 vSplat;
varying vec3 vTPos;
varying vec3 vTNor;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSplat = splat;
vTPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
vTNor = normal;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tGrass; uniform sampler2D tDirt; uniform sampler2D tGravel; uniform sampler2D tDetailN;
uniform vec4 uPit; uniform float uPitY; uniform float uPitOn; uniform vec4 uLot; uniform float uLotOn;
varying vec4 vSplat; varying vec3 vTPos; varying vec3 vTNor;
float tSlope; vec3 tW;`).replace("#include <map_fragment>",`
vec2 tuv = vTPos.xz * 0.34;
vec2 tuv2 = vec2(vTPos.x * 0.061 - vTPos.z * 0.035, vTPos.z * 0.061 + vTPos.x * 0.035);
vec3 cg = mix(texture2D(tGrass, tuv).rgb, texture2D(tGrass, tuv2).rgb, 0.4);
vec3 cd = mix(texture2D(tDirt, tuv * 0.8).rgb, texture2D(tDirt, tuv2 * 1.3).rgb, 0.35);
vec3 cv = texture2D(tGravel, tuv * 1.3).rgb;
tSlope = 1.0 - normalize(vTNor).y;
tW = vec3(vSplat.r, vSplat.g, max(0.0, 1.0 - vSplat.r - vSplat.g));
float tMoved = clamp((vSplat.b + vSplat.a) * 1.6, 0.0, 0.75);
float steep = smoothstep(0.18, 0.42, tSlope);
tW.r *= 1.0 - steep;
tW.g += steep * 0.9 * (1.0 - tW.b);
// sharpen transitions using texture brightness as a height cue
vec3 hgt = vec3(dot(cg, vec3(0.33)), dot(cd, vec3(0.33)), dot(cv, vec3(0.33)));
tW = pow(max(tW, 0.0001) * (0.6 + hgt), vec3(3.0));
tW /= (tW.r + tW.g + tW.b);
vec3 groundCol = cg * tW.r + cd * tW.g + cv * tW.b;
groundCol *= 1.0 - tMoved * 0.42;
// job overlays: pit to dig (orange hatch above target, green when deep enough) and spoil to clear
if (uPitOn > 0.5 && vTPos.x > uPit.x && vTPos.x < uPit.z && vTPos.z > uPit.y && vTPos.z < uPit.w) {
  float hatch = step(0.5, fract((vTPos.x + vTPos.z) * 1.1));
  float edge = min(min(vTPos.x - uPit.x, uPit.z - vTPos.x), min(vTPos.z - uPit.y, uPit.w - vTPos.z));
  float above = vTPos.y - uPitY;
  vec3 tint = above > 0.06 ? mix(vec3(1.0, 0.55, 0.1), vec3(1.0, 0.75, 0.2), hatch) : vec3(0.45, 0.85, 0.35);
  float amt = above > 0.06 ? 0.16 + 0.14 * hatch * smoothstep(0.06, 0.4, above) : 0.12;
  groundCol = mix(groundCol, tint, amt);
  groundCol = mix(groundCol, vec3(0.97, 0.96, 0.9), (1.0 - smoothstep(0.08, 0.16, edge)) * 0.9);
}
if (uLotOn > 0.5 && vTPos.x > uLot.x && vTPos.x < uLot.z && vTPos.z > uLot.y && vTPos.z < uLot.w) {
  float raised = smoothstep(0.06, 0.25, vSplat.b);
  float hatch2 = step(0.5, fract((vTPos.x - vTPos.z) * 1.1));
  groundCol = mix(groundCol, mix(vec3(0.95, 0.2, 0.15), vec3(1.0, 0.45, 0.3), hatch2), raised * 0.3);
}
diffuseColor.rgb *= groundCol;
`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{
  vec3 dn = texture2D(tDetailN, tuv * 0.8).xyz * 2.0 - 1.0;
  float ds = 0.55 * (tW.g + tW.b) + 0.25 * tW.r;
  vec3 wn = normalize(normalize(vTNor) + vec3(dn.x, 0.0, -dn.y) * ds);
  normal = normalize((viewMatrix * vec4(wn, 0.0)).xyz);
}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(0.97, 0.84, tMoved * tW.g);`)},t}var as=[{id:"valley",x0:-112,z0:0,x1:112,z1:0,w:8,line:!0},{id:"birch",x0:-50,z0:3.5,x1:-50,z1:-86,w:6,line:!1}],Ys=[{id:"depot",x0:-58,z0:3.6,x1:-58,z1:29.5,w:6.5},{id:"plant",x0:58,z0:3.6,x1:58,z1:31.5,w:7},{id:"spoil",x0:66,z0:-3.6,x1:66,z1:-42.5,w:7},{id:"quarry",x0:-74,z0:-3.6,x1:-74,z1:-47.5,w:6.5}],Ie={depot:{x:-58,z:44,w:40,d:30,surface:"gravel",name:"Depot"},plant:{x:58,z:46,w:38,d:30,surface:"concrete",name:"Concrete Plant"},spoil:{x:66,z:-62,w:42,d:40,surface:"dirt",name:"Spoil Yard",pit:{depth:4.5,w:28,d:26}},quarry:{x:-74,z:-64,w:36,d:34,surface:"gravel",name:"Gravel Pit"}},Sn=[{id:"A",name:"Maple Bungalow",x:-32,z:-24,lotW:20,lotD:18,yaw:0,design:"bungalow",access:{x:-32,z:-4}},{id:"B",name:"Corner Garage",x:-4,z:-26,lotW:22,lotD:20,yaw:0,design:"garage",access:{x:-4,z:-4}},{id:"C",name:"Birch House",x:26,z:-26,lotW:22,lotD:20,yaw:0,design:"house2",access:{x:26,z:-4}},{id:"D",name:"Sunny Cottage",x:-12,z:28,lotW:20,lotD:18,yaw:Math.PI,design:"cottage",access:{x:-12,z:4}},{id:"E",name:"Valley Workshop",x:20,z:30,lotW:24,lotD:20,yaw:Math.PI,design:"workshop",access:{x:20,z:4}},{id:"F",name:"Hilltop Villa",x:-26,z:-62,lotW:24,lotD:22,yaw:-Math.PI/2,design:"villa",access:{x:-47,z:-62}}],_f={player:{x:-31,z:-9.5,yaw:Math.PI*.8},excavator:{x:-23.6,z:-22.5,yaw:-Math.PI/2},truck:{x:-22,z:-15.6,yaw:-Math.PI/2},mixer:{x:-48,z:38,yaw:Math.PI},crane:{x:-66,z:40,yaw:Math.PI},loader:{x:-72,z:52,yaw:Math.PI},flatbed:{x:-110,z:2,yaw:Math.PI/2}},zn={x:50,z:44,r:3.4};function Si(s,t,e,i,n=.5){let r=new Float32Array(s*s),o=Xe(i),a=1,l=0;for(let c=0;c<e;c++){let h=t<<c,u=new Float32Array(h*h);for(let d=0;d<u.length;d++)u[d]=o();let f=h/s;for(let d=0;d<s;d++){let p=d*f,x=Math.floor(p),m=p-x;m=m*m*(3-2*m);let g=x%h*h,y=(x+1)%h*h;for(let M=0;M<s;M++){let _=M*f,b=Math.floor(_),S=_-b;S=S*S*(3-2*S);let v=b%h,w=(b+1)%h,C=u[g+v],A=u[g+w],L=u[y+v],U=u[y+w];r[d*s+M]+=a*(C+(A-C)*S+(L-C)*m+(C-A-L+U)*S*m)}}l+=a,a*=n}for(let c=0;c<r.length;c++)r[c]/=l;return r}function wn(s){let t=document.createElement("canvas");return t.width=t.height=s,t}function wi(s,{srgb:t=!0,repeat:e=!0,aniso:i=8}={}){let n=new Ri(s);return t&&(n.colorSpace=De),e&&(n.wrapS=n.wrapT=Hi),n.anisotropy=i,n.generateMipmaps=!0,n.minFilter=Wi,n.needsUpdate=!0,n}function Rl(s,t,e){return[s[0]+(t[0]-s[0])*e,s[1]+(t[1]-s[1])*e,s[2]+(t[2]-s[2])*e]}function Bn(s,t,e){let i=s.createImageData(t,t),n=i.data;for(let r=0,o=0;r<t*t;r++,o+=4){let a=e(r%t,r/t|0,r);n[o]=a[0],n[o+1]=a[1],n[o+2]=a[2],n[o+3]=255}s.putImageData(i,0,0)}function Cl(s,t,e,i,n){for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++){let a=t+r*s,l=e+o*s;a+i<0||l+i<0||a-i>s||l-i>s||n(a,l)}}function vf(s=512){let t=wn(s),e=t.getContext("2d"),i=Si(s,4,4,11),n=Si(s,16,3,12),r=[54,82,30],o=[104,132,52],a=[138,132,70];Bn(e,s,(c,h,u)=>{let f=Rl(r,o,i[u]);f=Rl(f,a,Math.max(0,n[u]-.55)*1.6);let d=.85+n[u]*.3;return[f[0]*d,f[1]*d,f[2]*d]});let l=Xe(5);e.lineCap="round";for(let c=0;c<s*9;c++){let h=l()*s,u=l()*s,f=3+l()*7,d=-Math.PI/2+(l()-.5)*1.3,p=70+l()*90;e.strokeStyle=`rgba(${p*.55|0},${p|0},${p*.3|0},${.35+l()*.4})`,e.lineWidth=.8+l()*1.1;let x=Math.cos(d)*f,m=Math.sin(d)*f;Cl(s,h,u,f,(g,y)=>{e.beginPath(),e.moveTo(g,y),e.lineTo(g+x,y+m),e.stroke()})}for(let c=0;c<90;c++){let h=l()*s,u=l()*s;e.fillStyle=l()<.5?"rgba(240,236,210,0.9)":"rgba(236,206,70,0.9)",Cl(s,h,u,3,(f,d)=>{e.beginPath(),e.arc(f,d,1+l()*1.2,0,Math.PI*2),e.fill()})}return wi(t)}function Mf(s=512){let t=wn(s),e=t.getContext("2d"),i=Si(s,4,5,21),n=Si(s,32,2,22),r=[92,66,44],o=[140,104,70],a=[70,50,34];Bn(e,s,(h,u,f)=>{let d=Rl(r,o,i[f]);d=Rl(d,a,Math.max(0,.45-i[f])*1.2);let p=.85+n[f]*.3;return[d[0]*p,d[1]*p,d[2]*p]});let l=new Float32Array(s*s);for(let h=0;h<l.length;h++)l[h]=i[h]*.6+n[h]*.4;let c=Xe(9);for(let h=0;h<s*1.4;h++){let u=c()*s,f=c()*s,d=1.2+c()*c()*5,p=90+c()*80,x=c();e.fillStyle=`rgb(${p*(1.05+x*.15)|0},${p*.95|0},${p*(.8-x*.1)|0})`,Cl(s,u,f,d+2,(g,y)=>{e.beginPath(),e.ellipse(g,y,d,d*(.6+c()*.4),c()*3,0,Math.PI*2),e.fill()});let m=Math.ceil(d);for(let g=-m;g<=m;g++)for(let y=-m;y<=m;y++){let M=(y*y+g*g)/(d*d);if(M>1)continue;let _=((Math.round(u)+y)%s+s)%s,b=((Math.round(f)+g)%s+s)%s;l[b*s+_]+=Math.sqrt(1-M)*.6}}return{map:wi(t),height:l,size:s}}function bf(s=256){let t=wn(s),e=t.getContext("2d"),i=Si(s,8,3,31);Bn(e,s,(r,o,a)=>{let l=78+i[a]*34;return[l*1.03,l,l*.94]});let n=Xe(33);for(let r=0;r<s*7;r++){let o=n()*s,a=n()*s,l=1+n()*2.6,c=92+n()*62,h=n()*22;e.fillStyle=`rgb(${c+h|0},${c+h*.6|0},${c|0})`,Cl(s,o,a,l+1,(u,f)=>{e.beginPath(),e.ellipse(u,f,l,l*(.55+n()*.45),n()*3,0,Math.PI*2),e.fill()})}return wi(t)}function Sf(s=256){let t=wn(s),e=t.getContext("2d"),i=Si(s,8,4,41),n=Si(s,2,2,42),r=Xe(43);return Bn(e,s,(o,a,l)=>{let c=52+i[l]*22+n[l]*14;return r()<.08&&(c+=30*r()),[c,c,c*1.03]}),wi(t)}function Xh(s=256,t=168){let e=wn(s),i=e.getContext("2d"),n=Si(s,4,5,51),r=Si(s,16,2,52),o=Xe(53);return Bn(i,s,(a,l,c)=>{let h=t-18+n[c]*30+r[c]*10;return o()<.015&&(h-=40),[h,h*.99,h*.96]}),wi(e)}function wf(s,t,e=2.5){let i=wn(t),n=i.getContext("2d"),r=n.createImageData(t,t),o=r.data;for(let a=0;a<t;a++)for(let l=0;l<t;l++){let c=s[a*t+(l-1+t)%t],h=s[a*t+(l+1)%t],u=s[(a-1+t)%t*t+l],f=s[(a+1)%t*t+l],d=(c-h)*e,p=(u-f)*e,x=1,m=Math.hypot(d,p,x);d/=m,p/=m,x/=m;let g=(a*t+l)*4;o[g]=(d*.5+.5)*255,o[g+1]=(p*.5+.5)*255,o[g+2]=(x*.5+.5)*255,o[g+3]=255}return n.putImageData(r,0,0),wi(i,{srgb:!1})}function Ef(){let e=document.createElement("canvas");e.width=64,e.height=256;let i=e.getContext("2d");i.fillStyle="#1c1c1c",i.fillRect(0,0,64,256),i.fillStyle="#0c0c0c";for(let r=0;r<16;r++){let o=r/16*256;i.beginPath(),i.moveTo(0,o),i.lineTo(64*.45,o+6),i.lineTo(64*.45,o+11),i.lineTo(0,o+5),i.fill(),i.beginPath(),i.moveTo(64,o+8),i.lineTo(64*.55,o+14),i.lineTo(64*.55,o+19),i.lineTo(64,o+13),i.fill()}return wi(e)}function Tf(){let s=document.createElement("canvas");s.width=128,s.height=32;let t=s.getContext("2d");t.fillStyle="#f2b705",t.fillRect(0,0,128,32),t.fillStyle="#1a1a1a";for(let e=-32;e<160;e+=32)t.beginPath(),t.moveTo(e,32),t.lineTo(e+16,32),t.lineTo(e+32,0),t.lineTo(e+16,0),t.fill();return wi(s)}function Zs(s,{w:t=512,h:e=128,color:i="#1b1b1b",font:n="900 86px Arial Black, Arial, sans-serif",stroke:r=null,sub:o=null}={}){let a=document.createElement("canvas");a.width=t,a.height=e;let l=a.getContext("2d");return l.textAlign="center",l.textBaseline="middle",l.font=n,r&&(l.lineWidth=8,l.strokeStyle=r,l.strokeText(s,t/2,o?e*.42:e/2)),l.fillStyle=i,l.fillText(s,t/2,o?e*.42:e/2),o&&(l.font="700 "+Math.round(e*.2)+"px Arial, sans-serif",l.fillText(o,t/2,e*.82)),wi(a,{repeat:!1})}function Pl(s=256,t=[232,224,208]){let e=wn(s),i=e.getContext("2d"),n=Si(s,8,4,71),r=Si(s,32,2,72);return Bn(i,s,(o,a,l)=>{let c=.9+n[l]*.12+r[l]*.05;return[t[0]*c,t[1]*c,t[2]*c]}),wi(e)}function qh(s=256,t=[150,62,42]){let e=wn(s),i=e.getContext("2d"),n=Si(s,8,3,81);return Bn(i,s,(r,o,a)=>{let l=Math.floor(o/(s/8)),c=o%(s/8)/(s/8),h=l%2?s/16:0,u=(r+h)%(s/8)/(s/8),f=.75+c*.3+n[a]*.15;return(u<.04||u>.96)&&(f*=.7),c>.93&&(f*=.55),[t[0]*f,t[1]*f,t[2]*f]}),wi(e)}function Af(s=256){let t=wn(s),e=t.getContext("2d"),i=Si(s,2,4,91);return Bn(e,s,(n,r,o)=>{let l=.8+(Math.sin(r/s*Math.PI*2*18+i[o]*9)*.5+.5)*.2;return[196*l,156*l,104*l]}),wi(t)}function Rf(){let s=document.createElement("canvas");s.width=s.height=64;let t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64);let i=new Ri(s);return i.colorSpace=De,i}function Cf(){let s=document.createElement("canvas");s.width=s.height=128;let t=s.getContext("2d"),e=t.createLinearGradient(0,0,128,128);return e.addColorStop(0,"#9fc4dc"),e.addColorStop(.5,"#4d6d86"),e.addColorStop(1,"#2a3f52"),t.fillStyle=e,t.fillRect(0,0,128,128),t.fillStyle="rgba(255,255,255,0.18)",t.beginPath(),t.moveTo(10,0),t.lineTo(50,0),t.lineTo(0,60),t.lineTo(0,20),t.fill(),wi(s,{repeat:!1})}var $s=null;function Yh(){if($s)return $s;let s=i=>new Qt(i),t=Ef(),e=Tf();return $s={paintYellow:s({color:15774234,roughness:.42,metalness:.15}),paintOrange:s({color:15234588,roughness:.45,metalness:.15}),paintWhite:s({color:15659248,roughness:.4,metalness:.12}),paintRed:s({color:13053994,roughness:.42,metalness:.15}),paintBlue:s({color:3104680,roughness:.42,metalness:.15}),paintGrey:s({color:7172984,roughness:.5,metalness:.25}),paintGreen:s({color:4028995,roughness:.45,metalness:.12}),steelDark:s({color:2829616,roughness:.62,metalness:.55}),steel:s({color:9080982,roughness:.45,metalness:.7}),steelWorn:s({color:6051406,roughness:.75,metalness:.5}),chrome:s({color:14672870,roughness:.15,metalness:1}),rubber:s({color:1776411,roughness:.92,metalness:0}),tire:s({color:2302755,roughness:.9,metalness:0,map:t}),rim:s({color:12106943,roughness:.35,metalness:.85}),rimYellow:s({color:14853402,roughness:.4,metalness:.4}),glass:s({color:1911606,roughness:.05,metalness:.2,transparent:!0,opacity:.5,envMapIntensity:1.6}),glassDark:s({color:988700,roughness:.08,metalness:.4,envMapIntensity:1.4}),seat:s({color:2368548,roughness:.8}),black:s({color:1118481,roughness:.7}),lightLens:s({color:16774877,emissive:16773836,emissiveIntensity:.6,roughness:.2}),tailLens:s({color:11145232,emissive:6684672,emissiveIntensity:.6,roughness:.25}),beacon:s({color:16751104,emissive:16742144,emissiveIntensity:.4,roughness:.3,transparent:!0,opacity:.9}),hazard:s({map:e,roughness:.5,metalness:.1}),dirt:s({color:7031343,roughness:1}),dirtLight:s({color:9069892,roughness:1}),gravel:s({color:9210500,roughness:1}),sand:s({color:13216886,roughness:1}),concreteWet:s({color:9342860,roughness:.35,metalness:0}),concrete:s({color:12170926,roughness:.88,map:Xh(256,176)}),concreteDark:s({color:10131343,roughness:.9,map:Xh(256,150)}),asphalt:s({color:16777215,roughness:.93,map:Sf(256)}),wood:s({color:16777215,roughness:.85,map:Af(256)}),woodDark:s({color:9399109,roughness:.9}),plywood:s({color:13810058,roughness:.85}),plaster:s({color:16777215,roughness:.92,map:Pl(256,[236,228,212])}),plasterWarm:s({color:16777215,roughness:.92,map:Pl(256,[228,196,160])}),plasterGrey:s({color:16777215,roughness:.92,map:Pl(256,[196,200,204])}),roofRed:s({color:16777215,roughness:.8,map:qh(256,[156,64,44])}),roofGrey:s({color:16777215,roughness:.75,map:qh(256,[84,88,96])}),roofFlat:s({color:5987939,roughness:.9}),windowGlass:s({color:16777215,roughness:.08,metalness:.3,map:Cf(),envMapIntensity:1.5}),frameWhite:s({color:16053490,roughness:.5}),frameDark:s({color:3093046,roughness:.55,metalness:.3}),door:s({color:7028514,roughness:.6}),leaf:s({color:4156204,roughness:.9}),leafLight:s({color:6130229,roughness:.9}),leafDark:s({color:2903332,roughness:.9}),bark:s({color:5915440,roughness:.95}),fence:s({color:10923443,roughness:.5,metalness:.7,transparent:!0,opacity:.75}),fenceFoot:s({color:4869456,roughness:.8}),cone:s({color:15751700,roughness:.5}),white:s({color:15921906,roughness:.6}),rebar:s({color:6965813,roughness:.7,metalness:.5}),hivis:s({color:16742936,roughness:.65}),hivisYellow:s({color:14217256,roughness:.6}),reflect:s({color:14342874,roughness:.3,metalness:.6}),jeans:s({color:2899804,roughness:.85}),skin:s({color:13146232,roughness:.7}),boot:s({color:3811868,roughness:.8}),helmet:s({color:16171548,roughness:.35,metalness:.05}),ghost:new ti({color:4244735,transparent:!0,opacity:.28,depthWrite:!1}),ghostOk:new ti({color:4259706,transparent:!0,opacity:.38,depthWrite:!1}),marker:new ti({color:16761856,transparent:!0,opacity:.85,depthWrite:!1}),lime:new ti({color:16052710,transparent:!0,opacity:.92,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})},$s.textures={tread:t,hazard:e},$s}function Ot(){return $s||Yh()}function Lf(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new ve;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=If(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let p=If(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function If(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new me(o,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let x=h.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(h.array,l);l+=h.count*e}return n!==void 0&&(a.gpuType=n),a}var no=new R;function Pi(s,t,e,i,n,r){let o=2*Math.PI*n/4,a=Math.max(r-2*n,0),l=Math.PI/4;no.copy(t),no[i]=0,no.normalize();let c=.5*o/(o+a),h=1-no.angleTo(s)/l;return Math.sign(no[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Il=class s extends We{constructor(t=1,e=1,i=1,n=2,r=.1){let o=n*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:n,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new R,c=new R,h=new R(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,x=new R,m=.5/o;for(let g=0,y=0;g<u.length;g+=3,y+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),d[y+0]=Pi(x,c,"z","y",r,i),d[y+1]=1-Pi(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[y+0]=1-Pi(x,c,"z","y",r,i),d[y+1]=1-Pi(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[y+0]=1-Pi(x,c,"x","z",r,t),d[y+1]=Pi(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),d[y+0]=1-Pi(x,c,"x","z",r,t),d[y+1]=1-Pi(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),d[y+0]=1-Pi(x,c,"x","y",r,t),d[y+1]=1-Pi(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[y+0]=Pi(x,c,"x","y",r,t),d[y+1]=1-Pi(x,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};function Vt(s,t,e,i=0,n=0,r=0,o=!0){let a=new $t(s,t);return a.position.set(i,n,r),a.castShadow=o,a.receiveShadow=!0,e&&e.add(a),a}function O(s,t,e,i,n,r=0,o=0,a=0){return Vt(new We(s,t,e),i,n,r,o,a)}function Le(s,t,e,i,n,r,o=0,a=0,l=0,c=2){return Vt(new Il(s,t,e,c,Math.min(i,s/2-.001,t/2-.001,e/2-.001)),n,r,o,a,l)}function fe(s,t,e,i,n,r,o=0,a=0,l=0){return Vt(new Be(s,t,e,i),n,r,o,a,l)}function Ze(s,t,e,i,n,r=0,o=0,a=0){let l=new Be(s,s,t,e);return l.rotateZ(Math.PI/2),Vt(l,i,n,r,o,a)}function rn(s,t,e,i,n,r=0,o=0,a=0,l=s){let c=new Be(l,s,t,e);return c.rotateX(Math.PI/2),Vt(c,i,n,r,o,a)}function Ll(s,t,e,i,n=0,r=0,o=0,a=0){let l=new ji;l.moveTo(s[0][0],s[0][1]);for(let h=1;h<s.length;h++)l.lineTo(s[h][0],s[h][1]);l.closePath();let c=new yn(l,{depth:t-a*2,bevelEnabled:a>0,bevelThickness:a,bevelSize:a,bevelSegments:1});return c.translate(0,0,-(t-a*2)/2),c.rotateY(-Math.PI/2),Vt(c,e,i,n,r,o)}var Ii=class s{constructor(t,e,i=.09,n=.05,r=null){this.group=new lt,this.group.userData.keep=!0,t.add(this.group);let o=new Be(i,i,1,12);o.translate(0,.5,0),o.rotateX(Math.PI/2),this.barrel=Vt(o,r||e.paintYellow,this.group);let a=new Be(n,n,1,10);a.translate(0,-.5,0),a.rotateX(Math.PI/2),this.rod=Vt(a,e.chrome,this.group);let l=new ei(i*1.15,10,8);this.capA=Vt(l,e.steelDark,this.group),this.capB=Vt(l,e.steelDark,this.group),this._a=new R,this._b=new R,this.minBarrel=.4}set(t,e,i=null){let n=this.group;n.position.copy(t);let r=t.distanceTo(e);this._b.copy(e).sub(t).multiplyScalar(1/Math.max(1e-6,r)),n.quaternion.setFromUnitVectors(s.Z,this._b);let o=i||Math.max(this.minBarrel,r*.58);this.barrel.scale.set(1,1,Math.min(o,r)),this.rod.position.set(0,0,r),this.rod.scale.set(1,1,Math.max(.05,r-o*.85)),this.capA.position.set(0,0,0),this.capB.position.set(0,0,r)}};Ii.Z=new R(0,0,1);function ne(s){s.updateMatrixWorld(!0);let t=new de().copy(s.matrixWorld).invert(),e=new Map,i=[];s.traverse(n=>{if(!n.isMesh||n===s||n.userData.keep||n.isInstancedMesh||Array.isArray(n.material)||n.isSkinnedMesh)return;let r=n.parent,o=!1;for(;r&&r!==s;){if(r.userData.keep){o=!0;break}r=r.parent}if(o)return;let a=n.geometry.clone(),l=new de().multiplyMatrices(t,n.matrixWorld);a.applyMatrix4(l);let c=n.material;e.has(c)||e.set(c,{geos:[],shadow:!1});let h=e.get(c);for(let u of Object.keys(a.attributes))u!=="position"&&u!=="normal"&&u!=="uv"&&a.deleteAttribute(u);a.attributes.uv||a.setAttribute("uv",new me(new Float32Array(a.attributes.position.count*2),2)),h.geos.push(a.index?a.toNonIndexed():a),h.shadow=h.shadow||n.castShadow,i.push(n)});for(let n of i)n.parent.remove(n);for(let[n,r]of e){let o=Lf(r.geos,!1);if(!o)continue;let a=new $t(o,n);a.castShadow=r.shadow,a.receiveShadow=!0,s.add(a);for(let l of r.geos)l.dispose()}return s}function on(s){return s.userData.keep=!0,s}function Dl(s,t,e,i={}){let n=new lt,r=new Be(t,t,e,28,1,!1);r.rotateZ(Math.PI/2);let o=Vt(r,s.tire,n),a=new jn(t*.86,t*.14,8,28);a.rotateY(Math.PI/2),Vt(a,s.tire,n,e*.5-t*.06,0,0),Vt(a.clone(),s.tire,n,-e*.5+t*.06,0,0);let l=new Be(t*.6,t*.6,e*.92,18);l.rotateZ(Math.PI/2),Vt(l,i.rimMat||s.rim,n);let c=new Be(t*.2,t*.26,e*1.02,10);c.rotateZ(Math.PI/2),Vt(c,i.rimMat||s.rim,n);let h=new Be(t*.035,t*.035,e*1.06,6);h.rotateZ(Math.PI/2);for(let u=0;u<8;u++){let f=u/8*Math.PI*2;Vt(h,i.rimMat||s.rim,n,0,Math.cos(f)*t*.36,Math.sin(f)*t*.36,!1)}return o.userData.tire=!0,ne(n),n}function Df(s,{w:t=512,h:e=256,bg:i="#f2b705",fg:n="#1a1a1a",border:r="#1a1a1a"}={}){let o=document.createElement("canvas");o.width=t,o.height=e;let a=o.getContext("2d");a.fillStyle=i,a.fillRect(0,0,t,e),a.strokeStyle=r,a.lineWidth=12,a.strokeRect(10,10,t-20,e-20),a.fillStyle=n,a.textAlign="center",a.textBaseline="middle";let l=s.length;s.forEach((h,u)=>{let f=u===0;a.font=(f?"900 "+Math.round(e*.26):"700 "+Math.round(e*.14))+"px Arial, Helvetica, sans-serif";let d=l===1?e/2:f?e*.36:e*(.36+u*.5/Math.max(1,l-1))-e*.04;a.fillText(h,t/2,d,t-50)});let c=new Ri(o);return c.colorSpace=De,c.anisotropy=8,c}function Ks(s,t={}){let e=Ot(),i=new lt,n=t.width||3,r=t.height||1.5,o=t.post||1.4,a=Df(s,t),l=new Qt({map:a,roughness:.6}),c=O(n,r,.08,[e.steelDark,e.steelDark,e.steelDark,e.steelDark,l,e.steelDark],i,0,o+r/2,0);c.castShadow=!0;for(let h of[-n/2+.15,n/2-.15])O(.1,o+r*.9,.1,e.steelDark,i,h,(o+r*.9)/2,-.08);return i}function g_(){let s=[],t=(e,i,n)=>{let r=new Ns(e,i,9,1);return r.translate(0,n+i/2,0),r};return s.push(t(1.9,3.2,1.6),t(1.5,2.8,3.2),t(1.05,2.4,4.7),t(.6,1.8,6.1)),s}var Nl=class{constructor(t){let e=Ot();this.parent=t,this.items=[];let i=new Be(.16,.26,2.4,7);i.translate(0,1.2,0);let n=x_(g_()),r=new Vi(2.2,1);{let a=r.attributes.position,l=Xe(77),c=new R;for(let h=0;h<a.count;h++)c.fromBufferAttribute(a,h),c.multiplyScalar(.85+l()*.3),c.y*=.85,a.setXYZ(h,c.x,c.y,c.z);r.computeVertexNormals(),r.translate(0,3.6,0)}let o=new Vi(.9,1);o.scale(1.2,.75,1.2),o.translate(0,.5,0),this.geo={trunk:i,conif:n,blob:r,bush:o},this.mats={trunk:e.bark,conif:e.leafDark,blob:e.leaf,blob2:e.leafLight,bush:e.leaf}}add(t,e,i,n,r=1,o=0){this.items.push({x:t,y:e,z:i,kind:n,scale:r,rot:o})}build(){let t={conif:[],blob:[],blob2:[],bush:[]};for(let r of this.items)t[r.kind].push(r);let e=new we,i=(r,o,a,l=!0)=>{if(!a.length)return;let c=new gn(r,o,a.length);a.forEach((h,u)=>{e.position.set(h.x,h.y,h.z),e.rotation.set(0,h.rot,0),e.scale.setScalar(h.scale),e.updateMatrix(),c.setMatrixAt(u,e.matrix)}),c.castShadow=l,c.receiveShadow=!0,c.computeBoundingSphere(),this.parent.add(c)},n=[...t.conif,...t.blob,...t.blob2];i(this.geo.trunk,this.mats.trunk,n),i(this.geo.conif,this.mats.conif,t.conif),i(this.geo.blob,this.mats.blob,t.blob),i(this.geo.blob,this.mats.blob2,t.blob2),i(this.geo.bush,this.mats.bush,t.bush)}};function x_(s){let t=s.map(a=>a.index?a.toNonIndexed():a),e=0;for(let a of t)e+=a.attributes.position.count;let i=new Float32Array(e*3),n=new Float32Array(e*3),r=0;for(let a of t)i.set(a.attributes.position.array,r*3),n.set(a.attributes.normal.array,r*3),r+=a.attributes.position.count;let o=new ve;return o.setAttribute("position",new me(i,3)),o.setAttribute("normal",new me(n,3)),o}function so(s,t=!0,e=null){let i=Ot(),n=new lt,r=6.06,o=2.44,a=2.6;Le(o,a,r,.04,s,n,0,a/2+.12,0);for(let l=-2.7;l<=2.7;l+=.3)O(o+.03,a-.25,.06,s,n,0,a/2+.12,l);for(let l of[-1,1])for(let c of[-1,1])for(let h of[0,1])O(.18,.18,.18,i.steelDark,n,l*(o/2-.05),.2+h*(a-.12),c*(r/2-.05));for(let l of[-1.6,1.4])O(.06,.95,1.3,i.frameWhite,n,o/2+.03,1.7,l),O(.08,.82,1.17,i.windowGlass,n,o/2+.04,1.7,l);O(.06,2,.95,i.frameWhite,n,o/2+.03,1.15,0),O(.08,1.9,.85,i.door,n,o/2+.04,1.12,0);for(let l of[-.9,.9])O(.18,.14,r,i.steelDark,n,l,.07,0);if(e){let l=Df([e],{w:512,h:96,bg:"#ffffff",fg:"#1a1a1a",border:"#f2b705"}),c=new Qt({map:l,roughness:.6}),h=Vt(new Oe(4,.75),c,n,o/2+.07,2.42,0);h.rotation.y=Math.PI/2}if(t)for(let l=0;l<3;l++)O(.9,.08,.3,i.steelWorn,n,o/2+.6+l*.3,.25+l*.22,0);return n}function Nf(){let s=Ot(),t=new lt,e=new Qt({color:2977717,roughness:.55});return Le(1.15,2.2,1.15,.08,e,t,0,1.1,0),Le(1.25,.12,1.25,.05,s.white,t,0,2.26,0),O(.9,1.9,.04,s.white,t,0,1.05,.59),t}function Uf(){let s=Ot(),t=new lt,e=s.paintGreen;rn(.9,3.6,20,e,t,0,1.6,0);for(let i of[-1.8,1.8]){let n=new ei(.9,18,10,0,Math.PI*2,0,Math.PI/2);n.rotateX(i>0?Math.PI/2:-Math.PI/2),Vt(n,e,t,0,1.6,i)}for(let i of[-1.1,1.1])O(1.5,.7,.2,s.steelDark,t,0,.35,i);return O(.5,.6,.4,s.steelDark,t,.95,1.2,0),t}function Ff(){let s=Ot(),t=new lt;Le(1.4,1.2,2.4,.08,s.paintYellow,t,0,.9,0),Ze(.3,.2,12,s.tire,t,.75,.32,0),Ze(.3,.2,12,s.tire,t,-.75,.32,0),fe(.07,.1,7,8,s.steel,t,0,4.9,-.6);let e=O(2,.12,.12,s.steelDark,t,0,8.4,-.6);e.castShadow=!1;for(let i of[-.8,-.27,.27,.8])O(.42,.42,.18,s.steelDark,t,i,8.25,-.5),O(.36,.36,.05,s.lightLens,t,i,8.25,-.4);return t}function Of(){let s=Ot(),t=new lt;fe(.07,.11,6.5,8,s.paintGrey,t,0,3.25,0);let e=O(.08,.08,1.6,s.paintGrey,t,0,6.45,.75);return e.castShadow=!1,O(.32,.12,.6,s.paintGrey,t,0,6.38,1.5),O(.26,.04,.5,s.lightLens,t,0,6.31,1.5),t}function kf(s,t,e,i){let n=Ot(),r=new lt;return fe(.02,.17,.7,12,n.cone,r,0,.38,0),fe(.12,.135,.12,12,n.white,r,0,.42,0).castShadow=!1,O(.42,.04,.42,n.cone,r,0,.02,0),r.position.set(t,e,i),s.add(r),r}function zf(s){let t=Ot(),e=new lt;fe(.29,.29,.88,14,s,e,0,.44,0);for(let i of[.25,.62])fe(.3,.3,.03,14,t.steelDark,e,0,i,0).castShadow=!1;return e}function Bf(s=null){let t=Ot(),e=new lt;for(let i of[-.45,0,.45])O(1.2,.1,.1,t.wood,e,0,.05,i);for(let i of[-.5,-.25,0,.25,.5])O(.12,.03,1,t.wood,e,i,.115,0);if(s==="bricks"){let i=new Qt({color:10768431,roughness:.85});O(1.1,.75,.95,i,e,0,.51,0);for(let n=.2;n<.9;n+=.15)O(1.12,.012,.97,t.concrete,e,0,n,0).castShadow=!1}else if(s==="bags"){let i=new Qt({color:14209208,roughness:.9});for(let n=0;n<4;n++)for(let r of[-.27,.27])Le(.5,.14,.9,.05,i,e,r,.2+n*.14,0)}else if(s==="blocks")for(let i=0;i<3;i++)for(let n of[-.3,.3])for(let r of[-.25,.25])O(.56,.24,.46,t.concreteDark,e,n,.25+i*.245,r);return e}function Hf(){let s=Ot(),t=new lt,e=new Qt({color:13133354,roughness:.6});[4,3,2].forEach((n,r)=>{for(let o=0;o<n;o++)rn(.22,5,14,e,t,(o-(n-1)/2)*.46,.33+r*.4,0)});for(let n of[-1.8,1.8])O(2.2,.1,.12,s.wood,t,0,.05,n);return t}function Gf(s=16727423){let t=Ot(),e=new lt;O(.06,1,.06,t.wood,e,0,.5,0);let i=new Qt({color:s,roughness:.6});return O(.07,.12,.07,i,e,0,.92,0).castShadow=!1,e}function Vf(){let s=Ot(),t=new lt;return O(.08,1,.08,s.wood,t,-.6,.5,0),O(.08,1,.08,s.wood,t,.6,.5,0),O(1.4,.15,.04,s.wood,t,0,.85,.05),t}function Wf(s,t=1){let e=new Vi(t,1),i=e.attributes.position,n=new R;for(let r=0;r<i.count;r++)n.fromBufferAttribute(i,r),n.multiplyScalar(.75+s()*.45),n.y*=.7,i.setXYZ(r,n.x,n.y,n.z);return e.computeVertexNormals(),e}function Xf(){let s=Ot(),t=new lt,e=s.paintWhite,i=s.paintGrey,n=s.paintYellow,r=[];for(let u=0;u<3;u++){let f=6+u*4,d=-6;fe(1.6,1.6,9,20,e,t,f,9.5,d),fe(.25,1.6,2.6,20,e,t,f,3.7,d);let p=new ei(1.6,20,8,0,Math.PI*2,0,Math.PI/2);p.scale(1,.25,1),Vt(p,e,t,f,14,d);for(let[m,g]of[[-1.1,-1.1],[1.1,-1.1],[-1.1,1.1],[1.1,1.1]])O(.18,5,.18,i,t,f+m,2.5,d+g);fe(1.62,1.62,.5,20,n,t,f,12.4,d).castShadow=!1,r.push({x:f,z:d,r:1.9});let x=Ze(.18,6,8,i,t,f-3,4.5,d+2.5);x.rotation.z=.25}for(let[u,f]of[[-3.3,-3],[3.3,-3],[-3.3,3],[3.3,3]])O(.34,6.4,.34,i,t,u,3.2,f);O(7,3.2,6.4,i,t,0,8,0),O(7.2,.25,6.6,n,t,0,6.35,0),O(6.2,2.2,.08,s.windowGlass,t,0,8.4,3.22),O(.25,.02,6,s.hazard,t,-2,.02,0).castShadow=!1,O(.25,.02,6,s.hazard,t,2,.02,0).castShadow=!1;let o=fe(.55,.25,1.6,12,s.steelDark,t,0,5.4,0);o.userData.chute=!0;let a=s.concreteDark;for(let u=0;u<3;u++){let d=-6+u*4.6;O(4.2,2.2,.3,a,t,-10,1.1,d-2.15),O(.3,2.2,4.4,a,t,-10-2.1,1.1,d);let p=new Ns(2.1,1.8,12);Vt(p,u===1?new Qt({color:13611130,roughness:1}):s.gravel,t,-10-.2,.9,d)}O(.3,2.2,4.4,a,t,-7.9,1.1,-1.4);let l=O(14,.35,1,i,t,-5.5,6,.5);l.rotation.z=.43;let c=so(s.paintWhite,!0,"PLANT CONTROL");c.position.set(10,0,7),c.rotation.y=Math.PI,t.add(c),fe(1.4,1.4,3,16,s.paintBlue,t,-12,1.5,9);let h=[...r.map(u=>({x:u.x,z:u.z,r:u.r})),{x:-3.3,z:-3,r:.4},{x:3.3,z:-3,r:.4},{x:-3.3,z:3,r:.4},{x:3.3,z:3,r:.4},{box:!0,x:-10,z:.3,hx:2.3,hz:7.2},{box:!0,x:10,z:7,hx:1.3,hz:3.1},{x:-12,z:9,r:1.5}];return{group:t,colliders:h}}function qf(s,t=0){let e=Ot(),i=new lt,n=8+s()*3,r=7+s()*2,o=2.8+(t===1?2.8:0),a=[e.plaster,e.plasterWarm,e.plasterGrey][Math.floor(s()*3)];O(n+.4,.35,r+.4,e.concrete,i,0,.17,0),O(n,o,r,a,i,0,.35+o/2,0);let l=2.4,c=.45,h=s()<.5?e.roofRed:e.roofGrey,u=Math.hypot(n/2+c,l);for(let x of[-1,1]){let m=O(u,.18,r+c*2,h,i,x*(n/2+c)/2,.35+o+l/2,0);m.rotation.z=-x*Math.atan2(l,n/2+c)}let f=new ji;f.moveTo(-n/2,0),f.lineTo(n/2,0),f.lineTo(0,l),f.closePath();let d=new yn(f,{depth:r-.02,bevelEnabled:!1});d.translate(0,0,-(r-.02)/2),Vt(d,a,i,0,.35+o,0);let p=Math.floor(n/2.6);for(let x=0;x<(t===1?2:1);x++)for(let m=0;m<p;m++){let g=-n/2+(m+.5)*(n/p);if(x===0&&m===Math.floor(p/2)){O(1,2.1,.08,e.door,i,g,.35+1.05,r/2+.03);continue}O(1.3,1.25,.06,e.frameWhite,i,g,.35+1.55+x*2.8,r/2+.02),O(1.15,1.1,.08,e.windowGlass,i,g,.35+1.55+x*2.8,r/2+.03)}for(let x=0;x<2;x++){let m=-r/4+x*(r/2);for(let g of[-1,1])O(.06,1.25,1.3,e.frameWhite,i,g*(n/2+.02),.35+1.55,m),O(.08,1.1,1.15,e.windowGlass,i,g*(n/2+.03),.35+1.55,m)}return O(.6,1.6,.6,e.concreteDark,i,n*.22,.35+o+1.6,-r*.2),ne(i),{group:i,w:n,d:r}}function ls(s,t,e,i,n,r){let o=Math.max(Math.abs(s-e)-n/2,0),a=Math.max(Math.abs(t-i)-r/2,0);return Math.hypot(o,a)}function ro(s,t,e){let i=e.x1-e.x0,n=e.z1-e.z0,r=i*i+n*n,o=((s-e.x0)*i+(t-e.z0)*n)/r;return o=J(o,0,1),{d:Math.hypot(s-(e.x0+i*o),t-(e.z0+n*o)),t:o}}var Ul=class{constructor(t){this.scene=t,this.group=new lt,this.group.name="world",t.add(this.group),this.props=new lt,this.group.add(this.props),this.colliders=[],this.noise=new bl(2024),this.signs={}}lowFreq(t,e){return 1.5*this.noise.fbm(t*.0085+3.1,e*.0085-1.7,3)}hillHeight(t,e){let i=Math.max(Math.abs(t),Math.abs(e));return os(95,170,i)*(8+this.noise.fbm(t*.006+20,e*.006-8,4)*16+Math.max(0,i-150)*.08)}plotDrive(t){let e=t.access.x-t.x,i=t.access.z-t.z,n=t.x,r=t.z;return Math.abs(e)>Math.abs(i)?n=t.x+Math.sign(e)*cs(t).hx:r=t.z+Math.sign(i)*cs(t).hz,{x0:t.access.x,z0:t.access.z,x1:Math.abs(e)>Math.abs(i)?n:t.access.x,z1:Math.abs(e)>Math.abs(i)?t.access.z:r,w:5}}groundAt(t,e,i){let r=this.lowFreq(t,e)+this.noise.fbm(t*.045+7,e*.045-3,3)*.32+this.hillHeight(t,e);i.mat=zt.GRASS,this.noise.fbm(t*.07+40,e*.07,2)>.5&&(i.mat=zt.DIRT);for(let l in Ie){let c=Ie[l],h=ls(t,e,c.x,c.z,c.w,c.d);if(h>9)continue;let u=this.lowFreq(c.x,c.z);if(r=rs(r,u,1-os(0,9,h)),h<=0&&(c.surface==="gravel"?(i.mat=zt.GRAVEL,i.hard=1):c.surface==="concrete"?(i.mat=zt.BASE,i.hard=1):i.mat=zt.DIRT,c.pit)){let f=ls(t,e,c.x,c.z,c.pit.w,c.pit.d),d=Math.min(c.pit.w/2-Math.abs(t-c.x),c.pit.d/2-Math.abs(e-c.z));f<=0&&(r-=Math.min(c.pit.depth,d*.75))}}for(let l of Sn){let c=cs(l),h=ls(t,e,l.x,l.z,c.hx*2+4,c.hz*2+4);if(h>8)continue;let u=this.lowFreq(l.x,l.z);r=rs(r,u,1-os(0,8,h)),ls(t,e,l.x,l.z,c.hx*2,c.hz*2)<=0&&(i.mat=zt.GRASS)}let o=Ie.quarry;if(ls(t,e,o.x,o.z,o.w,o.d)<=0){i.floor=r;for(let l of __){let c=Math.hypot(t-(o.x+l.x),e-(o.z+l.z));c<l.r&&(r+=(l.r-c)*.62,i.mat=l.sand?zt.SAND:zt.GRAVEL)}}let a=[...Ys,...Sn.map(l=>this.plotDrive(l))];for(let l of a){let{d:c,t:h}=ro(t,e,l),u=l.w/2;if(c>u+6)continue;let f=this.roadLevelAt(l.x0,l.z0),d=this.lowFreq(l.x1+(l.x1-l.x0)*.01,l.z1+(l.z1-l.z0)*.01),p=rs(f,d,os(0,1,h));r=rs(r,p,1-os(u,u+6,c)),c<=u&&(i.mat=zt.GRAVEL,i.hard=1,i.floor=null)}for(let l of as){let{d:c}=ro(t,e,l),h=l.w/2;if(c>h+7)continue;let u=this.roadLevelAt(t,e,l);r=rs(r,u,1-os(h+.6,h+7,c)),c<=h+.9&&(i.mat=c<=h?zt.BASE:zt.GRAVEL,i.hard=1,i.floor=null)}i.h=r}roadLevelAt(t,e,i=null){if(!i){let n=null,r=1e9;for(let o of as){let{d:a}=ro(t,e,o);a<r&&(r=a,n=o)}i=n}return i.z0===i.z1?this.lowFreq(t,i.z0):this.lowFreq(i.x0,e)}build(t){let e=Ot();this.terrain=new Al(224,.5),this.terrain.generate((o,a,l)=>this.groundAt(o,a,l));let i=Mf(512),n={grass:vf(512),dirt:i.map,gravel:bf(256),detailN:wf(i.height,i.size,3)},r=t.capabilities.getMaxAnisotropy();for(let o in n)n[o].anisotropy=Math.min(8,r);this.terrainMaterial=yf(n),this.terrain.buildMeshes(this.terrainMaterial,this.group),this.buildOuter(n),this.buildRoads(),this.buildDepot(),this.buildPlant(),this.buildSpoilYard(),this.buildQuarry(),this.buildPlotDecor(),this.buildNeighbourhood(),this.buildTrees(),this.buildBoundary(),ne(this.props)}buildOuter(t){let r=new Oe(960,960,120,120);r.rotateX(-Math.PI/2);let o=r.attributes.position,a=this.terrain.half;for(let h=0;h<o.count;h++){let u=o.getX(h),f=o.getZ(h),d;Math.abs(u)<=a+.01&&Math.abs(f)<=a+.01?d=Math.abs(Math.abs(u)-a)<.01||Math.abs(Math.abs(f)-a)<.01?this.terrain.heightAt(J(u,-a,a),J(f,-a,a)):this.terrain.heightAt(u,f)-3:d=this.lowFreq(u,f)+this.hillHeight(u,f)+this.noise.fbm(u*.045+7,f*.045-3,3)*.32,o.setY(h,d)}r.computeVertexNormals();let l=new Float32Array(o.count*4);for(let h=0;h<o.count;h++){let u=r.attributes.normal.getY(h);l[h*4]=u>.9?1:.6,l[h*4+1]=u>.9?0:.4}r.setAttribute("splat",new me(l,4));let c=new $t(r,this.terrainMaterial);c.receiveShadow=!0,this.group.add(c),this.outer=c}buildRoads(){let t=Ot(),e=this.terrain,i=(()=>{let a=document.createElement("canvas");a.width=32,a.height=256;let l=a.getContext("2d");l.clearRect(0,0,32,256),l.fillStyle="rgba(240,240,230,0.95)",l.fillRect(10,0,12,150);let c=new Ri(a);return c.wrapS=c.wrapT=Hi,c.colorSpace=De,c})(),n=new Qt({map:i,transparent:!0,roughness:.7,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),r=new Qt({color:15263968,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2});for(let a of as){let l=Math.hypot(a.x1-a.x0,a.z1-a.z0),c=Math.ceil(l/2),h=(a.x1-a.x0)/l,u=(a.z1-a.z0)/l,f=-u,d=h,p=4,x=[],m=[],g=[];for(let b=0;b<=c;b++){let S=b/c*l;for(let v=0;v<=p;v++){let w=(v/p-.5)*a.w,C=a.x0+h*S+f*w,A=a.z0+u*S+d*w;x.push(C,e.heightAt(C,A)+.035,A),m.push(w/4,S/4)}}for(let b=0;b<c;b++)for(let S=0;S<p;S++){let v=b*(p+1)+S,w=v+1,C=v+p+1,A=C+1;g.push(v,w,C,w,A,C)}let y=new ve;y.setAttribute("position",new Yt(x,3)),y.setAttribute("uv",new Yt(m,2)),y.setIndex(g),y.computeVertexNormals();let M=new $t(y,t.asphalt);M.receiveShadow=!0,this.group.add(M);let _=(b,S,v,w)=>{let C=[],A=[],L=[];for(let I=0;I<=c;I++){let k=I/c*l;for(let W of[-.5,.5]){let B=b+W*S,nt=a.x0+h*k+f*B,X=a.z0+u*k+d*B;C.push(nt,e.heightAt(nt,X)+.05,X),A.push(W+.5,k/w)}}for(let I=0;I<c;I++){let k=I*2;L.push(k,k+1,k+2,k+1,k+3,k+2)}let U=new ve;U.setAttribute("position",new Yt(C,3)),U.setAttribute("uv",new Yt(A,2)),U.setIndex(L),U.computeVertexNormals();let z=new $t(U,v);z.receiveShadow=!0,this.group.add(z)};a.line&&_(0,.16,n,6),_(-a.w/2+.3,.14,r,1),_(a.w/2-.3,.14,r,1)}let o=[...Ys.map(a=>({x:a.x0,side:Math.sign(a.z1-a.z0)})),...Sn.map(a=>({x:a.access.x,side:Math.sign(a.access.z)})),{x:-50,side:-1}];for(let a=-96;a<=96;a+=24)for(let l of[-1,1]){let c=a+(l>0?12:0);if(o.some(f=>f.side===l&&Math.abs(f.x-c)<10))continue;let h=Of(),u=l*5.6;h.position.set(c,e.heightAt(c,u),u),h.rotation.y=l>0?Math.PI:0,this.props.add(h),this.colliders.push({x:c,z:u,r:.25})}}place(t,e,i,n=0,r=null){if(t.position.set(e,this.terrain.heightAt(e,i),i),t.rotation.y=n,this.props.add(t),r)for(let o of r)this.colliders.push(o);return t}addBoxCollider(t,e,i,n,r=0,o=3){this.colliders.push({box:!0,x:t,z:e,hx:i,hz:n,yaw:r,top:o})}buildDepot(){let t=Ot(),e=Ie.depot,i=so(t.paintWhite,!0,"SITE OFFICE");this.place(i,e.x-14,e.z+4,-Math.PI/2+Math.PI);let n=so(t.paintBlue,!1,null);n.position.set(e.x-14,this.terrain.heightAt(e.x-14,e.z+4)+2.75,e.z+4),n.rotation.y=Math.PI/2,this.props.add(n),this.addBoxCollider(e.x-14,e.z+4,3.2,1.4,0,5.4),this.officePos={x:e.x-14,z:e.z+1.3};let r=so(t.paintGrey,!0,"STORE");this.place(r,e.x+15,e.z+10,Math.PI/2+Math.PI),this.addBoxCollider(e.x+15,e.z+10,3.2,1.4,0);let o=new lt;for(let d of[-5,5])for(let p of[-3,3])O(.25,5,.25,t.paintGrey,o,d,2.5,p);O(11,.3,7,t.steelDark,o,0,5.1,0),O(11.4,.12,7.4,t.roofFlat,o,0,5.3,0),ne(o),this.place(o,e.x+8,e.z-7,0);for(let d of[-5,5])for(let p of[-3,3])this.colliders.push({x:e.x+8+d,z:e.z-7+p,r:.3});let a=Uf();this.place(a,e.x+16,e.z-5,0),this.addBoxCollider(e.x+16,e.z-5,1,2.6);for(let d=0;d<2;d++){let p=Nf();this.place(p,e.x-17.5,e.z-10+d*1.3,Math.PI/2),this.colliders.push({x:e.x-17.5,z:e.z-10+d*1.3,r:.7})}let l=Ff();this.place(l,e.x-3,e.z+12,.6),this.colliders.push({x:e.x-3,z:e.z+12,r:1.2});let c=Hf();this.place(c,e.x+2,e.z+11,Math.PI/2),this.addBoxCollider(e.x+2,e.z+11,2.6,1.1,0);let h=Xe(4);for(let d=0;d<4;d++){let p=Bf(["bricks","bags","blocks","bricks"][d]);this.place(p,e.x+9+d%2*1.5,e.z+11-Math.floor(d/2)*1.4,h()*.2)}this.addBoxCollider(e.x+9.75,e.z+10.3,1.5,1.4,0);for(let d=0;d<5;d++){let p=zf(d%2?t.paintBlue:t.paintRed);this.place(p,e.x+18+d%3*.65,e.z+3+Math.floor(d/3)*.65,0)}this.colliders.push({x:e.x+18.6,z:e.z+3.3,r:1.1});let u=Ot().lime;for(let d=0;d<6;d++){let p=e.x-10+d*6,x=new Oe(.15,8);x.rotateX(-Math.PI/2);let m=new $t(x,u);m.position.set(p,this.terrain.heightAt(p,e.z-4)+.04,e.z-4),this.props.add(m)}let f=Ks(["DEPOT","Hardhat Valley Works"],{width:3.4,height:1.6});this.place(f,-64,7.5,0),this.colliders.push({x:-64,z:7.5,r:.3})}buildPlant(){let t=Ie.plant,e=this.terrain,i=Ot(),n=new $t(new Oe(t.w-.5,t.d-.5,1,1),i.concrete);n.geometry.rotateX(-Math.PI/2),n.material=i.concrete.clone(),n.material.map=i.concrete.map.clone(),n.material.map.repeat.set(t.w/4,t.d/4),n.material.map.needsUpdate=!0,n.position.set(t.x,e.heightAt(t.x,t.z)+.03,t.z),n.receiveShadow=!0,this.group.add(n);let{group:r,colliders:o}=Xf(),a=zn.x,l=zn.z;r.position.set(a,e.heightAt(a,l),l),this.props.add(r);for(let u of o)this.colliders.push({...u,x:u.x+a,z:u.z+l});this.plantChute=r.children.find(u=>u.userData.chute);let c=Ks(["CONCRETE","Load under the chute"],{width:3.4,height:1.6,bg:"#e8e8e8"});this.place(c,64,7.5,0),this.colliders.push({x:64,z:7.5,r:.3});let h=new $t(new _n(zn.r-.2,zn.r,40),i.lime);h.rotation.x=-Math.PI/2,h.position.set(a,e.heightAt(a,l)+.06,l),this.group.add(h)}buildSpoilYard(){let t=Ie.spoil,e=Ks(["SPOIL YARD","Tip loads into the pit"],{width:3.4,height:1.6});this.place(e,71,-6.5,0),this.colliders.push({x:71,z:-6.5,r:.3});let i=Xe(8),n=Ot(),r=new Qt({color:9077882,roughness:.95});for(let o=0;o<9;o++){let a=o/9*Math.PI*2,l=t.x+Math.cos(a)*(t.w/2-2),c=t.z+Math.sin(a)*(t.d/2-2);if(Math.abs(l-66)<6&&c>t.z)continue;let h=.8+i()*.7,u=Vt(Wf(i,h),r,null);this.place(u,l,c,i()*6),this.colliders.push({x:l,z:c,r:h*.9})}for(let o=0;o<6;o++)kf(this.props,63+o%2*6,this.terrain.heightAt(63,-40+o),-40-Math.floor(o/2)*1.5)}buildQuarry(){let t=Ie.quarry,e=Ot(),i=Ks(["GRAVEL PIT","Gravel & sand"],{width:3.4,height:1.6});this.place(i,-80,-6.5,0),this.colliders.push({x:-80,z:-6.5,r:.3});let n=new lt;O(3,2.2,6,e.paintGreen,n,0,1.9,0),O(3.2,.3,6.4,e.steelDark,n,0,.8,0);let r=O(1,.3,9,e.steelDark,n,0,2.8,6.5);r.rotation.x=-.35,ne(n),this.place(n,t.x-12,t.z-9,.3),this.addBoxCollider(t.x-12,t.z-9,1.6,3.2,.3)}buildPlotDecor(){this.plotDecor={};for(let t of Sn){let e=new lt,i=cs(t),n=this.terrain;for(let[c,h]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let u=Gf(),f=t.x+c*i.hx,d=t.z+h*i.hz;u.position.set(f,n.heightAt(f,d),d),e.add(u)}let r=this.plotDrive(t),o=r.x1+(Math.abs(r.x1-r.x0)>.1?0:-5),a=r.z1+(Math.abs(r.x1-r.x0)>.1?-5:0),l=Ks(["PLOT "+t.id,t.name],{width:2.6,height:1.3,bg:"#ffffff"});l.position.set(o,n.heightAt(o,a),a),l.rotation.y=Math.atan2(t.access.x-t.x,t.access.z-t.z),e.add(l),this.props.add(e),this.plotDecor[t.id]={group:e,sign:l}}}buildNeighbourhood(){let t=Xe(99),e=[{x:-92,z:22,yaw:Math.PI},{x:-92,z:-22,yaw:0},{x:90,z:22,yaw:Math.PI},{x:92,z:-24,yaw:0},{x:-58,z:80,yaw:Math.PI},{x:-22,z:74,yaw:Math.PI},{x:14,z:76,yaw:Math.PI},{x:58,z:82,yaw:Math.PI},{x:10,z:-80,yaw:0},{x:40,z:-82,yaw:0}];for(let i of e){let n=qf(t,t()<.35?1:0);this.place(n.group,i.x,i.z,i.yaw),this.addBoxCollider(i.x,i.z,n.w/2+.3,n.d/2+.3,i.yaw,6)}}buildTrees(){let t=new Nl(this.group),e=Xe(31),i=this.terrain,n=(o,a,l=0)=>{for(let c of as)if(ro(o,a,c).d<c.w/2+3+l)return!0;for(let c of[...Ys,...Sn.map(h=>this.plotDrive(h))])if(ro(o,a,c).d<c.w/2+3+l)return!0;for(let c in Ie){let h=Ie[c];if(ls(o,a,h.x,h.z,h.w,h.d)<3+l)return!0}for(let c of Sn){let h=cs(c);if(ls(o,a,c.x,c.z,h.hx*2,h.hz*2)<4+l)return!0}for(let c of this.colliders)if(Math.hypot(c.x-o,c.z-a)<(c.r||Math.max(c.hx,c.hz))+2.5)return!0;return!1},r=0;for(let o=0;o<2400&&r<120;o++){let a=(e()*2-1)*94,l=(e()*2-1)*94;if(n(a,l)||this.noise.fbm(a*.03+11,l*.03-5,2)+Math.max(Math.abs(a),Math.abs(l))/200<.3&&e()>.15)continue;let h=e()<.45?"conif":e()<.5?"blob":"blob2",u=.75+e()*.6;if(t.add(a,i.heightAt(a,l)-.1,l,h,u,e()*6),this.colliders.push({x:a,z:l,r:.45*u,tree:!0}),e()<.5){let f=a+(e()-.5)*4,d=l+(e()-.5)*4;n(f,d,-1)||t.add(f,i.heightAt(f,d),d,"bush",.6+e()*.8,e()*6)}r++}for(let o=0;o<1100;o++){let a=e()*Math.PI*2,l=104+e()*150,c=Math.cos(a)*l,h=Math.sin(a)*l;if(Math.max(Math.abs(c),Math.abs(h))<103||Math.abs(h)<9&&Math.abs(c)>100)continue;let f=Math.abs(c)<=112&&Math.abs(h)<=112?i.heightAt(c,h):this.lowFreq(c,h)+this.hillHeight(c,h),d=e()<.6?"conif":e()<.5?"blob":"blob2";t.add(c,f-.2,h,d,.9+e()*.9,e()*6)}t.build()}buildBoundary(){this.bound=97}collide(t,e,i){let n=!1;for(let o of this.colliders)if(o.box){let a=t.x-o.x,l=t.z-o.z,c=Math.cos(o.yaw||0),h=Math.sin(o.yaw||0),u=a*c-l*h,f=a*h+l*c,d=J(u,-o.hx,o.hx),p=J(f,-o.hz,o.hz),x=u-d,m=f-p,g=Math.hypot(x,m);if(g<e){if(g<1e-5){let y=o.hx-Math.abs(u),M=o.hz-Math.abs(f);y<M?(x=Math.sign(u)||1,m=0,g=0):(x=0,m=Math.sign(f)||1,g=0);let _=(y<M?y:M)+e,b=x*c+m*h,S=-x*h+m*c;t.x+=b*_,t.z+=S*_}else{let y=e-g,M=x/g,_=m/g,b=M*c+_*h,S=-M*h+_*c;t.x+=b*y,t.z+=S*y,i&&(i.nx=b,i.nz=S)}n=!0}}else{let a=t.x-o.x,l=t.z-o.z,c=e+o.r,h=a*a+l*l;if(h<c*c){let u=Math.sqrt(h)||1e-4,f=c-u;t.x+=a/u*f,t.z+=l/u*f,i&&(i.nx=a/u,i.nz=l/u),n=!0}}let r=this.bound;return t.x<-r&&(t.x=-r,n=!0),t.x>r&&(t.x=r,n=!0),t.z<-r&&(t.z=-r,n=!0),t.z>r&&(t.z=r,n=!0),n}},__=[{x:6,z:2,r:6,sand:!1},{x:8,z:-9,r:5,sand:!0},{x:-6,z:8,r:5.5,sand:!1}];function cs(s){return Math.abs(Math.sin(s.yaw))>.7?{hx:s.lotD/2,hz:s.lotW/2}:{hx:s.lotW/2,hz:s.lotD/2}}var v_=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`,M_=`
uniform vec3 uSunDir; uniform vec3 uTop; uniform vec3 uHorizon; uniform vec3 uGround; uniform vec3 uSun;
uniform float uTime; uniform float uClouds;
varying vec3 vDir;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return s;
}
void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 col = mix(uHorizon, uTop, pow(clamp(h, 0.0, 1.0), 0.5));
  col = mix(col, uGround, smoothstep(0.0, -0.12, h));
  float sd = max(dot(d, normalize(uSunDir)), 0.0);
  col += uSun * (pow(sd, 1400.0) * 30.0 + pow(sd, 60.0) * 0.35 + pow(sd, 6.0) * 0.12);
  if (h > 0.0) {
    vec2 uv = d.xz / (h + 0.15) * 1.6 + vec2(uTime * 0.004, uTime * 0.0015);
    float c = fbm(uv);
    float cov = smoothstep(0.62 - uClouds * 0.25, 0.9, c) * smoothstep(0.0, 0.2, h);
    vec3 cc = mix(vec3(1.0, 0.99, 0.97), uHorizon * 0.82, smoothstep(0.55, 1.0, c) * 0.6);
    cc += uSun * pow(sd, 5.0) * 0.25;
    col = mix(col, cc, cov * 0.9);
  }
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Fl=class{constructor(t,e){this.scene=t,this.sunDir=new R(-.55,.62,.42).normalize(),this.colors={top:new qt(3108800),horizon:new qt(12375786),ground:new qt(9211776),sun:new qt(16773334)},this.uniforms={uSunDir:{value:this.sunDir},uTop:{value:this.colors.top},uHorizon:{value:this.colors.horizon},uGround:{value:this.colors.ground},uSun:{value:this.colors.sun},uTime:{value:0},uClouds:{value:.55}};let i=new pi({uniforms:this.uniforms,vertexShader:v_,fragmentShader:M_,side:ii,depthWrite:!1,fog:!1});this.dome=new $t(new ei(1e3,32,16),i),this.dome.renderOrder=-10,this.dome.frustumCulled=!1,t.add(this.dome),this.hemi=new zr(12901621,8022604,.85),t.add(this.hemi),this.sun=new Gr(16773340,2.7),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);let n=this.sun.shadow.camera;n.left=-42,n.right=42,n.top=42,n.bottom=-42,n.near=1,n.far=260,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.035,t.add(this.sun),t.add(this.sun.target),t.fog=new yr(this.colors.horizon.clone(),140,640);let r=new Kn,o=new $t(new ei(100,32,16),i.clone());o.material.uniforms=this.uniforms,r.add(o);let a=new $t(new Ar(90,24),new ti({color:7301717}));a.rotation.x=-Math.PI/2,a.position.y=-6,r.add(a);let l=new Ws(e);this.envMap=l.fromScene(r,.04).texture,l.dispose(),t.environment=this.envMap,"environmentIntensity"in t&&(t.environmentIntensity=.55)}setQuality(t){let e=t==="low"?1024:t==="medium"?2048:4096;this.sun.shadow.mapSize.x!==e&&(this.sun.shadow.mapSize.set(e,e),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null));let i=t==="low"?34:t==="medium"?42:52,n=this.sun.shadow.camera;n.left=-i,n.right=i,n.top=i,n.bottom=-i,n.updateProjectionMatrix()}update(t,e,i){this.uniforms.uTime.value+=t,this.dome.position.copy(i.position);let n=120,r=this.sun.shadow.camera,o=(r.right-r.left)/this.sun.shadow.mapSize.x,a=Math.round(e.x/o)*o,l=Math.round(e.z/o)*o;this.sun.target.position.set(a,e.y,l),this.sun.position.set(a+this.sunDir.x*n,e.y+this.sunDir.y*n,l+this.sunDir.z*n)}};function oo(s,t={}){let e=Ot(),i=new lt;s.add(i);let n=new Ds(.085,.62,4,8);n.translate(0,-.36,0);let r=new lt,o=new lt;r.position.set(.11,.92,0),o.position.set(-.11,.92,0);let a=t.trousers||e.jeans;Vt(n,a,r),Vt(n,a,o),O(.15,.1,.28,e.boot,r,0,-.84,.05),O(.15,.1,.28,e.boot,o,0,-.84,.05),i.add(r,o),Le(.42,.56,.24,.08,t.vest||e.hivis,i,0,1.22,0),O(.43,.05,.25,e.reflect,i,0,1.12,0).castShadow=!1,O(.43,.05,.25,e.reflect,i,0,1.3,0).castShadow=!1,Le(.4,.14,.22,.05,a,i,0,.94,0);let l=new Ds(.065,.5,4,8);l.translate(0,-.27,0);let c=new lt,h=new lt;c.position.set(.27,1.45,0),h.position.set(-.27,1.45,0);let u=t.shirt||oo._shirt||(oo._shirt=new Qt({color:3820122,roughness:.8}));Vt(l,u,c),Vt(l,u,h);let f=new ei(.065,8,6);Vt(f,e.skin,c,0,-.6,0),Vt(f,e.skin,h,0,-.6,0),i.add(c,h);let d=new lt;d.position.set(0,1.66,0),i.add(d),Vt(new ei(.13,14,10),e.skin,d,0,0,0);let p=t.hat||e.helmet,x=new ei(.155,16,8,0,Math.PI*2,0,Math.PI/2);return Vt(x,p,d,0,.05,0),fe(.19,.19,.02,16,p,d,0,.05,.02),O(.08,.035,.12,p,d,0,.06,.17),s.traverse(m=>{m.isMesh&&(m.castShadow=!0)}),{body:i,legL:r,legR:o,armL:c,armR:h,head:d}}var Ol=class{constructor(t){this.game=t,this.group=new lt,this.pos=new R,this.vel=new R,this.heading=0,this.speed=0,this.walkPhase=0,this.onGround=!0,this.radius=.38,this.active=!0,this.stepTimer=0,this._build(),t.scene.add(this.group)}_build(){Object.assign(this,oo(this.group))}setPosition(t,e,i=0){let n=this.game.world.terrain;this.pos.set(t,n.heightAt(t,e),e),this.heading=i,this.vel.set(0,0,0),this._apply()}setVisible(t){this.group.visible=t,this.active=t}update(t,e,i){if(!this.active)return;let n=this.game.world.terrain,r=e.axis("move"),o=e.down("run"),a=Math.min(1,Math.hypot(r.x,r.y)),l=-Math.sin(i),c=-Math.cos(i),h=-c,u=l,f=l*r.y+h*r.x,d=c*r.y+u*r.x,p=Math.hypot(f,d),x=o?6.4:3.3;p>.01&&(f/=p,d/=p,this.heading=qs(this.heading,Math.atan2(f,d),12,t));let m=a*x;this.speed=ge(this.speed,m,a>.01?8:12,t);let g=p>.01?f:Math.sin(this.heading),y=p>.01?d:Math.cos(this.heading);this.pos.x+=g*this.speed*t,this.pos.z+=y*this.speed*t;let M=n.heightAt(this.pos.x,this.pos.z);this.onGround&&e.consume("action")&&(this.vel.y=4.2,this.onGround=!1),this.onGround?M<this.pos.y-.35?(this.onGround=!1,this.vel.y=0):this.pos.y=M:(this.vel.y-=13*t,this.pos.y+=this.vel.y*t,this.pos.y<=M&&(this.pos.y=M,this.vel.y=0,this.onGround=!0,this.game.audio?.footstep(this.surface(),1.2,this.pos))),this.game.world.collide(this.pos,this.radius),this.game.collideWithVehicles(this.pos,this.radius,null);let _=this.speed;this.walkPhase+=t*(_>.2?2.2+_*1.35:0);let b=Math.sin(this.walkPhase*1)*J(_/3.3,0,1.3)*.55;this.legL.rotation.x=b,this.legR.rotation.x=-b,this.armL.rotation.x=-b*.8,this.armR.rotation.x=b*.8,this.body.position.y=Math.abs(Math.cos(this.walkPhase))*.04*J(_/3,0,1.2),_>.6&&this.onGround&&(this.stepTimer-=t*(_/(o?2.6:1.6)),this.stepTimer<=0&&(this.stepTimer=.62,this.game.audio?.footstep(this.surface(),o?1:.7,this.pos))),this._apply()}surface(){let e=this.game.world.terrain.matAt(this.pos.x,this.pos.z);return this.game.onConcrete&&this.game.onConcrete(this.pos.x,this.pos.z)?"concrete":e===0?"grass":e===1?"dirt":e===3?"concrete":"gravel"}_apply(){this.group.position.copy(this.pos),this.group.rotation.y=this.heading}};var kl=1400,Js=500,Zh=4,fi=Xe(17),Zf={[zt.DIRT]:[6177065,7294513,5059873],[zt.GRAVEL]:[9276293,7302504,11117980],[zt.SAND]:[13216886,12098147,14204296],[zt.GRASS]:[6177065,5204778,7294513],[zt.BASE]:[9276293,7302504,11117980],concrete:[10132118,9211016,11053218]},zl=class{constructor(t){this.game=t,this.packets=[],this.receivers=new Set;let e=new Vi(.11,0),i=new Qt({roughness:1,vertexColors:!1});this.chunks=new gn(e,i,kl),this.chunks.instanceMatrix.setUsage(gh),this.chunks.count=0,this.chunks.castShadow=!0,this.chunks.frustumCulled=!1;let n=new qt;for(let a=0;a<kl;a++)this.chunks.setColorAt(a,n.setHex(7294513));t.scene.add(this.chunks),this._m=new de,this._q=new ze,this._s=new R,this._p=new R,this._e=new vi,this._c=new qt;let r=new ve;this.dPos=new Float32Array(Js*3),this.dSize=new Float32Array(Js),this.dAlpha=new Float32Array(Js),this.dCol=new Float32Array(Js*3),r.setAttribute("position",new me(this.dPos,3)),r.setAttribute("size",new me(this.dSize,1)),r.setAttribute("alpha",new me(this.dAlpha,1)),r.setAttribute("dcolor",new me(this.dCol,3));let o=new pi({uniforms:{tex:{value:Rf()},scale:{value:600}},vertexShader:`uniform float scale; attribute float size; attribute float alpha; attribute vec3 dcolor; varying float vA; varying vec3 vC;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv; gl_PointSize = size * scale / max(0.5, -mv.z); vA = alpha; vC = dcolor; }`,fragmentShader:`uniform sampler2D tex; varying float vA; varying vec3 vC;
        void main(){ vec4 t = texture2D(tex, gl_PointCoord); gl_FragColor = vec4(vC, t.a * vA); if (gl_FragColor.a < 0.01) discard; }`,transparent:!0,depthWrite:!1});this.dust=new Sr(r,o),this.dust.frustumCulled=!1,this.dust.renderOrder=5,t.scene.add(this.dust),this.dustList=[]}setScale(t){this.dust.material.uniforms.scale.value=t*.8}emit(t,e,i,n,r,o,a,l,c=null){if(this.packets.length>kl/Zh-2){this._land({x:t,y:e,z:i,vol:a,mat:l},!0);return}let h=[];for(let u=0;u<Zh;u++)h.push((fi()-.5)*.35,(fi()-.5)*.25,(fi()-.5)*.35,.6+fi()*.9,fi()*6);this.packets.push({x:t,y:e,z:i,vx:n,vy:r,vz:o,vol:a,mat:l,age:0,off:h,source:c,col:fi()*3})}puff(t,e,i,n=3,r=1.4,o=[.55,.47,.38],a=.45,l=.6){for(let c=0;c<n;c++)this.dustList.length>=Js&&this.dustList.shift(),this.dustList.push({x:t+(fi()-.5)*.6,y:e+fi()*.3,z:i+(fi()-.5)*.6,vx:(fi()-.5)*.9,vy:l*(.5+fi()),vz:(fi()-.5)*.9,size:r*(.7+fi()*.6),grow:r*.9,a,life:0,max:1.6+fi()*1.4,col:o})}_land(t,e=!1){for(let n of this.receivers)if(n.catchPacket&&n.catchPacket(t))return;if(t.mat==="concrete"){e||this.puff(t.x,t.y,t.z,1,.8,[.6,.6,.58],.25,.2),this.game.onConcreteWasted?.(t.vol);return}let i=this.game.world.terrain;i.deposit(t.x,t.z,t.vol,.62,t.mat),this.game.onDeposit?.(t.x,t.z,t.vol,t.mat),!e&&fi()<.35&&this.puff(t.x,i.heightAt(t.x,t.z),t.z,1,1.3,t.mat===zt.SAND?[.72,.64,.5]:[.52,.45,.37],.32,.4)}update(t){let e=this.game.world.terrain,i=this.packets;for(let d=i.length-1;d>=0;d--){let p=i[d];p.age+=t,p.vy-=9.81*t,p.x+=p.vx*t,p.y+=p.vy*t,p.z+=p.vz*t;let x=!1;for(let m of this.receivers)if(m!==p.source&&m.catchPacket&&m.catchPacket(p)){x=!0;break}if(!x){let m=e.heightAt(p.x,p.z);(p.y<=m+.05||p.age>6)&&(p.y=m,this._land(p),x=!0)}x&&(i[d]=i[i.length-1],i.pop())}let n=0,r=this._m,o=this._q,a=this._s,l=this._p,c=this._e,h=this._c;for(let d of i){let p=Zf[d.mat]||Zf[zt.DIRT];for(let x=0;x<Zh&&n<kl;x++){let m=x*5;l.set(d.x+d.off[m],d.y+d.off[m+1],d.z+d.off[m+2]),c.set(d.age*4+d.off[m+4],d.off[m+4],d.age*3),o.setFromEuler(c);let g=d.off[m+3]*J(d.vol*9,.5,1.4);a.set(g,g,g),r.compose(l,o,a),this.chunks.setMatrixAt(n,r),h.setHex(p[(x+Math.floor(d.col))%p.length]),this.chunks.setColorAt(n,h),n++}}this.chunks.count=n,this.chunks.instanceMatrix.needsUpdate=!0,this.chunks.instanceColor&&(this.chunks.instanceColor.needsUpdate=!0);let u=this.dustList;for(let d=u.length-1;d>=0;d--){let p=u[d];if(p.life+=t,p.life>p.max){u.splice(d,1);continue}p.x+=p.vx*t,p.y+=p.vy*t,p.z+=p.vz*t,p.vy*=1-t*.8,p.vx*=1-t*.6,p.vz*=1-t*.6,p.size+=p.grow*t}for(let d=0;d<Js;d++){let p=u[d];if(p){this.dPos[d*3]=p.x,this.dPos[d*3+1]=p.y,this.dPos[d*3+2]=p.z,this.dSize[d]=p.size;let x=p.life/p.max;this.dAlpha[d]=p.a*Math.min(1,p.life*6)*(1-x)*(1-x),this.dCol[d*3]=p.col[0],this.dCol[d*3+1]=p.col[1],this.dCol[d*3+2]=p.col[2]}else this.dAlpha[d]=0,this.dSize[d]=0}let f=this.dust.geometry.attributes;f.position.needsUpdate=f.size.needsUpdate=f.alpha.needsUpdate=f.dcolor.needsUpdate=!0}inFlight(){let t=0;for(let e of this.packets)t+=e.vol;return t}},Bl=class{constructor(t,e,i,n){this.nx=t,this.nz=e,this.cell=i,this.h=new Float32Array(t*e),this.mat=zt.DIRT,this.dirty=!0;let r=new Oe(t*i,e*i,t+1,e+1);r.rotateX(-Math.PI/2),this.geo=r,this.mesh=new $t(r,n),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.visible=!1,this.material=n}volume(){let t=0;for(let e=0;e<this.h.length;e++)t+=this.h[e];return t*this.cell*this.cell}clear(){this.h.fill(0),this.dirty=!0}addAt(t,e,i,n=2){let r=this.nx,o=this.nz,a=this.cell,l=J(Math.floor(t/a+r/2),0,r-1),c=J(Math.floor(e/a+o/2),0,o-1),h=i/(a*a),u=[1,2,1,2,4,2,1,2,1],f=0;for(let d=-1;d<=1;d++)for(let p=-1;p<=1;p++){let x=l+p,m=c+d;x>=0&&m>=0&&x<r&&m<o&&(f+=u[(d+1)*3+p+1])}for(let d=-1;d<=1;d++)for(let p=-1;p<=1;p++){let x=l+p,m=c+d;x>=0&&m>=0&&x<r&&m<o&&(this.h[m*r+x]+=h*u[(d+1)*3+p+1]/f)}this.relax(3,.45*a*2),this.dirty=!0}relax(t,e){let i=this.nx,n=this.nz,r=this.h;for(let o=0;o<t;o++)for(let a=0;a<n;a++)for(let l=0;l<i;l++){let c=a*i+l,h=[l>0?c-1:-1,l<i-1?c+1:-1,a>0?c-i:-1,a<n-1?c+i:-1];for(let u of h){if(u<0)continue;let f=r[c]-r[u];if(f>e){let d=(f-e)*.22;r[c]-=d,r[u]+=d}}}}tip(t,e,i){i.length=0;let n=this.nx,r=this.nz,o=this.h,a=this.cell,l=J((e-.2)/.45,0,1)*2.2*t;if(l<=0)return i;for(let c=0;c<n;c++){let h=c,u=Math.min(o[h],o[h]*l*2.2+8e-4*(l>0?1:0));u>1e-5&&(o[h]-=u,i.push({x:(c+.5-n/2)*a,vol:u*a*a}))}for(let c=1;c<r;c++)for(let h=0;h<n;h++){let u=c*n+h,f=o[u]*l;o[u]-=f,o[u-n]+=f}return this.relax(1,.12),this.dirty=!0,i}syncMesh(t=0){if(!this.dirty)return;this.dirty=!1;let e=this.nx,i=this.nz,n=this.h,r=this.geo.attributes.position,o=e+2,a=i+2,l=!1;for(let c=0;c<a;c++)for(let h=0;h<o;h++){let u=J(h-1,0,e-1),f=J(c-1,0,i-1),d=n[f*e+u];(h===0||c===0||h===o-1||c===a-1)&&(d*=.85),d>.01&&(l=!0),r.setY(c*o+h,t+Math.max(-.02,d-.02))}r.needsUpdate=!0,this.geo.computeVertexNormals(),this.mesh.visible=l}};function Hn(s,t,e){let r=[],o=e.y||0,a=e.tag||"wall",l=e.frontSplit||2,c=e.backSplit||2,h=(f,d,p,x,m,g,y)=>{let M=p/d;for(let _=0;_<d;_++){let b=x+(_+.5)*M;r.push({kind:a,side:f,len:M,h:2.7,t:.24,openings:y(_,M),pos:[b,o,m],yaw:g,weight:+(M*.9).toFixed(1)})}};h("front",l,s,-s/2,t/2-.24/2,0,e.front),h("back",c,s,-s/2,-t/2+.24/2,Math.PI,e.back);let u=t-2*.24;for(let f of[-1,1])r.push({kind:a,side:f<0?"right":"left",len:u,h:2.7,t:.24,openings:e.side(f),pos:[f*(s/2-.24/2),o,0],yaw:f*Math.PI/2,weight:+(u*.9).toFixed(1)});for(let f of r)f.side==="back"&&(f.pos[0]=-f.pos[0]);return r}var pe=(s,t=1.4,e=1.3,i=.9)=>[s,t,e,i,"window"],js=(s,t=1,e=2.15)=>[s,t,e,0,"door"],$h=(s,t=3,e=2.3)=>[s,t,e,0,"garage"];function Hl(s,t,e,i,n,r){return[{kind:"roof",side:"front",roof:"gable",W:s,D:t,rise:i,ov:n,pos:[0,e,t/4],yaw:0,weight:+(s*.5).toFixed(1),style:r},{kind:"roof",side:"back",roof:"gable",W:s,D:t,rise:i,ov:n,pos:[0,e,-t/4],yaw:Math.PI,weight:+(s*.5).toFixed(1),style:r}]}function $f(s,t,e,i,n){let r=[],o=s/i;for(let a=0;a<i;a++)r.push({kind:"roof",roof:"flat",side:"flat"+a,len:o,W:o,D:t+.4,pos:[-s/2+(a+.5)*o,e,0],yaw:0,weight:+(o*1.6).toFixed(1),style:n,last:a===i-1,first:a===0});return r}function Kf(s,t,e,i){let n=[],r=s/i;for(let o=0;o<i;o++)n.push({kind:"floor",roof:"flat",side:"floor"+o,len:r,W:r,D:t,pos:[-s/2+(o+.5)*r,e,0],yaw:0,weight:+(r*1.8).toFixed(1),style:"floor"});return n}var Jf={bungalow:{title:"Bungalow",W:9,D:7,pitDepth:.4,concrete:12,wallMat:"plaster",roofMat:"roofRed",pay:9e3,phases(){let s=this.W,t=this.D;return[{id:"walls",title:"Set the wall panels",elements:Hn(s,t,{front:(i,n)=>i===0?[js(n*.3),pe(n*.72)]:[pe(n*.5,2)],back:(i,n)=>[pe(n*.5)],side:()=>[pe(3.2,1.6)]})},{id:"roof",title:"Set the roof",elements:Hl(s,t,2.7,2.1,.45,"roofRed")}]}},garage:{title:"Garage",W:10,D:8,pitDepth:.5,concrete:14,wallMat:"plasterGrey",roofMat:"roofFlat",pay:10500,phases(){let s=this.W,t=this.D;return[{id:"walls",title:"Set the wall panels",elements:Hn(s,t,{front:(i,n)=>i===0?[$h(n*.5)]:[$h(n*.5)],back:(i,n)=>[pe(n*.5,1.2,.8,1.4)],side:i=>i<0?[js(2),pe(5,1.2,.8,1.4)]:[pe(3.8,1.2,.8,1.4)]})},{id:"roof",title:"Set the roof slabs",elements:$f(s,t,2.7,2,"flat")}]}},house2:{title:"Two-storey house",W:9,D:8,pitDepth:.5,concrete:14,wallMat:"plasterWarm",roofMat:"roofGrey",pay:15e3,phases(){let s=this.W,t=this.D,e=Hn(s,t,{frontSplit:1,backSplit:1,front:(n,r)=>[pe(r*.2),js(r*.5),pe(r*.8)],back:(n,r)=>[pe(r*.3,1.8),pe(r*.72)],side:()=>[pe(3.75,1.2)]}),i=Hn(s,t,{frontSplit:1,backSplit:1,y:2.7+.22,tag:"wall2",front:(n,r)=>[pe(r*.2),pe(r*.5,1),pe(r*.8)],back:(n,r)=>[pe(r*.3),pe(r*.72)],side:()=>[pe(3.75,1)]});return[{id:"walls",title:"Set the ground-floor walls",elements:e},{id:"floor",title:"Set the floor slabs",elements:Kf(s,t,2.7,2)},{id:"walls2",title:"Set the upper walls",elements:i},{id:"roof",title:"Set the roof",elements:Hl(s,t,2*2.7+.22,2.3,.45,"roofGrey")}]}},cottage:{title:"Cottage",W:8,D:7,pitDepth:.5,concrete:11,wallMat:"plasterWarm",roofMat:"roofRed",pay:9500,phases(){let s=this.W,t=this.D;return[{id:"walls",title:"Set the wall panels",elements:Hn(s,t,{front:(i,n)=>i===1?[js(n*.4)]:[pe(n*.5,1.6)],back:(i,n)=>[pe(n*.5)],side:()=>[pe(3.25,1.2)]})},{id:"roof",title:"Set the roof",elements:Hl(s,t,2.7,2.4,.4,"roofRed")}]}},workshop:{title:"Workshop",W:13,D:9,pitDepth:.5,concrete:18,wallMat:"plasterGrey",roofMat:"roofFlat",pay:16e3,phases(){let s=this.W,t=this.D;return[{id:"walls",title:"Set the wall panels",elements:Hn(s,t,{front:(i,n)=>i===0?[$h(n*.5,3.6,2.4)]:[js(n*.25),pe(n*.65,2.4)],back:(i,n)=>[pe(n*.3,2,.8,1.5),pe(n*.72,2,.8,1.5)],side:()=>[pe(2.5,1.6,.8,1.5),pe(6,1.6,.8,1.5)]})},{id:"roof",title:"Set the roof slabs",elements:$f(s,t,2.7,3,"flat")}]}},villa:{title:"Villa",W:11,D:9,pitDepth:.5,concrete:18,wallMat:"plaster",roofMat:"roofGrey",pay:22e3,phases(){let s=this.W,t=this.D,e=Hn(s,t,{front:(n,r)=>n===0?[pe(r*.35,1.8),js(r*.8)]:[pe(r*.5,2.4)],back:(n,r)=>[pe(r*.5,2)],side:()=>[pe(2.4,1.2),pe(6,1.2)]}),i=Hn(s,t,{y:2.7+.22,tag:"wall2",front:(n,r)=>[pe(r*.3,1.2),pe(r*.72,1.2)],back:(n,r)=>[pe(r*.5,1.6)],side:()=>[pe(4.25,1.4)]});return[{id:"walls",title:"Set the ground-floor walls",elements:e},{id:"floor",title:"Set the floor slabs",elements:Kf(s,t,2.7,2)},{id:"walls2",title:"Set the upper walls",elements:i},{id:"roof",title:"Set the roof",elements:Hl(s,t,2*2.7+.22,2.6,.5,"roofGrey")}]}}};function jf(s){let t=Ot();return t[s]||t.plaster}function b_(s,t){let e=Ot(),i=new lt,{len:n,h:r,t:o}=s,a=jf(t),l=(s.openings||[]).map(([u,f,d,p,x])=>({x0:u-f/2-n/2,x1:u+f/2-n/2,b:p,top:p+d,type:x,w:f,oh:d})).sort((u,f)=>u.x0-f.x0),c=-n/2,h=(u,f,d,p)=>{f-u<.01||p-d<.01||O(f-u,p-d,o,a,i,(u+f)/2,(d+p)/2,0)};for(let u of l)h(c,u.x0,0,r),h(u.x0,u.x1,0,u.b),h(u.x0,u.x1,u.top,r),c=u.x1;h(c,n/2,0,r),O(n+.01,.28,.03,e.concreteDark,i,0,.14,o/2+.012).castShadow=!1;for(let u of l){let f=(u.x0+u.x1)/2,d=(u.b+u.top)/2;if(u.type==="window"){let p=o/2-.05,x=.07;O(u.w,x,.1,e.frameWhite,i,f,u.b+x/2,p),O(u.w,x,.1,e.frameWhite,i,f,u.top-x/2,p),O(x,u.oh,.1,e.frameWhite,i,u.x0+x/2,d,p),O(x,u.oh,.1,e.frameWhite,i,u.x1-x/2,d,p),u.w>1.3&&O(x*.8,u.oh,.08,e.frameWhite,i,f,d,p),O(u.w-.1,u.oh-.1,.03,e.windowGlass,i,f,d,p-.01).castShadow=!1,O(u.w+.12,.05,.16,e.concrete,i,f,u.b-.03,o/2+.03)}else if(u.type==="door")O(u.w,u.oh,.06,e.door,i,f,u.oh/2,o/2-.08),O(.06,u.oh,.12,e.frameWhite,i,u.x0,u.oh/2,o/2-.06),O(.06,u.oh,.12,e.frameWhite,i,u.x1,u.oh/2,o/2-.06),O(.12,.03,.05,e.steel,i,u.x1-.18,1,o/2-.02),O(.3,.35,.05,e.windowGlass,i,f,u.oh-.45,o/2-.045);else if(u.type==="garage"){let p=new Qt({color:14211804,roughness:.5,metalness:.3});O(u.w,u.oh,.05,p,i,f,u.oh/2,o/2-.08);for(let x=1;x<5;x++)O(u.w,.03,.06,e.paintGrey,i,f,u.oh*x/5,o/2-.05).castShadow=!1}}for(let u of[-.25,.25])O(.08,.14,.08,e.steelDark,i,u*n,r+.07,0);return ne(i),{group:i,lift:new R(0,r+.15,0),feet:[[-n/2+.15,0],[n/2-.15,0],[0,0]],half:[n/2,o/2],top:r,rigging:[[-.25*n,r+.14,0],[.25*n,r+.14,0]]}}function S_(s,t){let e=Ot(),i=new lt,{W:n,D:r,rise:o,ov:a}=s,l=e[s.style]||e.roofRed,c=jf(t),h=r/2,u=Math.atan2(o,h),f=Math.hypot(h+a,a*o/h+o),d=O(n+.7,.18,f,l,i,0,0,0),p=-r/4,x=o+.1,m=r/4+a,g=-(a*o)/h+.1;d.position.set(0,(x+g)/2,(p+m)/2),d.rotation.x=u;let y=O(n+.6,.04,f-.1,e.woodDark,i,0,0,0);y.position.copy(d.position).add(new R(0,-.11/Math.cos(u),0)),y.rotation.x=u;let M=new ji;M.moveTo(-r/4,0),M.lineTo(r/4,0),M.lineTo(-r/4,o),M.closePath();let _=new yn(M,{depth:.24,bevelEnabled:!1});_.rotateY(-Math.PI/2);for(let S of[-1,1]){let v=Vt(_,c,i,S*(n/2-.24/2)+.24/2,0,0);v.position.x=S>0?n/2:-n/2+.24}if(s.side==="front"){let S=O(n+.75,.16,.32,e.roofGrey,i,0,o+.2,-r/4);S.rotation.x=Math.PI/4}let b=new $t(new Be(.07,.07,n+.7,8,1,!0,0,Math.PI),e.paintGrey);b.rotation.z=Math.PI/2,b.rotation.x=Math.PI,b.position.set(0,g-.05,m+.06),i.add(b);for(let S of[-.3,.3])O(.08,.12,.08,e.steelDark,i,S*n,(x+g)/2+.16,(p+m)/2);return ne(i),{group:i,lift:new R(0,(x+g)/2+.3,(p+m)/2),feet:[[-n/2+.2,-r/4+.2],[n/2-.2,-r/4+.2],[-n/2+.2,r/4-.2],[n/2-.2,r/4-.2]],half:[n/2,r/4],top:o,rigging:[[-.3*n,(x+g)/2+.2,(p+m)/2],[.3*n,(x+g)/2+.2,(p+m)/2]]}}function w_(s){let t=Ot(),e=new lt,i=s.kind==="floor",n=i?.22:.26,r=s.W,o=s.D;if(O(r-.02,n,o,i?t.concrete:t.concreteDark,e,0,n/2,0),!i){O(r-.02,.04,o,t.roofFlat,e,0,n+.02,0).castShadow=!1;for(let c of[-1,1])O(r,.3,.16,t.concreteDark,e,0,n+.15,c*(o/2-.08));s.first&&O(.16,.3,o,t.concreteDark,e,r/2-.08,n+.15,0),s.last&&O(.16,.3,o,t.concreteDark,e,-r/2+.08,n+.15,0)}for(let[c,h]of[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]])O(.08,.12,.08,t.steelDark,e,c*r,n+.06,h*o);ne(e);let a=r/2-.3,l=o/2-.3;return{group:e,lift:new R(0,n+.15,0),feet:[[-a,-l],[a,-l],[-a,l],[a,l]],half:[r/2,o/2],top:n,rigging:[[-.3*r,n+.12,-.3*o],[.3*r,n+.12,-.3*o],[-.3*r,n+.12,.3*o],[.3*r,n+.12,.3*o]]}}function Qf(s,t){return s.kind==="wall"||s.kind==="wall2"?b_(s,t.wallMat):s.roof==="gable"?S_(s,t.wallMat):w_(s)}var Vl=class{constructor(t,e,i){this.game=t,this.def=e,this.index=i,this.id=e.id,this.design=Jf[e.design],this.state="locked",this.phaseIndex=-1,this.phases=this.design.phases();let n=t.world.terrain;this.lotLevel=n.h0[n.idx(Math.round(n.gi(e.x)),Math.round(n.gi(e.z)))],this.pitDepth=this.design.pitDepth,this.slabTop=this.lotLevel+.15,this.yaw=e.yaw,this.cos=Math.cos(e.yaw),this.sin=Math.sin(e.yaw);let r=Math.abs(this.sin)>.7,o=this.design.W,a=this.design.D;this.pit={hx:(r?a:o)/2,hz:(r?o:a)/2},this.lot=cs(e),this.pitVolume=o*a*this.pitDepth,this.spoilTarget=Math.round(this.pitVolume*.5),this.spoil=0,this.dug=0,this.poured=0,this.pourTarget=this.design.concrete,this.wasted=0,this.group=new lt,t.scene.add(this.group),this.elements=[],this.placedSupports=[],this.cureTimer=0,this.finishTimer=0,this._tmp=new R}toWorld(t,e){return{x:this.def.x+t*this.cos+e*this.sin,z:this.def.z-t*this.sin+e*this.cos}}toLocal(t,e){let i=t-this.def.x,n=e-this.def.z;return{x:i*this.cos-n*this.sin,z:i*this.sin+n*this.cos}}inPit(t,e,i=0){return Math.abs(t-this.def.x)<=this.pit.hx+i&&Math.abs(e-this.def.z)<=this.pit.hz+i}inLot(t,e,i=0){return Math.abs(t-this.def.x)<=this.lot.hx+i&&Math.abs(e-this.def.z)<=this.lot.hz+i}measurePit(){let t=this.game.world.terrain,e=0,i=0,n=this.pitDepth;return t.forRect(this.def.x-this.pit.hx,this.def.z-this.pit.hz,this.def.x+this.pit.hx,this.def.z+this.pit.hz,r=>{e+=J((t.h0[r]-t.h[r])/n,0,1),i++}),this.dug=i?e/i:0,this.dug}setOverlay(t){let e=this.game.world.terrainMaterial.userData;t?(e.uPit.value.set(this.def.x-this.pit.hx,this.def.z-this.pit.hz,this.def.x+this.pit.hx,this.def.z+this.pit.hz),e.uPitY.value=this.lotLevel-this.pitDepth,e.uPitOn.value=1):e.uPitOn.value=0}startDig(){this.state="dig",this.setOverlay(!0),this.buildStringLines()}buildStringLines(){let t=Ot(),e=this.game.world.terrain,i=new lt,n=1.6,r=this.pit.hx,o=this.pit.hz,a=this.def.x,l=this.def.z,c=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let[d,p]of c)for(let x of["x","z"]){let m=Vf(),g=a+d*(r+(x==="x"?0:n)),y=l+p*(o+(x==="z"?0:n));m.position.set(g,e.h0[e.idx(Math.round(e.gi(g)),Math.round(e.gi(y)))],y),m.rotation.y=x==="x"?0:Math.PI/2,i.add(m)}let h=new ti({color:16732064}),u=this.lotLevel+.86,f=(d,p,x,m)=>{let g=Math.hypot(x-d,m-p),y=new $t(new We(.018,.018,g),h);y.position.set((d+x)/2,u,(p+m)/2),y.rotation.y=Math.atan2(x-d,m-p),i.add(y)};f(a-r-n,l-o,a+r+n,l-o),f(a-r-n,l+o,a+r+n,l+o),f(a-r,l-o-n,a-r,l+o+n),f(a+r,l-o-n,a+r,l+o+n),ne(i),this.group.add(i),this.strings=i}startPour(){this.state="pour",this.setOverlay(!1),this.strings&&(this.group.remove(this.strings),this.strings=null);let t=this.game.world.terrain,e=this.lotLevel-this.pitDepth,i=this.def.x-this.pit.hx,n=this.def.x+this.pit.hx,r=this.def.z-this.pit.hz,o=this.def.z+this.pit.hz;t.levelRect(i-.01,r-.01,n+.01,o+.01,m=>{t.h[m]=e,t.mat[m]=zt.GRAVEL}),this.floorY=e;let a=Ot(),l=new lt,c=this.pit.hx,h=this.pit.hz,u=this.slabTop-e+.12,f=(m,g,y,M)=>O(m,u,g,a.plywood,l,y,e+u/2,M);f(c*2+.1,.05,this.def.x,this.def.z-h-.025),f(c*2+.1,.05,this.def.x,this.def.z+h+.025),f(.05,h*2,this.def.x-c-.025,this.def.z),f(.05,h*2,this.def.x+c+.025,this.def.z);for(let m=-c;m<=c+.01;m+=1.5)for(let g of[-1,1])O(.06,u+.2,.06,a.wood,l,this.def.x+m,e+(u+.2)/2,this.def.z+g*(h+.09));let d=new lt,p=e+(this.slabTop-e)*.55;for(let m=-c+.25;m<c;m+=.4)O(.025,.025,h*2-.2,a.rebar,d,this.def.x+m,p,this.def.z).castShadow=!1;for(let m=-h+.25;m<h;m+=.4)O(c*2-.2,.025,.025,a.rebar,d,this.def.x,p+.03,this.def.z+m).castShadow=!1;ne(d),l.add(d),ne(l),this.group.add(l),this.formwork=l;let x=new We(c*2-.02,1,h*2-.02);x.translate(0,.5,0),this.concrete=Vt(x,a.concreteWet,this.group,this.def.x,e,this.def.z),this.concrete.scale.y=.001,this.concrete.visible=!1,this.game.dirt.receivers.add(this)}catchPacket(t){if(this.state!=="pour"||t.mat!=="concrete"||!this.inPit(t.x,t.z,-.05))return!1;let e=this.concreteSurface();return t.y>e+.2?!1:(this.poured+=t.vol,this.game.onPoured?.(this,t.vol),Math.random()<.3&&this.game.dirt.puff(t.x,e,t.z,1,.9,[.62,.62,.6],.25,.2),!0)}concreteSurface(){let t=J(this.poured/this.pourTarget,0,1);return this.floorY+(this.slabTop-this.floorY)*t}updatePour(t){let e=J(this.poured/this.pourTarget,0,1);this.concrete&&(this.concrete.visible=e>.002,this.concrete.scale.y=Math.max(.001,(this.slabTop-this.floorY)*e))}startCure(){this.state="cure",this.cureTimer=0,this.game.dirt.receivers.delete(this)}finishSlab(){let t=Ot();this.formwork&&(this.group.remove(this.formwork),this.formwork=null),this.concrete&&(this.concrete.material=t.concrete);let e=this.game.world.terrain,i=this.def.x-this.pit.hx,n=this.def.x+this.pit.hx,r=this.def.z-this.pit.hz,o=this.def.z+this.pit.hz;e.levelRect(i+.01,r+.01,n-.01,o-.01,a=>{e.h[a]=this.slabTop-.02,e.floor[a]=this.slabTop-.02,e.hard[a]=1,e.mat[a]=zt.BASE}),e.levelRect(i-1.5,r-1.5,n+1.5,o+1.5,(a,l,c)=>{this.inPit(l,c,-.02)||e.h[a]<e.h0[a]-.05&&(e.h[a]=e.h0[a])}),this.slabSupport={x:this.def.x,z:this.def.z,hx:this.pit.hx,hz:this.pit.hz,yaw:0,top:this.slabTop}}startElements(t){this.phaseIndex=t;let e=this.phases[t];this.state=e.id;let i=this.design.W,n=e.elements.length,r=Xe(this.index*31+t),o=Ot();this.laydown&&this.group.remove(this.laydown);let a=new lt;this.group.add(a),this.laydown=a;let l=-(i/2+1),c=-(this.def.lotW/2-.4),h=e.elements.filter(x=>x.kind==="wall"||x.kind==="wall2").length,u=Math.min(.85,(l-c-.5)/Math.max(1,h-1)),f=0,d=0;e.elements.forEach((x,m)=>{let g=Qf(x,this.design),y={e:x,built:g,state:"laydown",obj:g.group,yaw:0,pos:new R,placedPos:null},M=this.toWorld(x.pos[0],x.pos[2]);y.slot={x:M.x,z:M.z,y:this.slabTop+x.pos[1],yaw:this.yaw+x.yaw};let _=x.kind==="roof"||x.kind==="floor",b;if(_&&x.roof==="gable"){let C=d%2?1:-1;b=this.toWorld(C*((l+c)/-2+.3),0),y.stack=0,d++}else _?(b=this.toWorld((l+c)/2-.3,d%2*.25-.12),y.stack=d++):(b=this.toWorld(l-.35-f*u,0),f++);let v=this.game.world.terrain.heightAt(b.x,b.z);if(y.pos.set(b.x,v+.16+(_?y.stack*.45+.3:0),b.z),y.yaw=this.yaw+Math.PI/2+(r()-.5)*.02,y.obj.position.copy(y.pos),y.obj.rotation.y=y.yaw,this.group.add(y.obj),!_||y.stack===0)for(let C of[-1,1]){let A=_?.45:.15,L=O(_?2.4:.6,A,.16,o.wood,a,0,0,0),U=_?(x.W||3)*.3:(x.len||3)*.3;L.position.set(y.pos.x+Math.cos(y.yaw)*C*U,v+A/2,y.pos.z-Math.sin(y.yaw)*C*U),L.rotation.y=y.yaw}let w=y.obj.clone(!0);w.traverse(C=>{C.isMesh&&(C.material=o.ghost,C.castShadow=!1,C.receiveShadow=!1)}),w.position.set(y.slot.x,y.slot.y,y.slot.z),w.rotation.y=y.slot.yaw,w.visible=!1,this.group.add(w),y.ghost=w,this.elements.push(y),this.addCollider(y)});let p=this.toWorld((l+c)/2,0);this.laydownCentre=p,this.game.dirt.puff(p.x,this.lotLevel+.3,p.z,8,2.5,[.6,.55,.48],.4,.5)}activeElements(){let t=this.phases[this.phaseIndex];return t?this.elements.filter(e=>t.elements.includes(e.e)):[]}remaining(){return this.activeElements().filter(t=>t.state!=="placed").length}supportAt(t,e,i=null){let r=this.game.world.terrain.heightAt(t,e);for(let o of this.placedSupports){if(o.el===i)continue;let a=t-o.x,l=e-o.z,c=Math.cos(o.yaw),h=Math.sin(o.yaw),u=a*c-l*h,f=a*h+l*c;Math.abs(u)<=o.hx&&Math.abs(f)<=o.hz&&o.top>r&&(r=o.top)}return r}checkSlot(t){let e=t.slot,i=Math.hypot(t.pos.x-e.x,t.pos.z-e.z),n=Math.abs(bn(t.yaw,e.yaw));(t.e.kind==="floor"||t.e.roof==="flat")&&(n=Math.min(n,Math.abs(Math.PI-n)));let r=Math.abs(t.pos.y-e.y);return{dist:i,dyaw:n,dy:r,ok:i<.7&&n<.22&&r<.45,perfect:i<.22&&n<.07}}addCollider(t){if(t.e.kind!=="wall"&&t.e.kind!=="wall2")return;this.removeCollider(t);let e=t.built;t.collider={box:!0,x:t.pos.x,z:t.pos.z,hx:e.half[0],hz:e.half[1]+.04,yaw:t.yaw,top:t.pos.y+e.top},this.game.world.colliders.push(t.collider)}removeCollider(t){if(!t.collider)return;let e=this.game.world.colliders,i=e.indexOf(t.collider);i>=0&&e.splice(i,1),t.collider=null}place(t,e){t.state="placed",t.pos.set(t.slot.x,t.slot.y,t.slot.z),t.yaw=t.slot.yaw,t.obj.position.copy(t.pos),t.obj.rotation.y=t.yaw,t.ghost.visible=!1,t.perfect=e;let i=t.built;this.placedSupports.push({el:t,x:t.slot.x,z:t.slot.z,hx:i.half[0],hz:i.half[1],yaw:t.slot.yaw,top:t.slot.y+i.top}),this.addCollider(t)}startFinish(){this.state="finish",this.finishTimer=0,this.finishSteps=0,this.laydown&&(this.group.remove(this.laydown),this.laydown=null)}updateFinish(t){this.finishTimer+=t;let e=this.game.world.terrain;return this.finishSteps===0&&this.finishTimer>.5&&(this.finishSteps=1,e.levelRect(this.def.x-this.lot.hx,this.def.z-this.lot.hz,this.def.x+this.lot.hx,this.def.z+this.lot.hz,(i,n,r)=>{this.inPit(n,r,.02)||(e.h[i]=e.h0[i],e.mat[i]=zt.GRASS)}),this.addGarden(),this.game.dirt.puff(this.def.x,this.slabTop+1,this.def.z,14,3.5,[.85,.85,.8],.35,.8)),this.finishTimer>2.2}addGarden(){let t=Ot(),e=new lt,i=Xe(this.index*7+3),n=this.game.world.terrain,r=this.design.D;for(let l=r/2+.4;l<this.def.lotD/2+.3;l+=.62){let c=this.toWorld(0,l),h=O(1.1,.06,.55,t.concrete,e,c.x,n.heightAt(c.x,c.z)+.03,c.z);h.rotation.y=this.yaw}let o=t.leafDark;for(let l=0;l<14;l++){let c=i()<.5?-1:1,h=(i()-.5)*(this.design.D+4),u=c*(this.design.W/2+1.5+i()*2),f=this.toWorld(u,h),d=.5+i()*.5,p=Vt(new Vi(d,1),i()<.5?t.leaf:o,e,f.x,n.heightAt(f.x,f.z)+d*.6,f.z);p.scale.y=.8}let a=this.toWorld(1.2,this.design.D/2+4.5);O(.08,1,.08,t.steelDark,e,a.x,n.heightAt(a.x,a.z)+.5,a.z),O(.25,.22,.4,t.paintRed,e,a.x,n.heightAt(a.x,a.z)+1.05,a.z).rotation.y=this.yaw,ne(e),this.group.add(e),this.garden=e}serialize(){return{st:this.state,ph:this.state==="delivery"?this.pendingPhase:this.phaseIndex,sp:+this.spoil.toFixed(2),po:+this.poured.toFixed(2),el:this.elements.map(t=>t.state==="placed"?1:0),pf:this.elements.map(t=>t.perfect?1:0)}}};var ao={spoilPerM3:45,pitDone:1500,slabDone:1800,element:300,perfect:200},Wl=class{constructor(t){this.game=t,this.plots=Sn.map((e,i)=>new Vl(t,e,i)),this.current=0,this.money=0,this.earned=0,this.stats={dug:0,hauled:0,poured:0,lifted:0,perfect:0,built:0},this.cycle=0,this.notifiedWaste=!1,this._measureT=0}get plot(){return this.plots[this.current]||null}start(){let t=this.plot;t&&t.state==="locked"&&t.startDig()}plotNear(t,e){for(let i of this.plots)if(i.inLot(t,e,6))return i;return null}inSpoilYard(t,e){let i=Ie.spoil;return Math.abs(t-i.x)<i.w/2&&Math.abs(e-i.z)<i.d/2}onDeposit(t,e,i){if(this.inSpoilYard(t,e)){let n=this.plot;n&&n.state==="dig"&&(n.spoil+=i),this.stats.hauled+=i,this._spoilPay=(this._spoilPay||0)+i*ao.spoilPerM3,this._spoilVol=(this._spoilVol||0)+i,this._spoilT=.6}}onDug(t){this.stats.dug+=t}onPoured(t,e){this.stats.poured+=e}onConcreteWasted(t){!this.notifiedWaste&&t>0&&(this.notifiedWaste=!0,this.game.hint("Concrete is landing outside the formwork - aim the chute with Q / E."))}pickupCandidate(t){let e=null,i=3;for(let n of this.plots)for(let r of n.elements){if(r.state!=="laydown"&&r.state!=="free"||n.phases[n.phaseIndex]&&!n.phases[n.phaseIndex].elements.includes(r.e))continue;let o=Math.cos(r.yaw),a=Math.sin(r.yaw),l=r.built.lift,c=r.pos.x+l.x*o+l.z*a,h=r.pos.y+l.y,u=r.pos.z-l.x*a+l.z*o,f=Math.hypot(t.x-c,t.z-u),d=t.y-h;if(d<-.6||d>3.2||f>1.6)continue;let p=Math.hypot(f,d*.6);p<i&&(i=p,e=r,r.plot=n)}return e}onHook(t){let e=t.plot;if(e&&e.removeCollider(t),e)for(let i of e.elements)i!==t&&i.ghost&&i.state!=="placed"&&(i.ghost.visible=!1);t.ghost&&(t.ghost.visible=!0),this.game.audio?.play("uiTick",{volume:.5})}onRelease(t){let e=t.plot;if(!e){t.state="free";return}let i=e.checkSlot(t);if(i.ok){e.place(t,i.perfect),this.stats.lifted++;let n=ao.element;i.perfect&&(n+=ao.perfect,this.stats.perfect++),this.pay(n,i.perfect?"Perfect fit!":"Element set",t.pos),this.game.audio?.play(i.perfect?"perfect":"placed",{volume:.8}),this.game.audio?.play("panelDown",{pos:t.pos,volume:.9}),this.game.rig.shake=.3}else t.state="free",e.addCollider(t),t.ghost&&(t.ghost.visible=!1),i.dist<2.5&&this.game.hint(i.dyaw>.22?"Not quite - turn the load with Q / E to match the blue outline.":"Not quite - line it up with the blue outline.")}payMultiplier(){return 1+.25*(this.cycle||0)}pay(t,e,i=null){t=Math.round(t*this.payMultiplier()),this.money+=t,this.earned+=t,this.game.hud?.toast("+"+nn(t),e,"money"),this.game.audio?.play("cash",{volume:.6}),this.game.save?.mark()}update(t){let e=this.plot;if(this._spoilT>0&&(this._spoilT-=t,this._spoilT<=0&&this._spoilPay>0&&(this.pay(this._spoilPay,(this._spoilVol||0).toFixed(1)+" m\xB3 of spoil delivered"),this._spoilPay=0,this._spoilVol=0)),!!e)switch(e.state){case"dig":{this._measureT-=t,this._measureT<=0&&(this._measureT=.25,e.measurePit()),e.dug>=.9&&e.spoil>=e.spoilTarget-.05&&(this.pay(ao.pitDone,"Foundation pit finished"),e.startPour(),this.game.hud?.banner("Pit done!","The crew levelled the floor and set up the formwork. Bring concrete from the plant."),this.game.audio?.play("stageDone",{volume:.8}),this.game.save?.mark(!0));break}case"pour":e.updatePour(t),e.poured>=e.pourTarget&&(e.startCure(),this.game.audio?.play("stageDone",{volume:.8}));break;case"cure":e.cureTimer+=t,e.updatePour(t),e.cureTimer>2.5&&(e.finishSlab(),this.pay(ao.slabDone,"Slab poured"),this.requestDelivery(e,0),this.game.save?.mark(!0));break;case"delivery":break;case"finish":e.updateFinish(t)&&this.completePlot(e);break;case"done":case"locked":break;default:e.remaining()===0&&(e.phaseIndex+1<e.phases.length?(this.requestDelivery(e,e.phaseIndex+1),this.game.audio?.play("stageDone",{volume:.8})):(e.startFinish(),this.game.audio?.play("stageDone",{volume:.8})),this.game.save?.mark(!0))}}requestDelivery(t,e){t.state="delivery",t.pendingPhase=e;let i=t.phases[e].title.toLowerCase().replace("set the ","");this.game.hud?.banner("Delivery on its way","The supplier is bringing the "+i+".",3.5);let n=()=>{t.startElements(e),this.game.hud?.banner("Delivery!","The "+i+" have arrived. Set them with the crane."),this.game.save?.mark(!0)};this.game.delivery?this.game.delivery.dispatch(t,n):n()}completePlot(t){t.state="done",this.stats.built++;let e=t.design.pay;this.pay(e,t.def.name+" handed over"),this.game.onPlotComplete?.(t,e),this.current++,this.current>=this.plots.length?this.current=this.plots.length:this.plot.startDig(),this.game.save?.mark(!0)}objectives(){let t=this.plot;if(!t)return{title:"Valley complete!",sub:"Every plot is built. Thanks for the hard work!",items:[]};let e=[],i="Plot "+t.id+" \xB7 "+t.def.name,n="";switch(t.state){case"dig":n="Dig the foundation pit and haul the spoil away",e.push({text:"Dig the pit (orange area)",progress:J(t.dug/.9,0,1),label:Math.round(J(t.dug/.9,0,1)*100)+"%"}),e.push({text:"Haul spoil to the Spoil Yard",progress:J(t.spoil/t.spoilTarget,0,1),label:t.spoil.toFixed(1)+" / "+t.spoilTarget+" m\xB3"});break;case"pour":n="Load concrete at the plant and pour the slab",e.push({text:"Pour the slab",progress:J(t.poured/t.pourTarget,0,1),label:t.poured.toFixed(1)+" / "+t.pourTarget+" m\xB3"});break;case"delivery":n="The prefab elements are on their way\u2026",e.push({text:"Delivery truck",progress:this.game.delivery?this.game.delivery.progress():1,label:""});break;case"cure":n="The slab is curing\u2026",e.push({text:"Curing",progress:J(t.cureTimer/2.5,0,1),label:""});break;case"finish":n="The finishing crew is at work\u2026",e.push({text:"Finishing",progress:J(t.finishTimer/2.2,0,1),label:""});break;default:{let r=t.phases[t.phaseIndex];if(r){n=r.title+" with the crane";let o=t.activeElements(),a=o.filter(l=>l.state==="placed").length;e.push({text:r.title,progress:a/o.length,label:a+" / "+o.length})}}}return{title:i,sub:n,items:e}}waypoint(){let t=this.plot,e=this.game;if(!t)return null;let i=e.active;if(t.state==="dig")return i&&i.type==="truck"&&i.heap.volume()>4?{x:Ie.spoil.x,z:Ie.spoil.z,label:"Spoil Yard"}:{x:t.def.x,z:t.def.z,label:"Pit"};if(t.state==="pour")return i&&i.type==="mixer"&&i.load<.5?{x:50,z:44,label:"Concrete Plant"}:{x:t.def.x,z:t.def.z,label:"Formwork"};if(t.state==="cure"||t.state==="finish")return null;if(t.state==="delivery"){let r=this.game.delivery;return r&&r.root.visible?{x:r.pos.x,z:r.pos.z,label:"Delivery"}:null}if(!i||i.type!=="crane")return{x:t.def.x,z:t.def.z,label:t.def.name};if(i.load)return{x:i.load.slot.x,z:i.load.slot.z,y:i.load.slot.y,label:"Target"};let n=t.activeElements().find(r=>r.state!=="placed");return n?{x:n.pos.x,z:n.pos.z,y:n.pos.y+n.built.lift.y,label:"Next element"}:null}serialize(){return{cur:this.current,money:this.money,earned:this.earned,stats:this.stats,cycle:this.cycle,plots:this.plots.map(t=>t.serialize())}}restore(t){t&&(this.money=t.money||0,this.earned=t.earned||0,this.stats=Object.assign(this.stats,t.stats||{}),this.current=t.cur||0,this.cycle=t.cycle||0,(t.plots||[]).forEach((e,i)=>{let n=this.plots[i];if(!n||!e)return;n.spoil=e.sp||0,n.poured=e.po||0;let r=e.st;r==="done"?this.fastForward(n,e,!0):r==="dig"?n.startDig():r==="pour"||r==="cure"?(n.startPour(),n.updatePour(0)):r&&r!=="locked"&&this.fastForward(n,e,!1)}))}fastForward(t,e,i){let n=t.spoil;t.startPour(),t.poured=t.pourTarget,t.updatePour(0),t.finishSlab(),t.spoil=n;let r=i?t.phases.length:Math.max(0,e.ph),o=e.el||[],a=0;for(let l=0;l<=Math.min(r,t.phases.length-1);l++){t.startElements(l);for(let c of t.activeElements())(i||l<r||o[a])&&t.place(c,!!(e.pf&&e.pf[a])),a++;if(l===r&&!i)break}i&&(t.startFinish(),t.finishTimer=.6,t.updateFinish(0),t.state="done")}};var Xl=class{constructor(t){this.game=t,this.done=new Set,this.off=!1,this.current=null,this.el=null,this.timer=0}steps(){let t=this.game,e=t.excavator,i=t.truck,n=t.mixer,r=t.crane,o=t.jobs.plot,a=t.touch,l=o?o.state:"none",c=o&&!["dig","pour","cure","finish","done","locked"].includes(l),h=Math.hypot(i.pos.x-66,i.pos.z+62)<30;return[{id:"walk",when:l==="dig"&&!t.active,done:()=>t.active===e,text:a?"Walk to the yellow excavator with the left stick and tap GET IN.":"Walk to the excavator (W A S D) and press <kbd>F</kbd> to climb in."},{id:"digmode",when:l==="dig"&&t.active===e&&e.mode==="drive",done:()=>e.mode==="dig",text:a?"Tap DIG to switch the controls to digging.":"Press <kbd>Tab</kbd> to switch to DIG mode."},{id:"lower",when:l==="dig"&&t.active===e&&e.mode==="dig",done:()=>e.fill>.25||i.load()>.5,text:a?"Left stick: arm up/down and swing. Right stick: reach and bucket. Drag the open bucket through the orange area.":"<kbd>S</kbd> lowers the arm, <kbd>\u2191</kbd><kbd>\u2193</kbd> reach out and pull in. Pull the bucket through the <b>orange</b> area."},{id:"scoop",when:l==="dig"&&t.active===e&&e.mode==="dig",done:()=>e.fill>.75||i.load()>.5,text:a?"Push the right stick left to curl the bucket and scoop.":"<kbd>\u2190</kbd> curls the bucket to scoop. Fill it up!"},{id:"dump",when:l==="dig"&&t.active===e&&e.fill>.3,done:()=>i.load()>.4,text:a?"Raise the arm, swing over the truck body and push the right stick right to dump.":"Raise with <kbd>W</kbd>, swing with <kbd>A</kbd> <kbd>D</kbd> over the truck body, dump with <kbd>\u2192</kbd>."},{id:"fill",when:l==="dig"&&i.load()>.4,done:()=>i.load()>6||t.active===i,text:a?"Keep loading. When the truck is full, tap the truck button at the bottom.":"Keep loading! When the truck is full, press <kbd>2</kbd> to jump into it."},{id:"haul",when:l==="dig"&&t.active===i&&i.load()>1,done:()=>h,text:"Drive to the <b>Spoil Yard</b> - follow the blue marker."},{id:"tip",when:l==="dig"&&t.active===i&&h,done:()=>o.spoil>.5,text:a?"Back up to the edge of the pit and push the right stick up to tip.":"Back up to the pit edge and hold <kbd>\u2191</kbd> to tip the body. <kbd>\u2193</kbd> lowers it again."},{id:"repeat",when:l==="dig"&&o.spoil>.5,done:()=>l!=="dig",text:"Dig until the pit bar is full and haul enough spoil. Then the crew sets up the formwork."},{id:"mixer",when:l==="pour"&&t.active!==n&&n.load<1,done:()=>t.active===n,text:a?"Tap the mixer button to take the concrete mixer.":"Press <kbd>3</kbd> to take the concrete mixer."},{id:"load",when:l==="pour"&&t.active===n&&n.load<1,done:()=>n.load>1.5,text:"Drive to the <b>Concrete Plant</b> and stop with the back of the truck under the chute."},{id:"pour",when:l==="pour"&&t.active===n&&n.load>1.5,done:()=>o.poured>1,text:a?"Back up to the formwork. Right stick up pours, left/right swings the chute - the blue ring shows where it lands.":"Back up to the formwork. Hold <kbd>\u2191</kbd> to pour, <kbd>Q</kbd> <kbd>E</kbd> aim the chute (the blue ring shows where it lands)."},{id:"crane",when:c&&t.active!==r,done:()=>t.active===r,text:a?"Tap the crane button and drive it next to the building.":"Press <kbd>4</kbd> for the crane and park it next to the building."},{id:"setup",when:c&&t.active===r&&r.mode==="drive",done:()=>r.mode==="work",text:a?"Tap SETUP to lower the outriggers.":"Press <kbd>Tab</kbd> to lower the outriggers."},{id:"hook",when:c&&t.active===r&&r.mode==="work"&&!r.load,done:()=>!!r.load,text:a?"Move the hook over a panel with the left stick, lower it with the right stick, then tap HOOK.":r.controlScheme==="simple"?"<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> move the hook, <kbd>\u2191</kbd><kbd>\u2193</kbd> hoist. Lower it onto a panel's lugs and press <kbd>Space</kbd>.":"Slew <kbd>A</kbd><kbd>D</kbd>, boom <kbd>W</kbd><kbd>S</kbd>, telescope <kbd>\u2190</kbd><kbd>\u2192</kbd>, hoist <kbd>\u2191</kbd><kbd>\u2193</kbd>. Hook on over the lugs with <kbd>Space</kbd>."},{id:"place",when:c&&t.active===r&&!!r.load,done:()=>t.jobs.stats.lifted>0,text:a?"Lift it to the blue outline, turn it with \u27F2 \u27F3, lower until it sits, then tap HOOK.":"Lift it to the <b>blue outline</b>, turn it with <kbd>Q</kbd> <kbd>E</kbd>, lower until it sits (it turns green) and press <kbd>Space</kbd>."}]}ensureEl(){if(this.el)return;let t=document.createElement("div");t.className="coach",t.innerHTML='<div class="coach-ic">!</div><div class="coach-t"></div><button class="coach-x" title="Hide tips">\u2715</button>',document.getElementById("ui").appendChild(t),t.querySelector(".coach-x").addEventListener("pointerdown",e=>{e.stopPropagation(),this.off=!0,this.hide(),this.game.audio?.play("uiClose")}),this.el=t,this.textEl=t.querySelector(".coach-t")}hide(){this.el&&this.el.classList.remove("show"),this.current=null}onEnter(){}update(t){if(this.off||!this.game.hud||(this.timer-=t,this.timer>0))return;this.timer=.25;let e=this.steps();for(let n of e)!this.done.has(n.id)&&n.when&&n.done()&&this.done.add(n.id);let i=e.find(n=>!this.done.has(n.id)&&n.when);if(!i){this.hide();return}this.current!==i.id&&(this.ensureEl(),this.current=i.id,this.textEl.innerHTML=i.text,this.el.classList.remove("show"),this.el.offsetWidth,this.el.classList.add("show"))}serialize(){return{d:[...this.done],off:this.off}}restore(t){t&&(this.done=new Set(t.d||[]),this.off=!!t.off)}};var E_=9.81,hs=new R,tp={x:0,z:0},Li=class{constructor(t,e){this.game=t,this.type=e.type,this.name=e.name,this.root=new lt,this.root.rotation.order="YXZ",this.body=new lt,this.root.add(this.body),t.scene.add(this.root),this.pos=new R,this.heading=0,this.pitch=0,this.roll=0,this.y=0,this.vy=0,this.vPitch=0,this.vRoll=0,this.speed=0,this.accel=0,this.steer=0,this.yawRate=0,this.engineOn=!1,this.rpm=0,this.engineLoad=0,this.gear=1,this.handbrake=!0,this.occupied=!1,this.colliders=e.colliders||[{x:0,z:0,r:1.5}],this.contacts=e.contacts||[{x:1,z:2},{x:-1,z:2},{x:1,z:-2},{x:-1,z:-2}],this.drive=Object.assign({maxSpeed:12,reverseSpeed:4,accel:2.6,brake:7,wheelbase:4,maxSteer:.6,steerRate:1.8,climb:.62,mass:14},e.drive||{}),this.seat=e.seat||new R(.4,2.4,1.5),this.door=e.door||new R(1.4,0,1.4),this.camHeight=e.camHeight||2.4,this.camDist=e.camDist||11,this.idleTimer=0,this.horn=0,this.beacon=!1,this.bumpCooldown=0,this.distance=0,this.lastSurface="grass",this._out={nx:0,nz:0},this.wheels=[],this.boundR=e.boundR||5}toWorld(t,e,i=tp){let n=Math.cos(this.heading),r=Math.sin(this.heading);return i.x=this.pos.x+t*n+e*r,i.z=this.pos.z-t*r+e*n,i}toLocal(t,e,i=tp){let n=Math.cos(this.heading),r=Math.sin(this.heading),o=t-this.pos.x,a=e-this.pos.z;return i.x=o*n-a*r,i.z=o*r+a*n,i}forward(){return{x:Math.sin(this.heading),z:Math.cos(this.heading)}}place(t,e,i){this.pos.set(t,0,e),this.heading=i,this.speed=0,this._settle(1,!0),this.applyTransform()}_settle(t,e=!1){let i=this.game.world.terrain,n=0,r=0,o=0,a=this.contacts.length,l=this._hs||(this._hs=new Float32Array(a));for(let S=0;S<a;S++){let v=this.contacts[S],w=this.toWorld(v.x,v.z),C=i.heightAt(w.x,w.z);this.extraGround&&(C=Math.max(C,this.extraGround(w.x,w.z,C))),l[S]=C,n+=v.x,r+=v.z,o+=C}let c=n/a,h=r/a,u=o/a,f=0,d=0,p=0,x=0;for(let S=0;S<a;S++){let v=this.contacts[S],w=v.x-c,C=v.z-h,A=l[S]-u;f+=w*w,d+=C*C,p+=w*A,x+=C*A}let m=f>1e-6?p/f:0,g=d>1e-6?x/d:0,y=u-m*c-g*h,M=0;for(let S=0;S<a;S++){let v=this.contacts[S],w=y+m*v.x+g*v.z;M=Math.max(M,l[S]-w)}y+=M*.75;let _=Math.atan(g)+J(this.accel*.006,-.03,.03),b=Math.atan(m)+J(-this.yawRate*this.speed*.004,-.04,.04);if(e)this.y=y,this.pitch=_,this.roll=b,this.vy=this.vPitch=this.vRoll=0;else{let S=this.springK||140,v=this.springC||17;this.vy+=((y-this.y)*S-this.vy*v)*t,this.y+=this.vy*t,this.y<y-.08&&(this.y=y-.08,this.vy=Math.max(0,this.vy)),this.y>y+.6&&(this.y=y+.6);let w=(this.springK||140)*.8,C=(this.springC||17)*.9;this.vPitch+=((_-this.pitch)*w-this.vPitch*C)*t,this.pitch+=this.vPitch*t,this.vRoll+=((b-this.roll)*w-this.vRoll*C)*t,this.roll+=this.vRoll*t}this.groundSlope=g,this.groundY=y,this._contactHeights=l}applyTransform(){this.root.position.set(this.pos.x,this.y,this.pos.z),this.root.rotation.set(-this.pitch,this.heading,this.roll,"YXZ"),this.pos.y=this.y}surfaceAt(){let e=this.game.world.terrain.matAt(this.pos.x,this.pos.z);return e===3?"road":e===2?"gravel":e===1?"dirt":e===4?"sand":"grass"}driveWheeled(t,e,i,n){let r=this.drive,o=this.surfaceAt();this.lastSurface=o;let a=o==="road"?.012:o==="gravel"?.03:o==="dirt"||o==="sand"?.06:.045,l=this.speed,c=0,h=Math.abs(this.speed)>.3;e>.02?this.speed<-.3?c=r.brake*e:c=r.accel*e*J(1.15-this.speed/r.maxSpeed,0,1):e<-.02&&(this.speed>.3?c=-r.brake*-e:c=-r.accel*.8*-e*J(1.1+this.speed/r.reverseSpeed,0,1)),n&&(c=-Math.sign(this.speed)*r.brake*1.3);let u=-E_*Math.sin(Math.atan(this.groundSlope||0))*.85;(Math.abs(e)>.02||h)&&(c+=u),this.speed+=c*t,this.speed-=this.speed*(a+Math.abs(this.speed)*.002)*t*3,Math.abs(e)<.02&&!n&&(this.speed=ye(this.speed,0,(.6+a*8)*t)),Math.abs(e)<.02&&Math.abs(this.speed)<.35&&(this.speed=0),n&&Math.abs(this.speed)<.4&&(this.speed=0),this.speed=J(this.speed,-r.reverseSpeed,r.maxSpeed);let f=(this.groundSlope||0)*Math.sign(this.speed);f>r.climb&&(this.speed*=Math.max(0,1-(f-r.climb)*12*t)),this.accel=(this.speed-l)/Math.max(t,1e-4);let d=r.maxSteer*(1-J(Math.abs(this.speed)/r.maxSpeed,0,1)*.55);this.steer=ye(this.steer,-i*d,r.steerRate*t),this.yawRate=this.speed*Math.tan(this.steer)/r.wheelbase,this._integrate(t);let p=r.gears||[0,2.8,5.2,8,11.5,15,19],x=Math.abs(this.speed),m=1;for(;m<p.length-1&&x>p[m];)m++;this.gear=this.speed<-.1?-1:m;let g=p[m-1],y=p[m],M=J((x-g)/(y-g),0,1),_=Math.max(750+Math.abs(e)*500*(x<.5?1:.3),900+M*1250);this.rpm=ge(this.rpm||750,this.engineOn?_:0,6,t),this.engineLoad=ge(this.engineLoad,J(Math.abs(e)*(.55+Math.max(0,f)*2)+(c>0?.2:0),0,1),5,t)}driveTracked(t,e,i,n,r){let o=e*n,a=this.speed,l=(this.groundSlope||0)*Math.sign(o||this.speed),c=o;l>(this.drive.climb||.7)&&(c*=.2),this.speed=ye(this.speed,c,(Math.abs(c)>Math.abs(this.speed)?1.6:3.5)*t),this.accel=(this.speed-a)/Math.max(t,1e-4),this.yawRate=ye(this.yawRate,-i*r*(e<-.1?-1:1),2.2*t),this.trackL=this.speed-this.yawRate*1.15,this.trackR=this.speed+this.yawRate*1.15,this.lastSurface=this.surfaceAt(),this._integrate(t);let h=Math.max(Math.abs(e),Math.abs(i));this.rpm=ge(this.rpm||750,this.engineOn?900+h*900+(this.hydraulicDemand||0)*700:0,5,t),this.engineLoad=ge(this.engineLoad,J(h*.6+(this.hydraulicDemand||0)*.6,0,1),5,t)}_integrate(t){let e=this.pos.x,i=this.pos.z,n=this.heading;this.heading=io(this.heading+this.yawRate*t);let r=this.forward();if(this.pos.x+=r.x*this.speed*t,this.pos.z+=r.z*this.speed*t,this.distance+=this.speed*t,this.resolveCollisions()){let a=Math.abs(this.speed);a>2.2&&this.bumpCooldown<=0&&(this.game.audio?.play("bump",{pos:this.pos,volume:J(a/8,.3,1)}),this.game.rig.shake=Math.min(1,a/6),this.bumpCooldown=.6);let l=this.pos.x-e,c=this.pos.z-i,h=l*r.x+c*r.z;if(Math.abs(this.speed)*t>1e-5){let u=J(h/(this.speed*t),-.5,1);this.speed*=Math.max(0,u)*.6}Math.abs(this.yawRate)>.01&&Math.abs(h)<1e-4&&(this.heading=n+(this.heading-n)*.5)}this.bumpCooldown>0&&(this.bumpCooldown-=t)}resolveCollisions(){let t=!1,e=this.game.world;for(let i=0;i<2;i++)for(let n of this.colliders){let r=this.toWorld(n.x,n.z);hs.set(r.x,0,r.z);let o=hs.x,a=hs.z,l=e.collide(hs,n.r,this._out);l=this.game.collideWithVehicles(hs,n.r,this)||l,l&&(this.pos.x+=hs.x-o,this.pos.z+=hs.z-a,t=!0)}return t}collideCircle(t,e){let i=t.x-this.pos.x,n=t.z-this.pos.z;if(i*i+n*n>(this.boundR+e)*(this.boundR+e))return!1;let r=!1;for(let o of this.colliders){let a=this.toWorld(o.x,o.z),l=t.x-a.x,c=t.z-a.z,h=e+o.r,u=l*l+c*c;if(u<h*h){let f=Math.sqrt(u)||1e-4;t.x+=l/f*(h-f),t.z+=c/f*(h-f),r=!0}}return r}updateWheels(t){let e=this.game.world.terrain;for(let i of this.wheels){i.spin=(i.spin||0)+this.speed*t/i.r*(i.side||1),i.obj.rotation.x=i.spin,i.steer&&(i.pivot.rotation.y=this.steer*i.steer);let n=this.toWorld(i.x,i.z),r=e.heightAt(n.x,n.z),o=this.y+Math.tan(this.pitch)*i.z+Math.tan(this.roll)*i.x,a=J(r-o,-.16,.16);i.pivot.position.y=i.y+ge(i.pivot.position.y-i.y,a,18,t)}}startEngine(){this.engineOn||(this.engineOn=!0,this.rpm=400,this.game.audio?.play("engineStart",{pos:this.pos,volume:.9}))}stopEngine(){this.engineOn=!1}enter(){this.occupied=!0,this.handbrake=!1,this.startEngine(),this.idleTimer=0}exit(){this.occupied=!1,this.handbrake=!0,Math.abs(this.speed)<3&&(this.speed=0),this.idleTimer=0}doorWorld(){let t=this.toWorld(this.door.x,this.door.z);return{x:t.x,z:t.z}}cabWorld(){this.root.updateMatrixWorld(!0);let t=this.seatObject?this.seatObject.getWorldPosition(new R):this.root.localToWorld(this.seat.clone()),e=this.seatObject?this.seatObject.getWorldQuaternion(new ze):this.root.getWorldQuaternion(new ze);return{pos:t,quat:e}}focus(){return{pos:this.pos,heading:this.heading,speed:this.speed,height:this.camHeight,follow:!0,cab:this.cabWorld()}}effects(t){let e=this.game.dirt;if(!e)return;if(this.engineOn&&this.exhaust){this._smokeT=(this._smokeT||0)-t;let n=this.engineLoad||0;if(this._smokeT<=0){this._smokeT=.32-n*.22+Math.random()*.1;let r=this.exhaustWorld(),o=.32-n*.12;e.puff(r.x,r.y,r.z,1,.35+n*.5,[o,o,o*1.02],.18+n*.3,1.4)}}let i=Math.abs(this.speed);if(i>4&&(this.lastSurface==="dirt"||this.lastSurface==="gravel"||this.lastSurface==="sand")&&(this._dustT=(this._dustT||0)-t*i*.25,this._dustT<=0)){this._dustT=1;let n=this.toWorld((Math.random()-.5)*2,-2.5,{});e.puff(n.x,this.pos.y+.2,n.z,1,1.6,[.62,.55,.45],.22,.3)}}exhaustWorld(){let t=this.exhaust,e=this._exv||(this._exv=new R);return e.copy(t.pos),(t.parent||this.root).updateMatrixWorld(!1),e.applyMatrix4((t.parent||this.root).matrixWorld)}baseUpdate(t){this.effects(t),this.occupied||(this.engineOn&&(this.idleTimer+=t,this.idleTimer>25&&this.stopEngine()),this.rpm=ge(this.rpm,this.engineOn?750:0,3,t),this.engineLoad=ge(this.engineLoad,0,3,t))}hud(){return{speed:Math.abs(this.speed)*3.6,gear:this.gear,rpm:this.rpm}}serialize(){return{x:+this.pos.x.toFixed(2),z:+this.pos.z.toFixed(2),h:+this.heading.toFixed(3)}}restore(t){t&&this.place(t.x,t.z,t.h)}};var Di={wheelR:.53,axles:[2.75,-1.3,-2.7],trackX:1.02};function Kh(){return[{x:0,z:3.3,r:1.25},{x:0,z:1.3,r:1.25},{x:0,z:-.8,r:1.25},{x:0,z:-2.8,r:1.25}]}function lo(){let s=[];for(let t of Di.axles)for(let e of[Di.trackX,-Di.trackX])s.push({x:e,z:t});return s}function co(s,t,e={}){let i=Ot(),n=s.body,r=new lt;n.add(r);for(let h of[.48,-.48])O(.22,.3,7.6,i.steelDark,r,h,.98,-.3);for(let h of[-3.6,-2,-.4,1.2,2.6])O(.96,.12,.14,i.steelDark,r,0,.98,h);for(let h of[1.02,-1.02])O(.66,.06,2.75,i.steelDark,r,h,1.36,-2),O(.66,.4,.06,i.black,r,h,1.17,-3.4);rn(.3,1.2,14,i.steel,r,.85,.95,.6),O(.5,.45,.7,i.black,r,-.85,.95,.6),rn(.15,.9,10,i.steelDark,r,-.75,.86,-.6),O(2.3,.12,.12,i.steelDark,r,0,.62,-3.95);for(let h of[.95,-.95])O(.3,.12,.05,i.tailLens,r,h,.85,-4),O(.05,.3,.05,i.steelDark,r,h*.6,.75,-3.95);let o=new lt;o.position.set(0,0,3.2),n.add(o),Le(2.45,1.5,1.9,.14,t,o,0,1.92,0),Le(2.45,.62,1.9,.1,t,o,0,2.95,-.05);let a=O(2.2,.95,.05,i.glassDark,o,0,2.86,.94);a.rotation.x=-.08;for(let h of[1,-1])O(.05,.75,1,i.glassDark,o,h*1.23,2.86,.25),O(.04,.95,.04,i.black,o,h*1.23,2,-.05),O(.05,.06,.25,i.steel,o,h*1.25,2.25,.5),O(.05,.05,.5,i.black,o,h*1.35,2.9,.8).rotation.y=h*.4,O(.06,.55,.28,i.black,o,h*1.55,2.75,.85),O(.5,.05,.3,i.steel,o,h*1.05,.72,.3),O(.5,.05,.3,i.steel,o,h*1.05,1.05,.3);O(1.5,.7,.06,i.black,o,0,1.75,.97);for(let h=0;h<6;h++)O(1.4,.03,.03,i.steel,o,0,1.47+h*.11,1).castShadow=!1;Le(2.5,.38,.32,.06,i.steelDark,o,0,.95,.9);for(let h of[1,-1])O(.42,.18,.06,i.lightLens,o,h*.85,1.02,1.06),O(.18,.1,.06,i.beacon,o,h*1.12,1.02,1.06);O(2.3,.06,.32,t,o,0,3.32,1).rotation.x=-.15,s.beaconMesh=on(fe(.1,.12,.18,12,i.beacon,o,.6,3.37,-.3)),s.beaconMesh2=on(fe(.1,.12,.18,12,i.beacon,o,-.6,3.37,-.3)),fe(.08,.08,1.7,10,i.steel,n,-1.05,2.7,2.15),s.exhaust={pos:new R(-1.05,3.6,2.15),parent:null},fe(.16,.16,.9,12,i.black,n,1.05,2.9,2.15);let l=new Qt({map:Zs(e.brand||"HARDHAT",{color:e.brandColor||"#1b1b1b",font:"900 70px Arial Black, Arial, sans-serif"}),transparent:!0,roughness:.5});for(let h of[1,-1]){let u=new $t(new Oe(1.1,.28),l);u.position.set(h*1.235,1.8,3.35),u.rotation.y=h*Math.PI/2,n.add(u)}ne(r),O(.5,.12,.5,i.seat,o,.55,1.95,-.25);let c=fe(.2,.2,.04,16,i.black,o,.55,2.35,.45);c.rotation.x=-1,s.seatObject=new we,s.seatObject.position.set(.55,2.75,-.05),o.add(s.seatObject);for(let h=0;h<Di.axles.length;h++){let u=Di.axles[h];for(let f of[1,-1]){let d=new lt;d.position.set(f*Di.trackX,Di.wheelR,u),d.userData.keep=!0,n.add(d);let p=h===0?.42:.68,x=Dl(i,Di.wheelR,p,{rimMat:e.rimMat});d.add(x),s.wheels.push({obj:x,pivot:d,r:Di.wheelR,x:f*Di.trackX,z:u,y:Di.wheelR,steer:h===0?1:0})}O(1.9,.14,.14,i.steelDark,n,0,Di.wheelR,u)}}var ql=class extends Li{constructor(t){super(t,{type:"truck",name:"Dump Truck",colliders:Kh(),contacts:lo(),drive:{maxSpeed:15,reverseSpeed:4.5,accel:2.4,brake:7,wheelbase:4.75,maxSteer:.6,steerRate:1.6},door:new R(2,0,3.3),camHeight:2.8,camDist:13,boundR:5}),this.springK=120,this.springC=14,this.tip=0,this.tipVel=0,this.capacity=10,this.flowOut=[],this.outRate=0,this.build(),t.dirt.receivers.add(this)}build(){let t=Ot();co(this,t.paintOrange,{brand:"HARDHAT",rimMat:t.rim});let e=new lt;e.position.set(0,1.32,-3.78),e.userData.keep=!0,this.body.add(e),this.bed=e;let i=t.paintYellow,n=5.35,r=2.38,o=1.2;this.bedDim={L:n,W:r,H:o,floor:.12},O(r,.12,n,t.steelDark,e,0,.06,n/2);for(let h of[1,-1]){O(.08,o,n,i,e,h*(r/2-.04),o/2+.1,n/2),O(.14,.12,n,i,e,h*(r/2+.02),o+.12,n/2);for(let u=1;u<6;u++)O(.06,o-.2,.08,i,e,h*(r/2+.03),o/2+.1,u*(n/6))}O(r,o+.25,.1,i,e,0,(o+.25)/2+.1,n-.05),O(r,.08,.7,i,e,0,o+.38,n+.3);for(let h of[.48,-.48])O(.16,.16,n,t.steelDark,e,h,-.08,n/2);let a=new lt;a.position.set(0,o+.1,0),e.add(a),O(r-.04,o,.08,i,a,0,-o/2,-.05);for(let h of[-.7,0,.7])O(.08,o-.1,.06,i,a,h,-o/2,-.11);this.gate=a;let l=9,c=21;this.heap=new Bl(l,c,(r-.16)/l,t.dirt),this.heap.mesh.scale.z=(n-.15)/(c*this.heap.cell),this.heap.mesh.position.set(0,.13,n/2),e.add(this.heap.mesh),this.ram=new Ii(this.body,t,.12,.08,t.steelDark),this.gate.userData.keep=!0,this.heap.mesh.userData.keep=!0,ne(this.bed),ne(this.body),this._ramA=new R(0,.95,.75),this._ramB=new R,this._inv=new de,this._lp=new R}catchPacket(t){if(t.mat==="concrete")return!1;let e=this._lp.set(t.x,t.y,t.z);if(Math.abs(t.x-this.pos.x)>7||Math.abs(t.z-this.pos.z)>7)return!1;this._inv.copy(this.bed.matrixWorld).invert(),e.applyMatrix4(this._inv);let{L:i,W:n,floor:r}=this.bedDim;if(Math.abs(e.x)>n/2-.05||e.z<.05||e.z>i-.08)return!1;let o=(e.z-i/2)/this.heap.mesh.scale.z,a=r+this.heapHeight(e.x,o);return e.y>a+.12||e.y<r-.6||this.heap.volume()>this.capacity*1.18?!1:(this.heap.addAt(e.x,o,t.vol),t.mat!==zt.DIRT&&t.mat!==zt.GRASS?this.heap.mat=t.mat:this.heap.volume()<.3&&(this.heap.mat=zt.DIRT),this.game.audio?.play("dirtThud",{pos:this.pos,volume:J(t.vol*12,.2,.7)}),!0)}heapHeight(t,e){let i=this.heap,n=J(Math.floor(t/i.cell+i.nx/2),0,i.nx-1),r=J(Math.floor(e/i.cell+i.nz/2),0,i.nz-1);return i.h[r*i.nx+n]}load(){return this.heap.volume()}update(t,e){this.baseUpdate(t);let i=0,n=0,r=!1,o=0;if(e){let d=e.axis("move"),p=e.axis("tool"),x=e.axis("aux");i=d.y,n=d.x,r=e.down("action"),o=p.y||x.x}let a=this.heap.volume(),l=this.engineBoost||1;this.drive.accel=2.5*l/(1+a/14),this.drive.maxSpeed=this.tip>.06?2.2:15*(.85+.15*l),this.driveWheeled(t,i,n,r||!this.occupied&&!0),this.tipVel=ye(this.tipVel,o*(o>0?.24:.36),1.5*t);let c=this.tip;this.tip=J(this.tip+this.tipVel*t,0,.9),(this.tip===0||this.tip===.9)&&(this.tipVel=0),this.tipMoving=Math.abs(this.tip-c)>1e-5,this.bed.rotation.x=-this.tip,this.gate.rotation.x=Math.min(this.tip*1.15,1.1),this._settle(t),this.applyTransform(),this.updateWheels(t),this.root.updateMatrixWorld(!0),this.bed.updateMatrix(),this._ramB.set(0,-.05,3.9).applyMatrix4(this.bed.matrix),this.ram.set(this._ramA,this._ramB,.9),this.heap.tip(t,this.tip,this.flowOut);let h=0;if(this.flowOut.length){let d=this.bed.matrixWorld,p=Math.sin(this.heading)*this.speed,x=Math.cos(this.heading)*this.speed;this._acc=this._acc||new Float32Array(3);for(let m of this.flowOut){let g=J(Math.floor(m.x/this.bedDim.W*3+1.5),0,2);this._acc[g]+=m.vol,h+=m.vol}for(let m=0;m<3;m++)if(this._acc[m]>.035){let g=(m-1)*.7,y=this._lp.set(g,.35,-.25).applyMatrix4(d),M=this._lp2||(this._lp2=new R);M.set(0,0,-1).transformDirection(d),this.game.dirt.emit(y.x,y.y,y.z,p+M.x*1.1,-.2,x+M.z*1.1,this._acc[m],this.heap.mat,this),this._acc[m]=0}}this.outRate=ge(this.outRate,h/t,6,t),this.heap.syncMesh(0);let u=Ot();this.heap.mesh.material=this.heap.mat===zt.GRAVEL?u.gravel:this.heap.mat===zt.SAND?u.sand:u.dirt;let f=this.engineOn?.5+.5*Math.max(0,Math.sin(this.game.time*9)):.1;this.beaconMesh&&(this.beaconMesh.material.emissiveIntensity=f)}hud(){return{speed:Math.abs(this.speed)*3.6,gear:this.gear,rpm:this.rpm,load:this.heap.volume(),capacity:this.capacity,tip:this.tip,mat:this.heap.mat}}serialize(){return{...super.serialize(),heap:Array.from(this.heap.h,t=>Math.round(t*100)),hm:this.heap.mat,tip:+this.tip.toFixed(3)}}restore(t){if(super.restore(t),!!t){if(t.heap&&t.heap.length===this.heap.h.length)for(let e=0;e<t.heap.length;e++)this.heap.h[e]=t.heap[e]/100;this.heap.mat=t.hm??zt.DIRT,this.heap.dirty=!0,this.tip=t.tip||0}}};var Yl=class extends Li{constructor(t){super(t,{type:"delivery",name:"Delivery",colliders:[],contacts:lo(),boundR:0});let e=Ot();co(this,e.paintGreen,{brand:"VALLEY PREFAB",brandColor:"#ffffff",rimMat:e.rim});let i=this.body;O(2.45,.16,6.4,e.wood,i,0,1.42,-1);for(let n of[1,-1])for(let r=-4;r<=2;r+=1.5)O(.08,.9,.08,e.steelDark,i,n*1.18,1.95,r);this.cargo=O(2.2,1.4,5.6,new Qt({color:3894927,roughness:.8}),i,0,2.2,-1.1),this.cargo.userData.keep=!0,ne(i),this.springK=120,this.springC=14,this.root.visible=!1,this.state="idle",this.path=[],this.target=0}dispatch(t,e){let n=t.def.access.x,r=t.def.access.z<0?-1:1;this.plot=t,this.onArrive=e,Math.abs(t.def.access.z)>6?(this.path=[{x:-104,z:1.9},{x:-54,z:1.9},{x:-51.6,z:-6},{x:-51.6,z:t.def.access.z},{x:-51.6,z:t.def.access.z-10},{x:-51.6,z:-86}],this.stopIndex=3):(this.path=[{x:-104,z:1.9},{x:n-6,z:1.9},{x:n+2,z:1.9},{x:112,z:1.9}],this.stopIndex=2),this.place(this.path[0].x,this.path[0].z,Math.PI/2),this.root.visible=!0,this.cargo.visible=!0,this.engineOn=!0,this.rpm=900,this.target=1,this.state="driving",this.waitT=0,this.side=r}progress(){if(this.state!=="driving"||!this.path.length)return 1;let t=this.path[this.stopIndex],e=Math.hypot(t.x-this.path[0].x,t.z-this.path[0].z)+1;return J(1-Math.hypot(t.x-this.pos.x,t.z-this.pos.z)/e,0,1)}update(t){if(this.state==="idle")return;this.baseUpdate(t),this.occupied=!0;let e=0,i=0;if(this.state==="driving"||this.state==="leaving"){let n=this.path[this.target],r=n.x-this.pos.x,o=n.z-this.pos.z,a=Math.hypot(r,o),l=Math.atan2(r,o),c=bn(this.heading,l);i=J(-c*2.2,-1,1);let h=this.state==="driving"&&this.target===this.stopIndex,u=h?J(a*.7,0,13):Math.abs(c)>.4?5:13;if(e=this.speed<u?.8:this.speed>u+1?-.6:0,a<(h?1.2:4)&&(h?(this.state="unloading",this.speed=0,this.waitT=0):this.target++,this.target>=this.path.length)){this.state="idle",this.root.visible=!1,this.engineOn=!1;return}}else this.state==="unloading"&&(this.waitT+=t,e=0,this.waitT>1.2&&this.cargo.visible&&(this.cargo.visible=!1,this.game.audio?.play("panelDown",{pos:this.pos,volume:.8}),this.onArrive&&this.onArrive()),this.waitT>3&&(this.state="leaving",this.target=this.stopIndex+1));this.driveWheeled(t,e,i,this.state==="unloading"),this._settle(t),this.applyTransform(),this.updateWheels(t)}collideCircle(){return!1}resolveCollisions(){return!1}};var ho=class{constructor(t,e,i){if(this.game=t,this.kind=e,this.group=new lt,Object.assign(this,oo(this.group,i)),this.pos=new R,this.home=new R,this.heading=0,this.homeHeading=0,this.speed=0,this.phase=Math.random()*10,this.walk=0,this.state="idle",e==="shovel"||e==="rake"){let n=Ot(),r=new lt;fe(.02,.02,1.4,6,n.wood,r,0,-.1,0),e==="shovel"?O(.24,.3,.03,n.steelWorn,r,0,-.85,.02):O(.4,.05,.06,n.steelWorn,r,0,-.8,.04),r.position.set(0,-.55,.05),r.rotation.x=.25,ne(r),this.armR.add(r)}t.scene.add(this.group),this.group.visible=!1}setHome(t,e,i){this.home.set(t,0,e),this.homeHeading=i,this.group.visible||(this.pos.set(t,this.ground(t,e),e),this.heading=i),this.group.visible=!0}ground(t,e){return this.game.groundAt(t,e)}update(t,e){if(!this.group.visible)return;let i=this.game,n=null,r=1e9;for(let p of i.vehicles){let x=Math.hypot(p.pos.x-this.pos.x,p.pos.z-this.pos.z)-p.boundR*.55;x<r&&(r=x,n=p)}let o=this.home.x,a=this.home.z;if(n&&r<3.5){let p=this.pos.x-n.pos.x,x=this.pos.z-n.pos.z,m=Math.hypot(p,x)||1;o=this.pos.x+p/m*4,a=this.pos.z+x/m*4,this.state="dodge"}else if(this.kind==="banksman"&&e&&e.load&&e.mode==="work"){let p=e.load.slot,x=p.x-e.pos.x,m=p.z-e.pos.z,g=Math.hypot(x,m)||1;o=p.x+m/g*4.5,a=p.z-x/g*4.5,this.state="signal"}else this.state="idle";let l=o-this.pos.x,c=a-this.pos.z,h=Math.hypot(l,c),u=h>.4?Math.min(this.state==="dodge"?3.2:1.6,h*1.5):0;this.speed=ge(this.speed,u,6,t),h>.05&&(this.pos.x+=l/h*this.speed*t,this.pos.z+=c/h*this.speed*t),i.world.collide(this.pos,.35),this.pos.y=this.ground(this.pos.x,this.pos.z);let f=this.homeHeading;this.speed>.2?f=Math.atan2(l,c):this.state==="signal"&&e?f=Math.atan2(e.hook.x-this.pos.x,e.hook.z-this.pos.z):this.kind!=="banksman"&&i.active&&Math.hypot(i.active.pos.x-this.pos.x,i.active.pos.z-this.pos.z)<25&&(f=Math.atan2(i.active.pos.x-this.pos.x,i.active.pos.z-this.pos.z)),this.heading=qs(this.heading,f,4,t),this.phase+=t,this.walk+=t*this.speed*3.2;let d=Math.sin(this.walk)*J(this.speed/1.6,0,1)*.6;if(this.legL.rotation.x=d,this.legR.rotation.x=-d,this.state==="signal"&&this.speed<.3)this.armL.rotation.set(0,0,-2.6+Math.sin(this.phase*2)*.15),this.armR.rotation.set(-1.2+Math.sin(this.phase*3)*.5,0,0);else if(this.speed<.3&&(this.kind==="shovel"||this.kind==="rake")){let p=Math.sin(this.phase*1.7);this.armR.rotation.set(-.5+p*.35,0,0),this.armL.rotation.set(-.7+p*.3,0,-.2),this.body.rotation.x=.15+p*.08}else this.armL.rotation.set(-d*.8,0,0),this.armR.rotation.set(d*.8,0,0),this.body.rotation.x=0;this.head.rotation.y=Math.sin(this.phase*.4)*.4,this.group.position.copy(this.pos),this.group.rotation.y=this.heading}},Zl=class{constructor(t){this.game=t;let e=Ot(),i=new Qt({color:14217256,roughness:.6}),n=new Qt({color:16053492,roughness:.35});this.workers=[new ho(t,"shovel",{}),new ho(t,"rake",{vest:i}),new ho(t,"banksman",{vest:i,hat:n})],this.plot=null,this.state=""}update(t){let e=this.game,i=e.jobs.plot;(i!==this.plot||i&&i.state!==this.state)&&(this.plot=i,this.state=i?i.state:"",this.place(i));for(let n of this.workers)n.update(t,e.crane)}place(t){if(!t||t.state==="done"||t.state==="locked"){for(let o of this.workers)o.group.visible=!1;return}let e=t.design.W,i=t.design.D,n={dig:[[e/2+1.6,-i/2-1.2],[-e/2-1.4,-i/2+1],[e/2+2.5,i/2+2]],pour:[[e/2+1.2,0],[-e/2-1.2,-i/4],[e/2+2.5,i/2+2.5]],other:[[e/2+2.2,-i/2-1.5],[-e/2-1,-i/2-1.6],[e/2+1.8,i/2+1.8]]},r=n[t.state]||n.other;this.workers.forEach((o,a)=>{let[l,c]=r[a],h=t.toWorld(l,c),u=t.toWorld(0,0);o.setHome(h.x,h.z,Math.atan2(u.x-h.x,u.z-h.z))})}};var Ni=5.2,Zi=2.7,$l=1.3,Qs=new R(-.2,.62,.95),T_=1,Ui={boom:[-.7,1.05],stick:[.42,2.62],bucket:[-.95,2.7]},Kl=[];for(let s of[-.36,0,.36])for(let[t,e,i]of[[.42,.28,.3],[.82,.3,.3],[1.14,.12,.26]])Kl.push({p:new R(s,e,t),r:i});var Jl=class extends Li{constructor(t){super(t,{type:"excavator",name:"Excavator",colliders:[{x:.85,z:1.35,r:.95},{x:-.85,z:1.35,r:.95},{x:.85,z:-1.35,r:.95},{x:-.85,z:-1.35,r:.95}],contacts:(()=>{let e=[];for(let i of[1.15,-1.15])for(let n of[-1.7,-.85,0,.85,1.7])e.push({x:i,z:n});return e})(),drive:{climb:.8},door:new R(2.2,0,.6),camHeight:3,camDist:13,boundR:3.5}),this.springK=220,this.springC=30,this.swing=0,this.boomElev=.4,this.stickAng=2.2,this.bucketAng=2.2,this.vel={swing:0,boom:0,stick:0,bucket:0,r:0,y:0,phi:0},this.mode="drive",this.controlScheme="simple",this.fill=0,this.fillMat=zt.DIRT,this.capacity=1.2,this.prevWant=0,this.prevHard=0,this.resist=0,this.spillAcc=0,this.digRate=0,this.spillRate=0,this.trackOffL=0,this.trackOffR=0,this.hydraulicDemand=0,this.lastTeeth=new R,this.mouth=new R,this.target={r:0,y:0,phi:0},this._spheres=Kl.map(e=>({x:0,y:0,z:0,r:e.r})),this._v=new R,this._carve={removed:0},this.build(),this.applyArm()}build(){let t=Ot(),e=t.paintYellow,i=this.body,n=new lt;i.add(n);for(let M of[1,-1]){let _=M*1.15;O(.42,.42,3.1,t.steelDark,n,_,.44,0),O(.2,.3,2.6,t.steelDark,n,_-M*.25,.5,0),Ze(.37,.46,18,t.steelDark,n,_,.445,-1.72),Ze(.37,.46,18,t.steelDark,n,_,.445,1.72);for(let b=0;b<5;b++)Ze(.11,.4,10,t.steel,n,_,.19,-1.15+b*.575);for(let b of[-.6,.6])Ze(.09,.3,8,t.steel,n,_,.72,b);Ze(.18,.5,8,t.steelWorn,n,_,.445,-1.72)}O(1.5,.45,2.1,t.steelDark,n,0,.62,0),fe(.95,.95,.14,24,t.steelDark,n,0,.92,0),O(2.6,.55,.12,e,n,0,.35,2.38),O(2.5,.08,.14,t.steelWorn,n,0,.08,2.4);for(let M of[1,-1]){let _=O(.12,.12,.7,e,n,M*.7,.42,2.05);_.rotation.x=.15}ne(n);let r=new We(.6,.06,.19),o=new We(.6,.05,.035);o.translate(0,-.05,0);let a=A_(r,o);this.trackLen=2*3.44+2*Math.PI*.395,this.shoeCount=Math.round(this.trackLen/.205),this.shoes=[];for(let M of[1,-1]){let _=new gn(a,t.steelWorn,this.shoeCount);_.castShadow=!0,_.receiveShadow=!0,_.position.x=M*1.15,_.frustumCulled=!1,i.add(_),this.shoes.push(_)}this._layTracks();let l=new lt;l.position.y=T_,l.userData.keep=!0,i.add(l),this.house=l;let c=new lt;l.add(c),O(2.5,.24,3.75,t.steelDark,c,0,.12,-.35),Le(2.5,.95,.85,.2,e,c,0,.7,-2.02);let h=new $t(new Oe(2.3,.32),t.hazard);h.position.set(0,.62,-2.455),h.rotation.y=Math.PI,c.add(h),Le(1.45,.78,1.95,.12,e,c,-.5,.62,-.9);for(let M=0;M<5;M++)O(.9,.02,.06,t.black,c,-.5,1.02,-1.5+M*.22).castShadow=!1;Le(.95,.68,1.15,.1,e,c,-.74,.56,.82),fe(.07,.07,.6,10,t.black,c,-.95,1.3,-.55),fe(.09,.09,.08,10,t.steel,c,-.95,1.6,-.55),this.exhaust={pos:new R(-.95,1.7,-.55),parent:l};let u=new Qt({map:Zs("HV 220",{color:"#1b1b1b"}),transparent:!0,roughness:.5});for(let M of[1,-1]){let _=new $t(new Oe(1.2,.3),u);_.position.set(M*1.26,.82,-1.25),_.rotation.y=M*Math.PI/2,c.add(_)}let f=new lt;f.position.set(.72,.24,.55),c.add(f),O(.98,1.62,1.48,t.glassDark,f,0,.83,0);let d=[[.47,.72],[-.47,.72],[.47,-.72],[-.47,-.72]];for(let[M,_]of d)O(.07,1.64,.07,e,f,M,.83,_);Le(1.04,.12,1.56,.04,e,f,0,1.68,-.02),O(1,.36,1.5,e,f,0,.18,0),O(.07,.07,1.46,e,f,.47,1,0),O(.02,.05,.2,t.steel,f,.5,.95,.2),O(.3,.05,.25,t.steel,c,1.32,.05,.6),O(.5,.12,.5,t.seat,f,0,.5,-.2),O(.5,.6,.12,t.seat,f,0,.82,-.45);for(let M of[-1.7,-.2])fe(.025,.025,.45,6,t.steel,c,-.4,1.25,M);let p=rn(.025,1.5,6,t.steel,c,-.4,1.47,-.95);p.castShadow=!1,this.beaconMesh=fe(.09,.11,.16,12,t.beacon,f,-.3,1.82,-.5),on(this.beaconMesh),this.seatObject=new we,this.seatObject.position.set(.72,1.88,.58),l.add(this.seatObject),O(.7,.5,.6,t.steelDark,c,Qs.x,Qs.y-.15,Qs.z-.1),ne(c);let x=new lt;x.position.copy(Qs),l.add(x),this.boom=x,Ll([[-.35,-.25],[.4,-.4],[2.35,.42],[5.25,-.2],[5.42,.12],[5.2,.42],[2.6,1.22],[.25,.45],[-.4,.18]],.56,e,x,0,0,0,.03),Ze(.17,.7,14,t.steelDark,x,0,0,0),Ze(.15,.62,14,t.steelDark,x,0,0,Ni),O(.58,.04,.6,t.black,x,0,.92,2.55).rotation.x=-.32;let m=new lt;m.position.set(0,0,Ni),x.add(m),this.stick=m,Ll([[-.85,.32],[-.62,.6],[.3,.3],[2.75,.16],[2.8,-.12],[.05,-.3],[-.82,-.02]],.42,e,m,0,0,0,.02),Ze(.13,.5,12,t.steelDark,m,0,0,Zi);let g=new lt;g.position.set(0,0,Zi),m.add(g),this.bucket=g,this.buildBucket(g,t),this.rams={boomL:new Ii(l,t,.1,.055),boomR:new Ii(l,t,.1,.055),stick:new Ii(x,t,.1,.055),bucket:new Ii(m,t,.085,.045)};let y=new ei(1,14,10);this.fillMesh=Vt(y,t.dirt,g,0,.36,.7),this.fillMesh.visible=!1,this.fillMesh.userData.keep=!0,m.userData.keep=!0,g.userData.keep=!0,ne(g),ne(m),ne(x)}buildBucket(t,e){let i=[[0,0],[-.06,.3],[.12,.6],[.52,.78],[.94,.64],[1.2,.34],[1.3,.08],[$l+.02,-.02]],n=1.16,r=[],o=[];for(let c=0;c<i.length;c++){let[h,u]=i[c];r.push(-n/2,u,h,n/2,u,h)}for(let c=0;c<i.length-1;c++){let h=c*2;o.push(h,h+1,h+2,h+1,h+3,h+2)}let a=new ve;a.setAttribute("position",new Yt(r,3)),a.setIndex(o),a.computeVertexNormals();let l=e.paintYellow.clone();l.side=ai,Vt(a,l,t);for(let c of[-1,1])Ll(i,.04,e.paintYellow,t,c*(n/2+.02),0,0);O(n+.06,.05,.16,e.steelWorn,t,0,.02,$l-.06);for(let c=0;c<5;c++)O(.09,.07,.26,e.steelWorn,t,-.46+c*.23,0,$l+.1).scale.set(1,1,1);for(let c of[-1,1])O(.05,.4,.4,e.steelDark,t,c*.2,.15,.02);Ze(.1,.5,10,e.steelDark,t,0,0,0)}_layTracks(){let t=new we,e=this.trackLen,i=.395,n=.445,r=1.72;for(let o=0;o<2;o++){let a=this.shoes[o],l=o===0?this.trackOffL:this.trackOffR;for(let c=0;c<this.shoeCount;c++){let h=((c/this.shoeCount*e+l)%e+e)%e,u,f,d;if(h<2*r)f=r-h,u=n-i,d=0;else if((h-=2*r)<Math.PI*i){let p=h/i;f=-r-Math.sin(p)*i,u=n-Math.cos(p)*i,d=-p}else if((h-=Math.PI*i)<2*r)f=-r+h,u=n+i,d=Math.PI;else{h-=2*r;let p=h/i;f=r+Math.sin(p)*i,u=n+Math.cos(p)*i,d=Math.PI-p}t.position.set(0,u,f),t.rotation.set(d,0,0),t.updateMatrix(),a.setMatrixAt(c,t.matrix)}a.instanceMatrix.needsUpdate=!0}}applyArm(){this.house.rotation.y=this.swing,this.boom.rotation.x=-this.boomElev,this.stick.rotation.x=this.stickAng,this.bucket.rotation.x=this.bucketAng}_updateRams(){let t=this.rams,e=this._v;this.boom.updateMatrix(),this.stick.updateMatrix(),this.bucket.updateMatrix();for(let[r,o]of[[t.boomL,.3],[t.boomR,-.3]]){let a=new R(Qs.x+o,.35,Qs.z+.6);e.set(o,-.34,2.05).applyMatrix4(this.boom.matrix),r.set(a,e.clone(),1.5)}let i=new R(0,1.08,2.4);e.set(0,.55,-.72).applyMatrix4(this.stick.matrix),t.stick.set(i,e.clone(),1.6);let n=new R(0,.42,.05);e.set(0,.62,.05).applyMatrix4(this.bucket.matrix),t.bucket.set(n,e.clone(),1.1)}fk(t=this.boomElev,e=this.stickAng,i=this.bucketAng){let n=t-e,r=n-i,o=Ni*Math.cos(t),a=Ni*Math.sin(t),l=o+Zi*Math.cos(n),c=a+Zi*Math.sin(n);return{r:l,y:c,phi:r,sig:n}}ik(t,e,i){let n=Math.hypot(t,e);n=J(n,Math.abs(Ni-Zi)+.6,Ni+Zi-.05);let r=Math.atan2(e,t),o=Math.acos(J((Ni*Ni+n*n-Zi*Zi)/(2*Ni*n),-1,1)),a=Math.acos(J((Ni*Ni+Zi*Zi-n*n)/(2*Ni*Zi),-1,1)),l=r+o,c=Math.PI-a,h=l-c-i;return{b:l,s:c,k:h}}enter(){super.enter();let t=this.fk();this.target.r=t.r,this.target.y=t.y,this.target.phi=t.phi}setMode(t){this.mode=t;let e=this.fk();this.target.r=e.r,this.target.y=e.y,this.target.phi=e.phi,this.game.audio?.play("lever",{volume:.6})}update(t,e){this.baseUpdate(t);let i=0,n=0,r={swing:this.swing,b:this.boomElev,s:this.stickAng,k:this.bucketAng},a=this.game.world.terrain.carveSpheres(this._shell(),0,this._before||(this._before={}),!0);r.want=a.want,r.hard=a.hardPen;let l={up:0,reach:0,curl:0,swing:0};if(e){e.consume("mode")&&this.setMode(this.mode==="drive"?"dig":"drive");let d=e.axis("move"),p=e.axis("tool");this.mode==="drive"?(i=d.y,n=d.x,l={up:p.y,reach:0,curl:p.x,swing:0}):l={up:d.y,reach:p.y,curl:p.x,swing:-d.x}}this.driveTracked(t,i,n,1.7,.55),this.trackOffL+=(this.trackL||0)*t,this.trackOffR+=(this.trackR||0)*t,Math.abs(this.trackL||0)+Math.abs(this.trackR||0)>.01&&this._layTracks();let c=(1-this.resist*.6)*(this.speedBoost||1),h=5*t,u=this.vel;u.swing=ye(u.swing,l.swing*.62,1.4*t),this.swing+=u.swing*t;let f=Math.abs(u.swing)*1.2;if(this.controlScheme==="simple"&&this.mode==="dig"){u.y=ye(u.y,l.up*1.7*c,h*1.6),u.r=ye(u.r,l.reach*1.9*c,h*1.6),u.phi=ye(u.phi,l.curl*1.9*c,h*2.5);let d=this.target;d.y+=u.y*t,d.r+=u.r*t,d.phi=J(d.phi+u.phi*t,-3.95,.35);let p=this.ik(d.r,d.y,d.phi);this.boomElev=ye(this.boomElev,J(p.b,Ui.boom[0],Ui.boom[1]),.9*t),this.stickAng=ye(this.stickAng,J(p.s,Ui.stick[0],Ui.stick[1]),1.5*t);let m=this.fk(this.boomElev,this.stickAng,0).sig-d.phi;this.bucketAng=ye(this.bucketAng,J(m,Ui.bucket[0],Ui.bucket[1]),2.4*t);let g=this.fk();d.r=ge(d.r,g.r,4,t),d.y=ge(d.y,g.y,4,t),d.phi=ge(d.phi,g.phi,4,t),f+=Math.abs(u.y)+Math.abs(u.r)+Math.abs(u.phi)*.5}else u.boom=ye(u.boom,l.up*.55*c,h*.7),u.stick=ye(u.stick,-l.reach*.8*c,h*.9),u.bucket=ye(u.bucket,-l.curl*1.3*c,h*1.4),this.boomElev=J(this.boomElev+u.boom*t,Ui.boom[0],Ui.boom[1]),this.stickAng=J(this.stickAng+u.stick*t,Ui.stick[0],Ui.stick[1]),this.bucketAng=J(this.bucketAng+u.bucket*t,Ui.bucket[0],Ui.bucket[1]),f+=Math.abs(u.boom)*2+Math.abs(u.stick)*1.5+Math.abs(u.bucket);this.hydraulicDemand=ge(this.hydraulicDemand,J(f,0,1.5),8,t),this._settle(t),this.applyTransform(),this.applyArm(),this.root.updateMatrixWorld(!0),this._dig(t,r),this._updateRams(),this._updateFill(t),this.beaconMesh&&(this.beaconMesh.material.emissiveIntensity=this.engineOn?.5+.5*Math.max(0,Math.sin(this.game.time*9)):.1)}_shell(){let t=this.bucket.matrixWorld;for(let e=0;e<Kl.length;e++){this._v.copy(Kl[e].p).applyMatrix4(t);let i=this._spheres[e];i.x=this._v.x,i.y=this._v.y,i.z=this._v.z}return this._spheres}_dig(t,e){let i=this.game.world.terrain,n=i.carveSpheres(this._shell(),0,this._measure||(this._measure={}),!0),r=n.hardPen,o=this.bucket.getWorldQuaternion(this._q||(this._q=new ze));this.mouth.set(0,-1,0).applyQuaternion(o);let a=this.mouth.y,l=()=>{this.swing=e.swing,this.boomElev=e.b,this.stickAng=e.s,this.bucketAng=e.k,this.vel.boom=this.vel.stick=this.vel.bucket=this.vel.r=this.vel.y=this.vel.phi=0,this.vel.swing*=.3,this.applyArm(),this.root.updateMatrixWorld(!0);let b=this.fk();this.target.r=b.r,this.target.y=b.y,this.target.phi=b.phi};if(r>e.hard+.004){l(),(!this._clunkT||this.game.time-this._clunkT>.5)&&(this._clunkT=this.game.time,this.game.audio?.play("clunk",{pos:this._teeth(),volume:.7}),this.game.rig.shake=Math.max(this.game.rig.shake,.25)),this.digRate=ge(this.digRate,0,8,t);return}let c=0,h=Math.max(0,this.capacity-this.fill),u=this._spheres,f=0,d=0,p=0;for(let b of u)f+=b.x,d+=b.y,p+=b.z;f/=u.length,d/=u.length,p/=u.length;let x=this.lastCentroid||(this.lastCentroid=new R(f,d,p)),m=f-x.x,g=d-x.y,y=p-x.z,M=Math.hypot(m,g,y);if(x.set(f,d,p),M>1e-4&&(m*this.mouth.x+g*this.mouth.y+y*this.mouth.z)/M<-.4&&n.want>e.want+6e-4&&(this.resist=Math.min(1,this.resist+.15)),n.want>4e-4){if(a>-.25){if(h<.002&&n.want>e.want+4e-4){l(),this.resist=1;return}if(c=i.carveSpheres(this._shell(),h,this._carve).removed,c>0){let S=this._teeth(),v=i.matAt(S.x,S.z);this.fillMat=v===zt.GRASS||v===zt.BASE?zt.DIRT:v,this.fill+=c,this.game.onDug?.(c,S)}}else if(c=i.carveSpheres(this._shell(),.06,this._carve).removed,c>0){let S=this._teeth(),v=S.x-this.lastTeeth.x,w=S.z-this.lastTeeth.z,C=Math.hypot(v,w)||1;i.deposit(S.x+v/C*.9,S.z+w/C*.9,c,.8,i.matAt(S.x,S.z)||zt.DIRT)}}if(this.digRate=ge(this.digRate,c/t,8,t),this.resist=ge(this.resist,J(c/t/1.2,0,.8),6,t),this.fill>5e-4&&a<.32&&n.want<.01){let b=(.32-a)*2.1,S=Math.min(this.fill,b*t);if(this.fill-=S,this.spillAcc+=S,this.spillRate=ge(this.spillRate,S/t,10,t),this.spillAcc>.022||this.fill<=5e-4){let v=this._v.set(0,.3,.8).applyMatrix4(this.bucket.matrixWorld),w=this._teeth(),C=(w.x-this.lastTeeth.x)/t*.4,A=(w.z-this.lastTeeth.z)/t*.4;this.game.dirt.emit(v.x+this.mouth.x*.2,v.y+this.mouth.y*.2,v.z+this.mouth.z*.2,C+this.mouth.x*.8,-.3,A+this.mouth.z*.8,this.spillAcc,this.fillMat,this),this.spillAcc=0}this.fill<=5e-4&&(this.fill=0)}else this.spillRate=ge(this.spillRate,0,10,t);this.lastTeeth.copy(this._teeth())}_teeth(){return(this._tv||(this._tv=new R)).set(0,0,$l+.15).applyMatrix4(this.bucket.matrixWorld)}_updateFill(){let t=this.fill/this.capacity;if(t<.02){this.fillMesh.visible=!1;return}this.fillMesh.visible=!0;let e=Math.cbrt(t);this.fillMesh.scale.set(.5*e+.05,.3*e+.04,.5*e+.05),this.fillMesh.position.set(0,.42-.12*e,.68);let i=Ot();this.fillMesh.material=this.fillMat===zt.GRAVEL?i.gravel:this.fillMat===zt.SAND?i.sand:i.dirt}focus(){let t=super.focus();if(t.cabYawHint=this.swing,t.cabPitchHint=this.mode==="dig"?-.25:-.08,this.mode==="dig"){let e=this._teeth();t.pos=(this._fp||(this._fp=new R)).set((this.pos.x*2+e.x)/3,this.pos.y,(this.pos.z*2+e.z)/3),t.heading=this.heading+this.swing,t.follow=!0,t.followAlways=!0}return t}hud(){return{speed:Math.abs(this.speed)*3.6,mode:this.mode,fill:this.fill,capacity:this.capacity,fillMat:this.fillMat,rpm:this.rpm}}serialize(){return{...super.serialize(),sw:+this.swing.toFixed(3),b:+this.boomElev.toFixed(3),s:+this.stickAng.toFixed(3),k:+this.bucketAng.toFixed(3),f:+this.fill.toFixed(3),fm:this.fillMat}}restore(t){super.restore(t),t&&(this.swing=t.sw??this.swing,this.boomElev=t.b??this.boomElev,this.stickAng=t.s??this.stickAng,this.bucketAng=t.k??this.bucketAng,this.fill=t.f||0,this.fillMat=t.fm??zt.DIRT,this.applyArm())}};function A_(s,t){let e=s.toNonIndexed(),i=t.toNonIndexed(),n=new Float32Array(e.attributes.position.count*3+i.attributes.position.count*3);n.set(e.attributes.position.array,0),n.set(i.attributes.position.array,e.attributes.position.array.length);let r=new Float32Array(n.length);r.set(e.attributes.normal.array,0),r.set(i.attributes.normal.array,e.attributes.normal.array.length);let o=new ve;return o.setAttribute("position",new me(n,3)),o.setAttribute("normal",new me(r,3)),o}function R_(){let s=document.createElement("canvas");s.width=256,s.height=256;let t=s.getContext("2d");t.fillStyle="#e9ecee",t.fillRect(0,0,256,256),t.fillStyle="#2f5fa8";for(let i=-2;i<4;i++)t.beginPath(),t.moveTo(i*128,0),t.lineTo(i*128+60,0),t.lineTo(i*128+60+256,256),t.lineTo(i*128+256,256),t.fill();let e=new Ri(s);return e.colorSpace=De,e.wrapS=e.wrapT=Hi,e}var jl=class extends Li{constructor(t){super(t,{type:"mixer",name:"Concrete Mixer",colliders:Kh(),contacts:lo(),drive:{maxSpeed:14,reverseSpeed:4.5,accel:2.3,brake:7,wheelbase:4.75,maxSteer:.6,steerRate:1.6},door:new R(2,0,3.3),camHeight:3,camDist:13,boundR:5}),this.springK=120,this.springC=14,this.capacity=8,this.load=0,this.drumAngle=0,this.drumSpeed=.5,this.chuteYaw=0,this.chuteVel=0,this.pour=0,this.pourAcc=0,this.loading=!1,this.bayTimer=0,this.build()}build(){let t=Ot();co(this,t.paintWhite,{brand:"VALLEY MIX",brandColor:"#2f5fa8",rimMat:t.rim});let e=this.body,i=new lt;i.position.set(0,2.55,-.7),i.rotation.x=.2,e.add(i);let n=[],r=[[.05,-2.45],[.45,-2.4],[.95,-1.9],[1.18,-.9],[1.2,.2],[1.05,1.3],[.7,2.1],[.5,2.45],[.45,2.5]];for(let[x,m]of r)n.push(new at(x,m));let o=new Fr(n,28);o.rotateX(-Math.PI/2);let a=new Qt({map:R_(),roughness:.4,metalness:.2});a.map.repeat.set(2,1),this.drum=Vt(o,a,i),on(this.drum),O(.3,1.2,.3,t.steelDark,e,.9,1.7,1.5),O(.3,1.2,.3,t.steelDark,e,-.9,1.7,1.5),O(2,.2,.3,t.steelDark,e,0,2.3,1.5),O(.25,1.6,.25,t.steelDark,e,.75,1.9,-3.1),O(.25,1.6,.25,t.steelDark,e,-.75,1.9,-3.1),O(1.8,.2,.3,t.steelDark,e,0,2.7,-3.1),rn(.45,.9,16,t.paintBlue,e,0,2.2,2);let l=new Be(.6,.22,.75,14,1,!0),c=t.steelDark.clone();c.side=ai,Vt(l,c,e,0,3.55,-3.55);for(let x=0;x<7;x++)O(.5,.04,.04,t.steel,e,-.95,1.1+x*.32,-3.9);O(.04,2.2,.04,t.steel,e,-.7,2.1,-3.9),O(.04,2.2,.04,t.steel,e,-1.2,2.1,-3.9);let h=new lt;h.position.set(0,2.85,-3.95),h.userData.keep=!0,e.add(h),this.chutePivot=h;let u=new lt;u.rotation.x=-.42,h.add(u),this.chute=u;let f=new Be(.26,.26,2.6,12,1,!0,-Math.PI/2,Math.PI);f.rotateX(Math.PI/2),f.translate(0,0,-1.3);let d=t.steelWorn.clone();d.side=ai,Vt(f,d,u,0,0,0),O(.06,.06,2.6,t.paintBlue,u,.27,0,-1.3),O(.06,.06,2.6,t.paintBlue,u,-.27,0,-1.3),this.chuteEnd=new we,this.chuteEnd.position.set(0,-.05,-2.6),u.add(this.chuteEnd);let p=new $t(new _n(.35,.5,24),new ti({color:10217471,transparent:!0,opacity:.8,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.visible=!1,this.game.scene.add(p),this.aimRing=p,this._v=new R,this._v2=new R,ne(u),ne(e)}hopperWorld(){return this.toWorld(0,-3.55,{})}update(t,e){this.baseUpdate(t);let i=0,n=0,r=!1,o=0,a=0;if(e){let f=e.axis("move"),d=e.axis("tool"),p=e.axis("aux");i=f.y,n=f.x,r=e.down("action"),o=d.y>.2?d.y:0,a=-(p.x||d.x)}let l=this.engineBoost||1;this.drive.accel=2.4*l/(1+this.load/12),this.drive.maxSpeed=14*(.85+.15*l),this.driveWheeled(t,i,n,r||!this.occupied),this.chuteVel=ye(this.chuteVel,a*.9,3*t),this.chuteYaw=J(this.chuteYaw+this.chuteVel*t,-1.45,1.45),this.chutePivot.rotation.y=this.chuteYaw;let c=this.hopperWorld(),h=Math.hypot(c.x-zn.x,c.z-zn.z)<3.2;if(h&&Math.abs(this.speed)<.3&&this.load<this.capacity-.01?this.bayTimer+=t:this.bayTimer=0,this.loading=this.bayTimer>.6,this.loading&&(this.load=Math.min(this.capacity,this.load+1.5*t),this.game.onMixerLoading?.(this,t)),this.inBay=h,this.pour=ge(this.pour,this.load>0&&o>0?o:0,5,t),this.pour>.02&&this.load>0){let f=Math.min(this.load,this.pour*.95*t);if(this.load-=f,this.pourAcc+=f,this.pourAcc>.03){this.root.updateMatrixWorld(!0);let d=this.chuteEnd.getWorldPosition(this._v),p=this._v2.set(0,-.35,-1).transformDirection(this.chuteEnd.matrixWorld),x=Math.sin(this.heading)*this.speed,m=Math.cos(this.heading)*this.speed;this.game.dirt.emit(d.x,d.y,d.z,x+p.x*1.6,p.y*1.6,m+p.z*1.6,this.pourAcc,"concrete",this),this.pourAcc=0}}let u=this.pour>.05?-2.6:this.engineOn?this.load>0?.9:.45:0;if(this.drumSpeed=ge(this.drumSpeed,u,2,t),this.drumAngle+=this.drumSpeed*t,this.drum.rotation.z=this.drumAngle,this._settle(t),this.applyTransform(),this.updateWheels(t),this.occupied&&this.load>0){this.root.updateMatrixWorld(!0);let f=this.chuteEnd.getWorldPosition(this._v),d=this._v2.set(0,-.35,-1).transformDirection(this.chuteEnd.matrixWorld),p=this.predictLanding(f,d);this.aimRing.visible=!0,this.aimRing.position.set(p.x,p.y+.05,p.z)}else this.aimRing.visible=!1;this.beaconMesh&&(this.beaconMesh.material.emissiveIntensity=this.engineOn?.5+.5*Math.max(0,Math.sin(this.game.time*9+1)):.1)}predictLanding(t,e){let i=t.x,n=t.y,r=t.z,o=e.x*1.6+Math.sin(this.heading)*this.speed,a=e.y*1.6,l=e.z*1.6+Math.cos(this.heading)*this.speed,c=1/30;for(let h=0;h<90;h++){a-=9.81*c,i+=o*c,n+=a*c,r+=l*c;let u=this.game.groundAt?this.game.groundAt(i,r):this.game.world.terrain.heightAt(i,r);if(n<=u)return{x:i,y:u,z:r}}return{x:i,y:n,z:r}}hud(){return{speed:Math.abs(this.speed)*3.6,gear:this.gear,rpm:this.rpm,load:this.load,capacity:this.capacity,pour:this.pour,loading:this.loading,inBay:this.inBay}}serialize(){return{...super.serialize(),l:+this.load.toFixed(2)}}restore(t){super.restore(t),t&&(this.load=t.l||0)}};var uo=[3.55,1.95,-3.05],Ql=1.08,tc=.66,fo=new R(0,1.95,-1.4),ec=new R(-.25,1.35,-1.9),po=9.6,us=3,C_=5.8,P_=[[.92,1.02],[.8,.88],[.68,.74],[.56,.6]],ic=class extends Li{constructor(t){super(t,{type:"crane",name:"Mobile Crane",colliders:[{x:0,z:4,r:1.35},{x:0,z:1.4,r:1.35},{x:0,z:-1.2,r:1.35},{x:0,z:-3.9,r:1.35}],contacts:(()=>{let e=[];for(let i of uo)for(let n of[Ql,-Ql])e.push({x:n,z:i});return e})(),drive:{maxSpeed:12,reverseSpeed:4,accel:1.9,brake:6.5,wheelbase:6.2,maxSteer:.55,steerRate:1.4},door:new R(2,0,4),camHeight:4,camDist:18,boundR:5.5}),this.springK=110,this.springC=14,this.mode="drive",this.outrig=0,this.outrigTarget=0,this.slew=0,this.luff=0,this.ext=0,this.ropeLen=3.2,this.vel={slew:0,luff:0,ext:0,rope:0,rot:0},this.hook=new R,this.hookVel=new R,this.load=null,this.loadYaw=0,this.loadYawVel=0,this.rigging=1.6,this.resting=!1,this.capacityTable={k:165,p:1.2,max:16},this.utilization=0,this.overload=!1,this.winchBoost=1,this.boomBoost=0,this.controlScheme="simple",this._t=new R,this._a=new R,this._b=new R,this.build(),this.hookInit=!1}build(){let t=Ot(),e=t.paintYellow,i=t.steelDark,n=this.body,r=new lt;n.add(r),Le(2.55,.95,10.4,.1,e,r,0,1.38,-.05),O(2.3,.4,10,i,r,0,.95,-.05);for(let b of uo)for(let S of[1,-1])O(.75,.08,1.7,i,r,S*1.12,1.47,b);let o=new lt;o.position.set(.6,1.85,4.25),r.add(o),O(1.15,1.45,1.9,t.glassDark,o,0,.72,0),Le(1.2,.12,1.98,.04,e,o,0,1.47,0);for(let[b,S]of[[.55,.92],[-.55,.92],[.55,-.92],[-.55,-.92]])O(.07,1.45,.07,e,o,b,.72,S);O(1.2,.4,1.96,e,o,0,.2,0),O(2.6,.45,.3,i,r,0,1,5.25);for(let b of[1,-1])O(.35,.16,.05,t.lightLens,r,b*.95,1.15,5.41);O(2,.12,.08,t.hazard,r,0,1.55,5.21).castShadow=!1,O(2.4,.12,.08,t.hazard,r,0,1.2,-5.26).castShadow=!1;for(let b of[1,-1])O(.3,.12,.05,t.tailLens,r,b*1,1,-5.27);fe(.08,.08,1.1,10,t.steel,r,-.95,2.4,3),this.exhaust={pos:new R(-.95,3,3),parent:null},O(.25,.9,.25,i,r,-.25,2.25,3.9),O(.9,.12,.35,i,r,-.25,2.7,3.9),this.outriggers=[];for(let b of[2.75,-4.4]){O(2.56,.46,.62,i,r,0,1,b);for(let S of[1,-1]){let v=new lt;v.position.set(0,1,b+S*.13),r.add(v),O(2.4,.3,.24,e,v,S*.05,0,0);let w=new lt;w.position.set(S*1.18,0,0),v.add(w),fe(.13,.13,.8,12,e,w,0,.15,0);let C=fe(.09,.09,1,10,t.chrome,w,0,-.4,0),A=fe(.38,.42,.1,16,i,w,0,-.95,0);on(v),this.outriggers.push({beam:v,jack:w,rod:C,pad:A,s:S,z:b})}}for(let b=0;b<uo.length;b++)for(let S of[1,-1]){let v=new lt;v.position.set(S*Ql,tc,uo[b]),v.userData.keep=!0,n.add(v);let w=Dl(t,tc,.55,{rimMat:t.rimYellow});v.add(w),this.wheels.push({obj:w,pivot:v,r:tc,x:S*Ql,z:uo[b],y:tc,steer:b===0?1:b===1?.55:0})}let a=new Qt({map:Zs("HV LIFT 60",{color:"#1b1b1b"}),transparent:!0,roughness:.5});for(let b of[1,-1]){let S=new $t(new Oe(2.4,.6),a);S.position.set(b*1.285,1.4,.8),S.rotation.y=b*Math.PI/2,r.add(S)}ne(r),this.seatObject=new we,this.seatObject.position.set(.6,3.25,4.2),n.add(this.seatObject);let l=new lt;l.position.copy(fo),l.userData.keep=!0,n.add(l),this.house=l;let c=new lt;l.add(c),fe(1.15,1.15,.25,24,i,c,0,.1,0),Le(2.35,.9,4,.08,e,c,-.15,.7,-.6),Le(2.45,1.15,1.25,.12,e,c,0,.75,-3);let h=new $t(new Oe(2.2,.3),t.hazard);h.position.set(0,.7,-3.63),h.rotation.y=Math.PI,c.add(h),Ze(.42,1.2,16,i,c,-.25,1.45,-2.55);let u=new lt;u.position.set(.95,.25,.65),c.add(u),O(.92,1.55,1.7,t.glassDark,u,0,.78,0),Le(.98,.1,1.76,.03,e,u,0,1.58,0);for(let[b,S]of[[.43,.82],[-.43,.82],[.43,-.82],[-.43,-.82]])O(.06,1.55,.06,e,u,b,.78,S);O(.96,.35,1.74,e,u,0,.17,0),this.beaconMesh=on(fe(.09,.11,.16,12,t.beacon,u,0,1.72,-.5)),O(.7,.9,.8,i,c,ec.x,ec.y-.45,ec.z),ne(c),this.opSeat=new we,this.opSeat.position.set(.95,1.6,.75),l.add(this.opSeat);let f=new lt;f.position.copy(ec),l.add(f),this.boom=f,this.sections=[];for(let b=0;b<=us;b++){let S=new lt;f.add(S);let[v,w]=P_[b],C=po+(b?.2:0);if(Le(v,w,C,.08,e,S,0,0,C/2-(b?.6:.4)),b===0){Ze(.2,1,12,i,S,0,-.1,-.2);let A=new $t(new Oe(2.6,.5),a);A.position.set(v/2+.005,0,3.5),A.rotation.y=Math.PI/2,S.add(A)}this.sections.push(S)}let d=new lt;this.sections[us].add(d),d.position.set(0,0,po-.4),O(.5,.65,.7,i,d,0,0,.2),Ze(.34,.36,18,t.steel,d,0,.05,.55),this.head=d,this.tipObj=new we,this.tipObj.position.set(0,-.2,.75),d.add(this.tipObj),this.luffRam=new Ii(l,t,.17,.12);for(let b=1;b<=us;b++)this.sections[b].userData.keep=!0;for(let b=us;b>=0;b--)ne(this.sections[b]);let p=new lt;this.game.scene.add(p),this.hookBlock=p,O(.5,.7,.32,e,p,0,-.1,0),Ze(.24,.36,16,t.steel,p,0,.1,0);let x=new jn(.17,.05,8,16,Math.PI*1.5),m=Vt(x,t.steelDark,p,0,-.7,0);m.rotation.y=Math.PI/2,fe(.05,.05,.3,8,t.steelDark,p,0,-.42,0);let g=new Qt({color:2763306,roughness:.6,metalness:.6}),y=new We(.035,.035,1);y.translate(0,0,.5),this.ropes=[Vt(y,g,this.game.scene),Vt(y,g,this.game.scene)];for(let b of this.ropes)b.castShadow=!1;let M=new We(.025,.025,1);M.translate(0,0,.5),this.slings=[];for(let b=0;b<4;b++){let S=Vt(M,new Qt({color:14201372,roughness:.7}),this.game.scene);S.visible=!1,S.castShadow=!1,this.slings.push(S)}let _=new $t(new _n(.3,.42,24),new ti({color:16766282,transparent:!0,opacity:.85,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.visible=!1,this.game.scene.add(_),this.hookMarker=_,ne(p),ne(n)}boomLen(){return po+this.ext}applyBoom(){this.house.rotation.y=this.slew,this.boom.rotation.x=-this.luff;let t=this.ext/us;for(let e=1;e<=us;e++)this.sections[e].position.z=t*e}tipWorld(t=this._t){return this.tipObj.getWorldPosition(t)}radius(){let t=this.toWorld(fo.x,fo.z);return Math.hypot(this.hook.x-t.x,this.hook.z-t.z)}capacityAt(t){let e=this.capacityTable;return J(e.k/Math.pow(Math.max(t,2.5),e.p),.5,e.max)}setMode(t){if(!(t==="work"&&Math.abs(this.speed)>.3)){if(t==="drive"&&this.load){this.game.hint?.("Set the load down before stowing the outriggers.");return}this.mode=t,this.tgt=null,this.outrigTarget=t==="work"?1:0,this.game.audio?.play("outrigger",{pos:this.pos,volume:.8})}}enter(){super.enter(),this.hookInit||this.resetHook()}resetHook(){this.root.updateMatrixWorld(!0);let t=this.tipWorld();this.hook.set(t.x,t.y-this.ropeLen,t.z),this.hookVel.set(0,0,0),this.hookInit=!0}update(t,e){this.baseUpdate(t);let i=0,n=0,r=!1,o=0,a=0,l=0,c=0,h=0,u=null;if(e){e.consume("mode")&&this.setMode(this.mode==="drive"?"work":"drive");let M=e.axis("move"),_=e.axis("tool"),b=e.axis("aux");this.mode==="drive"?(i=M.y,n=M.x,r=e.down("action")):(this.controlScheme==="simple"?u={x:M.x,y:M.y}:(o=-M.x,a=M.y,l=_.x),c=-_.y,h=-b.x,e.consume("action")&&this.toggleHook())}let f=this.outrig>.98;(this.mode==="work"||this.outrig>0)&&(r=!0),this.driveWheeled(t,this.mode==="drive"&&this.outrig<.02?i:0,n,r||!this.occupied),this.outrig=ye(this.outrig,this.outrigTarget,t/3.2);for(let M of this.outriggers){let _=J(this.outrig*1.6,0,1),b=J(this.outrig*1.6-.6,0,1);M.beam.position.x=M.s*_*2.05,M.jack.position.y=0,M.rod.position.y=-.4-b*.45,M.pad.position.y=-.95-b*.45}this.jackLift=J(this.outrig*1.6-.6,0,1)*.12;let d=this.vel,p=this.radius(),x=this.load?this.load.e.weight:0,m=this.capacityAt(p);this.capacity=m,this.utilization=x/m,this.overload=this.utilization>=1,this.overload&&(a<0&&(a=0),l>0&&(l=0),c<0&&(c=0));let g=f?1:0,y=us*C_+this.boomBoost;if(d.rope=ye(d.rope,c*1.6*this.winchBoost*g,4*t),this.controlScheme==="simple"&&this.mode==="work"?f?this.simpleControl(t,u,y):this.tgt=null:(this.tgt=null,d.slew=ye(d.slew,o*.26*this.winchBoost*g,.35*t),d.luff=ye(d.luff,a*.13*g,.4*t),d.ext=ye(d.ext,l*1.25*g,3*t),this.slew+=d.slew*t,this.luff=J(this.luff+d.luff*t,0,1.38),(this.luff===0||this.luff===1.38)&&(d.luff=0),this.ext=J(this.ext+d.ext*t,0,y),(this.ext===0||this.ext===y)&&(d.ext=0)),!f&&this.outrig<.5&&(this.slew=ye(this.slew,Math.round(this.slew/(Math.PI*2))*Math.PI*2,.4*t),this.luff=ye(this.luff,0,.2*t),this.ext=ye(this.ext,0,2*t),this.ropeLen=ye(this.ropeLen,2,2*t)),this.hydraulicDemand=Math.abs(d.slew)*2+Math.abs(d.luff)*4+Math.abs(d.ext)*.5+Math.abs(d.rope)*.3,this.applyBoom(),this._settle(t),this.outrig>.6){let M=J((this.outrig-.6)/.4,0,1);this.pitch*=1-M,this.roll*=1-M,this.y+=this.jackLift}this.applyTransform(),this.updateWheels(t),this.root.updateMatrixWorld(!0),this.boom.updateMatrix(),this._a.set(-.25,.55,.9),this._b.set(0,-.5,3.6).applyMatrix4(this.boom.matrix),this.luffRam.set(this._a,this._b.clone(),1.9),this.ropeLen=J(this.ropeLen+d.rope*t,1.2,40),this.updateHook(t,h),this.beaconMesh&&(this.beaconMesh.material.emissiveIntensity=this.engineOn?.5+.5*Math.max(0,Math.sin(this.game.time*8)):.1)}simpleControl(t,e,i){let n=this.toWorld(fo.x,fo.z,{});if(!this.tgt){let Q=this.tipWorld();this.tgt={x:Q.x,z:Q.z}}let r=this.tgt,o=this._cd||(this._cd=new R);this.game.camera.getWorldDirection(o);let a=o.x,l=o.z,c=Math.hypot(a,l)||1;a/=c,l/=c;let h=-l,u=a,f=3.2*this.winchBoost;e&&(e.x||e.y)&&(r.x+=(a*e.y+h*e.x)*f*t,r.z+=(l*e.y+u*e.x)*f*t);let d=po+.35,p=po+.35+i,x=r.x-n.x,m=r.z-n.z,g=Math.hypot(x,m)||.001,y=this.radius(),M=(p-1.9)*.97;this.overload&&(M=Math.min(M,y));let _=J(g,3.5,M);_!==g&&(x*=_/g,m*=_/g,g=_,r.x=n.x+x,r.z=n.z+m);let b=g+1.9,S=J(b/Math.cos(1.13),d,p),v=J(Math.acos(J(b/S,0,1)),0,1.38),w=Math.cos(this.heading),C=Math.sin(this.heading),A=x*w-m*C,L=x*C+m*w,U=Math.atan2(A,L),z=this.vel,I=this.slew,k=this.luff,W=this.ext,B=.3*this.winchBoost*t;this.slew+=J(bn(this.slew,U),-B,B),this.luff=ye(this.luff,v,.16*t),this.ext=ye(this.ext,J(S-d,0,i),1.6*t),z.slew=(this.slew-I)/t,z.luff=(this.luff-k)/t,z.ext=(this.ext-W)/t;let nt=this.tipWorld(),X=Math.hypot(r.x-nt.x,r.z-nt.z);X>3&&(r.x=nt.x+(r.x-nt.x)*3/X,r.z=nt.z+(r.z-nt.z)*3/X)}updateHook(t,e){this.hookInit||this.resetHook();let i=this.tipWorld(),n=this.hook,r=this.hookVel,o=9.81;r.y-=o*t;let a=this.load?.35:.5;r.multiplyScalar(1-a*t);let l=this._lastTip||(this._lastTip=i.clone()),c=(i.x-l.x)/Math.max(t,1e-4),h=(i.z-l.z)/Math.max(t,1e-4);l.copy(i);let u=(this.controlScheme==="simple"?2.6:.5)*(this.load?.85:1);r.x-=(r.x-c)*Math.min(1,u*t),r.z-=(r.z-h)*Math.min(1,u*t),n.addScaledVector(r,t);let f=n.x-i.x,d=n.y-i.y,p=n.z-i.z,x=Math.hypot(f,d,p);if(x>this.ropeLen){let _=f/x,b=d/x,S=p/x;n.set(i.x+_*this.ropeLen,i.y+b*this.ropeLen,i.z+S*this.ropeLen);let v=r.x*_+r.y*b+r.z*S;v>0&&r.set(r.x-v*_,r.y-v*b,r.z-v*S)}this.resting=!1;let m=this.game.jobs?.plotNear(n.x,n.z),g=(_,b,S)=>m?m.supportAt(_,b,S):this.game.world.terrain.heightAt(_,b);if(this.load){let _=this.load;this.loadYawVel=ye(this.loadYawVel,e*.55,1.5*t),_.yaw+=this.loadYawVel*t;let b=_.slot,S=Math.hypot(n.x-b.x,n.z-b.z),v=n.y-this.rigging-_.built.lift.y<b.y+2.2;if(S<3&&v&&Math.abs(e)<.01){let k=bn(_.yaw,b.yaw);if(_.e.kind==="floor"||_.e.roof==="flat"){let W=bn(_.yaw,b.yaw+Math.PI);Math.abs(W)<Math.abs(k)&&(k=W)}_.yaw+=J(k,-.5*t,.5*t)*(S<1.5?1.5:.8),S<1.4&&(r.x+=((b.x-n.x)*.9-r.x*.6)*t,r.z+=((b.z-n.z)*.9-r.z*.6)*t)}let w=_.built.lift,C=Math.cos(_.yaw),A=Math.sin(_.yaw),L=w.x*C+w.z*A,U=-w.x*A+w.z*C;_.pos.set(n.x-L,n.y-this.rigging-w.y,n.z-U);let z=-1/0;for(let[k,W]of _.built.feet){let B=_.pos.x+k*C+W*A,nt=_.pos.z-k*A+W*C,X=g(B,nt,_);z=Math.max(z,X-_.pos.y)}z>-.01&&(_.pos.y+=Math.max(0,z),n.y+=Math.max(0,z),r.y<0&&(r.y=0),r.x*=1-Math.min(1,7*t),r.z*=1-Math.min(1,7*t),this.resting=!0,!this._wasResting&&this._lastVy<-.8&&this.game.audio?.play("panelDown",{pos:n,volume:.7})),this._lastVy=r.y,this._wasResting=this.resting,_.obj.position.copy(_.pos),_.obj.rotation.y=_.yaw;let I=m&&_.plot===m?m.checkSlot(_):null;if(this.slotCheck=I,_.ghost){_.ghost.visible=!0;let k=I&&I.ok;_.ghost.traverse(W=>{W.isMesh&&(W.material=k?Ot().ghostOk:Ot().ghost)})}}else{let _=g(n.x,n.z,null)+.75;n.y<_&&(n.y=_,r.y<0&&(r.y=0),r.x*=1-Math.min(1,6*t),r.z*=1-Math.min(1,6*t),this.resting=!0),this.slotCheck=null}let y=this.hookBlock;y.position.set(n.x,n.y+.45,n.z),y.rotation.y=this.load?this.load.yaw:this.heading+this.slew;for(let _=0;_<2;_++){let b=this.ropes[_],S=(_-.5)*.18,v=i.x+Math.cos(this.heading+this.slew)*S,w=i.z-Math.sin(this.heading+this.slew)*S,C=n.x+Math.cos(this.heading+this.slew)*S,A=n.y+.55,L=n.z-Math.sin(this.heading+this.slew)*S;b.position.set(v,i.y,w);let U=Math.hypot(C-v,A-i.y,L-w);b.scale.set(1,1,Math.max(.01,U)),b.lookAt(C,A,L)}if(this.load){let _=this.load,b=_.built.rigging,S=Math.cos(_.yaw),v=Math.sin(_.yaw);for(let w=0;w<4;w++){let C=this.slings[w];if(w>=b.length){C.visible=!1;continue}let[A,L,U]=b[w],z=_.pos.x+A*S+U*v,I=_.pos.y+L,k=_.pos.z-A*v+U*S;C.visible=!0,C.position.set(n.x,n.y-.7,n.z),C.scale.set(1,1,Math.max(.01,Math.hypot(z-n.x,I-n.y+.7,k-n.z))),C.lookAt(z,I,k)}}else for(let _ of this.slings)_.visible=!1;let M=this.occupied&&this.mode==="work";if(this.hookMarker.visible=M,M){let _=g(n.x,n.z,this.load);this.hookMarker.position.set(n.x,_+.06,n.z)}}toggleHook(){let t=this.game.jobs;if(this.load){if(!this.resting){this.game.hint?.("Lower the load until it rests, then release it."),this.game.audio?.play("uiError",{volume:.5});return}let n=this.load;this.load=null,n.hooked=!1,t?.onRelease(n,this),this.game.audio?.play("chain",{pos:this.hook,volume:.7});return}let e=t?.pickupCandidate(this.hook);if(!e){this.game.hint?.("Bring the hook right above a lifting point (the steel lugs) to hook on."),this.game.audio?.play("uiError",{volume:.5});return}this.load=e,e.state="hooked",e.hooked=!0;let i=e.built.lift;this.rigging=J(this.hook.y-(e.pos.y+i.y),.9,2.4),this.loadYawVel=0,this.game.audio?.play("chain",{pos:this.hook,volume:.8}),t?.onHook(e,this)}focus(){let t=super.focus();this.mode==="work"&&(t.pos=(this._fp||(this._fp=new R)).set((this.pos.x+this.hook.x)/2,Math.min(this.hook.y,this.pos.y+6),(this.pos.z+this.hook.z)/2),t.follow=!1,t.height=1,this.root.updateMatrixWorld(!0),t.cab={pos:this.opSeat.getWorldPosition(new R),quat:this.house.getWorldQuaternion(new ze)},t.cabYawHint=0,t.cabPitchHint=.25);let e=this.tipWorld(new R);return t.hook={from:new R(e.x,e.y-.6,e.z),at:new R(this.hook.x,this.hook.y-2,this.hook.z)},t.heading=this.heading+this.slew,t}hud(){return{speed:Math.abs(this.speed)*3.6,mode:this.mode,outrig:this.outrig,radius:this.radius(),boom:this.boomLen(),luff:this.luff,hookH:this.hook.y-this.game.world.terrain.heightAt(this.hook.x,this.hook.z),load:this.load?this.load.e.weight:0,capacity:this.capacity||this.capacityAt(this.radius()),util:this.utilization,overload:this.overload,resting:this.resting,slot:this.slotCheck,rpm:this.rpm}}serialize(){return{...super.serialize(),sl:+this.slew.toFixed(3),lf:+this.luff.toFixed(3),ex:+this.ext.toFixed(2),rl:+this.ropeLen.toFixed(2),m:this.mode}}restore(t){super.restore(t),t&&(this.slew=t.sl||0,this.luff=t.lf||0,this.ext=t.ex||0,this.ropeLen=t.rl||3.2,t.m==="work"&&(this.mode="work",this.outrig=this.outrigTarget=1),this.applyBoom(),this.root.updateMatrixWorld(!0),this.resetHook())}};var I_={excavator:'<svg viewBox="0 0 64 40"><path d="M6 30h30v6H6z M10 24h22v6H10z M16 14h10v10H16z M26 18l14-12 14 6-4 4-10-3-10 9z M50 12l6 14-8 2-4-10z" fill="currentColor"/></svg>',truck:'<svg viewBox="0 0 64 40"><path d="M4 12h32l6 10v10H4z M42 16h10l8 8v8H42z" fill="currentColor"/><circle cx="14" cy="34" r="5" fill="currentColor"/><circle cx="26" cy="34" r="5" fill="currentColor"/><circle cx="52" cy="34" r="5" fill="currentColor"/></svg>',mixer:'<svg viewBox="0 0 64 40"><ellipse cx="24" cy="18" rx="18" ry="11" fill="currentColor"/><path d="M42 14h10l8 8v10H42z M4 28h40v4H4z" fill="currentColor"/><circle cx="14" cy="34" r="5" fill="currentColor"/><circle cx="52" cy="34" r="5" fill="currentColor"/></svg>',crane:'<svg viewBox="0 0 64 40"><path d="M4 26h52v6H4z M20 20h14v6H20z M24 22L58 4l2 3-34 18z M56 6v22" stroke="currentColor" stroke-width="2" fill="currentColor"/><circle cx="12" cy="34" r="4" fill="currentColor"/><circle cx="46" cy="34" r="4" fill="currentColor"/></svg>'},Jh={excavator:"Excavator",truck:"Dump Truck",mixer:"Mixer",crane:"Crane"},nc=class{constructor(t){this.game=t;let e=document.getElementById("ui");this.root=e,e.innerHTML=`
      <div class="hud-tl">
        <div class="money"><span class="coin">$</span><span id="money">0</span></div>
        <div class="contract" id="contract">
          <div class="c-title" id="c-title"></div>
          <div class="c-sub" id="c-sub"></div>
          <div class="c-items" id="c-items"></div>
        </div>
      </div>
      <div class="hud-tr">
        <canvas id="minimap" width="180" height="180"></canvas>
        <div class="tr-buttons">
          <button class="ibtn" id="btn-mute" title="Sound on / off">\u{1F50A}</button>
          <button class="ibtn" id="btn-shop" title="Upgrades (O)">\u{1F6E0}</button>
          <button class="ibtn" id="btn-help" title="Controls (F1)">?</button>
          <button class="ibtn" id="btn-pause" title="Pause (P)">\u275A\u275A</button>
        </div>
      </div>
      <div class="hud-bl" id="keys"></div>
      <div class="hud-br" id="machine"></div>
      <div class="prompt" id="prompt"></div>
      <div class="hint" id="hint"></div>
      <div class="toasts" id="toasts"></div>
      <div class="banner" id="banner"><div class="b-title"></div><div class="b-text"></div></div>
      <div class="waypoint" id="waypoint"><div class="wp-arrow"></div><div class="wp-label"></div></div>
      <div class="fleet" id="fleet"></div>
      <div class="fade" id="fade"></div>
      <div class="lmi" id="lmi"></div>
    `,this.el=r=>e.querySelector("#"+r),this.moneyEl=this.el("money"),this.titleEl=this.el("c-title"),this.subEl=this.el("c-sub"),this.itemsEl=this.el("c-items"),this.keysEl=this.el("keys"),this.machineEl=this.el("machine"),this.promptEl=this.el("prompt"),this.hintEl=this.el("hint"),this.toastsEl=this.el("toasts"),this.bannerEl=this.el("banner"),this.wpEl=this.el("waypoint"),this.fleetEl=this.el("fleet"),this.fadeEl=this.el("fade"),this.map=this.el("minimap"),this.mapCtx=this.map.getContext("2d"),this.lastKeys="",this.lastItems="",this.lastMachine="",this.hintTimer=0,this.bannerTimer=0,this.shownMoney=0,this._v=new R,this.buildFleet(),this.el("btn-pause").onclick=()=>t.menus?.openPause(),this.el("btn-help").onclick=()=>t.menus?.openHelp(),this.el("btn-shop").onclick=()=>t.menus?.openShop();let i=this.el("btn-mute"),n=()=>{i.textContent=t.settings.master>0?"\u{1F50A}":"\u{1F507}"};i.onclick=()=>{t.settings.master>0?(this._lastMaster=t.settings.master,t.setSetting("master",0)):t.setSetting("master",this._lastMaster||.85),n()},n();for(let r of e.querySelectorAll("button"))r.addEventListener("pointerdown",o=>o.stopPropagation());this.drawMapBase()}buildFleet(){let t=this.game;this.fleetEl.innerHTML="",t.vehicles.forEach((e,i)=>{let n=document.createElement("button");n.className="fleet-btn",n.innerHTML=`<span class="fk">${i+1}</span>${I_[e.type]||""}<span class="fn">${Jh[e.type]||e.name}</span>`,n.onclick=()=>t.callMachine(e),n.addEventListener("pointerdown",r=>r.stopPropagation()),this.fleetEl.appendChild(n),e._fleetBtn=n})}toast(t,e="",i=""){let n=document.createElement("div");for(n.className="toast "+i,n.innerHTML=`<b>${t}</b>${e?`<span>${e}</span>`:""}`,this.toastsEl.appendChild(n),setTimeout(()=>n.classList.add("out"),2300),setTimeout(()=>n.remove(),2900);this.toastsEl.children.length>4;)this.toastsEl.firstChild.remove()}banner(t,e,i=4.5){this.bannerEl.querySelector(".b-title").textContent=t,this.bannerEl.querySelector(".b-text").textContent=e,this.bannerEl.classList.add("show"),this.bannerTimer=i}hint(t,e=4){this.hintEl.textContent=t,this.hintEl.classList.add("show"),this.hintTimer=e}fade(t){this.fadeEl.classList.toggle("on",t)}update(t){let e=this.game,i=e.jobs.money;this.shownMoney+=(i-this.shownMoney)*Math.min(1,t*6),Math.abs(i-this.shownMoney)<1&&(this.shownMoney=i),this.moneyEl.textContent=nn(this.shownMoney).slice(1);let n=e.jobs.objectives(),r=JSON.stringify(n);r!==this.lastItems&&(this.lastItems=r,this.titleEl.textContent=n.title,this.subEl.textContent=n.sub,this.itemsEl.innerHTML=n.items.map(o=>`<div class="c-item ${o.progress>=1?"done":""}"><div class="c-row"><span>${o.text}</span><span class="c-val">${o.label}</span></div><div class="bar"><i style="width:${Math.round(o.progress*100)}%"></i></div></div>`).join("")),this.hintTimer>0&&(this.hintTimer-=t,this.hintTimer<=0&&this.hintEl.classList.remove("show")),this.bannerTimer>0&&(this.bannerTimer-=t,this.bannerTimer<=0&&this.bannerEl.classList.remove("show")),this.updatePrompt(),this.updateKeys(),this.updateMachine(),this.updateWaypoint(),this.updateFleet(),this.drawMap()}updatePrompt(){let t=this.game,e="",i=n=>`<kbd>${t.input.keyLabel(n)}</kbd>`;if(t.active){let n=t.active;if(n.type==="mixer"){let r=n.hud();r.loading?e="Loading concrete\u2026 "+Math.round(r.load/n.capacity*100)+"%":r.inBay&&r.load>=n.capacity-.01&&(e="Drum full - drive to the formwork")}if(n.type==="crane"&&n.mode==="work"&&n.outrig<.98&&(e="Setting up outriggers\u2026"),n.type==="crane"&&n.mode==="work"&&n.outrig>=.98&&!n.load&&t.jobs.pickupCandidate(n.hook)&&(e=(t.touch?"Tap HOOK":i("Space"))+" Hook on"),n.type==="crane"&&n.load){let r=n.hud();r.slot&&r.slot.ok&&r.resting?e=(t.touch?"Tap HOOK":i("Space"))+" Release - it fits!":r.resting&&(e=(t.touch?"Tap HOOK":i("Space"))+" Release here")}}else{let n=t.nearestVehicle();n&&(e=(t.touch?"":i("KeyF")+" ")+"Get in the "+(Jh[n.type]||n.name))}e!==this._prompt&&(this._prompt=e,this.promptEl.innerHTML=e,this.promptEl.classList.toggle("show",!!e))}updateKeys(){let t=this.game;if(t.touch||!t.settings.hints){this.lastKeys&&(this.keysEl.innerHTML="",this.lastKeys="");return}let e=o=>`<kbd>${t.input.keyLabel(o)}</kbd>`,i=[],n=t.active;n?n.type==="excavator"?n.mode==="drive"?i.push([e("KeyW")+e("KeyS"),"Tracks fwd / back"],[e("KeyA")+e("KeyD"),"Turn"],[e("ArrowUp")+e("ArrowDown"),"Boom up / down"],[e("ArrowLeft")+e("ArrowRight"),"Bucket curl / open"],[e("Tab"),"<b>DIG mode</b>"]):i.push([e("KeyW")+e("KeyS"),"Raise / lower arm"],[e("KeyA")+e("KeyD"),"Swing"],[e("ArrowUp")+e("ArrowDown"),"Reach out / pull in"],[e("ArrowLeft"),"Scoop (curl)"],[e("ArrowRight"),"Dump (open)"],[e("Tab"),"DRIVE mode"]):n.type==="truck"?i.push([e("KeyW")+e("KeyA")+e("KeyS")+e("KeyD"),"Drive"],[e("Space"),"Brake"],[e("ArrowUp")+e("ArrowDown"),"Tip body up / down"],[e("KeyH"),"Horn"]):n.type==="mixer"?i.push([e("KeyW")+e("KeyA")+e("KeyS")+e("KeyD"),"Drive"],[e("Space"),"Brake"],["Stop under chute","Load concrete"],[e("ArrowUp"),"Pour (hold)"],[e("KeyQ")+e("KeyE"),"Swing chute"]):n.type==="crane"&&(n.mode==="drive"?i.push([e("KeyW")+e("KeyA")+e("KeyS")+e("KeyD"),"Drive"],[e("Space"),"Brake"],[e("Tab"),"<b>Set up outriggers</b>"]):n.controlScheme==="simple"?i.push([e("KeyW")+e("KeyA")+e("KeyS")+e("KeyD"),"Move the hook"],[e("ArrowUp")+e("ArrowDown"),"Hoist up / down"],[e("KeyQ")+e("KeyE"),"Turn load"],[e("Space"),"Hook / release"],[e("Tab"),"Stow & drive"]):i.push([e("KeyA")+e("KeyD"),"Slew"],[e("KeyW")+e("KeyS"),"Boom up / down"],[e("ArrowLeft")+e("ArrowRight"),"Telescope in / out"],[e("ArrowUp")+e("ArrowDown"),"Hoist up / down"],[e("KeyQ")+e("KeyE"),"Turn load"],[e("Space"),"Hook / release"],[e("Tab"),"Stow & drive"])):i.push([e("KeyW")+e("KeyA")+e("KeyS")+e("KeyD"),"Walk"],[e("ShiftLeft"),"Run"],[e("KeyF"),"Get in"],["1-4","Call a machine"],["Mouse drag","Look"]),n&&i.push([e("KeyF"),"Get out"],[e("KeyC"),"Camera"]);let r=i.map(([o,a])=>`<div class="krow"><span class="kk">${o}</span><span>${a}</span></div>`).join("");r!==this.lastKeys&&(this.lastKeys=r,this.keysEl.innerHTML=r)}updateMachine(){let t=this.game,e=t.active;if(!e){this.lastMachine&&(this.machineEl.innerHTML="",this.machineEl.classList.remove("show"),this.lastMachine="");return}let i=e.hud(),n=`<div class="m-name">${Jh[e.type]||e.name}${i.mode?`<span class="badge ${i.mode}">${i.mode==="dig"?"DIG":i.mode==="work"?"CRANE":"DRIVE"}</span>`:""}</div>`,r=(o,a,l,c,h="")=>`<div class="gauge ${h}"><div class="g-row"><span>${o}</span><span>${a.toFixed(a<10?1:0)}${c} / ${l}${c}</span></div><div class="bar"><i style="width:${J(a/l*100,0,100)}%"></i></div></div>`;if((e.type!=="crane"||i.mode!=="work")&&(n+=`<div class="speed"><b>${Math.round(i.speed)}</b> km/h${i.gear!==void 0?`<span class="gear">${i.gear<0?"R":i.speed<.5?"N":i.gear}</span>`:""}</div>`),e.type==="excavator"&&(n+=r("Bucket",i.fill,i.capacity," m\xB3")),e.type==="truck"&&(n+=r("Load",i.load,i.capacity," m\xB3")+(i.tip>.02?`<div class="g-note">Body raised ${Math.round(i.tip*57)}\xB0</div>`:"")),e.type==="mixer"&&(n+=r("Concrete",i.load,i.capacity," m\xB3","grey")+(i.pour>.05?'<div class="g-note pour">Pouring\u2026</div>':"")),e.type==="crane"&&i.mode==="work"){let o=J(i.util,0,1.2);n+=`<div class="crane-info"><div><span>Radius</span><b>${i.radius.toFixed(1)} m</b></div><div><span>Boom</span><b>${i.boom.toFixed(1)} m</b></div><div><span>Hook</span><b>${i.hookH.toFixed(1)} m</b></div><div><span>Load</span><b>${i.load.toFixed(1)} t</b></div></div>`,n+=`<div class="gauge lmi-g ${i.overload?"over":o>.85?"warn":""}"><div class="g-row"><span>Load moment</span><span>${Math.round(o*100)}% \xB7 max ${i.capacity.toFixed(1)} t</span></div><div class="bar"><i style="width:${Math.min(100,o*100)}%"></i></div></div>`,i.overload&&(n+='<div class="g-note warn">OVERLOAD - raise the boom or pull it in</div>')}n!==this.lastMachine&&(this.lastMachine=n,this.machineEl.innerHTML=n,this.machineEl.classList.add("show"))}updateWaypoint(){let t=this.game,e=t.jobs.waypoint();if(!e||t.menus?.open){this.wpEl.style.display="none";return}let i=t.world.terrain,n=e.y!==void 0?e.y+1.2:i.heightAt(e.x,e.z)+3.5,r=this._v.set(e.x,n,e.z),o=t.camera,a=t.active?t.active.pos:t.player.pos,l=Math.hypot(e.x-a.x,e.z-a.z);r.project(o);let c=window.innerWidth,h=window.innerHeight,u=(r.x*.5+.5)*c,f=(-r.y*.5+.5)*h,d=r.z>1;d&&(u=c-u,f=h-f);let p=46,x=d||u<p||u>c-p||f<p+60||f>h-p-70;if(l<7&&!x&&e.label!=="Target"&&e.label!=="Next element"){this.wpEl.style.display="none";return}if(u=J(u,p,c-p),f=J(f,p+60,h-p-70),this.wpEl.style.display="block",this.wpEl.style.transform=`translate(${u}px, ${f}px)`,this.wpEl.classList.toggle("edge",x),x){let g=Math.atan2(f-h/2,u-c/2);this.wpEl.querySelector(".wp-arrow").style.transform=`rotate(${g+Math.PI/2}rad)`}else this.wpEl.querySelector(".wp-arrow").style.transform="";let m=e.label+(l>8?" \xB7 "+Math.round(l)+" m":"");m!==this._wpLabel&&(this._wpLabel=m,this.wpEl.querySelector(".wp-label").textContent=m)}updateFleet(){for(let t of this.game.vehicles)t._fleetBtn&&t._fleetBtn.classList.toggle("active",t===this.game.active)}drawMapBase(){let t=document.createElement("canvas");t.width=t.height=360;let e=t.getContext("2d"),i=360/224,n=o=>(o+112)*i;e.fillStyle="#3d5a2e",e.fillRect(0,0,360,360),e.fillStyle="#2d4523",e.fillRect(0,0,360,10*i),e.fillRect(0,350-10*i,360,30);let r={depot:"#7d7a72",plant:"#a7a7a2",spoil:"#6b4a2f",quarry:"#8a8579"};for(let o in Ie){let a=Ie[o];e.fillStyle=r[o],e.fillRect(n(a.x-a.w/2),n(a.z-a.d/2),a.w*i,a.d*i)}e.strokeStyle="#2b2d30",e.lineCap="butt";for(let o of as)e.lineWidth=o.w*i,e.beginPath(),e.moveTo(n(o.x0),n(o.z0)),e.lineTo(n(o.x1),n(o.z1)),e.stroke();e.strokeStyle="#8f8a80";for(let o of Ys)e.lineWidth=o.w*i,e.beginPath(),e.moveTo(n(o.x0),n(o.z0)),e.lineTo(n(o.x1),n(o.z1)),e.stroke();e.fillStyle="rgba(255,255,255,0.85)",e.font="bold 15px Arial",e.textAlign="center",e.fillText("DEPOT",n(Ie.depot.x),n(Ie.depot.z)+5),e.fillText("PLANT",n(Ie.plant.x),n(Ie.plant.z)+5),e.fillText("SPOIL",n(Ie.spoil.x),n(Ie.spoil.z)+5),e.fillText("GRAVEL",n(Ie.quarry.x),n(Ie.quarry.z)+5),this.mapBase=t}drawMap(){let t=this.game,e=this.mapCtx,i=180,n=70,r=t.active?t.active.pos:t.player.pos,o=i/2/n;e.save(),e.clearRect(0,0,i,i),e.beginPath(),e.arc(i/2,i/2,i/2-2,0,Math.PI*2),e.clip();let a=360/224,l=(r.x+112)*a,c=(r.z+112)*a,h=n*2*a;e.drawImage(this.mapBase,l-h/2,c-h/2,h,h,0,0,i,i);let u=(p,x)=>[i/2+(p-r.x)*o,i/2+(x-r.z)*o];for(let p of t.jobs.plots){let[x,m]=u(p.def.x,p.def.z),g=p===t.jobs.plot;e.fillStyle=p.state==="done"?"#c9b9a0":g?"rgba(242,183,5,0.55)":"rgba(255,255,255,0.18)",e.fillRect(x-p.lot.hx*o,m-p.lot.hz*o,p.lot.hx*2*o,p.lot.hz*2*o),p.state==="done"&&(e.fillStyle="#a0522d",e.fillRect(x-p.pit.hx*o,m-p.pit.hz*o,p.pit.hx*2*o,p.pit.hz*2*o))}for(let p of t.vehicles){let[x,m]=u(p.pos.x,p.pos.z);e.save(),e.translate(x,m),e.rotate(-p.heading),e.fillStyle=p===t.active?"#ffd23f":"#f0a020",e.strokeStyle="#222",e.lineWidth=1,e.fillRect(-3,-5,6,10),e.strokeRect(-3,-5,6,10),e.restore()}let f=t.jobs.waypoint();if(f){let[p,x]=u(f.x,f.z),m=p-i/2,g=x-i/2,y=Math.hypot(m,g);y>i/2-10&&(p=i/2+m/y*(i/2-10),x=i/2+g/y*(i/2-10)),e.fillStyle="#4fc3ff",e.strokeStyle="#fff",e.lineWidth=2,e.beginPath(),e.arc(p,x,5,0,Math.PI*2),e.fill(),e.stroke()}e.translate(i/2,i/2);let d=t.rig.yaw;e.rotate(-d),e.fillStyle="#fff",e.beginPath(),e.moveTo(0,-7),e.lineTo(5,6),e.lineTo(0,3),e.lineTo(-5,6),e.closePath(),e.fill(),e.restore(),e.strokeStyle="rgba(255,255,255,0.5)",e.lineWidth=2,e.beginPath(),e.arc(i/2,i/2,i/2-2,0,Math.PI*2),e.stroke(),e.fillStyle="#fff",e.font="bold 12px Arial",e.textAlign="center",e.fillText("N",i/2,14)}};var jh=[{id:"bucket",title:"Bigger bucket",desc:"+0.4 m\xB3 per scoop",prices:[5e3,9e3]},{id:"hydraulics",title:"Hydraulic pump",desc:"Excavator arm moves 25% faster",prices:[4e3,8e3]},{id:"body",title:"Truck body extension",desc:"+3 m\xB3 per load",prices:[6e3,1e4]},{id:"engine",title:"Turbo engines",desc:"Trucks and mixer: +20% power and top speed",prices:[4e3,8e3]},{id:"drum",title:"Large mixer drum",desc:"+2 m\xB3 of concrete per trip",prices:[5e3,9e3]},{id:"winch",title:"Crane winch & slew motors",desc:"Hoist and slew 35% faster",prices:[4e3,7e3]},{id:"boom",title:"Extra boom section",desc:"+6 m of reach",prices:[9e3]}],mo=[{id:"yellow",title:"Hardhat Yellow",color:15774234,price:0},{id:"orange",title:"Safety Orange",color:15234588,price:3e3},{id:"white",title:"Arctic White",color:15330542,price:3e3},{id:"green",title:"Forest Green",color:4028995,price:4e3},{id:"blue",title:"Royal Blue",color:3104680,price:4e3},{id:"black",title:"Night Black",color:2763824,price:6e3}],sc=class{constructor(t){this.game=t;let e=document.createElement("div");e.className="modal-wrap",e.innerHTML='<div class="modal" id="modal"></div>',document.body.appendChild(e),this.wrap=e,this.box=e.querySelector("#modal"),this.open=null,e.addEventListener("pointerdown",i=>i.stopPropagation()),e.addEventListener("click",i=>{i.target===e&&this.open!=="result"&&this.close()})}show(t,e){let i=this.game;this.open||(i.setPaused(!0),i.audio?.play("uiOpen")),this.open=t,this.box.innerHTML=e,this.wrap.classList.add("show");for(let n of this.box.querySelectorAll("button"))n.addEventListener("pointerenter",()=>i.audio?.play("uiTick",{volume:.4}))}close(){this.open&&(this.open=null,this.wrap.classList.remove("show"),this.game.audio?.play("uiClose"),this.game.setPaused(!1))}bind(t,e){let i=this.box.querySelector(t);i&&(i.onclick=n=>{this.game.audio?.play("uiClick"),e(n)})}openPause(){if(this.open==="pause")return this.close();this.show("pause",`<h2>Paused</h2><p>${this.game.jobs.objectives().title}</p>
      <div class="mbtns">
        <button class="mbtn primary" id="m-resume">Resume</button>
        <button class="mbtn" id="m-shop">Upgrades</button>
        <button class="mbtn" id="m-help">Controls</button>
        <button class="mbtn" id="m-settings">Settings</button>
        ${this.game.jobs.plot?"":'<button class="mbtn" id="m-valley">Start a new valley (+25% pay)</button>'}
      </div>`),this.bind("#m-valley",()=>this.game.newValley()),this.bind("#m-resume",()=>this.close()),this.bind("#m-shop",()=>this.openShop()),this.bind("#m-help",()=>this.openHelp()),this.bind("#m-settings",()=>this.openSettings())}openSettings(){let t=this.game,e=t.settings,i=(n,r)=>`<span class="seg" data-key="${n}">${r.map(([o,a])=>`<button data-v="${o}" class="${String(e[n])===String(o)?"on":""}">${a}</button>`).join("")}</span>`;this.show("settings",`<h2>Settings</h2>
      <div class="setting"><span>Master volume</span><input type="range" min="0" max="1" step="0.05" value="${e.master}" data-key="master"></div>
      <div class="setting"><span>Effects</span><input type="range" min="0" max="1" step="0.05" value="${e.sfx}" data-key="sfx"></div>
      <div class="setting"><span>Music</span><input type="range" min="0" max="1" step="0.05" value="${e.music}" data-key="music"></div>
      <div class="setting"><span>Graphics</span>${i("quality",[["low","Low"],["medium","Medium"],["high","High"]])}</div>
      <div class="setting"><span>Excavator controls</span>${i("scheme",[["simple","Simple"],["pro","Pro"]])}</div>
      <div class="setting"><span>Key hints</span>${i("hints",[["true","On"],["false","Off"]])}</div>
      <div class="setting"><span>Camera follows machine</span>${i("follow",[["true","On"],["false","Off"]])}</div>
      <div class="mbtns"><button class="mbtn primary" id="m-back">Done</button><button class="mbtn" id="m-reset">Start over</button></div>`);for(let n of this.box.querySelectorAll("input[type=range]"))n.oninput=()=>t.setSetting(n.dataset.key,parseFloat(n.value));for(let n of this.box.querySelectorAll(".seg"))for(let r of n.querySelectorAll("button"))r.onclick=()=>{t.audio?.play("uiClick");let o=r.dataset.v;o==="true"?o=!0:o==="false"&&(o=!1),t.setSetting(n.dataset.key,o);for(let a of n.querySelectorAll("button"))a.classList.toggle("on",a===r)};this.bind("#m-back",()=>this.close()),this.bind("#m-reset",()=>this.openReset())}openReset(){this.show("reset",`<h2>Start over?</h2><p>This wipes your money, upgrades and every building in the valley.</p>
      <div class="row2"><button class="mbtn" id="m-no">Keep playing</button><button class="mbtn primary" id="m-yes">Start over</button></div>`),this.bind("#m-no",()=>this.openSettings()),this.bind("#m-yes",()=>this.game.resetProgress())}openHelp(){let t=this.game,e=n=>`<kbd>${t.input.keyLabel(n)}</kbd>`,i=(n,r)=>`<div class="krow"><span>${r}</span><span>${n}</span></div>`;this.show("help",`<h2>How to build</h2>
      <p>1. Dig the pit with the <b>excavator</b> and load the <b>dump truck</b>. 2. Tip the spoil at the <b>Spoil Yard</b>. 3. Fetch concrete with the <b>mixer</b> and pour the slab. 4. Set the walls and roof with the <b>crane</b>.</p>
      <div class="help-grid">
        <h3>On foot</h3>${i(e("KeyW")+e("KeyA")+e("KeyS")+e("KeyD"),"Walk")}${i(e("KeyF"),"Get in / out")}${i("1 \u2013 4","Call a machine")}${i("Drag / wheel","Camera")}
        <h3>Excavator</h3>${i(e("Tab"),"Drive / Dig mode")}${i(e("KeyW")+e("KeyS"),"Arm up / down")}${i(e("KeyA")+e("KeyD"),"Swing")}${i(e("ArrowUp")+e("ArrowDown"),"Reach out / in")}${i(e("ArrowLeft"),"Scoop")}${i(e("ArrowRight"),"Dump")}
        <h3>Trucks</h3>${i(e("KeyW")+e("KeyA")+e("KeyS")+e("KeyD"),"Drive")}${i(e("Space"),"Brake")}${i(e("ArrowUp")+e("ArrowDown"),"Tip body")}${i(e("ArrowUp"),"Pour (mixer)")}${i(e("KeyQ")+e("KeyE"),"Swing chute")}${i(e("KeyH"),"Horn")}
        <h3>Crane</h3>${i(e("Tab"),"Outriggers")}${i(e("KeyA")+e("KeyD"),"Slew")}${i(e("KeyW")+e("KeyS"),"Boom up / down")}${i(e("ArrowLeft")+e("ArrowRight"),"Telescope")}${i(e("ArrowUp")+e("ArrowDown"),"Hoist")}${i(e("KeyQ")+e("KeyE"),"Turn load")}${i(e("Space"),"Hook / release")}${i(e("KeyC"),"Hook camera")}
      </div>
      <p class="small">Gamepad: left stick drives, right stick works the tool, A = action, Y = get in/out, X = mode, B = camera.</p>
      <div class="mbtns"><button class="mbtn primary" id="m-back">Got it</button></div>`),this.bind("#m-back",()=>this.close())}openShop(){let t=this.game,e=t.upgrades,i=jh.map(r=>{let o=e[r.id]||0,a=o>=r.prices.length,l=a?0:r.prices[o],c=!a&&t.jobs.money>=l;return`<div class="shop-item"><div><div class="si-t">${r.title}</div><div class="si-d">${r.desc}</div><div class="si-lv">Level ${o} / ${r.prices.length}</div></div>
        <button class="mbtn ${c?"primary":""}" data-up="${r.id}" ${c?"":"disabled"}>${a?"Maxed":nn(l)}</button></div>`}).join(""),n=mo.map(r=>{let o=(t.ownedPaints||[]).includes(r.id)||r.price===0,a=t.paint===r.id,l=o||t.jobs.money>=r.price;return`<div class="shop-item"><div style="display:flex;gap:10px;align-items:center"><span style="width:30px;height:30px;border-radius:8px;background:${"#"+r.color.toString(16).padStart(6,"0")};display:inline-block;border:2px solid rgba(255,255,255,.4)"></span><div class="si-t">${r.title}</div></div>
        <button class="mbtn ${a?"":l?"primary":""}" data-paint="${r.id}" ${a||!l?"disabled":""}>${a?"In use":o?"Paint":nn(r.price)}</button></div>`}).join("");this.show("shop",`<h2>Upgrades</h2><div class="money-line">Cash: ${nn(t.jobs.money)}</div>${i}<h2 style="font-size:26px;margin-top:16px">Fleet paint</h2>${n}
      <div class="mbtns"><button class="mbtn" id="m-back">Close</button></div>`);for(let r of this.box.querySelectorAll("[data-up]"))r.onclick=()=>{t.buyUpgrade(r.dataset.up)&&this.openShop()};for(let r of this.box.querySelectorAll("[data-paint]"))r.onclick=()=>{t.buyPaint(r.dataset.paint)&&this.openShop()};this.bind("#m-back",()=>this.close())}openResult(t,e){let i=this.game,n=t.elements.length,r=t.elements.filter(l=>l.perfect).length,o=1+(r>=n*.5?1:0)+(r>=n*.85?1:0),a=i.sdk.active&&!this.adUsedFor?.has(t.id);this.show("result",`<h2>${t.def.name} is finished!</h2>
      <div class="stars">${"\u2605".repeat(o)}${"\u2606".repeat(3-o)}</div>
      <div class="result-big">+${nn(e)}</div>
      <p style="text-align:center">${r} of ${n} elements set perfectly. The new owners are moving in!</p>
      <div class="mbtns">
        ${a?'<button class="mbtn ad" id="m-double">Double the payout (watch an ad)</button>':""}
        <button class="mbtn primary" id="m-next">${i.jobs.plot?"Next plot: "+i.jobs.plot.def.name:"Keep exploring"}</button>
        ${i.jobs.plot?"":'<button class="mbtn" id="m-valley">Start a new valley (+25% pay)</button>'}
      </div>
      <p class="small" style="text-align:center">Total earned: ${nn(i.jobs.earned)} \xB7 Houses built: ${i.jobs.stats.built}</p>`),this.bind("#m-next",async()=>{this.close(),this.watchedReward||await i.showMidgameAd(),this.watchedReward=!1,i.focusNextPlot()}),this.bind("#m-valley",()=>this.game.newValley()),this.bind("#m-double",async()=>{let l=this.box.querySelector("#m-double");l.disabled=!0,l.textContent="Loading ad\u2026";let c=await i.showRewardedAd();this.adUsedFor=this.adUsedFor||new Set,c?(this.adUsedFor.add(t.id),this.watchedReward=!0,i.jobs.pay(e,"Bonus from the happy owners"),i.audio?.play("cashBig"),l.textContent="Payout doubled!"):l.textContent="No ad available right now"})}};var rc=class{constructor(t){this.game=t;let e=t.input,i=document.createElement("div");i.className="touch",i.innerHTML=`
      <div class="stick left" data-axis="move"><div class="nub"></div><div class="lbl" id="t-lbl-l"></div></div>
      <div class="stick right" data-axis="tool"><div class="nub"></div><div class="lbl" id="t-lbl-r"></div></div>
      <button class="tbtn" data-btn="interact" style="right:188px;bottom:18px">GET<br>IN</button>
      <button class="tbtn" data-btn="mode" style="right:30px;bottom:182px">MODE</button>
      <button class="tbtn" data-btn="action" style="right:100px;bottom:182px">BRAKE</button>
      <button class="tbtn" data-btn="camera" style="left:188px;bottom:18px">CAM</button>
      <button class="tbtn" data-aux="-1" style="left:186px;bottom:88px">\u27F2</button>
      <button class="tbtn" data-aux="1" style="left:252px;bottom:88px">\u27F3</button>
    `,document.body.appendChild(i),this.root=i,this.btn={};for(let l of i.querySelectorAll("[data-btn]"))this.btn[l.dataset.btn]=l;this.aux=[...i.querySelectorAll("[data-aux]")];for(let l of i.querySelectorAll(".stick")){let c=l.querySelector(".nub"),h=l.dataset.axis,u=null,f=0,d=0,p=58,x=g=>{let y=g.clientX-f,M=g.clientY-d,_=Math.hypot(y,M);_>p&&(y*=p/_,M*=p/_),c.style.transform=`translate(${y}px, ${M}px)`;let b=y/p,S=-M/p;e.setTouchAxis(h,Math.abs(b)<.12?0:b,Math.abs(S)<.12?0:S)};l.addEventListener("pointerdown",g=>{g.preventDefault(),g.stopPropagation(),u=g.pointerId;let y=l.getBoundingClientRect();f=y.left+y.width/2,d=y.top+y.height/2,l.setPointerCapture(u),x(g),t.audio?.unlock()}),l.addEventListener("pointermove",g=>{g.pointerId===u&&x(g)});let m=g=>{g.pointerId===u&&(u=null,c.style.transform="",e.setTouchAxis(h,0,0))};l.addEventListener("pointerup",m),l.addEventListener("pointercancel",m)}for(let l of i.querySelectorAll("[data-btn]")){let c=l.dataset.btn;l.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation(),e.touchPress(c),l.classList.add("on"),t.audio?.unlock()});let h=()=>{e.touchRelease(c),l.classList.remove("on")};l.addEventListener("pointerup",h),l.addEventListener("pointercancel",h),l.addEventListener("pointerleave",h)}for(let l of this.aux){let c=+l.dataset.aux;l.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation(),e.setTouchAxis("aux",c,0),l.classList.add("on")});let h=()=>{e.setTouchAxis("aux",0,0),l.classList.remove("on")};l.addEventListener("pointerup",h),l.addEventListener("pointercancel",h),l.addEventListener("pointerleave",h)}let n=new Map,r=0,o=t.renderer.domElement;o.addEventListener("pointerdown",l=>{l.pointerType==="touch"&&(n.set(l.pointerId,{x:l.clientX,y:l.clientY}),t.audio?.unlock())}),o.addEventListener("pointermove",l=>{if(l.pointerType!=="touch"||!n.has(l.pointerId))return;let c=n.get(l.pointerId);if(n.size===1&&e.touchLook((l.clientX-c.x)*1.3,(l.clientY-c.y)*1.3),c.x=l.clientX,c.y=l.clientY,n.size===2){let[h,u]=[...n.values()],f=Math.hypot(h.x-u.x,h.y-u.y);r&&e.touchZoom((r-f)*.02),r=f}});let a=l=>{n.delete(l.pointerId),n.size<2&&(r=0)};o.addEventListener("pointerup",a),o.addEventListener("pointercancel",a)}show(t){this.root.classList.toggle("show",t),document.body.classList.toggle("is-touch",t)}update(){let t=this.game,e=t.active,i=(h,u,f=!0)=>{h&&(h._t!==u&&(h.innerHTML=u,h._t=u),h.style.display=f?"flex":"none")};i(this.btn.interact,e?"GET<br>OUT":"GET<br>IN",!!e||!!t.nearestVehicle()),i(this.btn.mode,e&&e.type==="excavator"?e.mode==="dig"?"DRIVE":"DIG":e&&e.type==="crane"?e.mode==="work"?"STOW":"SETUP":"MODE",!!e&&(e.type==="excavator"||e.type==="crane")),i(this.btn.action,e&&e.type==="crane"&&e.mode==="work"?"HOOK":e?"BRAKE":"JUMP",!0),i(this.btn.camera,"CAM",!!e);let n=!!e&&e.type==="crane"&&e.mode==="work";for(let h of this.aux)h.style.display=n?"flex":"none";let r=this.root.querySelector("#t-lbl-l"),o=this.root.querySelector("#t-lbl-r"),a="MOVE",l="";e&&e.type==="excavator"?(a=e.mode==="dig"?"ARM / SWING":"DRIVE",l=e.mode==="dig"?"REACH / BUCKET":"BOOM / BUCKET"):e&&e.type==="crane"&&e.mode==="work"&&e.controlScheme==="simple"?(a="MOVE HOOK",l="HOIST"):e&&e.type==="truck"?(a="DRIVE",l="TIP"):e&&e.type==="mixer"?(a="DRIVE",l="POUR / CHUTE"):e&&e.type==="crane"&&(a=e.mode==="work"?"SLEW / BOOM":"DRIVE",l=e.mode==="work"?"TELE / HOIST":""),r.textContent!==a&&(r.textContent=a),o.textContent!==l&&(o.textContent=l);let c=this.root.querySelector(".stick.right");c.style.display=l?"block":"none"}};var L_={master:.85,sfx:1,music:.45,quality:"high",scheme:"simple",hints:!0,follow:!0};function tr(s,t){let e=document.getElementById("boot-fill");e&&(e.style.width=Math.round(s*100)+"%");let i=document.getElementById("boot-msg");i&&t&&(i.textContent=t)}var oc=()=>new Promise(s=>requestAnimationFrame(()=>s()));function D_(){let s=document.getElementById("boot-msg"),t=document.querySelector(".boot-bar");t&&(t.style.display="none"),s&&(s.style.maxWidth="420px",s.style.textAlign="center",s.style.lineHeight="1.5",s.textContent="Hardhat Valley needs 3D graphics (WebGL), which this browser has switched off. Turn on hardware acceleration in your browser settings, or try another browser."),window.__noWebGL=!0}var ac=class{constructor(t){this.container=t,this.vehicles=[],this.active=null,this.time=0,this.playTime=0,this.paused=!1,this.debug=/[?&]dev=1/.test(location.search),this.settings={...L_},this.upgrades={},this.paint="yellow",this.ownedPaints=["yellow"],this.fps=60,this.fpsAcc=0,this.fpsN=0,this.lowFpsTime=0}async boot(){this.sdk=new El,tr(.05,"Connecting\u2026"),await this.sdk.init(2500),this.sdk.loadingStart(),this.save=new Tl(this);let t=this.save.loadSettings();t&&Object.assign(this.settings,t);let e=this.sdk.deviceType();this.touch=e?e!=="desktop":window.matchMedia("(pointer: coarse)").matches&&!window.matchMedia("(hover: hover)").matches,/[?&]touch=1/.test(location.search)&&(this.touch=!0),!t&&this.touch&&(this.settings.quality="low"),tr(.12,"Pouring the foundations\u2026"),await oc();let i;try{i=new yl({antialias:!this.touch,powerPreference:"high-performance",stencil:!1})}catch(a){throw D_(),a}i.outputColorSpace=De,i.toneMapping=Vr,i.toneMappingExposure=1,i.shadowMap.enabled=!0,i.shadowMap.type=Qn,this.container.appendChild(i.domElement),this.renderer=i,this.scene=new Kn,this.camera=new hi(58,window.innerWidth/window.innerHeight,.1,1800),this.input=new Ml(i.domElement),this.audio=new wl,this.audio.settings.master=this.settings.master,this.audio.settings.sfx=this.settings.sfx,this.audio.settings.music=this.settings.music,this.audio.sdkMuted=this.sdk.muteAudio,this.sdk.onSettings(a=>{this.audio.sdkMuted=!!(a&&a.muteAudio),this.audio.applyVolumes()}),Yh(),this.sky=new Fl(this.scene,i),tr(.25,"Shaping the valley\u2026"),await oc(),this.world=new Ul(this.scene),this.world.build(i),tr(.6,"Parking the machines\u2026"),await oc(),this.dirt=new zl(this),this.rig=new Sl(this.camera,this.world.terrain),this.player=new Ol(this),this.excavator=new Jl(this),this.truck=new ql(this),this.mixer=new jl(this),this.crane=new ic(this),this.vehicles.push(this.excavator,this.truck,this.mixer,this.crane),this.delivery=new Yl(this);let n=_f;this.excavator.place(n.excavator.x,n.excavator.z,n.excavator.yaw),this.truck.place(n.truck.x,n.truck.z,n.truck.yaw),this.mixer.place(n.mixer.x,n.mixer.z,n.mixer.yaw),this.crane.place(n.crane.x,n.crane.z,n.crane.yaw),this.player.setPosition(n.player.x,n.player.z,n.player.yaw),this.rig.setOrbitBehind(n.player.yaw,7.5),tr(.8,"Reading the plans\u2026"),await oc(),this.jobs=new Wl(this),this.tutorial=new Xl(this),this.crew=new Zl(this);let r=this.save.load();r&&this.restore(r),(!r||this.jobs.plots.every(a=>a.state==="locked"))&&this.jobs.start(),this.applyUpgrades(),this.applyPaint(this.paint),this.hud=new nc(this),this.menus=new sc(this),this.touchUi=new rc(this),this.touchUi.show(this.touch),this.applyQuality(this.settings.quality),this.excavator.controlScheme=this.settings.scheme==="pro"?"pro":"simple",this.crane.controlScheme=this.settings.scheme==="pro"?"pro":"simple",this.bindGlobalEvents(),this.onResize(),tr(1,"Ready!"),this.renderer.render(this.scene,this.camera),this.last=performance.now(),this.renderer.setAnimationLoop(a=>this.frame(a)),this.ready=!0;let o=document.getElementById("boot");o&&o.classList.add("hide"),this.sdk.loadingStop(),this.sdk.gameplayStart(),r?this.jobs.cycle&&this.jobs.plots.every(a=>a.state!=="done")&&this.jobs.current===0?this.hud.banner("A new valley","Contracts pay "+Math.round(this.jobs.payMultiplier()*100)+"% now. Your machines and upgrades came along.",5):this.hud.banner("Welcome back",this.jobs.objectives().title,3.5):this.hud.banner("Hardhat Valley","Your first job: the "+this.jobs.plot.def.name+". Hop in the excavator!",5)}bindGlobalEvents(){window.addEventListener("resize",()=>this.onResize());let t=()=>this.audio.unlock();window.addEventListener("pointerdown",t),window.addEventListener("keydown",t),document.addEventListener("touchend",t),document.addEventListener("visibilitychange",()=>{document.hidden?(this.audio.suspend(),this.save.write(),!this.menus.open&&!this.sdk.adRunning&&this.menus.openPause()):this.sdk.adRunning||this.audio.resume()}),window.addEventListener("pagehide",()=>this.save.write())}onResize(){let t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.dirt.setScale(e*this.renderer.getPixelRatio())}setSetting(t,e){this.settings[t]=e,(t==="master"||t==="sfx"||t==="music")&&(this.audio.settings[t]=e,this.audio.applyVolumes(),t==="music"&&e>0&&!this.audio.musicStarted&&this.audio.startMusic()),t==="quality"&&this.applyQuality(e),t==="scheme"&&(this.excavator.controlScheme=e==="pro"?"pro":"simple",this.crane.controlScheme=e==="pro"?"pro":"simple"),this.save.saveSettings(this.settings)}applyQuality(t){let e=window.devicePixelRatio||1,i=t==="low"?Math.min(e,1):t==="medium"?Math.min(e,1.5):Math.min(e,2);this.renderer.setPixelRatio(i),this.sky.setQuality(t),this.camera.far=t==="low"?700:1800,this.camera.updateProjectionMatrix(),this.onResize()}buyUpgrade(t){let e=jh.find(r=>r.id===t),i=this.upgrades[t]||0;if(!e||i>=e.prices.length)return!1;let n=e.prices[i];return this.jobs.money<n?!1:(this.jobs.money-=n,this.upgrades[t]=i+1,this.applyUpgrades(),this.audio.play("cashBig"),this.hud.toast(e.title,"Upgrade installed"),this.save.mark(!0),!0)}buyPaint(t){let e=mo.find(i=>i.id===t);if(!e)return!1;if(!this.ownedPaints.includes(t)){if(this.jobs.money<e.price)return!1;this.jobs.money-=e.price,this.ownedPaints.push(t),this.audio.play("cashBig")}return this.applyPaint(t),this.save.mark(!0),!0}applyPaint(t){let e=mo.find(i=>i.id===t)||mo[0];this.paint=e.id,Ot().paintYellow.color.setHex(e.color)}applyUpgrades(){let t=this.upgrades;this.excavator.capacity=1.2+.4*(t.bucket||0),this.excavator.speedBoost=1+.25*(t.hydraulics||0),this.truck.capacity=10+3*(t.body||0),this.truck.engineBoost=1+.2*(t.engine||0),this.mixer.engineBoost=1+.2*(t.engine||0),this.mixer.capacity=8+2*(t.drum||0),this.crane.winchBoost=1+.35*(t.winch||0),this.crane.boomBoost=6*(t.boom||0)}collideWithVehicles(t,e,i){let n=!1;for(let r of this.vehicles)r===i||!r.collideCircle||r.collideCircle(t,e)&&(n=!0);return n}nearestVehicle(t=4.5){let e=null,i=t;for(let n of this.vehicles){let r=n.doorWorld(),o=Math.hypot(r.x-this.player.pos.x,r.z-this.player.pos.z),a=Math.hypot(n.pos.x-this.player.pos.x,n.pos.z-this.player.pos.z)-n.boundR*.6,l=Math.min(o,a);l<i&&(i=l,e=n)}return e}enterVehicle(t){this.active=t,t.enter(),this.player.setVisible(!1),this.rig.setOrbitBehind(t.heading,t.camDist),this.rig.snap(),this.rig.mode==="hook"&&t.type!=="crane"&&(this.rig.mode="orbit"),this.audio.play("door",{pos:t.pos,volume:.6}),this.tutorial?.onEnter(t)}exitVehicle(t=!1){let e=this.active;if(!e||!t&&Math.abs(e.speed)>3)return;e.exit(),this.active=null;let i=e.doorWorld(),n=new R(i.x,0,i.z);this.world.collide(n,.4),this.collideWithVehicles(n,.4,null),this.player.setPosition(n.x,n.z,e.heading+Math.PI/2),this.player.setVisible(!0),this.rig.mode="orbit",this.rig.distTarget=7.5,this.audio.play("door",{pos:e.pos,volume:.6})}callMachine(t){this.active===t||this.switching||(this.switching=!0,this.hud.fade(!0),setTimeout(()=>{this.active&&this.exitVehicle(!0);let e=t.doorWorld();this.player.setPosition(e.x,e.z,t.heading),this.enterVehicle(t),this.rig.snap(),this.hud.fade(!1),this.switching=!1},280))}groundAt(t,e){let i=this.jobs?.plotNear(t,e);return i?i.supportAt(t,e):this.world.terrain.heightAt(t,e)}onConcrete(t,e){let i=this.jobs?.plotNear(t,e);return!!(i&&i.slabSupport&&i.inPit(t,e))}onDeposit(t,e,i,n){this.jobs.onDeposit(t,e,i,n)}onDug(t){this.jobs.onDug(t)}onPoured(t,e){this.jobs.onPoured(t,e)}onConcreteWasted(t){this.jobs.onConcreteWasted(t)}onMixerLoading(t,e){if(Math.random()<e*8){let i=t.hopperWorld();this.dirt.puff(i.x,t.pos.y+3.8,i.z,1,.9,[.7,.7,.68],.35,-.5)}}hint(t){this.hud?.hint(t)}onPlotComplete(t,e){this.sdk.happytime(),this.audio.play("fanfare"),setTimeout(()=>this.audio.play("confetti"),250),this.confetti(t),this.hud.banner("Handed over!",t.def.name+" is finished.",3),setTimeout(()=>{this.active&&Math.abs(this.active.speed)>1&&(this.active.speed=0),this.menus.openResult(t,e)},2200)}confetti(t){let e=[[1,.8,.1],[.3,.8,1],[1,.4,.4],[.5,1,.5]];for(let i=0;i<40;i++){let n=e[i%e.length];this.dirt.puff(t.def.x+(Math.random()-.5)*8,t.slabTop+4+Math.random()*3,t.def.z+(Math.random()-.5)*8,1,.5,n,.9,-.4)}}focusNextPlot(){let t=this.jobs.plot;if(!t){this.hud.banner("Valley complete!","Every plot is built. Keep exploring - more contracts are coming soon.",6);return}this.hud.banner("New contract",t.def.name+" - plot "+t.id+". Dig the pit!",5)}async showMidgameAd(){this.sdk.active&&await this.sdk.requestAd("midgame",{start:()=>{this.audio.adMuted=!0,this.audio.applyVolumes(),this.setPaused(!0,!0)},end:()=>{this.audio.adMuted=!1,this.audio.applyVolumes(),this.setPaused(!1,!0)}})}async showRewardedAd(){return this.sdk.active?this.sdk.requestAd("rewarded",{start:()=>{this.audio.adMuted=!0,this.audio.applyVolumes()},end:()=>{this.audio.adMuted=!1,this.audio.applyVolumes()}}):!1}setPaused(t,e=!1){e&&(this.adPaused=t),this.paused=t||!!this.adPaused||!!(this.menus&&this.menus.open),this.paused?this.sdk.gameplayStop():this.sdk.gameplayStart()}newValley(){let t=this.jobs,e={v:1,t:Date.now(),jobs:{cur:0,money:t.money,earned:t.earned,stats:t.stats,cycle:(t.cycle||0)+1,plots:[]},upgrades:this.upgrades,paint:this.paint,ownedPaints:this.ownedPaints,machines:null,player:null,terrain:"",tutorial:{d:this.tutorial.serialize().d,off:!0},playTime:Math.round(this.playTime||0)};this.sdk.setItem("hardhat-valley-save-v1",JSON.stringify(e)),this.save.write=()=>{},location.reload()}resetProgress(){this.save.clear(),this.save.write=()=>{},location.reload()}restore(t){try{this.upgrades=t.upgrades||{},this.paint=t.paint||"yellow",this.ownedPaints=t.ownedPaints||["yellow",this.paint],this.playTime=t.playTime||0,this.world.terrain.deserialize(t.terrain),this.jobs.restore(t.jobs);for(let e of this.vehicles)t.machines&&t.machines[e.type]&&e.restore(t.machines[e.type]);t.player&&this.player.setPosition(t.player.x,t.player.z,0),t.tutorial&&this.tutorial.restore(t.tutorial)}catch(e){console.warn("restore failed",e)}}frame(t){let e=Math.min(.1,Math.max(0,(t-this.last)/1e3));this.last=t,this.debugFixedDt&&(e=this.debugFixedDt),this.trackFps(e),this.input.update(),this.paused?this.input.pressed("pause")&&this.menus.open&&this.menus.open!=="result"&&this.menus.close():this.handleGlobalInput();let i=Math.max(1,Math.ceil(e/(1/60)-.01)),n=e/i;if(!this.paused&&e>0){for(let a=0;a<i;a++)this.step(n);this.playTime+=e,this.jobs.update(e),this.tutorial.update(e),this.save.update(e)}let r=this.input.takeMouse();if(!this.active&&!this.paused){let a=this.input.axis("tool");r.dx+=a.x*260*e,r.dy-=a.y*160*e}let o=this.focusInfo();if(this.debugCam||this.rig.update(e,this.paused?{dx:0,dy:0,wheel:0}:r,o,t),this.sky.update(e,this.debugFocus||o.pos,this.camera),this.world.terrain.flush(10),(this._lodT=(this._lodT||0)+1)%10===0&&this.world.terrain.updateLod(this.camera.position,this.settings.quality==="low"?40:this.settings.quality==="medium"?55:72),this.audio.update(this.camera),this.audio.ready){for(let a of this.vehicles)this.audio.updateMachine(a,a===this.active,this.rig.mode!=="orbit");this.audio.updateMachine(this.delivery,!1,!1)}this.hud.update(e),this.touch&&this.touchUi.update(),this.renderer.render(this.scene,this.camera),this.input.endFrame()}trackFps(t){t<=0||(this.fpsAcc+=t,this.fpsN++,this.fpsAcc>1&&(this.fps=this.fpsN/this.fpsAcc,this.fpsAcc=0,this.fpsN=0,this.fps<32&&!this.paused?this.lowFpsTime++:this.lowFpsTime=Math.max(0,this.lowFpsTime-1),this.lowFpsTime>6&&this.settings.quality!=="low"&&!this.autoDropped&&!this.debug&&(this.autoDropped=!0,this.setSetting("quality",this.settings.quality==="high"?"medium":"low"))))}handleGlobalInput(){let t=this.input;if(t.pressed("pause")){this.menus.openPause();return}if(t.pressed("help")){this.menus.openHelp();return}if(t.pressed("shop")){this.menus.openShop();return}if(t.pressed("interact"))if(this.active)this.exitVehicle();else{let e=this.nearestVehicle();e&&this.enterVehicle(e)}for(let e=0;e<this.vehicles.length;e++)t.pressed("v"+(e+1))&&this.callMachine(this.vehicles[e]);if(t.pressed("camera")&&this.active){let e=this.active.type==="crane"?["orbit","cab","hook"]:["orbit","cab"],i=e.indexOf(this.rig.mode);this.rig.mode=e[(i+1)%e.length],this.rig.snap()}t.pressed("horn")&&this.active&&this.audio.play("horn",{pos:this.active.pos,volume:.9,vary:!1})}step(t){this.time+=t,this.active||this.player.update(t,this.input,this.rig.yaw);for(let e of this.vehicles)e.update(t,e===this.active?this.input:null);this.delivery.update(t),this.crew.update(t),this.dirt.update(t)}focusInfo(){if(this.active){let t=this.active.focus();return this.settings.follow||(t.follow=!1),t}return{pos:this.player.pos,heading:this.player.heading,speed:this.player.speed,height:1.5,follow:!1}}debugStep(t,e=1/60){let i=Math.round(t/e);for(let n=0;n<i;n++)this.input.update(),this.handleGlobalInput(),this.step(e),this.jobs.update(e),this.input.endFrame();this.world.terrain.flush(1e3)}debugView(t,e,i,n,r,o){this.debugCam=!0,this.debugFocus=new R(n,r,o),this.camera.position.set(t,e,i),this.camera.lookAt(n,r,o)}};var N_=document.getElementById("game"),ep=new ac(N_);window.__game=ep;ep.boot().catch(s=>{if(console.error(s),window.__noWebGL)return;let t=document.getElementById("boot-error");t&&(t.style.display="block",t.textContent="Something went wrong while starting the game: "+(s&&s.message?s.message:s))});})();
